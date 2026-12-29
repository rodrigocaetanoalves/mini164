/* The scale counts in the filter belong to the list on screen.
   Run: node --test builder/test_scale_counts.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const app = readFileSync(new URL("./src/app_suffix.js", import.meta.url), "utf8");
const fn = name => { const at = app.indexOf("\nfunction " + name + "("); assert.ok(at > -1, name); return app.slice(at, app.indexOf("\n}", at) + 2); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const DATA = [["1/64", 1], ["1/64", 1], ["1/64", 0], ["1/18", 0], ["1/18", 1], ["1/43", 0]].map(([s, shop], i) => ({ n: "C" + i, s, shop }));
function page(open = true) {
  const el = () => ({ innerHTML: "", hidden: false, insertAdjacentHTML() {}, parentElement: { getClientRects: () => (page.open ? [1] : []) } });
  const els = { scalerow: el(), scalelab: el() }; page.open = open;
  return new Function("document", "DATA", "esc", "scaleOf", "scaleKindOf", "countsAsCar", "inLine", "isOwned", `
    let view = "all", made = 0; var scalePick = new Set(), scaleShowAll = true, scalesFor = "", scalesWait = 0;
    const subset = () => { made++; return DATA.filter(d => (view === "all" || (view === "buy" && d.shop)) && (!scalePick.size || scalePick.has(d.s))); };
    ${["countsWithout", "chipRow", "scalesFollow", "fillScales"].map(fn).join("\n")}
    fillScales();
    return { go: v => { view = v; scalesFollow(); }, fill: fillScales, pick: scalePick, made: () => made,
      row: () => [...document.getElementById("scalerow").innerHTML.matchAll(/>(1:\\d+) <b>(\\d+)/g)].map(m => m[1] + " " + m[2]).join() };`)
  ({ getElementById: k => els[k] }, DATA, String, d => ({ s: d.s }), () => "", () => true, () => true, () => false);
}
const ALL = "1:18 2,1:43 1,1:64 3", SHOP = "1:18 1,1:64 2";
test("In stock and back: the counts follow the list", async () => {
  const p = page(); assert.equal(p.row(), ALL);
  p.go("buy"); await wait(90); assert.equal(p.row(), SHOP);
  p.go("all"); await wait(90); assert.equal(p.row(), ALL);
});
test("made once for a change, and not at all when the view is the same or the panel is closed", async () => {
  const p = page(), n = p.made(); p.go("all"); p.go("all"); await wait(90); assert.equal(p.made(), n);
  p.go("buy"); p.go("buy"); p.go("buy"); await wait(90); assert.equal(p.made(), n + 1);
  const shut = page(false), m = shut.made(); shut.go("buy"); await wait(90); assert.equal(shut.made(), m);
  shut.fill(true); assert.equal(shut.row(), SHOP);
});
test("a chosen scale survives a list with nothing in it", async () => {
  const p = page(); p.pick.add("1/64"); p.go("want"); await wait(90); assert.equal(p.row(), ""); assert.ok(p.pick.has("1/64"));
  p.go("all"); await wait(90); assert.equal(p.row(), ALL); assert.ok(p.pick.has("1/64"));
});
test("the page calls it: on every drawn list, and when the filter opens", () => {
  assert.match(fn("render"), /\n  scalesFollow\(\);/);
  assert.match(app, /getElementById\("filterbtn"\)\.onclick=.*fillScales\(true\); openSheet\("filter"\)/);
});

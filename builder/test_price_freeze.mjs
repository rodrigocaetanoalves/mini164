/* When the shop prices arrive, only what depends on a price is made again.
   Run: node --test builder/test_price_freeze.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const app = readFileSync(new URL("./src/app_suffix.js", import.meta.url), "utf8");
const face = readFileSync(new URL("./src/blocks/19-redesign-step-6-start.html", import.meta.url), "utf8");
function body(name) {                       // a function of the page, up to the closing brace at the start of a line
  const at = app.search(new RegExp("^(?:async )?function " + name + "\\(", "m")); assert.ok(at > -1, name + " is not in the page");
  const line = app.slice(at, app.indexOf("\n", at));
  return line.trimEnd().endsWith("}") ? line : app.slice(at, app.indexOf("\n}", at) + 2);
}
async function arrive(view, answer = { shops: {} }) {
  const done = [], note = k => () => { done.push(k); };
  const names = ["clearSearchCache", "clearBadgeCache", "scheduleBadgeCheck", "recount", "render", "fillScales", "paintFilters", "_pricesReady"];
  const run = new Function("fetch", "document", "window", "view", "console", "applyPrices", ...names,
    'let LAST_PRICES, PRICES_READY; const PRICES_URL="p", current=[]; ' + body("loadPrices") + "; loadPrices();");
  run(async () => ({ ok: !!answer, json: async () => answer }), { getElementById: () => null }, { scrollY: 0 }, view,
    { warn: (...a) => done.push("warn " + a.join(" ")) }, () => 1, ...names.map(note));
  await new Promise(r => setTimeout(r, 20));
  return done;
}
test("the search index and the lists are kept; the counts, the cards and the badges are made again", async () => {
  assert.deepEqual(await arrive("all"), ["clearBadgeCache", "scheduleBadgeCheck", "recount", "render", "paintFilters"]);
});
test("the scale counts are made again while the list is in stock", async () => {
  assert.deepEqual(await arrive("buy"), ["clearBadgeCache", "scheduleBadgeCheck", "recount", "fillScales", "render", "paintFilters"]);
});
test("no price file: nothing is made again", async () => assert.deepEqual(await arrive("all", null), ["_pricesReady"]));
test("what is kept reads no shop, no price and no value", () => {
  const price = /\bd\.(shx?|v|vs|vsv|vsn)\b(?!\s*\()/;
  for (const f of ["_hayFor", "_wordsOf", "brandsOf", "brandKeys", "countsAsCar", "isRelease", "isOwned", "isIncoming", "isMineable", "heldBack",
    "seriesCounts", "lineKeyOf", "inBrand", "inLineOnly", "inLine", "inCollections", "inRarity", "inSegment", "inAttrs", "segOf", "scaleOf", "paintBrands"])
    assert.doesNotMatch(body(f), price, f + " reads a price: clear it in loadPrices");
  const lists = body("fillMarques") + body("fillLines"); assert.doesNotMatch(lists, price);
});
test("the empty badge slot is a circle, whatever the page's own .empty says", () => {
  const css = /\.m164face \.empty\{([^}]*)\}/.exec(face)[1];
  for (const rule of ["display:block", "box-sizing:border-box", "padding:0", "width:56px", "height:56px", "border-radius:50%"]) assert.ok(css.split(";").includes(rule), rule);
});

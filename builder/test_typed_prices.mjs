/* A price typed with a comma or a dot. Run: node --test builder/test_typed_prices.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const read = p => readFileSync(new URL("./src/" + p, import.meta.url), "utf8");
const app = read("app_suffix.js");
const src = app.slice(app.indexOf("function rateFor("), app.indexOf("function carryPriceFields("));
const said = [];
const m = new Function("toast", 'let CUR = "GBP"; const RATES = { rates: { GBP: 1, EUR: 1.25 } };' + src
  + "; return { moneyTyped, moneyFromBox, moneyRefused, moneyAllClear, moneyPaidBox, setPaidTyped, setWorthTyped, cur: c => { CUR = c; } };")(t => said.push(t));

test("comma and dot mean the same", () => {
  for (const [typed, want] of [["6,99", 6.99], ["6.99", 6.99], ["6,9", 6.9], [",99", .99], [".99", .99], ["6,", 6], ["699", 699], ["0", 0], ["0,00", 0], ["0,125", .125],
    ["1,234.56", 1234.56], ["1.234,56", 1234.56], ["1 234,56", 1234.56], ["1\u00a0234,56", 1234.56], ["1'234.50", 1234.5], ["1.234.567,8", 1234567.8], ["1,234,567", 1234567],
    ["1,23,456.78", 123456.78], ["\u00a36.99", 6.99], ["6,99 \u20ac", 6.99], ["\uff16\uff0e\uff19\uff19", 6.99], ["6.99990", 6.9999], [1.234, 1.234]])
    assert.equal(m.moneyTyped(typed), want, String(typed));
});
test("empty is empty, and unclear is refused", () => {
  for (const v of ["", "  ", null, undefined]) assert.equal(m.moneyTyped(v), undefined);
  for (const v of ["1,234", "1.234", "12.345", "1,234,56", "1.234.56", "6,99,1", "6 99", "-5", "1e3", "abc", "6.99p", ",", "\u00a3", "1,2345.6", "6..9"])
    assert.ok(Number.isNaN(m.moneyTyped(v)), v);
});
test("saving: the typed figure is kept, unclear changes nothing, empty clears", () => {
  const r = {}; m.setPaidTyped(r, "6,99"); assert.deepEqual(r, { pa: 6.99, pc: "GBP", pd: 6.99 });
  m.setPaidTyped(r, "1,234"); m.setPaidTyped(r, "-5"); assert.deepEqual(r, { pa: 6.99, pc: "GBP", pd: 6.99 });
  m.setPaidTyped(r, ""); assert.deepEqual(r, {});
  m.cur("EUR"); m.setWorthTyped(r, "12,50"); assert.deepEqual(r, { va: 12.5, vc: "EUR", v: 10 }); assert.equal(m.moneyFromBox("1.250,00"), 1000); m.cur("GBP");
});
test("a box nobody touched is never refused, whatever it shows", () => {
  const box = (value, defaultValue) => ({ value, defaultValue, a: {}, focus() { this.f = 1; }, setAttribute(k, v) { this.a[k] = v; }, removeAttribute(k) { delete this.a[k]; } });
  assert.equal(m.moneyRefused(box("1.234", "1.234")), false);
  const bad = box("1,234", ""), ok = box("6,99", ""); assert.equal(m.moneyAllClear({ querySelectorAll: () => [ok, bad] }), false);
  assert.ok(bad.f && bad.a["aria-invalid"] && !ok.a["aria-invalid"]); assert.match(said.at(-1), /not saved/);
});
test("no money box is a number box, which drops the comma while typing", () => {
  const all = [["app_suffix.js", app], ...readdirSync(new URL("./src/blocks/", import.meta.url)).filter(f => f.endsWith(".html")).map(f => [f, read("blocks/" + f)])];
  for (const [f, s] of all) assert.doesNotMatch(s, /type="number"[^>]*step="0\.01"/, f);
});

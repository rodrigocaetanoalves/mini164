/* Search by an old number: every number a car once had finds that car under its number of today.
   Run: node --test builder/test_search_old_numbers.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = f => readFileSync(new URL("./src/" + f, import.meta.url), "utf8");
const app = read("app_suffix.js"), prefix = read("app_prefix.js");
const cut = (from, to) => { const i = app.indexOf(from), j = app.indexOf(to, i); assert.ok(i > 0 && j > i, from); return app.slice(i, j); };
const line = prefix.slice(prefix.search(/CAT_ALIAS *=/)), OLD = new Function("return " + line.slice(line.indexOf("{"), line.indexOf("}") + 1))();
const src = cut("const _PLAIN_LETTERS", "function _wordsOf(") + cut("const _CONFUSE = {", "let _qPlan = null;") + cut("let _qPlan = null;", "function _numFor(")
  + "function _numFor(d){ return String(d.n).toLowerCase().replace(/[^a-z0-9]/g, ''); }" + cut("function matchesQ(d){", "\n}\n") + "\n}";
// The cars: each one has its number of today and nothing else, so only the number rules can find it.
function finder(DATA, alias = OLD) {
  return new Function("DATA", "CAT_ALIAS", "byNum", `let q = ""; const BRANDS = [], BARCODES = {}, CODE_SEEN = {}, _verHostMatch = () => false,
    _hayFor = d => "\\u0000" + d.n.toLowerCase(), _tailValues = () => new Set(), typedWords = () => [], carsWithWords = () => new Set();
    ${src}
    return t => { q = t; return DATA.filter(matchesQ).map(d => d.n); };`)(DATA, alias, new Map(DATA.map(d => [d.n, d])));
}
const car = n => ({ n });

test("every old number in the catalogue finds its car, as written, in small letters and without its marks", () => {
  const all = Object.entries(OLD); assert.ok(all.length >= 14676, all.length + " old numbers");
  const missed = [];
  for (const [old, now] of all) {
    const find = finder.one ||= new Function("CAT_ALIAS", `let q = "", DATA = [], byNum = new Map(); const BRANDS = [], BARCODES = {}, CODE_SEEN = {}, _verHostMatch = () => false,
      _hayFor = () => "", _tailValues = () => new Set(), typedWords = () => [], carsWithWords = () => new Set();
      ${src}
      return (t, n) => { q = t; return matchesQ({ n }); };`)(OLD);
    for (const typed of [old, old.toLowerCase(), old.replace(/[^\p{L}\p{N}]/gu, ""), " " + old + " "]) if (!find(typed, now)) missed.push(typed + " > " + now);
  }
  assert.deepEqual(missed.slice(0, 5), []);
});
test("the two that were reported, and nothing extra comes with them", () => {
  const find = finder([car("AWSP165A"), car("70101MJ"), car("AWSP165B"), car("64442"), car("X1")]);
  for (const t of ["64442-A-01", "64442a01"]) assert.deepEqual(find(t), ["AWSP165A"]);
  for (const t of ["AD70101MJ", "ad70101mj"]) assert.deepEqual(find(t), ["70101MJ"]);
});
test("a number that only looks like an old one, and part of an old one, find what they found before", () => {
  const cars = [car("AWSP165A"), car("70101MJ"), car("64442")];
  for (const t of ["AWSP165A", "A-01", "4442-A-01", "70101M", "D70101MJ", "6444", "AD70"]) assert.deepEqual(finder(cars)(t), finder(cars, {})(t), t);
});
test("the start of an old number, five characters or more with a digit, finds the car too", () => {
  const cars = [car("AWSP165A"), car("70101MJ"), car("AWSP165B"), car("X1")], find = finder(cars, { "64442-A-01": "AWSP165A", "AD70101MJ": "70101MJ", "ABCDEF-1": "X1" });
  for (const t of ["64442", "64442-", "64442-A", "64442a0", "64442-A-01"]) assert.deepEqual(find(t), ["AWSP165A"], t);
  for (const t of ["AD701", "ad7010", "AD70101M"]) assert.deepEqual(find(t), ["70101MJ"], t);
  for (const t of ["6444", "AD70", "ABCDE", "abcdef", "4442-A", "64442-B", "64442-A-012"]) assert.deepEqual(find(t), [], t);      // too short, no digit, not the start, or not this number
  assert.deepEqual(find("ABCDEF-1"), ["X1"]);
});
test("every old number in the catalogue is found from its start, and from every length up to the whole", () => {
  const find = new Function("CAT_ALIAS", `let q = "", DATA = [], byNum = new Map(); const BRANDS = [], BARCODES = {}, CODE_SEEN = {}, _verHostMatch = () => false,
    _hayFor = () => "", _tailValues = () => new Set(), typedWords = () => [], carsWithWords = () => new Set();
    ${src}
    return (t, n) => { q = t; return matchesQ({ n }); };`)(OLD);
  const missed = []; let tried = 0;
  for (const [old, now] of Object.entries(OLD)) {
    const plain = old.toLowerCase().replace(/[^a-z0-9]/g, "");
    for (let n = 5; n <= plain.length; n++) {
      const typed = plain.slice(0, n); if (!/[0-9]/.test(typed)) continue;
      tried++; if (!find(typed, now)) missed.push(typed + " > " + now);
    }
  }
  assert.ok(tried > Object.keys(OLD).length, tried + " starts tried"); assert.deepEqual(missed.slice(0, 5), []);
});
test("ordinary searches never reach the old numbers: words, names, short numbers", () => {
  const kept = new Function("CAT_ALIAS", cut("const _CONFUSE = {", "let _qPlan = null;") + "; return t => oldNumberCars(deconfuse(t.toLowerCase()).replace(/[^a-z0-9]/g, ''));")(OLD);
  for (const t of ["porsche", "ferrari", "mustang", "skyline", "nissan gt-r", "land cruiser", "hot wheels", "mini gt", "tomica", "kyosho", "gulf", "martini racing",
    "le mans", "red bull", "f40", "r34", "911", "545", "1967", "2027", "1:64", "1/43", "gt3", "sebring orange", "burger truck", "chase", "mint", "bmw m3", "abarth"])
    assert.equal(kept(t), null, t);
});

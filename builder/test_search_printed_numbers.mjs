/* Search by the maker's own number: what is printed on the box finds the row that carries our maker letters.
   Run: node --test builder/test_search_printed_numbers.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = f => readFileSync(new URL(f, import.meta.url), "utf8");
const app = read("./src/app_suffix.js"), prefix = read("./src/app_prefix.js");
const cut = (from, to) => { const i = app.indexOf(from), j = app.indexOf(to, i); assert.ok(i > 0 && j > i, from); return app.slice(i, j); };
const LETTERS = JSON.parse(/var PRINTED_LETTERS=(\{[^}]*\});/.exec(prefix)[1]);
const LINES = read("../tools/printed_numbers.csv").trim().split(/\r?\n/).slice(1).map(l => { const [printed, ours, ...maker] = l.split(","); return { printed, ours, maker: maker.join(",") }; });
const src = cut("const _PLAIN_LETTERS", "function _wordsOf(") + cut("const _CONFUSE = {", "let _qPlan = null;") + cut("let _qPlan = null;", "function _numFor(")
  + "function _numFor(d){ return String(d.n).toLowerCase().replace(/[^a-z0-9]/g, ''); }" + cut("function matchesQ(d){", "\n}\n") + "\n}";
// Each car has its number, its maker and perhaps a model number: only the number rules can find it.
function finder(DATA, letters = LETTERS) {
  return new Function("DATA", "PRINTED_LETTERS", "byNum", `let q = ""; const CAT_ALIAS = {}, BRANDS = [], BARCODES = {}, CODE_SEEN = {}, _verHostMatch = () => false,
    _hayFor = d => "\\u0000" + d.n.toLowerCase(), _tailValues = () => new Set(), typedWords = () => [], carsWithWords = () => new Set();
    ${src}
    return t => { q = t; return DATA.filter(matchesQ).map(d => d.n); };`)(DATA, letters, new Map(DATA.map(d => [d.n, d])));
}
const OTHERS = [{ n: "MGT00024", br: "MINI GT", b: 24 }, { n: "MGT00545", br: "MINI GT", b: 545 }, { n: "GL-51234", br: "ACME" }, { n: "XYZ-0099", br: "Nobody" }, { n: "70252X", br: "Other" }];
const ALL = LINES.map(l => ({ n: l.ours, br: l.maker })).concat(OTHERS);

test("the file and the letters in the app agree", () => {
  assert.equal(LINES.length, 5752);
  const fromFile = {}; for (const l of LINES) { const i = l.ours.indexOf("-"); assert.equal(l.ours.slice(i + 1), l.printed, l.ours); fromFile[l.ours.slice(0, i)] = l.maker; }
  assert.deepEqual(LETTERS, Object.fromEntries(Object.entries(fromFile).sort()));
});
test("every printed number in the file finds its row: as written, in small letters and without its marks", () => {
  const find = finder(ALL), missed = [];
  for (const l of LINES) for (const typed of new Set([l.printed, l.printed.toLowerCase(), l.printed.replace(/[^\p{L}\p{N}]/gu, ""), " " + l.printed + " "]))
    if (!find(typed).includes(l.ours)) missed.push(typed + " > " + l.ours);
  assert.deepEqual(missed.slice(0, 5), []);
});
test("the four that were reported", () => {
  const find = finder(ALL);
  for (const [typed, row] of [["0024", "TRO-0024"], ["020190", "HER-020190"], ["70252", "AUT-70252"], ["61003", "DMS-61003"]]) assert.ok(find(typed).includes(row), typed);
});
test("the model-number rule works beside it, not instead of it", () => {
  const find = finder(ALL);
  assert.deepEqual(find("0024").filter(n => /^(MGT|TRO)/.test(n)).sort(), ["MGT00024", "TRO-0024"]);
  assert.deepEqual(find("545"), finder(ALL, {})("545")); assert.ok(find("545").includes("MGT00545"));
  assert.deepEqual(find("mgt00545"), ["MGT00545"]); assert.deepEqual(find("TRO-0024"), ["TRO-0024"]);
});
test("only rows with our letters for that maker: other makers' own dashes and unknown letters are left alone", () => {
  const find = finder(ALL), before = finder(ALL, {});
  for (const typed of ["51234", "0099", "99", "70252X"]) assert.deepEqual(find(typed), before(typed), typed);
  assert.ok(!find("51234").includes("GL-51234")); assert.ok(!find("0099").includes("XYZ-0099"));
});
test("only the whole printed number, and words never reach it", () => {
  const find = finder(ALL), before = finder(ALL, {});
  for (const typed of ["002", "02019", "7025", "porsche", "herpa", "trofeu", "gl", "bb", "1967"]) assert.deepEqual(find(typed), before(typed), typed);
});

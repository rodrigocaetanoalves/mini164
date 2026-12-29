/* The spreadsheet import and the emailed orders: old numbers, hidden rows and bare years.
   Run: node --test builder/test_import_numbers.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const app = readFileSync(new URL("./src/app_suffix.js", import.meta.url), "utf8");
const csv = readFileSync(new URL("./src/blocks/11-feature-csv-import.html", import.meta.url), "utf8");
const fn = name => { const at = app.search(new RegExp("^function " + name + "\\(", "m")), line = app.slice(at, app.indexOf("\n", at));
  assert.ok(at > -1, name); return line.trimEnd().endsWith("}") ? line : app.slice(at, app.indexOf("\n}", at) + 2); };
const between = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert.ok(i > -1 && j > i, a); return s.slice(i, j); };
const inv = between(app, "  const STOP = new Set(\"the and", "  window.M164_INVOICE_FUZZY"), load = between(app, "  let IMPORTS = [];", "  function ensureSheet(){");
const lang = between(app, "  const LANG_RE", "\n"), rows = between(app, "  const carFor =", "\n\n");
function page(cars = {}, lines = []) {
  const DATA = [
    { n: "KEPT-1", t: "Nissan Skyline GT-R R34 blue", br: "Tarmac Works", jan: "4895" }, { n: "OLD-1", t: "Nissan Skyline GT-R R34 blue", br: "Tarmac Works", hid: 1, jan: "4895" },
    { n: "OLD-2", t: "Mazda RX-7 orange", br: "Tarmac Works", hid: 1, jan: "4896" }, { n: "KEPT-2", t: "Mazda RX-7 orange", br: "Tarmac Works" },
    { n: "HID-3", t: "Porsche Taycan mystery launch", br: "Mini GT", hid: 1, jan: "4897" }, { n: "MGT9-R", t: "Honda Civic RHD", br: "Mini GT", hid: 1, vof: "MGT9" },
    { n: "MGT9", t: "Honda Civic", br: "Mini GT" }, { n: "1941", t: "StreetScooter van", br: "Siku Super", bs: ["Siku"] }, { n: "1951", t: "Renault 4CV", br: "Norev", hid: 1 },
    { n: "LIVE-9", t: "Audi RS6 grey", br: "Mini GT" }, { n: "TO-HID", t: "x", br: "Mini GT", hid: 1 },
  ].map(d => ({ sh: [], bs: [d.br], q: 0, ...d, ...cars[d.n] }));
  const byNum = new Map(DATA.map(d => [d.n, d])), CAT_ALIAS = { "OLD-1": "KEPT-1", "OLD-2": "KEPT-2", "VERY-old-1": "KEPT-1", "LIVE-9": "KEPT-1", "GONE": "TO-HID" };
  const analyse = new Function("byNum", "DATA", "CAT_ALIAS", "_brandsCache", "_PLAIN_LETTERS", "api", "AUTH", "variantRowFor",
    ["heldBack", "brandsOf", "plainWords", "carForNumber", "onlyAYear"].map(fn).join("\n") + "\n" + between(csv, "function parseCSV(", "function plan(") +
    "\n" + lang + "\n" + rows + "\n" + inv + "\n" + load + "\nreturn { csv: t => analyse(parseCSV(t)), load, fuzzy, carFor };")(byNum, DATA, CAT_ALIAS, new WeakMap(), {},
      async p => p.startsWith("/invoice_imports") ? [{ id: 1, kind: "order" }] : lines.map((l, i) => ({ id: i, import_id: 1, raw_name: "", ...l })), { me: { id: "me" } }, n => byNum.get(n) || null);
  return { ...analyse, take: t => { const r = analyse.csv(t); return [r.matched.map(m => m.n).join(), r.missing.join()]; } };
}
const order = async (line, cars) => { const [im] = await page(cars, [line]).load(); return im.lines[0]; };

test("spreadsheet: an old number leads to the kept car, in any capitals", () => {
  assert.deepEqual(page().take("Number\nOLD-1\nold-2\nvery-OLD-1x\nVery-Old-1"), ["KEPT-1,KEPT-2", "very-OLD-1x"]);
});
test("spreadsheet: a hidden row is not found, a version and a live number are", () => {
  assert.deepEqual(page().take("Number\nHID-3\nGONE\nMGT9-R\nLIVE-9"), ["MGT9-R,LIVE-9", "HID-3,GONE"]);
});
test("spreadsheet: a car the member has on a hidden row is that row, by number and by barcode", () => {
  for (const have of [{ o: 1, q: 1 }, { o: 2, q: 1 }, { w: 1 }]) {
    assert.deepEqual(page({ "OLD-1": have }).take("Number\nOLD-1"), ["OLD-1", ""]);
    assert.deepEqual(page({ "OLD-1": have }).take("Barcode\n4895"), ["OLD-1", ""]);
    assert.deepEqual(page({ "HID-3": have }).take("Number\nHID-3"), ["HID-3", ""]);
  }
});
test("spreadsheet: barcodes follow the same rule", () => {
  assert.deepEqual(page().take("Barcode\n4895\n4896\n4897"), ["KEPT-1,KEPT-2", "4897"]);
});
test("spreadsheet: a bare year only counts with its maker beside it, or when the member has it", () => {
  assert.deepEqual(page().take("Number,Name\n1941,Willys Jeep"), ["", "1941 (looks like a year: add this car yourself)"]);
  assert.deepEqual(page().take("Number,Name\n1951,Norev Renault"), ["", "1951"]);
  assert.deepEqual(page().take("Number,Maker\n1941,SIKU"), ["1941", ""]);
  assert.deepEqual(page({ 1941: { o: 1, q: 1 } }).take("Number\n1941"), ["1941", ""]);
});
test("emailed order: an old number leads to the kept car and the change is saved", async () => {
  const l = await order({ matched_car_number: "OLD-1", match_method: "code", raw_name: "Skyline" });
  assert.deepEqual([l.matched_car_number, l._dirty, l._on, l.match_method], ["KEPT-1", true, true, "code"]);
});
test("emailed order: a hidden row and a bare year are left for the member to pick", async () => {
  for (const l of [{ matched_car_number: "HID-3", raw_name: "a thing" }, { matched_car_number: "1941", match_method: "code", raw_name: "Willys 1941" }, { matched_car_number: "1951", raw_name: "Norev 1951" }]) {
    const r = await order(l); assert.deepEqual([r.matched_car_number, r._on], [null, false], l.matched_car_number);
  }
  assert.equal((await order({ matched_car_number: "1941", match_method: "code", raw_name: "Siku 1941 van" })).matched_car_number, "1941");
  assert.equal((await order({ matched_car_number: "1941", match_method: "user", raw_name: "van" })).matched_car_number, "1941");
});
test("emailed order: a car the member has on a hidden row stays on that row", async () => {
  const l = await order({ matched_car_number: "OLD-1", match_method: "order", raw_name: "" }, { "OLD-1": { o: 2, q: 1 } });
  assert.deepEqual([l.matched_car_number, !!l._dirty], ["OLD-1", false]);
});
test("match by name: never a hidden row, unless the member has it", () => {
  assert.deepEqual(page().fuzzy("Nissan Skyline GT-R R34 blue", 5).map(x => x.n), ["KEPT-1"]);
  assert.deepEqual(page().fuzzy("Porsche Taycan mystery launch", 5), []);
  assert.equal(page({ "OLD-1": { o: 2, q: 1 } }).fuzzy("Nissan Skyline GT-R R34 blue", 1)[0].n, "OLD-1");
  assert.ok(page().fuzzy("Honda Civic RHD", 5).some(x => x.n === "MGT9-R"));
});

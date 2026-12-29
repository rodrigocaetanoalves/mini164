// node --test builder/test_visitor_fixes.mjs
// Read out of the real source, with no page and no server: plain letters in search, and the word shown while the app loads.
import test from "node:test"; import assert from "node:assert/strict"; import { readFileSync } from "node:fs";
const read = f => readFileSync(new URL(f, import.meta.url), "utf8");
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert.ok(i > -1 && j > i, a); return s.slice(i, j); };

const suffix = read("./src/app_suffix.js");
const plain = new Function(cut(suffix, "const _PLAIN_LETTERS", "function _wordsOf") + "; return plainWords;")();
test("letters that are not an accent are written plainly, in small and capital", () => {
  for (const [a, b] of [["Søren", "soren"], ["SØRENSEN", "sorensen"], ["Jæger", "jaeger"], ["Æ", "ae"], ["Łódź", "lodz"], ["œuvre", "oeuvre"], ["Đorđe", "dorde"],
    ["Þór", "thor"], ["ışık", "isik"], ["Alpinweiß", "alpinweiss"], ["Søren's", "sorens"], ["Søren’s", "sorens"]]) assert.equal(plain(a), b);
});
test("what was plain before stays the same", () => {
  for (const [a, b] of [["Citroën DS", "citroen ds"], ["Škoda", "skoda"], ["1:64", "1x64"], ["#23", "no 23"], ["AT&T", "at and t"], ["Rai's", "rais"], ["日産", "日産"]]) assert.equal(plain(a), b);
});

const shell = read("./src/index.shell.html");
const code = cut(shell, "  async function needApp(){", "  /* ---------- boot");
function page(gateOn, load) {
  const said = [], root = { firstChild: null, appendChild(p) { this.firstChild = p; } };
  const el = { gate: { classList: { contains: () => gateOn } }, approot: root, gateretry: null };
  const g = id => id === "apploading" ? root.firstChild : el[id];
  const document = { createElement: () => ({ setAttribute() {}, remove() { root.firstChild = null; } }) };
  const needApp = new Function("g", "say", "document", "loadApp", "showGate", "start", code + "; return needApp;")(g, m => said.push(m), document, load, () => {}, () => {});
  return { said, root, needApp };
}
const wait = ms => new Promise(r => setTimeout(r, ms));
test("slow, returning member: the empty page says it is loading", async () => {
  const p = page(false, () => wait(900)), done = p.needApp(); await wait(750);
  assert.match(p.root.firstChild.textContent, /^Loading the catalogue/); assert.equal(await done, true); assert.deepEqual(p.said, []);
});
test("slow, straight after signing in: the sign-in card says it", async () => {
  const p = page(true, () => wait(900)); assert.equal(await p.needApp(), true); assert.match(p.said[0], /^Signed in\. Loading/); assert.equal(p.root.firstChild, null);
});
test("fast: nothing is said, also not later", async () => { const p = page(false, () => wait(5)); await p.needApp(); await wait(750); assert.equal(p.root.firstChild, null); });
test("failed: the loading line goes and the reason is said", async () => {
  const p = page(false, () => wait(900).then(() => { throw new Error("x"); })); assert.equal(await p.needApp(), false);
  assert.equal(p.root.firstChild, null); assert.match(p.said.at(-1), /did not load/);
});

test("first page on a phone: 24 different photos, one short note, and signing out or an error shows the form", () => {
  const block = read("./src/blocks/26-redesign-step-8-start.html");
  const cars = new Function("return " + cut(block, "[\"LSRC152", ";"))(); assert.equal(new Set(cars).size, 24);
  assert.equal(shell.split('id="gatenoteshort"').length, 2); assert.match(shell, /You can make it private at any time\.<\/span><\/p>/);
  assert.match(cut(shell, "function showGate(which){", "gatetabs"), /classList\.remove\("m164choose"\)/);
});

test("early download: once only, never for people who save data, and a failure is harmless", async () => {
  const src = cut(shell, "  let early = null;", "  let appReady = null;");
  const run = (nav, fail) => { let n = 0; const f = new Function("keptApp", "navigator", "fetch", "APP_URL", "appReady", src + "; return () => { fetchEarly(); return early; };")
    (async () => "", nav, async () => { n++; if (fail) throw new Error("offline"); return { ok: true, text: async () => "app" }; }, "p/app.js", null); return [f, () => n]; };
  let [f, n] = run({}); f(); assert.equal(await f(), "app"); assert.equal(n(), 1);
  [f, n] = run({ connection: { saveData: true } }); assert.equal(f(), null); assert.equal(n(), 0);
  [f, n] = run({}, true); assert.equal(await f(), "");
});

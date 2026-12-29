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

/* o.stall: "answer" none comes, "body" it starts and hangs, "slow" it keeps moving for longer than the limit in all. Clock 100 times faster. */
const early = (first = {}) => {
  const o = first;
  const seen = { asked: [], stopped: 0, ran: [] };
  const src = cut(shell, "  async function fetchMoving(", "  async function keptApp(") + cut(shell, "  let early = null;", "  let appReady = null;")
    + "let appReady = null; const fetchAppOnce = async c => { ran.push(c || \"script tag\"); };"
    + cut(shell, "  let attempt = 0;", "  /* If it cannot be fetched at all");
  const get = async (u, how) => { seen.asked.push([u, how.priority]);
    const o = seen.asked.length > (first.times ?? 1) ? {} : first;      // the first answers go wrong, then the line is good again
    if (o.offline) throw new Error("offline");
    const end = new Promise((_, no) => how.signal.addEventListener("abort", () => { seen.stopped++; no(new Error("stopped")); })); end.catch(() => {});
    if (o.stall === "answer") await end;
    let n = 0; const text = "application";
    return new Response(new ReadableStream({ pull: async c => { if (o.stall === "body" && n) return end; if (o.stall === "slow") await new Promise(f => setTimeout(f, 12));
      n < text.length ? c.enqueue(Buffer.from(text[n++])) : c.close(); } }, { highWaterMark: 0 }), { status: o.status || 200 }); };
  const f = new Function("keptApp", "navigator", "fetch", "APP_URL", "ran", "keepApp", "window", "dropKept", "setTimeout", src + "; return { fetchEarly, loadApp };")
    (async () => o.kept || "", { connection: { saveData: !!o.saveData } }, get, "p/app.js", seen.ran, () => {}, {}, () => {}, (fn, ms) => setTimeout(fn, ms / 100));
  return { ...f, ...{ seen } };
};
test("early download: once only, never for people who save data, and a failure is harmless", async () => {
  let e = early(); e.fetchEarly(); e.fetchEarly(); await e.loadApp();
  assert.deepEqual(e.seen, { asked: [["p/app.js", "low"]], stopped: 0, ran: ["application"] });
  e = early({ kept: "kept copy" }); e.fetchEarly(); await e.loadApp(); assert.deepEqual([e.seen.asked.length, e.seen.ran], [0, ["kept copy"]]);
  e = early({ saveData: true }); e.fetchEarly(); await e.loadApp(); assert.deepEqual([e.seen.asked.length, e.seen.ran], [0, ["script tag"]]);
  e = early(); await e.loadApp(); assert.deepEqual([e.seen.asked.length, e.seen.ran], [0, ["script tag"]]);      // nothing fetched early: today's way
  for (const o of [{ offline: true }, { status: 404 }]) { e = early(o); e.fetchEarly(); await e.loadApp(); assert.deepEqual([e.seen.asked.length, e.seen.ran], [2, ["application"]]); }
});
test("early download that stalls: stopped, and signing in asks for the file again; a slow one is left to finish", { timeout: 5000 }, async () => {
  for (const stall of ["answer", "body"]) {
    const e = early({ stall }); e.fetchEarly(); await e.loadApp();
    assert.deepEqual([e.seen.stopped, e.seen.ran], [1, ["application"]]);
  }
  const from = Date.now(), e = early({ stall: "slow" }); e.fetchEarly(); await e.loadApp();
  assert.ok(Date.now() - from > 100); assert.deepEqual([e.seen.stopped, e.seen.ran], [0, ["application"]]);
});
test("a line that stalls again: each try is new and limited, and after three the person is told and can try again", { timeout: 5000 }, async () => {
  for (const stall of ["answer", "body"]) {
    let e = early({ stall, times: 3 }); e.fetchEarly(); await e.loadApp();
    assert.deepEqual([e.seen.stopped, e.seen.ran, e.seen.asked.map(x => x[0])], [3, ["application"], ["p/app.js", "p/app.js", "p/app.js?try=1", "p/app.js?try=2"]]);
    e = early({ stall, times: 4 }); e.fetchEarly(); await assert.rejects(e.loadApp()); assert.deepEqual([e.seen.stopped, e.seen.ran], [4, []]);
    await e.loadApp(); assert.deepEqual(e.seen.ran, ["application"]);      // the button: the limit still holds
  }
});

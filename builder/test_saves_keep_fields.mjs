// node --test builder/test_saves_keep_fields.mjs
// Read out of the real source, with no page and no server: a pretend account of pretend rows.
import test from "node:test"; import assert from "node:assert/strict"; import { readFileSync } from "node:fs";
const read = f => readFileSync(new URL(f, import.meta.url), "utf8");
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert.ok(i > -1 && j > i, a); return s.slice(i, j); };
const app = read("./src/app_suffix.js"), shell = read("./src/index.shell.html");

const APP = cut(app, "const EDIT_FIELDS", "const byNum") + cut(app, "const byNum", "function reindex()") + cut(app, "function num(v)", "function loadStore")
  + cut(app, "function ensureRow", "const capPending") + cut(app, "function queueWrite", "function markDirty") + cut(app, "function cpList", "function tallies")
  + cut(app, "function removeUserRow", "\n}\n") + "\n}\n" + cut(app, "async function saveChanges", "function looksLikeBackup") + cut(app, 'addEventListener("beforeunload", e =>', "(function bootLocal");
const SHELL = cut(shell, "  function loadSession(){", "  function saveSession(s){") + cut(shell, "  function saveSession(s){", "  /* ---------- account actions") + cut(shell, "  async function signOutNow(){", "  async function sendReset") + cut(shell, "  async function getUser(){", "  /* PAYWALL (draft). Calls one")
  + cut(shell, "  const adapter = {", "  /* ---------- preferences") + cut(shell, "  async function healAliases(rows){", "  /* An order is a purchase");
const LOAD = cut(shell, "    EDITS = {patches:{}, added:[], removed:[]};\n", "    if(_notInThisBuild.length){");
const BOOT = '    let welcome = "";\n' + cut(shell, "    sess = loadSession();\n    if(!sess){", "  /* WHOSE NAME AND FACE");

/* The account: rows by number. `net` can be told to fail. */
async function page(rows, { alias = {}, ask = () => true, net = {} } = {}) {
  const db = new Map(Object.entries(structuredClone(rows))), log = [], said = [], on = {}, files = [], gate = { hidden: true };
  let signedOut = 0;
  const fetch = async (url, o = {}) => {
    const u = decodeURIComponent(url), J = (x, status = 200) => new Response(status === 204 ? null : JSON.stringify(x), { status }), stop = net.on && net.on(u, o); if (stop) return stop;
    if (u.includes("/token")) return J({ access_token: "new", refresh_token: "r2", expires_at: 9e9 });
    if (u.includes("/user?") || u.endsWith("/user")) return J({ id: "me" });
    if (!u.includes("/user_cars")) return J({});
    if (o.method === "POST") { const b = JSON.parse(o.body); log.push("write " + b.car_number); db.set(b.car_number, b.data); return J(null, 204); }
    const n = (u.match(/car_number=eq\.(.*)$/) || [])[1];
    if (o.method === "DELETE") { log.push("delete " + n); db.delete(n); return J(null, 204); }
    return J([...db].filter(([k]) => !n || k === n).map(([car_number, data]) => ({ car_number, data: structuredClone(data) })));
  };
  const CAT = ["C1", "C2", "C3"].map(n => ({ n, t: "Title of " + n, br: "Mini GT", m: "Porsche", b: 1, s: 1, k: 0, e: 1, sh: [], i: "cat.jpg", v: 20, o: 0, bs: ["Mini GT"] }));
  const run = new Function("fetch", "CAT_ALIAS", "CAT", "confirm", "say", "toast", "addEventListener", "location", "files", "gate", "outside", `
    const setTimeout = (f, ms) => { const t = globalThis.setTimeout(f, ms); if(ms > 5000) t.unref(); return t; };      // the renewal timer must not hold the test open
    const DATA = [], SUPA = { key: "k", url: "" }, A = "https://x/auth/v1", R = "https://x/rest/v1", SKEY = "s", STORE_KEY = "g", OWNER_KEY = "o", PREF_KEYS = [], localStorage = { setItem() {}, removeItem() {}, getItem: () => '{"access_token":"a","refresh_token":"r","expires_at":9e9}' };
    const document = { getElementById: () => null, dispatchEvent() {} }, app = { toast, setSync() {} }, baseRows = () => CAT, clearSearchCache = () => {}, markDirty = () => {}, recount = () => {}, render = () => {}, setSync = () => {}, untoast = () => {}, saveStore = () => {}, fsQueue = () => {},
      applyDetail = () => {}, touchedData = () => {}, totalPaidOwned = () => 0, totalRetailStandIn = () => 0, download = async (n, s) => { files.push(JSON.parse(s)); }, variantRowFor = () => null, showGate = () => {}, start = async () => {}, g = () => gate;
    let sess = { access_token: "a", refresh_token: "r" }, me = { id: "me" }, prof = null, refreshTimer;
    function reindex() { byNum.clear(); DATA.forEach(d => byNum.set(d.n, d)); }
    ${APP}
    ${SHELL}
    async function open() { let rows = await pullCars(); ${LOAD} reindex(); DB = adapter; }
    async function boot() { ${BOOT}
    return { open, boot, patch, saveChanges, removeUserRow, signOutNow, unsavedCount, retryUnsaved, loadSession, req, getUser, idle: () => Promise.all([...writeQ.values()]), row: n => byNum.get(n), session: () => sess,
      restore: j => { EDITS = normaliseEdits(j.edits); DATA.length = 0; baseRows().forEach(d => DATA.push(structuredClone(d))); reindex(); applyEdits(); for (const n of new Set([...Object.keys(EDITS.patches), ...EDITS.added.map(x => x.n)])) queueWrite(n); } };`);
  const p = run(fetch, alias, CAT, m => { said.push(m); return ask(m); }, m => said.push(m), m => said.push(m), (k, f) => { on[k] = f; }, { reload() { signedOut++; } }, files, gate, 0);
  await p.open();
  return Object.assign(p, { db, log, said, on, files, gate, data: n => db.get(n), gone: () => signedOut, leave: () => { let asked = false; on.beforeunload({ preventDefault() { asked = true; } }); return asked; } });
}
const ORD = { id: "77", shop: "Shop", date: "2026-11-02", q: 1, pd: 12.5 };

test("an edit keeps order details, a row's payment date and a field nobody here knows", async () => {
  const p = await page({ C1: { o: 1, q: 1, note: "mine", pd: 12.5, ord: ORD, pdt: "2026-11-02", future: { a: [1, 2] } } });
  p.patch("C1", { note: "changed" }); await p.idle();
  assert.deepEqual(p.data("C1"), { o: 1, q: 1, note: "changed", pd: 12.5, ord: ORD, pdt: "2026-11-02", future: { a: [1, 2] } });
});
test("a field the member clears really goes, and stays gone after signing in again", async () => {
  const p = await page({ C1: { o: 1, q: 1, note: "mine", pd: 12.5, src: "Shop", ord: ORD } });
  p.patch("C1", { note: undefined, src: "", pd: null }); await p.idle(); assert.deepEqual(p.data("C1"), { o: 1, q: 1, ord: ORD });
  await p.open(); p.patch("C1", { c: "MINT" }); await p.idle(); assert.deepEqual(p.data("C1"), { o: 1, q: 1, c: "MINT", ord: ORD });
});
test("copies come back exactly, with fields inside them nobody here knows", async () => {
  const cp = [{ c: "MINT", x: "chase", pd: 9, pdt: "2026-01-02", new: 1 }, { c: "", x: "" }], p = await page({ C1: { o: 1, q: 2, cp } });
  p.patch("C1", { note: "n" }); await p.idle(); assert.deepEqual(p.data("C1").cp, cp);
});
test("the catalogue's own facts never enter a catalogue car's row; the member's own worth does", async () => {
  const p = await page({ C1: { o: 1, q: 1, t: "Old title", i: "old.jpg", ord: ORD }, C2: { o: 1, q: 1, va: 30, vc: "EUR", v: 25 } });
  p.patch("C1", { note: "n" }); p.patch("C2", { note: "n" }); await p.idle();
  assert.deepEqual(p.data("C1"), { o: 1, q: 1, note: "n", ord: ORD }); assert.deepEqual(p.data("C2"), { o: 1, q: 1, note: "n", va: 30, vc: "EUR", v: 25 });
});
test("a car the member added keeps its picture and everything else", async () => {
  const mine = { user: 1, t: "My car", br: "Own", m: "Fiat", b: 5, bs: ["Own"], o: 1, q: 1, v: 5, i: "pic.jpg", s: 1, k: 0, e: 1, sh: [["a", 1]], future: 1 }, p = await page({ X5: mine });
  p.patch("X5", { note: "n" }); await p.idle(); assert.deepEqual(p.data("X5"), { ...mine, note: "n" });
  p.removeUserRow("X5"); await p.idle(); assert.equal(p.db.has("X5"), false);
});
const AL = { alias: { OLD1: "C1", OLD1B: "C1" } };
test("only an old number: the row moves with everything on it", async () => {
  const p = await page({ OLD1: { user: 1, t: "Typed", o: 1, q: 1, note: "n", ord: ORD, future: 1 } }, AL);
  assert.deepEqual([...p.db], [["C1", { o: 1, q: 1, note: "n", ord: ORD, future: 1 }]]); assert.equal(p.row("C1").t, "Title of C1");
});
test("both numbers, the current one says nothing: the old row's note, price, copies and order move over first", async () => {
  const old = { o: 1, q: 1, note: "n", pd: 9, cp: [{ c: "MINT", x: "" }], ord: ORD, future: 1 }, p = await page({ C1: { o: 1, q: 1 }, OLD1: old }, AL);
  assert.deepEqual([...p.db], [["C1", old]]); assert.deepEqual(p.log, ["write C1", "delete OLD1"]); assert.equal(p.row("C1").note, "n");
});
test("both numbers and they disagree: nothing is deleted, not at sign-in and not at a later save", async () => {
  for (const [now, old] of [[{ note: "a" }, { note: "b" }], [{ pd: 5 }, { pd: 6 }], [{ cp: [{ c: "MINT" }] }, { cp: [{ c: "GOOD" }] }], [{ cp: [{ c: "MINT" }] }, { pd: 6 }], [{ ord: ORD }, { ord: { ...ORD, id: "78" } }], [{ q: 1 }, { q: 3 }], [{ o: 0 }, {}]]) {
    const rows = { C1: { o: 1, q: 1, ...now }, OLD1: { o: 1, q: 1, ...old } }, p = await page(rows, AL); assert.deepEqual(Object.fromEntries(p.db), rows); assert.deepEqual(p.log, []);
    p.patch("C1", { c: "FAIR" }); await p.idle(); assert.deepEqual(p.data("OLD1"), rows.OLD1); assert.deepEqual(p.data("C1"), { ...rows.C1, c: "FAIR" }); assert.equal(p.row("C1").note, now.note);
  }
});
test("both numbers saying the same, in another order: the old row goes, without a write", async () => {
  const p = await page({ C1: { o: 1, q: 1, ord: { id: "1", shop: "S" } }, OLD1: { ord: { shop: "S", id: "1" }, o: 1, q: 1 } }, AL); assert.deepEqual(p.log, ["delete OLD1"]);
});
test("two old numbers for one car: both are looked at", async () => {
  const p = await page({ OLD1: { o: 1, q: 1, note: "a" }, OLD1B: { o: 1, q: 1, src: "Shop" } }, AL); assert.deepEqual([...p.db], [["C1", { o: 1, q: 1, note: "a", src: "Shop" }]]);
  const q = await page({ OLD1: { o: 1, q: 1, note: "a" }, OLD1B: { o: 1, q: 1, note: "b" } }, AL); assert.deepEqual(Object.fromEntries(q.db), { C1: { o: 1, q: 1, note: "a" }, OLD1B: { o: 1, q: 1, note: "b" } });
});
test("the tidying fails half way: nothing is lost and a cleared note does not come back", async () => {
  let down = true; const net = { on: (u, o) => { if (down && o.method === "DELETE") throw new TypeError("network"); } };
  const p = await page({ C1: { o: 1, q: 1 }, OLD1: { o: 1, q: 1, note: "n" } }, { ...AL, net }); assert.equal(p.data("C1").note, "n"); assert.ok(p.db.has("OLD1"));
  down = false; p.patch("C1", { note: undefined }); await p.idle(); assert.deepEqual([...p.db], [["C1", { o: 1, q: 1 }]]);
});
test("the backup holds these fields, and restoring it into an empty account brings them back", async () => {
  const mine = { user: 1, t: "My car", br: "Own", m: "Fiat", bs: ["Own"], o: 1, q: 1, i: "pic.jpg" }, rows = { C1: { o: 1, q: 1, note: "n", ord: ORD, pdt: "2026-11-02", future: 1 }, C2: { o: 0, w: 1, future: 2 }, X5: mine };
  const p = await page(rows); await p.saveChanges(); const q = await page({}); q.restore(p.files[0]); await q.idle();
  assert.deepEqual(q.data("C1").ord, ORD); assert.equal(q.data("C1").pdt, "2026-11-02"); assert.equal(q.data("C1").future, 1); assert.equal(q.data("C2").future, 2); assert.equal(q.data("X5").i, "pic.jpg"); assert.deepEqual(q.row("C1").ord, ORD);
});
test("an old backup without these fields does not remove them from the account", async () => {
  const p = await page({ C1: { o: 1, q: 1, ord: ORD } }); p.restore({ edits: { patches: { C1: { o: 1, q: 1, note: "old" } } } }); await p.idle(); assert.deepEqual(p.data("C1"), { o: 1, q: 1, note: "old", ord: ORD }); assert.deepEqual(p.row("C1").ord, ORD);
});

const offline = { net: { on: (u, o) => { if (offline.down) throw new TypeError("network"); } }, down: false };
test("leaving the page: asked while a change is on its way or could not be sent, not otherwise", async () => {
  const p = await page({ C1: { o: 1, q: 1 } }, offline); assert.equal(p.leave(), false);
  p.patch("C1", { note: "n" }); assert.equal(p.leave(), true); await p.idle(); assert.equal(p.leave(), false);
  offline.down = true; p.patch("C1", { note: "m" }); await p.idle(); assert.equal(p.unsavedCount(), 1); assert.equal(p.leave(), true);
  offline.down = false; p.retryUnsaved(); await p.idle(); assert.equal(p.leave(), false); assert.equal(p.data("C1").note, "m");
});
test("sign out asks when something is unsaved, and only then", async () => {
  let yes = false; const p = await page({ C1: { o: 1, q: 1 }, C2: { o: 1, q: 1 } }, { net: offline.net, ask: () => yes });
  offline.down = true; p.patch("C1", { note: "m" }); p.patch("C2", { note: "m" }); await p.idle(); await p.signOutNow(); assert.equal(p.gone(), 0); assert.ok(p.session()); assert.match(p.said.at(-1), /^2 changes have not been saved/);
  yes = true; await p.signOutNow(); assert.equal(p.gone(), 1); assert.equal(p.leave(), false); offline.down = false;
  const q = await page({}, { ask: () => { throw new Error("asked"); } }); await q.signOutNow(); assert.equal(q.gone(), 1);
});
const stale = answer => ({ net: { on: (u, o) => u.includes("/token") ? answer() : u.includes("/rest") && o.headers.Authorization === "Bearer a" && stale.on ? new Response("{}", { status: 401 }) : null } });
test("a token refresh: no connection or a busy server keeps the member signed in, a refusal signs out", async () => {
  for (const [answer, out] of [[() => { throw new TypeError("network"); }, 0], [() => new Response("", { status: 503 }), 0], [() => new Response("", { status: 429 }), 0], [() => new Response("<html>", { status: 200 }), 0], [() => new Response("{}", { status: 400 }), 1]]) {
    stale.on = false; const p = await page({ C1: { o: 1, q: 1 } }, stale(answer)); stale.on = true;
    await assert.rejects(p.req("https://x/rest/v1/x")); assert.equal(p.gone(), out); assert.equal(!!p.session(), !out);
  }
  stale.on = false;
});
test("opening the page: no connection keeps the session and offers to try again, a refused session does not", async () => {
  offline.down = false; const p = await page({}, offline); offline.down = true; await p.boot(); assert.ok(p.session()); assert.equal(p.gate.hidden, false); assert.match(p.said.at(-1), /still signed in/); offline.down = false;
  const q = await page({}, { net: { on: u => u.endsWith("/user") ? new Response("{}", { status: 403 }) : null } }); await q.boot(); assert.equal(q.session(), null);
});

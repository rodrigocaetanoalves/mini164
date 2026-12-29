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

/* ---- Opening the page from the confirmation link. The real boot() with a pretend server. ---- */
const shellSrc = read("index.shell.html");
async function openWith(hash, user, stored = null) {
  const from = shellSrc.indexOf("  async function boot(){"), src = shellSrc.slice(from, shellSrc.indexOf("  /* WHOSE NAME AND FACE", from));
  const o = { words: [], gate: "", session: stored, address: "/" + hash, started: 0, reloads: 0, els: {} };
  const location = { hash, search: "", pathname: "/", reload() { o.reloads++; } }, history = { replaceState(a, b, u) { o.address = u; location.hash = ""; } };
  const g = id => (o.els[id] ||= { hidden: true, classList: { add() {} } });
  await new Function("o", "location", "history", "g", "user", `let sess = o.session, me, pendingRecovery; const watchPrefs = () => {}, scheduleRefresh = () => {}, app = { setSync() {}, toast: t => o.words.push(t) },
    saveSession = s => { sess = o.session = s; }, loadSession = () => o.session, showGate = v => { o.gate = v; }, say = t => o.words.push(t), getUser = user, start = async () => { o.started++; };
    ${src}
    return boot();`)(o, location, history, g, user);
  return o;
}
const LINK = "#access_token=t-new&expires_in=3600&refresh_token=r-new&token_type=bearer&type=signup";
const dropped = async () => { throw new TypeError("Failed to fetch"); }, refused = async () => { throw Object.assign(new Error("no"), { refused: true }); };
test("confirmation link without a connection: the session stays, with the try-again button", async () => {
  const o = await openWith(LINK, dropped);
  assert.equal(o.session.refresh_token, "r-new"); assert.equal(o.address, "/"); assert.equal(o.started, 0);
  assert.equal(o.words.length, 1); assert.match(o.words[0], /still signed in.*try again/i); assert.doesNotMatch(o.words[0], /Sign in to carry on/);
  assert.equal(o.els.gateretry.hidden, false); o.els.gateretry.onclick(); assert.equal(o.reloads, 1);
  const again = await openWith("", async () => ({ id: "me" }), o.session); assert.equal(again.started, 1);   // Try again: signed in
});
test("confirmation link: signed in with a welcome, or signed out when the server refuses it", async () => {
  let o = await openWith(LINK, async () => ({ id: "me" }));
  assert.deepEqual([o.started, o.address, o.session.refresh_token], [1, "/", "r-new"]); assert.match(o.words[0], /^Welcome/);
  o = await openWith(LINK, refused); assert.equal(o.session, null); assert.deepEqual(o.words, ["Sign in to carry on."]); assert.ok(!o.els.gateretry);
  o = await openWith(LINK, async () => ({ id: "old" }), { access_token: "a", refresh_token: "r-old" }); assert.equal(o.session.refresh_token, "r-old");
});

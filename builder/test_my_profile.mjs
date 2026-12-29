/* My profile, As others: the owner's page hidden by the server's own rules. Run: node --test builder/test_my_profile.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const app = readFileSync(new URL("./src/app_suffix.js", import.meta.url), "utf8");
const src = app.slice(app.indexOf("  function cpSeenAs("), app.indexOf("  const CP_SEES = "));
const { seen, hidden } = new Function(src + "; return { seen: cpSeenAs, hidden: cpHidden };")();
const card = { user_id: "x", is_self: true, unique_releases: 9, physical_pieces: 10, brands_collected: 2, marques_collected: 3, badges: 4, on_the_way: 1 };
const P = o => ({ collection_visibility: "private", wishlist_visibility: "private", activity_visibility: "private", rankings_opt_in: false, excluded_from_rankings: false, message_privacy: "everyone", ...o });
const row = (o, see, kind = "collector") => seen(card, P(o), kind, see);

test("who sees collection, want list and activity", () => {
  const want = { private: "", friends: "friend", public: "any follower friend", followers: "follower" };
  for (const see of ["any", "follower", "friend"]) {
    for (const v of ["private", "friends", "public"]) {
      assert.equal(row({ collection_visibility: v }, see).card.collection_visible, want[v].split(" ").includes(see), v + see);
      assert.equal(row({ wishlist_visibility: v }, see).card.wishlist_visible, want[v].split(" ").includes(see), v + see);
    }
    for (const v of ["private", "friends", "followers"])
      assert.equal(row({ activity_visibility: v }, see).card.activity_visible, want[v].split(" ").includes(see), v + see);
  }
});
test("no settings at all means nothing is visible", () => {
  const c = seen(card, {}, "collector", "friend").card;
  assert.deepEqual([c.collection_visible, c.wishlist_visible, c.activity_visible, c.unique_releases], [false, false, false, null]);
});
test("totals: with the collection, or in the open rankings, never as nought", () => {
  assert.equal(row({}, "any").card.unique_releases, null);
  assert.equal(row({ rankings_opt_in: true }, "any").card.unique_releases, 9);
  assert.equal(row({ rankings_opt_in: true }, "any").card.on_the_way, null);
  assert.equal(row({ rankings_opt_in: true, excluded_from_rankings: true }, "any").card.badges, null);
  assert.equal(row({ rankings_opt_in: true }, "friend", "test").card.badges, null);
  assert.equal(row({ collection_visibility: "friends" }, "friend").card.on_the_way, 1);
});
test("the page, the score and the buttons", () => {
  assert.equal(row({}, "any", "test").open, false); assert.equal(row({}, "friend", "test").open, true);
  assert.equal(row({}, "any").score, false); assert.equal(row({ rankings_opt_in: true }, "any").score, true);
  assert.equal(row({ rankings_opt_in: true, show_score: false }, "any").score, false);
  const c = row({}, "any").card; assert.deepEqual([c.is_self, c.friend_state, c.i_follow], [false, "none", false]);
});
test("the hidden list", () => {
  const all = { collection_visibility: "public", wishlist_visibility: "public", activity_visibility: "friends", rankings_opt_in: true };
  const ok = { flag: true, country: "GB", photos: [{ privacy: "friends", checked_at: "x" }] };
  assert.deepEqual(hidden(row(all, "friend"), P(all), "friend", ok), []);
  assert.deepEqual(hidden(row(all, "any"), P(all), "any", ok), ["Activity", "1 photo of your own"]);
  assert.ok(hidden(row(all, "friend"), P(all), "friend", { ...ok, flag: false }).includes("Country flag"));
});
test("settings are always asked for by the member's own id", () => {
  assert.equal(app.split("/user_privacy?select=").length - 1, (app.match(/\/user_privacy\?select=[a-z_*,]+&user_id=eq\./g) || []).length);
});

/* ---- The page itself, run against a pretend page and a pretend server that answers slowly. ---- */
import vm from "node:vm";
const LEVELS = ["collection_visibility", "wishlist_visibility", "activity_visibility"];
const sleep = ms => new Promise(r => setTimeout(r, ms));
function world(over = {}) {
  const ME = "me-1", server = { user_id: ME, collection_visibility: "public", wishlist_visibility: "public", activity_visibility: "private",
    rankings_opt_in: true, value_ranking_opt_in: false, excluded_from_rankings: false, message_privacy: "everyone", show_score: true, show_badge_count: true, show_honour: true };
  const w = { server, kind: "collector", delay: {}, fail: {}, said: [], sent: [], reads: 0, ...over };
  const own = { ...card, user_id: ME, username: "me", display_name: "Me", collection_visible: true, wishlist_visible: true, activity_visible: true, badges: 0 };
  const answer = {
    collector_card: () => [own], view_showcase: () => [{ car_number: "SHOWN1", slot: 1 }], view_badges: () => [],
    followers_of: () => [{ user_id: "f1", username: "late_follower", display_name: "Late follower" }], view_activity: () => [], view_collection: () => [], view_wishlist: () => [],
    collection_size: () => 0, wishlist_size: () => 0, my_show_flag: () => true, my_country: () => "GB",
    set_privacy: a => { w.sent.push(a); LEVELS.forEach((k, i) => { server[k] = [a.collection, a.wishlist, a.activity][i]; }); server.rankings_opt_in = a.rankings; server.value_ranking_opt_in = a.value_rank; return "ok"; }
  };
  const AUTH = { me: { id: ME }, async restJSON(path, o = {}) {
    const name = path.match(/^\/(?:rpc\/)?(\w+)/)[1], key = o.method === "PATCH" ? "patch" : name, body = o.body ? JSON.parse(o.body) : {};
    const f = w.fail[key];
    if (f === "before") throw new TypeError("no connection");
    let out;
    if (key === "patch") { Object.assign(server, body); out = null; }
    else if (name === "user_privacy") { w.reads++; out = [{ ...server }]; }
    else if (name === "profiles") out = [{ kind: w.kind }];
    else if (name === "user_photos") out = [];
    else if (key !== "set_privacy") out = answer[name] ? answer[name](body) : [];
    await sleep(w.delay[key] || 1);
    if (key === "set_privacy") out = answer.set_privacy(body);   // the slow part comes before the server writes
    if (f === "after") throw new TypeError("answer lost");
    return out;
  } };
  const els = {}, on = {};
  const el = id => els[id] ||= { id, innerHTML: "", style: {}, dataset: {}, hidden: false, disabled: false, parentNode: null, children: [], contains: () => false, classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    querySelector: () => null, querySelectorAll: () => [], setAttribute() {}, getAttribute: () => null, focus() {}, addEventListener() {}, appendChild() {}, insertBefore() {}, remove() {} };
  const document = { getElementById: el, querySelector: () => null, querySelectorAll: () => [], createElement: () => el("new" + Math.random()), body: el("body"), activeElement: null,
    addEventListener: (t, fn) => (on[t] ||= []).push(fn) };
  const ctx = { AUTH, document, console, setTimeout: (f, ms) => setTimeout(f, Math.min(ms || 0, 60) / (ms >= 20000 ? 0.12 : 1)), clearTimeout, AbortController, URL, URLSearchParams,
    location: { hash: "", pathname: "/", search: "" }, history: { replaceState() {}, pushState() {} }, localStorage: { getItem: () => null, setItem() {} },
    confirm: () => true, toast: m => w.said.push(m), addEventListener() {}, scrollTo() {}, encodeURIComponent };
  Object.assign(ctx, { EXTRA_VIEWS: {}, VIEW_HEAD: {}, render() {} });
  ctx.window = ctx; vm.createContext(ctx);
  const start = app.indexOf("const PRIVACY = {"), mid = app.indexOf("(function", start), prof = app.lastIndexOf("(function(){", app.indexOf("  function cpSeenAs("));
  let end = app.indexOf("\n})();", prof) + 6;
  vm.runInContext(app.slice(start, mid) + "\nwindow.PRIVACY = PRIVACY;", ctx);
  vm.runInContext(app.slice(prof, end), ctx);
  const press = (data, sel = "button") => { const b = { dataset: data, closest: q => q.split(",").some(x => x.trim() === "button") ? b : null, setAttribute() {} };
    return Promise.all(on.click.map(f => f({ target: b, preventDefault() {}, stopPropagation() {} }))); };
  const choose = (k, v) => { const s = { dataset: { cplevel: k }, value: v, closest: () => null }; on.change.forEach(f => f({ target: s })); return s; };
  return Object.assign(w, { ME, ctx, el, press, choose, open: () => ctx.openCollectorProfile(ME), P: ctx.PRIVACY,
    page: () => el("cp-head").innerHTML + el("cp-body").innerHTML + el("cp-tabs").innerHTML, picked: k => (el("cp-head").innerHTML.match(new RegExp(`data-cplevel="${k}"[^]*?value="(\\w+)" selected`)) || [])[1] });
}
async function ready(w) { await w.open(); await sleep(40); return w; }

test("1. two quick changes are both kept, and the page shows what the server holds", async () => {
  const w = await ready(world({ delay: { set_privacy: 40 } }));
  w.choose("collection_visibility", "private"); w.choose("wishlist_visibility", "private");
  await sleep(5); await w.P.idle(); await sleep(20);
  assert.deepEqual(LEVELS.map(k => w.server[k]), ["private", "private", "private"]);
  await w.open(); await sleep(40);
  assert.deepEqual(LEVELS.map(w.picked), ["private", "private", "private"]);
});
test("1. the older Privacy screen and the phone switches save through the same queue", async () => {
  assert.equal(app.split('rpc("set_privacy"').length, 1); assert.equal(app.split('"/rpc/set_privacy"').length, 2);
  const phone = readFileSync(new URL("./src/blocks/19-redesign-step-6-start.html", import.meta.url), "utf8");
  assert.ok(phone.includes("PRIVACY.save(AUTH.me.id, change)")); assert.ok(!phone.includes("/user_privacy?"));
  const w = world({ delay: { set_privacy: 20, patch: 20 } });
  await Promise.all([w.P.save(w.ME, { collection_visibility: "friends" }), w.P.save(w.ME, { show_score: false }), w.P.save(w.ME, { value_ranking_opt_in: true })]);
  assert.deepEqual([w.server.collection_visibility, w.server.show_score, w.server.value_ranking_opt_in, w.server.wishlist_visibility], ["friends", false, true, "public"]);
});
test("2. a lost answer is checked on the server before anything is said", async () => {
  let w = world({ fail: { set_privacy: "after" } });
  let r = await w.P.save(w.ME, { collection_visibility: "private" });
  assert.deepEqual([r.ok, r.row.collection_visibility, w.P.words(r)], [true, "private", "Saved."]);
  w = world({ fail: { set_privacy: "before" } });
  r = await w.P.save(w.ME, { collection_visibility: "private" });
  assert.deepEqual([r.ok, r.row.collection_visibility], [false, "public"]); assert.match(w.P.words(r), /^Not saved/);
  w = await ready(world({ fail: { set_privacy: "after" }, delay: { set_privacy: 20 } }));
  w.choose("collection_visibility", "private"); await sleep(12); w.fail.user_privacy = "before";
  await w.P.idle(); await sleep(20);
  assert.match(w.said.at(-1), /not certain/); assert.equal(w.picked("collection_visibility"), undefined);
  assert.match(w.page(), /could not be read/);
});
test("3. As others reads the settings again on each press", async () => {
  const w = await ready(world());
  w.server.collection_visibility = "private"; w.server.show_badge_count = false;     // changed on the phone or another screen
  await w.press({ cpsee: "any" });
  assert.equal(w.ctx.CP_SEEN.card.collection_visible, false); assert.equal(w.ctx.CP_SEEN.face.show_badge_count, false);
  assert.match(w.el("cp-hid").innerHTML, /<li>Collection<\/li>/);
  w.fail.user_privacy = "before"; await w.press({ cpsee: "friend" });
  assert.equal(w.ctx.CP_SEEN, null); assert.match(w.said.at(-1), /could not be read/);
});
test("4. a closed page stays closed while the page behind it is still loading", async () => {
  const w = world({ kind: "test", delay: { view_showcase: 60 } }), opened = w.open();
  await sleep(25); await w.press({ cpsee: "any" });
  const shut = w.page(); assert.match(shut, /not open to you/);
  await opened; await sleep(30);
  assert.equal(w.page(), shut); assert.ok(!w.page().includes("SHOWN1"));
});
test("5. a page opened again during a save shows the new setting, and the hidden list is cleared", async () => {
  const w = await ready(world({ delay: { set_privacy: 60 } }));
  await w.press({ cpsee: "any" }); assert.ok(w.el("cp-hid").innerHTML); await w.press({ cpsee: "" });
  w.el("cp-hid").innerHTML = "left over"; w.choose("collection_visibility", "private"); await sleep(5);
  const again = w.open(); assert.equal(w.el("cp-hid").innerHTML, "");
  await again; await w.P.idle(); await sleep(30);
  assert.equal(w.picked("collection_visibility"), "private");
});
test("5. a late followers list does not land inside As others", async () => {
  const w = await ready(world({ delay: { followers_of: 50 } }));
  const list = w.press({ cppeople: "followers" }); await sleep(5); await w.press({ cpsee: "any" }); await list; await sleep(70);
  assert.ok(!w.page().includes("Late follower"));
});
test("6. a photo line follows the server's own rule: activity and collection, not the photo", () => {
  const c = row({ activity_visibility: "followers", collection_visibility: "public" }, "follower").card;
  assert.deepEqual([c.activity_visible, c.collection_visible], [true, true]);
});

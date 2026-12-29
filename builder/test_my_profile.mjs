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

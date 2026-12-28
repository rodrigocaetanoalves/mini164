// The Google side of the gifted month against the real SQL, on a local database (PGlite), with a pretend Google.
// PGLITE=/path/to/@electric-sql/pglite/dist/index.js node --test supabase/functions/google-billing/tests/
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { handle } from "../handler.ts";

const skip = process.env.PGLITE ? false : "PGLITE is not set";
const ME = "11111111-2222-4333-8444-555555555555", DAY = 864e5, iso = (ms) => new Date(ms).toISOString();
const NOW = Math.floor(Date.now() / 1000) * 1000, END = NOW + 30 * DAY, GIFT = NOW + 20 * DAY;
let db;
if (!skip) {
  const { PGlite } = await import(pathToFileURL(process.env.PGLITE).href);
  db = new PGlite();
  await db.exec(`create role anon; create role authenticated; create role service_role; create schema auth; create schema private;
create table auth.users(id uuid primary key); insert into auth.users values ('${ME}');
create table billing_events(provider text, event_id text, event_type text, livemode boolean, user_id uuid, outcome text, processed_at timestamptz, primary key(provider,event_id));
create table entitlements(user_id uuid not null, kind text not null, provider text not null, status text not null, plan_code text, provider_customer_id text, provider_subscription_id text,
 current_period_end timestamptz, cancel_at_period_end boolean not null default false, source_observed_at timestamptz not null default now(), last_event_id text, reason text,
 founding_notified_at timestamptz, granted_at timestamptz not null default now(), updated_at timestamptz not null default now(), primary key(user_id,kind));`);
  await db.exec(readFileSync(new URL("../../billing-webhook/tests/billing_apply_event.sql", import.meta.url), "utf8"));
  await db.exec(readFileSync(new URL("../../../migrations/20261228210000_gift_days_kept.sql", import.meta.url), "utf8"));
}
const one = async (q, p = []) => (await db.query(q, p)).rows[0];
const call = async (f, a) => (await one(`select public.${f}(${a.map((_, i) => "$" + (i + 1)).join(",")}) v`, a)).v;

async function start() {
  await db.exec("delete from entitlements; delete from billing_events; delete from private.gift_days");
  await db.query("insert into entitlements(user_id,kind,provider,status,plan_code,current_period_end,cancel_at_period_end,reason,source_observed_at) values ($1,'subscription','admin','trialing','monthly',$2,true,'promo',$3)", [ME, iso(GIFT), iso(NOW - DAY)]);
  const g = { etag: 1, end: END, state: "ACTIVE", acked: false, defers: 0, fail: null, n: 0 };
  const d = {
    member: async () => ME, memberExists: async () => true, pushOk: async () => true, now: () => Date.now(), uuid: () => "u" + ++g.n,
    subscription: async () => ({ etag: "E" + g.etag, subscriptionState: "SUBSCRIPTION_STATE_" + g.state, acknowledgementState: g.acked ? "" : "ACKNOWLEDGEMENT_STATE_PENDING",
      externalAccountIdentifiers: { obfuscatedExternalAccountId: ME }, lineItems: [{ productId: "collector", expiryTime: iso(g.end), offerDetails: { basePlanId: "monthly" } }] }),
    acknowledge: async () => { g.acked = true; g.etag++; },
    entitlements: async () => (await db.query("select * from entitlements where user_id=$1", [ME])).rows.map((r) => ({ ...r, current_period_end: r.current_period_end?.toISOString() ?? null })),
    apply: (id, type, live, user, e) => call("billing_apply_event", ["google_play", id, type, live, user, JSON.stringify(e)]),
    giftDue: async (t) => (await call("gift_days_due", ["google_play", t]))?.toISOString() ?? null,
    giftStopped: (u, t, at) => call("gift_plan_stopped", [u, "google_play", t, at]), giftDone: (t) => call("gift_days_done", ["google_play", t]), giftRefused: (t, why) => call("gift_days_failed", ["google_play", t, why]),
    defer: async (_t, etag, s) => { if (g.fail) throw Object.assign(new Error("google defer " + g.fail), { status: g.fail }); assert.equal(etag, "E" + g.etag); g.etag++; g.defers++; g.end += s * 1000; return iso(g.end); },
  };
  const post = async (body) => { const r = await handle(new Request("https://x/", { method: "POST", headers: { authorization: "Bearer x" }, body: JSON.stringify(body) }), d); return [r.status, await r.json()]; };
  return { g, app: () => post({ purchase_token: "tok" }), push: (id) => post({ message: { messageId: id, data: btoa(JSON.stringify({ packageName: "com.mymini164.android", subscriptionNotification: { notificationType: 4, purchaseToken: "tok" } })) } }) };
}
const row = () => one("select * from entitlements where user_id=$1", [ME]), days = () => one("select * from private.gift_days");
const near = (a, ms) => assert.ok(Math.abs(+new Date(a) - ms) < 6e4, `${a} is not near ${iso(ms)}`);

test("the free days are added once, and stored", { skip }, async () => {
  const w = await start(); assert.equal((await w.app())[1].gift, "kept"); await w.push("m1"); await w.push("m1");
  assert.equal(w.g.defers, 1); near((await row()).current_period_end, END + 20 * DAY); assert.ok((await days()).extended_at);
});
test("a message set aside as old adds the days the app could not", { skip }, async () => {
  const w = await start(); w.g.fail = 503; assert.equal((await w.app())[1].gift, "failed"); w.g.fail = null;
  await db.query("update entitlements set source_observed_at=now()+interval '1 hour'");
  const [code, b] = await w.push("m2"); assert.equal(code, 200); assert.equal(b.gift, "kept"); assert.equal(w.g.defers, 1); assert.ok((await days()).extended_at);
  assert.equal((await one("select outcome from billing_events where event_id='m2'")).outcome, "stale");
});
test("refused for good: written down once, never asked again", { skip }, async () => {
  const w = await start(); w.g.fail = 400; assert.equal((await w.app())[1].gift, "owed"); assert.equal((await days()).failed_why, "400");
  w.g.fail = null; assert.equal((await w.push("m3"))[1].gift, undefined); assert.equal(w.g.defers, 0); assert.equal((await row()).provider, "google_play");
});
test("renewed before the days were added: written down as owed", { skip }, async () => {
  const w = await start(); w.g.fail = 503; await w.app(); w.g.fail = null; w.g.end = END + 30 * DAY;
  assert.equal((await w.push("m4"))[1].gift, "owed"); assert.match((await days()).failed_why, /renewed/); assert.equal((await days()).extended_at, null);
});
test("refunded at once: the gift comes back, once, and no days are added", { skip }, async () => {
  const w = await start(); w.g.fail = 503; await w.app(); w.g.fail = null; w.g.state = "EXPIRED"; await w.push("m5");
  let r = await row(); assert.equal(r.provider, "admin"); near(r.current_period_end, GIFT);
  assert.equal((await w.push("m6"))[1].gift, undefined); r = await row(); assert.equal(r.provider, "admin"); assert.equal(w.g.defers, 0);
});

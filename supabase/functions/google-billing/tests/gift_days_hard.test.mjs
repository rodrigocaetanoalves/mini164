// Sceptical cases for pull request 156: the real handler on the real SQL (PGlite), with a pretend Google that checks
// the etag and refuses less than one day or more than a year, as Google's guide says. No network, no money, no member.
// PGLITE=/path/to/@electric-sql/pglite/dist/index.js node --test gift_days_hard.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { handle } from "../handler.ts";
if (!process.env.PGLITE) { console.log('skipped: PGLITE is not set'); process.exit(0); }
const { PGlite } = await import(pathToFileURL(process.env.PGLITE).href);
const ME = "11111111-2222-4333-8444-555555555555", DAY = 864e5, iso = (ms) => new Date(ms).toISOString();
const db = new PGlite();
await db.exec(`create role anon; create role authenticated; create role service_role; create schema auth; create schema private;
create table auth.users(id uuid primary key); insert into auth.users values ('${ME}');
create table billing_events(provider text, event_id text, event_type text, livemode boolean, user_id uuid, outcome text, processed_at timestamptz, primary key(provider,event_id));
create table entitlements(user_id uuid not null, kind text not null, provider text not null, status text not null, plan_code text, provider_customer_id text, provider_subscription_id text,
 current_period_end timestamptz, cancel_at_period_end boolean not null default false, source_observed_at timestamptz not null default now(), last_event_id text, reason text,
 founding_notified_at timestamptz, granted_at timestamptz not null default now(), updated_at timestamptz not null default now(), primary key(user_id,kind));`);
await db.exec(readFileSync(new URL("../../billing-webhook/tests/billing_apply_event.sql", import.meta.url), "utf8"));
await db.exec(readFileSync(new URL("../../../migrations/20261228210000_gift_days_kept.sql", import.meta.url), "utf8"));
const one = async (q, p = []) => (await db.query(q, p)).rows[0];
let subs, down, clock, n = 0, defers;
const err = (status, code = "") => Object.assign(new Error("google defer " + status), { status, code, etag: false });
const deps = {
  member: async () => ME, memberExists: async () => true, pushOk: async () => true, uuid: () => "u" + ++n, now: () => Date.now() + (clock += 5),
  subscription: async (t) => { const s = subs[t]; return s && { etag: "E" + s.v, subscriptionState: "SUBSCRIPTION_STATE_" + s.state, acknowledgementState: s.ack ? "X" : "ACKNOWLEDGEMENT_STATE_PENDING",
    externalAccountIdentifiers: { obfuscatedExternalAccountId: ME }, ...(s.replaced ? { canceledStateContext: { replacementCancellation: {} } } : {}), lineItems: [{ productId: "collector", expiryTime: iso(s.end), offerDetails: { basePlanId: s.plan } }] }; },
  acknowledge: async (_p, t) => { subs[t].ack = true; subs[t].v++; },
  entitlements: async () => (await db.query("select * from entitlements")).rows.map((r) => ({ ...r, current_period_end: r.current_period_end?.toISOString() ?? null })),
  apply: async (...a) => (await one("select public.billing_apply_event('google_play',$1,$2,$3,$4,$5) v", [a[0], a[1], a[2], a[3], JSON.stringify(a[4])])).v,
  giftDue: async (t) => (await one("select public.gift_days_due('google_play',$1) v", [t])).v?.toISOString() ?? null,
  defer: async (t, etag, s) => { if (down) throw err(503); const x = subs[t]; if (etag !== "E" + x.v) throw err(409); if (s < 86400 || s > 366 * 86400) throw err(400, "INVALID_ARGUMENT"); x.v++; x.end += s * 1000; defers++; return iso(x.end); },
  giftDone: async (t) => { await db.query("select public.gift_days_done('google_play',$1)", [t]); },
  giftStopped: async (u, t, at) => { await db.query("select public.gift_plan_stopped($1,'google_play',$2,$3)", [u, t, at]); },
  giftRefused: async (t, w) => { await db.query("select public.gift_days_failed('google_play',$1,$2)", [t, w]); },
};
const post = async (b) => { const r = await handle(new Request("https://x/", { method: "POST", headers: { authorization: "Bearer j" }, body: JSON.stringify(b) }), deps); return [r.status, await r.json()]; };
const app = (t) => post({ purchase_token: t });
const push = (t, type = 2) => post({ message: { messageId: "m" + ++n, data: btoa(JSON.stringify({ packageName: "com.mymini164.android", subscriptionNotification: { notificationType: type, purchaseToken: t } })) } });
const row = () => one("select * from entitlements"), gift = (t) => one("select * from private.gift_days where subscription_id=$1", [t]);
const start = async (daysLeft = 20) => { clock = 0; down = false; defers = 0; subs = {}; await db.exec("delete from entitlements; delete from billing_events; delete from private.gift_days");
  await db.query("insert into entitlements(user_id,kind,provider,status,plan_code,current_period_end,cancel_at_period_end,reason,source_observed_at) values ($1,'subscription','admin','trialing','monthly',$2,true,'promo',$3)", [ME, iso(Date.now() + daysLeft * DAY), iso(Date.now() - DAY)]); };
const buy = (t, plan = "monthly", days = 30) => { subs[t] = { v: 1, state: "ACTIVE", ack: false, plan, end: Date.now() + days * DAY }; };
const left = (d) => Math.round((+new Date(d) - Date.now()) / DAY);

test("K. normal: 20 free days added once, app and push", async () => { await start(); buy("t1"); const [c, b] = await app("t1"); assert.equal(c, 200); assert.equal(b.gift, "kept"); await push("t1", 4); await push("t1", 9);
  assert.equal(defers, 1); assert.equal(left((await row()).current_period_end), 50); });
test("L. what the app is told as the end date after the days were added", async () => { await start(); buy("t1"); const [, b] = await app("t1"); assert.equal(left(b.expires_at), 50); });
test("M. Google is down at purchase, the next message is the renewal: the days are still owed", async () => { await start(); buy("t1"); down = true; await app("t1"); down = false;
  subs.t1.end += 30 * DAY; subs.t1.v++;   // renewed and charged
  await push("t1", 2); const g = await gift("t1"); console.log("defers", defers, "marked done", !!g.extended_at, "failed", !!g.failed_at, "end in", left((await row()).current_period_end));
  assert.ok(defers === 1 || !g.extended_at, "marked as added although nothing was added"); });
test("N. less than one day of gift left", async () => { await start(0.5); buy("t1"); const [, b] = await app("t1"); console.log(b, (await gift("t1")).failed_why); assert.equal(b.gift, "kept"); });
test("O. push set aside as stale while the app's own move fails: does anything try again?", async () => { await start(); buy("t1"); await app("t1").then(() => 0);
  await start(); buy("t1"); down = true; clock = 5000; await app("t1"); clock = 0; down = false; const r = await push("t1", 4); console.log(r, "defers", defers); assert.equal(defers, 1); });
test("P. refund during the gift: the gift comes back", async () => { await start(); buy("t1"); await app("t1"); subs.t1.state = "EXPIRED"; subs.t1.end = Date.now() - 1000; await push("t1", 12); const r = await row(); assert.equal(r.provider, "admin"); assert.equal(left(r.current_period_end), 20); });
test("Q. monthly, switched to yearly (new token), then refunded during the gift: does the gift come back?", async () => { await start(); buy("t1"); await app("t1"); buy("t2", "yearly", 365); subs.t1.state = "EXPIRED"; subs.t1.end = Date.now() - 1; await app("t2"); await push("t1", 13);
  assert.equal((await row()).provider_subscription_id, "t2"); subs.t2.state = "EXPIRED"; subs.t2.end = Date.now() - 1; await push("t2", 12); const r = await row(); console.log(r.provider, r.status); assert.equal(r.provider, "admin"); });
test("R. gift ended by an admin does not come back; a new purchase after a refund keeps what is left, once", async () => { await start(); buy("t1"); await app("t1"); subs.t1.state = "EXPIRED"; subs.t1.end = Date.now() - 1; await push("t1", 12);
  buy("t3"); await app("t3"); assert.equal(defers, 2); assert.equal(left(subs.t3.end), 50); });
test("S. a slow call that read ACTIVE before the refund lands after it", async () => { await start(); buy("t1"); const real = deps.subscription; let hold; const old = await real("t1");
  const gate = new Promise((r) => hold = r); let first = true; deps.subscription = async (t) => { if (first) { first = false; await gate; return old; } return real(t); };
  const slow = app("t1"); await new Promise((r) => setTimeout(r, 5)); clock = 1000; subs.t1.state = "EXPIRED"; subs.t1.end = Date.now() - 1; await push("t1", 12); hold(); console.log(await slow); deps.subscription = real;
  const r = await row(); console.log(r.provider, r.status, left(r.current_period_end)); assert.equal(r.provider, "admin"); });
test("T. paid plan cancelled for later, after the days were added: keeps them", async () => { await start(); buy("t1"); await app("t1"); subs.t1.state = "CANCELED"; subs.t1.v++; await push("t1", 3); const r = await row(); assert.equal(r.cancel_at_period_end, true); assert.equal(left(r.current_period_end), 50); });

test("U. changed to yearly before the days were added: they are added to the yearly plan, once", async () => { await start(); buy("t1"); down = true; await app("t1"); down = false; buy("t2", "yearly", 365); subs.t1.state = "EXPIRED"; subs.t1.replaced = true; subs.t1.end = Date.now() - 1; await app("t2"); await push("t2", 4);
  assert.equal(defers, 1); assert.equal(left(subs.t2.end), 385); assert.equal(left((await row()).current_period_end), 385); assert.ok((await gift("t1")).restored_at); });
test("V. the message about the old plan comes before the new one: no extra days", async () => { await start(); buy("t1"); await app("t1"); subs.t1.state = "EXPIRED"; subs.t1.replaced = true; subs.t1.end = Date.now() - 1; buy("t2", "yearly", 365); await push("t1", 13);
  assert.equal((await row()).provider, "google_play"); await app("t2"); assert.equal(defers, 1); assert.equal((await row()).provider_subscription_id, "t2"); subs.t2.state = "EXPIRED"; subs.t2.end = Date.now() - 1; await push("t2", 12); assert.equal((await row()).provider, "admin"); assert.equal(left((await row()).current_period_end), 20); });
test("W. less than a day left, the answer from Google is lost: not added twice", async () => { await start(0.5); buy("t1"); const real = deps.defer; deps.defer = async (...a) => { await real(...a); throw new Error("timed out"); }; const [, b] = await app("t1"); assert.equal(b.gift, "failed"); deps.defer = real; const [c] = await push("t1", 4);
  assert.equal(c, 200); assert.equal(defers, 1); assert.ok((await gift("t1")).extended_at); assert.equal(left((await row()).current_period_end), 31); });
test("X. Google says 401: tried again, not written off", async () => { await start(); buy("t1"); const real = deps.defer; deps.defer = async () => { throw err(401); }; const [, b] = await app("t1"); assert.equal(b.gift, "failed"); deps.defer = real; await push("t1", 4); assert.equal(defers, 1); assert.equal((await gift("t1")).failed_at, null); });

test("Y. refunded while Google is moving the date: the gift is back and stays", async () => { await start(); buy("t1"); const real = deps.defer; deps.defer = async (...a) => { const e = await real(...a); subs.t1.state = "EXPIRED"; subs.t1.end = Date.now() - 1; deps.defer = real; await push("t1", 12); return e; };
  await app("t1"); const r = await row(); assert.equal(r.provider, "admin"); assert.equal(left(r.current_period_end), 20); });

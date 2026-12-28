// The gifted month kept when a member subscribes early. The real functions and the real SQL, on a local
// database (PGlite), with a pretend Paddle. No network, no money, no member.
// PGLITE=/path/to/@electric-sql/pglite/dist/index.js node --test supabase/functions/billing-webhook/tests/
import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
import { createHmac } from "node:crypto";
import { pathToFileURL } from "node:url";

const { PGlite } = await import(pathToFileURL(process.env.PGLITE).href);
registerHooks({
  resolve: (s, c, n) => s.startsWith("jsr:@supabase") ? { url: "stub:supabase", shortCircuit: true } : n(s, c),
  load: (u, c, n) => {
    if (u === "stub:supabase") return { format: "module", shortCircuit: true, source: "export const createClient = () => globalThis.__sb;" };
    if (u.endsWith("paddle.ts")) return { format: "module-typescript", shortCircuit: true, source: readFileSync(new URL(u), "utf8")
      .replace("constructor(public status: number, public code: string | null, public detail: string | null) {\n    super(`paddle ${status} ${code ?? ''}`);",
        "status: number; code: string | null; detail: string | null;\n  constructor(status: number, code: string | null, detail: string | null) {\n    super(`paddle ${status} ${code ?? ''}`); this.status = status; this.code = code; this.detail = detail;") };
    return n(u, c);
  },
});
const ENV = { SUPABASE_URL: "http://x", SUPABASE_SERVICE_ROLE_KEY: "x", PADDLE_API_KEY: "pdl_sdbx_apikey_test", PADDLE_WEBHOOK_SECRET: "pdl_ntfset_test" };
globalThis.Deno = { env: { get: (k) => ENV[k] } };
const ME = "11111111-2222-4333-8444-555555555555", OTHER = "99999999-2222-4333-8444-555555555555";
const DAY = 864e5, iso = (ms) => new Date(ms).toISOString();

const db = new PGlite();
await db.exec(`create role anon; create role authenticated; create role service_role; create schema auth; create schema private;
create table auth.users(id uuid primary key); insert into auth.users values ('${ME}'),('${OTHER}');
create table paywall_plans(code text primary key, paddle_price_id text, active boolean default true); insert into paywall_plans values ('monthly','pri_m'),('yearly','pri_y');
create table billing_customers(user_id uuid, provider text, provider_customer_id text); insert into billing_customers values ('${ME}','paddle','ctm_me');
create table billing_events(provider text, event_id text, event_type text, livemode boolean, user_id uuid, outcome text, processed_at timestamptz, primary key(provider,event_id));
create table entitlements(user_id uuid not null, kind text not null, provider text not null, status text not null, plan_code text, provider_customer_id text, provider_subscription_id text,
 current_period_end timestamptz, cancel_at_period_end boolean not null default false, source_observed_at timestamptz not null default now(), last_event_id text, reason text,
 founding_notified_at timestamptz, granted_at timestamptz not null default now(), updated_at timestamptz not null default now(), primary key(user_id,kind));`);
await db.exec(readFileSync(new URL("./billing_apply_event.sql", import.meta.url), "utf8"));
const mig = (f) => readFileSync(new URL("../../../migrations/" + f, import.meta.url), "utf8");
await db.exec(mig("20261228210000_gift_days_kept.sql"));

const from = (t) => { const w = [], p = []; const q = { select: () => q, eq: (c, v) => { p.push(v); w.push(`${c}=$${p.length}`); return q; }, insert: async () => ({ error: null }),
  maybeSingle: async () => { const r = (await db.query(`select * from ${t} where ${w.join(" and ")}`, p)).rows[0] ?? null; if (r?.current_period_end) r.current_period_end = r.current_period_end.toISOString(); return { data: r, error: null }; } }; return q; };
const MISSING = () => ({ data: null, error: { code: "PGRST202" } });
globalThis.__sb = { from, auth: { getUser: async () => ({ data: { user: { id: ME, email: "test@example.invalid" } }, error: null }) },
  rpc: async (f, a) => { if (f.startsWith("referral_")) return { data: null, error: { code: "PGRST202" } };
    const k = Object.keys(a); try { const r = await db.query(`select public.${f}(${k.map((x, i) => `${x} => $${i + 1}`).join(",")}) v`, k.map((x) => x === "p_ent" && a[x] ? JSON.stringify(a[x]) : a[x])); const v = r.rows[0].v; return { data: v instanceof Date ? v.toISOString() : v, error: null }; } catch (e) { return /does not exist/.test(e.message) && /^gift_/.test(f) ? MISSING() : { data: null, error: e }; } } };
let calls = [], paddleDown = false, refuse = null;
globalThis.fetch = async (u, o) => { const b = o.body && JSON.parse(o.body); calls.push([o.method, new URL(u).pathname, b]);
  if (refuse && o.method === "PATCH") { assert.ok(o.signal, "has a time limit"); return Response.json({ error: { code: refuse[1] } }, { status: refuse[0] }); }
  if (paddleDown) return new Response('{"error":{"code":"x"}}', { status: 503 });
  if (u.endsWith("/transactions")) return Response.json({ data: { id: "txn_1", checkout: { url: "https://mymini164.com/pay?_ptxn=txn_1" } } });
  return Response.json({ data: {} }); };
const webhook = (await import("../index.ts")).handler, checkout = (await import("../../create-checkout-session/index.ts")).handler;

let n = 0;
async function event(type, data, { id = "evt_" + ++n, at = Date.now() } = {}) {
  const raw = JSON.stringify({ event_id: id, event_type: type, occurred_at: iso(at), data }), ts = Math.floor(Date.now() / 1000);
  const r = await webhook(new Request("https://x/", { method: "POST", body: raw, headers: { "paddle-signature": `ts=${ts};h1=${createHmac("sha256", ENV.PADDLE_WEBHOOK_SECRET).update(ts + ":" + raw).digest("hex")}` } }));
  const t = await r.text(); return [r.status, t.startsWith("{") ? JSON.parse(t) : t];
}
const NOW = Date.now(), END = Math.floor(NOW / 1000) * 1000 + 31 * DAY;
const sub = (o = {}) => ({ id: "sub_1", status: "active", customer_id: "ctm_me", items: [{ price: { id: "pri_m" } }], current_billing_period: { starts_at: iso(NOW), ends_at: iso(END) }, next_billed_at: iso(END), scheduled_change: null, custom_data: { user_id: ME }, ...o });
const row = async (u = ME) => (await db.query("select * from entitlements where user_id=$1", [u])).rows[0];
const near = (a, b, ms = 5000) => assert.ok(Math.abs(+new Date(a) - +new Date(b)) < ms, `${a} is not near ${b}`);
const GIFT = NOW + 20 * DAY;
async function start(gift = true) {
  calls = []; paddleDown = false; refuse = null; await db.exec("delete from entitlements; delete from billing_events; delete from private.gift_days");
  if (gift) await db.query("insert into entitlements(user_id,kind,provider,status,plan_code,current_period_end,cancel_at_period_end,reason,source_observed_at) values ($1,'subscription','admin','trialing','monthly',$2,true,'promo',$3)", [ME, iso(GIFT), iso(NOW - 10 * DAY)]);
}
const buy = async () => { await event("subscription.created", sub()); return event("subscription.activated", sub()); };
const patches = () => calls.filter((c) => c[0] === "PATCH");
const ask = async () => { const r = await checkout(new Request("https://x/", { method: "POST", headers: { authorization: "Bearer j", origin: "https://mymini164.com" }, body: '{"plan":"monthly"}' })); return [r.status, await r.json()]; };

test("renewing early keeps the 20 days: one move, no charge", async () => {
  await start(); const [code, b] = await buy();
  assert.equal(code, 200); assert.equal(b.gift, "kept"); assert.equal(patches().length, 1);
  const [, path, body] = patches()[0]; assert.equal(path, "/subscriptions/sub_1"); assert.equal(body.proration_billing_mode, "do_not_bill"); near(body.next_billed_at, END + 20 * DAY);
  await event("subscription.updated", sub({ next_billed_at: body.next_billed_at }));
  const r = await row(); assert.equal(r.provider, "paddle"); near(r.current_period_end, END + 20 * DAY); assert.equal(patches().length, 1);
});
test("the same messages again add nothing", async () => {
  await start(); const m = { id: "evt_same" }; await event("subscription.activated", sub(), m); const [c, b] = await event("subscription.activated", sub(), m);
  assert.equal(c, 200); assert.equal(b.outcome, "duplicate"); await event("subscription.updated", sub()); assert.equal(patches().length, 1);
});
test("Paddle down: the plan stands, and the retry adds the days", async () => {
  await start(); paddleDown = true; const m = { id: "evt_r" }; const [c] = await event("subscription.activated", sub(), m);
  assert.equal(c, 500); assert.equal((await row()).provider, "paddle"); near((await row()).current_period_end, END);
  paddleDown = false; const [c2, b2] = await event("subscription.activated", sub(), m); assert.equal(c2, 200); assert.equal(b2.gift, "kept"); near(patches().at(-1)[2].next_billed_at, END + 20 * DAY);
});
test("no gift: nothing is moved, the end is as before", async () => {
  await start(false); await buy(); assert.equal(patches().length, 0); near((await row()).current_period_end, END); assert.equal((await db.query("select 1 from private.gift_days")).rows.length, 0);
});
test("a gift that has already ended adds nothing", async () => {
  await start(); await db.exec("update entitlements set current_period_end = now() - interval '1 hour'"); await buy(); assert.equal(patches().length, 0);
});
test("stopped at once (refund) before the gift ends: the gift comes back exactly", async () => {
  await start(); const before = await row(); await buy(); await event("subscription.canceled", sub({ status: "canceled", current_billing_period: null, next_billed_at: null }));
  const r = await row(); for (const k of ["provider", "status", "plan_code", "cancel_at_period_end", "reason", "provider_customer_id", "provider_subscription_id"]) assert.deepEqual(r[k], before[k], k);
  assert.equal(+r.current_period_end, +before.current_period_end);
  await event("subscription.canceled", sub({ status: "canceled", current_billing_period: null })); assert.equal((await row()).provider, "admin");
  await event("subscription.updated", sub(), { at: NOW - 60000 }); assert.equal((await row()).provider, "admin", "a late old message does not revive it");
});
test("after a refund they can renew again and keep what is left", async () => {
  await start(); await buy(); await event("subscription.canceled", sub({ status: "canceled", current_billing_period: null })); calls = [];
  await event("subscription.activated", sub({ id: "sub_2" }), { at: Date.now() + 1000 }); assert.equal(patches().length, 1); assert.equal(patches()[0][1], "/subscriptions/sub_2"); assert.equal((await row()).provider, "paddle");
});
test("stopped after the gift would have ended: no gift back", async () => {
  await start(); await buy(); await db.exec("update private.gift_days set gift_until = now() - interval '1 day'"); await event("subscription.canceled", sub({ status: "canceled", current_billing_period: null })); assert.equal((await row()).status, "canceled");
});
test("cancelled for later: paid up to the date Paddle gives", async () => {
  await start(); await buy(); const eff = iso(END + 20 * DAY);
  await event("subscription.updated", sub({ next_billed_at: null, scheduled_change: { action: "cancel", effective_at: eff } })); const r = await row(); assert.equal(r.cancel_at_period_end, true); near(r.current_period_end, eff);
});
test("an ordinary renewal later moves nothing", async () => {
  await start(); await buy(); const e2 = END + 50 * DAY; await event("subscription.updated", sub({ current_billing_period: { ends_at: iso(e2) }, next_billed_at: iso(e2) })); assert.equal(patches().length, 1); near((await row()).current_period_end, e2);
});
test("a payment is stored even if the gift rule breaks", async () => {
  await start(); await db.exec("alter table private.gift_days rename to gone"); await event("subscription.created", sub()); assert.equal((await row()).provider, "paddle"); await db.exec("alter table private.gone rename to gift_days");
});
test("an admin's own change is left alone", async () => {
  await start(); await buy(); await db.exec("update entitlements set status='expired', current_period_end=now()"); assert.equal((await row()).status, "expired");
});
test("only the member who paid changes", async () => {
  await start(); await db.query("insert into entitlements(user_id,kind,provider,status,current_period_end) values ($1,'subscription','admin','trialing',$2)", [OTHER, iso(GIFT)]); const b = await row(OTHER); await buy(); assert.deepEqual(await row(OTHER), b);
});
test("checkout: open to a gifted or free member, closed to one who pays", async () => {
  await start(); assert.deepEqual(await ask(), [200, { url: "https://mymini164.com/pay?_ptxn=txn_1" }]);
  await start(false); assert.equal((await ask())[0], 200);
  for (const p of ["paddle", "app_store", "google_play"]) { await start(); await db.query("update entitlements set provider=$1, status='active'", [p]); assert.deepEqual(await ask(), [409, { error: "already_subscribed" }]); }
});
test("a message with a wrong signature is refused", async () => {
  const r = await webhook(new Request("https://x/", { method: "POST", body: "{}", headers: { "paddle-signature": "ts=1;h1=" + "0".repeat(64) } })); assert.equal(r.status, 400);
});
test("members cannot call the two database helpers", async () => {
  for (const r of ["anon", "authenticated"]) assert.equal((await db.query("select has_function_privilege($1,'public.gift_days_due(text,text)','execute') or has_function_privilege($1,'public.gift_days_done(text,text)','execute') or has_function_privilege($1,'public.gift_days_failed(text,text,text)','execute') or has_function_privilege($1,'public.gift_plan_stopped(uuid,text,text,timestamptz)','execute') v", [r])).rows[0].v, false);
});
const gd = async () => (await db.query("select * from private.gift_days")).rows[0];
test("Paddle refuses for good: 200, no retries, written down as owed, the plan stands", async () => {
  await start(); refuse = [403, "forbidden"]; const [c, b] = await event("subscription.activated", sub()); assert.equal(c, 200); assert.equal(b.gift, "owed");
  assert.equal((await gd()).failed_why, "403 forbidden"); assert.equal((await row()).provider, "paddle"); refuse = null; await event("subscription.updated", sub()); assert.equal(patches().length, 1);
});
test("Paddle is busy or the plan is locked for a moment: tried again", async () => {
  for (const r of [[429, "too_many_requests"], [400, "subscription_locked_processing"], [500, "x"]]) { await start(); refuse = r; const m = { id: "evt_l" + r[0] }; assert.equal((await event("subscription.activated", sub(), m))[0], 500); refuse = null; assert.equal((await event("subscription.activated", sub(), m))[1].gift, "kept"); }
});
test("a message from the same moment as the cancel does not revive the plan", async () => {
  await start(); await buy(); const at = Date.now() + 1000; await event("subscription.canceled", sub({ status: "canceled", current_billing_period: null }), { at }); await event("subscription.updated", sub(), { at }); assert.equal((await row()).provider, "admin");
});
test("an old message that is set aside moves nothing", async () => {
  await start(); await event("subscription.created", sub()); const [, b] = await event("subscription.updated", sub(), { at: NOW - DAY }); assert.equal(b.outcome, "stale"); assert.equal(patches().length, 0);
});
const gone = (o = {}) => sub({ status: "canceled", current_billing_period: null, next_billed_at: null, ...o });
test("a gift an admin ended does not come back from late messages", async () => {
  await start(); await buy(); await event("subscription.canceled", gone()); await db.exec("update entitlements set status='canceled', current_period_end=now(), source_observed_at=now()");
  for (const ms of [2000, 4000]) await event("subscription.updated", gone(), { at: Date.now() + ms }); assert.notEqual((await row()).status, "trialing");
});
test("a cancel that arrives before the delayed active message wins", async () => {
  await start(); await event("subscription.canceled", gone(), { at: Date.now() - 1000 }); assert.equal((await event("subscription.activated", sub(), { at: Date.now() - 60000 }))[0], 200);
  const r = await row(); assert.equal(r.provider, "admin"); near(r.current_period_end, GIFT); assert.equal(patches().length, 0);
});
test("a late message from the refunded plan does not end the new one, and the new one can end", async () => {
  await start(); await buy(); await event("subscription.canceled", gone()); await event("subscription.activated", sub({ id: "sub_2" }), { at: Date.now() + 1000 });
  await event("subscription.updated", gone(), { at: Date.now() + 3000 }); let r = await row(); assert.equal(r.provider_subscription_id, "sub_2"); assert.equal(r.status, "active");
  await event("subscription.canceled", gone({ id: "sub_2" }), { at: Date.now() + 5000 }); r = await row(); assert.equal(r.provider, "admin");
});
test("rollback puts the database back, and payments still work", async () => {
  await start(); await db.exec(mig("20261228210000_gift_days_kept_rollback.sql")); assert.equal((await event("subscription.activated", sub()))[0], 200); assert.equal((await row()).provider, "paddle"); await db.exec(mig("20261228210000_gift_days_kept.sql"));
});

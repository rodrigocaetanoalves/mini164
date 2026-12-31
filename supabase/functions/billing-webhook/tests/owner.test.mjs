// Who a Paddle customer belongs to. The real functions, a pretend database and a pretend Paddle.
// No network, no money, no member.  node --test supabase/functions/billing-webhook/tests/owner.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
import { createHmac } from "node:crypto";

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
const OLD = "ctm_" + "a".repeat(26), NEW = "ctm_" + "b".repeat(26), MAIL = "me@example.invalid";

let db, ledger, down, user, calls, warned, customer, exists, getStatus, onGet, accounts, asked;
const reset = () => {
  db = { billing_customers: [], entitlements: [], paywall_plans: [{ code: "monthly", paddle_price_id: "pri_m", active: true }] };
  ledger = new Map(); down = null; calls = []; warned = []; onGet = null; exists = true; getStatus = 200;
  asked = []; accounts = async (id) => id === OTHER ? { data: { user: { id } }, error: null } : GONE;
  user = { id: ME, email: MAIL, email_confirmed_at: "2026-12-01T00:00:00Z" };
  customer = { id: OLD, email: MAIL, status: "active", custom_data: null };
};
const GONE = { data: { user: null }, error: { status: 404, code: "user_not_found" } };   // as the sign-in service answers
const DOWN = { code: "57014", message: "pretend database error" };
const from = (t) => { const w = []; const q = { select: () => q, eq: (c, v) => (w.push([c, v]), q),
  maybeSingle: async () => {
    if (down?.(t, w)) return { data: null, error: DOWN };
    return { data: db[t].find((r) => w.every(([c, v]) => !(c in r) || r[c] === v)) ?? null, error: null };
  },
  insert: async (r) => {
    if (db[t].some((x) => x.provider_customer_id === r.provider_customer_id || x.user_id === r.user_id)) return { error: { code: "23505" } };
    db[t].push(r); return { error: null };
  } }; return q; };
globalThis.__sb = { from, auth: { getUser: async () => ({ data: { user }, error: null }), admin: { getUserById: async (id) => { asked.push(id); return accounts(id); } } }, rpc: async (f, a) => {
  if (f !== "billing_apply_event") return { data: null, error: { code: "PGRST202" } };
  if (ledger.has(a.p_event_id)) return { data: "duplicate", error: null };
  const outcome = a.p_user_id && a.p_ent ? "applied" : "ignored";
  ledger.set(a.p_event_id, { user: a.p_user_id, outcome }); return { data: outcome, error: null };
} };
globalThis.fetch = async (u, o) => {
  const path = new URL(u).pathname, b = o.body && JSON.parse(o.body); calls.push([o.method, path, b]);
  if (o.method === "POST" && path === "/customers") return exists
    ? Response.json({ error: { code: "customer_already_exists", detail: `Customer email conflicts with existing customer ID ${OLD}.` } }, { status: 409 })
    : Response.json({ data: { id: NEW } });
  if (o.method === "GET" && path === "/customers/" + OLD) { onGet?.(); if (getStatus === 0) throw new TypeError("no connection"); return Response.json(getStatus === 200 ? { data: customer } : { error: { code: "x" } }, { status: getStatus }); }
  if (path === "/transactions") return Response.json({ data: { id: "txn_1", checkout: { url: "https://mymini164.com/pay?_ptxn=txn_1" } } });
  throw new Error("unexpected call " + path);
};
console.warn = (...a) => warned.push(a.join(" "));
const webhook = (await import("../index.ts")).handler, checkout = (await import("../../create-checkout-session/index.ts")).handler;

async function event(type, data, id = "evt_1") {
  const raw = JSON.stringify({ event_id: id, event_type: type, occurred_at: new Date().toISOString(), data }), ts = Math.floor(Date.now() / 1000);
  const r = await webhook(new Request("https://x/", { method: "POST", body: raw, headers: { "paddle-signature": `ts=${ts};h1=${createHmac("sha256", ENV.PADDLE_WEBHOOK_SECRET).update(ts + ":" + raw).digest("hex")}` } }));
  const t = await r.text(); return [r.status, t.startsWith("{") ? JSON.parse(t) : t];
}
const sub = (o = {}) => ({ id: "sub_1", status: "active", customer_id: OLD, items: [{ price: { id: "pri_m" } }], custom_data: { user_id: ME }, ...o });
const buy = async () => { const r = await checkout(new Request("https://x/", { method: "POST", headers: { authorization: "Bearer j", origin: "https://mymini164.com" }, body: '{"plan":"monthly"}' })); return [r.status, await r.json()]; };
const own = (user_id, id = OLD) => db.billing_customers.push({ user_id, provider: "paddle", provider_customer_id: id });
const sold = () => calls.some((c) => c[1] === "/transactions");
const refusedWith = async (status, error) => { assert.deepEqual(await buy(), [status, { error }]); assert.equal(sold(), false); };
const T = (name, f) => test(name, async () => { reset(); await f(); });

// ---- A. webhook
T("webhook: a mapped customer gets the plan, with or without custom_data", async () => {
  own(ME); assert.deepEqual(await event("subscription.activated", sub()), [200, { outcome: "applied" }]); assert.equal(ledger.get("evt_1").user, ME);
  assert.equal((await event("subscription.updated", sub({ custom_data: null }), "evt_2"))[1].outcome, "applied"); assert.equal(ledger.get("evt_2").user, ME); assert.deepEqual(warned, []);
});
T("webhook: custom_data alone gives nobody a plan; recorded as ignored, with a warning", async () => {
  for (const [i, type] of ["subscription.created", "subscription.activated", "subscription.canceled", "transaction.completed"].entries()) {
    assert.deepEqual(await event(type, sub(), "evt_" + i), [200, { outcome: "ignored", warning: "no user for customer" }]);
    assert.deepEqual(ledger.get("evt_" + i), { user: null, outcome: "ignored" });
  }
  assert.equal(warned.length, 4);
});
T("webhook: mapping and custom_data disagree: refused, recorded, warned", async () => {
  own(OTHER); assert.deepEqual(await event("subscription.activated", sub()), [200, { outcome: "ignored", warning: "user mismatch, not applied" }]); assert.equal(ledger.get("evt_1").user, null); assert.equal(warned.length, 1);
});
T("webhook: the warning names no member, customer or address", async () => {
  await event("subscription.activated", sub({ email: MAIL })); own(OTHER); await event("subscription.activated", sub({ email: MAIL }), "evt_2");
  assert.deepEqual(warned, ["billing-webhook: no user for customer subscription.activated evt_1", "billing-webhook: user mismatch, not applied subscription.activated evt_2"]);
});
T("webhook: a failed member lookup is a 500 with nothing recorded, and the retry works", async () => {
  own(ME); for (const type of ["subscription.activated", "transaction.completed"]) {
    const id = "evt_" + type; down = (t) => t === "billing_customers"; assert.equal((await event(type, sub(), id))[0], 500); assert.equal(ledger.has(id), false);
    down = null; assert.equal((await event(type, sub(), id))[0], 200); assert.equal(ledger.get(id).user, ME);
  }
});
T("webhook: a failed plan lookup is a 500 too, not a plan without a name", async () => {
  own(ME); down = (t) => t === "paywall_plans"; assert.equal((await event("subscription.activated", sub()))[0], 500); assert.equal(ledger.size, 0);
});
T("webhook: events that concern no member are still recorded without a warning", async () => {
  assert.deepEqual(await event("customer.created", { id: OLD }), [200, { outcome: "ignored" }]); assert.deepEqual(warned, []);
});

// ---- B. checkout
T("checkout: a new customer is linked and sold to, with no extra question to Paddle", async () => {
  exists = false; user.email_confirmed_at = null; assert.equal((await buy())[0], 200); assert.equal(db.billing_customers[0].provider_customer_id, NEW); assert.equal(calls.some((c) => c[0] === "GET"), false);
});
T("checkout: a member already linked buys as before", async () => {
  own(ME); assert.equal((await buy())[0], 200); assert.deepEqual(calls.map((c) => c[1]), ["/transactions"]);
});
T("checkout: an existing customer of another member is refused, and Paddle is not asked", async () => {
  own(OTHER); await refusedWith(403, "customer_not_linked"); assert.equal(db.billing_customers.length, 1); assert.equal(calls.some((c) => c[0] === "GET"), false);
});
T("checkout: nobody's customer, confirmed and same address: linked, letter case ignored", async () => {
  customer.email = "ME@Example.invalid"; assert.equal((await buy())[0], 200); assert.deepEqual(db.billing_customers, [{ user_id: ME, provider: "paddle", provider_customer_id: OLD }]);
});
T("checkout: a customer that names this same member is linked", async () => { customer.custom_data = { user_id: ME }; assert.equal((await buy())[0], 200); });
T("checkout: an address not confirmed is refused", async () => { user.email_confirmed_at = null; await refusedWith(403, "email_not_confirmed"); assert.equal(db.billing_customers.length, 0); });
T("checkout: a different address is refused", async () => { customer.email = "someone@example.invalid"; await refusedWith(403, "customer_not_linked"); assert.equal(db.billing_customers.length, 0); });
T("checkout: a customer that names another account is refused", async () => { customer.custom_data = { user_id: OTHER }; await refusedWith(403, "customer_not_linked"); assert.equal(db.billing_customers.length, 0); });
const DELETED = "77777777-2222-4333-8444-555555555555";
T("checkout: names a deleted account, same confirmed address: linked and sold to", async () => {
  customer.custom_data = { user_id: DELETED }; assert.equal((await buy())[0], 200); assert.deepEqual(asked, [DELETED]); assert.deepEqual(db.billing_customers, [{ user_id: ME, provider: "paddle", provider_customer_id: OLD }]);
});
T("checkout: names a deleted account, other address or address not confirmed: refused", async () => {
  customer.custom_data = { user_id: DELETED }; customer.email = "someone@example.invalid"; await refusedWith(403, "customer_not_linked");
  customer.email = MAIL; user.email_confirmed_at = null; await refusedWith(403, "email_not_confirmed"); assert.equal(db.billing_customers.length, 0); assert.deepEqual(asked, []);
});
T("checkout: names a deleted account, but another member owns the customer: refused", async () => {
  customer.custom_data = { user_id: DELETED }; own(OTHER); await refusedWith(403, "customer_not_linked");
});
T("checkout: the account lookup fails: 503, never read as deleted", async () => {
  customer.custom_data = { user_id: DELETED }; const no = (error) => async () => ({ data: { user: null }, error });
  for (const a of [no({ status: 0 }), no({ status: 500, code: "unexpected_failure" }), no({ status: 503 }), no({ status: 401, code: "no_authorization" }), no({ status: 404 }), no({ status: 404, code: "validation_failed" }), no(null), async () => { throw new Error("no connection"); }]) { accounts = a; await refusedWith(503, "lookup_failed"); }
  assert.equal(db.billing_customers.length, 0);
});
T("checkout: a name that is not an account id is refused", async () => { for (const v of ["", "me", 7, {}]) { customer.custom_data = { user_id: v }; await refusedWith(403, "customer_not_linked"); } assert.deepEqual(asked, []); });
T("after coming back: the new plan counts, a late message of the old one touches nothing", async () => {
  customer.custom_data = { user_id: DELETED }; await buy(); assert.equal(calls.at(-1)[2].custom_data.user_id, ME);
  assert.equal((await event("subscription.activated", sub({ id: "sub_2" }), "evt_new"))[1].outcome, "applied");
  assert.deepEqual(await event("subscription.canceled", sub({ status: "canceled", custom_data: { user_id: DELETED } }), "evt_old"), [200, { outcome: "ignored", warning: "user mismatch, not applied" }]);
});
T("checkout: Paddle's lookup fails: 503, nothing linked", async () => {
  for (const s of [0, 403, 404, 429, 500]) { getStatus = s; await refusedWith(503, "lookup_failed"); }
  getStatus = 200; for (const c of [null, { ...customer, id: NEW }, { ...customer, email: null }]) { customer = c; await refusedWith(503, "lookup_failed"); }
  assert.equal(db.billing_customers.length, 0);
});
T("checkout: any failed database lookup: 503, nothing sold", async () => {
  down = (t) => t === "entitlements"; await refusedWith(503, "lookup_failed");
  down = (t, w) => t === "billing_customers" && w[0][0] === "user_id"; await refusedWith(503, "lookup_failed");
  down = (t, w) => t === "billing_customers" && w.some(([c]) => c === "provider_customer_id"); await refusedWith(503, "lookup_failed");
  assert.equal(db.billing_customers.length, 0);
});
T("checkout: another member links the customer at the same moment: refused", async () => { onGet = () => own(OTHER); await refusedWith(403, "customer_not_linked"); });
T("checkout: two calls by the same member at once: the first row is used", async () => { onGet = () => own(ME); assert.equal((await buy())[0], 200); assert.equal(db.billing_customers.length, 1); });
T("checkout: the race cannot be read back: 503", async () => { onGet = () => { own(ME); down = (t) => t === "billing_customers"; }; await refusedWith(503, "lookup_failed"); });

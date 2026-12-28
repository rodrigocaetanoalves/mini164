// node --test supabase/functions/google-billing/tests/   (no network, no database, no money)
import test from "node:test";
import assert from "node:assert/strict";
import { handle, read } from "../handler.ts";
import { DEFER_MS, playApi, pushIsFromGoogle, signJwt } from "../google.ts";

const NOW = Date.parse("2027-01-10T12:00:00Z"), ME = "11111111-2222-4333-8444-555555555555", OTHER = "99999999-2222-4333-8444-555555555555";
const LATER = "2027-02-10T12:00:00Z", EARLIER = "2027-01-01T12:00:00Z";
const sub = (o = {}) => ({ subscriptionState: "SUBSCRIPTION_STATE_ACTIVE", acknowledgementState: "ACKNOWLEDGEMENT_STATE_PENDING",
  externalAccountIdentifiers: { obfuscatedExternalAccountId: ME }, lineItems: [{ productId: "collector", expiryTime: LATER, offerDetails: { basePlanId: "monthly" } }], ...o });
const line = (o) => [{ ...sub().lineItems[0], ...o }];
const ent = (o) => ({ kind: "subscription", provider: "google_play", status: "active", current_period_end: LATER, provider_subscription_id: "old", ...o });

function world(s, rows = [], o = {}) {
  const log = [];
  const d = { member: async (j) => j === "good" ? ME : null, memberExists: async () => true, subscription: async () => s,
    acknowledge: async (p, t) => { log.push(["ack", p, t]); }, entitlements: async () => rows,
    apply: async (id, type, live, user, e) => { log.push(["apply", id, type, live, user, e]); return "applied"; },
    giftDue: async () => null, defer: async (tok, etag, s) => { log.push(["defer", tok, etag, s]); return null; }, giftDone: async (tok) => { log.push(["done", tok]); },
    giftRefused: async (tok, why) => { log.push(["refused", tok, why]); }, giftStopped: async (_u, tok) => { log.push(["stopped", tok]); },
    pushOk: async (j) => j === "google", now: () => NOW, uuid: () => "u", ...o };
  const post = async (body, auth) => { const r = await handle(new Request("https://x/", { method: "POST", body: JSON.stringify(body), headers: auth ? { authorization: "Bearer " + auth } : {} }), d); return [r.status, await r.json()]; };
  return { log, app: (auth = "good", body = { purchase_token: "tok" }) => post(body, auth),
    push: (n, auth = "google") => post({ message: { messageId: "m1", data: btoa(JSON.stringify({ packageName: "com.mymini164.android", ...n })) } }, auth) };
}
const renew = { subscriptionNotification: { notificationType: 2, purchaseToken: "tok" } };

test("a new purchase is stored, then acknowledged", async () => {
  const w = world(sub()); const [code, b] = await w.app();
  assert.equal(code, 200); assert.equal(b.plan, "collector"); assert.equal(b.source, "google");
  assert.deepEqual(w.log.map((x) => x[0]), ["apply", "ack"]);
  assert.deepEqual(w.log[0][5], { status: "active", plan_code: "monthly", subscription_id: "tok", current_period_end: "2027-02-10T12:00:00.000Z", cancel_at_period_end: false, observed_at: "2027-01-10T12:00:00.000Z" });
});
test("not acknowledged when it could not be stored", async () => {
  const w = world(sub(), [], { apply: async () => { throw new Error("db"); } });
  assert.equal((await w.app())[0], 500); assert.equal(w.log.length, 0);
});
test("already acknowledged is not acknowledged again", async () => {
  const w = world(sub({ acknowledgementState: "ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED" })); await w.app();
  assert.deepEqual(w.log.map((x) => x[0]), ["apply"]);
});
test("refusals write nothing", async () => {
  for (const [s, auth, body, want] of [
    [sub(), "bad", undefined, 401], [sub(), null, undefined, 401], [sub(), "good", {}, 400], [null, "good", undefined, 400],
    [sub({ lineItems: line({ productId: "x" }) }), "good", undefined, 400], [sub({ lineItems: line({ offerDetails: { basePlanId: "free" } }) }), "good", undefined, 400],
    [sub({ externalAccountIdentifiers: { obfuscatedExternalAccountId: OTHER } }), "good", undefined, 403], [sub({ externalAccountIdentifiers: undefined }), "good", undefined, 403],
  ]) { const w = world(s); assert.equal((await w.app(auth, body))[0], want); assert.equal(w.log.length, 0); }
});
test("waiting for payment gives nothing yet", async () => {
  const w = world(sub({ subscriptionState: "SUBSCRIPTION_STATE_PENDING" })); const [c, b] = await w.app();
  assert.equal(c, 202); assert.equal(b.pending, true); assert.equal(w.log.length, 0);
});
test("founding, website and Apple members are not switched or acknowledged", async () => {
  for (const row of [{ kind: "founding", provider: "founding", status: "active", current_period_end: null }, ent({ provider: "paddle" }), ent({ provider: "app_store" })]) {
    const w = world(sub(), [row]); const [c, b] = await w.app();
    assert.equal(c, 409); assert.equal(b.existing_provider, row.provider); assert.equal(w.log.length, 0);
    assert.equal((await w.push(renew))[1].outcome, "kept_other_provider"); assert.equal(w.log.length, 0);
  }
});
test("a gifted month, or an old website plan, does not block paying", async () => {
  for (const row of [ent({ provider: "admin", status: "trialing" }), ent({ provider: "paddle", status: "canceled" }), ent({ provider: "paddle", current_period_end: EARLIER })])
    assert.equal((await world(sub(), [row]).app())[0], 200);
});
test("states", () => {
  const f = (s, end = LATER) => { const r = read(sub({ subscriptionState: "SUBSCRIPTION_STATE_" + s, lineItems: line({ expiryTime: end }) }), NOW); return [r.status, r.live, r.cancels]; };
  assert.deepEqual(f("ACTIVE"), ["active", true, false]); assert.deepEqual(f("CANCELED"), ["active", true, true]);
  assert.deepEqual(f("CANCELED", EARLIER), ["expired", false, true]); assert.deepEqual(f("ACTIVE", EARLIER), ["expired", false, false]);
  assert.deepEqual(f("IN_GRACE_PERIOD"), ["past_due", true, false]);
  for (const s of ["ON_HOLD", "PAUSED", "EXPIRED", "SOMETHING_NEW"]) assert.deepEqual(f(s).slice(0, 2), ["expired", false]);
});
test("changing plan: the old purchase ending leaves the new one alone", async () => {
  const w = world(sub({ subscriptionState: "SUBSCRIPTION_STATE_EXPIRED", lineItems: line({ expiryTime: EARLIER }) }), [ent({ provider_subscription_id: "new" })]);
  await w.push(renew); assert.equal(w.log.length, 0);
  const own = world(sub({ subscriptionState: "SUBSCRIPTION_STATE_EXPIRED", lineItems: line({ expiryTime: EARLIER }) }), [ent({ provider_subscription_id: "tok" })]);
  await own.push(renew); assert.equal(own.log[0][5].status, "expired");
});
test("pushes", async () => {
  let w = world(sub()); assert.equal((await w.push(renew, "forged"))[0], 401); assert.equal(w.log.length, 0);
  await w.push(renew); assert.equal(w.log[0][1], "m1"); assert.equal(w.log[0][4], ME);
  w = world(sub()); assert.equal((await w.push({ testNotification: { version: "1.0" } }))[1].outcome, "test");
  assert.equal((await w.push({ ...renew, packageName: "other.app" }))[1].outcome, "other_app");
  assert.equal((await w.push({ oneTimeProductNotification: {} }))[1].outcome, "ignored"); assert.equal(w.log.length, 0);
  w = world(sub(), [], { memberExists: async () => false }); assert.equal((await w.push(renew))[1].outcome, "unknown_member"); assert.equal(w.log.length, 0);
  w = world(null); assert.equal((await w.push(renew))[1].outcome, "gone");
  w = world(sub({ subscriptionState: "SUBSCRIPTION_STATE_EXPIRED" })); await w.push({ voidedPurchaseNotification: { purchaseToken: "tok", productType: 1 } }); assert.equal(w.log[0][5].status, "expired");
  w = world(null, [], { subscription: async () => { throw new Error("down"); } }); assert.equal((await w.push(renew))[0], 500);
});
const GIFT = "2027-02-27T12:00:00.000Z";   // 17 free days after the first paid month ends
test("paying during a gifted month: the next payment moves later by the free days, once", async () => {
  const w = world(sub({ etag: "E1" }), [ent({ provider: "admin", status: "trialing" })], { giftDue: async () => GIFT, defer: async (tok, etag, s) => { w.log.push(["defer", tok, etag, s]); return GIFT; } });
  const [code, b] = await w.app();
  assert.equal(code, 200); assert.equal(b.gift, "kept");
  assert.deepEqual(w.log.map((x) => x[0]), ["apply", "ack", "defer", "apply", "done"]);
  assert.deepEqual(w.log[2], ["defer", "tok", "E1", 17 * 86400]);
  assert.equal(w.log[3][1], "verify:u:gift"); assert.equal(w.log[3][2], "google_gift_days");
  assert.equal(w.log[3][5].current_period_end, GIFT); assert.equal(w.log[3][5].status, "active");
});
test("free days: nothing owed, already long enough, or a plan that will not renew", async () => {
  let w = world(sub({ etag: "E1" })); assert.equal((await w.app())[1].gift, undefined); assert.deepEqual(w.log.map((x) => x[0]), ["apply", "ack"]);
  w = world(sub({ etag: "E1", lineItems: line({ expiryTime: GIFT }) }), [], { giftDue: async () => GIFT });
  assert.equal((await w.app())[1].gift, "kept"); assert.deepEqual(w.log.map((x) => x[0]), ["apply", "ack", "done"]);
  for (const s of [sub({ etag: "E1", subscriptionState: "SUBSCRIPTION_STATE_CANCELED" }), sub({ etag: "E1", subscriptionState: "SUBSCRIPTION_STATE_IN_GRACE_PERIOD" }), sub({ etag: "E1", subscriptionState: "SUBSCRIPTION_STATE_EXPIRED" })]) {
    let asked = 0; w = world(s, [], { giftDue: async () => { asked++; return GIFT; } }); await w.app();
    assert.equal(asked, 0); assert.ok(!w.log.some((x) => x[0] === "defer" || x[0] === "done"));
  }
});
test("free days that could not be added: the plan stands, it is not marked done, and Google is asked to send again", async () => {
  for (const o of [{ defer: async () => { throw new Error("google defer 409"); } }, { giftDue: async () => { throw new Error("db"); } }, { giftDone: async () => { throw new Error("db"); } }]) {
    const w = world(sub({ etag: "E1" }), [], { giftDue: async () => GIFT, ...o });
    const [code, b] = await w.app();
    assert.equal(code, 200); assert.equal(b.plan, "collector"); assert.equal(b.gift, "failed");
    assert.deepEqual(w.log.slice(0, 2).map((x) => x[0]), ["apply", "ack"]); assert.ok(!w.log.some((x) => x[0] === "done"));
    const p = world(sub({ etag: "E1" }), [], { giftDue: async () => GIFT, ...o });
    assert.equal((await p.push(renew))[0], 500); assert.equal(p.log[0][0], "apply");
  }
  const w = world(sub(), [], { giftDue: async () => GIFT });   // no etag from Google: nothing sent to it
  assert.equal((await w.app())[1].gift, "failed"); assert.ok(!w.log.some((x) => x[0] === "defer"));
});
test("free days from a push, and not for a purchase that another one replaced", async () => {
  let w = world(sub({ etag: "E1" }), [], { giftDue: async () => GIFT });
  const [code, b] = await w.push(renew); assert.equal(code, 200); assert.equal(b.gift, "kept");
  assert.deepEqual(w.log.find((x) => x[0] === "defer"), ["defer", "tok", "E1", 17 * 86400]); assert.equal(w.log.find((x) => x[2] === "google_gift_days")[1], "m1:gift");
  w = world(sub({ etag: "E1" }), [ent({ provider: "paddle" })], { giftDue: async () => GIFT }); await w.app(); assert.equal(w.log.length, 0);
});
// Google as it behaves: every change gives a new etag, and an etag that is not the latest is refused.
function playStore() {
  const g = { etag: 1, end: LATER, acked: false, defers: 0, due: GIFT, stored: null, clock: NOW, ids: new Set() };
  const tick = () => new Promise((r) => setTimeout(r, 1));
  g.deps = {
    now: () => ++g.clock,
    subscription: async () => { const s = sub({ etag: "E" + g.etag, lineItems: line({ expiryTime: g.end }), ...(g.acked ? { acknowledgementState: "ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED" } : {}) }); await tick(); return s; },
    acknowledge: async () => { await tick(); g.acked = true; g.etag++; },
    defer: async (_t, etag, s) => { await tick(); if (etag !== "E" + g.etag) throw new Error("google defer 409"); g.etag++; g.defers++; g.end = new Date(Date.parse(g.end) + s * 1000).toISOString(); return g.end; },
    giftDue: async () => g.due, giftDone: async () => { g.due = null; },
    apply: async (id, _t, _l, _u, e) => { await tick(); if (g.ids.has(id)) return "duplicate"; g.ids.add(id); if (g.stored && g.stored.observed_at > e.observed_at) return "stale"; g.stored = e; return "applied"; },
  };
  return g;
}
test("acknowledging changes the etag: the first defer uses the new one", async () => {
  const g = playStore(), [code, b] = await world(null, [], g.deps).app();
  assert.equal(code, 200); assert.equal(b.gift, "kept"); assert.equal(g.acked, true);
  assert.equal(g.defers, 1); assert.equal(g.end, GIFT); assert.equal(g.due, null); assert.equal(g.stored.current_period_end, GIFT);
});
test("the app and Google's message at the same moment add the days once", async () => {
  const g = playStore(), w = world(null, [], g.deps);
  const [app, push] = await Promise.all([w.app(), w.push(renew)]);
  assert.equal(app[0], 200); assert.ok([200, 500].includes(push[0]));
  assert.equal(g.defers, 1); assert.equal(g.end, GIFT); assert.equal(g.stored.current_period_end, GIFT);
  assert.equal((await w.push(renew))[0], 200);   // sent again: nothing more is added
  assert.equal(g.defers, 1); assert.equal(g.end, GIFT); assert.equal(g.due, null); assert.equal(g.stored.current_period_end, GIFT);
});
const refusal = (status, o = {}) => Object.assign(new Error("google defer " + status), { status, code: "", etag: false, ...o });
test("Google refuses for good: written down as owed, answered 200, the plan stands", async () => {
  for (const status of [400, 403, 404, 410]) for (const from of ["app", "push"]) {
    const w = world(sub({ etag: "E1" }), [], { giftDue: async () => GIFT, defer: async () => { throw refusal(status, { code: "deferNotAllowed" }); } });
    const [code, b] = from === "app" ? await w.app() : await w.push(renew);
    assert.equal(code, 200); assert.equal(b.gift, "owed");
    assert.deepEqual(w.log.map((x) => x[0]), ["apply", "ack", "refused"]); assert.deepEqual(w.log[2], ["refused", "tok", status + " deferNotAllowed"]);
  }
});
test("a refusal that passes is tried again, and nothing is written down", async () => {
  for (const e of [refusal(408), refusal(409), refusal(412), refusal(429), refusal(403, { code: "rateLimitExceeded" }), refusal(403, { code: "quotaExceeded" }), refusal(400, { etag: true }), refusal(500), refusal(503), new DOMException("late", "TimeoutError")]) {
    const w = world(sub({ etag: "E1" }), [], { giftDue: async () => GIFT, defer: async () => { throw e; } });
    assert.equal((await w.push(renew))[0], 500); assert.deepEqual(w.log.map((x) => x[0]), ["apply", "ack"]);
  }
});
test("a plain 400 after the subscription changed is a stale etag: tried again", async () => {
  let n = 0; const w = world(null, [], { subscription: async () => sub({ etag: "E" + ++n }), giftDue: async () => GIFT, defer: async () => { throw refusal(400); } });
  assert.equal((await w.push(renew))[0], 500); assert.ok(!w.log.some((x) => x[0] === "refused"));
});
test("a refusal that could not be written down is tried again", async () => {
  const w = world(sub({ etag: "E1" }), [], { giftDue: async () => GIFT, defer: async () => { throw refusal(400); }, giftRefused: async () => { throw new Error("db"); } });
  assert.equal((await w.push(renew))[0], 500);
});
test("a message the database set aside still adds days that are due, and asks for nothing when none are", async () => {
  let w = world(sub({ etag: "E1" }), [], { giftDue: async () => GIFT, apply: async (id) => { w.log.push(["apply", id]); return id === "m1" ? "stale" : "applied"; } });
  const [code, b] = await w.push(renew); assert.equal(code, 200); assert.equal(b.gift, "kept");
  assert.deepEqual(w.log.map((x) => x[0]), ["apply", "ack", "defer", "apply", "done"]);
  w = world(sub({ etag: "E1" }), [], { apply: async () => "stale" }); assert.equal((await w.push(renew))[1].gift, undefined); assert.deepEqual(w.log.map((x) => x[0]), ["ack"]);
});
test("the gap: Google's message set aside while the app's own try fails. The message is sent again and adds the days once", async () => {
  const g = playStore(), real = g.deps.defer; let down = true;
  const w = world(null, [], { ...g.deps, defer: async (...a) => { if (down) throw refusal(503); return await real(...a); } });
  g.stored = { observed_at: new Date(NOW + 50).toISOString(), current_period_end: LATER };   // the app's newer reading is in already
  assert.equal((await w.app())[1].gift, "failed");
  assert.equal((await w.push(renew))[0], 500); assert.equal(g.defers, 0);
  down = false; g.clock = NOW + 100;
  const [code, b] = await w.push(renew); assert.equal(code, 200); assert.equal(b.gift, "kept");
  assert.equal(g.defers, 1); assert.equal(g.stored.current_period_end, GIFT); assert.equal(g.due, null);
});
test("renewed before the days were added: written down as owed, never called kept", async () => {
  const w = world(sub({ etag: "E2", lineItems: line({ expiryTime: "2027-03-10T12:00:00Z" }) }), [], { giftDue: async () => GIFT });
  const [code, b] = await w.push(renew); assert.equal(code, 200); assert.equal(b.gift, "owed");
  assert.deepEqual(w.log.map((x) => x[0]), ["apply", "ack", "refused"]);
});
test("Google moved the date but its answer never came: sent again, stored, and not added twice", async () => {
  const g = playStore(), real = g.deps.defer; let cut = true;
  const w = world(null, [], { ...g.deps, defer: async (...a) => { const r = await real(...a); if (cut) { cut = false; throw new DOMException("late", "TimeoutError"); } return r; } });
  assert.equal((await w.push(renew))[0], 500); assert.equal(g.stored.current_period_end, new Date(LATER).toISOString());
  assert.equal((await w.push(renew))[1].gift, "kept"); assert.equal(g.defers, 1); assert.equal(g.stored.current_period_end, GIFT); assert.equal(g.due, null);
});
test("taken again from the Play Store keeps its owner, and a test purchase is marked", async () => {
  const s = sub({ externalAccountIdentifiers: undefined, outOfAppPurchaseContext: { expiredExternalAccountIdentifiers: { obfuscatedExternalAccountId: ME } }, testPurchase: {} });
  const w = world(s); await w.push(renew); assert.equal(w.log[0][4], ME); assert.equal(w.log[0][3], false);
});
test("Google's signature and API calls, with a throwaway key", async () => {
  const k = await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
  const pem = "-----BEGIN PRIVATE KEY-----\n" + Buffer.from(await crypto.subtle.exportKey("pkcs8", k.privateKey)).toString("base64") + "\n-----END PRIVATE KEY-----\n";
  const jwk = await crypto.subtle.exportKey("jwk", k.publicKey), sa = { client_email: "a@b", private_key: pem };
  const claims = { iss: "https://accounts.google.com", aud: "AUD", email: "push@x", email_verified: true, exp: NOW / 1000 + 60 };
  const certs = async () => Response.json({ keys: [{ ...jwk, kid: undefined }] });
  const ok = (c, aud = "AUD", f = certs) => signJwt(sa, c).then((t) => pushIsFromGoogle(t, aud, "push@x", f, NOW));
  assert.equal(await ok(claims), true);
  for (const bad of [{ iss: "https://evil" }, { email: "other@x" }, { email_verified: false }, { exp: NOW / 1000 - 3600 }]) assert.equal(await ok({ ...claims, ...bad }), false);
  assert.equal(await ok(claims, "ELSE"), false); assert.equal(await pushIsFromGoogle("junk", "AUD", "push@x", certs, NOW), false);
  const t = await signJwt(sa, claims), p = t.split("."); p[1] = Buffer.from(JSON.stringify({ ...claims, x: 1 })).toString("base64url");
  assert.equal(await pushIsFromGoogle(p.join("."), "AUD", "push@x", certs, NOW), false);
  const seen = []; let status = 200;
  const bodies = [];
  const api = playApi(sa, "com.x", async (u, init) => { seen.push(String(u)); if (String(u).endsWith(":defer")) { bodies.push(JSON.parse(init.body)); return Response.json({ itemExpiryTimeDetails: [{ productId: "other", expiryTime: "x" }, { productId: "collector", expiryTime: GIFT }] }, { status }); } return String(u).includes("oauth2") ? Response.json({ access_token: "t", expires_in: 3600 }) : new Response("{}", { status }); });
  await api.subscription("a/b"); await api.acknowledge("collector", "a/b");
  assert.equal(seen.filter((u) => u.includes("oauth2")).length, 1);
  assert.ok(seen[1].endsWith("/com.x/purchases/subscriptionsv2/tokens/a%2Fb")); assert.ok(seen[2].endsWith("/subscriptions/collector/tokens/a%2Fb:acknowledge"));
  assert.equal(await api.defer("a/b", "E1", 86400), GIFT); assert.ok(seen[3].endsWith("/com.x/purchases/subscriptionsv2/tokens/a%2Fb:defer"));
  assert.deepEqual(bodies[0], { deferralContext: { etag: "E1", deferDuration: "86400s", validateOnly: false } });
  status = 409; await assert.rejects(api.defer("a/b", "old", 60), { status: 409 });
  const answer = (body) => playApi(sa, "com.x", async (u) => String(u).includes("oauth2") ? Response.json({ access_token: "t", expires_in: 3600 }) : body());
  const says = (error) => answer(() => Response.json({ error }, { status: 400 })).defer("secret", "E1", 60).then(() => null, (e) => e);
  let e = await says({ status: "INVALID_ARGUMENT", message: "secret cannot be moved", errors: [{ reason: "tooLate" }] });
  assert.equal(e.code, "tooLate"); assert.equal(e.etag, false); assert.ok(!JSON.stringify({ ...e, m: e.message }).includes("secret"));
  e = await says({ status: "INVALID_ARGUMENT", message: "The ETag is out of date" }); assert.equal(e.code, "INVALID_ARGUMENT"); assert.equal(e.etag, true);
  const timeout = AbortSignal.timeout; let ms;
  AbortSignal.timeout = (n) => { ms = n; return timeout.call(AbortSignal, 5); };
  const keep = setTimeout(() => {}, 2000);
  try {
    const slow = playApi(sa, "com.x", (u, init) => String(u).includes("oauth2") ? Promise.resolve(Response.json({ access_token: "t", expires_in: 3600 })) : new Promise((_, no) => init.signal.addEventListener("abort", () => no(init.signal.reason))));
    await assert.rejects(slow.defer("a/b", "E1", 60), { name: "TimeoutError" }); assert.equal(ms, DEFER_MS);
  } finally { AbortSignal.timeout = timeout; clearTimeout(keep); }
  status = 404; assert.equal(await api.subscription("z"), null); status = 403; await assert.rejects(api.subscription("z"));
});

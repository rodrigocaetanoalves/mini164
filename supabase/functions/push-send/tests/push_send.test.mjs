// node --test supabase/functions/push-send/tests/   (no network: Apple and Google are pretend ones, keys are made here)
import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, createPublicKey, verify } from "node:crypto";
import { handle } from "../handler.ts";

const pem = (k) => k.privateKey.export({ type: "pkcs8", format: "pem" });
const ec = generateKeyPairSync("ec", { namedCurve: "P-256" }), rsa = generateKeyPairSync("rsa", { modulusLength: 2048 });
const APNS = { APNS_KEY_P8: pem(ec), APNS_KEY_ID: "KEY", APNS_TEAM_ID: "TEAM" };
let made = 0;
const account = () => ({ FCM_SERVICE_ACCOUNT: JSON.stringify({ client_email: `push${++made}@x`, private_key: pem(rsa), project_id: "proj" }) });
const WORDS = "my address is 1 High Street";
const message = { user_id: "u1", kind: "message_request", actor_id: "a1", notification_id: "n1", created_at: "2026-12-29T10:00:00.123456+00:00", payload: { conversation_id: "c1", msg: true, text: WORDS } };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status });
const gone = () => json({ error: { status: "NOT_FOUND", message: "token and-1 is gone", details: [{ errorCode: "UNREGISTERED" }] } }, 404);

async function run(o = {}) {
  const calls = [], forgot = [], logs = [];
  const f = async (url, init) => {
    calls.push({ url, init, body: typeof init.body === "string" ? JSON.parse(init.body) : init.body });
    if (url.includes("oauth2")) return o.signIn?.() ?? json({ access_token: "PASS", expires_in: 3600 });
    if (url.includes("fcm.googleapis")) return o.google?.(JSON.parse(init.body).message.token) ?? json({ name: "x" });
    return o.apple?.() ?? new Response(null, { status: 200 });
  };
  const env = { SUPABASE_URL: "https://x", SUPABASE_SERVICE_ROLE_KEY: "service", ...(o.env ?? { ...APNS, ...account() }) };
  const deps = { env: (n) => env[n], fetch: f, forget: async (t) => { forgot.push(...t); },
    rpc: async (n, a) => n === "verify_job_secret" ? { data: a.token === "job" } : { data: { badge: 4, actor_name: "Alex", release_alerts: true, tokens: [{ token: "ios-1", environment: "production" }], android_tokens: [{ token: "and-1" }], ...o.ctx } } };
  const real = console.error; console.error = (...x) => logs.push(x.join(" "));
  const once = async (body = message) => { const r = await handle(new Request("https://x/", { method: "POST", headers: o.headers ?? { "x-job-secret": "job" }, body: JSON.stringify(body) }), deps); return [r.status, await r.json()]; };
  try { const [status, body] = await once(o.body); if (o.twice) await once(o.body); return { status, body, calls, forgot, logs, apple: calls.filter((c) => c.url.includes("push.apple")), google: calls.filter((c) => c.url.includes("fcm.googleapis")), signIns: calls.filter((c) => c.url.includes("oauth2")) }; }
  finally { console.error = real; }
}

test("a message reaches both phones; Android gets who wrote, never the words", async () => {
  const r = await run();
  assert.deepEqual([r.status, r.body], [200, { ok: true, sent: 2, failed: 0, pruned: 0 }]);
  assert.deepEqual(r.google[0].body, { message: { token: "and-1", android: { priority: "HIGH", ttl: "86400s" }, data: { user: "u1", title: "New message from Alex", body: "Tap to read it.", open: "chat:c1", badge: "4", nid: "n1", at: message.created_at } } });
  assert.equal(r.google[0].url, "https://fcm.googleapis.com/v1/projects/mymini164-89f71/messages:send");
  assert.equal(r.google[0].init.headers.authorization, "Bearer PASS");
});
test("the iPhone gets exactly what it got before", async () => {
  const r = await run({ env: APNS });
  assert.deepEqual(r.apple[0].body, { aps: { alert: { title: "Alex", body: WORDS }, badge: 4, sound: "default" }, open: "chat:c1" });
  assert.equal(r.apple[0].url, "https://api.push.apple.com/3/device/ios-1");
  assert.deepEqual(r.body, { ok: true, sent: 1, failed: 0, pruned: 0 }); assert.equal(r.google.length + r.signIns.length, 0);
});
test("missing secrets skip only their own side", async () => {
  const none = await run({ env: {} }); assert.deepEqual([none.status, none.body], [200, { ok: true, skipped: "apns_not_configured" }]); assert.equal(none.calls.length, 0);
  const a = await run({ env: account() }); assert.equal(a.google.length, 1); assert.equal(a.apple.length, 0); assert.equal(a.body.sent, 1);
});
const key = (who, more) => JSON.stringify({ client_email: who + ++made + "@x", private_key: pem(rsa), project_id: "mymini164", ...more });
const signedBy = (r) => JSON.parse(Buffer.from(r.signIns[0].body.get("assertion").split(".")[1], "base64url")).iss;
test("which Google key: the Firebase one if it is there, else the payments one", async () => {
  const own = key("firebase"), pay = key("payments"), me = (k) => JSON.parse(k).client_email;
  assert.equal(signedBy(await run({ env: { FCM_SERVICE_ACCOUNT: own, GOOGLE_PLAY_SERVICE_ACCOUNT: pay } })), me(own));
  for (const env of [{ GOOGLE_PLAY_SERVICE_ACCOUNT: pay }, { FCM_SERVICE_ACCOUNT: "  ", GOOGLE_PLAY_SERVICE_ACCOUNT: key("payments") }]) {
    const r = await run({ env }); assert.equal(signedBy(r), me(env.GOOGLE_PLAY_SERVICE_ACCOUNT)); assert.equal(r.body.sent, 1);
  }
  // A Firebase key that is there but damaged is reported by name, not quietly passed over.
  const bad = await run({ env: { ...APNS, FCM_SERVICE_ACCOUNT: "{", GOOGLE_PLAY_SERVICE_ACCOUNT: pay } });
  assert.deepEqual([bad.google.length, bad.apple.length, bad.logs], [0, 1, ["FCM key could not be read: FCM_SERVICE_ACCOUNT"]]);
});
test("the project in the address is the setting, or the app's own, never the key's", async () => {
  const at = async (env) => (await run({ env })).google[0].url.split("/")[5], pay = key("payments");
  assert.equal(await at({ GOOGLE_PLAY_SERVICE_ACCOUNT: pay }), "mymini164-89f71");
  assert.equal(await at({ GOOGLE_PLAY_SERVICE_ACCOUNT: pay, FCM_PROJECT_ID: " other-1 " }), "other-1");      // the same key again: the sender is not the one kept from before
  assert.equal(await at({ GOOGLE_PLAY_SERVICE_ACCOUNT: pay, FCM_PROJECT_ID: "" }), "mymini164-89f71");
  assert.equal(await at({ FCM_SERVICE_ACCOUNT: key("firebase", { project_id: undefined }) }), "mymini164-89f71");
});
test("Google refuses permission: no phone is forgotten, the log says why and nothing secret, the iPhone still gets it", async () => {
  const no = (reason) => () => json({ error: { code: 403, status: "PERMISSION_DENIED", message: "and-1 PASS " + WORDS, details: [{ "@type": "type.googleapis.com/google.rpc.ErrorInfo", reason, metadata: { consumer: "projects/1" } }] } }, 403);
  for (const reason of ["IAM_PERMISSION_DENIED", "SERVICE_DISABLED"]) {
    const r = await run({ env: { ...APNS, GOOGLE_PLAY_SERVICE_ACCOUNT: key("payments") }, google: no(reason) });
    assert.deepEqual([r.status, r.body, r.forgot, r.logs], [200, { ok: true, sent: 1, failed: 1, pruned: 0 }, [], ["FCM error: 403 PERMISSION_DENIED " + reason]]);
  }
  const s = await run({ env: { ...APNS, GOOGLE_PLAY_SERVICE_ACCOUNT: key("payments") }, signIn: () => json({ error: "invalid_grant", error_description: WORDS }, 400) });
  assert.deepEqual([s.body.sent, s.forgot, s.google.length, s.logs], [1, [], 0, ["FCM sign-in refused: 400"]]);
});
test("a wrong Apple key does not stop Android, and a wrong Google key does not stop the iPhone", async () => {
  const a = await run({ env: { ...APNS, APNS_KEY_P8: "AAAA", APNS_KEY_ID: "BAD", ...account() } });
  assert.equal(a.google.length, 1); assert.deepEqual([a.status, a.body.error], [500, "apns_key_invalid"]);
  for (const bad of ["not json", "{}", JSON.stringify({ client_email: "bad@x", private_key: "AAAA", project_id: "p" })]) {
    const b = await run({ env: { ...APNS, FCM_SERVICE_ACCOUNT: bad } }); assert.equal(b.apple.length, 1); assert.deepEqual([b.status, b.body.sent, b.body.failed], [200, 1, 1]);
  }
});
test("only a token Google calls unregistered is removed", async () => {
  const r = await run({ google: gone }); assert.deepEqual(r.forgot, ["and-1"]); assert.equal(r.body.pruned, 1);
  for (const [status, code] of [[400, "INVALID_ARGUMENT"], [403, "SENDER_ID_MISMATCH"], [429, "QUOTA_EXCEEDED"], [500, "INTERNAL"], [404, "NOT_FOUND"]])
    assert.deepEqual((await run({ google: () => json({ error: { status: code, details: [{ errorCode: code }] } }, status) })).forgot, []);
  assert.deepEqual((await run({ google: () => { throw new Error("down"); } })).forgot, []);
});
test("removed too when the Apple key is wrong", async () => {
  assert.deepEqual((await run({ google: gone, env: { ...APNS, APNS_KEY_P8: "AAAA", APNS_KEY_ID: "BAD2", ...account() } })).forgot, ["and-1"]);
});
test("one sign-in for several phones and calls; a refused one is asked for again", async () => {
  const many = { android_tokens: [{ token: "a" }, { token: "b" }, { token: "c" }] };
  const r = await run({ ctx: many, twice: true }); assert.equal(r.signIns.length, 1); assert.equal(r.google.length, 6);
  const [h, p, s] = r.signIns[0].body.get("assertion").split(".");
  assert.ok(verify("sha256", Buffer.from(h + "." + p), createPublicKey(rsa.publicKey.export({ type: "spki", format: "pem" })), Buffer.from(s, "base64url")));
  assert.equal(JSON.parse(Buffer.from(p, "base64url")).scope, "https://www.googleapis.com/auth/firebase.messaging");
  assert.equal((await run({ twice: true, google: () => json({}, 401) })).signIns.length, 2);
  assert.equal((await run({ twice: true, signIn: () => json({}, 500) })).signIns.length, 2);
});
test("no log holds a token, a name or somebody's words", async () => {
  for (const o of [{ google: gone }, { google: () => json({ error: { status: "INVALID_ARGUMENT", message: "bad token and-1 " + WORDS } }, 400) }, { google: () => { throw new Error("and-1 " + WORDS); } }, { env: { ...APNS, FCM_SERVICE_ACCOUNT: "{\"private_key\":\"SECRET\"" } }]) {
    const text = (await run(o)).logs.join("\n"); for (const w of ["and-1", "ios-1", "Alex", WORDS, "SECRET", "PASS"]) assert.ok(!text.includes(w), w);
  }
});
test("Android: requests and comments say who, never the words; the rest as on the iPhone", async () => {
  const say = async (kind, payload, ctx) => { const r = await run({ body: { ...message, kind, payload }, ctx }); const d = r.google[0].body.message.data; assert.ok(!JSON.stringify(d).includes(WORDS)); return [d.title, d.body, d.open]; };
  assert.deepEqual(await say("message_request", { conversation_id: "c1", text: WORDS }), ["Message request", "Alex wants to message you", "chat:c1"]);
  assert.deepEqual(await say("comment", { text: WORDS }), ["New comment", "Alex commented on your activity", "inbox"]);
  assert.deepEqual(await say("message_request", { conversation_id: "c1", msg: true, text: WORDS }, { actor_name: null }), ["New message", "Tap to read it.", "chat:c1"]);
  assert.deepEqual(await say("follow", {}), ["New follower", "Alex started following you", "inbox"]);
  assert.deepEqual(await say("badge", { name: "Ten" }), ["Badge unlocked", "You unlocked Ten", "inbox"]);
});
test("release alerts switched off, no phones, and strangers", async () => {
  assert.equal((await run({ body: { ...message, kind: "catalogue", payload: { source: "release_alert" } }, ctx: { release_alerts: false } })).body.skipped, "release_alerts_disabled");
  assert.equal((await run({ ctx: { tokens: [], android_tokens: [] } })).body.skipped, "no_tokens");
  assert.equal((await run({ ctx: { android_tokens: undefined } })).body.sent, 1);      // the database change not there yet
  const no = await run({ headers: { "x-job-secret": "wrong" } }); assert.equal(no.status, 401); assert.equal(no.calls.length, 0);
});

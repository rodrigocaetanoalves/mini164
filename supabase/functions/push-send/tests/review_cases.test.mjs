// The cases of the database review (28 Dec 2026). No network: Apple and Google are pretend ones.
// PGLITE=/path/to/@electric-sql/pglite/dist/index.js node --test supabase/functions/push-send/tests/
import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { handle } from "../handler.ts";
const skip = process.env.PGLITE ? false : "PGLITE is not set";
const pem = (k) => k.privateKey.export({ type: "pkcs8", format: "pem" }), ec = generateKeyPairSync("ec", { namedCurve: "P-256" }), rsa = generateKeyPairSync("rsa", { modulusLength: 2048 });
let made = 0;
const env = () => ({ SUPABASE_URL: "https://x", SUPABASE_SERVICE_ROLE_KEY: "service", APNS_KEY_P8: pem(ec), APNS_KEY_ID: "KEY", APNS_TEAM_ID: "TEAM", FCM_SERVICE_ACCOUNT: JSON.stringify({ client_email: `p${++made}@x`, private_key: pem(rsa), project_id: "proj" }) });
const J = (o, status = 200) => new Response(JSON.stringify(o), { status });
const hang = (init) => new Promise((_, no) => { const keep = setTimeout(() => {}, 20000); init.signal?.addEventListener("abort", () => { clearTimeout(keep); no(init.signal.reason); }); });
const msg = { user_id: "u", kind: "message_request", notification_id: "n", created_at: "x", payload: { conversation_id: "c", msg: true, text: "WORDS" } };
async function go({ google, signIn, apple, android = ["and-1"], body = msg }) {
  const E = env(), t0 = Date.now(), at = {}, logs = [], forgot = [], real = console.error; console.error = (...x) => logs.push(x.join(" "));
  try {
    const r = await handle(new Request("https://x/", { method: "POST", headers: { "x-job-secret": "job" }, body: JSON.stringify(body) }), { env: (n) => E[n], forget: async (t) => { forgot.push(...t); },
      rpc: async (n) => n === "verify_job_secret" ? { data: true } : { data: { badge: 1, actor_name: "Alex", tokens: [{ token: "IOSTOKEN", environment: "production" }], android_tokens: android.map((token) => ({ token })) } },
      fetch: async (url, init) => { if (url.includes("oauth2")) return signIn ? signIn(init) : J({ access_token: "P", expires_in: 3600 }); if (url.includes("fcm.google")) return google ? google(init) : J({});
        at.apple = Date.now() - t0; return apple ? apple(url) : new Response(null, { status: 200 }); } });
    return { status: r.status, body: await r.json(), took: Date.now() - t0, appleAt: at.apple, logs, forgot };
  } finally { console.error = real; }
}
test("A. Google hangs: the iPhone is not kept waiting", async () => { const r = await go({ google: hang }); console.log("Apple was asked after", r.appleAt, "ms; body", r.body); assert.ok(r.appleAt < 1000); });
test("B. Google's sign-in hangs, two Android phones: done inside the database's 5 seconds", async () => { const r = await go({ signIn: hang, android: ["a", "b", "c"] }); assert.ok(r.took < 5000); });
test("C. Google down at once: the iPhone still gets it, and the answer is 200", async () => { const r = await go({ google: () => { throw new TypeError("x"); } }); assert.equal(r.status, 200); assert.equal(r.body.sent, 1); });
test("D. a network error on the Apple side does not put the iPhone's token in the log", async () => { const r = await go({ apple: (u) => { throw new TypeError(`error sending request for url (${u})`); } }); assert.ok(!r.logs.join().includes("IOSTOKEN")); });
test("E. every kind the database allows: the words of another member never go to Android", async () => { let seen = []; for (const kind of ["friend_request", "friend_accepted", "like", "follow", "comment", "message_request"]) for (const m of [true, false, undefined, "true", 1]) await go({ body: { ...msg, kind, payload: { ...msg.payload, msg: m, body: "WORDS", title: "WORDS", name: "WORDS" } }, google: (i) => { seen.push(i.body); return J({}); } }); assert.equal(seen.length, 30); assert.ok(!seen.join().includes("WORDS")); });
test("F. the largest message Google takes is 4096 bytes: the longest text the server writes fits", async () => { let n = 0; await go({ body: { ...msg, kind: "catalogue", payload: { text: "é".repeat(500) } }, google: (i) => { n = Buffer.byteLength(JSON.stringify(JSON.parse(i.body).message.data)); return J({}); } }); assert.ok(n < 4096, String(n)); });

const ME = "11111111-2222-4333-8444-555555555555", YOU = "99999999-2222-4333-8444-555555555555", T = "fMEP0vJq:APA91b" + "x".repeat(130), IOS = "ab".repeat(32);
const sql = (n) => readFileSync(new URL("../../../migrations/20261229090000_android_push" + n, import.meta.url), "utf8");
let db;
if (!skip) {
const { PGlite } = await import(pathToFileURL(process.env.PGLITE).href);
db = new PGlite();
await db.exec(`create schema auth; create schema private; create schema net; create role anon; create role authenticated; create role service_role; grant usage on schema auth, public to authenticated, anon;
create table auth.users(id uuid primary key); insert into auth.users values ('${ME}'),('${YOU}');
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('app.me', true), '')::uuid $$;
create table push_tokens(id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, token text not null unique, platform text not null, environment text not null, device_name text, created_at timestamptz not null default now(), last_seen_at timestamptz not null default now(), constraint push_tokens_platform_check check (platform = 'ios'));
alter table push_tokens enable row level security; revoke all on push_tokens from anon, authenticated; grant select, delete on push_tokens to authenticated;
create policy a on push_tokens for select to authenticated using ((select auth.uid()) = user_id); create policy b on push_tokens for delete to authenticated using ((select auth.uid()) = user_id);
create table notifications(id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade, kind text, actor_id uuid, payload jsonb, read_at timestamptz, created_at timestamptz default now());
create table profiles(id uuid, display_name text, username text); create table notification_prefs(user_id uuid, release_alerts boolean); create table conversations(id uuid, user_a uuid, user_b uuid, status text, requested_by uuid);
create table conversation_members_state(conversation_id uuid, user_id uuid, last_read_at timestamptz, archived_at timestamptz, declined_at timestamptz); create table messages(conversation_id uuid, sender_id uuid, hidden_at timestamptz, created_at timestamptz);
create function private.blocked_between(uuid, uuid) returns boolean language sql as $$ select false $$; create table private.job_secret(name text, secret text); insert into private.job_secret values ('push_send','s');
create table net.sent(body jsonb); create function net.http_post(url text, headers jsonb, body jsonb, timeout_milliseconds int) returns bigint language plpgsql as $$ begin if current_setting('app.netdown', true) = 'y' then raise exception 'net down'; end if; insert into net.sent values (body); return 1; end $$;
create function unregister_push_token(p_token text) returns void language plpgsql set search_path to '' as $$ declare v_uid uuid := (select auth.uid()); begin if v_uid is null then raise exception 'sign in required'; end if; delete from public.push_tokens where user_id = v_uid and token = btrim(coalesce(p_token,'')); end $$;`);
await db.exec(sql("_rollback.sql"));
await db.exec(`revoke all on function register_push_token(text,text,text,text), push_user_context(uuid,uuid), unregister_push_token(text) from public, anon, authenticated; grant execute on function register_push_token(text,text,text,text), unregister_push_token(text) to authenticated;
create trigger t after insert or update of created_at on notifications for each row execute function private.dispatch_push_notification()`);
await db.exec(sql(".sql"));
}
const as = async (role, id, q, p) => { await db.exec(`set app.me = '${id ?? ""}'; set role ${role}`); try { return (await db.query(q, p)).rows; } finally { await db.exec("reset role"); } };
const reg = (id, t, pl) => as("authenticated", id, "select register_push_token(p_token => $1, p_platform => $2)", [t, pl]);
test("H. as real roles: own rows only, no signed-out access, nobody reads the token list", { skip }, async () => {
  await reg(ME, T, "android"); assert.equal((await as("authenticated", ME, "select * from push_tokens")).length, 1); assert.equal((await as("authenticated", YOU, "select * from push_tokens")).length, 0);
  await as("authenticated", YOU, "select unregister_push_token($1)", [T]); assert.equal((await db.query("select 1 from push_tokens")).rows.length, 1);
  for (const q of ["select * from push_tokens", "delete from push_tokens", `select register_push_token('${T}', 'android')`, `select push_user_context('${ME}')`]) await assert.rejects(as("anon", ME, q), /permission denied/);
  await assert.rejects(as("authenticated", YOU, `select push_user_context('${ME}')`), /permission denied/); await assert.rejects(as("authenticated", ME, `insert into push_tokens(user_id,token,platform,environment) values ('${ME}','zzzzzzzzzzzzzzzzzz','android','production')`), /permission denied/);
});
test("I. shared phone, sign out, account deletion", { skip }, async () => {
  await reg(YOU, T, "android"); assert.equal((await db.query("select user_id from push_tokens")).rows[0].user_id, YOU);
  await as("authenticated", ME, "select unregister_push_token($1)", [T]); assert.equal((await db.query("select 1 from push_tokens")).rows.length, 1);
  await as("authenticated", YOU, "select unregister_push_token($1)", [T]); assert.equal((await db.query("select 1 from push_tokens")).rows.length, 0);
  await reg(YOU, T, "android"); await db.query("delete from auth.users where id = $1", [YOU]); assert.equal((await db.query("select 1 from push_tokens")).rows.length, 0); await db.query("insert into auth.users values ($1)", [YOU]);
});
test("J. a failing sender never stops the notification being stored", { skip }, async () => { await reg(ME, T, "android"); await db.exec("set app.netdown = 'y'"); await db.query("insert into notifications(user_id, kind) values ($1,'follow')", [ME]); await db.exec("set app.netdown = ''"); assert.equal((await db.query("select 1 from notifications")).rows.length, 1); });
test("L. how many phones one member can register", { skip }, async () => { await db.query("delete from push_tokens"); for (let i = 0; i < 200; i++) await reg(ME, "made-up-token-number-" + i, "android"); const n = (await db.query("select count(*)::int n from push_tokens")).rows[0].n; assert.equal(n, 10); });

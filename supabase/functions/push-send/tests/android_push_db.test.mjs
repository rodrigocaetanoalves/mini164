// The migration and its rollback on a local database.
// PGLITE=/path/to/@electric-sql/pglite/dist/index.js node --test supabase/functions/push-send/tests/
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const skip = process.env.PGLITE ? false : "PGLITE is not set";
const ME = "11111111-2222-4333-8444-555555555555", YOU = "99999999-2222-4333-8444-555555555555", T = "t".repeat(20);
const sql = (n) => readFileSync(new URL("../../../migrations/20261229090000_android_push" + n, import.meta.url), "utf8");
let db;
if (!skip) {
  const { PGlite } = await import(pathToFileURL(process.env.PGLITE).href);
  db = new PGlite();
  // Only the columns the three functions touch.
  await db.exec(`create schema auth; create schema private; create schema net; create role anon; create role authenticated; create role service_role;
create table auth.users(id uuid primary key); insert into auth.users values ('${ME}'),('${YOU}');
create function auth.uid() returns uuid language sql as $$ select nullif(current_setting('app.me', true), '')::uuid $$;
create table push_tokens(id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, token text not null unique, platform text not null, environment text not null, device_name text,
 created_at timestamptz not null default now(), last_seen_at timestamptz not null default now(), constraint push_tokens_platform_check check (platform = 'ios'), constraint push_tokens_environment_check check (environment in ('sandbox','production')));
create table notifications(id uuid primary key default gen_random_uuid(), user_id uuid, kind text, actor_id uuid, payload jsonb, read_at timestamptz, created_at timestamptz default now());
create table profiles(id uuid, display_name text, username text); insert into profiles values ('${YOU}','Alex',null);
create table notification_prefs(user_id uuid, release_alerts boolean);
create table conversations(id uuid, user_a uuid, user_b uuid, status text, requested_by uuid);
create table conversation_members_state(conversation_id uuid, user_id uuid, last_read_at timestamptz, archived_at timestamptz, declined_at timestamptz);
create table messages(conversation_id uuid, sender_id uuid, hidden_at timestamptz, created_at timestamptz);
create function private.blocked_between(uuid, uuid) returns boolean language sql as $$ select false $$;
create table private.job_secret(name text, secret text); insert into private.job_secret values ('push_send','s');
create table net.sent(body jsonb);
create function net.http_post(url text, headers jsonb, body jsonb, timeout_milliseconds int) returns bigint language sql as $$ insert into net.sent values (body); select 1::bigint $$;`);
  // The rollback holds the live functions, so it is also the starting point.
  await db.exec(sql("_rollback.sql"));
  await db.exec("create trigger t after insert or update of created_at on notifications for each row execute function private.dispatch_push_notification()");
}
const all = async (q, p = []) => (await db.query(q, p)).rows;
const as = (id) => db.exec(`set app.me = '${id}'`);
const register = (token, platform) => db.query("select register_push_token(p_token => $1, p_platform => $2)", [token, platform]);
const context = async () => (await all("select push_user_context($1, $2) v", [ME, YOU]))[0].v;
const notify = async () => { await db.exec("delete from net.sent"); await db.query("insert into notifications(user_id, kind) values ($1, 'follow')", [ME]); return (await all("select body from net.sent")).map((r) => r.body); };

test("before: Android is refused", { skip }, async () => { await as(ME); await assert.rejects(register(T + 1, "android"), /unsupported platform/); });
test("after: both kinds register, and are told apart", { skip }, async () => {
  await db.query("select register_push_token($1)", [T + "ios"]);
  const before = await context(), sentBefore = await notify();
  await db.exec(sql(".sql"));
  assert.deepEqual({ ...(await context()), badge: 0, unread_notifications: 0 }, { ...before, badge: 0, unread_notifications: 0, android_tokens: [] });      // the iPhone's part is the same
  await register(T + "and", "android"); await assert.rejects(register(T + 2, "windows"), /unsupported platform/);
  const c = await context();
  assert.deepEqual([c.tokens, c.android_tokens, c.actor_name], [[{ token: T + "ios", environment: "production" }], [{ token: T + "and" }], "Alex"]);
  assert.equal(sentBefore.length, 1); const [b] = await notify(); assert.ok(b.created_at && b.notification_id);
});
test("Android alone is enough to be told", { skip }, async () => {
  await db.exec("delete from push_tokens where platform = 'ios'"); assert.equal((await notify()).length, 1);
  await db.exec("delete from push_tokens"); assert.equal((await notify()).length, 0);
});
test("a phone passes to the next member who signs in, and only its owner can give it up", { skip }, async () => {
  await register(T + "and", "android"); await as(YOU); await db.query("select register_push_token(p_token => $1, p_platform => 'android')", [T + "and"]);
  assert.deepEqual(await all("select user_id from push_tokens"), [{ user_id: YOU }]); assert.deepEqual((await context()).android_tokens, []);
});
test("a member keeps the 10 phones of each kind seen last", { skip }, async () => {
  const mine = async (id = ME) => (await all("select token from push_tokens where user_id = $1", [id])).map((r) => r.token).sort();
  const seen = (token, days) => db.query("update push_tokens set last_seen_at = now() - make_interval(days => $2) where token = $1", [token, days]);
  await db.exec("delete from push_tokens"); await as(YOU); await register(T + "other", "android"); await seen(T + "other", 900); await as(ME);
  for (let i = 0; i < 10; i++) { await register(T + "p" + i, "android"); await seen(T + "p" + i, i === 3 ? 90 : 20 - i); }
  await register(T + "p3", "android"); await seen(T + "p3", 90); assert.equal((await mine()).length, 10);      // ten fit, and one of them coming back drops nobody
  await register(T + "new", "android");
  assert.deepEqual(await mine(), [0, 1, 2, 4, 5, 6, 7, 8, 9].map((i) => T + "p" + i).concat(T + "new").sort());      // p3 was seen longest ago
  await register(T + "p3", "android"); assert.ok((await mine()).includes(T + "p3")); assert.ok(!(await mine()).includes(T + "p0"));      // back at its next start; now p0 is the oldest
  assert.deepEqual(await mine(YOU), [T + "other"]);      // another member's phone is never touched, however old
  // A phone whose clock row is in the future cannot push out the one registering now.
  await db.query("update push_tokens set last_seen_at = now() + interval '1 day' where user_id = $1", [ME]);
  await register(T + "now", "android"); assert.ok((await mine()).includes(T + "now")); assert.equal((await mine()).length, 10);
  for (let i = 0; i < 200; i++) await register("made-up-token-number-" + i, "android"); assert.equal((await mine()).length, 10);
  // Android never pushes out an iPhone, however long ago it was opened.
  await register(T + "iphone", "ios"); await seen(T + "iphone", 400); for (let i = 0; i < 12; i++) await register("made-up-token-number-" + i, "android");
  assert.ok((await mine()).includes(T + "iphone")); assert.equal((await mine()).length, 11);
});
test("the rollback puts everything back and leaves the iPhones", { skip }, async () => {
  await db.exec("delete from push_tokens"); await as(ME); await register(T + "ios", "ios"); await register(T + "and", "android");
  await db.exec(sql("_rollback.sql"));
  assert.deepEqual(await all("select platform from push_tokens"), [{ platform: "ios" }]); assert.ok(!("android_tokens" in await context()));
  await assert.rejects(register(T + 3, "android"), /unsupported platform/);
  await db.exec(sql(".sql")); await register(T + 3, "android");      // and it can go live again
});

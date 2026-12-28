// google-billing: the Collector plan bought in the Android app through Google Play.
// verify_jwt = false: the app's call is checked against Supabase Auth here, and Google's own calls against Google's signature.
//   From the app:  POST with the member's Bearer token and { purchase_token }
//   From Google:   Pub/Sub push (real-time developer notifications)
// Secrets by name: GOOGLE_PLAY_SERVICE_ACCOUNT (the key file's JSON), GOOGLE_PUSH_EMAIL (the push's service account).
import { createClient } from "jsr:@supabase/supabase-js@2";
import { playApi, pushIsFromGoogle } from "./google.ts";
import { type Deps, handle, json, PACKAGE } from "./handler.ts";

let play: ReturnType<typeof playApi> | null = null;

Deno.serve(async (req: Request) => {
  const url = Deno.env.get("SUPABASE_URL"), key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const account = Deno.env.get("GOOGLE_PLAY_SERVICE_ACCOUNT"), pushEmail = Deno.env.get("GOOGLE_PUSH_EMAIL");
  if (!url || !key) return json({ error: "server_error" }, 500);
  if (!account) return json({ error: "not_configured" }, 503);
  try { play ??= playApi(JSON.parse(account), PACKAGE); } catch { return json({ error: "not_configured" }, 503); }
  const google = play;
  const admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const deps: Deps = {
    member: async (jwt) => (await admin.auth.getUser(jwt)).data?.user?.id ?? null,
    memberExists: async (id) => {
      const { data, error } = await admin.from("profiles").select("id").eq("id", id).maybeSingle();
      if (error) throw new Error("profiles " + error.code);
      return !!data;
    },
    subscription: (t) => google.subscription(t),
    acknowledge: (p, t) => google.acknowledge(p, t),
    entitlements: async (id) => {
      const { data, error } = await admin.from("entitlements").select("kind, provider, status, current_period_end, provider_subscription_id").eq("user_id", id);
      if (error) throw new Error("entitlements " + error.code);
      return data ?? [];
    },
    apply: async (id, type, live, user, ent) => {
      const { data, error } = await admin.rpc("billing_apply_event", { p_provider: "google_play", p_event_id: id, p_event_type: type, p_livemode: live, p_user_id: user, p_ent: ent });
      if (error) throw new Error("apply " + error.code);
      return String(data);
    },
    giftDue: async (t) => {
      const { data, error } = await admin.rpc("gift_days_due", { p_provider: "google_play", p_subscription_id: t });
      if (error?.code === "PGRST202") return null;   // the gift migration is not applied yet: nothing is owed
      if (error) throw new Error("gift_days_due " + error.code);
      return data ?? null;
    },
    defer: (t, etag, seconds) => google.defer(t, etag, seconds),
    giftDone: async (t) => {
      const { error } = await admin.rpc("gift_days_done", { p_provider: "google_play", p_subscription_id: t });
      if (error) throw new Error("gift_days_done " + error.code);
    },
    giftStopped: async (id, t, at) => {
      const { error } = await admin.rpc("gift_plan_stopped", { p_user_id: id, p_provider: "google_play", p_subscription_id: t, p_at: at });
      if (error && error.code !== "PGRST202") throw new Error("gift_plan_stopped " + error.code);
    },
    giftRefused: async (t, why) => {
      const { error } = await admin.rpc("gift_days_failed", { p_provider: "google_play", p_subscription_id: t, p_why: why });
      if (error) throw new Error("gift_days_failed " + error.code);
    },
    pushOk: async (jwt) => !!pushEmail && await pushIsFromGoogle(jwt, `${url}/functions/v1/google-billing`, pushEmail),
    now: () => Date.now(),
    uuid: () => crypto.randomUUID(),
  };
  return await handle(req, deps);
});

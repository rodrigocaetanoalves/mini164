// push-send: tells a member's phones about a new notification: iPhone through APNs, Android through FCM (fcm.ts).
// verify_jwt = false: authenticated either by Authorization: Bearer <SUPABASE_SERVICE_ROLE_KEY>
// or by x-job-secret checked via public.verify_job_secret('push_send', secret).
// Secrets:
//   APNS_KEY_P8   (.p8 private key PEM contents), APNS_KEY_ID, APNS_TEAM_ID: without all three the iPhones are skipped
//   FCM_SERVICE_ACCOUNT  (a service account's key file, JSON), or when that is not there GOOGLE_PLAY_SERVICE_ACCOUNT, the
//   payments account, which has the role Firebase Cloud Messaging API Admin on the Firebase project: without either the Android phones are skipped
//   FCM_PROJECT_ID  (optional): the Firebase project the app belongs to, mymini164-89f71 when not set. Never the key's own project_id.
// With neither, returns 200 { ok: true, skipped: "apns_not_configured" }, as it always has.
// Never logged: a token, or anything a member wrote.
import { type Account, type FetchLike, fcm, phoneNote, readAccount } from "./fcm.ts";

/** What the outside world does, so the tests can stand in for it. */
export interface Deps {
  env(name: string): string | undefined;
  rpc(name: string, args: Record<string, unknown>): PromiseLike<{ data: any; error?: { message?: string } | null }>;
  forget(tokens: string[]): PromiseLike<unknown>;
  fetch: FetchLike;
}

const APNS_TOPIC = "com.mymini164.native";
const FCM_PROJECT = "mymini164-89f71";      // the one in the Android app's google-services.json

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

function timingSafeEqual(a: string, b: string): boolean {
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  if (ea.length !== eb.length) return false;
  let diff = 0;
  for (let i = 0; i < ea.length; i++) diff |= ea[i] ^ eb[i];
  return diff === 0;
}

function b64url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function b64urlJson(obj: unknown): string {
  return b64url(new TextEncoder().encode(JSON.stringify(obj)));
}

function pemToPkcs8Bytes(pem: string): Uint8Array {
  const normalized = pem
    .replace(/\\n/g, "\n")
    .replace(/-----BEGIN [A-Z ]+-----/g, "")
    .replace(/-----END [A-Z ]+-----/g, "")
    .replace(/\s+/g, "");
  const bin = atob(normalized);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

// Cache APNs provider JWT for 45 minutes (APNs allows up to 60 minutes)
let cachedJwt: { token: string; expMs: number; keyId: string; teamId: string } | null = null;

async function getApnsJwt(p8: string, keyId: string, teamId: string): Promise<string> {
  const now = Date.now();
  if (
    cachedJwt &&
    cachedJwt.keyId === keyId &&
    cachedJwt.teamId === teamId &&
    now < cachedJwt.expMs
  ) {
    return cachedJwt.token;
  }
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToPkcs8Bytes(p8),
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  );
  const header = b64urlJson({ alg: "ES256", kid: keyId });
  const claims = b64urlJson({ iss: teamId, iat: Math.floor(now / 1000) });
  const signingInput = new TextEncoder().encode(`${header}.${claims}`);
  const sig = await crypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    key,
    signingInput,
  );
  const token = `${header}.${claims}.${b64url(new Uint8Array(sig))}`;
  cachedJwt = { token, expMs: now + 45 * 60 * 1000, keyId, teamId };
  return token;
}

interface PushInput {
  notification_id?: string;
  created_at?: string;
  user_id?: string;
  kind?: string;
  actor_id?: string | null;
  payload?: Record<string, unknown>;
}

export function formatAlert(
  kind: string,
  payload: Record<string, unknown>,
  actorName: string | null,
): { title: string; body: string; open: string } {
  const who = actorName || "Someone";
  const text = typeof payload.text === "string" && payload.text.trim() ? payload.text.trim() : null;
  const convId = typeof payload.conversation_id === "string" ? payload.conversation_id : null;

  if (kind === "message_request") {
    const open = convId ? `chat:${convId}` : "inbox";
    if (payload.msg === true) {
      return {
        title: actorName || "New message",
        body: text || "Sent you a message",
        open,
      };
    }
    return {
      title: "Message request",
      body: text || `${who} wants to message you`,
      open,
    };
  }

  switch (kind) {
    case "friend_request":
      return { title: "Friend request", body: `${who} sent you a friend request`, open: "inbox" };
    case "friend_accepted":
      return { title: "Friend request accepted", body: `${who} accepted your friend request`, open: "inbox" };
    case "follow":
      return { title: "New follower", body: `${who} started following you`, open: "inbox" };
    case "like":
      return { title: "New like", body: `${who} liked your activity`, open: "inbox" };
    case "comment":
      return { title: "New comment", body: text || `${who} commented on your activity`, open: "inbox" };
    case "badge": {
      const badgeName = typeof payload.name === "string" ? payload.name : null;
      return {
        title: "Badge unlocked",
        body: badgeName ? `You unlocked ${badgeName}` : "You unlocked a new badge",
        open: "inbox",
      };
    }
    case "catalogue":
      return {
        title: payload.source === "release_alert" ? "New releases" : "Catalogue update",
        body: text || "New releases in the catalogue",
        open: "inbox",
      };
    case "showcase_spare":
      return { title: "Showcase spare", body: text || "A car on your want list is available", open: "inbox" };
    case "news":
      return {
        title: "myMINI164 News",
        body: (typeof payload.title === "string" ? payload.title : text) || "New diecast news",
        open: "inbox",
      };
    case "event":
      return {
        title: "Event update",
        body: (typeof payload.title === "string" ? payload.title : text) || "New event update",
        open: "inbox",
      };
    case "ranking":
      return { title: "Rankings", body: text || "Your collector ranking updated", open: "inbox" };
    case "founding":
      return { title: "Founding Collector", body: text || "Welcome, Founding Collector", open: "inbox" };
    default:
      return { title: "myMINI164", body: text || "You have a new notification", open: "inbox" };
  }
}

// One FCM sender for each service account and project, so its sign-in is reused between calls.
let sender: { account: string; send: ReturnType<typeof fcm> } | null = null;

export async function handle(req: Request, d: Deps): Promise<Response> {
  if (req.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);

  const serviceKey = d.env("SUPABASE_SERVICE_ROLE_KEY");
  if (!d.env("SUPABASE_URL") || !serviceKey) {
    return json({ ok: false, error: "server_misconfigured" }, 500);
  }

  // Authenticate caller: service role Bearer token OR internal x-job-secret
  const authHeader = req.headers.get("authorization") || "";
  const bearer = authHeader.toLowerCase().startsWith("bearer ")
    ? authHeader.slice(7).trim()
    : "";
  const jobSecret = (req.headers.get("x-job-secret") || "").trim();

  let authorized = false;
  if (bearer && timingSafeEqual(bearer, serviceKey)) {
    authorized = true;
  } else if (jobSecret) {
    const { data: ok } = await d.rpc("verify_job_secret", {
      job: "push_send",
      token: jobSecret,
    });
    if (ok === true) authorized = true;
  }
  if (!authorized) return json({ ok: false, error: "unauthorized" }, 401);

  // Each side is skipped until its secrets are there; one missing never stops the other.
  const apnsP8 = (d.env("APNS_KEY_P8") || "").trim();
  const apnsKeyId = (d.env("APNS_KEY_ID") || "").trim();
  const apnsTeamId = (d.env("APNS_TEAM_ID") || "").trim();
  const apnsReady = Boolean(apnsP8 && apnsKeyId && apnsTeamId);
  const fcmFrom = ["FCM_SERVICE_ACCOUNT", "GOOGLE_PLAY_SERVICE_ACCOUNT"].find((name) => (d.env(name) || "").trim());
  const fcmSecret = fcmFrom ? d.env(fcmFrom)!.trim() : "";
  if (!apnsReady && !fcmSecret) {
    return json({ ok: true, skipped: "apns_not_configured" }, 200);
  }

  let body: PushInput;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }

  const userId = typeof body.user_id === "string" ? body.user_id : null;
  const kind = typeof body.kind === "string" ? body.kind : "notification";
  const actorId = typeof body.actor_id === "string" ? body.actor_id : null;
  const payload = (body.payload && typeof body.payload === "object") ? body.payload : {};

  if (!userId) return json({ ok: false, error: "missing_user_id" }, 400);

  const { data: ctx, error: ctxErr } = await d.rpc("push_user_context", {
    p_user_id: userId,
    p_actor_id: actorId,
  });
  if (ctxErr || !ctx) {
    console.error("push_user_context error:", ctxErr?.message);
    return json({ ok: false, error: "context_lookup_failed" }, 500);
  }

  // Respect existing member notification settings
  if (kind === "catalogue" && payload.source === "release_alert" && ctx.release_alerts === false) {
    return json({ ok: true, skipped: "release_alerts_disabled" }, 200);
  }

  const tokens: { token: string; environment: "sandbox" | "production" }[] = apnsReady && Array.isArray(ctx.tokens)
    ? ctx.tokens
    : [];
  // Kept in a list of their own, so an iPhone push can never be tried on an Android token.
  const phones: string[] = fcmSecret && Array.isArray(ctx.android_tokens)
    ? ctx.android_tokens.map((t: { token?: unknown }) => t?.token).filter((t: unknown): t is string => typeof t === "string" && t !== "")
    : [];
  if (tokens.length === 0 && phones.length === 0) {
    return json({ ok: true, skipped: "no_tokens" }, 200);
  }

  const actorName = typeof ctx.actor_name === "string" ? ctx.actor_name : null;
  const alert = formatAlert(kind, payload, actorName);
  const badge = typeof ctx.badge === "number" ? ctx.badge : 0;
  const apnsPayload = JSON.stringify({
    aps: {
      alert: { title: alert.title, body: alert.body },
      badge,
      sound: "default",
    },
    open: alert.open,
  });

  let sent = 0;
  let failed = 0;
  const staleTokens: string[] = [];

  // Android first, so that nothing wrong with the Apple key can stop it.
  const running = phones.length > 0 ? toAndroid() : Promise.resolve(null);
  const forget = async () => { if (staleTokens.length > 0) await d.forget(staleTokens); };
  async function toAndroid(): Promise<string> {
    let account: Account;
    try {
      account = readAccount(fcmSecret);
    } catch {
      console.error("FCM key could not be read:", fcmFrom);      // never what is in it
      failed += phones.length;
      return "fcm_key_invalid";
    }
    const project = (d.env("FCM_PROJECT_ID") || "").trim() || FCM_PROJECT;
    const as = account.client_email + account.private_key + project;
    if (sender?.account !== as) {
      sender = { account: as, send: fcm(account, project, d.fetch) };
    }
    const data = phoneNote({
      user: userId!, kind, payload, alert, actorName, badge,
      id: typeof body.notification_id === "string" ? body.notification_id : "",
      at: typeof body.created_at === "string" ? body.created_at : "",
    });
    const send = sender.send;
    await Promise.race([new Promise((ok) => setTimeout(ok, 4000)), Promise.all(phones.map(async (token) => {
      const got = await send(token, data);
      if (got === "sent") sent++;
      else {
        failed++;
        if (got === "gone") staleTokens.push(token);
      }
    }))]);
    return "ok";
  }
  if (tokens.length === 0) {
    const android = await running;
    await forget();
    return json({ ok: android === "ok", sent, failed, pruned: staleTokens.length, ...(android === "ok" ? {} : { error: android }) }, android === "ok" ? 200 : 500);
  }

  let jwt: string;
  try {
    jwt = await getApnsJwt(apnsP8, apnsKeyId, apnsTeamId);
  } catch (e) {
    console.error("APNs JWT signing failed:", e instanceof Error ? e.message : String(e));
    await running;
    await forget();
    return json({ ok: false, error: "apns_key_invalid" }, 500);
  }

  await Promise.all(
    tokens.map(async ({ token, environment }) => {
      const host = environment === "sandbox"
        ? "https://api.sandbox.push.apple.com"
        : "https://api.push.apple.com";
      try {
        const res = await d.fetch(`${host}/3/device/${encodeURIComponent(token)}`, {
          method: "POST",
          headers: {
            authorization: `bearer ${jwt}`,
            "apns-topic": APNS_TOPIC,
            "apns-push-type": "alert",
            "apns-priority": "10",
            "content-type": "application/json",
          },
          body: apnsPayload,
        });
        if (res.ok) {
          sent++;
          return;
        }
        failed++;
        let reason = "";
        try {
          const errJson = await res.json();
          reason = typeof errJson?.reason === "string" ? errJson.reason : "";
        } catch {
          // ignore non-json body
        }
        if (res.status === 410 || reason === "BadDeviceToken" || reason === "Unregistered") {
          staleTokens.push(token);
        } else {
          console.error("APNs error:", res.status, reason);
        }
      } catch (e) {
        failed++;
        console.error("APNs fetch failed:", e instanceof Error ? e.name : "failed");
      }
    }),
  );

  await running;
  await forget();

  return json({ ok: true, sent, failed, pruned: staleTokens.length }, 200);
}

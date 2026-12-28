// Android notifications: Firebase Cloud Messaging, HTTP v1, signed in with a service account. WebCrypto only, no packages.
// The service account comes from the caller and is never logged; nor is a token or anything a member wrote.
export type FetchLike = (url: string, init?: RequestInit) => Promise<Response>;
export interface Account { client_email: string; private_key: string }

const WAIT = 4000;      // the database gives the whole call 5 seconds, and does not mind if it is cut short
const RSA = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
const enc = new TextEncoder();
const b64url = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

export function readAccount(text: string): Account {
  const a = JSON.parse(text);
  for (const k of ["client_email", "private_key"]) if (typeof a?.[k] !== "string" || !a[k]) throw new Error("missing " + k);
  return a;
}

async function assertion(a: Account, now: number): Promise<string> {
  const der = Uint8Array.from(atob(a.private_key.replace(/\\n/g, "\n").replace(/-----[^-]+-----/g, "").replace(/\s/g, "")), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, RSA, false, ["sign"]);
  const part = (o: unknown) => b64url(enc.encode(JSON.stringify(o)));
  const head = part({ alg: "RS256", typ: "JWT" }) + "." +
    part({ iss: a.client_email, scope: "https://www.googleapis.com/auth/firebase.messaging", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 });
  return head + "." + b64url(new Uint8Array(await crypto.subtle.sign(RSA, key, enc.encode(head))));
}

class SignInRefused extends Error {}

/**
 * Sends to the phones of one Firebase project, which the caller names: the account may live in another project,
 * so the project_id in its key is never used. To one phone: "gone" when Google says that token is no longer registered, so it can be removed. Never throws.
 */
export function fcm(a: Account, project: string, f: FetchLike) {
  let pass: Promise<{ token: string; until: number }> | null = null;
  async function bearer(): Promise<string> {
    const now = Math.floor(Date.now() / 1000);
    const have = pass && await pass.catch(() => null);
    if (have && have.until > now + 60) return have.token;
    // Kept as a promise, so several phones at once share one sign-in.
    const asked = pass = (async () => {
      const r = await f("https://oauth2.googleapis.com/token", { method: "POST", signal: AbortSignal.timeout(WAIT),
        body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: await assertion(a, now) }) });
      if (!r.ok) throw new SignInRefused(String(r.status));
      const j = await r.json();
      return { token: String(j.access_token), until: now + Number(j.expires_in ?? 0) };
    })();
    return (await asked).token;
  }
  return async (token: string, data: Record<string, string>): Promise<"sent" | "gone" | "failed"> => {
    try {
      const r = await f(`https://fcm.googleapis.com/v1/projects/${encodeURIComponent(project)}/messages:send`, {
        method: "POST", signal: AbortSignal.timeout(WAIT),
        headers: { authorization: "Bearer " + await bearer(), "content-type": "application/json" },
        // Data only: the app writes the notification itself, so it can leave out a chat that is open or a member who signed out.
        body: JSON.stringify({ message: { token, data, android: { priority: "HIGH", ttl: "86400s" } } }),
      });
      if (r.ok) { await r.body?.cancel(); return "sent"; }
      if (r.status === 401) pass = null;      // sign in afresh next time
      const e = (await r.json().catch(() => null))?.error;
      const details = Array.isArray(e?.details) ? e.details : [];
      const word = (x: unknown) => String(x ?? "").replace(/[^A-Z_]/g, "").slice(0, 40);
      const code = word(details.find((x: { errorCode?: string }) => x?.errorCode)?.errorCode ?? e?.status);
      if (r.status === 404 && code === "UNREGISTERED") return "gone";
      // Codes only: Google's sentence could hold the token. The reason tells a missing role (IAM_PERMISSION_DENIED) from an API that is off (SERVICE_DISABLED).
      console.error(["FCM error:", r.status, code, word(details.find((x: { reason?: string }) => x?.reason)?.reason)].filter(Boolean).join(" "));
    } catch (e) {
      if (e instanceof SignInRefused) console.error("FCM sign-in refused:", e.message);
      else console.error("FCM failed:", e instanceof Error ? e.name : "failed");
    }
    return "failed";
  };
}

/**
 * What the Android app is sent. The same words as the iPhone, except that nothing a member wrote is ever in it:
 * a message says only who it is from. "user" lets a phone drop what is not for the member signed in on it;
 * "nid" and "at" let it leave out what its own 15 minute check has said already.
 */
export function phoneNote(n: { user: string; kind: string; payload: Record<string, unknown>; alert: { title: string; body: string; open: string }; actorName: string | null; badge: number; id: string; at: string }): Record<string, string> {
  let { title, body } = n.alert;
  const who = n.actorName || "Someone";
  if (n.kind === "message_request") {
    if (n.payload.msg === true) { title = n.actorName ? `New message from ${n.actorName}` : "New message"; body = "Tap to read it."; }
    else body = `${who} wants to message you`;
  } else if (n.kind === "comment") body = `${who} commented on your activity`;
  return { user: n.user, title, body, open: n.alert.open, badge: String(n.badge), nid: n.id, at: n.at };
}

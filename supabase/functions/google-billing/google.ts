// Talks to Google: the Play Developer API (with a service account) and the signature on Pub/Sub pushes.
// WebCrypto only, no packages. The service account key is read from the environment by the caller, never logged.
export type FetchLike = typeof fetch;
const enc = new TextEncoder();
const b64url = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const RSA = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };

/** The app is waiting while this runs, and it gives up after about 10 seconds. A call cut short is tried again, and never adds the days twice. */
export const DEFER_MS = 5000;

export interface ServiceAccount { client_email: string; private_key: string }

export async function signJwt(sa: ServiceAccount, claims: Record<string, unknown>): Promise<string> {
  const der = unb64(sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s/g, ""));
  const key = await crypto.subtle.importKey("pkcs8", der, RSA, false, ["sign"]);
  const head = b64url(enc.encode(JSON.stringify({ alg: "RS256", typ: "JWT" }))) + "." + b64url(enc.encode(JSON.stringify(claims)));
  return head + "." + b64url(new Uint8Array(await crypto.subtle.sign(RSA, key, enc.encode(head))));
}

export function playApi(sa: ServiceAccount, packageName: string, f: FetchLike = fetch) {
  const base = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${packageName}/purchases`;
  let cached: { token: string; until: number } | null = null;
  async function bearer(): Promise<string> {
    const now = Math.floor(Date.now() / 1000);
    if (cached && cached.until > now + 60) return cached.token;
    const assertion = await signJwt(sa, { iss: sa.client_email, scope: "https://www.googleapis.com/auth/androidpublisher", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 });
    const r = await f("https://oauth2.googleapis.com/token", { method: "POST", body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }), signal: AbortSignal.timeout(DEFER_MS) });
    if (!r.ok) throw new Error("google token " + r.status);
    const j = await r.json();
    cached = { token: j.access_token, until: now + Number(j.expires_in ?? 0) };
    return cached.token;
  }
  return {
    /** The subscription as Google holds it now, or null when Google does not know the token (400, 404, 410). */
    async subscription(token: string) {
      const r = await f(`${base}/subscriptionsv2/tokens/${encodeURIComponent(token)}`, { headers: { authorization: "Bearer " + await bearer() } });
      if ([400, 404, 410].includes(r.status)) { await r.body?.cancel(); return null; }
      if (r.status === 401) cached = null;
      if (!r.ok) throw new Error("google subscription " + r.status);
      return await r.json();
    },
    /** Moves the next payment later by whole seconds. The etag is the one Google sent with the subscription just read. Returns the new end. */
    async defer(token: string, etag: string, seconds: number): Promise<string | null> {
      const r = await f(`${base}/subscriptionsv2/tokens/${encodeURIComponent(token)}:defer`, { method: "POST", headers: { authorization: "Bearer " + await bearer(), "content-type": "application/json" },
        body: JSON.stringify({ deferralContext: { etag, deferDuration: seconds + "s", validateOnly: false } }), signal: AbortSignal.timeout(DEFER_MS) });
      if (!r.ok) {
        if (r.status === 401) cached = null;   // sign in afresh next time
        const e = (await r.json().catch(() => null))?.error;
        // Codes only: Google's sentence could hold the token. It is read here just for the word etag.
        const code = String(e?.errors?.[0]?.reason ?? e?.status ?? "").replace(/[^A-Za-z_]/g, "").slice(0, 60);
        throw Object.assign(new Error("google defer " + r.status), { status: r.status, code, etag: /etag/i.test(String(e?.message ?? "")) });
      }
      const j = await r.json();
      return (j?.itemExpiryTimeDetails ?? []).find((i: { productId: string }) => i?.productId === "collector")?.expiryTime ?? null;
    },
    async acknowledge(productId: string, token: string) {
      const r = await f(`${base}/subscriptions/${encodeURIComponent(productId)}/tokens/${encodeURIComponent(token)}:acknowledge`, { method: "POST", headers: { authorization: "Bearer " + await bearer(), "content-type": "application/json" }, body: "{}" });
      await r.body?.cancel();
      if (r.status === 401) cached = null;
      if (!r.ok) throw new Error("google acknowledge " + r.status);
    },
  };
}

/** True only for a token signed by Google, for this address, from the one service account set up for the pushes. */
export async function pushIsFromGoogle(jwt: string, audience: string, email: string, f: FetchLike = fetch, nowMs = Date.now()): Promise<boolean> {
  try {
    const [h, p, s] = jwt.split(".");
    const read = (x: string) => JSON.parse(new TextDecoder().decode(unb64(x)));
    const head = read(h), claims = read(p);
    if (head.alg !== "RS256" || !s) return false;
    if (!["https://accounts.google.com", "accounts.google.com"].includes(claims.iss)) return false;
    if (claims.aud !== audience || claims.email !== email || claims.email_verified !== true) return false;
    if (!(claims.exp * 1000 > nowMs - 30_000)) return false;
    const r = await f("https://www.googleapis.com/oauth2/v3/certs");
    if (!r.ok) return false;
    const jwk = (await r.json()).keys.find((k: { kid: string }) => k.kid === head.kid);
    if (!jwk) return false;
    const key = await crypto.subtle.importKey("jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e }, RSA, false, ["verify"]);
    return await crypto.subtle.verify(RSA, key, unb64(s), enc.encode(h + "." + p));
  } catch { return false; }
}

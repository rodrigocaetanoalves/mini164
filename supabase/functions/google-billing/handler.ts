// The rules of Google Play subscriptions, apart from the network, so every case can be tested.
// Google is always asked for the present state. Nothing the phone or a push says is believed on its own.
export const PACKAGE = "com.mymini164.android";
export const PRODUCT = "collector";                       // one subscription in Play Console
export const BASE_PLANS = ["monthly", "yearly"] as const;  // its two base plans, the same codes as paywall_plans
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// deno-lint-ignore no-explicit-any
type Json = any;
export interface Entitlement { kind: string; provider: string; status: string; current_period_end: string | null; provider_subscription_id: string | null }
export interface Deps {
  member(jwt: string): Promise<string | null>;
  memberExists(id: string): Promise<boolean>;
  subscription(token: string): Promise<Json | null>;
  acknowledge(productId: string, token: string): Promise<void>;
  entitlements(userId: string): Promise<Entitlement[]>;
  apply(eventId: string, type: string, live: boolean, userId: string, ent: Json): Promise<string>;
  pushOk(jwt: string): Promise<boolean>;
  now(): number;
  uuid(): string;
}

export const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

export interface Reading { owner: string | null; plan: string; status: "active" | "past_due" | "expired" | "pending"; end: string | null; live: boolean; cancels: boolean; test: boolean; needsAck: boolean }

/** What one Google subscription means here. Null when it is not the Collector plan. */
export function read(sub: Json, now: number): Reading | null {
  const items: Json[] = (sub?.lineItems ?? []).filter((i: Json) => i?.productId === PRODUCT);
  items.sort((a, b) => (Date.parse(b.expiryTime) || 0) - (Date.parse(a.expiryTime) || 0));
  const item = items[0];
  const plan = item?.offerDetails?.basePlanId;
  if (!item || !BASE_PLANS.includes(plan)) return null;
  const endMs = Date.parse(item.expiryTime) || 0;
  const state = String(sub.subscriptionState ?? "").replace("SUBSCRIPTION_STATE_", "");
  let status: Reading["status"] =
    state === "ACTIVE" || state === "CANCELED" ? "active"      // cancelled means it will not renew: paid up to the end
    : state === "IN_GRACE_PERIOD" ? "past_due"
    : state === "PENDING" ? "pending"
    : "expired";                                                // on hold, paused, expired, anything unknown: no access
  if ((status === "active" || status === "past_due") && endMs <= now) status = "expired";
  // Set by the app when buying. A plan taken again from the Play Store itself carries it from the old purchase.
  const id = sub.externalAccountIdentifiers?.obfuscatedExternalAccountId
    ?? sub.outOfAppPurchaseContext?.expiredExternalAccountIdentifiers?.obfuscatedExternalAccountId ?? "";
  return {
    owner: UUID.test(id) ? id.toLowerCase() : null, plan, status,
    end: endMs ? new Date(endMs).toISOString() : null,
    live: status === "active" || status === "past_due",
    cancels: state === "CANCELED", test: sub.testPurchase != null,
    needsAck: sub.acknowledgementState === "ACKNOWLEDGEMENT_STATE_PENDING",
  };
}

/** Applies one reading to one member. Returns what stands in the way, or null when done. */
async function settle(d: Deps, r: Reading, token: string, userId: string, eventId: string, type: string): Promise<{ blockedBy: string; end: string | null } | null> {
  const now = d.now();
  const rows = await d.entitlements(userId);
  const alive = (e: Entitlement) => ["active", "trialing", "past_due"].includes(e.status) && !!e.current_period_end && Date.parse(e.current_period_end) > now;
  if (rows.some((e) => e.kind === "founding" && e.status === "active")) return { blockedBy: "founding", end: null };
  const cur = rows.find((e) => e.kind === "subscription");
  // Somebody already paying elsewhere is not switched over. Unacknowledged, Google refunds the purchase after three days.
  // A gifted month (admin) does not stand in the way of a plan the member has paid for.
  if (cur && alive(cur) && !["google_play", "admin"].includes(cur.provider)) return { blockedBy: cur.provider, end: cur.current_period_end };
  // The end of an old purchase must not end the newer one that replaced it.
  const replaced = cur?.provider === "google_play" && alive(cur) && cur.provider_subscription_id !== token && !r.live;
  if (!replaced) {
    await d.apply(eventId, type, !r.test, userId, {
      status: r.status, plan_code: r.plan, subscription_id: token, current_period_end: r.end,
      cancel_at_period_end: r.cancels, observed_at: new Date(now).toISOString(),
    });
  }
  if (r.live && r.needsAck) await d.acknowledge(PRODUCT, token);   // only after the plan is stored
  return null;
}

async function verify(req: Request, d: Deps, body: Json): Promise<Response> {
  const jwt = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
  const userId = jwt ? await d.member(jwt) : null;
  if (!userId) return json({ error: "unauthorized" }, 401);
  const token = typeof body?.purchase_token === "string" ? body.purchase_token.trim() : "";
  if (!token || token.length > 2000) return json({ error: "invalid_request" }, 400);
  const sub = await d.subscription(token);
  if (!sub) return json({ error: "invalid_purchase" }, 400);
  const r = read(sub, d.now());
  if (!r) return json({ error: "wrong_product" }, 400);
  if (r.owner !== userId.toLowerCase()) return json({ error: "account_mismatch" }, 403);
  if (r.status === "pending") return json({ plan: "free", pending: true, expires_at: null, source: "google" }, 202);
  const no = await settle(d, r, token, userId, "verify:" + d.uuid(), "google_verify");
  if (no) return json({ error: "already_subscribed", existing_provider: no.blockedBy, plan: "collector", expires_at: no.end }, 409);
  return json({ plan: r.live ? "collector" : "free", expires_at: r.end, source: "google" });
}

async function notification(req: Request, d: Deps, body: Json): Promise<Response> {
  const jwt = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
  if (!jwt || !await d.pushOk(jwt)) return json({ error: "unauthorized" }, 401);
  let note: Json;
  try { note = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(body.message.data), (c) => c.charCodeAt(0)))); } catch { return json({ ok: true, outcome: "unreadable" }); }
  if (note?.packageName !== PACKAGE) return json({ ok: true, outcome: "other_app" });
  if (note.testNotification) return json({ ok: true, outcome: "test" });
  const voided = note.voidedPurchaseNotification?.productType === 1 ? note.voidedPurchaseNotification : null;
  const token = note.subscriptionNotification?.purchaseToken ?? voided?.purchaseToken;
  if (typeof token !== "string" || !token) return json({ ok: true, outcome: "ignored" });
  const sub = await d.subscription(token);
  const r = sub && read(sub, d.now());
  if (!r) return json({ ok: true, outcome: sub ? "other_product" : "gone" });
  if (r.status === "pending") return json({ ok: true, outcome: "pending" });
  if (!r.owner || !await d.memberExists(r.owner)) return json({ ok: true, outcome: "unknown_member" });
  const type = voided ? "google_voided" : "google_" + (note.subscriptionNotification.notificationType ?? "unknown");
  const no = await settle(d, r, token, r.owner, String(body.message.messageId ?? "push:" + d.uuid()), type);
  return json({ ok: true, outcome: no ? "kept_other_provider" : "applied" });
}

export async function handle(req: Request, d: Deps): Promise<Response> {
  if (req.method !== "POST") return json({ error: "invalid_request" }, 405);
  let body: Json;
  try { body = await req.json(); } catch { return json({ error: "invalid_request" }, 400); }
  try {
    return body?.message ? await notification(req, d, body) : await verify(req, d, body);
  } catch (e) {
    // Never the token or the member. The phone keeps the purchase and tries again; Google resends the push.
    console.error("google-billing:", e instanceof Error ? e.message : "failed");
    return json({ error: "server_error" }, 500);
  }
}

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
  /** Free days of a gifted month still to be added to this purchase: the date the paid time should run to, or null. */
  giftDue(token: string): Promise<string | null>;
  defer(token: string, etag: string, seconds: number): Promise<string | null>;
  giftDone(token: string): Promise<void>;
  /** The purchase ended while the member is on a gift: an older message about it must not start it again. */
  giftStopped(userId: string, token: string, at: string): Promise<void>;
  /** Google refused for good: written down as owed, to be added by hand. */
  giftRefused(token: string, why: string): Promise<void>;
  pushOk(jwt: string): Promise<boolean>;
  now(): number;
  uuid(): string;
}

export const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

export interface Reading { owner: string | null; plan: string; status: "active" | "past_due" | "expired" | "pending"; end: string | null; live: boolean; cancels: boolean; test: boolean; needsAck: boolean; replaced: boolean }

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
    replaced: sub.canceledStateContext?.replacementCancellation != null,   // ended because the member changed plan
  };
}

const DAY_S = 86_400;   // Google moves a payment by one day at least, so a last part of a day becomes a whole one

// A 4xx is Google's final word, except those that pass: our sign-in ran out, timed out, clashed with another change, or too many requests.
function refusedForGood(e: unknown): e is { status: number; code?: string } {
  const { status, etag, code } = (e ?? {}) as { status?: number; etag?: boolean; code?: string };
  // Google also reports "too many requests" as a 403 with a rate limit or quota reason.
  return typeof status === "number" && status >= 400 && status < 500 && ![401, 408, 409, 412, 429].includes(status) && !etag && !/rateLimit|quota/i.test(code ?? "");
}

/**
 * A member who paid during a gifted month keeps the free days: the next payment moves later by that many days.
 * The database worked out the date once (private.gift_days), so asking twice is harmless. Never undoes the plan:
 * 'failed' means the plan stands and the days are still owed (Google resends the push, which tries again).
 * 'owed' means Google refused for good: asking again would not help, so it is written down to be added by hand.
 */
export async function keepGiftDays(d: Deps, r: Reading, token: string, userId: string, eventId: string, outcome: string): Promise<Gift> {
  // Only a plan that will be charged again has a next payment to move.
  if (r.status !== "active" || r.cancels || !r.end) return null;
  try {
    const at = await d.giftDue(token);
    if (!at) return null;
    // Read again: acknowledging changes the subscription, and Google refuses an etag that is not the latest.
    // The new end is also read here, so a call that finds the days already added adds nothing.
    const seen = d.now();
    const sub = await d.subscription(token);
    const cur = sub && read(sub, seen);
    if (!cur || !cur.end) throw new Error("not readable");
    if (cur.status !== "active" || cur.cancels) return null;
    const seconds = Math.floor((Date.parse(at) - Date.parse(cur.end)) / 1000);
    // Paid well past the date already: Google renewed before the days could be added. They are owed, not kept.
    // Up to a day past is our own rounding up (below), seen again after an answer that never came.
    if (seconds < -90_000) {
      await d.giftRefused(token, "renewed before the days were added");
      console.error("gift days owed: renewed first");
      return "owed";
    }
    let until = cur.end, observed = seen, cancels = false;
    if (seconds > 60) {
      if (typeof sub.etag !== "string" || !sub.etag) throw new Error("no etag");
      let end: string | null;
      try { end = await d.defer(token, sub.etag, Math.max(seconds, DAY_S)); } catch (e) {
        if (!refusedForGood(e)) throw e;
        // Google does not say which code a stale etag gives, so look: if the subscription has changed since, try again.
        if ((await d.subscription(token))?.etag !== sub.etag) throw e;
        const why = `${e.status} ${e.code ?? ""}`.trim();
        await d.giftRefused(token, why);
        console.error("gift days owed, Google refused:", why);
        return "owed";
      }
      until = new Date(end && Date.parse(end) ? end : at).toISOString();
      // A refund can arrive while Google is moving the date. Look once more, so that a plan that is over is not stored as running.
      observed = d.now();
      const after = await d.subscription(token), last = after && read(after, observed);
      if (!last || last.status !== "active" || !last.end) return null;
      if (Date.parse(last.end) > Date.parse(until)) until = last.end;
      cancels = last.cancels;
    }
    // A message sent again, or set aside as old, stored nothing itself, so the end is stored here in case it was missed.
    if (until !== r.end || cancels || outcome !== "applied") {
      await d.apply(eventId + ":gift", "google_gift_days", !cur.test, userId, {
        status: cur.status, plan_code: cur.plan, subscription_id: token, current_period_end: until,
        cancel_at_period_end: cancels, observed_at: new Date(observed).toISOString(),
      });
    }
    await d.giftDone(token);
    r.end = until;   // the app is told the new date
    return "kept";
  } catch (e) {
    console.error("gift days:", e instanceof Error ? e.message : "failed");   // never the token or the member
    return "failed";
  }
}

type Gift = null | "kept" | "failed" | "owed";
type Settled = { blockedBy?: string; end?: string | null; gift?: Gift };
/** Applies one reading to one member. Says what stands in the way (blockedBy), or what became of the free days. */
async function settle(d: Deps, r: Reading, token: string, userId: string, eventId: string, type: string, seen: number): Promise<Settled> {
  const now = d.now();
  const rows = await d.entitlements(userId);
  const alive = (e: Entitlement) => ["active", "trialing", "past_due"].includes(e.status) && !!e.current_period_end && Date.parse(e.current_period_end) > now;
  if (rows.some((e) => e.kind === "founding" && e.status === "active")) return { blockedBy: "founding", end: null };
  const cur = rows.find((e) => e.kind === "subscription");
  // Somebody already paying elsewhere is not switched over. Unacknowledged, Google refunds the purchase after three days.
  // A gifted month (admin) does not stand in the way of a plan the member has paid for.
  if (cur && alive(cur) && !["google_play", "admin"].includes(cur.provider)) return { blockedBy: cur.provider, end: cur.current_period_end };
  // The end of an old purchase must not end the newer one that replaced it.
  // The same when it ended because of a change of plan: the new purchase brings its own message, and the free days move to it.
  const replaced = cur?.provider === "google_play" && alive(cur) && !r.live && (cur.provider_subscription_id !== token || r.replaced);
  if (!r.live && cur?.provider === "admin" && alive(cur)) await d.giftStopped(userId, token, new Date(seen).toISOString());
  let outcome = "replaced";
  if (!replaced) {
    outcome = await d.apply(eventId, type, !r.test, userId, {
      status: r.status, plan_code: r.plan, subscription_id: token, current_period_end: r.end,
      cancel_at_period_end: r.cancels, observed_at: new Date(seen).toISOString(),   // when Google was asked, so a slower call cannot undo a newer reading
    });
  }
  if (r.live && r.needsAck) await d.acknowledge(PRODUCT, token);   // only after the plan is stored
  // Whatever became of this message, days still due are tried: a message set aside may be the last one before the
  // renewal. Safe to repeat, because the days are only due once and Google is read again before anything is moved.
  return { gift: await keepGiftDays(d, r, token, userId, eventId, outcome) };
}

async function verify(req: Request, d: Deps, body: Json): Promise<Response> {
  const jwt = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
  const userId = jwt ? await d.member(jwt) : null;
  if (!userId) return json({ error: "unauthorized" }, 401);
  const token = typeof body?.purchase_token === "string" ? body.purchase_token.trim() : "";
  if (!token || token.length > 2000) return json({ error: "invalid_request" }, 400);
  const seen = d.now();
  const sub = await d.subscription(token);
  if (!sub) return json({ error: "invalid_purchase" }, 400);
  const r = read(sub, d.now());
  if (!r) return json({ error: "wrong_product" }, 400);
  if (r.owner !== userId.toLowerCase()) return json({ error: "account_mismatch" }, 403);
  if (r.status === "pending") return json({ plan: "free", pending: true, expires_at: null, source: "google" }, 202);
  const done = await settle(d, r, token, userId, "verify:" + d.uuid(), "google_verify", seen);
  if (done.blockedBy) return json({ error: "already_subscribed", existing_provider: done.blockedBy, plan: "collector", expires_at: done.end ?? null }, 409);
  // Free days not added yet do not fail the purchase: Google's own message about it tries again.
  return json({ plan: r.live ? "collector" : "free", expires_at: r.end, source: "google", ...(done.gift ? { gift: done.gift } : {}) });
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
  const seen = d.now();
  const sub = await d.subscription(token);
  const r = sub && read(sub, d.now());
  if (!r) return json({ ok: true, outcome: sub ? "other_product" : "gone" });
  if (r.status === "pending") return json({ ok: true, outcome: "pending" });
  if (!r.owner || !await d.memberExists(r.owner)) return json({ ok: true, outcome: "unknown_member" });
  const type = voided ? "google_voided" : "google_" + (note.subscriptionNotification.notificationType ?? "unknown");
  const done = await settle(d, r, token, r.owner, String(body.message.messageId ?? "push:" + d.uuid()), type, seen);
  if (done.gift === "failed") return json({ error: "free_days_not_added_yet" }, 500);   // the plan is stored; Google sends this again
  return json({ ok: true, outcome: done.blockedBy ? "kept_other_provider" : "applied", ...(done.gift ? { gift: done.gift } : {}) });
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

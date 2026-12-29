// Shared helpers for the three Paddle billing functions (DRAFT, 11 Dec 2026, LOCAL ONLY).
// No secrets here: every secret is read from the environment BY NAME only. No SDK, no network at
// import time: the API client uses the global fetch at call time, so tests can replace it.
//
// Sources relied on (Paddle public docs, read 11 Dec 2026 without logging in):
//  - Webhook signature: header Paddle-Signature = "ts=<unix>;h1=<hex>" (more than one h1 can appear
//    during secret rotation); signed payload = ts + ":" + raw body; HMAC-SHA256 keyed with the
//    notification destination's secret (prefix pdl_ntfset_); SDK default tolerance is 5 s.
//    developer.paddle.com/webhooks/signature-verification
//  - API keys: Bearer; "pdl_sdbx_apikey_..." is sandbox, "pdl_live_apikey_..." is live; keys made
//    before 6 May 2025 are 50 plain characters and cannot be told apart (refused here).
//    developer.paddle.com/api-reference/about/authentication
//  - Hosts: sandbox-api.paddle.com and api.paddle.com.
//  - POST /transactions, POST /customers, POST /customers/{id}/portal-sessions, GET /adjustments.

export const PADDLE_SANDBOX_BASE = 'https://sandbox-api.paddle.com';
export const PADDLE_LIVE_BASE = 'https://api.paddle.com';

export type PlanCode = 'monthly' | 'yearly';
export const PLAN_CODES: readonly PlanCode[] = ['monthly', 'yearly'];
export type PaddleEnv = 'sandbox' | 'live';

export function env(name: string): string | undefined {
  const v = Deno.env.get(name);
  return v && v.length > 0 ? v : undefined;
}

// ---------------------------------------------------------------------------
// Live-payment refusal. Mirrors the Stripe draft (a test key is fine; a live key is refused unless
// BILLING_ALLOW_LIVE === 'true') and adds a second switch, because a Paddle event carries no
// livemode flag: the environment is known only from the API key. So for LIVE, BOTH
// BILLING_ALLOW_LIVE=true AND PADDLE_ENVIRONMENT=live must be set, and PADDLE_ENVIRONMENT, if set at
// all, must agree with the key. Anything unrecognised is refused (fail closed).
// ---------------------------------------------------------------------------
export function keyEnvironment(key: string | undefined): PaddleEnv | null {
  if (!key) return null;
  if (key.startsWith('pdl_sdbx_apikey_')) return 'sandbox';
  if (key.startsWith('pdl_live_apikey_')) return 'live';
  return null;   // legacy 50-character keys and anything else: cannot prove sandbox, so not allowed
}

export function paddleKeyAllowed(
  key: string | undefined, allowLive: string | undefined, declaredEnv?: string | undefined,
): string | null {
  if (!key) return 'billing_not_configured';
  const e = keyEnvironment(key);
  if (!e) return 'paddle_key_unrecognised';
  if (declaredEnv !== undefined && declaredEnv !== 'sandbox' && declaredEnv !== 'live') return 'paddle_environment_invalid';
  if (declaredEnv !== undefined && declaredEnv !== e) return 'paddle_environment_mismatch';
  if (e === 'sandbox') return null;
  return allowLive === 'true' && declaredEnv === 'live' ? null : 'live_payments_not_enabled';
}

export function apiBase(key: string): string {
  return keyEnvironment(key) === 'live' ? PADDLE_LIVE_BASE : PADDLE_SANDBOX_BASE;
}

// ---------------------------------------------------------------------------
// Webhook signature
// ---------------------------------------------------------------------------
// Default tolerance 300 s, NOT the SDKs' 5 s: Paddle retries failed deliveries (sandbox 3 attempts in
// about 2 minutes, live up to 60 over about 2 days) and a third-party write-up reports the retry keeps
// the original ts, so a 5 s window would reject the very retries that our 5xx-then-retry design needs.
// Replay protection is the event_id idempotency in the database. Override with
// PADDLE_WEBHOOK_TOLERANCE_SECONDS (1 to 3600). OPEN QUESTION in the report.
export const DEFAULT_TOLERANCE_SECONDS = 300;

export function toleranceFromEnv(v: string | undefined): number {
  const n = v === undefined ? NaN : Number(v);
  return Number.isInteger(n) && n >= 1 && n <= 3600 ? n : DEFAULT_TOLERANCE_SECONDS;
}

export type SigResult =
  | { ok: true; ts: number }
  | { ok: false; reason: 'no_secret' | 'missing_header' | 'malformed' | 'stale' | 'mismatch' };

const enc = new TextEncoder();

export function hexToBytes(h: string): Uint8Array | null {
  if (!/^[0-9a-fA-F]{64}$/.test(h)) return null;   // SHA-256 is 32 bytes = 64 hex characters
  const out = new Uint8Array(32);
  for (let i = 0; i < 32; i++) out[i] = parseInt(h.slice(i * 2, i * 2 + 2), 16);
  return out;
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}

export async function hmacSha256(secret: string, message: string): Promise<Uint8Array> {
  const k = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(message)));
}

// rawBody must be the body EXACTLY as received (req.text(), never re-serialised JSON).
export async function verifyPaddleSignature(
  rawBody: string, header: string | null, secret: string | undefined,
  nowMs: number = Date.now(), toleranceSeconds: number = DEFAULT_TOLERANCE_SECONDS,
): Promise<SigResult> {
  if (!secret) return { ok: false, reason: 'no_secret' };
  if (!header) return { ok: false, reason: 'missing_header' };
  let ts: string | null = null;
  const h1s: string[] = [];
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i < 1) continue;
    const k = part.slice(0, i).trim(), v = part.slice(i + 1).trim();
    if (k === 'ts') ts = ts === null ? v : '__dup__';
    else if (k === 'h1') h1s.push(v);
  }
  if (!ts || ts === '__dup__' || !/^\d{1,12}$/.test(ts) || h1s.length === 0) return { ok: false, reason: 'malformed' };
  const expected = await hmacSha256(secret, `${ts}:${rawBody}`);
  let match = false;
  for (const h of h1s) {                                   // check all of them, no early exit
    const b = hexToBytes(h);
    if (b && timingSafeEqual(b, expected)) match = true;
  }
  if (!match) return { ok: false, reason: 'mismatch' };
  const tsN = Number(ts);
  if (Math.abs(nowMs / 1000 - tsN) > toleranceSeconds) return { ok: false, reason: 'stale' };
  return { ok: true, ts: tsN };
}

// ---------------------------------------------------------------------------
// Paddle subscription -> entitlement
// ---------------------------------------------------------------------------
// Paddle subscription status -> entitlement status (the schema's check list).
export function mapStatus(s: string): string {
  switch (s) {
    case 'active': return 'active';
    case 'trialing': return 'trialing';
    case 'past_due': return 'past_due';
    case 'canceled': return 'canceled';
    case 'paused': return 'expired';     // no access while paused (same choice as the Stripe draft)
    default: return 'incomplete';        // unknown: grants nothing
  }
}

type PaddleItem = { price?: { id?: string } | null; price_id?: string };
export type PaddleSubscription = {
  id: string; status: string; customer_id: string;
  current_billing_period?: { starts_at?: string; ends_at?: string } | null;
  scheduled_change?: { action?: string; effective_at?: string } | null;
  next_billed_at?: string | null;
  items?: PaddleItem[];
  custom_data?: Record<string, unknown> | null;
};

export function priceIdOf(items: PaddleItem[] | undefined): string | null {
  const it = items?.[0];
  return it?.price?.id ?? it?.price_id ?? null;
}

export function entitlementPayload(sub: PaddleSubscription, planCode: string | null, observedAt: Date) {
  // Paid up to the latest date Paddle gives: when free days were added, the next payment (or the date
  // a cancelled plan stops) can be later than the end of the billing period.
  let end = sub.current_billing_period?.ends_at ?? null;
  if (end && (sub.status === 'active' || sub.status === 'trialing')) {
    for (const d of [sub.next_billed_at, sub.scheduled_change?.effective_at]) if (d && Date.parse(d) > Date.parse(end)) end = d;
  }
  return {
    status: mapStatus(sub.status),
    current_period_end: end ? new Date(end).toISOString() : null,
    cancel_at_period_end: sub.scheduled_change?.action === 'cancel',
    plan_code: planCode,
    customer_id: sub.customer_id ?? null,
    subscription_id: sub.id,
    observed_at: observedAt.toISOString(),
  };
}

// ---------------------------------------------------------------------------
// Request parsing (same rules as the Stripe draft)
// ---------------------------------------------------------------------------
export function parsePlan(body: unknown): PlanCode | null {
  if (!body || typeof body !== 'object') return null;
  const p = (body as Record<string, unknown>).plan;
  return typeof p === 'string' && (PLAN_CODES as readonly string[]).includes(p) ? (p as PlanCode) : null;
}

export function parseReferralCode(body: unknown): string | null {
  if (!body || typeof body !== 'object') return null;
  const c = (body as Record<string, unknown>).referral_code;
  if (typeof c !== 'string') return null;
  const n = c.replace(/\s/g, '').toUpperCase();
  return /^[A-Z0-9][A-Z0-9-]{3,23}$/.test(n) ? n : null;
}

export function corsHeaders(origin: string | null, allowed: string): Record<string, string> {
  const ok = origin !== null && allowed.split(',').map((s) => s.trim()).includes(origin);
  return {
    'Access-Control-Allow-Origin': ok ? origin! : allowed.split(',')[0].trim(),
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
  };
}

// ---------------------------------------------------------------------------
// Referral discount rules (settled 10 Dec) as data, so the Paddle discounts can be created in the
// sandbox from ONE place and the rule can be tested. NOT called by any function: nothing creates
// discounts automatically. Amounts in pence.
//   monthly: 10% off the first 6 monthly charges  -> percentage 10, recur, 6 intervals
//   yearly : £13.00 for the first year (1499 - 199) -> flat 199 GBP, one time (no recur)
// ---------------------------------------------------------------------------
export type ReferralRule = { monthlyPercentOff: number; monthlyMonths: number; yearlyOffMinor: number };
export const SETTLED_REFERRAL_RULE: ReferralRule = { monthlyPercentOff: 10, monthlyMonths: 6, yearlyOffMinor: 199 };

export function paddleDiscountSpec(plan: PlanCode, r: ReferralRule = SETTLED_REFERRAL_RULE) {
  return plan === 'monthly'
    ? { description: 'myMINI164 referral, monthly: 10% off first 6 months', type: 'percentage', amount: String(r.monthlyPercentOff),
        enabled_for_checkout: false, recur: true, maximum_recurring_intervals: r.monthlyMonths }
    : { description: 'myMINI164 referral, yearly: 199p off first year', type: 'flat', amount: String(r.yearlyOffMinor),
        currency_code: 'GBP', enabled_for_checkout: false, recur: false };
}

// What a referred customer pays in their first year, in pence, rounding each charge to the penny
// (how an itemised invoice rounds). Paddle's own rounding must be checked in the sandbox (open point).
export function firstYearPence(plan: PlanCode, listMonthly = 199, listYearly = 1499, r: ReferralRule = SETTLED_REFERRAL_RULE): number {
  if (plan === 'yearly') return listYearly - r.yearlyOffMinor;
  const discounted = listMonthly - Math.round(listMonthly * r.monthlyPercentOff / 100);
  return discounted * r.monthlyMonths + listMonthly * (12 - r.monthlyMonths);
}

// ---------------------------------------------------------------------------
// Minimal Paddle API client. Global fetch at call time; the base host comes from the key, so a
// sandbox key can only ever talk to the sandbox host.
// ---------------------------------------------------------------------------
// A referral function that does not exist means the referral migration is not installed: treat
// referrals as switched off. PGRST202 is PostgREST's "function not found"; 42883 is Postgres's
// "undefined function". Any other error is a real failure. Used by checkout and the webhook.
// deno-lint-ignore no-explicit-any
export function referralsNotInstalled(e: any): boolean {
  return e?.code === 'PGRST202' || e?.code === '42883';
}

export class PaddleApiError extends Error {
  constructor(public status: number, public code: string | null, public detail: string | null) {
    super(`paddle ${status} ${code ?? ''}`);
  }
}

export type PaddleApi = ReturnType<typeof paddleApi>;

export function paddleApi(key: string) {
  const base = apiBase(key);
  async function call(method: string, path: string, body?: unknown, timeoutMs?: number): Promise<{ data: any; meta?: any }> {
    const res = await fetch(base + path, {
      method,
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      ...(timeoutMs ? { signal: AbortSignal.timeout(timeoutMs) } : {}),
    });
    let j: any = null;
    try { j = await res.json(); } catch { /* no body */ }
    if (!res.ok) throw new PaddleApiError(res.status, j?.error?.code ?? null, j?.error?.detail ?? null);
    return j ?? { data: null };
  }
  return {
    base,
    createCustomer: (email: string, userId: string) =>
      call('POST', '/customers', { email, custom_data: { user_id: userId } }),
    getCustomer: (customerId: string) => call('GET', `/customers/${encodeURIComponent(customerId)}`),
    createTransaction: (b: unknown) => call('POST', '/transactions', b),
    // Moves the next payment, with no charge and no credit.
    moveNextPayment: (subscriptionId: string, at: string) =>
      call('PATCH', `/subscriptions/${encodeURIComponent(subscriptionId)}`, { next_billed_at: at, proration_billing_mode: 'do_not_bill' }, 3500),   // Paddle waits 5 s for our answer
    createPortalSession: (customerId: string, subscriptionIds: string[]) =>
      call('POST', `/customers/${encodeURIComponent(customerId)}/portal-sessions`,
        subscriptionIds.length ? { subscription_ids: subscriptionIds } : {}),
    // Sum of approved refunds and chargebacks for one transaction, in minor units (absolute value).
    async refundedTotal(transactionId: string): Promise<number> {
      let total = 0, after: string | null = null;
      for (let page = 0; page < 10; page++) {
        const q = new URLSearchParams({ transaction_id: transactionId, action: 'refund,chargeback', status: 'approved', per_page: '50' });
        if (after) q.set('after', after);
        const r = await call('GET', '/adjustments?' + q.toString());
        const rows: any[] = r.data ?? [];
        for (const a of rows) total += Math.abs(Number(a?.totals?.total ?? 0));
        if (!r.meta?.pagination?.has_more || rows.length === 0) return total;
        after = rows[rows.length - 1].id;
      }
      return total;
    },
  };
}

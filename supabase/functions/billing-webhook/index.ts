// billing-webhook (PADDLE draft). verify_jwt = false: Paddle sends no Supabase token. The
// Paddle-Signature header is the authentication; NOTHING in the body is read before it passes.
// Secrets by name only: PADDLE_WEBHOOK_SECRET (the notification destination's pdl_ntfset_ key),
// PADDLE_API_KEY. Optional: BILLING_ALLOW_LIVE, PADDLE_ENVIRONMENT, PADDLE_WEBHOOK_TOLERANCE_SECONDS,
// PADDLE_PRICE_ID_MONTHLY, PADDLE_PRICE_ID_YEARLY. Platform: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
// Writes entitlements only through public.billing_apply_event (service role), which is atomic and
// idempotent on (provider, event_id). Paddle sends the full entity in each subscription event, so the
// verified payload is used directly and its occurred_at orders events (the database ignores an event
// older than the entitlement it would overwrite). Paddle waits 5 s for a 200 and retries, so this
// handler does no slow work on the subscription path.
// Referral bookkeeping (after the entitlement): transaction.completed with a paid amount is passed to
// public.referral_record_payment; an approved refund or chargeback adjustment to
// public.referral_record_refund. Both are idempotent in the database and return 'disabled' while
// referral_config.enabled is false. If the referral functions are not installed at all (PGRST202 or
// 42883, the same test checkout uses), referrals are treated as off: the event is answered 200 with
// referral 'not_installed', so a paid transaction or refund is never a 500 that Paddle keeps retrying.
import { createClient } from 'jsr:@supabase/supabase-js@2';
import {
  entitlementPayload, env, keyEnvironment, paddleApi, paddleKeyAllowed, priceIdOf,
  referralsNotInstalled, toleranceFromEnv, verifyPaddleSignature, type PaddleSubscription,
} from './paddle.ts';
import { keepGiftDays } from './gift.ts';

const SUBSCRIPTION_EVENTS = new Set([
  'subscription.created', 'subscription.activated', 'subscription.updated', 'subscription.canceled',
  'subscription.paused', 'subscription.resumed', 'subscription.past_due', 'subscription.trialing',
]);

// deno-lint-ignore no-explicit-any
type Json = any;
// deno-lint-ignore no-explicit-any
type Admin = any;

export async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') return new Response('method not allowed', { status: 405 });

  // 1. authenticate: raw body, exactly as signed
  const raw = await req.text();
  const sig = await verifyPaddleSignature(
    raw, req.headers.get('paddle-signature'), env('PADDLE_WEBHOOK_SECRET'),
    Date.now(), toleranceFromEnv(env('PADDLE_WEBHOOK_TOLERANCE_SECONDS')),
  );
  if (!sig.ok) return new Response('invalid signature', { status: 400 });

  // 2. no live money until Rodrigo enables it. A Paddle event has no livemode flag, so the
  //    environment is the API key's.
  const key = env('PADDLE_API_KEY');
  if (paddleKeyAllowed(key, env('BILLING_ALLOW_LIVE'), env('PADDLE_ENVIRONMENT'))) {
    return new Response('billing not configured', { status: 503 });
  }
  const livemode = keyEnvironment(key) === 'live';

  let ev: Json;
  try { ev = JSON.parse(raw); } catch { return new Response('bad json', { status: 400 }); }
  const eventId = typeof ev?.event_id === 'string' ? ev.event_id : null;
  const eventType = typeof ev?.event_type === 'string' ? ev.event_type : null;
  if (!eventId || !eventType) return new Response('bad event', { status: 400 });
  const data: Json = ev.data ?? {};
  const occurred = ev.occurred_at && !Number.isNaN(Date.parse(ev.occurred_at)) ? new Date(ev.occurred_at) : new Date();

  const admin: Admin = createClient(env('SUPABASE_URL')!, env('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const apply = async (userId: string | null, ent: unknown) => {
    const { data: out, error } = await admin.rpc('billing_apply_event', {
      p_provider: 'paddle', p_event_id: eventId, p_event_type: eventType,
      p_livemode: livemode, p_user_id: userId, p_ent: ent,
    });
    if (error) throw error;
    return out as string;
  };

  try {
    // Who: only the server-side customer mapping, which create-checkout-session writes before any
    // payment can start. custom_data never chooses the member; it can only refuse, when it disagrees.
    // A failed lookup throws (500), so Paddle sends the event again instead of it being set aside.
    const resolveUser = async (customerId: string | null, custom: Json): Promise<{ userId: string | null; warning?: string }> => {
      const { data: bc, error } = customerId
        ? await admin.from('billing_customers').select('user_id').eq('provider', 'paddle').eq('provider_customer_id', customerId).maybeSingle()
        : { data: null, error: null };
      if (error) throw error;
      const metaUser = typeof custom?.user_id === 'string' ? custom.user_id as string : null;
      const warning = !bc ? 'no user for customer' : metaUser && bc.user_id !== metaUser ? 'user mismatch, not applied' : undefined;
      if (!warning) return { userId: bc.user_id };
      console.warn('billing-webhook:', warning, eventType, eventId);   // the event's own id, never the member or customer
      return { userId: null, warning };
    };
    const planOf = async (items: Json): Promise<string | null> => {
      const pid = priceIdOf(items);
      if (!pid) return null;
      const { data: pl, error } = await admin.from('paywall_plans').select('code').eq('paddle_price_id', pid).maybeSingle();
      if (error) throw error;
      return pl?.code ?? (pid === env('PADDLE_PRICE_ID_MONTHLY') ? 'monthly' : pid === env('PADDLE_PRICE_ID_YEARLY') ? 'yearly' : null);
    };

    // ---- subscription lifecycle: entitlement
    if (SUBSCRIPTION_EVENTS.has(eventType)) {
      const sub = data as PaddleSubscription;
      if (!sub?.id || !sub.customer_id) return Response.json({ outcome: await apply(null, null), warning: 'no subscription in event' });
      const { userId, warning } = await resolveUser(sub.customer_id, sub.custom_data);
      if (!userId) return Response.json({ outcome: await apply(null, null), warning });
      if (sub.status === 'canceled') {   // before apply, so a resend after a failure still does it
        const { error } = await admin.rpc('gift_plan_stopped', { p_user_id: userId, p_provider: 'paddle', p_subscription_id: sub.id, p_at: occurred });
        if (error && !referralsNotInstalled(error)) throw error;
      }
      const outcome = await apply(userId, entitlementPayload(sub, await planOf(sub.items), occurred));
      // not for a message the database set aside (an old one, or another provider's plan stands)
      const gift = outcome !== 'applied' && outcome !== 'duplicate' ? null : await keepGiftDays(sub, eventType, {
        due: async (id) => { const { data: at, error } = await admin.rpc('gift_days_due', { p_provider: 'paddle', p_subscription_id: id }); if (error && referralsNotInstalled(error)) return null; if (error) throw error; return at; },
        move: async (id, at) => { await paddleApi(key!).moveNextPayment(id, at); },
        refused: async (id, why) => { const { error } = await admin.rpc('gift_days_failed', { p_provider: 'paddle', p_subscription_id: id, p_why: why }); if (error) throw error; },
        done: async (id) => { const { error } = await admin.rpc('gift_days_done', { p_provider: 'paddle', p_subscription_id: id }); if (error) throw error; },
      });
      if (gift === 'failed') return new Response('free days not added yet', { status: 500 });   // the plan is stored; Paddle sends this again
      return Response.json({ outcome, ...(gift ? { gift } : {}) });
    }

    // ---- a completed payment: referral bookkeeping (the entitlement comes from subscription events)
    if (eventType === 'transaction.completed') {
      const { userId, warning } = await resolveUser(data.customer_id ?? null, data.custom_data);
      const outcome = await apply(userId, null);
      const referral = userId ? await referralForTransaction(admin, data, eventId, userId, livemode, planOf) : null;
      return Response.json({ outcome, ...(referral ? { referral } : {}), ...(warning ? { warning } : {}) });
    }

    // ---- an approved refund or chargeback: referral clawback
    if (eventType === 'adjustment.created' || eventType === 'adjustment.updated') {
      const outcome = await apply(null, null);
      const isMoneyBack = data.action === 'refund' || data.action === 'chargeback';
      if (!isMoneyBack || data.status !== 'approved' || !data.transaction_id) return Response.json({ outcome, referral: 'not_a_refund_to_record' });
      const total = await paddleApi(key!).refundedTotal(data.transaction_id as string);
      const { data: r, error } = await admin.rpc('referral_record_refund', {
        p_invoice_id: data.transaction_id, p_refund_id: `${data.transaction_id}:${total}`, p_refunded_total_minor: total,
      });
      if (error && referralsNotInstalled(error)) return Response.json({ outcome, referral: 'not_installed' });
      if (error) throw error;
      return Response.json({ outcome, referral: r });
    }

    // everything else is recorded (idempotency ledger) and ignored
    return Response.json({ outcome: await apply(null, null) });
  } catch (_e) {
    // Nothing was recorded (the RPC is one transaction), so Paddle's retry is processed rather
    // than skipped as a duplicate.
    return new Response('processing failed', { status: 500 });
  }
}

async function referralForTransaction(
  admin: Admin, txn: Json, eventId: string, userId: string, livemode: boolean,
  planOf: (items: Json) => Promise<string | null>,
): Promise<string | null> {
  const totals = txn?.details?.totals ?? {};
  // what the customer actually paid (after discount, with any tax), in minor units
  const amountPaid = Number(totals.grand_total ?? totals.total ?? 0);
  if (!(amountPaid > 0)) return 'zero_amount';                // a £0 transaction is not a cleared payment
  const paidAt = txn.billed_at ?? txn.updated_at ?? new Date().toISOString();
  const { data, error } = await admin.rpc('referral_record_payment', {
    p_user_id: userId, p_invoice_id: txn.id as string, p_amount_paid_minor: amountPaid,
    p_currency: String(txn.currency_code ?? 'GBP').toLowerCase(),
    p_paid_at: new Date(paidAt).toISOString(), p_plan: await planOf(txn.items),
    p_event_id: eventId, p_livemode: livemode,
  });
  if (error && referralsNotInstalled(error)) return 'not_installed';   // referrals off, as in checkout
  if (error) throw error;
  return data as string;
}

if (import.meta.main) Deno.serve(handler);

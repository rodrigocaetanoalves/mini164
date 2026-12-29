// create-checkout-session (PADDLE draft). verify_jwt = true (platform check) AND the user is
// re-verified here against Supabase Auth. The user is taken ONLY from the verified token; user ids,
// prices, discounts or amounts in the body are ignored. The only things the client may send are
// `plan` (monthly or yearly) and an optional `referral_code`.
// Secrets by name only: PADDLE_API_KEY. Optional: BILLING_ALLOW_LIVE, PADDLE_ENVIRONMENT,
// PADDLE_PRICE_ID_MONTHLY, PADDLE_PRICE_ID_YEARLY, PADDLE_CHECKOUT_PAGE_URL, APP_ORIGIN.
// Provided by the platform: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
//
// How Paddle differs from the Stripe draft: Paddle has no hosted checkout page that an API call
// returns. This function creates a Paddle TRANSACTION for the customer and returns its payment link,
// which is a page on OUR approved domain (pay/index.html, with Paddle.js) plus ?_ptxn=<transaction>.
// That page opens the Paddle checkout and sends the browser back to /?billing=success or
// /?billing=cancelled, which the app already handles. Response shape is unchanged: { url }.
import { createClient } from 'jsr:@supabase/supabase-js@2';
import {
  corsHeaders, env, type PaddleApi, PaddleApiError, paddleApi, paddleKeyAllowed, parsePlan, parseReferralCode,
  referralsNotInstalled,
} from './paddle.ts';

const APP_ORIGIN = env('APP_ORIGIN') ?? 'https://mymini164.com';
const ORIGINS = () => APP_ORIGIN.split(',').map((s) => s.trim());

export async function handler(req: Request): Promise<Response> {
  const cors = corsHeaders(req.headers.get('origin'), APP_ORIGIN);
  const reply = (status: number, body: unknown) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return reply(405, { error: 'method_not_allowed' });

  // 1. who is asking: from the verified JWT only
  const jwt = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!jwt) return reply(401, { error: 'not_signed_in' });
  const admin = createClient(env('SUPABASE_URL')!, env('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: who, error: authErr } = await admin.auth.getUser(jwt);
  const user = who?.user;
  if (authErr || !user) return reply(401, { error: 'not_signed_in' });
  if (user.is_anonymous) return reply(403, { error: 'account_required' });

  // 2. which plan: one of two codes, nothing else from the body is read (except referral_code)
  let body: unknown = null;
  try { body = await req.json(); } catch { /* empty or not JSON */ }
  const plan = parsePlan(body);
  if (!plan) return reply(400, { error: 'unknown_plan' });

  // 3. no live money until Rodrigo enables it (sandbox key = fine; live key needs two switches)
  const key = env('PADDLE_API_KEY');
  const refused = paddleKeyAllowed(key, env('BILLING_ALLOW_LIVE'), env('PADDLE_ENVIRONMENT'));
  if (refused) return reply(503, { error: refused });

  // 4. the price comes from the server: plans table first, env as fallback
  const { data: planRow, error: planErr } = await admin
    .from('paywall_plans').select('code, paddle_price_id, active').eq('code', plan).maybeSingle();
  // an error here most likely means the Paddle schema change has not been applied yet
  if (planErr) return reply(503, { error: 'billing_not_configured' });
  if (!planRow || !planRow.active) return reply(400, { error: 'unknown_plan' });
  const priceId = planRow.paddle_price_id ?? env(plan === 'monthly' ? 'PADDLE_PRICE_ID_MONTHLY' : 'PADDLE_PRICE_ID_YEARLY');
  if (!priceId) return reply(503, { error: 'billing_not_configured' });

  // 5. do not sell a second subscription to somebody already paying (any provider). A gifted month
  //    (admin) is not paying: they may subscribe early, and the webhook adds the free days they have left.
  const { data: ent, error: entErr } = await admin
    .from('entitlements').select('provider, status, current_period_end')
    .eq('user_id', user.id).eq('kind', 'subscription').maybeSingle();
  if (entErr) return reply(503, { error: 'lookup_failed' });   // never sell blind
  if (ent && ent.provider !== 'admin' && ['active', 'trialing', 'past_due'].includes(ent.status) &&
      ent.current_period_end && new Date(ent.current_period_end) > new Date()) {
    return reply(409, { error: 'already_subscribed' });
  }

  if (!user.email) return reply(422, { error: 'email_required' });   // Paddle needs an email
  const paddle = paddleApi(key!);

  // 6. one Paddle customer per account, remembered server side
  let customerId: string | undefined;
  const { data: bc, error: bcErr } = await admin
    .from('billing_customers').select('provider_customer_id')
    .eq('user_id', user.id).eq('provider', 'paddle').maybeSingle();
  if (bcErr) return reply(503, { error: 'lookup_failed' });
  customerId = bc?.provider_customer_id;
  if (!customerId) {
    let created: string | null = null;
    try {
      created = (await paddle.createCustomer(user.email, user.id)).data?.id ?? null;
    } catch (e) {
      // Paddle keeps one customer per email. If one already exists, its id is in the error detail.
      if (e instanceof PaddleApiError && e.status === 409 && e.code === 'customer_already_exists') {
        created = /ctm_[a-z0-9]{26}/.exec(e.detail ?? '')?.[0] ?? null;
        // It was not made just now for this member, so prove it is theirs before linking it.
        if (created) {
          const no = await mayLink(admin, paddle, created, user);
          if (no) return reply(no.status, { error: no.error });
        }
      }
      if (!created) return reply(502, { error: 'customer_create_failed' });
    }
    if (!created) return reply(502, { error: 'customer_create_failed' });
    const { error: insErr } = await admin.from('billing_customers')
      .insert({ user_id: user.id, provider: 'paddle', provider_customer_id: created });
    if (insErr) {
      // lost a race with a parallel call: use the row that won
      const { data: again, error: againErr } = await admin.from('billing_customers').select('provider_customer_id')
        .eq('user_id', user.id).eq('provider', 'paddle').maybeSingle();
      if (againErr) return reply(503, { error: 'lookup_failed' });
      // no row of our own, and the customer is taken: another member linked it a moment ago
      if (!again && insErr.code === '23505') return reply(403, { error: 'customer_not_linked' });
      if (!again) return reply(500, { error: 'customer_record_failed' });
      customerId = again.provider_customer_id;
    } else {
      customerId = created;
    }
  }

  // 6b. referral: an optional code. Same rules as the Stripe draft. referral_claim_code_for ties the
  //     account to a code (it refuses own codes, old accounts, accounts that already paid, and does
  //     nothing while referral_config.enabled is false). referral_checkout_offer_for returns the
  //     Paddle discount id for this plan, if any.
  const typedCode = parseReferralCode(body);
  let discountId: string | null = null;
  let referralCode: string | null = null;
  try {
    if (typedCode) {
      const { error: ce } = await admin.rpc('referral_claim_code_for', { p_user_id: user.id, p_code: typedCode, p_source: 'checkout' });
      if (ce && !referralsNotInstalled(ce)) throw ce;
    }
    const { data: offer, error: oe } = await admin.rpc('referral_checkout_offer_for', { p_user_id: user.id, p_plan: plan, p_provider: 'paddle' });
    if (oe && !referralsNotInstalled(oe)) throw oe;
    if (!oe && offer?.attributed && offer?.discount) { discountId = offer.discount as string; referralCode = offer.code as string; }
    // The member was promised a discount. If it is not set up, charging full price without saying so
    // is worse than not selling yet.
    if (!oe && offer?.attributed && !offer?.discount) return reply(503, { error: 'referral_discount_not_configured' });
  } catch (_e) {
    // The referral check itself failed: do not sell at a price that may not match what the member
    // was shown. Nothing was charged; they can try again.
    return reply(503, { error: 'referral_check_failed' });
  }

  // 7. the transaction. Its checkout.url is a page on our approved domain that opens Paddle.js.
  const pageUrl = env('PADDLE_CHECKOUT_PAGE_URL') ?? `${ORIGINS()[0]}/pay`;
  let txn: { id?: string; checkout?: { url?: string } } | null = null;
  try {
    const r = await paddle.createTransaction({
      items: [{ price_id: priceId, quantity: 1 }],
      customer_id: customerId,
      collection_mode: 'automatic',
      ...(discountId ? { discount_id: discountId } : {}),
      custom_data: { user_id: user.id, plan, ...(referralCode ? { referral_code: referralCode } : {}) },
      checkout: { url: pageUrl },
    });
    txn = r.data;
  } catch (_e) {
    return reply(502, { error: 'checkout_create_failed' });
  }
  const url = txn?.checkout?.url;
  // Only hand the browser an address on our own origin that carries the transaction.
  let ok = false;
  try { const u = new URL(url ?? ''); ok = ORIGINS().includes(u.origin) && u.searchParams.get('_ptxn') === txn?.id; } catch { /* not a URL */ }
  if (!ok) return reply(502, { error: 'checkout_url_unexpected' });
  return reply(200, { url });
}

// May this member be linked to a Paddle customer that existed already? null = yes. Whoever is linked
// receives that customer's subscription, so every doubt is a refusal. 403 and not 409: the website
// reads any 409 as "You already have a subscription".
async function mayLink(
  // deno-lint-ignore no-explicit-any
  admin: any, paddle: PaddleApi, customerId: string, user: { id: string; email?: string; email_confirmed_at?: string | null },
): Promise<{ status: number; error: string } | null> {
  const lookupFailed = { status: 503, error: 'lookup_failed' }, refused = { status: 403, error: 'customer_not_linked' };
  const { data: owner, error } = await admin.from('billing_customers').select('user_id')
    .eq('provider', 'paddle').eq('provider_customer_id', customerId).maybeSingle();
  if (error) return lookupFailed;
  if (owner) return owner.user_id === user.id ? null : refused;
  if (!user.email_confirmed_at) return { status: 403, error: 'email_not_confirmed' };
  // deno-lint-ignore no-explicit-any
  let c: any;
  try { c = (await paddle.getCustomer(customerId)).data; } catch { return lookupFailed; }
  if (!c || c.id !== customerId || typeof c.email !== 'string') return lookupFailed;
  const plain = (s: string | undefined) => (s ?? '').trim().toLowerCase();   // Paddle ignores letter case too
  if (!plain(c.email) || plain(c.email) !== plain(user.email)) return refused;
  const named = c.custom_data?.user_id;
  if (named === undefined || named === null || named === user.id) return null;
  // It names another account. If that account was deleted (which also removes its billing_customers
  // row), this is the same person coming back: the confirmed address matches. "Deleted" must be the
  // sign-in service's own answer, user_not_found; anything else that is not a user is a failed lookup.
  if (typeof named !== 'string' || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(named)) return refused;
  try {
    const { data: other, error: otherErr } = await admin.auth.admin.getUserById(named);
    if (!otherErr && other?.user) return refused;
    return otherErr?.status === 404 && otherErr.code === 'user_not_found' ? null : lookupFailed;
  } catch { return lookupFailed; }
}

if (import.meta.main) Deno.serve(handler);

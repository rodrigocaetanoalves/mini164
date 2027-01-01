// MYMINI164 - daily shop price capture and fx rates. (15 Dec 2026, LD-108: also hands over each shop's special listings, s.sp: chase, signed, set, opened, damaged, kept apart from the value.) (15 Dec 2026: also hands over each row's shop title and SKU from p/shop_titles.json.)
// Reads the site's own p/prices.json (written daily by the "Refresh shop prices" GitHub Action) and the
// ECB reference rates from frankfurter.dev, and hands both to database functions that store them.
// Idempotent: one retail row per car per shop per day. Only the scheduled job may call it: it presents a
// secret held in the database (private.job_secret, name "prices"). JWT verification is off because the caller
// is a database job with no session.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const UA = 'MYMINI164PriceCapture/1.0 (+https://mymini164.com)';
const SYMBOLS = 'EUR,USD,HKD,JPY,CNY,AUD,CAD';
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });

async function getJson(url: string) {
  const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'application/json' } });
  if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + url.split('?')[0]);
  return await r.json();
}

Deno.serve(async (req) => {
  const secret = req.headers.get('x-job-secret') ?? '';
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const { data: ok } = await sb.rpc('verify_job_secret', { job: 'prices', token: secret });
  if (ok !== true) return json({ error: 'not allowed' }, 401);

  let body: { backfill_days?: number } = {};
  try { body = await req.json(); } catch { /* empty body is fine */ }
  const out: Record<string, unknown> = {};

  // 1. fx rates (units of currency per pound, the same sense as prices.json)
  try {
    let rows: { quote: string; rate: number; as_of: string }[] = [];
    const days = Math.min(Math.max(Number(body.backfill_days) || 0, 0), 400);
    if (days > 0) {
      const end = new Date(); const start = new Date(end.getTime() - days * 86400000);
      const d = (x: Date) => x.toISOString().slice(0, 10);
      const j = await getJson('https://api.frankfurter.dev/v1/' + d(start) + '..' + d(end) + '?base=GBP&symbols=' + SYMBOLS);
      for (const [as_of, rs] of Object.entries(j.rates as Record<string, Record<string, number>>))
        for (const [quote, rate] of Object.entries(rs)) rows.push({ quote, rate, as_of });
    } else {
      const j = await getJson('https://api.frankfurter.dev/v1/latest?base=GBP&symbols=' + SYMBOLS);
      rows = Object.entries(j.rates as Record<string, number>).map(([quote, rate]) => ({ quote, rate, as_of: j.date }));
    }
    const { data, error } = await sb.rpc('store_fx_rates', { payload: { base: 'GBP', rows } });
    out.fx = error ? { error: error.message } : { rows: data };
  } catch (e) { out.fx = { error: String(e).slice(0, 200) }; }

  // 2. shop prices
  try {
    const p = await getJson('https://mymini164.com/p/prices.json?t=' + Date.now());
    // Shop product titles and SKUs written by the same refresh (optional: the capture works without them).
    let titles: any = null;
    try { titles = await getJson('https://mymini164.com/p/shop_titles.json?t=' + Date.now()); } catch { titles = null; }
    const shops: Record<string, unknown> = {};
    for (const [name, s] of Object.entries(p.shops as Record<string, any>)) {
      if (s && s.ok === true && !s.stale && s.in) {
        shops[name] = { ok: true, checked: s.checked, in: s.in, sp: s.sp ?? null, currency: s.currency, rate: s.rate != null ? String(s.rate) : null, rate_date: s.rate_date, rate_source: s.rate_source,
          titles: titles && String(titles.updated || '').slice(0, 10) === s.checked ? (titles.shops?.[name] ?? null) : null };
      }
    }
    const { data, error } = await sb.rpc('capture_shop_prices', { payload: { shops } });
    out.prices = error ? { error: error.message } : { file_updated: p.updated, ...data };
  } catch (e) { out.prices = { error: String(e).slice(0, 200) }; }

  return json(out);
});

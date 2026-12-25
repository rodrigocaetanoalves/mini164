import { parseInvoice, tokenFrom, type Parsed } from "./parse.ts";

export type Env = { get(k: string): string | undefined };
type Deps = { fetch: typeof fetch; pdfToText: (b: Uint8Array) => Promise<string>; now: () => number };

const enc = new TextEncoder();
function b64decode(s: string): Uint8Array { const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
function b64encode(u: Uint8Array): string { let s = ""; for (const c of u) s += String.fromCharCode(c); return btoa(s); }
function safeEq(a: string, b: string): boolean { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }

// Svix-style signature, as Resend sends it: HMAC-SHA256 over "id.timestamp.body" with the whsec_ secret.
export async function verifySignature(secret: string, id: string, ts: string, sigHeader: string, body: string, nowSec: number): Promise<boolean> {
  if (!secret || !id || !ts || !sigHeader) return false;
  const t = parseInt(ts, 10); if (!isFinite(t) || Math.abs(nowSec - t) > 300) return false;
  const key = await crypto.subtle.importKey("raw", b64decode(secret.replace(/^whsec_/, "")) as BufferSource, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = b64encode(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(`${id}.${ts}.${body}`) as BufferSource)));
  return sigHeader.split(" ").some(p => { const [v, s] = p.split(","); return v === "v1" && !!s && safeEq(s, mac); });
}

const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });

export async function handle(req: Request, env: Env, deps: Deps): Promise<Response> {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const secret = env.get("RESEND_WEBHOOK_SECRET") || "";
  if (!secret) return json({ error: "not_configured" }, 503);
  const body = await req.text();
  if (body.length > 1_000_000) return json({ error: "too_large" }, 413);
  const ok = await verifySignature(secret, req.headers.get("svix-id") || "", req.headers.get("svix-timestamp") || "", req.headers.get("svix-signature") || "", body, Math.floor(deps.now() / 1000));
  if (!ok) return json({ error: "bad_signature" }, 401);
  let ev: any; try { ev = JSON.parse(body); } catch { return json({ error: "bad_json" }, 400); }
  if (ev?.type !== "email.received" || !ev?.data?.email_id) return json({ ignored: true });
  const d = ev.data;
  const token = tokenFrom([...(d.to || []), ...(d.received_for || []), ...(d.cc || []), ...(d.bcc || [])]);
  if (!token) return json({ ignored: "no_token" });

  const SB = env.get("SUPABASE_URL")!, SK = env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const db = (path: string, init: RequestInit = {}) => deps.fetch(SB + "/rest/v1" + path, { ...init, headers: { apikey: SK, Authorization: "Bearer " + SK, "Content-Type": "application/json", ...(init.headers || {}) } });
  const addr = await (await db("/invoice_addresses?select=user_id&token=eq." + encodeURIComponent(token))).json();
  if (!Array.isArray(addr) || !addr[0]) return json({ ignored: "unknown_token" });
  const userId = addr[0].user_id as string;
  const dup = await (await db("/invoice_imports?select=id&resend_email_id=eq." + encodeURIComponent(d.email_id))).json();
  if (Array.isArray(dup) && dup[0]) return json({ duplicate: true, id: dup[0].id });

  // Fetch the content from Resend. Nothing raw is stored: it is parsed in memory and dropped.
  const RK = env.get("RESEND_API_KEY") || "";
  if (!RK) return json({ error: "not_configured" }, 503);
  const rh = { Authorization: "Bearer " + RK };
  const er = await deps.fetch("https://api.resend.com/emails/receiving/" + encodeURIComponent(d.email_id), { headers: rh });
  if (!er.ok) return json({ error: "fetch_email", status: er.status }, 502);
  const email = await er.json();
  const pdfTexts: string[] = [];
  const atts = (email.attachments || d.attachments || []).filter((a: any) => /pdf/i.test(a.content_type || "") || /\.pdf$/i.test(a.filename || ""));
  if (atts.length) {
    const lr = await deps.fetch("https://api.resend.com/emails/receiving/" + encodeURIComponent(d.email_id) + "/attachments", { headers: rh });
    const list = lr.ok ? ((await lr.json()).data || []) : [];
    for (const a of list.slice(0, 5)) {
      if (!(/pdf/i.test(a.content_type || "") || /\.pdf$/i.test(a.filename || "")) || (a.size || 0) > 10_000_000 || !a.download_url) continue;
      try { const b = new Uint8Array(await (await deps.fetch(a.download_url)).arrayBuffer()); pdfTexts.push(await deps.pdfToText(b)); } catch (_) { /* skip unreadable PDF */ }
    }
  }
  const fromHdr = (email.headers && (email.headers.from || email.headers.From)) || email.from || d.from || "";
  const p: Parsed = parseInvoice({ subject: email.subject || d.subject, from: fromHdr, html: email.html, text: email.text, pdfTexts, receivedAt: email.created_at || d.created_at });

  // Shipping or delivery email for an order already confirmed: offer to move those cars to "I have it".
  let related: any = null;
  if (p.kind === "shipping" && p.order_number) {
    const r = await (await db("/invoice_imports?select=id&kind=eq.order&status=eq.confirmed&user_id=eq." + userId + "&order_number=eq." + encodeURIComponent(p.order_number) + "&order=created_at.desc&limit=1")).json();
    related = Array.isArray(r) && r[0] ? r[0] : null;
  }
  const kind = related ? "shipping" : "order";
  let lines: any[] = [];
  if (related) {
    const ol = await (await db("/invoice_import_lines?select=raw_name,raw_code,qty,unit_price,matched_car_number&added=eq.true&import_id=eq." + related.id + "&order=line_no")).json();
    lines = (ol || []).map((l: any, i: number) => ({ line_no: i + 1, raw_name: l.raw_name, raw_code: l.raw_code, qty: l.qty, unit_price: l.unit_price, matched_car_number: l.matched_car_number, confidence: 1, match_method: "order" }));
  } else {
    const matched = await matchLinesDetailed(p, db);
    lines = matched.lines;
    p.notes = [...p.notes, ...matched.notes];
    (p as Parsed & { match_meta?: MatchMeta }).match_meta = matched.meta;
  }
  const matchMeta = (p as Parsed & { match_meta?: MatchMeta }).match_meta;
  const imp = { user_id: userId, kind, resend_email_id: d.email_id, shop: p.shop, from_domain: p.from_domain, subject: String(email.subject || d.subject || "").slice(0, 300),
    order_number: p.order_number, order_date: p.order_date, currency: p.currency, total: p.total, parse_notes: {
      notes: p.notes, pdfs: pdfTexts.length,
      discounts: p.discounts || [],
      normalised_matches: matchMeta ? matchMeta.normalised_matches : [],
      fallback_lookups: matchMeta ? matchMeta.fallback_lookups : { count: 0, ms: 0 },
    }, related_import_id: related ? related.id : null };
  const ir = await db("/invoice_imports", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(imp) });
  if (!ir.ok) return json({ error: "store_import", detail: await ir.text() }, 500);
  const id = (await ir.json())[0].id;
  if (lines.length) {
    const lr = await db("/invoice_import_lines", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify(lines.map(l => ({ ...l, import_id: id, user_id: userId }))) });
    if (!lr.ok) return json({ error: "store_lines", detail: await lr.text() }, 500);
  }
  return json({ ok: true, id, kind, lines: lines.length, matched: lines.filter(l => l.matched_car_number).length });
}

export type MatchedLine = {
  line_no: number; raw_name: string; raw_code: string | null; qty: number; unit_price: number | null;
  matched_car_number: string | null; confidence: number | null; match_method: string | null;
};
export type NormalisedMatch = { line_no: number; raw_code: string; matched_car_number: string; rule: string };
export type MatchMeta = { normalised_matches: NormalisedMatch[]; fallback_lookups: { count: number; ms: number } };
type CatalogueHit = { brand: string; brands: string[] };

const FALLBACK_PARALLEL = 4;
const FALLBACK_CAP = 12;

export function normaliseCode(code: string): string {
  return code.toUpperCase().replace(/[-\s]+/g, "");
}
export function ilikePattern(norm: string): string {
  return [...norm].join("%");
}
function trailingParenCode(name: string): string | null {
  const m = name.trim().match(/\(([A-Za-z0-9][A-Za-z0-9._\-]{2,39})\)\s*$/);
  return m ? m[1] : null;
}
function preferredRawCode(l: { raw_name: string; codes: string[] }, matchedRaw: string | null): string | null {
  if (matchedRaw) return matchedRaw;
  const trail = trailingParenCode(l.raw_name);
  if (trail) return trail;
  return l.codes.find(c => /^[A-Z]{2,}[\dA-Z-]*\d/.test(c)) || null;
}
function stripGl(code: string): string | null {
  const u = code.toUpperCase();
  if (!/^GL[A-Z0-9]/.test(u) || u.length < 4) return null;
  return u.slice(2);
}
function stripTc(code: string): string | null {
  const m = code.match(/^TC-(T64.*)$/i);
  return m ? m[1] : null;
}
function isGreenlightFamily(hit: CatalogueHit): boolean {
  return (hit.brands || []).includes("Greenlight") || hit.brand === "Black Bandit";
}
function catalogueRow(code: string, found: Map<string, CatalogueHit>): { n: string; hit: CatalogueHit } | null {
  if (found.has(code)) return { n: code, hit: found.get(code)! };
  const up = code.toUpperCase();
  if (found.has(up)) return { n: up, hit: found.get(up)! };
  return null;
}
function brandWordOk(brand: string, rawName: string): boolean {
  const brandWord = (brand.split(/\s+/)[0] || "").toLowerCase();
  return !!(brandWord && rawName.toLowerCase().includes(brandWord));
}
function exactHit(code: string, rawName: string, found: Map<string, CatalogueHit>): { n: string; conf: number } | null {
  const row = catalogueRow(code, found);
  if (!row) return null;
  const numeric = /^\d+$/.test(row.n);
  if (numeric && !brandWordOk(row.hit.brand, rawName)) return null;
  return { n: row.n, conf: numeric ? 0.85 : 0.98 };
}
async function mapPool<T, R>(items: T[], limit: number, fn: (item: T, i: number) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  }
  const n = Math.max(0, Math.min(limit, items.length));
  await Promise.all(Array.from({ length: n }, () => worker()));
  return out;
}

// Codes first: every code-like token is checked against the real catalogue (and its aliases).
export async function matchLines(p: Parsed, db: (path: string, init?: RequestInit) => Promise<Response>) {
  return (await matchLinesDetailed(p, db)).lines;
}

export async function matchLinesDetailed(p: Parsed, db: (path: string, init?: RequestInit) => Promise<Response>): Promise<{ lines: MatchedLine[]; notes: string[]; meta: MatchMeta }> {
  const originals = [...new Set(p.lines.flatMap(l => l.codes))];
  const prefixExtras: string[] = [];
  for (const c of originals) {
    const gl = stripGl(c); if (gl) prefixExtras.push(gl);
    const tc = stripTc(c); if (tc) { prefixExtras.push(tc); prefixExtras.push(tc.toUpperCase()); }
  }
  const all = [...new Set([...originals, ...prefixExtras])].slice(0, 400);
  const found = new Map<string, CatalogueHit>(), alias = new Map<string, string>();
  for (let i = 0; i < all.length; i += 80) {
    const chunk = all.slice(i, i + 80).map(c => '"' + c.replace(/"/g, "") + '"').join(",");
    const r = await db("/catalogue_releases?select=car_number,brand,brands&car_number=in.(" + encodeURIComponent(chunk) + ")");
    if (r.ok) for (const x of await r.json()) found.set(x.car_number, { brand: x.brand || "", brands: Array.isArray(x.brands) ? x.brands : [] });
    const a = await db("/catalogue_aliases?select=old_number,new_number&old_number=in.(" + encodeURIComponent(chunk) + ")");
    if (a.ok) for (const x of await a.json()) if (x.new_number) alias.set(x.old_number, x.new_number);
  }

  const pending: { idx: number; raw: string; norm: string }[] = [];
  const normalised_matches: NormalisedMatch[] = [];
  const lines: MatchedLine[] = p.lines.map((l, idx) => {
    let best: { n: string; conf: number; m: string; raw: string } | null = null;
    // (a) exact car_number, then (b) alias — same order as v6.
    // An exact all-digit hit that fails the brand guard is skipped: no alias, no fallback.
    let skipFallback = false;
    for (const c of l.codes) {
      const row = catalogueRow(c, found);
      if (row) {
        const hit = exactHit(c, l.raw_name, found);
        if (hit) {
          if (!best || hit.conf > best.conf) best = { n: hit.n, conf: hit.conf, m: "code", raw: c };
        } else if (/^\d+$/.test(row.n)) {
          skipFallback = true;
        }
        continue;
      }
      if ((alias.has(c) || alias.has(c.toUpperCase())) && (!best || best.conf < 0.95)) {
        best = { n: (alias.get(c) || alias.get(c.toUpperCase()))!, conf: 0.95, m: "alias", raw: c };
      }
    }
    // (c) prefix forms that remain exact indexed lookups.
    if (!best) {
      for (const c of l.codes) {
        const gl = stripGl(c);
        if (gl) {
          const key = found.has(gl) ? gl : (found.has(gl.toUpperCase()) ? gl.toUpperCase() : null);
          const hitRow = key ? found.get(key) : undefined;
          const nameOk = /greenlight/i.test(l.raw_name);
          if (key && hitRow && (nameOk || isGreenlightFamily(hitRow))) {
            const numeric = /^\d+$/.test(key);
            const brandWord = (hitRow.brand.split(/\s+/)[0] || "").toLowerCase();
            if (!(numeric && !(brandWord && l.raw_name.toLowerCase().includes(brandWord)))) {
              best = { n: key, conf: 0.85, m: "code", raw: c };
              break;
            }
          }
        }
        const tc = stripTc(c);
        if (tc) {
          const key = found.has(tc) ? tc : (found.has(tc.toUpperCase()) ? tc.toUpperCase() : null);
          if (key) {
            best = { n: key, conf: 0.85, m: "code", raw: c };
            break;
          }
        }
      }
      if (best) normalised_matches.push({ line_no: l.line_no, raw_code: best.raw, matched_car_number: best.n, rule: stripTc(best.raw) ? "prefix_tc" : "prefix_gl" });
    }
    // (d) queue hyphen-and-space-insensitive fallback, at most once per line.
    if (!best && !skipFallback) {
      const cand = preferredRawCode(l, null) || l.codes[0] || "";
      const norm = normaliseCode(cand);
      if (norm.length >= 6 && /\d/.test(norm)) pending.push({ idx, raw: cand, norm });
    }
    return {
      line_no: l.line_no, raw_name: l.raw_name, raw_code: preferredRawCode(l, best ? best.raw : null), qty: l.qty, unit_price: l.unit_price,
      matched_car_number: best ? best.n : null, confidence: best ? best.conf : null, match_method: best ? best.m : null,
    };
  });

  const capped = pending.slice(0, FALLBACK_CAP);
  const t0 = Date.now();
  await mapPool(capped, FALLBACK_PARALLEL, async (job) => {
    const pattern = ilikePattern(job.norm);
    const r = await db("/catalogue_releases?select=car_number,brand,brands&car_number=ilike." + encodeURIComponent(pattern) + "&limit=50");
    if (!r.ok) return;
    const rows = await r.json();
    if (!Array.isArray(rows)) return;
    const exact = rows.filter((x: { car_number: string }) => normaliseCode(x.car_number || "") === job.norm);
    if (exact.length !== 1) return;
    const hit = exact[0] as { car_number: string; brand?: string };
    const line = lines[job.idx];
    if (/^\d+$/.test(job.norm) && !brandWordOk(hit.brand || "", line.raw_name)) return;
    line.matched_car_number = hit.car_number;
    line.confidence = 0.85;
    line.match_method = "code";
    line.raw_code = job.raw;
    normalised_matches.push({ line_no: line.line_no, raw_code: job.raw, matched_car_number: hit.car_number, rule: "hyphen_space_insensitive" });
  });
  const fallback_lookups = { count: capped.length, ms: Date.now() - t0 };

  const notes: string[] = [];
  for (const m of normalised_matches) notes.push(`normalised match line ${m.line_no} ${m.raw_code} -> ${m.matched_car_number} (${m.rule})`);
  notes.push(`fallback lookups: ${fallback_lookups.count} in ${fallback_lookups.ms} ms`);
  return { lines, notes, meta: { normalised_matches, fallback_lookups } };
}

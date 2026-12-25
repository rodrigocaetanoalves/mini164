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
    lines = await matchLines(p, db);
  }
  const imp = { user_id: userId, kind, resend_email_id: d.email_id, shop: p.shop, from_domain: p.from_domain, subject: String(email.subject || d.subject || "").slice(0, 300),
    order_number: p.order_number, order_date: p.order_date, currency: p.currency, total: p.total, parse_notes: { notes: p.notes, pdfs: pdfTexts.length }, related_import_id: related ? related.id : null };
  const ir = await db("/invoice_imports", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(imp) });
  if (!ir.ok) return json({ error: "store_import", detail: await ir.text() }, 500);
  const id = (await ir.json())[0].id;
  if (lines.length) {
    const lr = await db("/invoice_import_lines", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify(lines.map(l => ({ ...l, import_id: id, user_id: userId }))) });
    if (!lr.ok) return json({ error: "store_lines", detail: await lr.text() }, 500);
  }
  return json({ ok: true, id, kind, lines: lines.length, matched: lines.filter(l => l.matched_car_number).length });
}

// Codes first: every code-like token is checked against the real catalogue (and its aliases).
export async function matchLines(p: Parsed, db: (path: string, init?: RequestInit) => Promise<Response>) {
  const all = [...new Set(p.lines.flatMap(l => l.codes))].slice(0, 400);
  const found = new Map<string, { brand: string }>(), alias = new Map<string, string>();
  for (let i = 0; i < all.length; i += 80) {
    const chunk = all.slice(i, i + 80).map(c => '"' + c.replace(/"/g, "") + '"').join(",");
    const r = await db("/catalogue_releases?select=car_number,brand&car_number=in.(" + encodeURIComponent(chunk) + ")");
    if (r.ok) for (const x of await r.json()) found.set(x.car_number, { brand: x.brand || "" });
    const a = await db("/catalogue_aliases?select=old_number,new_number&old_number=in.(" + encodeURIComponent(chunk) + ")");
    if (a.ok) for (const x of await a.json()) if (x.new_number) alias.set(x.old_number, x.new_number);
  }
  return p.lines.map(l => {
    let best: { n: string; conf: number; m: string; raw: string } | null = null;
    for (const c of l.codes) {
      const hit = found.get(c);
      if (hit) {
        const numeric = /^\d+$/.test(c);
        const brandWord = (hit.brand.split(/\s+/)[0] || "").toLowerCase();
        if (numeric && !(brandWord && l.raw_name.toLowerCase().includes(brandWord))) continue;
        const conf = numeric ? 0.85 : 0.98;
        if (!best || conf > best.conf) best = { n: c, conf, m: "code", raw: c };
      } else if (alias.has(c) && (!best || best.conf < 0.95)) best = { n: alias.get(c)!, conf: 0.95, m: "alias", raw: c };
    }
    return { line_no: l.line_no, raw_name: l.raw_name, raw_code: best ? best.raw : (l.codes.find(c => /^[A-Z]{2,}[\dA-Z-]*\d/.test(c)) || null), qty: l.qty, unit_price: l.unit_price,
      matched_car_number: best ? best.n : null, confidence: best ? best.conf : null, match_method: best ? best.m : null };
  });
}

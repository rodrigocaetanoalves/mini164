// Rule-based invoice / order email parser for myMINI164. No AI, no network.
export type Line = { line_no: number; raw_name: string; qty: number; unit_price: number | null; codes: string[] };
export type DiscountNote = { code: string | null; amount: number | null; raw: string };
export type Parsed = {
  kind: "order" | "shipping"; shop: string | null; from_domain: string | null; order_number: string | null;
  order_date: string | null; currency: string | null; total: number | null; lines: Line[]; notes: string[];
  balance_due?: string | null; paid_today?: number | null; discounts?: DiscountNote[];
};

const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", pound: "£", euro: "€", yen: "¥", times: "×", ndash: "-", mdash: "-", hellip: "..." };
export function htmlToText(html: string): string {
  let s = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(style|script|head)[\s\S]*?<\/\1>/gi, "");
  s = s.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|tr|li|h[1-6]|table|tbody|section)>/gi, "\n").replace(/<\/(td|th)>/gi, "\t");
  s = s.replace(/<[^>]+>/g, "");
  s = s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") { const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return isFinite(n) ? String.fromCodePoint(n) : m; }
    return ENT[e.toLowerCase()] ?? m;
  });
  return s.replace(/\r/g, "").replace(/[ \u00a0]+/g, " ").replace(/\n[ \t]*\n+/g, "\n").trim();
}

const SHOPS: [RegExp, string][] = [
  [/(^|\.)minigt\.|tsm-models|tsmmodel/i, "Mini GT"], [/(^|\.)ebay\./i, "eBay"], [/(^|\.)amazon\./i, "Amazon"],
  [/tarmacworks|tarmac-works/i, "Tarmac Works"], [/modelmatic/i, "Modelmatic"], [/kaidohouse|kaido-house/i, "Kaido House"],
  [/hotwheelscollectors|mattel/i, "Mattel"], [/zavvi/i, "Zavvi"], [/hobbyco/i, "Hobbyco"], [/aliexpress/i, "AliExpress"],
  [/(^|\.)etsy\./i, "Etsy"], [/shopify/i, ""],
];
const SKIP_DOMAINS = /^(gmail|googlemail|icloud|me|mac|outlook|hotmail|live|yahoo|proton|protonmail|aol|btinternet|sky)\./i;

export function shopFrom(fromHeader: string, text: string, subjectHint = ""): { shop: string | null; domain: string | null } {
  // A forwarded message: the original sender is in the body.
  const fw = text.match(/(?:^|\n)\s*(?:From|De|Von)\s*:\s*([^\n]*?)<?([\w.+-]+@([\w-]+(?:\.[\w-]+)+))>?\s*(?:\n|$)/i);
  const cand: { name: string; domain: string }[] = [];
  if (fw) cand.push({ name: fw[1].replace(/["<>]/g, "").trim(), domain: fw[3].toLowerCase() });
  const h = fromHeader.match(/^\s*"?([^"<]*?)"?\s*<?([\w.+-]+@([\w-]+(?:\.[\w-]+)+))>?\s*$/);
  if (h) cand.push({ name: h[1].trim(), domain: h[3].toLowerCase() });
  for (const c of cand) {
    if (/mymini164\.com$/.test(c.domain)) continue;
    if (SKIP_DOMAINS.test(c.domain)) {
      // A small shop that sends from a webmail address: trust its display name only when the mail was not forwarded by the member.
      if (c === cand[0] && c.name && !/no.?reply/i.test(c.name) && (fw || !/^\s*(fwd?|fw)\s*:/i.test(subjectHint))) return { shop: c.name, domain: c.domain };
      continue;
    }
    for (const [re, name] of SHOPS) if (re.test(c.domain)) return { shop: name || c.name || null, domain: c.domain };
    const base = c.domain.replace(/^(mail|email|e|orders?|shop|store|info|noreply|no-reply|news)\./, "").split(".")[0];
    const nm = c.name && !/no.?reply|orders?|info|sales|customer|service/i.test(c.name) ? c.name : base.replace(/[-_]/g, " ").replace(/\b\w/g, x => x.toUpperCase());
    return { shop: nm, domain: c.domain };
  }
  return { shop: null, domain: null };
}

const MONTHS: Record<string, number> = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
const iso = (y: number, m: number, d: number) => (y > 1999 && y < 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31) ? `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}` : null;
export function findDate(text: string): string | null {
  const lab = text.match(/(?:order(?:ed)?\s*(?:date|placed)?|date\s*(?:of\s*order|ordered)?|placed\s*on|invoice\s*date|purchase\s*date)\s*[:\-]?\s*([^\n\t]{6,40})/i);
  const tries = lab ? [lab[1], text] : [text];
  for (const t of tries) {
    let m = t.match(/\b(\d{4})-(\d{2})-(\d{2})\b/); if (m) { const r = iso(+m[1], +m[2], +m[3]); if (r) return r; }
    m = t.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})\.?,?\s+(\d{4})\b/); if (m && MONTHS[m[2].slice(0, 4).toLowerCase()] || (m && MONTHS[m[2].slice(0, 3).toLowerCase()])) { const r = iso(+m![3], MONTHS[m![2].slice(0, 3).toLowerCase()], +m![1]); if (r) return r; }
    m = t.match(/\b([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\b/); if (m && MONTHS[m[1].slice(0, 3).toLowerCase()]) { const r = iso(+m[3], MONTHS[m[1].slice(0, 3).toLowerCase()], +m[2]); if (r) return r; }
    m = t.match(/\b(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})\b/); if (m) { const r = iso(+m[3], +m[2], +m[1]); if (r) return r; } // UK day first
  }
  return null;
}

export function findOrderNumber(text: string, subject: string): string | null {
  for (const t of [subject, text]) {
    // Explicit label or separator (e.g. "Order number:\n24-15562-97508") may wrap onto the next line.
    for (const m of t.matchAll(/\b(?:order|invoice|receipt)[ \t]*(?:(?:number|no\.?|num|id|ref(?:erence)?)[ \t]*[:#]?|[:#])[ \t]*(?:\n[ \t]*)?#?[ \t]*([A-Z0-9][A-Z0-9\-]{3,30})\b/gi))
      if (/\d/.test(m[1])) return m[1].toUpperCase();
    // Same-line fallback (e.g. "Order 12345").
    for (const m of t.matchAll(/\b(?:order|invoice|receipt)[ \t]+#?[ \t]*([A-Z0-9][A-Z0-9\-]{3,30})\b/gi))
      if (/\d/.test(m[1])) return m[1].toUpperCase();
    const h = t.match(/#\s*([A-Z0-9][A-Z0-9\-]{3,30})\b/i); if (h && /\d/.test(h[1])) return h[1].toUpperCase();
  }
  return null;
}

const CUR_SYM: [RegExp, string][] = [[/£|\bGBP\b/g, "GBP"], [/€|\bEUR\b/g, "EUR"], [/US\$|\bUSD\b|(?<![A-Z])\$/g, "USD"], [/¥|\bJPY\b|円/g, "JPY"], [/A\$|\bAUD\b/g, "AUD"], [/C\$|\bCAD\b/g, "CAD"], [/HK\$|\bHKD\b/g, "HKD"]];
export function findCurrency(text: string): string | null {
  let best: string | null = null, n = 0;
  for (const [re, c] of CUR_SYM) { const k = (text.match(re) || []).length; if (k > n) { n = k; best = c; } }
  return best;
}
const PRICE_RE = /(?:£|€|US\$|\$|¥|GBP|EUR|USD|JPY)\s?(\d{1,3}(?:[,\s]\d{3})*(?:[.,]\d{2})?|\d+(?:[.,]\d{2})?)|(\d+[.,]\d{2})\s?(?:£|€|GBP|EUR|USD)/g;
function toNum(s: string): number { s = s.replace(/\s/g, ""); if (/,\d{2}$/.test(s) && !/\.\d{2}$/.test(s)) s = s.replace(/\./g, "").replace(",", "."); return +s.replace(/,/g, ""); }
export function prices(line: string): number[] { const out: number[] = []; for (const m of line.matchAll(PRICE_RE)) out.push(toNum(m[1] || m[2])); return out.filter(x => isFinite(x)); }

const META = /\b(sub-?total|total|shipping|postage|delivery|p&p|vat|tax|discount|voucher|coupon|payment|paid with|card ending|visa|mastercard|paypal|balance|refund|gift card|savings?|you saved|order total|amount|handling|fee|duty|insurance|points)\b/i;
const NOISE = /^(qty|quantity|price|item|items|product|description|each|unit price|total)\s*$/i;

export function findCodes(s: string): string[] {
  const out = new Set<string>();
  const up = s.toUpperCase();
  for (const m of up.matchAll(/\bMINI\s*GT\s*(?:NO\.?|#)?\s*(\d{1,5})\b(?!:)/g)) out.add("MGT" + m[1].padStart(5, "0"));
  if (/\bMINI\s*GT\b/.test(up)) for (const m of up.matchAll(/#\s?(\d{3,5})\b(?!-)/g)) out.add("MGT" + m[1].padStart(5, "0"));
  for (const m of up.matchAll(/\bMGT\s?-?(\d{3,5})(-[A-Z]{1,3})?\b/g)) out.add("MGT" + m[1].padStart(5, "0") + (m[2] || ""));
  for (const m of s.matchAll(/\b([A-Za-z0-9][A-Za-z0-9.]*(?:-[A-Za-z0-9.]+){0,4})\b/g)) {
    const t = m[1].replace(/\.$/, "");
    if (t.length < 4 || t.length > 40) continue;
    if (!/\d/.test(t) || !/[A-Za-z]/.test(t)) { if (/^\d{5,10}$/.test(t)) out.add(t); continue; }
    if (/^\d+(\.\d+)?(mm|cm|kg|g|ml|x\d+)?$/i.test(t)) continue;
    out.add(t); if (t !== t.toUpperCase()) out.add(t.toUpperCase());
  }
  return [...out];
}

function trailingParenCode(name: string): string | null {
  const m = name.trim().match(/\(([A-Za-z0-9][A-Za-z0-9._\-]{2,39})\)\s*$/);
  return m ? m[1] : null;
}
export function preferTrailingCode(name: string, codes: string[]): string[] {
  const t = trailingParenCode(name);
  if (!t) return codes;
  const up = t.toUpperCase();
  const rest = codes.filter(c => c !== t && c.toUpperCase() !== up);
  return t === up ? [t, ...rest] : [t, up, ...rest];
}
function isDeliveryLine(s: string): boolean { return /^delivery\s*:/i.test(s.trim()); }
function isDiscountStart(s: string): boolean { return /^discount\b/i.test(s.trim()); }
function discountAmount(line: string): number | null {
  const ps = prices(line);
  if (!ps.length) return null;
  return /[-−–]/.test(line) ? -Math.abs(ps[0]) : ps[ps.length - 1];
}

function cleanName(s: string): string {
  return s.replace(PRICE_RE, " ").replace(/\b(qty|quantity)\s*[:x]?\s*\d+\b/gi, " ").replace(/(?:^|\s)[x×]\s*\d{1,3}\b|\b\d{1,3}\s*[x×](?=\s)/gi, " ")
    .replace(/\b(each|ea|per item|item price|sku|item no\.?|item number)\b\s*:?/gi, " ").replace(/[\t|]+/g, " ").replace(/\s{2,}/g, " ").replace(/^[\s\-–•*:]+|[\s\-–•*:@]+$/g, "").trim();
}
function qtyOf(s: string): number | null {
  const m = s.match(/\b(?:qty|quantity)\s*[:x]?\s*(\d{1,3})\b/i) || s.match(/(?:^|\s)[x×]\s*(\d{1,3})\b/) || s.match(/\b(\d{1,3})\s*[x×]\s/);
  return m ? Math.max(1, Math.min(999, +m[1])) : null;
}


// Shopify-style order summaries (PK Diecast and most small shops): an item name that may wrap over
// several lines, a "× n" quantity, a price on its own line or after a tab, then short notes such as
// "Boxed (LHD)", "German Blister", "Pay a Deposit" or "Partial Payment".
const QTY_RE = /(?:^|\s)[×x]\s*(\d{1,3})(?=\s|$)/;
const NOTE_RE = /^(boxed|blister|carded|loose|pay a deposit|deposit|partial payment|pre-?order|balance|\(?[lr]hd\)?|[a-z]+ (blister|packaging|card|box)|\*?blister packaging only\*?)\b/i;
const LANGS = "german|swedish|hungarian|chinese|japanese|french|italian|spanish|english|korean|thai|dutch|polish|czech|danish|finnish|norwegian|portuguese|arabic|turkish|greek|russian";
function priceOnly(l: string) { return /^(?:£|€|\$|¥)\s?\d[\d,]*(?:[.,]\d{2})?(?:\s?[A-Z]{3})?$/.test(l.trim()); }
export function mgtCodes(name: string, nearQty: string): string[] {
  const out: string[] = [];
  const isMgt = /\bmini\s*gt\b/i.test(name);
  const add = (c: string) => { if (!out.includes(c)) out.push(c); };
  const scan = (t: string) => {
    for (const m of t.matchAll(/#?\b(\d{3,4})-007([A-Z])?\b/g)) add("MGT" + m[1].padStart(5, "0"));
    if (isMgt) for (const m of t.matchAll(/#\s?(\d{3,5})\b(?!-)/g)) add("MGT" + m[1].padStart(5, "0"));
  };
  scan(nearQty); scan(name);
  return out;
}
export function parseBlocks(rows: string[], extras?: { deliveryNotes: string[]; discounts: DiscountNote[] }): { name: string; qty: number; price: number | null; notes: string[]; codes: string[] }[] | null {
  if (rows.filter(r => QTY_RE.test(r)).length < 2) return null;
  let start = rows.findIndex(r => /^order summary$/i.test(r.trim())); start = start < 0 ? 0 : start + 1;
  const items: any[] = []; let cur: any = null;
  const fresh = () => ({ parts: [] as string[], qty: null as number | null, price: null as number | null, notes: [] as string[], nearQty: "" });
  for (let i = start; i < rows.length; i++) {
    const r = rows[i].trim(); if (!r) continue;
    if (/^(sub-?total|customer information|shipping address|billing address|payment|total\b)/i.test(r) || (priceOnly(r) && /^sub-?total/i.test(rows[i + 1] || ""))) break;
    const cells = r.split("\t"); const ps = prices(r);
    const text = cells.filter(c => !priceOnly(c)).join(" ").trim();
    // Delivery ETAs are notes: never start an item, never shift the next unit price.
    if (isDeliveryLine(text) || isDeliveryLine(r)) {
      const note = (text || r).trim();
      if (cur) cur.notes.push(note);
      extras?.deliveryNotes.push(note);
      continue;
    }
    // Standalone discount blocks (e.g. Discount / MERRYXMAS5 / -£5.00) are not items.
    if (isDiscountStart(text) || isDiscountStart(r)) {
      if (cur) { items.push(cur); cur = null; }
      const rawParts = [(text || r).trim()];
      let code: string | null = null;
      let amount = discountAmount(r);
      const inline = (text || r).match(/^discount\s+([A-Z0-9][A-Z0-9._-]{2,30})\b/i);
      if (inline) code = inline[1];
      let looked = 0;
      while (i + 1 < rows.length && looked < 3) {
        const nxt = rows[i + 1].trim();
        if (!nxt) { i++; looked++; continue; }
        if (/^(sub-?total|customer information|shipping address|billing address|payment|total\b)/i.test(nxt)) break;
        if (QTY_RE.test(nxt) || isDeliveryLine(nxt) || isDiscountStart(nxt)) break;
        const codeLike = /^[A-Z0-9][A-Z0-9._-]{2,30}$/i.test(nxt) && !priceOnly(nxt) && prices(nxt).length === 0;
        const amountLike = prices(nxt).length > 0 || /^[-−–]/.test(nxt);
        // Do not swallow a following item name (name and quantity often sit on separate rows).
        if (!codeLike && !amountLike) break;
        rawParts.push(nxt);
        if (!code && codeLike) code = nxt;
        const amt = discountAmount(nxt);
        if (amt != null && amount == null) amount = amt < 0 ? amt : -Math.abs(amt);
        i++;
        looked++;
        if (amt != null) break;
      }
      extras?.discounts.push({ code, amount, raw: rawParts.join(" ") });
      continue;
    }
    if (priceOnly(r)) { if (cur && cur.price == null) cur.price = ps[0]; continue; }
    if (cur && cur.qty != null && NOTE_RE.test(text) && text.length < 45) { cur.notes.push(text); if (ps.length && cur.price == null) cur.price = ps[0]; continue; }
    const q = text.match(QTY_RE);
    const continuing = cur && (cur.qty == null || (cur.price == null && ps.length));
    if (!continuing) { if (cur) items.push(cur); cur = fresh(); }
    if (q) { cur.qty = +q[1]; cur.nearQty = text.slice(0, q.index).trim().split(/\s+/).slice(-2).join(" "); cur.parts.push(text.replace(QTY_RE, " ").trim()); }
    else if (NOTE_RE.test(text) && text.length < 45 && cur.parts.length) cur.notes.push(text);
    else cur.parts.push(text);
    if (ps.length && cur.price == null) cur.price = ps[ps.length - 1];
  }
  if (cur) items.push(cur);
  const out = items.filter(it => it.parts.join("").replace(/[^A-Za-z]/g, "").length >= 4).map(it => {
    const name = it.parts.join(" ").replace(/\s{2,}/g, " ").replace(/\s+([,.)])/g, "$1").trim();
    // Keep Delivery notes off the item name so they cannot prefix the next product.
    const itemNotes = it.notes.filter((n: string) => !isDeliveryLine(n));
    return { name: name + (itemNotes.length ? " [" + itemNotes.join("; ") + "]" : ""), qty: it.qty ?? 1, price: it.price, notes: it.notes, codes: preferTrailingCode(name, [...mgtCodes(name, it.nearQty), ...findCodes(name)]) };
  });
  return out.length >= 2 ? out : null;
}

export function parseInvoice(input: { subject?: string; from?: string; html?: string | null; text?: string | null; pdfTexts?: string[]; receivedAt?: string }): Parsed {
  const subject = input.subject || "";
  const bodies = [input.text || "", input.html ? htmlToText(input.html) : "", ...(input.pdfTexts || [])].filter(Boolean);
  // Prefer the richer of text/html, then add PDFs.
  const main = bodies.slice(0, 2).sort((a, b) => b.length - a.length)[0] || "";
  const all = [main, ...(input.pdfTexts || [])].join("\n");
  const notes: string[] = [];
  const { shop, domain } = shopFrom(input.from || "", all, subject);
  const shipping = (
    /\b(dispatched|has shipped|have shipped|shipped|on its way|out for delivery|delivered|tracking number|despatched|order update)\b/i.test(subject)
    || /\b(your order is being packed|your order has shipped|your item is on its way)\b/i.test(all)
  ) && !/\b(order confirmation|thank you for your order|order received|order confirmed)\b/i.test(subject);
  const currency = findCurrency(all);
  const order_number = findOrderNumber(all, subject);
  const dateText = all.split("\n").filter(l => !/\b(due|balance|deliver(?:y|ed)? by|expected|estimated|fixed:)\b/i.test(l)).join("\n");
  const order_date = findDate(dateText) || (input.receivedAt ? input.receivedAt.slice(0, 10) : null);
  const dueM = all.match(/total due\s+([^\t\n£$€]{6,30})/i); const due = dueM ? findDate(dueM[1]) : null;
  const paidM = all.match(/total paid today[^\n]*/i); const paid_today = paidM ? (prices(paidM[0])[0] ?? null) : null;
  let total: number | null = null, subtotal: number | null = null;
  for (const l of all.split("\n")) {
    if (/\b(grand total|order total|total paid|total)\b/i.test(l) && !/sub-?total/i.test(l)) { const p = prices(l); if (p.length) total = p[p.length - 1]; }
    if (/sub-?total|items? total|item\(s\) subtotal/i.test(l)) { const p = prices(l); if (p.length) subtotal = p[p.length - 1]; }
  }
  // Line items.
  const rows = all.split("\n").map(r => r.trim()).filter(Boolean);
  const extras = { deliveryNotes: [] as string[], discounts: [] as DiscountNote[] };
  const blocks = parseBlocks(rows, extras);
  if (blocks) {
    const tgt = subtotal ?? total;
    const sUnit = blocks.reduce((t, b) => t + (b.price || 0) * b.qty, 0), sLine = blocks.reduce((t, b) => t + (b.price || 0), 0);
    const perUnit = tgt != null && Math.abs(sUnit - tgt) < 0.02 && Math.abs(sLine - tgt) >= 0.02;
    const lines: Line[] = blocks.slice(0, 100).map((b, k) => ({ line_no: k + 1, raw_name: b.name.slice(0, 300), qty: b.qty, unit_price: b.price == null ? null : Math.round((perUnit ? b.price : b.price / (b.qty || 1)) * 100) / 100, codes: b.codes }));
    if (blocks.some(b => b.notes.some(n => /deposit|partial payment/i.test(n)))) notes.push("deposit or part-payment order: line prices are the full item prices");
    if (paid_today != null) notes.push("paid today " + paid_today);
    if (due) notes.push("balance due " + due);
    for (const d of extras.deliveryNotes) notes.push(d);
    for (const d of extras.discounts) notes.push("discount " + (d.code ? d.code + " " : "") + (d.amount == null ? "" : d.amount.toFixed(2)).trim());
    const t2 = all.match(/total due[^\n]*/i); const totalDue = t2 ? (prices(t2[0])[0] ?? null) : null;
    return { kind: shipping ? "shipping" : "order", shop, from_domain: domain, order_number, order_date, currency, total: totalDue ?? total ?? subtotal, lines, notes, balance_due: due, paid_today, discounts: extras.discounts };
  }
  type Cand = { name: string; qty: number; ps: number[]; each: boolean; codes: string[] };
  const cands: Cand[] = [];
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    if (META.test(r) || NOISE.test(r) || isDeliveryLine(r) || isDiscountStart(r)) continue;
    const ps = prices(r);
    if (!ps.length) continue;
    let name = cleanName(r), qty = qtyOf(r);
    // Table row: "name \t 2 \t £x \t £y"
    const cells = r.split("\t").map(c => c.trim()).filter(Boolean);
    if (cells.length >= 3) { const qc = cells.find(c => /^\d{1,3}$/.test(c)); if (qc && qty == null) qty = +qc; name = cleanName(cells.filter(c => !/^\d{1,3}$/.test(c)).join(" ")); }
    // Price on its own line: the name is above (Amazon, eBay, Shopify).
    let back = 0;
    while (name.replace(/[^A-Za-z]/g, "").length < 4 && i - back - 1 >= 0 && back < 4) {
      back++;
      const up = rows[i - back];
      if (META.test(up) || prices(up).length) break;
      const q = qtyOf(up); if (q != null && qty == null) { qty = q; if (cleanName(up).replace(/[^A-Za-z]/g, "").length < 4) continue; }
      if (NOISE.test(up) || /^(sold by|seller|condition|colour|color|size|item number|sku)\b/i.test(up)) continue;
      name = cleanName(up);
    }
    if (qty == null) { const nx = rows[i + 1] || ""; const q = /^(qty|quantity)\b/i.test(nx) ? qtyOf(nx) : null; if (q != null) qty = q; }
    if (name.replace(/[^A-Za-z]/g, "").length < 4) continue;
    if (/^(order|invoice|thank|hello|hi |dear|your order|we)/i.test(name) && !findCodes(name).some(c => /^[A-Z]{2,}\d/.test(c))) continue;
    cands.push({ name: name.slice(0, 300), qty: qty ?? 1, ps, each: /\b(each|ea|@|per item|unit)\b|\s@\s/i.test(r), codes: preferTrailingCode(name, findCodes(r + " " + name)) });
  }
  // De-duplicate (text and html of the same email, PDF repeating the body).
  const seen = new Set<string>(); const uniq = cands.filter(c => { const k = c.name.toLowerCase().replace(/\W/g, "") + "|" + c.ps.join(","); if (seen.has(k)) return false; seen.add(k); return true; });
  // Unit vs line total: pick the reading that adds up to the subtotal (or total).
  const target = subtotal ?? total;
  const asUnit = (c: Cand) => c.ps.length >= 2 ? c.ps[0] : c.ps[0];
  const asLine = (c: Cand) => c.ps.length >= 2 ? c.ps[c.ps.length - 1] / c.qty : c.ps[0] / c.qty;
  const sumU = uniq.reduce((t, c) => t + asUnit(c) * c.qty, 0), sumL = uniq.reduce((t, c) => t + asLine(c) * c.qty, 0);
  let useLine = false;
  if (target != null && Math.abs(sumL - target) < 0.02 && Math.abs(sumU - target) >= 0.02) useLine = true;
  if (useLine) notes.push("prices read as line totals");
  const lines: Line[] = uniq.slice(0, 100).map((c, k) => ({
    line_no: k + 1, raw_name: c.name, qty: c.qty,
    unit_price: Math.round(((c.each || !useLine) ? asUnit(c) : asLine(c)) * 100) / 100, codes: c.codes,
  }));
  if (!lines.length) {
    // eBay status/packing emails omit prices and list the item title directly above "Item ID:".
    const seenTitle = new Set<string>();
    for (let i = 1; i < rows.length; i++) {
      if (!/^item\s*id\s*:?\s*(?:\d{8,15})?$/i.test(rows[i])) continue;
      const prev = rows[i - 1].replace(/[\t|]+/g, " ").replace(/\s{2,}/g, " ").trim();
      if (!prev || prev.length < 6 || prev.replace(/[^A-Za-z]/g, "").length < 4) continue;
      if (META.test(prev) || NOISE.test(prev)) continue;
      if (/^(track order|view order|check status|my ebay|purchases|here we go|your order|estimated delivery)/i.test(prev)) continue;
      const key = prev.toLowerCase().replace(/\W/g, "");
      if (seenTitle.has(key)) continue;
      seenTitle.add(key);
      lines.push({
        line_no: lines.length + 1,
        raw_name: prev.slice(0, 300),
        qty: 1,
        unit_price: null,
        codes: preferTrailingCode(prev, findCodes(prev)),
      });
    }
    if (lines.length) notes.push("unpriced status email: item title extracted without price");
  }
  if (!lines.length) notes.push("no line items found");
  return { kind: shipping ? "shipping" : "order", shop, from_domain: domain, order_number, order_date, currency, total, lines, notes, balance_due: due, paid_today, discounts: extras.discounts };
}

// Address token from the recipients: add-<token>@in.mymini164.com
export function tokenFrom(addrs: string[]): string | null {
  for (const a of addrs) { const m = String(a).toLowerCase().match(/add-([a-z0-9]{12,32})@in\.mymini164\.com/); if (m) return m[1]; }
  return null;
}

import { parseInvoice, preferTrailingCode } from "../parse.ts";
import { ilikePattern, matchLinesDetailed, normaliseCode } from "../handler.ts";
import { makeMockDb, type MockStats } from "./mock_db.ts";

const ROOT = new URL(".", import.meta.url).pathname;
const manifest = JSON.parse(await Deno.readTextFile(ROOT + "fixtures/manifest.json"));
const catalogue = JSON.parse(await Deno.readTextFile(ROOT + "catalogue.json"));
const v6 = JSON.parse(await Deno.readTextFile(ROOT + "v6_baseline.json"));

type Fixture = {
  id: string;
  role: string;
  subject: string;
  from: string;
  received_at: string;
  html_file: string | null;
  text_file: string | null;
};

async function loadFixture(fx: Fixture) {
  const html = fx.html_file ? await Deno.readTextFile(ROOT + "fixtures/" + fx.html_file) : null;
  const text = fx.text_file ? await Deno.readTextFile(ROOT + "fixtures/" + fx.text_file) : null;
  return { html, text };
}

function itemView(lines: { line_no: number; raw_name: string; qty: number; unit_price: number | null }[]) {
  return lines.map(l => ({ line_no: l.line_no, raw_name: l.raw_name, qty: l.qty, unit_price: l.unit_price }));
}
function matchView(lines: { line_no: number; matched_car_number: string | null; match_method: string | null; confidence: number | null }[]) {
  return lines.map(l => ({ line_no: l.line_no, matched_car_number: l.matched_car_number, match_method: l.match_method, confidence: l.confidence }));
}

function freshStats(delay = 0): MockStats {
  return { ilikeCalls: 0, inFlight: 0, maxInFlight: 0, ilikeDelayMs: delay };
}

const ALLOWED_EMAILS = new Set([
  "collector@example.com",
  "test@mymini164.com",
  "contact@jadlamracing.com",
  "ebay@ebay.com",
  "hello@modelmatic.uk",
  "info@mach-run.co.uk",
  "krwmodels@gmail.com",
  "orders@brans-diecast.example",
  "sales@gadsbyscollectables.co.uk",
  "store+62575542446@t.shopifyemail.com",
  "store+79503032669@t.shopifyemail.com",
  "store+86549922129@t.shopifyemail.com",
]);
const ALLOWED_EMAIL_DOMAINS = [
  "example.com",
  "example",
  "mymini164.com",
  "jadlamracing.com",
  "ebay.com",
  "modelmatic.uk",
  "mach-run.co.uk",
  "gmail.com",
  "brans-diecast.example",
  "gadsbyscollectables.co.uk",
  "t.shopifyemail.com",
];

Deno.test("PII audit: only allow-listed emails appear in fixtures and tests", async () => {
  const emailRe = /[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}/gi;
  const roots = [ROOT + "fixtures/", ROOT];
  const seen = new Set<string>();
  async function walk(dir: string) {
    for await (const ent of Deno.readDir(dir)) {
      const path = dir + ent.name;
      if (ent.isDirectory) {
        if (ent.name === "fixtures") continue;
        continue;
      }
      if (!ent.isFile) continue;
      if (seen.has(path)) continue;
      seen.add(path);
      const text = await Deno.readTextFile(path);
      for (const email of text.match(emailRe) || []) {
        const lower = email.toLowerCase();
        const domain = lower.split("@")[1] || "";
        const domainOk = ALLOWED_EMAIL_DOMAINS.some(d => domain === d || domain.endsWith("." + d));
        if (!ALLOWED_EMAILS.has(lower) || !domainOk) {
          throw new Error(`${ent.name} contains a non-allow-listed email`);
        }
      }
    }
  }
  await walk(ROOT + "fixtures/");
  await walk(ROOT);
});

Deno.test("normalise and anchored ilike pattern", () => {
  if (normaliseCode("PR64-CRUZE-12MWTCC20") !== "PR64CRUZE12MWTCC20") throw new Error("normalise");
  const p = ilikePattern("PR64CRUZE12MWTCC20");
  if (p !== "P%R%6%4%C%R%U%Z%E%1%2%M%W%T%C%C%2%0") throw new Error("pattern " + p);
  if (p.startsWith("%") || p.endsWith("%")) throw new Error("pattern must be anchored");
});

Deno.test("raw_code prefers trailing parentheses over an earlier token", () => {
  const codes = preferTrailingCode(
    "1971 Jeep DJ-5 USPS White with Red and Blue Stripes (Hobby Exclusive) 1:64 GreenLight Model Car (GL29997)",
    ["DJ-5", "GL29997"],
  );
  if (codes[0] !== "GL29997") throw new Error("expected GL29997 first, got " + codes.join(","));
});

Deno.test("all 9 fixtures: v6 vs Option B parse and match", async () => {
  const { db } = makeMockDb(catalogue.releases, catalogue.aliases, freshStats());
  const rows: Record<string, unknown>[] = [];
  for (const fx of manifest as Fixture[]) {
    const body = await loadFixture(fx);
    const parsed = parseInvoice({ subject: fx.subject, from: fx.from, html: body.html, text: body.text, receivedAt: fx.received_at });
    const matched = await matchLinesDetailed(parsed, db);
    const before = v6[fx.id];
    rows.push({
      id: fx.id,
      v6_lines: before.parsed.lines.length,
      new_lines: parsed.lines.length,
      v6_matched: before.matched.filter((l: { matched_car_number: string | null }) => l.matched_car_number).length,
      new_matched: matched.lines.filter(l => l.matched_car_number).length,
    });

    if (fx.id === "order_5505_gadsbys") {
      if (parsed.lines.length !== 9) throw new Error("5505 should parse 9 items, got " + parsed.lines.length);
      if (parsed.lines.some(l => /^delivery\s*:/i.test(l.raw_name) || /delivery:\s*in stock/i.test(l.raw_name))) {
        throw new Error("Delivery rows leaked into item names");
      }
      if (parsed.lines.some(l => /discount|MERRYXMAS5/i.test(l.raw_name))) throw new Error("discount parsed as item");
      if (!parsed.notes.some(n => /^delivery\s*:/i.test(n))) throw new Error("Delivery notes missing");
      const disc = (parsed.discounts || [])[0];
      if (!disc || disc.code !== "MERRYXMAS5" || disc.amount !== -5) throw new Error("discount not recorded: " + JSON.stringify(parsed.discounts));
      if (!parsed.notes.some(n => /MERRYXMAS5/.test(n) && /-5/.test(n))) throw new Error("discount missing from notes");
      const prices = parsed.lines.map(l => l.unit_price);
      const expectPrices = [6.99, 5.99, 4.99, 10.99, 12.99, 17.99, 29.99, 12.99, 11.99];
      if (JSON.stringify(prices) !== JSON.stringify(expectPrices)) throw new Error("5505 prices shifted: " + prices.join(","));
      if (parsed.lines[0].codes[0] !== "GL29997") throw new Error("line 1 raw code should prefer GL29997");
      const m = matched.lines;
      const expectMatch = ["29997", "28090-D", "37240-D", "PR64-CRUZE-12MWTCC20", "PR640148", "IN64-R50-XMAS24", "IN64-LBWKF40-COLLET", null, "T64-008-4A4R"];
      for (let i = 0; i < 9; i++) {
        if (m[i].matched_car_number !== expectMatch[i]) throw new Error(`5505 line ${i + 1} match ${m[i].matched_car_number} != ${expectMatch[i]}`);
        if (m[i].match_method && m[i].match_method !== "code") throw new Error("match_method must stay code");
      }
      for (const i of [0, 1, 2, 3, 8]) if (m[i].confidence !== 0.85) throw new Error("normalised confidence must be 0.85");
      for (const i of [4, 5, 6]) if (m[i].confidence !== 0.98) throw new Error("exact confidence must stay 0.98");
      if (m[7].matched_car_number !== null) throw new Error("MGTOM045-25 must stay unmatched");
      if (matched.meta.normalised_matches.length < 5) throw new Error("normalised matches not logged");
      if (matched.meta.fallback_lookups.count < 1) throw new Error("fallback lookup count missing");
      continue;
    }

    // Earlier emailed orders and the internal test email: item and match results stay as v6.
    if (JSON.stringify(itemView(parsed.lines)) !== JSON.stringify(itemView(before.parsed.lines))) {
      throw new Error(fx.id + " item lines changed\nGOT " + JSON.stringify(itemView(parsed.lines)) + "\nV6  " + JSON.stringify(itemView(before.parsed.lines)));
    }
    const newMatch = matchView(matched.lines);
    const oldMatch = matchView(before.matched);
    if (JSON.stringify(newMatch) !== JSON.stringify(oldMatch)) {
      throw new Error(fx.id + " matches changed\nGOT " + JSON.stringify(newMatch) + "\nV6  " + JSON.stringify(oldMatch));
    }
    if (fx.id === "order_krw6550") {
      if (parsed.lines.length !== 7) throw new Error("KRW line count changed");
      if (!parsed.lines.slice(1).every(l => /9EN8KJY0D08E/.test(l.raw_name))) throw new Error("KRW inline discount codes regressed");
      if ((parsed.discounts || []).length) throw new Error("KRW inline discounts must not be treated as discount blocks");
    }
  }
  console.log("before/after", JSON.stringify(rows, null, 2));
});

Deno.test("collision safety: two normalised rows stay unmatched", async () => {
  const { db } = makeMockDb(catalogue.releases, catalogue.aliases, freshStats());
  // These shop codes are not exact catalogue hits; each normalises onto two real rows.
  const parsed = {
    kind: "order" as const, shop: null, from_domain: null, order_number: null, order_date: null, currency: null, total: null,
    notes: [] as string[],
    lines: [
      { line_no: 1, raw_name: "LCD wing LCD 64035 GR", qty: 1, unit_price: 10, codes: ["LCD-64035-GR"] },
      { line_no: 2, raw_name: "MAG alt MAG NZ 03", qty: 1, unit_price: 10, codes: ["MAGNZ-03"] },
      { line_no: 3, raw_name: "XCT part XCTT119", qty: 1, unit_price: 10, codes: ["XCTT119"] },
    ],
  };
  const matched = await matchLinesDetailed(parsed, db);
  for (const l of matched.lines) {
    if (l.matched_car_number) throw new Error("collision code matched: " + l.raw_code + " -> " + l.matched_car_number);
  }
  if (matched.meta.fallback_lookups.count !== 3) throw new Error("expected 3 collision fallbacks, got " + matched.meta.fallback_lookups.count);
});

Deno.test("hyphen fallback skipped for short codes and codes without digits", async () => {
  const stats = freshStats();
  const { db } = makeMockDb(catalogue.releases, catalogue.aliases, stats);
  const parsed = {
    kind: "order" as const, shop: null, from_domain: null, order_number: null, order_date: null, currency: null, total: null,
    notes: [] as string[],
    lines: [
      { line_no: 1, raw_name: "short SW1A", qty: 1, unit_price: 1, codes: ["SW1A"] },
      { line_no: 2, raw_name: "letters only ABCDEF", qty: 1, unit_price: 1, codes: ["ABCDEF"] },
    ],
  };
  await matchLinesDetailed(parsed, db);
  if (stats.ilikeCalls !== 0) throw new Error("fallback ran for ineligible codes: " + stats.ilikeCalls);
});

Deno.test("fallback lookups: max 4 in flight and cap 12 per email", async () => {
  const stats = freshStats(40);
  const { db } = makeMockDb(catalogue.releases, catalogue.aliases, stats);
  const lines = Array.from({ length: 15 }, (_, i) => ({
    line_no: i + 1,
    raw_name: "Unmatched part ZZTEST" + String(i + 1).padStart(2, "0"),
    qty: 1,
    unit_price: 1,
    codes: ["ZZTEST" + String(i + 1).padStart(2, "0")],
  }));
  const parsed = {
    kind: "order" as const, shop: null, from_domain: null, order_number: null, order_date: null, currency: null, total: null,
    notes: [] as string[], lines,
  };
  const matched = await matchLinesDetailed(parsed, db);
  if (stats.maxInFlight > 4) throw new Error("concurrency exceeded 4: " + stats.maxInFlight);
  if (stats.ilikeCalls !== 12) throw new Error("expected 12 fallback lookups, got " + stats.ilikeCalls);
  if (matched.meta.fallback_lookups.count !== 12) throw new Error("parse meta count " + matched.meta.fallback_lookups.count);
  if (typeof matched.meta.fallback_lookups.ms !== "number") throw new Error("fallback timing missing");
  if (!matched.notes.some(n => /fallback lookups: 12/.test(n))) throw new Error("fallback count missing from notes");
  const unmatchedTail = matched.lines.slice(12).every(l => !l.matched_car_number);
  if (!unmatchedTail) throw new Error("lines past the 12-lookup cap should stay unmatched");
});

Deno.test("hyphen fallback applies the all-digit brand guard", async () => {
  const { db } = makeMockDb(catalogue.releases, catalogue.aliases, freshStats());
  const noBrand = {
    kind: "order" as const, shop: null, from_domain: null, order_number: null, order_date: null, currency: null, total: null,
    notes: [] as string[],
    lines: [{ line_no: 1, raw_name: "Assorted spare wheel 900640", qty: 1, unit_price: 1, codes: ["900640"] }],
  };
  const blocked = await matchLinesDetailed(noBrand, db);
  if (blocked.lines[0].matched_car_number) throw new Error("all-digit fallback matched without brand word");

  const withBrand = {
    ...noBrand,
    lines: [{ line_no: 1, raw_name: "Greenlight spare wheel 900640", qty: 1, unit_price: 1, codes: ["900640"] }],
  };
  const allowed = await matchLinesDetailed(withBrand, db);
  if (allowed.lines[0].matched_car_number !== "90-0640") throw new Error("all-digit fallback should match when brand word is present");
  if (allowed.lines[0].confidence !== 0.85) throw new Error("normalised confidence must be 0.85");
});

Deno.test("exact all-digit brand-guard miss does not fall through to alias or fallback", async () => {
  const stats = freshStats();
  const { db } = makeMockDb(catalogue.releases, catalogue.aliases, stats);
  const parsed = {
    kind: "order" as const, shop: null, from_domain: null, order_number: null, order_date: null, currency: null, total: null,
    notes: [] as string[],
    lines: [{ line_no: 1, raw_name: "Mystery casting 123456", qty: 1, unit_price: 1, codes: ["123456"] }],
  };
  const matched = await matchLinesDetailed(parsed, db);
  if (matched.lines[0].matched_car_number) throw new Error("brand-guard miss should stay unmatched, got " + matched.lines[0].matched_car_number);
  if (matched.lines[0].match_method) throw new Error("brand-guard miss must not use alias");
  if (stats.ilikeCalls !== 0) throw new Error("brand-guard miss must not run hyphen fallback");
});

Deno.test("discount look-ahead does not swallow a following split item", () => {
  const parsed = parseInvoice({
    subject: "Order #1001 confirmed",
    from: "Shop <sales@gadsbyscollectables.co.uk>",
    text: [
      "Order summary",
      "First car (PR640148) × 1",
      "£12.99",
      "Second car (IN64-R50-XMAS24) × 1",
      "£17.99",
      "Discount",
      "Mini GT Box Protector Type A Standard size",
      "× 1",
      "£12.99",
      "Subtotal",
      "£43.97",
    ].join("\n"),
    html: null,
  });
  if (parsed.lines.length < 3) throw new Error("expected the item after Discount to still parse, got " + parsed.lines.length);
  if (!parsed.lines.some(l => /Box Protector/i.test(l.raw_name))) throw new Error("item after discount was swallowed: " + JSON.stringify(parsed.lines.map(l => l.raw_name)));
  if (parsed.lines.some(l => /^discount$/i.test(l.raw_name))) throw new Error("discount parsed as item");
});

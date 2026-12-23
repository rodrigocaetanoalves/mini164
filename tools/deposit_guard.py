"""Deposit, booking and pre-order reservation guard for the shop price readers (22 December 2026).

Some shops list a car at a deposit instead of its price:
  * ModelKit (PT): a pre-order ("Coming Soon") is listed at the deposit ("sinal", usually 8 to 50 EUR).
    18S1363 Jaguar XJR9 1:18 was read as 20 EUR, the real price is 179,95 EUR.
  * Diecast Silk Road (IN): a product has a small deposit option (99 INR) beside the full price
    ("100% (Rs 100 off)", 1,599 INR), or only the deposit, and "Balance payment" listings sell the rest.
The readers take the cheapest available variant, so the deposit was written as the price.

guard(p) is called from refresh_prices.read_product on every product, from every reader that returns
Shopify-shaped products (Shopify products.json, the WooCommerce Store API, the product page and sitemap
readers). It marks deposit variants unavailable, so they are never priced, and says when the whole
listing is a deposit or a balance payment. Nothing is ever priced from a description or a page: a
deposit listing is skipped, never replaced by a guessed price.

Rules, calibrated on the live lists of 22 December 2026:
  1. Listing: the title is a deposit or balance payment product ("Pre order deposit £15",
     "Balance payment - ..."), or the description says it is the remaining balance of a pre-order.
  2. Listing: the description names a deposit amount ("pagamento de 20€ como sinal", "Deposit - 99",
     "Booking - 199", "deposit of £0.49 taken") and a listed price is that amount, and no known
     full price (compare-at price or the price written in the description) is that same amount.
  3. Listing: the description asks for a deposit or part payment ("sinal", "deposit", "booking",
     "sinal", "reserva") and a listed price is under 80% of the full price. A description that only
     says "no deposit" or a general deposit policy on an in-stock car at full price changes nothing.
  3b. Listing: the description names a full "Price" well above the listed amount and the listing is a
     future arrival (an ETA, or the title or body says pre-order). 303 Exclusive Diecasts lists some
     Spark pre-orders at 200 INR while the description says "Price - 2099 shipped" and an ETA. The
     listed amount is a booking, not the price, so the listing is skipped.
  4. Variant: the variant name says deposit, booking, reservation, sinal or a part share ("50%",
     "30%", "50% PO") and does not say it is the full payment ("100%", "full pay").
  5. Variant: on a product whose options are payment choices (an option or a variant named deposit,
     booking, payment option, or a "100%" / "full pay" variant), a variant under 70% of the dearest
     variant. Scale, size, quantity and colour variants are not payment choices, so they are untouched.
  6. Page check, only for shops that sell deposits (rules 1 to 5 hit at least one of their products):
     an available single-variant listing that the feed does not settle, priced under half the shop's
     typical price, has its product page read. When the page shows the deposit split (a "Deposit" and a
     "Balance" amount, ModelKit's "Sinal: €15,00") and the listed price is the deposit, the listing is
     skipped. At most PAGE_CAP pages per shop, robots.txt first, two seconds apart.
Standard library only.
"""
import html
import re

PAGE_CAP = 150
LOW_SHARE = 1.0        # page check: listed price under the shop median available price
FULL_SHARE = 0.8       # a listed price at or above this share of the full price is a full price
SIBLING_SHARE = 0.7    # payment choice: a variant under this share of the dearest variant is a part payment

_TAG = re.compile(r"<[^>]+>")
_WS = re.compile(r"\s+")


def text_of(markup):
    return html.unescape(_WS.sub(" ", _TAG.sub(" ", markup or ""))).strip()


def _num(s):
    """'1.214,95' -> 1214.95, '1,599' -> 1599, '20.00' -> 20.0, '0.49' -> 0.49."""
    s = (s or "").strip().strip(".,")
    if not s:
        return None
    if "," in s and "." in s:
        if s.rfind(",") > s.rfind("."):
            s = s.replace(".", "").replace(",", ".")
        else:
            s = s.replace(",", "")
    elif "," in s:
        s = s.replace(",", ".") if re.search(r",\d{1,2}$", s) else s.replace(",", "")
    elif re.search(r"\.\d{3}$", s):
        s = s.replace(".", "")
    try:
        return float(s)
    except ValueError:
        return None


_AMT = r"(?:€|£|\$|₹|rs\.?|inr|eur|gbp|usd|hkd)?\s*(\d[\d.,]*)\s*(?:€|£|\$|₹)?"
# a deposit amount named in the description
_DEP_AMT = [
    re.compile(r"pagamento\s+de\s*" + _AMT + r"\s*(?:€\s*)?como\s+sinal", re.I),
    re.compile(r"\b(?:deposit|booking(?:\s+amount)?|token\s+amount|pre[- ]?order\s+amount|advance(?:\s+amount)?|sinal|reservation\s+(?:fee|amount))\s*[-:–]\s*" + _AMT, re.I),
    re.compile(r"\bpre[- ]?order\s*[-:–]\s*" + _AMT + r"\s*\(?\s*non[- ]?refundable", re.I),
    re.compile(r"\b(?:deposit|booking)\s+of\s+" + _AMT + r"(?!\s*%)", re.I),
    re.compile(r"\bsinal\s*:\s*" + _AMT, re.I),
]
# the full price written in the description
_FULL_AMT = [
    re.compile(r"\bPVP\s*:\s*" + _AMT, re.I),
    re.compile(r"pre[çc]o\s+especial\s*:\s*" + _AMT, re.I),
    re.compile(r"\bprice\s*[-:–]\s*" + _AMT, re.I),
]
_DEP_WORD = re.compile(r"\b(sinal|pr[ée][- ]?reserva|deposits?|booking\s+amount|token\s+amount|partial\s+payment|訂金)\b", re.I)
_NO_DEP = re.compile(r"\bno\s+deposit\b|\bwithout\s+(?:a\s+)?deposit\b|\bsem\s+sinal\b", re.I)
_BALANCE_LISTING = re.compile(r"remaining\s+balance\s+for\s+a\s+pre[- ]?order|balance\s+payment\s+for\s+(?:a|your)\s+pre[- ]?order", re.I)
_TITLE_DEP = re.compile(r"^\s*balance\s+payment\b|\b(?:pre[- ]?order|booking|reservation)\s+deposit\b|^\s*deposit\b|\bdeposit\s+only\b|\bbooking\s+(?:fee|amount)\b|\btoken\s+amount\b", re.I)

_FULL_VAR = re.compile(r"\b100\s*%|\bfull\s*pay(?:ment)?\b|付全數|pagamento\s+total", re.I)
_PART_VAR = re.compile(r"deposit|depsoit|booking|reserv|\bsinal\b|\btoken\b|訂金|balance\s+on\s+arrival|\b\d{1,2}(?:[.,]\d+)?\s*%|\b\d{1,3}\s*%\s*po\b", re.I)
_PAY_OPT = re.compile(r"deposit|depsoit|booking|payment|pre[- ]?order\s+amount|訂金", re.I)


def _tags(p):
    t = p.get("tags") or []
    if isinstance(t, str):
        t = [x.strip() for x in t.split(",")]
    return [str(x) for x in t]


def _price(v):
    try:
        x = float(v.get("price"))
        return x if x > 0 else None
    except (TypeError, ValueError):
        return None


def _amounts(regexes, text):
    out = []
    for rx in regexes:
        for m in rx.finditer(text):
            n = _num(m.group(1))
            if n and n > 0:
                out.append(n)
    return out


def listing_reason(p):
    """Why the whole listing is a deposit or balance payment (rules 1 to 3), or None."""
    title = p.get("title") or ""
    if _TITLE_DEP.search(title):
        return "deposit or balance payment listing"
    body = text_of(p.get("body_html"))
    if _BALANCE_LISTING.search(body):
        return "balance payment listing"
    if not body:
        return None
    prices = [x for x in (_price(v) for v in p.get("variants") or []) if x]
    if not prices:
        return None
    full = []
    for v in p.get("variants") or []:
        try:
            c = float(v.get("compare_at_price") or 0)
            if c > 0:
                full.append(c)
        except (TypeError, ValueError):
            pass
    full += _amounts(_FULL_AMT, body)
    top = max(full) if full else None
    deps = _amounts(_DEP_AMT, body)
    for pr in prices:
        if any(abs(pr - d) < 0.011 for d in deps):
            # The listed price is the deposit the description names. It is kept only when a known full price
            # (compare-at or written in the description) is that same amount. When the deposit is close to the
            # full price (10 EUR deposit, PVP 11,95 EUR, special price 10,75 EUR) or above it (10 EUR deposit,
            # PVP 6,95 EUR), the listed price is still the deposit, not the price.
            if not any(abs(pr - f) < 0.011 for f in full):
                return "listed at the deposit named in the description"
    words = _DEP_WORD.search(_NO_DEP.sub(" ", body))
    if words and top and min(prices) < FULL_SHARE * top:
        return "part payment: the description asks for a deposit and the price is well under the full price"
    # 303 Exclusive Diecasts: the Shopify price is a small booking, and the description names the
    # full "Price" and an ETA for that future arrival. A compare-at price is not that named price,
    # and a shop policy that only mentions pre-orders is not an ETA. An in-stock sale stays priced.
    named = _amounts(_FULL_AMT, body)
    named_top = max(named) if named else None
    if re.search(r"\bETA\b", title + " " + body, re.I) and named_top and min(prices) < 0.5 * named_top:
        return "listed under the full price named in the description of a future arrival"
    return None


def variant_flags(p):
    """One flag per variant: True when the variant is a deposit, booking or part payment (rules 4, 5)."""
    vs = p.get("variants") or []
    opts = " ".join(str(o.get("name") or "") for o in p.get("options") or [] if isinstance(o, dict))
    names = [(v.get("title") or "") for v in vs]
    flags = []
    for n in names:
        n2 = n if n.lower() not in ("default title", "default") else ""
        flags.append(bool(n2) and bool(_PART_VAR.search(n2)) and not _FULL_VAR.search(n2))
    pay = bool(_PAY_OPT.search(opts)) or any(_PART_VAR.search(n) for n in names) or \
        (len(vs) > 1 and any(_FULL_VAR.search(n) for n in names))
    if pay and len(vs) > 1:
        pr = [x for x in (_price(v) for v in vs) if x]
        if pr:
            top = max(pr)
            for i, v in enumerate(vs):
                x = _price(v)
                if x and x < SIBLING_SHARE * top and not _FULL_VAR.search(names[i]):
                    flags[i] = True
    return flags


def guard(p):
    """-> (listing_is_deposit, [variant ids that are deposits]). Does not change p."""
    why = listing_reason(p)
    vs = p.get("variants") or []
    if why:
        return True, {v.get("id") for v in vs}
    fl = variant_flags(p)
    bad = {v.get("id") for v, f in zip(vs, fl) if f}
    if bad and len(bad) == len(vs):
        return True, bad
    return False, bad


def shop_sells_deposits(products):
    """True when the shop lists at least one single-variant product at a deposit (or a balance payment).
    Only then can a single-variant deposit be hidden from the feed, so only then are product pages read.
    A shop that only offers deposit variants beside the full price (Driven By, Horizon Diecast) is settled
    by the variant rules and its pages are not read."""
    for p in products:
        if len(p.get("variants") or []) != 1:
            continue
        if listing_reason(p):
            return True
        body = text_of(p.get("body_html"))
        if _amounts(_DEP_AMT, body) or _BALANCE_LISTING.search(body):
            return True
    return False


def page_candidates(products):
    """Available single-variant listings the feed does not settle, priced under half the shop's
    median available price (rule 6)."""
    prices = []
    for p in products:
        for v in p.get("variants") or []:
            x = _price(v)
            if x and v.get("available"):
                prices.append(x)
    if not prices:
        return []
    prices.sort()
    med = prices[len(prices) // 2]
    out = []
    for p in products:
        vs = p.get("variants") or []
        if len(vs) != 1 or not vs[0].get("available"):
            continue
        x = _price(vs[0])
        if not x or x >= LOW_SHARE * med:
            continue
        whole, bad = guard(p)
        if whole or bad:
            continue
        out.append(p)
    # cheapest first: a deposit is among the cheapest listings, so the page cap keeps the likely ones
    out.sort(key=lambda p: _price(p["variants"][0]) or 0)
    return out[:PAGE_CAP]


# Page check: the product page shows the deposit split and the listed price is the deposit.
_PAGE_DEP = [
    re.compile(r"\bdeposit\s*:\s*(?:€|£|\$|₹|rs\.?)?\s*(\d[\d.,]*)", re.I),
    re.compile(r"\bsinal\s*:\s*(?:€|£|\$|₹)?\s*(\d[\d.,]*)", re.I),
    re.compile(r"\bbooking(?:\s+amount)?\s*:\s*(?:€|£|\$|₹|rs\.?)?\s*(\d[\d.,]*)", re.I),
]
_PAGE_FULL = [
    re.compile(r"\bprice\s*:\s*(?:€|£|\$|₹|rs\.?)?\s*(\d[\d.,]*)", re.I),
    re.compile(r"data-price=\"[^\"]*?(\d[\d.,]*)\""),
    re.compile(r"data-balance=\"[^\"]*?(\d[\d.,]*)\""),
]


def page_says_deposit(page_html, price):
    """True when the product's own page shows a deposit equal to the listed price and a higher full price
    or a balance still to pay. Only the product's own block is read, never related products further down."""
    if not page_html or not price:
        return False
    t = html.unescape(page_html)
    # Diecast Silk Road: the product's share block carries data-price, data-deposit and data-balance.
    m = re.search(r'data-brand="[^"]*"\s+data-model="[^"]*"(.{0,800}?)data-url=', t, re.S)
    if m:
        seg = m.group(1)
        dep = re.search(r'data-deposit="([^"]*)"', seg)
        if dep:
            d = _num(re.sub(r"[^\d.,]", "", dep.group(1)))
            if not d or abs(price - d) >= 0.011:
                return False
            full = re.search(r'data-price="([^"]*)"', seg)
            bal = re.search(r'data-balance="([^"]*)"', seg)
            f = _num(re.sub(r"[^\d.,]", "", full.group(1))) if full else None
            b = _num(re.sub(r"[^\d.,]", "", bal.group(1))) if bal else None
            return bool((f and f > price * 1.25) or (b and b > 0))
        return False
    # ModelKit: "Pre-encomenda €35,95 €39,95 Sinal: €15,00" in the product block.
    vis = text_of(re.sub(r"(?is)<(script|style)\b.*?</\1>", " ", t))
    for sm in re.finditer(r"\bsinal\s*:\s*(?:€|£|\$|₹)?\s*(\d[\d.,]*)", vis, re.I):
        d = _num(sm.group(1))
        if not d or abs(price - d) >= 0.011:
            continue
        before = vis[max(0, sm.start() - 160):sm.start()]
        amounts = [_num(x) for pair in re.findall(r"€\s*(\d[\d.,]*)|(\d[\d.,]*)\s*€", before) for x in pair if x]
        if any(a and a > price * 1.25 for a in amounts):
            return True
    return False

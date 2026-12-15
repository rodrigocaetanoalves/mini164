#!/usr/bin/env python3
"""Refresh the Where to buy prices into p/prices.json.

Reads each retailer's public Shopify product list (/products.json, 250 a page, one request
a second, an honest User-Agent) and writes what is in stock now, and at what price.

  python3 tools/refresh_prices.py --catalogue catalogue_publish.txt \
      --seed tools/price_seed.json --prev p/prices.json --out p/prices.json

Rules, in order of importance:
  * Never invent a price. A price is written only when the shop's own list shows the
    product available, as a number, in pounds. Anything else is recorded as "out" with no
    price, and the page shows the shop without a price. No shop is dropped.
  * A shop whose crawl fails, comes back short or returns the wrong currency is written
    as ok:false and the page keeps what it had. It never replaces good rows with nothing.
  * Pre-orders are never written as in stock.
  * Shops behind a bot challenge (Gadsby's) or without a product list (Minicar Specials) are not
    fetched. They are listed with ok:false and the reason.
  * Shops that price in another currency (1-64 Specialist in euros, Mobile Garage HK in US dollars)
    are read in the shop's own currency, which is asked for with Shopify's public currency
    parameter, and converted to pounds with the European Central Bank reference rate for the day
    (api.frankfurter.dev). Each converted row keeps the original amount, the currency, the rate and
    the rate date. If the rate cannot be read, nothing is converted.
Each shop's robots.txt is read first and /products.json is only read when it allows it (and the
shop's Crawl-delay is kept). Requests to one shop are at least two seconds apart, one at a time.
The product title and SKU of every row written are also saved to --titles-out (p/shop_titles.json),
which the nightly price capture stores in market_observations.title. Products with no catalogue
code in their SKU, barcode field or title are skipped and counted, never guessed.
Standard library only, so the GitHub Action needs no install step.
"""
import argparse, datetime, json, os, re, sys, time, urllib.error, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
# >>> LD-109 brand matcher hook (15 Dec 2026): all the logic is in tools/brand_matcher.py
try:
    import brand_matcher
except ImportError:
    brand_matcher = None
# <<< LD-109
import shop_robots

UA = {"User-Agent": "myMINI164-price-check (+https://mymini164.com; support@mymini164.com)",
      "Accept": "application/json"}
DELAY = 2.0          # seconds between two requests to the same shop (never less)
MAX_PAGES = 100      # pages of 250 products read from one list, at most
TITLE_OF = {}        # (host, handle) -> product title, filled while crawling
TITLES = {}          # shop -> {code: [title, sku]} for the rows written
STATS = {}           # shop -> {"products": n, "matched": n, "unmatched": n}
ROBOTS = {}          # host -> robots.txt text
# shop name on the site -> host
SHOPS = {
    "Modelmatic": "modelmatic.uk",
    "Jadlam": ("www.jadlamracingmodels.com", ["minigt", "kaido-house-minigt", "minigt-ayrton-senna-collection", "pop-race", "1-64-diecast"]),
    "AGR Models": "agrmodels.uk",
    "Diecast Model Centre": "diecastmodelcentre.co.uk",
    "KRW Models": "krwmodels.uk",
    "Mini Toy Sensei": "minitoysensei.co.uk",
    "PK Diecast": "pkdiecast.com",
    "Spider-Lily Toys": "spiderlilytoys.co.uk",
}
NOT_FETCHED = {
    "Gadsby's": "the shop answers automated requests with a bot challenge, so it is not checked",
    "Minicar Specials": "the shop has no product list to read, so it is not checked",
}
# shop -> (host, the shop's own currency). Mobile Garage HK prices in US dollars (its meta.json
# says USD), not Hong Kong dollars.
FX_SHOPS = {
    "1-64 Specialist": ("www.1-64specialist.com", "EUR"),
    "Mobile Garage HK": ("www.mobilegaragehk.com", "USD"),
    # >>> world shops (15 Dec 2026, Rodrigo approved 12:18): Driven By (HK, HKD) and Hobbyco (AU, AUD).
    # Hobbyco's whole list is over Shopify's 100 page limit, so only its Diecast Models collection is read.
    # A third entry names the collections to read. MJ Toys is not added: its public prices are trade prices.
    "Driven By": ("drivenby.co", "HKD"),
    "Hobbyco": ("www.hobbyco.com.au", "AUD", ["diecast-models"]),
    # <<< world shops
}
RATES_URL = "https://api.frankfurter.dev/v1/latest?base=GBP&symbols=%s"


def fx_rates(currencies):
    """ECB reference rates, units of each currency per pound. -> (date, {cur: rate}) or (None, {})."""
    try:
        d = get(RATES_URL % ",".join(sorted(currencies)))
        rates = {c: float(d["rates"][c]) for c in currencies}
        if all(v > 0 for v in rates.values()):
            return d["date"], rates
    except Exception as e:
        print("rates FAILED", e, file=sys.stderr)
    return None, {}


def to_gbp(amount, rate):
    return round(amount / rate + 1e-9, 2)
TOKEN = re.compile(r"(?<![A-Z0-9])(MGTS|MGTAC|MGT|KHMG)[ -]?(\d{3,5})(?![0-9])", re.I)
PREORDER = re.compile(r"pre[- ]?order", re.I)


def get(url, tries=4):
    last = None
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=45) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            last = "HTTP %s" % e.code
            if e.code in (400, 401, 403, 404, 410):
                break
        except Exception as e:  # network or JSON trouble: wait and try again
            last = type(e).__name__
        time.sleep(2 * (i + 1))
    raise RuntimeError(last or "failed")


def robots_text(host):
    """robots.txt of a shop. Missing (404 or other 4xx) means no rules; a server error or no answer
    means the shop is not read today (RuntimeError)."""
    if host in ROBOTS:
        return ROBOTS[host]
    try:
        with urllib.request.urlopen(urllib.request.Request("https://%s/robots.txt" % host, headers=UA), timeout=45) as r:
            text = r.read(500000).decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        if 400 <= e.code < 500:
            text = ""
        else:
            raise RuntimeError("robots.txt HTTP %s" % e.code)
    except Exception as e:
        raise RuntimeError("robots.txt unreadable (%s)" % type(e).__name__)
    ROBOTS[host] = text
    time.sleep(DELAY)
    return text


def check_robots(host, path):
    """Returns the delay to keep between requests; raises when robots.txt does not allow the path."""
    text = robots_text(host)
    if not shop_robots.allowed(text, path):
        raise RuntimeError("robots.txt does not allow %s" % path)
    return max(DELAY, shop_robots.crawl_delay(text))


def crawl(host, cache=None, collections=None, currency=None):
    """Every published product, 250 a page. A shop too big to walk whole (Jadlam, over
    the 100 page limit) is read through the named collections instead."""
    out, seen = [], set()
    for coll in (collections or [None]):
        base = "https://%s/%sproducts.json" % (host, "collections/%s/" % coll if coll else "")
        delay = check_robots(host, "/%sproducts.json" % ("collections/%s/" % coll if coll else ""))
        tag = "%s%s%s" % (host, "_" + coll if coll else "", "_" + currency if currency else "")
        page = 1
        while page <= MAX_PAGES:
            cf = cache and os.path.join(cache, "%s_%03d.json" % (tag, page))
            if cf and os.path.exists(cf):
                d = json.load(open(cf))
            else:
                try:
                    d = get("%s?limit=250&page=%d%s" % (base, page, "&currency=" + currency if currency else ""))
                except RuntimeError as e:
                    if page > 1 and str(e) == "HTTP 400":
                        break                      # past the last page the shop is willing to give
                    raise
                if cf:
                    json.dump(d, open(cf, "w"))
                time.sleep(delay)
            ps = d.get("products") or []
            if not ps:
                break
            for p in ps:
                if p.get("id") not in seen:
                    seen.add(p.get("id"))
                    out.append(p)
                    TITLE_OF[(host, p.get("handle") or "")] = (p.get("title") or "").strip()
            page += 1
    return out


def norm(code):
    m = re.fullmatch(r"(MGTS|MGTAC|MGT)(\d+)", code)
    return code


def tokens(text, catalogue):
    found = set()
    for pre, num in TOKEN.findall(text or ""):
        pre = pre.upper()
        width = 5 if pre == "MGT" else (3 if pre == "KHMG" else 4)
        c = pre + num.zfill(width)
        if c in catalogue:
            found.add(c)
    return found


def read_product(p):
    """-> (handle, preorder, [(sku, price, available)])"""
    title = p.get("title") or ""
    tags = p.get("tags") or []
    if isinstance(tags, str):
        tags = [t.strip() for t in tags.split(",")]
    pre = bool(PREORDER.search(title) or any(PREORDER.search(t) for t in tags) or PREORDER.search(p.get("handle") or ""))
    vs = []
    for v in p.get("variants") or []:
        try:
            price = float(v.get("price"))
        except (TypeError, ValueError):
            price = None
        vs.append(((v.get("sku") or "").strip().upper(), price, bool(v.get("available"))))
    return p.get("handle") or "", pre, vs


HWKEY = re.compile(r"^HW\d{2}[A-Z]?-(.+)$")


def best_sku(vs, code):
    """SKU of the variant that gives the price written (the cheapest one in stock)."""
    mine = [v for v in vs if v[0] == code or v[0].startswith(code + "-")] or vs
    live = [v for v in mine if v[2] and v[1] and v[1] > 0]
    return min(live, key=lambda v: v[1])[0] if live else ""


def note_title(shop, host, code, rec, key=None):
    """Keep the shop's own title and SKU for a row that is written, for market_observations.title."""
    h, pre, vs = rec
    title = TITLE_OF.get((host, h), "")
    if title:
        TITLES.setdefault(shop, {})[code] = [title[:200], best_sku(vs, key or code)]


def count_matched(shop, products, recs_lists):
    """Products whose SKU, barcode field or title carries a catalogue code, against the rest."""
    handles = {r[0] for recs in recs_lists for r in recs}
    n = len(products)
    STATS[shop] = {"products": n, "matched": min(n, len(handles)), "unmatched": max(0, n - len(handles))}


def best(vs, code):
    # a shop often sells one car as two packagings (MGT01169 and MGT01169-BL): the cheapest one
    # that is in stock is the "from" price
    mine = [v for v in vs if v[0] == code or v[0].startswith(code + "-")] or vs
    live = [v for v in mine if v[2] and v[1] and v[1] > 0]
    return min(v[1] for v in live) if live else None


# >>> world shops (15 Dec 2026)
WORLD_BRAND_CHECK = {"Driven By", "Hobbyco"}
BRAND_OF = {}
BRAND_ALIAS = {"hj64": "hobby japan", "hjd": "hobby japan", "oxford": "oxford diecast", "kokusai boeki": "ixo models",
               "sparky": "spark", "spark model": "spark", "spark models": "spark", "bbr models": "bbr",
               "tsm model": "tsm", "looksmart models": "looksmart", "kaido house x mini gt": "mini gt"}


def drop_brand_conflicts(shop, products, catalogue, by_sku, by_token):
    """Drop a matched code when the shop product that carries it names another brand."""
    if not BRAND_OF:
        path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "catalogue_publish.txt")
        for ln in open(path, encoding="utf-8"):
            parts = ln.rstrip(chr(10)).split("|")
            if parts[0]:
                BRAND_OF[parts[0]] = (parts + [""] * 4)[2]
    brands = set()
    for b in BRAND_OF.values():
        for part in (b or "").split(";"):
            part = part.strip().lower()
            if len(part) >= 3 and part != "other":
                brands.add(part)

    def named(text):
        t = (text or "").lower()
        if t.strip() in BRAND_ALIAS:
            return {BRAND_ALIAS[t.strip()]}
        return {b for b in brands if re.search(r"(?<![a-z0-9])" + re.escape(b) + r"(?![a-z0-9])", t)}

    where = {}
    for p in products:
        where[p.get("handle") or ""] = p
    dropped = []
    for table in (by_sku, by_token):
        for code in list(table):
            keep = []
            want = {b.strip().lower() for b in (BRAND_OF.get(code) or "").split(";") if b.strip()}
            for rec in table[code]:
                p = where.get(rec[0]) or {}
                says = named(p.get("vendor")) | named(p.get("title"))
                if want and says and not (says & want) and not any(a in b or b in a for a in says for b in want):
                    dropped.append((code, (p.get("title") or "")[:70], p.get("vendor"), BRAND_OF.get(code)))
                else:
                    keep.append(rec)
            if keep:
                table[code] = keep
            else:
                del table[code]
    for d in dropped:
        print("  %s: doubtful, not written: %s | %s | vendor %s | catalogue brand %s" % ((shop,) + d))
    return len(dropped)
# <<< world shops

def read_shop(shop, host, currency, catalogue, seed, prev, today, cache, orig_of, collections=None):
    """Crawl one foreign-currency shop and sort its rows into in stock and not in stock.
    orig_of(price, url) makes the stored row. Returns (entry, stats) or (None, why)."""
    old = prev.get("shops", {}).get(shop, {})
    known = dict(seed.get(shop, {}))
    for c, row in (old.get("in") or {}).items():
        known[c] = row[1]
    for c, url in (old.get("out") or {}).items():
        known.setdefault(c, url)
    try:
        products = crawl(host, cache, collections, currency)
    except Exception as e:
        return None, "the crawl failed (%s)" % e
    minimum = max(30, int(0.5 * old.get("products", 0)))
    if len(products) < minimum:
        return None, "the product list came back short (%d)" % len(products)
    by_handle, by_sku, by_token, by_raw = {}, {}, {}, {}

    def add(table, key, rec):
        lst = table.setdefault(key, [])
        if rec not in lst:
            lst.append(rec)

    for p in products:
        h, pre, vs = read_product(p)
        rec = (h, pre, vs)
        by_handle[h] = rec
        for sku, _, _ in vs:
            if not sku:
                continue
            by_raw.setdefault(sku, rec)
            if sku in catalogue:
                add(by_sku, sku, rec)
            m = re.match(r"^((?:MGTS|MGTAC|MGT|KHMG)\d+)(?:-[A-Z0-9]+)?$", sku)
            if m and m.group(1) in catalogue:
                add(by_sku, m.group(1), rec)      # MGT00321-R is the shop's SKU for MGT00321
        for c in tokens((p.get("title") or "") + " " + h + " " + " ".join(s for s, _, _ in vs), catalogue):
            add(by_token, c, rec)
    # >>> LD-109 brand matcher hook
    if brand_matcher:
        brand_matcher.apply(shop, products, catalogue, by_handle, by_sku, by_token, single=False)
    # <<< LD-109
    # >>> world shops (15 Dec 2026): doubtful matches are never written for the new shops. A code whose
    # product names a different brand in its vendor or title (Hobbyco SKU COKE059 is an Inno64 car, the
    # catalogue code COKE059 is a Tiny car) is dropped. Only Driven By and Hobbyco are checked.
    if shop in WORLD_BRAND_CHECK:
        drop_brand_conflicts(shop, products, catalogue, by_sku, by_token)
    # <<< world shops
    url_of = lambda h: "https://%s/products/%s" % (host, h)
    ins, outs = {}, {}
    stats = {"in": 0, "sold_out": 0, "not_listed": 0, "new": 0}

    def pick(recs, code, key):
        """Several products can carry one code (RHD and LHD, blister and box): the cheapest in stock."""
        best_one = None
        for rec in recs:
            h, pre, vs = rec
            price = None if pre else best(vs, key or code)
            if price is not None and (best_one is None or price < best_one[0]):
                best_one = (price, rec)
        return best_one or (None, recs[0])

    def decide(code, recs, was_known=True, key=None):
        price, rec = pick(recs, code, key)
        if price is not None:
            ins[code] = orig_of(price, url_of(rec[0]))
            note_title(shop, host, code, rec, key)
            outs.pop(code, None)
            stats["in" if was_known else "new"] += 1
        elif was_known and code not in ins:
            outs[code] = url_of(rec[0])
            stats["sold_out"] += 1

    for code, url in known.items():
        m = re.search(r"/products/([^/?#]+)", url or "")
        recs = [by_handle[m.group(1)]] if m and m.group(1) in by_handle else None
        if recs is None:
            recs = by_sku.get(code)
        if recs is None and len(by_token.get(code, [])) == 1:
            recs = by_token[code]
        key = None
        hw = HWKEY.match(code)
        if recs is None and hw:
            key = hw.group(1)
            recs = [by_raw[key]] if key in by_raw else None
        if recs is None:
            outs[code] = url
            stats["not_listed"] += 1
        else:
            decide(code, recs, True, key)
    for code, recs in by_sku.items():
        if code not in known:
            decide(code, recs, False)
    for code, recs in by_token.items():
        if code not in known and code not in by_sku and len(recs) == 1:
            decide(code, recs, False)
    count_matched(shop, products, list(by_sku.values()) + list(by_token.values()))
    entry = {"ok": True, "checked": today, "products": len(products),
             "in": dict(sorted(ins.items())), "out": dict(sorted(outs.items()))}
    return entry, stats


def fx_refresh(a, catalogue, seed, prev, today, result):
    todo = {s: v for s, v in FX_SHOPS.items() if not a.only or a.only == s}
    if a.only:
        for s in FX_SHOPS:
            if s != a.only and s in prev.get("shops", {}):
                result["shops"][s] = prev["shops"][s]
    if not todo:
        for s in FX_SHOPS:
            if s in prev.get("shops", {}):
                result["shops"][s] = prev["shops"][s]
        return
    rate_date, rates = fx_rates({v[1] for v in todo.values()})
    for shop, spec in todo.items():
        host, cur = spec[0], spec[1]
        collections = spec[2] if len(spec) > 2 else None
        old = prev.get("shops", {}).get(shop, {})
        rate = rates.get(cur)
        entry, info = (None, "the exchange rate could not be read")
        if rate:
            entry, info = read_shop(shop, host, cur, catalogue, seed, prev, today, a.cache,
                                    lambda price, url: [to_gbp(price, rate), url, round(price, 2)], collections)
        if entry is not None:
            entry.update({"fx": True, "currency": cur, "rate": rate, "rate_date": rate_date,
                          "rate_source": "ECB reference rate via frankfurter.dev"})
            result["shops"][shop] = entry
            print("%-22s %5d products | listed before: %4d priced now, %4d sold out, %4d not listed | %4d newly found in stock | %s, %.4f per GBP (%s)"
                  % (shop, entry["products"], info["in"], info["sold_out"], info["not_listed"], info["new"], cur, rate, rate_date))
            continue
        # Not read today. Keep the rows from the last good read, converted again with today's
        # rate when there is one, and keep the date the shop itself was last read.
        print(shop, "NOT READ:", info, file=sys.stderr)
        kept = {"ok": False, "fx": True, "currency": cur, "why": info}
        if old.get("ok") and old.get("fx") or (old.get("fx") and old.get("in") and old.get("checked")):
            kept["checked"] = old.get("checked")
            kept["out"] = old.get("out", {})
            kept["stale"] = True
            if rate:
                kept["in"] = {c: [to_gbp(v[2], rate), v[1], v[2]] for c, v in old.get("in", {}).items() if len(v) > 2}
                kept.update({"rate": rate, "rate_date": rate_date, "rate_source": "ECB reference rate via frankfurter.dev"})
            else:
                kept["in"] = old.get("in", {})
                kept.update({"rate": old.get("rate"), "rate_date": old.get("rate_date")})
        else:
            # never read by this refresh: the rows baked into the page stay as they are
            kept["fx"] = False
            kept["asof"] = old.get("asof") or seed.get("_asof", {}).get(shop)
        result["shops"][shop] = kept


# ---- Mach Run (WooCommerce) --------------------------------------------------
MACHRUN_CATEGORY = 46   # product-category/model-cars/mini-gt
MR_MAKES = r'(porsche|datsun|nissan|skyline|ferrari|mclaren|lamborghini|ford|bmw|toyota|mazda|honda|mercedes|maybach|lancia|pagani|bentley|bugatti|ruf|chevrolet|audi|land rover|acura)'


def machrun_fetch():
    """The public WooCommerce Store API, 100 a page, one request every two seconds, if robots.txt allows."""
    delay = check_robots("mach-run.co.uk", "/wp-json/wc/store/v1/products")
    out, page = [], 1
    while page <= 30:
        d = get("https://mach-run.co.uk/wp-json/wc/store/v1/products?category=%d&per_page=100&page=%d" % (MACHRUN_CATEGORY, page))
        time.sleep(delay)
        if not isinstance(d, list) or not d:
            break
        out.extend(d)
        if len(d) < 100:
            break
        page += 1
    return out


def machrun_families(catalogue):
    fam = {}
    for c in catalogue:
        m = re.match(r"^(MGT|KHMG)(\d+)(?:-.*)?$", c)
        if m:
            fam.setdefault((m.group(1), int(m.group(2))), []).append(c)
    return fam


def machrun_refresh(a, catalogue, marques, prev, today, result):
    import html as _html
    shop = "Mach Run"
    if a.only and a.only != shop:
        if shop in prev.get("shops", {}):
            result["shops"][shop] = prev["shops"][shop]
        return
    old = prev.get("shops", {}).get(shop, {})
    products, why = None, ""
    try:
        products = machrun_fetch()
    except Exception as e:
        why = "the crawl failed (%s)" % e
    if products is None or len(products) < max(30, int(0.5 * old.get("products", 0))):
        if products is not None:
            why = "the product list came back short (%d)" % len(products)
        kept = {"ok": False, "why": why}
        if old.get("ok"):
            kept.update({"stale": True, "checked": old.get("checked"), "in": old.get("in", {}), "out": old.get("out", {})})
        result["shops"][shop] = kept
        print(shop, "NOT READ:", why, file=sys.stderr)
        return
    fam = machrun_families(catalogue)

    def resolve(prefix, n):
        ks = fam.get((prefix, int(n)), [])
        if len(ks) == 1:
            return ks[0]
        base = [k for k in ks if "-" not in k]
        return base[0] if len(base) == 1 else None

    def match(name, sku=""):
        t = _html.unescape(name).replace("\n", " ")
        both = t + " " + (sku or "")
        kaido = bool(re.search(r"kaido", both, re.I))
        pre0 = "KHMG" if kaido else "MGT"
        ex = [(m.group(1).upper(), m.group(2)) for m in re.finditer(r"\b(KHMG|MGT)\s?0*(\d{1,5})(?:-[A-Z0-9]+)?\b", both, re.I)]
        if ex:
            nums = ex
        else:
            t2 = re.sub(r"\b1[:/]64\b", " ", t)
            t2 = re.sub(r"\b(19|20)\d{2}\b", " ", t2)
            t2 = re.sub(r"\b\d+\s+of\s+\d+\b", " ", t2, flags=re.I)
            plain, hashed, lead_hash = [], [], None
            for m in re.finditer(r"(?<![\w.])(no\.\s?|#\s?)?(\d{1,5})(?![\d])", t2, re.I):
                n = m.group(2)
                tag = (m.group(1) or "").lower()
                before = t2[:m.start()].rstrip()
                after = t2[m.end():]
                if re.search(r"[a-z]\d{1,3}$", t2[max(0, m.start() - 3):m.end()], re.I) and len(n) <= 3 and re.search(r"[a-z]$", before, re.I):
                    continue
                if re.search(r"\b(ver|version|type)\.?\s*$", before, re.I):
                    continue
                if n in ("911", "992", "510", "2000", "680") and re.search(MR_MAKES + r"\W*$", before, re.I):
                    continue
                if n in ("35", "2000") and re.match(r"\s*(gt|gtr)\b", after, re.I):
                    continue
                if tag.startswith("#"):
                    if re.search(r"mini\s*gt\W*$", before, re.I) or re.match(r"\s*[-–:]?\s*mini\s*gt", after, re.I):
                        plain.append(n)
                    else:
                        hashed.append(n)
                        if m.start() == 0:
                            lead_hash = n
                else:
                    plain.append(n)
            pick = plain if plain else (hashed if len(hashed) == 1 else [])
            if lead_hash and not any(resolve(pre0, n) for n in plain):
                pick = [lead_hash]
            nums = [(pre0, n) for n in pick]
        hit = []
        for pre, n in nums:
            c = resolve(pre, n)
            if c and c not in hit:
                hit.append(c)
        if len(hit) > 1 and re.match(r"^\s*(mini\s*gt\s*)?(#|no\.)?\s*\d", t, re.I):
            lead = re.match(r"^\s*(?:mini\s*gt\s*)?(?:#|no\.)?\s*(\d{1,5})", t, re.I)
            lc = resolve(pre0, lead.group(1)) if lead else None
            if lc in hit:
                hit = [lc]
        if len(hit) > 1:
            tail = re.search(r"(?<![\w.])(\d{1,5})\s*$", t.strip())
            tc = resolve(pre0, tail.group(1)) if tail else None
            if tc in hit:
                hit = [tc]
        if len(hit) > 1:
            mk = [c for c in hit if marques.get(c) and marques[c].lower() != "other" and re.search(r"\b" + re.escape(marques[c]) + r"\b", t, re.I)]
            if len(mk) == 1:
                hit = mk
        if len(hit) == 1:
            mk = marques.get(hit[0])
            if mk and mk.lower() != "other" and not any(re.search(re.escape(w), t, re.I) for w in mk.split("-") if len(w) > 2) and not (mk == "Datsun" and kaido):
                return None
        return hit[0] if len(hit) == 1 else None

    ins, matched, unmatched, skipped = {}, 0, 0, 0
    for p in products:
        prices = p.get("prices") or {}
        if (prices.get("currency_code") or "GBP") != "GBP":
            skipped += 1
            continue
        text = " ".join([p.get("name") or "", p.get("slug") or "", (p.get("stock_availability") or {}).get("text") or ""])
        pre = bool(PREORDER.search(text)) or bool(p.get("is_on_backorder"))
        code = match(p.get("name") or "", p.get("sku") or "")
        if not code:
            unmatched += 1
            continue
        matched += 1
        if pre or not p.get("is_in_stock") or not p.get("is_purchasable", True):
            continue
        try:
            price = int(prices.get("price")) / (10 ** int(prices.get("currency_minor_unit", 2)))
        except (TypeError, ValueError):
            continue
        if price <= 0:
            continue
        url = p.get("permalink")
        if code not in ins or price < ins[code][0]:
            ins[code] = [round(price, 2), url]
            TITLES.setdefault(shop, {})[code] = [_html.unescape(p.get("name") or "")[:200], (p.get("sku") or "").strip().upper()]
    outs = {}
    for c, row in (old.get("in") or {}).items():
        if c not in ins:
            outs[c] = row[1]
    for c, url in (old.get("out") or {}).items():
        if c not in ins:
            outs.setdefault(c, url)
    STATS[shop] = {"products": len(products), "matched": matched, "unmatched": unmatched}
    result["shops"][shop] = {"ok": True, "checked": today, "products": len(products),
                             "in": dict(sorted(ins.items())), "out": dict(sorted(outs.items()))}
    print("%-22s %5d products | %4d matched a catalogue car | %4d in stock and priced | %4d not matched | %4d skipped"
          % (shop, len(products), matched, len(ins), unmatched, skipped))


def main():

    ap = argparse.ArgumentParser()
    ap.add_argument("--catalogue", required=True)
    ap.add_argument("--seed", required=True)
    ap.add_argument("--prev")
    ap.add_argument("--out", required=True)
    ap.add_argument("--cache")
    ap.add_argument("--only")
    ap.add_argument("--titles-out", help="write each written row's shop title and SKU here (p/shop_titles.json)")
    a = ap.parse_args()
    if a.cache:
        os.makedirs(a.cache, exist_ok=True)
    catalogue = {ln.split("|", 1)[0] for ln in open(a.catalogue, encoding="utf-8") if ln.strip()}
    marques = {ln.split("|", 1)[0]: (ln.rstrip("\n").split("|") + [""] * 4)[3] for ln in open(a.catalogue, encoding="utf-8") if ln.strip()}
    seed = json.load(open(a.seed))                       # shop -> {code: url}
    prev = json.load(open(a.prev)) if a.prev and os.path.exists(a.prev) else {"shops": {}}
    now = datetime.datetime.now(datetime.timezone.utc)
    today = now.strftime("%Y-%m-%d")
    result = {"v": 1, "updated": now.strftime("%Y-%m-%dT%H:%M:%SZ"), "shops": {}}
    for shop, why in NOT_FETCHED.items():
        old = prev.get("shops", {}).get(shop, {})
        result["shops"][shop] = {"ok": False, "why": why, "asof": old.get("asof") or seed.get("_asof", {}).get(shop)}
    for shop, spec in SHOPS.items():
        host, collections = spec if isinstance(spec, tuple) else (spec, None)
        if a.only and a.only != shop:
            if shop in prev.get("shops", {}):
                result["shops"][shop] = prev["shops"][shop]
            continue
        old = prev.get("shops", {}).get(shop, {})
        known = dict(seed.get(shop, {}))
        for c, row in (old.get("in") or {}).items():
            known[c] = row[1]
        for c, url in (old.get("out") or {}).items():
            known.setdefault(c, url)
        try:
            products = crawl(host, a.cache, collections)
        except Exception as e:
            result["shops"][shop] = {"ok": False, "why": "the crawl failed (%s)" % e, "asof": old.get("checked") or old.get("asof")}
            print(shop, "FAILED", e, file=sys.stderr)
            continue
        minimum = max(30, int(0.5 * old.get("products", 0)))
        if len(products) < minimum:
            result["shops"][shop] = {"ok": False, "why": "the product list came back short (%d)" % len(products), "asof": old.get("checked") or old.get("asof")}
            print(shop, "SHORT", len(products), file=sys.stderr)
            continue
        by_handle, by_sku, by_token, by_raw = {}, {}, {}, {}
        cur_ok = True
        for p in products:
            h, pre, vs = read_product(p)
            rec = (h, pre, vs)
            by_handle[h] = rec
            for sku, _, _ in vs:
                if sku:
                    by_raw.setdefault(sku, rec)
                if sku in catalogue:
                    by_sku.setdefault(sku, rec)
            for c in tokens((p.get("title") or "") + " " + h + " " + " ".join(s for s, _, _ in vs), catalogue):
                by_token.setdefault(c, []).append(rec)
        # >>> LD-109 brand matcher hook
        if brand_matcher:
            brand_matcher.apply(shop, products, catalogue, by_handle, by_sku, by_token, single=True)
        # <<< LD-109
        url_of = lambda h: "https://%s/products/%s" % (host, h)
        ins, outs = {}, {}
        stats = {"in": 0, "sold_out": 0, "not_listed": 0, "new": 0}
        def decide(code, rec, was_known=True, key=None):
            h, pre, vs = rec
            price = None if pre else best(vs, key or code)
            if price is not None:
                ins[code] = [round(price, 2), url_of(h)]
                note_title(shop, host, code, rec, key)
                outs.pop(code, None)
                stats["in" if was_known else "new"] += 1
            elif was_known and code not in ins:
                outs[code] = url_of(h)          # a shop we listed, now without it in stock
                stats["sold_out"] += 1
        for code, url in known.items():
            m = re.search(r"/products/([^/?#]+)", url or "")
            rec = by_handle.get(m.group(1)) if m else None
            if rec is None:
                rec = by_sku.get(code)
            if rec is None and len(by_token.get(code, [])) == 1:
                rec = by_token[code][0]
            key = None
            hw = HWKEY.match(code)
            if rec is None and hw:
                key = hw.group(1)            # Hot Wheels: HW23-HKB89 is the shop's HKB89
                rec = by_raw.get(key)
            if rec is None:
                outs[code] = url            # not listed any more: keep the shop, no price
                stats["not_listed"] += 1
            else:
                decide(code, rec, True, key)
        for code, rec in by_sku.items():
            if code not in known:
                decide(code, rec, False)
        for code, recs in by_token.items():
            if code not in known and code not in by_sku and len(recs) == 1:
                decide(code, recs[0], False)
        count_matched(shop, products, [[r] for r in by_sku.values()] + list(by_token.values()))
        result["shops"][shop] = {"ok": True, "checked": today, "products": len(products),
                                 "in": dict(sorted(ins.items())), "out": dict(sorted(outs.items()))}
        print("%-22s %5d products | listed before: %4d priced now, %4d sold out, %4d not listed | %4d newly found in stock"
              % (shop, len(products), stats["in"], stats["sold_out"], stats["not_listed"], stats["new"]))
    fx_refresh(a, catalogue, seed, prev, today, result)

    machrun_refresh(a, catalogue, marques, prev, today, result)

    if a.titles_out:
        fresh = {s: TITLES.get(s, {}) for s, v in result["shops"].items() if v.get("ok") and not v.get("stale") and v.get("checked") == today}
        tt = {"v": 1, "updated": result["updated"], "shops": fresh,
              "stats": {s: STATS[s] for s in fresh if s in STATS}}
        with open(a.titles_out + ".tmp", "w") as f:
            json.dump(tt, f, separators=(",", ":"), ensure_ascii=False)
        os.replace(a.titles_out + ".tmp", a.titles_out)
        for s, st in sorted(tt["stats"].items()):
            print("  %-22s titles kept: %4d | products %5d, with a catalogue code %5d, skipped (no code) %5d"
                  % (s, len(fresh[s]), st["products"], st["matched"], st["unmatched"]))
    tmp = a.out + ".tmp"
    with open(tmp, "w") as f:
        json.dump(result, f, separators=(",", ":"), ensure_ascii=False)
    os.replace(tmp, a.out)
    if not any(v.get("ok") for v in result["shops"].values()):
        print("no shop could be read", file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main()

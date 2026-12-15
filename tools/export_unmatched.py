"""Leads for the catalogue: in-stock shop listings the matcher could not place, and doubtful ones.

    python3 tools/export_unmatched.py --cache DIR --out handover/UNMATCHED_LISTINGS_20261215.csv \
        --summary handover/UNMATCHED_LISTINGS_20261215_SUMMARY.md [--prev p/prices.json]

DIR holds the shops' public product lists as saved by refresh_prices.py --cache (files named
<host>_<page>.json, <host>_<collection>_<page>.json or <host>_<currency>_<page>.json). Nothing is
downloaded and nothing is written to prices or to the database: this is a read-only export.

A listing is left out when it is out of stock or a pre-order, when its title, tags, variant or
description says damaged, B-stock, pre-owned, pack or set, and when the matcher placed it.
"doubtful" means the brand matcher found a possible catalogue car but was not sure; it is never
priced. Everything else not placed is "unmatched". Standard library only.
"""
import argparse, collections, csv, glob, html, json, os, re, sys, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import refresh_prices as rp          # noqa: E402
import brand_matcher as bm           # noqa: E402
import listing_tags                  # noqa: E402

SHOP_CURRENCY = {"1-64 Specialist": "EUR", "Mobile Garage HK": "USD", "Driven By": "HKD", "Hobbyco": "AUD"}
SHOP_HOST = {}
CONDITION = re.compile(r"creased|b-?stock|\bloose\b|\bused\b|second ?hand|dented|no box|blister protector|protector|imperfect|faulty", re.I)
PACK = re.compile(r"\b(\d+\s?-?pack|set of|case\b|bundle|combo|assort)", re.I)
COLUMNS = ["brand_guess", "status", "shop", "country", "title", "sku", "price", "currency", "product_url", "image_url"]


def shops():
    """shop -> (host, collections, currency) for every Shopify shop the daily read uses."""
    out = {}
    for s, spec in rp.SHOPS.items():
        host, colls = spec if isinstance(spec, tuple) else (spec, None)
        out[s] = (host, colls, None)
    for s, spec in rp.FX_SHOPS.items():
        out[s] = (spec[0], spec[2] if len(spec) > 2 else None, spec[1])
    return out


def load_cache(cache, host, colls, currency):
    products, seen = [], set()
    for coll in (colls or [None]):
        tag = "%s%s%s" % (host, "_" + coll if coll else "", "_" + currency if currency else "")
        files = sorted(glob.glob(os.path.join(cache, "%s_[0-9][0-9][0-9].json" % tag)))
        if not files and coll is None:      # a saved copy may not carry the currency in its name
            files = sorted(glob.glob(os.path.join(cache, "%s_[0-9][0-9][0-9].json" % host)))
        if not files and coll:              # or the collection name
            files = sorted(glob.glob(os.path.join(cache, "%s_%s_[0-9][0-9][0-9].json" % (host, coll))))
        for f in files:
            for p in json.load(open(f)).get("products", []):
                if p.get("id") not in seen:
                    seen.add(p.get("id"))
                    products.append(p)
    return products


def tags_of(p):
    t = p.get("tags") or []
    return [x.strip() for x in t.split(",")] if isinstance(t, str) else list(t)


def known_handles(shop, seed, prev):
    hs = set()
    for url in list((seed.get(shop) or {}).values()) + \
            [r[1] for r in ((prev.get("shops", {}).get(shop, {}) or {}).get("in") or {}).values()] + \
            list(((prev.get("shops", {}).get(shop, {}) or {}).get("out") or {}).values()):
        m = re.search(r"/products/([^/?#]+)", url or "")
        if m:
            hs.add(m.group(1))
    return hs


def brand_guess(p, res):
    if res and res.get("brand") in bm.ENABLED:
        return res["brand"]
    g = bm.product_brand(p)
    if g and g != "other":
        return g
    v = (p.get("vendor") or "").strip()
    return v if v and v.lower() not in ("pk diecast", "unbranded", "default") else "Unknown"


def special(p):
    """True when the listing is damaged, B-stock, pre-owned, a pack or a set."""
    title = p.get("title") or ""
    vnames = " ".join((v.get("title") or "") for v in (p.get("variants") or []))
    flags = listing_tags.desc_flags(p.get("body_html"))
    if listing_tags.classify(title, vnames if len(p.get("variants") or []) == 1 else "", flags) != "normal":
        return True
    blob = " ".join([title, " ".join(tags_of(p)), vnames])
    return bool(CONDITION.search(blob) or PACK.search(title) or bm.CONDITION.search(blob) or bm.MULTI.search(title))


def in_stock(p):
    h, pre, vs = rp.read_product(p)
    return (not pre) and any(v[2] and v[1] and v[1] > 0 for v in vs)


def price_of(p):
    live = [float(v["price"]) for v in p.get("variants") or [] if v.get("available") and v.get("price") and float(v["price"]) > 0]
    return min(live) if live else None


def analyse(shop, products, catalogue, seed, prev, single, world_check):
    """-> list of row dicts for one shop, and counters."""
    by_handle, by_sku, by_token, by_raw = {}, {}, {}, {}

    def add(table, key, rec):
        if single:
            table.setdefault(key, rec)
        else:
            lst = table.setdefault(key, [])
            if rec not in lst:
                lst.append(rec)

    for p in products:
        h, pre, vs = rp.read_product(p)
        rec = (h, pre, vs)
        by_handle[h] = rec
        for sku in (x[0] for x in vs):
            if not sku:
                continue
            by_raw.setdefault(sku, rec)
            if sku in catalogue:
                add(by_sku, sku, rec)
            m = re.match(r"^((?:MGTS|MGTAC|MGT|KHMG)\d+)(?:-[A-Z0-9]+)?$", sku)
            if m and m.group(1) in catalogue:
                add(by_sku, m.group(1), rec)
        for c in rp.tokens((p.get("title") or "") + " " + h + " " + " ".join(x[0] for x in vs), catalogue):
            add(by_token, c, rec)
    bm.apply(shop, products, catalogue, by_handle, by_sku, by_token, single=single)
    if world_check and hasattr(rp, "drop_brand_conflicts"):
        rp.drop_brand_conflicts(shop, products, catalogue, by_sku, by_token)

    matched = set()
    for table in (by_sku, by_token):
        for v in table.values():
            for r in (v if isinstance(v, list) else [v]):
                matched.add(r[0])
    # codes the shop already lists from an earlier run are found again by their product address
    kh = known_handles(shop, seed, prev)
    matched |= {h for h in by_handle if h in kh}
    # Hot Wheels keys: HW23-HKB89 is the shop's HKB89
    for c in list(((prev.get("shops", {}).get(shop, {}) or {}).get("in") or {})) + list(seed.get(shop) or {}):
        hw = rp.HWKEY.match(c)
        if hw and hw.group(1) in by_raw:
            matched.add(by_raw[hw.group(1)][0])

    rows, counts = [], collections.Counter()
    for p in products:
        h = p.get("handle") or ""
        res = MATCHER.classify(p) if MATCHER else None
        counts["products"] += 1
        if h in matched:
            counts["placed"] += 1
            continue
        if not in_stock(p):
            counts["not in stock or pre-order"] += 1
            continue
        if special(p):
            counts["condition or pack"] += 1
            continue
        status = "doubtful" if res and res["status"] == "doubtful" else "unmatched"
        counts[status] += 1
        vs = p.get("variants") or []
        sku = next(((v.get("sku") or "").strip() for v in vs if (v.get("sku") or "").strip()), "")
        img = ((p.get("images") or [{}])[0] or {}).get("src", "")
        host = SHOP_HOST[shop]
        rows.append({"brand_guess": brand_guess(p, res), "status": status, "shop": shop,
                     "country": rp.SHOP_COUNTRY.get(shop, ""), "title": html.unescape(p.get("title") or "").strip(),
                     "sku": sku, "price": "%.2f" % price_of(p), "currency": SHOP_CURRENCY.get(shop, "GBP"),
                     "product_url": "https://%s/products/%s" % (host, h), "image_url": img})
    return rows, counts


MATCHER = None


def write(rows, out):
    rows.sort(key=lambda r: (r["brand_guess"].lower(), r["status"] != "unmatched", r["shop"], r["title"].lower()))
    with open(out + ".tmp", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=COLUMNS)
        w.writeheader()
        w.writerows(rows)
    os.replace(out + ".tmp", out)


def summary(rows, per_shop, path, source_note):
    by_brand = collections.defaultdict(collections.Counter)
    by_shop = collections.defaultdict(collections.Counter)
    for r in rows:
        by_brand[r["brand_guess"]][r["status"]] += 1
        by_shop[r["shop"]][r["status"]] += 1
    tot = collections.Counter(r["status"] for r in rows)
    L = ["# Unmatched and doubtful shop listings, 15 December 2026", "",
         "Leads only, for the catalogue session. Nothing here is priced. " + source_note, "",
         "Totals: %d rows, %d unmatched, %d doubtful." % (len(rows), tot["unmatched"], tot["doubtful"]), "",
         "Left out: listings that are out of stock or pre-order, and damaged, B-stock, pre-owned, pack or set listings.", "",
         "## Per brand", "", "| Brand guess | Unmatched | Doubtful | Total |", "|---|---|---|---|"]
    for b, c in sorted(by_brand.items(), key=lambda x: (-sum(x[1].values()), x[0].lower())):
        L.append("| %s | %d | %d | %d |" % (b, c["unmatched"], c["doubtful"], sum(c.values())))
    L += ["", "## Per shop", "", "| Shop | Country | Products read | Placed | Not in stock or pre-order | Condition or pack | Unmatched | Doubtful |", "|---|---|---|---|---|---|---|---|"]
    for s, c in per_shop.items():
        L.append("| %s | %s | %d | %d | %d | %d | %d | %d |" % (s, rp.SHOP_COUNTRY.get(s, ""), c["products"], c["placed"],
                 c["not in stock or pre-order"], c["condition or pack"], by_shop[s]["unmatched"], by_shop[s]["doubtful"]))
    L += ["", "Columns of the CSV: " + ", ".join(COLUMNS) + ". Sorted by brand_guess, then unmatched before doubtful.", ""]
    open(path, "w", encoding="utf-8").write("\n".join(L))


def main():
    global MATCHER
    ap = argparse.ArgumentParser()
    ap.add_argument("--cache", required=True, action="append", help="folder of saved product lists (repeatable)")
    ap.add_argument("--catalogue", default=os.path.join(HERE, "..", "catalogue_publish.txt"))
    ap.add_argument("--seed", default=os.path.join(HERE, "price_seed.json"))
    ap.add_argument("--prev", default=os.path.join(HERE, "..", "p", "prices.json"))
    ap.add_argument("--out", required=True)
    ap.add_argument("--summary", required=True)
    ap.add_argument("--note", default="")
    a = ap.parse_args()
    catalogue = {ln.split("|", 1)[0] for ln in open(a.catalogue, encoding="utf-8") if ln.strip()}
    seed = json.load(open(a.seed))
    prev = json.load(open(a.prev)) if os.path.exists(a.prev) else {"shops": {}}
    MATCHER = bm.Matcher(bm.decode_shelf(os.environ.get("BRAND_MATCHER_SHELF") or os.path.join(HERE, "..", "builder", "src", "shelf.json")), catalogue)
    world = set(getattr(rp, "WORLD_BRAND_CHECK", ()) or ())
    rows, per_shop = [], collections.OrderedDict()
    for shop, (host, colls, cur) in shops().items():
        SHOP_HOST[shop] = host
        products = []
        for c in a.cache:
            products = load_cache(c, host, colls, cur)
            if products:
                break
        if not products:
            print("no saved list for", shop, file=sys.stderr)
            continue
        single = shop in rp.SHOPS
        r, c = analyse(shop, products, catalogue, seed, prev, single, shop in world)
        rows += r
        per_shop[shop] = c
        print("%-22s %6d products | placed %6d | unmatched %5d | doubtful %4d" % (shop, c["products"], c["placed"], c["unmatched"], c["doubtful"]))
    write(rows, a.out)
    summary(rows, per_shop, a.summary, a.note)
    print("rows", len(rows))


if __name__ == "__main__":
    main()

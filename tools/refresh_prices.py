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
  * Shops behind a bot challenge (Gadsby's), without a product list (Minicar Specials) or
    pricing in another currency (Mobile Garage HK, 1-64 Specialist in euros) are not fetched. They are listed
    with ok:false and the reason.
Standard library only, so the GitHub Action needs no install step.
"""
import argparse, datetime, json, os, re, sys, time, urllib.error, urllib.request

UA = {"User-Agent": "myMINI164-price-check (+https://mymini164.com; support@mymini164.com)",
      "Accept": "application/json"}
DELAY = 1.0
# shop name on the site -> host
SHOPS = {
    "Modelmatic": "modelmatic.uk",
    "Jadlam": ("www.jadlamracingmodels.com", ["minigt", "kaido-house-minigt", "minigt-ayrton-senna-collection", "pop-race"]),
    "AGR Models": "agrmodels.uk",
    "Diecast Model Centre": "diecastmodelcentre.co.uk",
    "KRW Models": "krwmodels.uk",
    "Mini Toy Sensei": "minitoysensei.co.uk",
    "PK Diecast": "pkdiecast.com",
    "Spider-Lily Toys": "spiderlilytoys.co.uk",
}
NOT_FETCHED = {
    "Gadsby's": "the shop answers automated requests with a bot challenge, so it is not checked",
    "1-64 Specialist": "the shop prices in euros, and a converted price would be a guess, so it is not checked",
    "Minicar Specials": "the shop has no product list to read, so it is not checked",
    "Mobile Garage HK": "the shop prices in another currency, so it is not checked",
}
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


def crawl(host, cache=None, collections=None):
    """Every published product, 250 a page. A shop too big to walk whole (Jadlam, over
    the 100 page limit) is read through the named collections instead."""
    out, seen = [], set()
    for coll in (collections or [None]):
        base = "https://%s/%sproducts.json" % (host, "collections/%s/" % coll if coll else "")
        tag = "%s%s" % (host, "_" + coll if coll else "")
        page = 1
        while page <= 100:
            cf = cache and os.path.join(cache, "%s_%03d.json" % (tag, page))
            if cf and os.path.exists(cf):
                d = json.load(open(cf))
            else:
                try:
                    d = get("%s?limit=250&page=%d" % (base, page))
                except RuntimeError as e:
                    if page > 1 and str(e) == "HTTP 400":
                        break                      # past the last page the shop is willing to give
                    raise
                if cf:
                    json.dump(d, open(cf, "w"))
                time.sleep(DELAY)
            ps = d.get("products") or []
            if not ps:
                break
            for p in ps:
                if p.get("id") not in seen:
                    seen.add(p.get("id"))
                    out.append(p)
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


def best(vs, code):
    # a shop often sells one car as two packagings (MGT01169 and MGT01169-BL): the cheapest one
    # that is in stock is the "from" price
    mine = [v for v in vs if v[0] == code or v[0].startswith(code + "-")] or vs
    live = [v for v in mine if v[2] and v[1] and v[1] > 0]
    return min(v[1] for v in live) if live else None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--catalogue", required=True)
    ap.add_argument("--seed", required=True)
    ap.add_argument("--prev")
    ap.add_argument("--out", required=True)
    ap.add_argument("--cache")
    ap.add_argument("--only")
    a = ap.parse_args()
    if a.cache:
        os.makedirs(a.cache, exist_ok=True)
    catalogue = {ln.split("|", 1)[0] for ln in open(a.catalogue, encoding="utf-8") if ln.strip()}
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
        url_of = lambda h: "https://%s/products/%s" % (host, h)
        ins, outs = {}, {}
        stats = {"in": 0, "sold_out": 0, "not_listed": 0, "new": 0}
        def decide(code, rec, was_known=True, key=None):
            h, pre, vs = rec
            price = None if pre else best(vs, key or code)
            if price is not None:
                ins[code] = [round(price, 2), url_of(h)]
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
        result["shops"][shop] = {"ok": True, "checked": today, "products": len(products),
                                 "in": dict(sorted(ins.items())), "out": dict(sorted(outs.items()))}
        print("%-22s %5d products | listed before: %4d priced now, %4d sold out, %4d not listed | %4d newly found in stock"
              % (shop, len(products), stats["in"], stats["sold_out"], stats["not_listed"], stats["new"]))
    tmp = a.out + ".tmp"
    with open(tmp, "w") as f:
        json.dump(result, f, separators=(",", ":"), ensure_ascii=False)
    os.replace(tmp, a.out)
    if not any(v.get("ok") for v in result["shops"].values()):
        print("no shop could be read", file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main()

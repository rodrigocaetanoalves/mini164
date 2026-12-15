#!/usr/bin/env python3
"""Stage B (TRIAL, read-only): crawl the shops whose product list the tools can read and match with the
production code (refresh_prices.read_shop + brand_matcher + listing_tags + the vendor and brand clash check).
Writes only /workspace/world-shops-asia/. Never touches p/prices.json, Supabase or git."""
import json, os, re, sys, time, html, threading, urllib.request, urllib.error, collections
REPO = "/workspace/world-shops-asia/repo"
OUT = "/workspace/world-shops-asia"
sys.path.insert(0, REPO + "/tools")
import refresh_prices as rp
rp.MAX_PAGES = 40
CACHE = OUT + "/cache"
cat_lines = [ln.rstrip("\n").split("|") for ln in open(REPO + "/catalogue_publish.txt", encoding="utf-8") if ln.strip()]
catalogue = {p[0] for p in cat_lines}
brand_of = {p[0]: (p + [""]*4)[2] for p in cat_lines}
prev = json.load(open(REPO + "/p/prices.json"))
instock_now = set()
for s, v in prev["shops"].items():
    instock_now |= set((v.get("in") or {}).keys())
seed = json.load(open(REPO + "/tools/price_seed.json"))
SHOPIFY = {  # name: (host, country, collections)
 "GTZ Diecast": ("gtzdiecast.com", "HK", None),
 "The Model Car Shop": ("themodelcarshop.co", "MY", None),
 "Mac Toys": ("mactoys.com.br", "BR", None),
 "Cocoland Toys": ("cocolandtoys.com", "IN", None),
 "Miniature Store": ("miniaturestore.shop", "IN", None),
 "Scale Arts": ("scalearts.in", "IN", None),
 "Hobby Shoppy": ("www.hobbyshoppy.in", "IN", None),
 "Hobby Toys": ("www.hobbytoys.co", "IN", None),
 "Toykoo": ("toykoo.in", "IN", None),
 "The Peppy Store": ("thepeppystore.in", "IN", None),
 "Network Shuttle": ("networkshuttle.com", "HK", None),
 "Moonroad": ("www.moonroadhk.com", "HK", ["tarmac-works", "%E5%90%88%E9%87%91%E8%BB%8A%E6%A8%A1%E5%9E%8B-diecast-cars"]),
}
WOO = {
 "Diecast Grail": ("diecastgrail.com", "HK"),
 "Harla Hot Wheels Diecast": ("harlahotwheelsdiecast.com", "IN"),
 "MG Minis": ("mgminis.com", "BR"),
 "Miniature Toy Shop": ("miniaturetoyshop.com", "IN"),
}
rp.WORLD_BRAND_CHECK |= set(SHOPIFY) | set(WOO)
WOO_HOSTS = {v[0]: k for k, v in WOO.items()}
WOO_CUR = {}
_orig_crawl = rp.crawl
def woo_crawl(host, cache=None, collections=None, currency=None):
    path = "/wp-json/wc/store/v1/products"
    delay = rp.check_robots(host, path)
    out, page = [], 1
    while page <= 60:
        cf = os.path.join(CACHE, "%s_woo_%03d.json" % (host, page))
        if os.path.exists(cf):
            d = json.load(open(cf))
        else:
            try:
                d = rp.get("https://%s%s?per_page=100&page=%d" % (host, path, page))
            except RuntimeError as e:
                if page > 1 and "400" in str(e): break
                raise
            json.dump(d, open(cf, "w")); time.sleep(delay)
        if not isinstance(d, list) or not d: break
        for p in d:
            pr = p.get("prices") or {}
            WOO_CUR[host] = pr.get("currency_code")
            try: price = int(pr.get("price") or 0) / (10 ** int(pr.get("currency_minor_unit", 2)))
            except Exception: price = 0
            avail = bool(p.get("is_in_stock") and p.get("is_purchasable", True))
            tags = [t.get("name","") for t in (p.get("tags") or [])] + [t.get("name","") for t in (p.get("categories") or [])]
            if p.get("is_on_backorder"): tags.append("pre-order")
            brands = p.get("brands") or []
            q = {"id": p.get("id"), "handle": p.get("slug") or str(p.get("id")), "title": html.unescape(p.get("name") or ""),
                 "vendor": html.unescape(brands[0].get("name","")) if brands and isinstance(brands[0], dict) else "",
                 "tags": [html.unescape(t) for t in tags], "body_html": p.get("description") or "",
                 "variants": [{"sku": p.get("sku") or "", "price": price, "available": avail, "title": "", "id": p.get("id")}]}
            out.append(q)
            rp.TITLE_OF[(host, q["handle"])] = q["title"]
            fl = rp.listing_tags.desc_flags(q["body_html"])
            if fl: rp.DESC_FLAGS[(host, q["handle"])] = fl
        if len(d) < 100: break
        page += 1
    return out
def crawl(host, cache=None, collections=None, currency=None):
    if host in WOO_HOSTS: return woo_crawl(host)
    return _orig_crawl(host, cache, collections, currency)
rp.crawl = crawl
def meta_currency(host):
    time.sleep(2)
    try:
        d = rp.get("https://%s/meta.json" % host)
        return d.get("currency")
    except Exception:
        return None
results = {}
def run(name, host, cc, collections, kind):
    t0 = time.time()
    r = {"shop": name, "host": host, "cc": cc, "kind": kind}
    try:
        cur = None
        if kind == "shopify":
            cur = meta_currency(host)
        r["meta_currency"] = cur
        entry, info = rp.read_shop(name, host, cur, catalogue, seed, {"shops": {}}, "2026-12-15", CACHE,
                                   lambda price, url: [price, url, round(price, 2)], collections)
        if entry is None:
            r["ok"] = False; r["why"] = str(info)
        else:
            if kind == "woo": r["currency"] = WOO_CUR.get(host)
            else: r["currency"] = cur
            ins = set(entry["in"]); outs = set(entry["out"]); sp = set(entry.get("sp", {}))
            r["ok"] = True
            r["products"] = entry["products"]
            r["cars_matched"] = len(ins | outs | sp)
            r["in_stock_normal"] = len(ins)
            r["special_only"] = len(sp - ins)
            r["sold_out"] = len(outs - ins)
            new = ins - instock_now
            r["new_in_stock"] = len(new)
            r["new_codes"] = sorted(new)
            r["in_codes"] = sorted(ins)
            r["prices"] = {c: entry["in"][c][2] for c in ins}
            r["sp_n"] = len(sp)
            r["brand_counts_new"] = dict(collections_counter(new))
            r["brand_counts_matched"] = dict(collections_counter(ins | outs | sp))
            r["info"] = {k: v for k, v in (info or {}).items()}
            r["sample"] = [[c, entry["in"][c][2], entry["in"][c][1].split("/products/")[-1][:50]] for c in sorted(ins)[:3]]
    except Exception as e:
        r["ok"] = False; r["why"] = repr(e)[:200]
    r["seconds"] = round(time.time() - t0)
    results[name] = r
    json.dump(results, open(OUT + "/probeB.json", "w"), indent=1, ensure_ascii=False)
    print("RESULT", name, {k: r.get(k) for k in ("ok","why","products","cars_matched","in_stock_normal","new_in_stock","currency","seconds")}, flush=True)
def collections_counter(codes):
    c = collections.Counter()
    for k in codes: c[(brand_of.get(k) or "?").split(";")[0]] += 1
    return c.most_common()
# one thread per shop; each shop has its own host so the 2 second rule per host holds
ths = []
for n, (h, cc, colls) in SHOPIFY.items():
    ths.append(threading.Thread(target=run, args=(n, h, cc, colls, "shopify")))
for n, (h, cc) in WOO.items():
    ths.append(threading.Thread(target=run, args=(n, h, cc, None, "woo")))
for t in ths:
    t.start(); t.join()
print("done")

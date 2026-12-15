#!/usr/bin/env python3
"""LD-111 trial runner: read the product-page shops and count what the real matching path would find.

TRIAL ONLY. It writes under --out and nowhere else: not p/prices.json, not market_sources, not Supabase,
not index.html. Matching is tools/refresh_prices.read_shop itself (by SKU, by token, tools/brand_matcher,
tools/listing_tags and the vendor and brand clash check), fed Shopify-shaped products made by
tools/product_page_reader.py. A shop is crawled once a day at most: a second run the same day reads the
cache only.

  python3 tools/product_page_trial.py --out /workspace/product-page-shops/results [--only "KidBox"]
"""
import argparse
import collections
import datetime
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import refresh_prices as rp          # noqa: E402
import brand_matcher as bm           # noqa: E402
import product_page_reader as R      # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--only")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    today = datetime.date.today().isoformat()
    state_f = os.path.join(a.out, "last_crawl.json")
    state = json.load(open(state_f)) if os.path.exists(state_f) else {}
    catalogue = {ln.split("|", 1)[0] for ln in open(os.path.join(REPO, "catalogue_publish.txt"), encoding="utf-8") if ln.strip()}
    live = json.load(open(os.path.join(REPO, "p/prices.json")))          # read only
    instock_now = set()
    for v in live["shops"].values():
        instock_now |= set((v.get("in") or {}).keys())
    rate_date, rates = rp.fx_rates({"JPY", "EUR"})
    if not rates:
        print("no exchange rates; stopping")
        return 1
    rp.WORLD_BRAND_CHECK |= set(R.SHOPS)          # the vendor and brand clash check applies to these shops too
    seen_codes = collections.defaultdict(set)
    orig_add = rp.Collector.add

    def add(self, code, recs, was_known=True, key=None):
        seen_codes[self.shop].add(code)
        return orig_add(self, code, recs, was_known, key)
    rp.Collector.add = add
    url_of_map = {}
    rp.Collector.url_of = lambda self, h: url_of_map.get((self.host, h), "https://%s/%s" % (self.host, h))
    summary = {}
    for name, cfg in R.SHOPS.items():
        if a.only and a.only != name:
            continue
        cached_only = state.get(name) == today
        products, info = R.crawl_shop(name, a.out, cached_only=cached_only)
        state[name] = today
        json.dump(state, open(state_f, "w"), indent=1)
        host, cur = cfg["host"], cfg["currency"]
        for p in products:
            url_of_map[(host, p["handle"])] = p["url"]
            rp.TITLE_OF[(host, p["handle"])] = p["title"]
        rp.crawl = lambda h, cache=None, collections=None, currency=None, _p=products: _p
        rate = rates[cur]
        entry, stats = rp.read_shop(name, host, cur, catalogue, {}, {"shops": {}}, today, None,
                                    lambda price, url, _r=rate: [rp.to_gbp(price, _r), url, round(price, 2)], None)
        brands_read = collections.Counter(bm.product_brand(p) for p in products)
        row = dict(info, products=len(products), terms=None)
        if entry is None:
            row.update(read=False, why=stats)
        else:
            m = bm._matcher()
            codes = sorted(seen_codes[name])
            inn = entry.get("in", {})
            # a second look at every priced code, name and scale against the catalogue: the older exact-SKU rule
            # does not check them, so a code that agrees on the number but not on the car is doubtful and not counted
            by_url = {p["url"]: p for p in products}
            check = {"verified": [], "code_only": [], "doubtful": []}
            for c, rw in inn.items():
                ci = m.cat.get(c) or {}
                t = (by_url.get(rw[1]) or {}).get("title", "")
                ov = bm.overlap(t, ci.get("title") or "")
                ss, cs = bm.scale_of(t), bm.cat_scale(ci.get("scale"))
                if ss and cs and abs(ss - cs) > 3:
                    check["doubtful"].append([c, "scale differs", t[:80], ci.get("title", "")[:60]])
                elif ov is None:
                    check["code_only"].append(c)
                elif ov < bm.MIN_OVERLAP:
                    check["doubtful"].append([c, "name overlap %.2f" % ov, t[:80], ci.get("title", "")[:60]])
                else:
                    check["verified"].append(c)
            bad = {x[0] for x in check["doubtful"]}
            inn = {c: v for c, v in inn.items() if c not in bad}
            entry["in"] = inn
            row["check"] = {"verified": len(check["verified"]), "code_only": len(check["code_only"]), "doubtful_dropped": len(check["doubtful"])}
            row["verified_cars"] = sorted(check["verified"])
            row["code_only_cars"] = sorted(check["code_only"])
            row["doubtful_dropped"] = check["doubtful"]
            row.update(read=True, cars_matched=len(codes) - len(bad), priced_in_stock=len(inn), special=len(entry.get("sp", {})),
                       new_cars=sorted(c for c in inn if c not in instock_now),
                       new_verified=sum(1 for c in check["verified"] if c not in instock_now and c not in bad),
                       matched_brands=dict(collections.Counter((m.cat.get(c) or {}).get("group", "?") for c in codes)),
                       brands_read=dict(brands_read.most_common(12)),
                       matcher=bm.STATS.get(name), rate=rate, rate_date=rate_date)
            row["new_cars_n"] = len(row["new_cars"])
            json.dump(entry, open(os.path.join(a.out, "entry_%s.json" % name.replace(" ", "_")), "w"), ensure_ascii=False, indent=1)
        json.dump([{k: p[k] for k in ("title", "url", "vendor")} | {"sku": p["variants"][0]["sku"], "price": p["variants"][0]["price"],
                    "available": p["variants"][0]["available"]} for p in products],
                  open(os.path.join(a.out, "products_%s.json" % name.replace(" ", "_")), "w"), ensure_ascii=False, indent=0)
        json.dump([r for r in bm.REPORT if r["shop"] == name], open(os.path.join(a.out, "judged_%s.json" % name.replace(" ", "_")), "w"), ensure_ascii=False, indent=0)
        summary[name] = row
        print(name, {k: row.get(k) for k in ("products", "cars_matched", "priced_in_stock", "new_cars_n", "new_verified", "check", "lists", "detail_pages", "requests")}, flush=True)
    out_f = os.path.join(a.out, "summary%s.json" % ("_" + a.only.replace(" ", "_") if a.only else ""))
    json.dump(summary, open(out_f, "w"), ensure_ascii=False, indent=1)
    return 0


if __name__ == "__main__":
    sys.exit(main())

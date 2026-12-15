#!/usr/bin/env python3
"""LD-111 trial: some shops (KidBox) show no stock on their list pages. Read a small random sample of the matched
product pages (schema.org availability in the page's JSON-LD) to see how many are really in stock.
Trial only; writes under --out. Same polite fetcher (robots, 2 seconds)."""
import argparse, json, os, random, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import product_page_reader as R


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--shop", required=True)
    ap.add_argument("--n", type=int, default=40)
    a = ap.parse_args()
    cfg = R.SHOPS[a.shop]
    fn = a.shop.replace(" ", "_")
    entry = json.load(open(os.path.join(a.out, "entry_%s.json" % fn)))
    urls = sorted({v[1] for v in entry["in"].values()})
    random.seed(15122026)
    pick = random.sample(urls, min(a.n, len(urls)))
    f = R.Fetcher(cfg["host"], os.path.join(a.out, "cache", cfg["host"]), cap=a.n + 5)
    res = {"in_stock": 0, "out": 0, "unknown": 0, "urls": {}}
    for u in pick:
        t = f.get(u)
        if t is None:
            res["unknown"] += 1
            continue
        m = re.search(r'"availability":\s*"https?://schema.org/(\w+)"', t)
        st = m.group(1) if m else "unknown"
        res["urls"][u] = st
        if st == "InStock":
            res["in_stock"] += 1
        elif st == "unknown":
            res["unknown"] += 1
        else:
            res["out"] += 1
    res["sample"] = len(pick)
    res["requests"] = f.live
    json.dump(res, open(os.path.join(a.out, "stocksample_%s.json" % fn), "w"), indent=1)
    print(a.shop, {k: v for k, v in res.items() if k != "urls"})


main()

#!/usr/bin/env python3
"""LD-111 trial: totals and the new-cars CSV from the per-shop files in --out. Reads p/prices.json (read only)."""
import argparse, collections, csv, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import brand_matcher as bm
import product_page_reader as R


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--out", required=True); a = ap.parse_args()
    live = json.load(open(os.path.join(REPO, "p/prices.json")))
    now = set()
    for v in live["shops"].values():
        now |= set((v.get("in") or {}).keys())
    m = bm._matcher()
    rows, per = [], {}
    for name in R.SHOPS:
        fn = name.replace(" ", "_")
        sf = os.path.join(a.out, "summary_%s.json" % fn)
        if not os.path.exists(sf):
            continue
        s = json.load(open(sf))[name]
        e = json.load(open(os.path.join(a.out, "entry_%s.json" % fn)))
        per[name] = s
        ver = set(s.get("verified_cars", []))
        for c, v in e["in"].items():
            rows.append(dict(code=c, brand=(m.cat.get(c) or {}).get("group", "?"), shop=name, gbp=v[0], jpy_or_eur=v[2], url=v[1],
                             title=(m.cat.get(c) or {}).get("title", "")[:70], name_checked="yes" if c in ver else "code only",
                             already_priced_elsewhere="yes" if c in now else "no"))
    new = [r for r in rows if r["already_priced_elsewhere"] == "no"]
    with open(os.path.join(a.out, "cars_read_by_product_page_shops.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0])); w.writeheader(); w.writerows(sorted(rows, key=lambda r: (r["brand"], r["code"], r["shop"])))
    uniq_new = {r["code"] for r in new}
    uniq_new_checked = {r["code"] for r in new if r["name_checked"] == "yes"}
    by_brand = collections.Counter((m.cat.get(c) or {}).get("group", "?") for c in uniq_new)
    by_brand_checked = collections.Counter((m.cat.get(c) or {}).get("group", "?") for c in uniq_new_checked)
    cover = collections.Counter(r["code"] for r in rows)
    out = dict(shops=len(per), priced_rows=len(rows), cars_priced=len({r["code"] for r in rows}),
               new_cars=len(uniq_new), new_cars_name_checked=len(uniq_new_checked), new_by_brand=dict(by_brand.most_common()),
               new_by_brand_name_checked=dict(by_brand_checked.most_common()), cars_priced_by_two_or_more_new_shops=sum(1 for c, n in cover.items() if n > 1 and c in uniq_new))
    json.dump(out, open(os.path.join(a.out, "totals.json"), "w"), indent=1)
    print(json.dumps(out, indent=1))


main()

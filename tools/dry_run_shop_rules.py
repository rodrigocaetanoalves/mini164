"""Runs refresh_prices.py on saved product lists with the network shut, for trying a matching change.

    python3 tools/dry_run_shop_rules.py --cache DIR --prev p/prices.json --titles p/shop_titles.json --out OUTDIR

DIR holds lists saved by refresh_prices.py --cache. Only shops with a saved list are read; the others are left as
they were. Writes OUTDIR/prices.json, OUTDIR/shop_titles.json and OUTDIR/ties.json. Never downloads anything.
Set SHOP_CODE_RULES=off for the run to compare with.
"""
import argparse, json, os, shutil, sys, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ["PRICE_ROTATE_DAYS"] = "1"
import export_unmatched as eu      # noqa: E402
import listing_tags                # noqa: E402
import refresh_prices as rp        # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))


def main():
    ap = argparse.ArgumentParser()
    for x in ("--cache", "--prev", "--titles", "--out"):
        ap.add_argument(x, required=True)
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    titles = os.path.join(a.out, "shop_titles.json")
    shutil.copyfile(a.titles, titles)

    def shut(*_, **__):
        raise RuntimeError("no network in a dry run")
    urllib.request.urlopen = shut
    prev = json.load(open(a.prev, encoding="utf-8"))["shops"]
    rates = {v["currency"]: v["rate"] for v in prev.values() if v.get("currency") and v.get("rate")}
    rp.fx_rates = lambda cur: ("dry run", rates)
    lists = {host: eu.load_cache(a.cache, host, colls, cur) for host, colls, cur in eu.shops().values()}

    def crawl(host, cache=None, collections=None, currency=None):
        out = lists.get(host) or []
        if not out:
            raise RuntimeError("no saved list")
        for p in out:
            h = p.get("handle") or ""
            rp.TITLE_OF[(host, h)] = (p.get("title") or "").strip()
            fl = listing_tags.desc_flags(p.get("body_html"))
            if fl:
                rp.DESC_FLAGS[(host, h)] = fl
        return out
    rp.crawl = crawl
    for d in (rp.SHOPS, rp.FX_SHOPS):
        for s in list(d):
            host = d[s] if isinstance(d[s], str) else d[s][0]
            if not lists.get(host):
                del d[s]
    for f in ("machrun_refresh", "page_refresh", "page_only_refresh", "woo_refresh", "sitemap_refresh"):
        setattr(rp, f, lambda *_: None)
        getattr(rp, f).__name__ = f
    sys.argv = ["refresh_prices.py", "--catalogue", os.path.join(HERE, "..", "catalogue_publish.txt"), "--seed", os.path.join(HERE, "price_seed.json"),
                "--prev", a.prev, "--out", os.path.join(a.out, "prices.json"), "--titles-out", titles, "--cache", a.cache]
    rp.main()
    scr = rp.shop_code_rules
    json.dump(scr.REPORT, open(os.path.join(a.out, "ties.json"), "w"))
    print("not tied, by reason:", dict(scr.WHY.most_common()))


if __name__ == "__main__":
    main()

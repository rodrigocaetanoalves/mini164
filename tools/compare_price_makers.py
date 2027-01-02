"""Before and after of a matching change, every shop: fails when a price moves to another maker's car.

    python3 tools/compare_price_makers.py BEFORE/prices.json AFTER/prices.json [--allow moves.csv]

A price is a shop's page. For every page that had a car before and has a car after, the makers are compared
(sister names such as Mini GT and TSM count as one). A page that lands on another maker's car is printed and
the script ends with status 1, unless the move is in moves.csv (shop,from,to: moves that were read and wanted).
Also prints, per run, how many prices were kept, added and released. Reads files only.
"""
import argparse, csv, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))


def pages(prices):
    """{(shop, page address): {car}} for the rows in stock and not in stock."""
    out = {}
    for shop, v in prices.get("shops", {}).items():
        for part in ("in", "out"):
            for car, row in (v.get(part) or {}).items():
                url = row if isinstance(row, str) else (row[1] if isinstance(row, list) and len(row) > 1 else "")
                if url:
                    out.setdefault((shop, re.sub(r"^https?://(www\.)?", "", str(url)).split("?")[0].rstrip("/")), set()).add(car)
    return out


def moves(before, after, maker, allow=()):
    """-> [(shop, page, car before, car after)] where the page went to a car of another maker and nobody allowed it."""
    b, a = pages(before), pages(after)
    bad = []
    for key, cars in a.items():
        had = b.get(key)
        if not had:
            continue
        makers = {maker(c) for c in had}
        for c in sorted(cars - had):
            if maker(c) not in makers and not any((key[0], h, c) in allow for h in had):
                bad.append((key[0], key[1], ",".join(sorted(had)), c))
    return bad


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("before"); ap.add_argument("after"); ap.add_argument("--allow")
    a = ap.parse_args()
    import brand_matcher as bm, shop_code_rules as scr
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
    name = {r["n"]: scr.maker_name(r) for r in bm.decode_shelf(os.path.join(root, "builder", "src", "shelf.json"))}
    kin = {m: min(f) for f in scr.FAMILY for m in f}
    maker = lambda c: kin.get(name.get(c, "?"), name.get(c, "?"))
    allow = set()
    if a.allow:
        with open(a.allow, encoding="utf-8", newline="") as f:
            allow = {(r["shop"], r["from"], r["to"]) for r in csv.DictReader(f)}
    before, after = json.load(open(a.before, encoding="utf-8")), json.load(open(a.after, encoding="utf-8"))
    rows = lambda p: {(s, c) for s, v in p["shops"].items() for c in (v.get("in") or {})}
    rb, ra = rows(before), rows(after)
    print("prices kept %d, added %d, released %d" % (len(rb & ra), len(ra - rb), len(rb - ra)))
    for s, c in sorted(rb - ra):
        print("  released: %s %s (%s)" % (s, c, name.get(c, "?")))
    bad = moves(before, after, maker, allow)
    for s, page, had, c in bad:
        print("  MOVED TO ANOTHER MAKER: %s %s: %s (%s) -> %s (%s)" % (s, page, had, maker(had.split(",")[0]), c, maker(c)))
    print("pages on another maker's car now: %d%s" % (len(bad), "" if not a.allow else ", %d moves allowed by the list" % len(allow)))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Price lists a shop's own stock list gives us by hand, for shops the daily job cannot read.

Added 18 Dec 2026 (Claude, for Rodrigo). Gadsby's answers automated requests with a bot challenge, so
tools/refresh_prices.py cannot read it. Rodrigo exports Gadsby's in-stock Mini GT list himself as a CSV
(columns sku,price,date) and drops it in tools/manual_prices/. The newest file for a shop is used.

Rules, the same as the daily job:
  * Never invent a price. A row is written only for a SKU whose car number is in the catalogue.
    A SKU that names no catalogue car (a pack, an accessory, an unknown prefix) is skipped and counted.
  * The date the list was taken is the date shown on the page ("checked 18 Dec"). The page marks it
    as old after 14 days. A list older than MAX_AGE_DAYS is not shown at all.
  * Chase listings (-CH, -BLC) go to "sp" with the tag chase, never to "in".
  * The ordinary price for a car is the lowest of its ordinary listings (LHD, RHD, blister, Mijo,
    the regional 007 packs). The variant is kept as the fourth value, as the daily job does.
  * The link is the shop's own search for the catalogue code, the same link the seed already uses.
Standard library only.
"""
import csv, datetime, glob, os, re

MAX_AGE_DAYS = 45
MANUAL = {
    # shop -> (file pattern, link for a catalogue code)
    "Gadsby's": ("gadsbys_*.csv", "https://gadsbyscollectables.co.uk/search?q=%s"),
}
SKU = re.compile(r"^(MGTS|MGTAC|MGT|KHMG|QZ)(\d+)(.*)$")
WIDTH = {"MGT": 5, "KHMG": 3, "QZ": 5, "MGTS": 4, "MGTAC": 4}
VARIANT = {"L": "LHD", "R": "RHD", "BL": "Blister", "MJ": "Mijo exclusive"}


def parse_sku(raw):
    """-> (prefix, number, suffix) or None. MGTKHMG127 is Kaido House KHMG127; MGT00411MJ is MGT00411-MJ."""
    s = raw.strip().upper()
    if s.startswith("MGTKHMG"):
        s = s[3:]
    m = SKU.match(s)
    if not m:
        return None
    pre, num, rest = m.group(1), m.group(2), m.group(3)
    if len(num) > WIDTH[pre]:
        return None                       # QZ002PACK3 and the like: not a car number
    return pre, num.zfill(WIDTH[pre]), rest.lstrip("-")


def classify(suffix):
    """-> (tag, variant name)"""
    if suffix in ("CH", "BLC") or suffix.endswith("CH"):
        return "chase", "Chase" + (" blister" if suffix == "BLC" else "")
    if "PACK" in suffix or "SET" in suffix:
        return "set_bundle", suffix
    if suffix.startswith("007"):
        return "normal", "007 pack " + suffix[3:]
    return "normal", VARIANT.get(suffix, suffix)


def latest_file(folder, pattern):
    files = sorted(glob.glob(os.path.join(folder, pattern)))
    return files[-1] if files else None


def read_list(path):
    rows = []
    with open(path, newline="", encoding="utf-8-sig") as f:
        for r in csv.DictReader(f):
            sku = (r.get("sku") or "").strip()
            try:
                price = round(float(r.get("price")), 2)
            except (TypeError, ValueError):
                continue
            day = (r.get("date") or "").strip()
            if sku and price > 0 and re.fullmatch(r"\d{4}-\d{2}-\d{2}", day):
                rows.append((sku, price, day))
    return rows


def entry(shop, folder, catalogue, today, titles=None):
    """-> the prices.json entry for this shop, or None when there is no list."""
    pattern, link = MANUAL[shop]
    path = latest_file(folder, pattern)
    if not path:
        return None
    rows = read_list(path)
    if not rows:
        return None
    day = max(r[2] for r in rows)
    age = (datetime.date.fromisoformat(today) - datetime.date.fromisoformat(day)).days
    if age > MAX_AGE_DAYS:
        return {"ok": False, "asof": day, "manual": True,
                "why": "the shop's own stock list was last sent on %s, too old to show" % day}
    found, skipped = {}, []
    for sku, price, d in rows:
        if d != day:
            continue
        p = parse_sku(sku)
        if not p:
            skipped.append(sku); continue
        pre, num, suf = p
        full = "%s%s-%s" % (pre, num, suf) if suf else pre + num
        code = full if full in catalogue else (pre + num if pre + num in catalogue else None)
        if not code:
            skipped.append(sku); continue
        tag, vname = classify(suf if code != full or not suf else "")
        found.setdefault(code, []).append((price, tag, vname, sku))
    ins, sp = {}, {}
    for code, L in sorted(found.items()):
        normal = [x for x in L if x[1] == "normal"]
        if normal:
            price, tag, vname, sku = min(normal)
            ins[code] = [price, link % code, None, vname] if vname else [price, link % code]
            if titles is not None:
                titles.setdefault(shop, {})[code] = ["", sku]
        for tg in sorted({x[1] for x in L if x[1] != "normal"}):
            price, tag, vname, sku = min(x for x in L if x[1] == tg)
            sp.setdefault(code, []).append([price, link % code, None, tg, vname, "", sku])
    e = {"ok": True, "checked": day, "products": len(rows), "manual": True,
         "source": "the shop's own in-stock list, sent by the site owner", "in": ins, "out": {}}
    if sp:
        e["sp"] = sp
    e["skipped"] = sorted(skipped)
    return e


def apply(prices_path, today=None):
    """Put the manual shops' entries into an existing p/prices.json without touching any other shop.
    For use straight after a new list is dropped in, so it shows before the next daily run:
        python3 tools/manual_prices.py p/prices.json
    """
    import json
    here = os.path.dirname(os.path.abspath(__file__))
    root = os.path.dirname(here)
    catalogue = {ln.split("|", 1)[0] for ln in open(os.path.join(root, "catalogue_publish.txt"), encoding="utf-8") if ln.strip()}
    today = today or datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")
    with open(prices_path, encoding="utf-8") as f:
        p = json.load(f)
    for shop in MANUAL:
        e = entry(shop, os.path.join(here, "manual_prices"), catalogue, today)
        if not e:
            continue
        old = p["shops"].get(shop, {})
        if "cc" in old:
            e["cc"] = old["cc"]
        e.setdefault("asof", e.get("checked"))
        p["shops"][shop] = e
        print(shop, e.get("checked") or e.get("asof"), "priced", len(e.get("in", {})), "chase", len(e.get("sp", {})), "skipped", e.get("skipped"))
    with open(prices_path + ".tmp", "w", encoding="utf-8") as f:
        json.dump(p, f, separators=(",", ":"), ensure_ascii=False)
    os.replace(prices_path + ".tmp", prices_path)


if __name__ == "__main__":
    import sys
    apply(sys.argv[1] if len(sys.argv) > 1 else "p/prices.json")

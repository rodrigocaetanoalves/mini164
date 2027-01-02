"""Name check for the shops added from Rodrigo's list on 20 December 2026 (standard library only).

These shops use their own stock numbers, and many of those are plain numbers (5008, 76304) that are also
another maker's catalogue code here. So a row from one of these shops is written only when the shop's own
listing names the same car: after taking out the code itself and the maker's name, the listing title and the
catalogue title must share words, and the maker must be named in the listing title or the shop's vendor field
(unless the shop is the maker's own shop). A row that fails is not written; nothing is guessed.
"""
import json
import os
import re

STOP = {'the', 'and', 'with', 'scale', 'diecast', 'model', 'models', 'car', 'cars', 'limited', 'edition', 'new', 'box',
        'version', 'hot', 'wheels', 'set', 'pack', 'piece', 'series', 'die', 'cast', 'collection', 'figure', 'figures',
        'exclusive', 'mijo', 'pre', 'order', 'blister', 'card', 'red', 'blue', 'black', 'white', 'silver', 'green',
        'yellow', 'grey', 'gray', 'orange', 'for'}
EXTRA_MAKER_WORDS = {'minigt', 'tsm', 'mattel', 'sunstar', 'corgi', 'vanguards', 'solido', 'inno64', 'tiny'}
_CAT = None


def _catalogue():
    """code -> (title, [makers]) from builder/src/shelf.json."""
    global _CAT
    if _CAT is None:
        path = os.environ.get("BRAND_MATCHER_SHELF") or os.path.join(
            os.path.dirname(os.path.abspath(__file__)), "..", "builder", "src", "shelf.json")
        s = json.load(open(path, encoding="utf-8"))["c"]

        def col(name):
            c = s.get(name) or {}
            d, v = c.get("d"), c.get("v", [])
            out = {}
            if "x" in c:
                for i, val in zip(c["x"], v):
                    out[i] = d[val] if d is not None and isinstance(val, int) else val
            else:
                miss = set(c.get("m", ()))
                for i, val in enumerate(v):
                    if i not in miss:
                        out[i] = d[val] if d is not None and isinstance(val, int) else val
            return out
        names, titles, makers = s["n"]["v"], col("t"), col("bs")
        _CAT = {n: (titles.get(i) or "", makers.get(i) or []) for i, n in enumerate(names)}
        try:                                     # a car's number before we renamed it
            import retired_codes
            retired_codes.add_old(_CAT)
        except Exception:
            pass
    return _CAT


def _toks(s):
    return {w for w in re.findall(r'[a-z0-9]+', (s or '').lower()) if len(w) > 2 and w not in STOP}


def _code_toks(code):
    c = code.lower()
    return {c, re.sub(r'[^a-z0-9]', '', c)} | set(re.findall(r'[a-z0-9]+', c))


def _maker_named(makers, text):
    t = (text or '').lower()
    tt = t.replace(' ', '')
    for m in makers:
        ml = (m or '').lower().strip()
        if not ml:
            continue
        if ml.replace(' ', '') in tt:
            return True
        ws = [w for w in re.findall(r'[a-z0-9]+', ml) if len(w) >= 3 and w not in ('models', 'model', 'diecast', 'scale', 'collection', 'works')]
        if ws and ws[0] in t:
            return True
    return False


def same_car(code, shop_title, vendor, own_shop=False):
    our_title, makers = _catalogue().get(code, ("", []))
    if isinstance(makers, str):
        makers = [makers]
    ct = _code_toks(code)
    mt = {w for m in makers for w in re.findall(r'[a-z0-9]+', (m or '').lower())} | EXTRA_MAKER_WORDS

    def clean(ts):
        return {w for w in ts if w not in ct and w not in mt and not any(len(x) >= 4 and (x in w or w in x) for x in ct)}
    a, b = clean(_toks(our_title)), clean(_toks(shop_title))
    if not a or not b:
        return False
    n = len(a & b)
    s = n / min(len(a), len(b))
    named = own_shop or _maker_named(makers, (shop_title or '') + ' ' + (vendor or ''))
    return (named and n >= 1 and s >= 0.3) or (n >= 2 and s >= 0.5)


def filter_entry(shop, host, entry, products, title_of, titles, own_shop=False):
    """Drop rows whose listing does not name the same car. -> number dropped."""
    vendor = {p.get("handle") or "": p.get("vendor") or "" for p in products}
    by_url = {p["url"]: p for p in products if p.get("url")}   # shops whose pages are not /products/<handle>

    def ok(code, url):
        p = by_url.get(url or "")
        if p is not None:
            return same_car(code, p.get("title") or "", p.get("vendor") or "", own_shop)
        m = re.search(r"/products/([^/?#]+)", url or "")
        h = m.group(1) if m else ""
        return same_car(code, title_of.get((host, h), ""), vendor.get(h, ""), own_shop)
    dropped = 0
    for code in list((entry.get("in") or {}).keys()):
        if not ok(code, entry["in"][code][1]):
            del entry["in"][code]
            (titles.get(shop) or {}).pop(code, None)
            dropped += 1
    for code in list((entry.get("sp") or {}).keys()):
        rows = [r for r in entry["sp"][code] if ok(code, r[1])]
        if rows:
            entry["sp"][code] = rows
        else:
            del entry["sp"][code]
    for code in list((entry.get("out") or {}).keys()):
        if not ok(code, entry["out"][code]):
            del entry["out"][code]
    return dropped

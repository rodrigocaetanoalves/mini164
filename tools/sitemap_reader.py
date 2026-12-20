"""Reader for shops with no product feed, through their own sitemap (20 December 2026, Claude, from Rodrigo's list).

The shop's robots.txt names its sitemap. The sitemap lists every product page; a page is read only when its web
address carries one of our catalogue codes as a whole word (minichamps-...-410069405, .../om46627b), so a shop is
asked for the pages of our cars and nothing else. Each page is read for the shop's own published price and stock
(schema.org Product data, else the page's price meta tags). A page that does not say it is in stock is never priced.
robots.txt is obeyed for every path, two seconds (or the shop's Crawl-delay) between requests, a daily cap per shop.
Products come back in Shopify shape so tools/refresh_prices.read_shop and tools/new_shop_check judge them like every
other shop. Standard library only.
"""
import gzip
import html as _html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shop_robots  # noqa: E402

UA = {"User-Agent": "myMINI164-price-check (+https://mymini164.com; support@mymini164.com)"}

# shop -> settings. keep: only sitemap addresses matching this are used (one language of a shop, product pages only).
SHOPS = {
    "Corgi": dict(host="uk.corgi.co.uk", currency="GBP", country="GB", keep=r"/products/", cap=700),
    "Modelstore": dict(host="modelstore.co.uk", currency="GBP", country="GB", keep=r"^https://(www\.)?modelstore\.co\.uk/", cap=700),
    "FMB": dict(host="fmb-shop.de", currency="EUR", country="DE", keep=r"^https://(www\.)?fmb-shop\.de/en/", cap=1200),
    "3000toys": dict(host="www.3000toys.com", currency="USD", country="US", keep=r"/product/", cap=2000),
}
SKIP_SITEMAP = re.compile(r"(image|blog|categor|cms|manufacturer|supplier|/page|post|tag|collection|article)", re.I)


class Blocked(Exception):
    pass


class Fetcher:
    def __init__(self, host, cap):
        self.host, self.cap, self.n, self.last, self.robots, self.delay = host, cap, 0, 0.0, "", 2.0

    def _get(self, url):
        if self.n >= self.cap:
            raise Blocked("daily cap reached")
        path = re.sub(r"^https?://[^/]+", "", url) or "/"
        if self.robots and not shop_robots.allowed(self.robots, path):
            return None
        wait = self.last + self.delay - time.time()
        if wait > 0:
            time.sleep(wait)
        self.n += 1
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                b = r.read(40_000_000)
        except urllib.error.HTTPError as e:
            self.last = time.time()
            if e.code in (403, 429):
                raise Blocked("HTTP %s" % e.code)
            return None
        except Exception:
            self.last = time.time()
            return None
        self.last = time.time()
        if url.endswith(".gz") or b[:2] == b"\x1f\x8b":
            try:
                b = gzip.decompress(b)
            except Exception:
                return None
        return b.decode("utf-8", "replace")

    def start(self):
        self.robots = ""
        t = self._get("https://%s/robots.txt" % self.host)
        self.robots = t or ""
        self.delay = max(2.0, float(shop_robots.crawl_delay(self.robots) or 0))


def _codes(catalogue):
    """normalised code -> catalogue code, for codes worth looking for in a web address (digits in them)."""
    out = {}
    for c in catalogue:
        n = re.sub(r"[^a-z0-9]", "", c.lower())
        if len(n) >= 5 and re.search(r"\d{3,}", n):
            out.setdefault(n, c)
    return out


def _num(s):
    s = (s or "").strip().replace("\xa0", "").replace(" ", "")
    if re.match(r"^\d{1,3}(\.\d{3})*,\d{2}$", s):
        s = s.replace(".", "").replace(",", ".")
    elif re.match(r"^\d+,\d{1,2}$", s):
        s = s.replace(",", ".")
    try:
        v = float(s)
        return v if v > 0 else None
    except ValueError:
        return None


def parse_page(t):
    """-> dict(title, sku, price, currency, avail, pre) from the shop's own product data on the page."""
    out = dict(title="", sku="", price=None, currency="", avail=False, pre=False)
    for blk in re.findall(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', t, re.S):
        try:
            j = json.loads(blk.strip())
        except Exception:
            continue
        items = j if isinstance(j, list) else (j.get("@graph") or [j]) if isinstance(j, dict) else []
        for it in items:
            if not isinstance(it, dict) or "Product" not in str(it.get("@type")):
                continue
            o = it.get("offers")
            if isinstance(o, dict) and isinstance(o.get("offers"), list):
                o = o["offers"]
            o = o[0] if isinstance(o, list) and o else o
            o = o if isinstance(o, dict) else {}
            av = str(o.get("availability") or "")
            out.update(title=_html.unescape(it.get("name") or ""), sku=str(it.get("sku") or it.get("mpn") or ""),
                       price=_num(str(o.get("price") or o.get("lowPrice") or "")), currency=(o.get("priceCurrency") or "").upper(),
                       avail=av.endswith("InStock") or av.endswith("LimitedAvailability"), pre=av.endswith("PreOrder") or av.endswith("BackOrder"))
            return out
    m = re.search(r'<meta[^>]+property="og:title"[^>]+content="([^"]*)"', t) or re.search(r"<title>(.*?)</title>", t, re.S)
    out["title"] = _html.unescape(m.group(1)).strip() if m else ""
    m = re.search(r'(?:product:price:amount|og:price:amount)"\s+content="([^"]+)"', t) or re.search(r'itemprop="price"[^>]*content="([^"]+)"', t)
    out["price"] = _num(m.group(1)) if m else None
    m = re.search(r'(?:product:price:currency|og:price:currency|itemprop="priceCurrency")[^>]*content="([^"]+)"', t)
    out["currency"] = (m.group(1) if m else "").upper()
    m = re.search(r'itemprop="availability"[^>]*(?:content|href)="([^"]+)"', t)
    if m:
        out["avail"] = m.group(1).endswith("InStock")
        out["pre"] = m.group(1).endswith("PreOrder")
    return out


def candidates(f, cfg, codes):
    """Product page addresses from the shop's sitemap that carry one of our codes: -> {url: catalogue code}."""
    sms = re.findall(r"(?im)^\s*sitemap:\s*(\S+)", f.robots) or ["https://%s/sitemap.xml" % cfg["host"]]
    keep = re.compile(cfg["keep"])
    seen, todo, urls = set(), list(sms), set()
    while todo and len(seen) < 80:
        sm = todo.pop(0)
        if sm in seen:
            continue
        seen.add(sm)
        x = f._get(sm)
        if not x:
            continue
        locs = [_html.unescape(u) for u in re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", x)]
        if "<sitemapindex" in x:
            todo += [u for u in locs if not SKIP_SITEMAP.search(u)]
        else:
            urls.update(u for u in locs if keep.search(u))
    out = {}
    for u in sorted(urls):
        slug = re.sub(r"\.html?$", "", u.rstrip("/").rsplit("/", 1)[-1].lower())
        for tok in re.split(r"[-_.]+", slug):
            c = codes.get(re.sub(r"[^a-z0-9]", "", tok))
            if c and c not in out.values():
                out[u] = c
                break
    return out


def crawl_shop(shop, catalogue, log=print):
    """-> (products, info). The pages of our cars, read once each, up to the shop's daily cap."""
    cfg = SHOPS[shop]
    f = Fetcher(cfg["host"], cfg.get("cap", 700))
    info = {"complete": True, "errors": [], "candidates": 0, "pages": 0}
    products = []
    try:
        f.start()
        cand = candidates(f, cfg, _codes(catalogue))
        info["candidates"] = len(cand)
        for u, code in cand.items():
            t = f._get(u)
            if t is None:
                continue
            info["pages"] += 1
            x = parse_page(t)
            if x["currency"] and x["currency"] != cfg["currency"]:
                continue
            handle = re.sub(r"[^A-Za-z0-9]+", "-", re.sub(r"^https?://[^/]+/", "", u)).strip("-")[:180]
            products.append({"id": u, "handle": handle, "url": u, "title": x["title"], "vendor": "", "tags": [],
                             "body_html": "", "variants": [{"sku": code, "price": x["price"],
                                                            "available": bool(x["avail"] and not x["pre"] and x["price"]),
                                                            "title": "Default Title", "id": u}]})
    except Blocked as e:
        info["errors"].append(str(e))
        if "cap" not in str(e):
            info["complete"] = False
    log("%s: %d candidate pages, %d read, %d products" % (shop, info["candidates"], info["pages"], len(products)))
    return products, info

"""Reader for shops that publish the public WooCommerce Store API (20 December 2026, Claude, from Rodrigo's list).

GET /wp-json/wc/store/v1/products?per_page=100&page=N is the shop's own public product list (the one its pages use).
robots.txt is read first and the path must be allowed; at least two seconds (or the shop's Crawl-delay) between
requests; one shop at a time. Products come back in the same shape as a Shopify /products.json product, so
tools/refresh_prices.read_shop judges them like every other shop. A product on backorder (a pre-order) is never
in stock. Standard library only.
"""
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

UA = {"User-Agent": "myMINI164-price-check (+https://mymini164.com; support@mymini164.com)", "Accept": "application/json"}
PATH = "/wp-json/wc/store/v1/products"
MAX_PAGES = 200

# shop -> (host, currency, country)
SHOPS = {
    "Model Universe": ("model-universe.com", "GBP", "GB"),
    "Darlington Diecast": ("darlingtondiecast.co.uk", "GBP", "GB"),
    "Modelcars24": ("modelcars24.de", "EUR", "DE"),
    "Premium Modelcars": ("premium-modelcars.de", "EUR", "DE"),
    # second list from Rodrigo (20 Dec 2026, evening)
    "Diecast64": ("diecast64.gr", "EUR", "GR"),
    "Modelltoys-Austria": ("modelltoys-austria.at", "EUR", "AT"),
    "Crazy 4 Diecasts": ("crazy4diecasts.in", "INR", "IN"),
    "Dazsmodels": ("dazsmodels.co.uk", "GBP", "GB"),
    "Model Tech Hobbies": ("modeltech.co.za", "ZAR", "ZA"),
    "Schaal Model Shop": ("schaalmodelshop.nl", "EUR", "NL"),
    "Toys in Fabula": ("toysinfabula.it", "EUR", "IT"),
    "Automania India": ("automania.co.in", "INR", "IN"),
    "Auta164": ("auta164.pl", "PLN", "PL"),
    "Motoredge": ("motoredge.mx", "MXN", "MX"),
    "Hot Wheels Spain": ("hotwheelsspain.com", "EUR", "ES"),
    "Model Cars For Africa": ("modelcarsforafrica.co.za", "ZAR", "ZA"),
    "Baebe-Shop": ("baebe-shop.com", "INR", "IN"),
    "Fire Fly Hobbies": ("fireflyhobbies.co.za", "ZAR", "ZA"),
    "iModels": ("imodels.com.pl", "PLN", "PL"),
    "CarChamp": ("carchamp.nl", "EUR", "NL"),
    "Bburago Portugal": ("buragoportugal.pt", "EUR", "PT"),
    "Jans Modellbiler": ("modellbiler.no", "NOK", "NO"),
    "Maya Toys": ("mayatoys.in", "INR", "IN"),
}


def _get(url, tries=3):
    last = None
    for _ in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=45) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            last = "HTTP %s" % e.code
            if e.code in (400, 401, 403, 404, 410):
                break
        except Exception as e:
            last = type(e).__name__
        time.sleep(5)
    raise RuntimeError(last)


def _robots(host):
    try:
        with urllib.request.urlopen(urllib.request.Request("https://%s/robots.txt" % host, headers=UA), timeout=30) as r:
            return r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        if e.code in (401, 403):
            raise RuntimeError("robots.txt refused (HTTP %s)" % e.code)
        return ""


def _text(s):
    return _html.unescape(re.sub(r"<[^>]+>", " ", s or "")).strip()


def to_shopify(p):
    pr = p.get("prices") or {}
    try:
        price = int(pr.get("price")) / (10 ** int(pr.get("currency_minor_unit", 2)))
    except (TypeError, ValueError):
        price = None
    avail = bool(p.get("is_in_stock")) and bool(p.get("is_purchasable", True)) and not p.get("is_on_backorder")
    brands = [b.get("name") for b in (p.get("brands") or []) if isinstance(b, dict)]
    cats = [_text(c.get("name")) for c in (p.get("categories") or []) if isinstance(c, dict)]
    tags = [_text(t.get("name")) for t in (p.get("tags") or []) if isinstance(t, dict)]
    return {"id": p.get("id"), "handle": p.get("slug") or str(p.get("id")), "url": p.get("permalink") or "",
            "title": _text(p.get("name")), "body_html": (p.get("short_description") or "") + " " + (p.get("description") or ""),
            "vendor": ", ".join(b for b in brands if b), "tags": cats + tags,
            "variants": [{"sku": p.get("sku") or "", "price": price, "available": avail, "title": "Default Title", "id": p.get("id")}]}


def crawl_shop(shop, cache_dir=None):
    """-> (products, info). info["complete"] is False if any page failed."""
    host, cur, _ = SHOPS[shop]
    robots = _robots(host)
    if not shop_robots.allowed(robots, PATH):
        return [], {"complete": False, "errors": ["robots.txt does not allow the product list"]}
    delay = max(2.0, float(shop_robots.crawl_delay(robots) or 0))
    out, seen, page = [], set(), 1
    while page <= MAX_PAGES:
        cf = cache_dir and os.path.join(cache_dir, "woo_%s_%03d.json" % (host, page))
        if cf and os.path.exists(cf):
            d = json.load(open(cf))
        else:
            try:
                d = _get("https://%s%s?per_page=100&page=%d" % (host, PATH, page))
            except RuntimeError as e:
                if page > 1 and str(e) == "HTTP 400":
                    break
                return out, {"complete": False, "errors": [str(e)]}
            if cf:
                json.dump(d, open(cf, "w"))
            time.sleep(delay)
        if not isinstance(d, list) or not d:
            break
        for p in d:
            if p.get("id") not in seen:
                seen.add(p.get("id"))
                out.append(to_shopify(p))
        if len(d) < 100:
            break
        page += 1
    return out, {"complete": True}

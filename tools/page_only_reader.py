#!/usr/bin/env python3
"""Page-only shop reader for myMINI164 (LD-111 trial 16 December 2026; wired into the daily refresh the same day,
Rodrigo approved the six shops at 13:34 UK).

Live shops: Daily Diecast (SG), DreamDiecast (IN), 1isto64 (IN), O Mundo das Minis (BR), Artminis (BR),
Star Hobby (JP), and from 23 December 2026 OGMini and Karz and Dolls (IN), KaidoHouse Brasil, MF Minis,
Max's Garagem, Paulo da Venda, City Diecast and Colibri Toys (BR).
Minifygram and The Diecast Store were trialled again on 23 December 2026: Minifygram had no catalogue
cars in stock, and The Diecast Store listings carry no catalogue codes, so neither is read.

Reads shops that have no Shopify or WooCommerce feed from their public pages, preferring pages that carry many
products at once (embedded page data, list pages, sitemaps) over one fetch per product. Hands back Shopify-shaped
product dicts (tools/product_page_reader.product), so tools/refresh_prices.read_shop judges them like every shop.

Rules kept in code: robots.txt first and every path checked (tools/shop_robots), at least 2 s between requests to
one shop (more if Crawl-delay says so), public pages only, a request cap per shop, stop on 403/429 or a challenge
page, pages cached on disk, one crawl per shop per day unless --fresh.
"""
import datetime
import glob
import html as _html
import json
import os
import re
import sys
import urllib.parse

TOOLS = os.environ.get("M164_TOOLS", os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, TOOLS)
import product_page_reader as ppr   # noqa: E402
import shop_robots                  # noqa: E402

CHALLENGE = re.compile(r"cf-challenge-running|challenge-platform/h/|Just a moment\.\.\.|Attention Required! \| Cloudflare|captcha-delivery", re.I)


class Stop(Exception):
    pass


class Reader(ppr.Fetcher):
    """Fetcher that also stops the shop on a block (403, 429) or a challenge page."""
    def get(self, url):
        t = super().get(url)
        for e in self.errors[-1:]:
            if re.search(r"HTTPError(403|429)", e):
                raise Stop("blocked: " + e)
        if t and CHALLENGE.search(t[:20000]) and len(t) < 60000:
            raise Stop("challenge page at " + url)
        return t


def decode_note(t):
    return t


def json_objects(t, pat):
    """Every JSON object in t (escaped Next.js payloads unescaped) that starts at pat."""
    t = t.replace('\\"', '"')
    out = []
    for m in re.finditer(pat, t):
        i = m.start(); depth = 0; j = i; instr = False
        while j < len(t):
            c = t[j]
            if instr:
                if c == "\\":
                    j += 1
                elif c == '"':
                    instr = False
            else:
                if c == '"':
                    instr = True
                elif c == "{":
                    depth += 1
                elif c == "}":
                    depth -= 1
                    if depth == 0:
                        break
            j += 1
        try:
            out.append(json.loads(t[i:j + 1]))
        except Exception:
            pass
    return out


def ld_products(t):
    out = []
    for l in re.findall(r'(?is)<script[^>]*application/ld\+json[^>]*>(.*?)<\/script>', t):
        try:
            d = json.loads(l)
        except Exception:
            continue
        stack = d if isinstance(d, list) else [d]
        for x in list(stack):
            if isinstance(x, list):
                stack.extend(x)
            elif isinstance(x, dict):
                if x.get("@type") == "Product":
                    out.append(x)
                if isinstance(x.get("@graph"), list):
                    stack.extend(x["@graph"])
    return out


def sitemap_locs(t):
    return [_html.unescape(x.strip()) for x in re.findall(r"<loc>([^<]+)", t or "")]


def money(s):
    if s is None:
        return None
    if isinstance(s, (int, float)):
        return float(s)
    m = re.search(r"(\d[\d.,]*)", str(s))
    if not m:
        return None
    n = m.group(1)
    if re.search(r",\d{2}$", n):
        n = n.replace(".", "").replace(",", ".")
    else:
        n = n.replace(",", "")
    try:
        return float(n)
    except ValueError:
        return None


# ------------------------------------------------------------------ special and condition words in other languages
EXTRA_COND = [
    (r"\bunsealed\b|\bloose\b|avuls[oa]\b|sem caixa|abiert[oa]\b", "opened"),
    (r"amassad|danificad|avariad|defeito|\bdamaged\b|box damage|crease|\bbent\b", "damaged"),
    (r"autografad|assinad|\bsigned\b", "signed"),
    (r"\bchase\b", "chase"),
    (r"\bkit\b|\bcombo\b|conjunto|\bset\b|\blote\b|\bbundle\b|\bpack\b|caixa com \d|\d+\s*(?:pcs|cars)\b|assortment", "set"),
    (r"mystery|surpresa", "set"),
    # LD-111 holds used in the trial (16 Dec 2026): giftpacks, playsets, bundles with a shirt, pin or trophy,
    # and accessories (tents, dioramas). A QubeCarz listing is not held here: it is dropped only when it
    # would otherwise be written as a Mini GT car (tools/refresh_prices.py).
    (r"gift ?pack|gift ?set|playset", "set"),
    (r"(?:\bw/|\bwith|\+)\s*(?:[\w'&.-]+\s+){0,3}?(?:t-?shirts?|shirts?|pins?|troph(?:y|ies)|camiseta)\b", "set"),
    (r"\btents?\b|\bdioramas?\b", "set"),
]


def extra_words(text):
    return " ".join(w for p, w in EXTRA_COND if re.search(p, text or "", re.I))


def mk(url, title, code, price, avail, vendor="", pre=False, note="", body=""):
    t = (title or "").strip()
    ew = extra_words(t + " " + note)
    if ew:
        t = t + " (" + ew + ")"
    q = ppr.product(url, t, code or "", price, avail, vendor=vendor or "", pre=pre)
    q["body_html"] = body or ""
    return q


# ================================================================== shops
SHOPS = {
    "DreamDiecast": dict(host="dreamdiecast.in", country="IN", currency="INR", kind="dreamdiecast",
                         pages=["https://dreamdiecast.in/", "https://dreamdiecast.in/products"],
                         sitemap="https://dreamdiecast.in/sitemap.xml", cap=200),
    "Minifygram": dict(host="minifygram.com", country="IN", currency="INR", kind="minifygram",
                       sitemap="https://minifygram.com/sitemap.xml", cap=80),
    "1isto64": dict(host="1isto64.com", country="IN", currency="INR", kind="isto64",
                    sitemap="https://1isto64.com/sitemap.xml", cap=500),
    "Daily Diecast": dict(host="dailydiecast.shop", country="SG", currency="SGD", kind="ecwid_list", cap=60),
    "Star Hobby": dict(host="store-starhobby.com", country="JP", currency="JPY", kind="colorme",
                       sitemap="https://store-starhobby.com/sitemap.xml", cap=260),
    "Karz and Dolls": dict(host="www.karzanddolls.com", country="IN", currency="INR", kind="karz", cap=60,
                           lists=["/mini-gt/mini-gt", "/mini-gt/kaido-house", "/mini-gt/mini-gt-blister-pack",
                                  "/hot-wheels/car-culture", "/hot-wheels/boulevard-series", "/hot-wheels/pop-culture",
                                  "/hot-wheels/mainlines", "/hot-wheels/team-transport", "/hot-wheels/card-art-premiums",
                                  "/hot-wheels/fast-and-furious", "/inno64/inno64-model-cars", "/pop-race/pop-race",
                                  "/tarmac-works/tarmac-works", "/spark-model/spark-64-scale", "/spark-model/schuco-64-scale",
                                  "/pre-orders/pre-order-mini-gt", "/pre-orders/pre-orders-pop-race"]),
    "O Mundo das Minis": dict(host="www.omundodasminis.com.br", country="BR", currency="BRL", kind="nuvem", cap=150),
    "Artminis": dict(host="www.artminis.com.br", country="BR", currency="BRL", kind="nuvem", cap=260),
    # 23 Dec 2026: Brazilian Nuvemshop shops, public /produtos list pages, reais.
    "KaidoHouse Brasil": dict(host="www.kaidohouse.com.br", country="BR", currency="BRL", kind="nuvem", cap=40),
    "MF Minis": dict(host="mfminis.com.br", country="BR", currency="BRL", kind="nuvem", cap=40),
    "Max's Garagem": dict(host="maxgaragem.com", country="BR", currency="BRL", kind="nuvem", cap=60),
    # 23 Dec 2026: Brazilian Loja Integrada shops. List pages carry the SKU, the selling price and stock.
    # robots.txt asks for 10 seconds between requests. The Pix line is a payment discount, not the shelf price.
    "Paulo da Venda": dict(host="www.paulodavenda.com.br", country="BR", currency="BRL", kind="loja_integrada",
                           lists=["/miniaturas-e-colecionaveis"], cap=50),
    "City Diecast": dict(host="www.citydiecast.com.br", country="BR", currency="BRL", kind="loja_integrada",
                         lists=["/marcas"], cap=20),
    "Colibri Toys": dict(host="www.colibritoys.com", country="BR", currency="BRL", kind="loja_integrada",
                         lists=["/"], cap=20),
    "The Diecast Store": dict(host="www.thediecaststore.in", country="IN", currency="INR", kind="tds",
                              pages=["https://www.thediecaststore.in/catalog"], cap=10),
    # 23 Dec 2026: OGMini publishes its catalogue at /api/products (the same list the shop pages use).
    # robots.txt allows it. Pre-orders are not in stock. A flash-sale price is used only while the sale is open.
    "OGMini": dict(host="ogmini.com", country="IN", currency="INR", kind="ogmini", cap=50),
}


def new_reader(name, outdir, cap):
    cfg = SHOPS[name]
    f = Reader(cfg["host"], os.path.join(outdir, "cache", cfg["host"]), cap=cap)
    f.read_robots()
    return f


# ------------------------------------------------------------------ DreamDiecast (Next.js: product data in the page)
def dream_objs(t):
    return [o for o in json_objects(t, r'\{"id":"[0-9a-f\-]{36}","name":"') if "sku" in o]


def read_dreamdiecast(f, cfg, info):
    by = {}
    for u in cfg["pages"]:
        t = f.get(u)
        if t:
            for o in dream_objs(t):
                by.setdefault(o.get("slug") or o["id"], o)
    info["pages"] = len(cfg["pages"])
    sm = f.get(cfg["sitemap"])
    slugs = [re.sub(r".*/products/", "", x) for x in sitemap_locs(sm) if "/products/" in x and not x.endswith("/products")]
    missing = [s for s in slugs if s not in by]
    info["sitemap_products"] = len(slugs)
    info["missing_from_pages"] = len(missing)
    fetched = 0
    for s in missing:
        t = f.get("https://dreamdiecast.in/products/" + s)
        if not t:
            continue
        fetched += 1
        ps = ld_products(t)
        if ps:
            p = ps[0]
            off = p.get("offers") or {}
            if isinstance(off, list):
                off = off[0] if off else {}
            by[s] = {"slug": s, "name": p.get("name") or "", "sku": p.get("sku") or p.get("mpn") or "",
                     "price": money(off.get("price")), "brand": (p.get("brand") or {}).get("name") if isinstance(p.get("brand"), dict) else (p.get("brand") or ""),
                     "status": "In Stock" if "InStock" in str(off.get("availability")) else ("Pre-Order" if "PreOrder" in str(off.get("availability")) else "Out"),
                     "listingType": "pre-order" if ("pre-order" in s or "PreOrder" in str(off.get("availability"))) else "in-stock",
                     "stock": 1 if "InStock" in str(off.get("availability")) else 0, "condition": "", "category": "",
                     "from_product_page": True, "availability": str(off.get("availability"))}
    info["product_pages_read"] = fetched
    out = []
    stats = {"preorder": 0, "loose": 0}
    for s, o in by.items():
        pre = (o.get("listingType") == "pre-order") or (o.get("status") == "Pre-Order") or o.get("isPreorder") is True
        stats["preorder"] += pre
        stock = o.get("stock")
        avail = (not pre) and o.get("status") == "In Stock" and isinstance(stock, (int, float)) and stock > 0
        cond = str(o.get("condition") or "")
        loose = "loose" in cond.lower()
        stats["loose"] += loose
        price = money(o.get("price"))
        if pre:
            price = None          # a pre-order shows only the booking advance
        note = ("loose opened" if loose else "") + (" bundle set" if str(o.get("category")) == "Bundle" else "")
        scale = str(o.get("scale") or "").replace("/", ":")
        title = (o.get("name") or "") + ((" " + scale) if re.match(r"^1:\d+$", scale) and not re.search(r"1\s*[/:]\s*\d", o.get("name") or "") else "")
        out.append(mk("https://dreamdiecast.in/products/" + s, title, str(o.get("sku") or ""), price, avail and bool(price),
                      vendor=str(o.get("brand") or ""), pre=pre, note=note))
    info.update(stats)
    return out


# ------------------------------------------------------------------ Minifygram (brand pages carry every product)
def minify_objs(t):
    out = []
    for m in re.finditer(r'\{id:"([0-9a-f\-]{36})",slug:"([^"]*)",name:"((?:[^"\\]|\\.)*)"', t):
        seg = t[m.start():m.start() + 2500]
        end = seg.find("holdBoxEnabled")
        seg = seg[:end] if end > 0 else seg
        def g(k, pat=r'"((?:[^"\\]|\\.)*)"'):
            mm = re.search(k + r":" + pat, seg)
            return mm.group(1) if mm else None
        out.append({"id": m.group(1), "slug": m.group(2), "name": m.group(3), "brand": g("brand"), "scale": g("scale"),
                    "category": g("category"), "condition": g("condition"), "price": money(g("price", r"([\d.]+)")),
                    "bookingAmount": g("bookingAmount", r"([\d.]+)"), "type": g("type"),
                    "stockLeft": g("stockLeft", r"(-?\d+)"), "soldOut": g("soldOut", r"(![01]|true|false)")})
    return out


def read_minifygram(f, cfg, info):
    sm = f.get(cfg["sitemap"])
    brands = [x for x in sitemap_locs(sm) if "/brand/" in x or "/category/" in x]
    by = {}
    for u in brands:
        t = f.get(u)
        if not t:
            continue
        for o in minify_objs(t):
            by.setdefault(o["slug"], o)
    info["list_pages"] = len(brands)
    allp = [x for x in sitemap_locs(sm) if "/product/" in x]
    info["sitemap_products"] = len(allp)
    info["not_on_brand_pages"] = len([x for x in allp if re.sub(r".*/product/", "", x) not in by])
    out = []
    pre_n = 0
    for s, o in by.items():
        pre = o.get("type") == "preorder" or (o.get("category") or "").lower() == "pre-orders"
        pre_n += pre
        sold = o.get("soldOut") in ("!0", "true")
        stock = int(o["stockLeft"]) if o.get("stockLeft") not in (None, "") else None
        avail = (not pre) and (not sold) and (stock is None or stock > 0)
        cond = o.get("condition") or ""
        title = o["name"] + ((" " + o["scale"]) if o.get("scale") and not re.search(r"1\s*[/:]\s*\d", o["name"]) else "")
        code = ""
        m = re.search(r"\b(MGT\s?\d{3,5}[A-Z\-]*|KHMG\s?\d{2,3})\b", o["name"], re.I)
        if m:
            code = m.group(1).replace(" ", "").upper()
            mm = re.match(r"^(MGT)(\d{3,4})$", code)
            if mm:
                code = "MGT" + mm.group(2).zfill(5)
        out.append(mk("https://minifygram.com/product/" + s, title, code, o.get("price"), avail and bool(o.get("price")),
                      vendor=o.get("brand") or "", pre=pre, note=cond))
    info["preorder"] = pre_n
    return out


# ------------------------------------------------------------------ 1isto64 (one product page per item, JSON-LD)
def read_isto64(f, cfg, info):
    sm = f.get(cfg["sitemap"])
    urls = [x for x in sitemap_locs(sm) if "/products/" in x]
    info["sitemap_products"] = len(urls)
    out = []
    n = 0
    for u in urls:
        t = f.get(u)
        if not t:
            continue
        n += 1
        ps = ld_products(t)
        if not ps:
            continue
        p = ps[0]
        off = p.get("offers") or {}
        if isinstance(off, list):
            off = off[0] if off else {}
        av = str(off.get("availability"))
        txt = ppr.clean(t)
        pre = bool(re.search(r"\bpre-?order\b", (p.get("name") or "") + " " + u, re.I)) or "PreOrder" in av
        b = p.get("brand")
        b = b.get("name") if isinstance(b, dict) else (b or "")
        desc = p.get("description") or ""
        out.append(mk(u, p.get("name") or "", p.get("sku") or "", money(off.get("price")), "InStock" in av and not pre,
                      vendor=b, pre=pre, body=desc))
    info["product_pages_read"] = n
    return out


# ------------------------------------------------------------------ Daily Diecast (Ecwid list pages, ?offset=N, 60 a page)
def ecwid_rows(t):
    out = []
    for b in re.split(r'(?=<div class="grid-product grid-product--id-)', t)[1:]:
        m = re.search(r'class="grid-product__title" title="([^"]*)"', b)
        href = re.search(r'class="grid-product__title"[^>]*href="([^"]+)"', b) or re.search(r'href="([^"]+)" class="grid-product__title"', b)
        if not m or not href:
            continue
        head = b[:200]
        oos = "outOfStock" in head
        pm = re.search(r'grid-product__price-value[^>]*>(.*?)</div>', b, re.S)
        price = money(ppr.clean(pm.group(1))) if pm else None
        label = " ".join(ppr.clean(x) for x in re.findall(r'class="label__text">(.*?)</div>', b, re.S))
        out.append({"url": _html.unescape(href.group(1)), "title": _html.unescape(m.group(1)), "price": price,
                    "oos": oos, "label": label})
    return out


def read_ecwid_list(f, cfg, info):
    base = "https://%s/" % cfg["host"]
    rows = {}
    off = 0
    total = None
    pages = 0
    while True:
        t = f.get(base if off == 0 else base + "?offset=%d" % off)
        if not t:
            info["complete"] = False
            break
        pages += 1
        rs = ecwid_rows(t)
        new = [r for r in rs if r["url"] not in rows]
        for r in rs:
            rows.setdefault(r["url"], r)
        m = re.search(r"pager__count-pages\">\s*\d+\s*-\s*\d+\s*of\s*(\d+)", t)
        if m:
            total = int(m.group(1))
        if not new or (total and len(rows) >= total) or off > 5000:
            break
        off += 60
    info["list_pages"] = pages
    info["listed_total"] = total
    out = []
    pre_n = 0
    for r in rows.values():
        pre = bool(re.search(r"pre-?order|preorder", r["title"] + " " + r["label"] + " " + r["url"], re.I)) or "ETA" in r["label"]
        pre_n += pre
        code = ""
        m = re.search(r"\(([^()]{3,30})\)\s*(?:\||$)", r["title"])
        if m:
            code = m.group(1).strip()
        out.append(mk(r["url"], r["title"], code, r["price"], (not r["oos"]) and (not pre) and bool(r["price"]), pre=pre,
                      note=r["label"]))
    info["preorder"] = pre_n
    return out


# ------------------------------------------------------------------ Star Hobby (Colorme): group lists show sold out; codes only on product pages
def colorme_units(t):
    out = []
    for u in re.findall(r'(?s)<li class="[^"]*productlist-unit.*?</li>', t):
        m = re.search(r'href="\?pid=(\d+)"', u)
        if not m:
            continue
        title = re.search(r'(?s)<div>\s*<a href="\?pid=\d+">(.*?)</a>', u)
        txt = ppr.clean(u)
        out.append({"pid": m.group(1), "title": ppr.clean(title.group(1)) if title else "", "sold": "SOLD OUT" in txt.upper(),
                    "text": txt})
    return out


def colorme_product(t):
    m = re.search(r'"model_number":"([^"]*)"', t)
    code = m.group(1) if m else ""
    m = re.search(r'"stock_num":(-?\d+|null)', t)
    stock = m.group(1) if m else None
    m = re.search(r'"sales_price_including_tax":([\d.]+)', t)
    price = float(m.group(1)) if m else None
    av = re.search(r'"availability":\s*"([^"]+)"', t)
    return {"code": code, "stock": stock, "price": price, "availability": av.group(1) if av else ""}


def read_colorme(f, cfg, info):
    sm = f.get(cfg["sitemap"])
    locs = sitemap_locs(sm)
    groups = [x for x in locs if "mode=grp" in x or "mode=cate" in x]
    units = {}
    pages = 0
    for g in groups:
        n = 1
        while n < 60:
            u = g + ("&page=%d" % n if n > 1 else "")
            t = f.get(u)
            if not t:
                break
            pages += 1
            us = colorme_units(t)
            new = [x for x in us if x["pid"] not in units]
            for x in us:
                units.setdefault(x["pid"], x)
            if not us or (n > 1 and not new):
                break
            if ("page=%d" % (n + 1)) not in t:
                break
            n += 1
    info["list_pages"] = pages
    info["listed"] = len(units)
    instock = [x for x in units.values() if not x["sold"]]
    info["in_stock_on_lists"] = len(instock)
    out = []
    read = 0
    for x in units.values():
        url = "https://%s/?pid=%s" % (cfg["host"], x["pid"])
        if x["sold"]:
            out.append(mk(url, x["title"], "", None, False))
            continue
        t = f.get(url)
        if not t:
            continue
        read += 1
        d = colorme_product(t)
        pre = bool(re.search(r"予約", x["title"] + " " + x["text"]))
        avail = (d["stock"] not in ("0", None)) and "SoldOut" not in d["availability"] and not pre
        out.append(mk(url, x["title"], d["code"], d["price"], avail and bool(d["price"]), pre=pre))
    info["product_pages_read"] = read
    return out


# ------------------------------------------------------------------ Karz and Dolls (Next.js category pages carry products)
KARZ_SKU = re.compile(r"^\s*(MINI\s*GT|KHMG|KAIDO\s*HOUSE)\s*#?\s*(\d{1,5})\s*([A-Z])?\s*$", re.I)


def karz_code(sku, name):
    m = KARZ_SKU.match(sku or "")
    if m:
        pre = "KHMG" if re.search(r"KHMG|KAIDO", m.group(1), re.I) else "MGT"
        if pre == "MGT" and re.search(r"kaido", name or "", re.I) and re.search(r"KHMG", sku or "", re.I):
            pre = "KHMG"
        return pre + m.group(2).zfill(5 if pre == "MGT" else 3) + (("-" + m.group(3).upper()) if m.group(3) else "")
    return (sku or "").strip()


def read_karz(f, cfg, info):
    by = {}
    pages = 0
    for p in cfg["lists"]:
        t = f.get("https://%s%s" % (cfg["host"], p))
        if not t:
            continue
        pages += 1
        m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>', t, re.S)
        if not m:
            continue
        pp = json.loads(m.group(1)).get("props", {}).get("pageProps", {})
        for x in pp.get("products") or []:
            by.setdefault(x["id"], dict(x, _list=p))
    info["list_pages"] = pages
    out = []
    pre_n = 0
    for x in by.values():
        pre = bool(x.get("is_preorder")) or "pre-order" in x["_list"]
        pre_n += pre
        name = x.get("pro_name") or ""
        price = money(x.get("dis_price")) or money(x.get("act_price"))
        if pre and x.get("preorder_price"):
            price = None
        avail = bool(x.get("in_stock")) and not pre and bool(price)
        code = karz_code(x.get("sku"), name)
        out.append(mk("https://%s/product/%s" % (cfg["host"], x.get("slug") or x["id"]), name, code, price, avail, pre=pre,
                      note=x.get("product_sname") or ""))
    info["preorder"] = pre_n
    return out


# ------------------------------------------------------------------ OGMini (public /api/products list, 50 a page)
def read_ogmini(f, cfg, info):
    out, page, pages, pre_n = [], 1, 1, 0
    now = datetime.datetime.now(datetime.timezone.utc)
    while page <= pages and page <= 80:
        t = f.get("https://%s/api/products?page=%d&limit=50" % (cfg["host"], page))
        if not t:
            break
        try:
            d = json.loads(t)
        except Exception:
            break
        pages = int(d.get("pages") or 1)
        for p in d.get("products") or []:
            slug = p.get("seo_slug") or p.get("id") or ""
            if not slug:
                continue
            pre = bool(p.get("is_preorder"))
            pre_n += pre
            price = money(p.get("price"))
            flash = money(p.get("flash_sale_price"))
            until = p.get("flash_sale_until") or ""
            if flash and until:
                try:
                    end = datetime.datetime.fromisoformat(str(until).replace("Z", "+00:00"))
                    if end.tzinfo is None:
                        end = end.replace(tzinfo=datetime.timezone.utc)
                    if end > now:
                        price = flash
                except ValueError:
                    pass
            try:
                stock = int(p.get("inventory_count") or 0)
            except (TypeError, ValueError):
                stock = 0
            avail = (not pre) and stock > 0 and bool(price) and p.get("is_active", True)
            title = (p.get("name") or "").strip()
            scale = (p.get("scale") or "").strip()
            if scale and scale not in title:
                title = (title + " " + scale).strip()
            out.append(mk("https://%s/product/%s" % (cfg["host"], slug), title, p.get("sku") or "",
                          price, avail, vendor=p.get("brand") or "", pre=pre,
                          body=p.get("description") or ""))
        page += 1
    info["pages"] = page - 1
    info["preorder"] = pre_n
    return out


# ------------------------------------------------------------------ The Diecast Store (catalogue data in /catalog)
def read_tds(f, cfg, info):
    t = f.get(cfg["pages"][0])
    cars = json_objects(t or "", r'\{"id":"[a-z0-9]+","slug":"')
    cars = [c for c in cars if "variants" in c or "modelBrand" in c]
    info["pages"] = 1
    out = []
    seen = set()
    for c in cars:
        if c.get("slug") in seen:
            continue
        seen.add(c.get("slug"))
        vs = c.get("variants") or [{}]
        for v in vs:
            scale = str(v.get("scale") or c.get("scale") or "")
            price = money(v.get("price")) or money(c.get("price"))
            stock = v.get("stock", c.get("stock"))
            title = "%s %s %s" % (c.get("modelBrand") or "", c.get("name") or "", scale)
            out.append(mk("https://www.thediecaststore.in/product/" + str(c.get("slug")), title.strip(), "", price,
                          isinstance(stock, (int, float)) and stock > 0 and bool(price), vendor=str(c.get("modelBrand") or ""),
                          note=str(c.get("condition") or "")))
    return out


# ------------------------------------------------------------------ O Mundo das Minis and Artminis (Nuvemshop list pages, JSON-LD)
def read_nuvem(f, cfg, info):
    base = "https://%s/produtos/page/%%d/" % cfg["host"]
    by = {}
    pages = 0
    n = 1
    while n <= cfg.get("max_pages", 250):
        t = f.get(base % n)
        if not t:
            if n == 1 or f.errors:
                info["complete"] = False
            break
        pages += 1
        new = 0
        for p in ld_products(t):
            u = (p.get("mainEntityOfPage") or {}).get("@id") if isinstance(p.get("mainEntityOfPage"), dict) else p.get("url")
            if u and u not in by:
                by[u] = p
                new += 1
        if not new:
            break
        n += 1
    info["list_pages"] = pages
    out = []
    pre_n = 0
    for u, p in by.items():
        name = _html.unescape(p.get("name") or "")
        desc = _html.unescape(p.get("description") or "")
        pre = bool(re.search(r"pr[ée][- ]?venda", name + " " + desc + " " + u, re.I))
        pre_n += pre
        off = p.get("offers") or {}
        if isinstance(off, list):
            off = off[0] if off else {}
        avail = "InStock" in str(off.get("availability")) and not pre
        price = money(off.get("price"))
        b = p.get("brand")
        b = b.get("name") if isinstance(b, dict) else (b or "")
        out.append(mk(u, name, p.get("sku") or "", price, avail and bool(price), vendor=_html.unescape(b or ""), pre=pre,
                      body=desc))
    info["preorder"] = pre_n
    return out


# ------------------------------------------------------------------ Loja Integrada list pages (Paulo da Venda, City Diecast, Colibri Toys)
LI_TILE = re.compile(r'(?is)<div class="listagem-item([^"]*)"[^>]*>(.*?)(?=<div class="listagem-item|\Z)')
LI_PRE = re.compile(r"pr[ée][- ]?venda|\bchegando\b", re.I)


def li_price(tile):
    """The shop's selling price. A Pix figure is a payment discount and is not used."""
    m = re.search(r'data-sell-price="([\d.]+)"', tile)
    if m:
        return money(m.group(1))
    m = re.search(r'(?is)class="preco-promocional[^"]*"[^>]*>\s*R\$\s*([\d.]+,\d{2})', tile)
    if m:
        return money(m.group(1))
    m = re.search(r'(?is)class="preco-venda[^"]*"[^>]*>\s*R\$\s*([\d.]+,\d{2})', tile)
    return money(m.group(1)) if m else None


def read_loja_integrada(f, cfg, info):
    by = {}
    pages = 0
    for path in cfg["lists"]:
        n = 1
        while n <= cfg.get("max_pages", 80):
            url = "https://%s%s" % (cfg["host"], path)
            if n > 1:
                url += ("&" if "?" in path else "?") + "pagina=%d" % n
            t = f.get(url)
            if not t:
                if n == 1 or f.errors:
                    info["complete"] = False
                break
            pages += 1
            new = 0
            for m in LI_TILE.finditer(t):
                cls, tile = m.group(1), m.group(2)
                href = re.search(r'href="(https://[^"]+)"[^>]*class="nome-produto', tile) or re.search(
                    r'class="nome-produto[^"]*"[^>]*href="(https://[^"]+)"', tile)
                if not href:
                    href = re.search(r'href="(https://%s/[^"]+)"' % re.escape(cfg["host"]), tile)
                name = re.search(r'(?is)class="nome-produto[^"]*"[^>]*>(.*?)</a>', tile)
                sku = re.search(r'(?is)class="produto-sku[^"]*"[^>]*>(.*?)</div>', tile)
                if not href or not name:
                    continue
                u = _html.unescape(href.group(1))
                if u in by:
                    continue
                title = _html.unescape(re.sub(r"<[^>]+>", "", name.group(1))).strip()
                code = _html.unescape(re.sub(r"<[^>]+>", "", sku.group(1))).strip() if sku else ""
                price = li_price(tile)
                pre = bool(LI_PRE.search(title + " " + u))
                avail = "indisponivel" not in cls and not pre and bool(price)
                by[u] = mk(u, title, code, price, avail, pre=pre)
                new += 1
            if not new:
                break
            n += 1
    info["list_pages"] = pages
    info["preorder"] = sum(1 for p in by.values() if "pre-order" in (p.get("tags") or []))
    return list(by.values())


# LD-111 trial holds (16 Dec 2026): a listing that is part of a bundle, an accessory, or priced as a placeholder
# is marked as a set, so read_shop keeps it apart from the normal prices.
# Catalogue entries that are themselves packs or accessories (Majorette giftpacks and playsets, MGTAC dioramas)
# count their own listing as ordinary, so a "(set)" word does not hold them. Those listings are made unavailable instead.
PACK_WORDS = re.compile(r"gift ?pack|gift ?set|playset|\btents?\b|\bdioramas?\b", re.I)
PLACEHOLDER_MAX = 1.0     # Daily Diecast KHMG096 was listed at 1.0, not a real price


def hold_listings(name, products, info):
    held = 0
    for p in products:
        t = p.get("title") or ""
        why = "pack or accessory" if PACK_WORDS.search(t) and p.get("variants") else None
        price = (p.get("variants") or [{}])[0].get("price")
        if name == "Daily Diecast" and price is not None and float(price) <= PLACEHOLDER_MAX:
            why = "placeholder price"
        if why:
            for v in p["variants"]:
                v["available"] = False
            held += 1
    info["held_back"] = held


def crawl_shop(name, outdir, fresh=False):
    """Same shape as tools/product_page_reader.crawl_shop, for the daily refresh."""
    return crawl(name, outdir, fresh=fresh)


LIVE = ("Daily Diecast", "DreamDiecast", "1isto64", "O Mundo das Minis", "Artminis", "Star Hobby",
        "OGMini", "Karz and Dolls",
        "KaidoHouse Brasil", "MF Minis", "Max's Garagem", "Paulo da Venda", "City Diecast", "Colibri Toys")


READERS = {"dreamdiecast": read_dreamdiecast, "minifygram": read_minifygram, "isto64": read_isto64,
           "ecwid_list": read_ecwid_list, "colorme": read_colorme, "karz": read_karz, "tds": read_tds,
           "nuvem": read_nuvem, "ogmini": read_ogmini, "loja_integrada": read_loja_integrada}


def crawl(name, outdir, fresh=False):
    cfg = SHOPS[name]
    cdir = os.path.join(outdir, "cache", cfg["host"])
    state_f = os.path.join(outdir, "last_crawl.json")
    state = json.load(open(state_f)) if os.path.exists(state_f) else {}
    today = datetime.date.today().isoformat()
    if fresh and os.path.isdir(cdir):               # the daily run starts from nothing, so no page is older than today
        for fn in os.listdir(cdir):
            os.remove(os.path.join(cdir, fn))
    info = {"shop": name, "host": cfg["host"], "country": cfg["country"], "currency": cfg["currency"], "complete": True}
    products = []
    try:
        f = new_reader(name, outdir, cfg.get("cap", 200))
        if state.get(name) == today and not fresh:
            pass
        products = READERS[cfg["kind"]](f, cfg, info)
        hold_listings(name, products, info)
        errs = list(f.errors)
        if name == "Star Hobby":
            # three category addresses in the shop's sitemap answer 404 (gone); they are not a failed read
            gone = [e for e in errs if "HTTPError404" in e and "mode=cate" in e]
            if gone:
                info["gone_categories"] = len(gone)
            errs = [e for e in errs if e not in gone]
        if errs or f.refused:
            info["complete"] = False
        info["errors"] = errs[:10]
        info["refused"] = f.refused[:10]
        info["live_requests"] = f.live
    except (Stop, ppr.Blocked) as e:
        info["complete"] = False
        info["stopped"] = str(e)
    state[name] = today
    json.dump(state, open(state_f, "w"), indent=1)
    os.makedirs(os.path.join(outdir, "products"), exist_ok=True)
    json.dump(products, open(os.path.join(outdir, "products", name.replace(" ", "_") + ".json"), "w"), ensure_ascii=False)
    json.dump(info, open(os.path.join(outdir, "products", name.replace(" ", "_") + ".info.json"), "w"), ensure_ascii=False, indent=1)
    return products, info


if __name__ == "__main__":
    out = sys.argv[1]
    for n in sys.argv[2:]:
        p, i = crawl(n, out)
        print(n, len(p), json.dumps(i, ensure_ascii=False), flush=True)

"""Reader for shops that only have public product pages (LD-111 trial, 15 December 2026).

Shops without a Shopify or WooCommerce product feed show a catalogue as ordinary HTML pages. This module
reads such pages politely and hands back Shopify-shaped product dicts, so tools/refresh_prices.read_shop
(by SKU, by token, tools/brand_matcher, tools/listing_tags and the vendor/brand clash check) judges them
exactly as it judges every other shop. Standard library only.

Rules it keeps, in code:
  * robots.txt is read first and every path is checked with tools/shop_robots (our own token, then "*");
    a Crawl-delay is honoured, never less than 2 seconds between two requests to one shop.
  * public catalogue pages only: no login, no search form, no cart, no trade or hidden prices.
  * one polite crawl a day at most; pages are cached on disk so a rerun the same day asks for nothing new.
  * a hard cap on requests per shop (REQUEST_CAP) so a trial stays small.
Nothing here writes to p/prices.json, Supabase or index.html.
"""
import hashlib
import html as _html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shop_robots  # noqa: E402

UA = {"User-Agent": "myMINI164-price-check (+https://mymini164.com; support@mymini164.com)"}
DELAY = 2.0
REQUEST_CAP = 120


class Blocked(Exception):
    pass


class Fetcher:
    def __init__(self, host, cache_dir, cap=REQUEST_CAP):
        self.host, self.cache_dir, self.cap = host, cache_dir, cap
        os.makedirs(cache_dir, exist_ok=True)
        self.live = 0
        self.last = 0.0
        self.refused = []
        self.errors = []
        self.robots = None
        self.delay = DELAY
        self.cached_only = False

    def _raw(self, url):
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=45) as r:
            raw = r.read(4000000)
            cs = r.headers.get_content_charset()
        m = re.search(rb'charset=["\']?([A-Za-z0-9_\-]+)', raw[:6000])
        enc = cs or (m.group(1).decode() if m else "utf-8")
        try:
            return raw.decode(enc, "replace")
        except LookupError:
            return raw.decode("utf-8", "replace")

    def _wait(self):
        gap = time.time() - self.last
        if gap < self.delay:
            time.sleep(self.delay - gap)
        self.last = time.time()

    def read_robots(self):
        f = os.path.join(self.cache_dir, "robots.txt")
        if os.path.exists(f):
            self.robots = open(f, encoding="utf-8").read()
        else:
            try:
                self._wait()
                self.robots = self._raw("https://%s/robots.txt" % self.host)
                if re.search(r"<html|<!doctype", self.robots[:300], re.I):
                    self.robots = ""            # an HTML page is not a robots file: no rules
            except urllib.error.HTTPError as e:
                if 400 <= e.code < 500:
                    self.robots = ""
                else:
                    raise Blocked("robots.txt HTTP %s" % e.code)
            except Exception as e:
                raise Blocked("robots.txt unreadable (%s)" % type(e).__name__)
            open(f, "w", encoding="utf-8").write(self.robots)
        self.delay = max(DELAY, shop_robots.crawl_delay(self.robots))
        return self.robots

    def get(self, url):
        """The page text, or None when robots.txt does not allow it, the cap is reached or the page fails."""
        if self.robots is None:
            self.read_robots()
        u = urllib.parse.urlparse(url)
        path = u.path + ("?" + u.query if u.query else "")
        if not shop_robots.allowed(self.robots, path):
            self.refused.append(url)
            return None
        f = os.path.join(self.cache_dir, hashlib.md5(url.encode()).hexdigest()[:16] + ".html")
        if os.path.exists(f):
            return open(f, encoding="utf-8").read()
        if self.cached_only:
            self.errors.append("not cached (second crawl today refused): " + url)
            return None
        if self.live >= self.cap:
            self.errors.append("cap reached before " + url)
            return None
        t = None
        for attempt in range(3):                    # a cut-off download (IncompleteRead) is tried again, up to 3 times
            try:
                self._wait()
                self.live += 1
                t = self._raw(url)
                break
            except Exception as e:
                err = e
                if isinstance(e, urllib.error.HTTPError) and 400 <= e.code < 500:
                    break
        if t is None:
            e = err
        if t is None:
            self.errors.append("%s %s" % (url, type(e).__name__ + str(getattr(e, "code", ""))))
            return None
        open(f, "w", encoding="utf-8").write(t)
        return t


# ---------------------------------------------------------------- text helpers
def clean(s):
    s = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", s or "")
    s = _html.unescape(re.sub(r"<[^>]+>", " ", s))
    return re.sub(r"\s+", " ", s).strip()


def yen(s):
    m = re.search(r"([\d,]{2,9})\s*円", s or "")
    return float(m.group(1).replace(",", "")) if m else None


def eur(s):
    m = re.search(r"(\d{1,5}(?:[.,]\d{2}))", s or "")
    return float(m.group(1).replace(".", "").replace(",", ".")) if m and "," in m.group(1) else (float(m.group(1)) if m else None)


# brand words in the languages the shops use -> the English brand the matcher knows
BRAND_WORDS = [
    ("Spark", r"スパーク|\bspark\b"), ("Minichamps", r"ミニチャンプス|minichamps|maxichamps|paul.?s model art"),
    ("Norev", r"ノレブ|\bnorev\b"), ("TLV", r"トミカリミテッドヴィンテージ|tomica limited vintage|\btlv\b|\blv-[nu]?\d"),
    ("Tomica", r"トミカ|tomica"), ("Kyosho", r"京商|kyosho"), ("Hot Wheels", r"ホットウィール|hot ?wheels"),
    ("Mini GT", r"ミニgt|mini ?gt|kaido ?house"), ("Greenlight", r"グリーンライト|green ?light"),
    ("Ignition Model", r"イグニッション|ignition"), ("Tarmac Works", r"ターマック|tarmac"),
]
BRAND_WORDS = [(b, re.compile(p, re.I)) for b, p in BRAND_WORDS]


def brand_of(text):
    for b, p in BRAND_WORDS:
        if p.search(text or ""):
            return b
    return ""


# condition and pack words in Japanese, German and Dutch, added in English so tools/listing_tags sees them
COND = [
    (r"中古|使用済|開封済|開封品|プレオウンド|gebraucht|tweedehands|2nd hand", "pre-owned"),
    (r"箱[傷痛]み|箱潰れ|箱ダメージ|ダメージ|キズあり|傷あり|難あり|訳あり|アウトレット|ジャンク|beschädigt|defekt|schade|beschadigd|b-ware", "damaged"),
    (r"直筆|サイン入|サイン付|autograph|signiert", "signed"),
    (r"セット|\d+台組|BOX販売|ボックス販売|ケース販売|assortment|sortiment", "set"),
]
COND = [(re.compile(p, re.I), w) for p, w in COND]


def condition_words(text):
    return " ".join(w for p, w in COND if p.search(text or ""))


def scale_in(text):
    m = re.search(r"(?<!\d)1\s?[/:]\s?(\d{1,3})(?!\d)", text or "")
    return "1:%s" % m.group(1) if m else ""


def slug(url):
    p = urllib.parse.urlparse(url)
    return re.sub(r"[^A-Za-z0-9_.-]+", "-", (p.path + ("-" + p.query if p.query else "")).strip("/"))[:120] or "home"


def product(url, title, code, price, avail, vendor="", extra="", pre=False, tags=()):
    """A Shopify-shaped product dict that tools/refresh_prices.read_shop understands."""
    t = (title or "").strip()
    cw = condition_words(t + " " + extra)
    return {"id": url, "handle": slug(url), "title": (t + (" (%s)" % cw if cw else "")).strip(),
            "vendor": vendor or brand_of(t + " " + code), "product_type": scale_in(t), "tags": list(tags) + (["pre-order"] if pre else []),
            "url": url, "body_html": "",
            "variants": [{"id": 1, "sku": (code or "").strip(), "price": ("%.2f" % price) if price else None,
                          "available": bool(avail), "title": "Default Title"}]}


SOLD = re.compile(r"sold ?out|売り?切れ|品切れ|在庫なし|在庫切れ|入荷待ち|販売終了|完売|ausverkauft|nicht lieferbar|uitverkocht", re.I)
PREORD = re.compile(r"予約|入荷予定|pre-?order|vorbestell|reserv", re.I)


# ---------------------------------------------------------------- platform: ショップサーブ (shopserve)
def shopserve_list(t, base):
    """Grand Prix 21, KidBox, Romu Romu: /SHOP/<code>.html items in a category list, price in yen with tax.
    -> list of dicts and the page count."""
    out = []
    blocks = re.split(r'(?=<h2 class="goods">)', t)
    for b in blocks[1:]:
        m = re.match(r'<h2 class="goods">\s*<a href="([^"]+)">(.*?)</a>', b, re.S)
        if not m:
            continue
        href, title = m.group(1), clean(m.group(2))
        blk = b[len('<h2 class="goods">'):2500].split('<h2 class="goods">', 1)[0]
        pm = re.search(r'<div class="price">(.*?)</div>', blk, re.S) or re.search(r'<div class="fixed">(.*?)</div>', blk, re.S)
        price = yen(clean(pm.group(1))) if pm else yen(clean(blk))
        txt = clean(blk)
        out.append({"url": urllib.parse.urljoin(base, href), "title": title, "price": price,
                    "avail": not SOLD.search(txt), "pre": bool(PREORD.search(txt + title))})
    pg = re.search(r"(\d+)/(\d+)ページ", t)
    return out, int(pg.group(2)) if pg else 1


def shopserve_list2(t, base):
    """The newer shopserve template (Grand Prix 21): <section class="column4"> with the price in yen and a stock mark."""
    out = []
    for b in re.split(r'(?=<section class="column4">)', t)[1:]:
        blk = b[:3000]
        m = re.search(r'<h2><a href="([^"]+)"[^>]*>(.*?)</a></h2>', blk, re.S)
        if not m:
            continue
        pm = re.search(r'class="selling_price">([^<]+)<', blk)
        price = None
        if pm:
            n = re.search(r"([\d,]{2,9})", _html.unescape(pm.group(1)).replace("¥", " ").replace("￥", " "))
            price = float(n.group(1).replace(",", "")) if n else None
        st = re.search(r'sps-itemList-stockDisp">([^<]*)<', blk)
        stock = clean(st.group(1)) if st else ""
        txt = clean(blk)
        out.append({"url": urllib.parse.urljoin(base, m.group(1)), "title": clean(m.group(2)), "price": price,
                    "avail": not (SOLD.search(txt) or "×" in stock or "✕" in stock), "pre": bool(PREORD.search(txt))})
    q = re.search(r"(\d+)件中(\d+)件[～〜~](\d+)件", t)
    pages = 1
    if q and int(q.group(3)) >= int(q.group(2)):
        per = int(q.group(3)) - int(q.group(2)) + 1
        pages = -(-int(q.group(1)) // per) if per else 1
    return out, pages


def code_from_url(u):
    m = re.search(r"/SHOP/([^/]+)\.html", u)
    return m.group(1) if m else ""


# ---------------------------------------------------------------- platform: makeshop
def makeshop_list(t, base):
    out = []
    for b in re.split(r'(?=<div class="M_innerBox">)', t)[1:]:
        m = re.search(r'<p class="M_cl_name"><a href="([^"]+)">(.*?)</a>', b, re.S)
        if not m:
            continue
        blk = b[:3000]
        title = clean(m.group(2))
        pm = re.search(r'M_cl_taxPrice">([^<]+)', blk)
        price = yen(pm.group(1)) if pm else yen(clean(blk))
        txt = clean(blk)
        out.append({"url": urllib.parse.urljoin(base, re.sub(r"/page\d+/.*$", "/", m.group(1))), "title": title, "price": price,
                    "avail": not SOLD.search(txt), "pre": bool(PREORD.search(txt + title))})
    pg = re.findall(r"/page(\d+)/", t)
    pages = max(int(x) for x in pg) if pg else 1
    tot = re.search(r"(\d[\d,]*)\s*件", t)
    if tot and out:
        pages = max(pages, -(-int(tot.group(1).replace(",", "")) // len(out)))
    return out, pages


# ---------------------------------------------------------------- platform: Shopware 5 (Modellautos Dresden)
def shopware5_list(t, base):
    imp = re.search(r'"impressions":\s*\[(.*?)\]\s*\}', t, re.S)
    items = {}
    if imp:
        for m in re.finditer(r'"name":\s*"((?:[^"\\]|\\.)*)",\s*"id":\s*"(\d+)",\s*"price":\s*"([\d.]+)",\s*"brand":\s*"((?:[^"\\]|\\.)*)"', imp.group(1)):
            items[m.group(2)] = {"title": json.loads('"%s"' % m.group(1)), "price": float(m.group(3)), "brand": json.loads('"%s"' % m.group(4))}
    seen, order = set(), []
    for m in re.finditer(r'href="(https://modellautos-dresden\.de/[^"?#]*?/(\d+)/([^"?#]+))(?:\?[^"#]*)?"', t):
        if m.group(1) not in seen and "/en/" not in m.group(1):
            seen.add(m.group(1))
            order.append((m.group(1), m.group(3)))
    out, used = [], set()
    for pid, it in items.items():            # the link whose address says the same words as the product name
        words = {w for w in re.split(r"[^a-z0-9]+", it["title"].lower().replace("ü", "u").replace("ö", "o").replace("ä", "a")) if len(w) > 2}
        best, score = None, 0
        for u, sl in order:
            if u in used:
                continue
            sc = len(words & set(re.split(r"[^a-z0-9]+", sl.lower())))
            if sc > score:
                best, score = u, sc
        if best and score >= max(3, int(0.7 * len(words))):
            used.add(best)
            out.append(dict(it, url=best, pid=pid))
    pg = re.findall(r"[?&]p=(\d+)", t)
    return out, (max(int(x) for x in pg) if pg else 1)


def shopware5_page(t):
    """Manufacturer number (HAN), EAN, stock on a Modellautos Dresden product page."""
    out = {}
    m = re.search(r'itemprop="sku">\s*([^<]+?)\s*<', t)
    out["sku"] = m.group(1) if m else ""
    m = re.search(r"HAN:\s*</strong>\s*<span[^>]*>\s*([^<]+?)\s*<", t)
    out["han"] = m.group(1).strip() if m else ""
    m = re.search(r'itemprop="gtin13">\s*([^<]+?)\s*<', t)
    out["ean"] = m.group(1) if m else ""
    out["avail"] = bool(re.search(r"schema.org/InStock", t)) or not re.search(r"schema.org/(OutOfStock|SoldOut|Discontinued)|nicht lieferbar|ausverkauft", t, re.I)
    out["pre"] = bool(re.search(r"schema.org/PreOrder", t))
    return out


# ---------------------------------------------------------------- platform: PrestaShop (KidBX, Berlin)
def euro(s):
    """A price written as €1,249.00 or €27.48."""
    m = re.search(r"(\d[\d.,]*)", (s or "").replace("\u00a0", " "))
    if not m:
        return None
    n = m.group(1).replace(",", "")
    try:
        return float(n)
    except ValueError:
        return None


def prestashop_list(t, base):
    """KidBX category pages: one <article> per product, brand, title, price, a Sold Out flag and a Preorder label.
    A preorder's listed price is only the 30% deposit, so preorders are marked and never priced.
    -> list of dicts and the page count."""
    out = []
    for a in re.findall(r"<article\b.*?</article>", t, re.S):
        m = re.search(r'<a href="([^"]+)" class="thumbnail', a)
        tm = re.search(r'class="h3 product-title"><a[^>]*>(.*?)</a>', a, re.S)
        if not m or not tm:
            continue
        b = re.search(r'class="product-brand">(.*?)<', a, re.S)
        pm = re.search(r'<span class="price">([^<]*)<', a)
        flags = re.findall(r'class="product-flag ([^"]+)"', a)
        pre = "presta_pre_order_label" in a or "30% deposit" in a
        out.append({"url": urllib.parse.urljoin(base, _html.unescape(m.group(1))), "title": clean(tm.group(1)),
                    "brand": clean(b.group(1)) if b else "", "price": euro(_html.unescape(pm.group(1))) if pm else None,
                    "avail": "out_of_stock" not in flags, "pre": pre})
    pg = [int(x) for x in re.findall(r"[?&]page=(\d+)", t)]
    return out, (max(pg) if pg else 1)


def prestashop_page(t):
    """The shop's reference (maker number) and stock on a KidBX product page."""
    m = re.search(r'"sku":\s*"([^"]*)"', t)
    code = _html.unescape(m.group(1)).strip() if m else ""
    if not code:
        m = re.search(r'product-reference">\s*<label[^>]*>\s*Reference\s*:?\s*</label>\s*<span[^>]*>\s*([^<]*?)\s*<', t)
        code = _html.unescape(m.group(1)).strip() if m else ""
    av = re.search(r'"availability":\s*"([^"]+)"', t)
    avail = ("InStock" in av.group(1)) if av else True
    pre = "presta_pre_order_label" in t or "Preorder Price" in t
    return {"code": code, "avail": avail, "pre": pre}


def load_refs(path):
    try:
        with open(path, encoding="utf-8") as f:
            d = json.load(f)
        return d if isinstance(d, dict) else {}
    except Exception:
        return {}


def save_refs(path, refs):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(refs, f, ensure_ascii=False, indent=0, sort_keys=True)
    os.replace(tmp, path)


# ---------------------------------------------------------------- the shops read by the daily refresh (LD-111)
# Rodrigo approved adding KidBox, Minicar FS, Modellautos Dresden and Romu Romu on 15 December 2026 at 17:40 UK.
# Grand Prix 21 was in the trial but is not approved, so it is not read.
# terms: each shop's own terms and robots.txt were read on 15 December 2026; none forbids automated access.
# pages: the most list pages read per list. A list stops earlier when its own page count is reached.
SHOPS = {
    "KidBox": dict(host="www.kidbox.co.jp", country="JP", currency="JPY", platform="shopserve",
        lists=["/SHOP/736857/list.html", "/SHOP/736855/list.html", "/SHOP/736817/list.html", "/SHOP/736858/list.html",
               "/SHOP/736856/752688/list.html", "/SHOP/736856/752689/list.html"], pages=40, cap=300),
    "Minicar FS": dict(host="minicar-fs.jp", country="JP", currency="JPY", platform="makeshop",
        lists=["/shopbrand/spark_new", "/shopbrand/minichamps_new", "/shopbrand/noreve_new", "/shopbrand/kyosho_new",
               "/shopbrand/tomica_new", "/shopbrand/hotwheels_new", "/shopbrand/ignitionmodel_new"], pages=15, cap=150),
    "Romu Romu": dict(host="romu-romu.com", country="JP", currency="JPY", platform="shopserve2",
        lists=["/SHOP/321099/321238/list.html", "/SHOP/375723/list.html", "/SHOP/375738/list.html"], pages=120, cap=320),
    "Modellautos Dresden": dict(host="modellautos-dresden.de", country="DE", currency="EUR", platform="shopware5",
        cap=260, lists=[("/modellautos/norev/", 3), ("/modellautos/kyosho/", 2), ("/modellautos/maxichamps/", 2),
               ("/modellautos/greenlight/", 1), ("/modellautos/hot-wheels/", 1), ("/modellautos/minigt/", 1)], pages=3),
    # >>> LD-113 (15 Dec 2026, Rodrigo approved 19:55 UK): KidBX, Berlin, euro. Not the Japanese KidBox.
    # Model Cars and Model Trucks only. Sold out and preorder items are skipped: a preorder's listed price is the 30% deposit.
    # The reference code is only on each product page, so those are read once and kept in refs (tools/kidbx_refs.json).
    "KidBX": dict(host="kidbx.com", country="DE", currency="EUR", platform="prestashop",
        lists=["/19-Model-Cars", "/20-Model-Trucks"], pages=60, cap=3000, refs="kidbx_refs.json"),
    # <<< LD-113
}
LIVE = ("KidBox", "Minicar FS", "Romu Romu", "Modellautos Dresden", "KidBX")


def cfg_prestashop_path(path):
    return bool(re.match(r"^/\d+-[A-Za-z-]+$", path))


def paged(path, n):
    """Page n of a list: shopserve list.html -> list<n>.html, makeshop /pageN/, shopware ?p=N."""
    if n == 1:
        return path
    if path.endswith("/list.html"):
        return path[:-len("list.html")] + "list%d.html" % n
    if cfg_prestashop_path(path):
        return path + "?page=%d" % n
    if path.startswith("/shopbrand/"):
        return path.rstrip("/") + "/page%d/" % n
    return path + ("&" if "?" in path else "?") + "p=%d" % n


def code_in_title(t):
    """The maker's number a shop prints in brackets or after 新品: 【スパーク(64S080)】, 新品 S7396 スパーク."""
    m = re.search(r"[(（]([A-Z0-9][A-Z0-9\-]{3,})[)）]", t or "")
    if m:
        return m.group(1)
    m = re.match(r"^(?:新品|予約|再販|中古|在庫あり)\s+([A-Z0-9][A-Z0-9\-]{3,})\s", t or "")
    return m.group(1) if m else ""


def crawl_shop(name, outdir, log=print, cached_only=False, fresh=False):
    """Read one trial shop. -> (products as Shopify-shaped dicts, info dict). Never more than the cap of requests."""
    cfg = SHOPS[name]
    host = cfg["host"]
    f = Fetcher(host, os.path.join(outdir, "cache", host), cap=cfg.get("cap", REQUEST_CAP))
    f.cached_only = cached_only
    if fresh and os.path.isdir(f.cache_dir):        # the daily run starts from nothing, so no page is older than today
        for fn in os.listdir(f.cache_dir):
            os.remove(os.path.join(f.cache_dir, fn))
    info = {"shop": name, "host": host, "country": cfg["country"], "currency": cfg["currency"], "lists": 0, "detail_pages": 0,
            "refused": [], "errors": [], "complete": True}
    products, seen = [], set()
    refs_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), cfg["refs"]) if cfg.get("refs") else None
    refs = load_refs(refs_path) if refs_path else {}
    base = "https://%s/" % host
    try:
        f.read_robots()
    except Blocked as e:
        info["errors"].append(str(e))
        return products, info
    for entry in cfg["lists"]:
        path, maxp = entry if isinstance(entry, tuple) else (entry, cfg["pages"])
        n = 1
        total = 1
        while n <= min(maxp, total):
            t = f.get(base.rstrip("/") + paged(path, n))
            if t is None:
                info["complete"] = False
                break
            info["lists"] += 1
            pl = cfg["platform"]
            if pl == "prestashop":
                rows, total = prestashop_list(t, base)
            elif pl == "shopserve":
                rows, total = shopserve_list(t, base)
            elif pl == "shopserve2":
                rows, total = shopserve_list2(t, base)
            elif pl == "makeshop":
                rows, total = makeshop_list(t, base)
            else:
                rows, total = shopware5_list(t, base)
            if not rows:
                if n == 1:
                    info["complete"] = False       # a list that shows nothing on its first page was not read properly
                break
            for r in rows:
                if r["url"] in seen:
                    continue
                seen.add(r["url"])
                if pl == "prestashop":
                    # Sold out and preorder items are skipped: not priced, and their product page is not read.
                    if r["pre"] or not r["avail"]:
                        products.append(product(r["url"], r["title"], "", r["price"], False, vendor=r.get("brand", ""), pre=r["pre"]))
                        continue
                    code = refs.get(r["url"], "")
                    if code:
                        info["refs_cached"] = info.get("refs_cached", 0) + 1
                        products.append(product(r["url"], r["title"], code, r["price"], bool(r["price"]), vendor=r.get("brand", "")))
                        continue
                    d = f.get(r["url"])
                    if d is None:
                        info["detail_failed"] = info.get("detail_failed", 0) + 1
                        continue
                    info["detail_pages"] += 1
                    x = prestashop_page(d)
                    if x["code"]:
                        refs[r["url"]] = x["code"]
                    products.append(product(r["url"], r["title"], x["code"], r["price"], x["avail"] and not x["pre"] and bool(r["price"]),
                                            vendor=r.get("brand", ""), pre=x["pre"]))
                elif pl == "shopware5":
                    d = f.get(r["url"])
                    if d is None:
                        continue
                    info["detail_pages"] += 1
                    x = shopware5_page(d)
                    code = x["han"] or x["sku"]
                    products.append(product(r["url"], r["title"], code, r["price"], x["avail"], vendor=r.get("brand", ""), pre=x["pre"], extra=x["ean"]))
                else:
                    code = code_in_title(r["title"]) or code_from_url(r["url"])
                    products.append(product(r["url"], r["title"], code, r["price"], r["avail"] and r["price"], pre=r["pre"]))
            n += 1
        else:
            if n <= total and n > maxp:
                info["capped"] = info.get("capped", 0) + 1   # the page cap stopped the list before its end: fewer products, still a good read
    if f.refused or f.errors:
        info["complete"] = False
    if refs_path:
        # keep only references of products still listed, and save what was learnt for the next daily run
        listed = {p["url"] for p in products}
        refs = {u: c for u, c in refs.items() if u in listed} if info["complete"] and listed else refs
        try:
            save_refs(refs_path, refs)
        except Exception as e:
            info["errors"].append("refs not saved (%s)" % type(e).__name__)
        info["refs_saved"] = len(refs)
    info["refused"] = f.refused[:10]
    info["errors"] += f.errors[:10]
    info["requests"] = f.live + (0)
    return products, info

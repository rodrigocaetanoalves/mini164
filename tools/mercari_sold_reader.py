#!/usr/bin/env python3
"""Read sold listings from public Mercari Japan pages.

Uses only pages a visitor can open without signing in:
  * search: https://jp.mercari.com/search?keyword=...&status=sold_out|trading
  * item:   https://jp.mercari.com/item/<id>

The search grid is drawn in the browser, so this reader renders the public
page in headless Chrome and then reads the item page the same way. It does
not call Mercari's undocumented internal APIs. If a login wall, CAPTCHA or
other technical block appears, it stops and reports that. It does not try
to get around the block.

A listing counts as sold only when the item page itself says 売り切れました.
The search card's SOLD sticker is a hint, not the proof.

The exact sale date is usually missing. The reader records the day the
listing was observed sold, leaves sold_on empty, and sets sale_date_known
to false. Relative ages such as 1か月前 are kept as text, never turned into
a made-up date.

  python3 tools/mercari_sold_reader.py --keyword MGT00140 --out /tmp/mercari.json
  python3 tools/mercari_sold_reader.py --rotate --limit-codes 80 --out p/mercari_sold.json

Standard library only, plus a local Chrome or Chromium for rendering.
"""
from __future__ import annotations

import argparse
import base64
import datetime as dt
import html as htmlmod
import json
import os
import re
import socket
import struct
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import listing_tags
import shop_robots

UA = "myMINI164-price-check (+https://mymini164.com; support@mymini164.com)"
ORIGIN = "https://jp.mercari.com"
DELAY = 2.0
SOURCE = "mercari_jp"

ITEM_HREF = re.compile(r"/item/(m\d+)", re.I)
SHOPS_HREF = re.compile(r"/shops/product/([A-Za-z0-9]+)")
YEN = re.compile(r"¥\s*([0-9][0-9,]*)")
YEN_IN_PARENS = re.compile(r"\(\s*¥\s*([0-9][0-9,]*)")
SHIP_YEN = re.compile(r"送料\s*¥\s*([0-9][0-9,]*)")
META_PRICE = re.compile(r'product:price:amount"\s+content="(\d+)"')
META_CUR = re.compile(r'product:price:currency"\s+content="([A-Z]+)"')
RELATIVE = re.compile(r"(\d+\s*(?:秒|分|時間|日|か月|ヶ月|年)前)")
CODE_TOKEN = re.compile(r"\b([A-Z]{2,6}\d{3,6}[A-Z0-9\-]*)\b", re.I)
MGT_CODE = re.compile(r"\b(MGT\d{5})(?:-[A-Z0-9]+)?\b", re.I)

JP_CHASE = re.compile(r"チェイス|chase", re.I)
JP_SIGNED = re.compile(r"サイン入り|直筆サイン|autograph", re.I)
JP_BUNDLE = re.compile(r"まとめ売り|まとめ商品|セット販売|\d+\s*台セット|セット\b", re.I)
JP_OPENED = re.compile(r"中古|開封済|開封済み|使用感", re.I)
JP_DAMAGED = re.compile(r"ジャンク|訳あり|訳アリ|破損|難あり|傷や汚れあり|全体的に状態が悪い", re.I)

CONDITION_OPENED = {
    "未使用に近い",
    "目立った傷や汚れなし",
    "やや傷や汚れあり",
    "傷や汚れあり",
    "全体的に状態が悪い",
}
CONDITION_NEW = {"新品、未使用", "新品,未使用"}

BLOCK_MARKERS = (
    "recaptcha",
    "hcaptcha",
    "cf-challenge",
    "captcha-delivery",
    "電話番号の認証を完了",
)


class Blocked(Exception):
    """A technical block, login wall or CAPTCHA. Do not bypass."""


def today():
    return dt.date.today().isoformat()


def text_of(markup):
    text = re.sub(r"<script[\s\S]*?</script>", " ", markup or "", flags=re.I)
    text = re.sub(r"<style[\s\S]*?</style>", " ", text, flags=re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    text = htmlmod.unescape(text)
    return re.sub(r"\s+", " ", text).strip()


def looks_blocked(markup, visible):
    blob = ((markup or "") + " " + (visible or "")).lower()
    if any(m in blob for m in BLOCK_MARKERS):
        # Phone-auth copy lives in the translation dictionary of ordinary pages.
        if "captcha" in blob and "売り切れ" not in (visible or "") and "検索" not in (visible or ""):
            return "CAPTCHA or bot challenge on the public page"
    if "ログインしてください" in (visible or "") and "検索結果" not in (visible or ""):
        return "login wall on the public page"
    return None


def parse_search(markup):
    """Sold cards from a rendered public search page."""
    visible = text_of(markup)
    blocked = looks_blocked(markup, visible)
    if blocked:
        raise Blocked(blocked)
    cards = []
    seen = set()
    for match in re.finditer(
        r'<a[^>]+href="(/item/m\d+)"[^>]*>([\s\S]*?)</a>', markup or "", re.I
    ):
        href, inner = match.group(1), match.group(2)
        listing_id = href.rsplit("/", 1)[-1]
        if listing_id in seen:
            continue
        seen.add(listing_id)
        card_text = text_of(inner)
        sold = ("SOLD" in inner) or ("SOLD" in card_text) or ("売り切れ" in card_text)
        cards.append({
            "listing_id": listing_id,
            "url": ORIGIN + href,
            "card_text": card_text,
            "sold_sticker": sold,
        })
    shops = []
    for match in SHOPS_HREF.finditer(markup or ""):
        shops.append(ORIGIN + "/shops/product/" + match.group(1))
    return {
        "cards": cards,
        "shops": shops,
        "visible": visible,
        "sold_filter_on": "売り切れ" in visible,
    }


def parse_item(markup, listing_id=None):
    """Fields from a rendered public item page."""
    visible = text_of(markup)
    blocked = looks_blocked(markup, visible)
    if blocked:
        raise Blocked(blocked)
    sold = "売り切れました" in visible
    trading = ("取引中" in visible) and not sold
    title = None
    m = re.search(r"<title[^>]*>(.*?)</title>", markup or "", re.I | re.S)
    if m:
        title = htmlmod.unescape(re.sub(r"\s+", " ", m.group(1))).replace(" - メルカリ", "").strip()
    price = None
    currency = None
    meta_p = META_PRICE.search(markup or "")
    meta_c = META_CUR.search(markup or "")
    if meta_p:
        price = int(meta_p.group(1))
        currency = meta_c.group(1) if meta_c else "JPY"
    # The visible yen figure can be the shipping fee when the page is shown
    # in another region's currency. Prefer the product meta, then a yen
    # amount in parentheses, and never the 送料 shipping figure.
    if price is None:
        paren = YEN_IN_PARENS.search(visible)
        if paren:
            price = int(paren.group(1).replace(",", ""))
            currency = "JPY"
    if price is None:
        ship = set(SHIP_YEN.findall(visible))
        for raw in YEN.findall(visible):
            if raw in ship:
                continue
            price = int(raw.replace(",", ""))
            currency = "JPY"
            break
    condition = None
    for label in list(CONDITION_NEW) + list(CONDITION_OPENED):
        if label in visible:
            condition = label
            break
    desc = ""
    i = visible.find("商品の説明")
    if i >= 0:
        desc = visible[i + len("商品の説明"):]
        cut = desc.find("商品の情報")
        if cut > 0:
            desc = desc[:cut]
        desc = desc.strip()
    relative = None
    rel = RELATIVE.search(visible)
    if rel:
        relative = rel.group(1).replace(" ", "")
    shipping_included = ("送料込み" in visible) or ("送料込み(出品者負担)" in visible)
    return {
        "listing_id": listing_id,
        "title": title,
        "price": price,
        "currency": currency or "JPY",
        "sold": sold,
        "trading": trading,
        "condition": condition,
        "description": desc,
        "relative_age": relative,
        "shipping_included": shipping_included,
        "visible": visible,
    }


def load_catalogue(path):
    codes = {}
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            parts = line.rstrip("\n").split("|")
            if len(parts) < 2:
                continue
            code, brand = parts[0], parts[1]
            codes[code.upper()] = {
                "car_number": code,
                "brand": brand,
                "scale": parts[4] if len(parts) > 4 else "",
                "is_set": parts[8] == "1" if len(parts) > 8 else False,
            }
    return codes


def mini_gt_codes(catalogue):
    return [row["car_number"] for row in catalogue.values() if row["brand"] == "Mini GT"]


def rotation_codes(catalogue):
    """Every catalogue code, every brand and scale. Mini GT first, then the rest."""
    mini, rest, seen = [], [], set()
    for row in catalogue.values():
        code = row["car_number"]
        if code in seen:
            continue
        seen.add(code)
        (mini if row["brand"] == "Mini GT" else rest).append(code)
    return mini + rest


def load_rotation(path):
    if path and os.path.exists(path):
        with open(path, encoding="utf-8") as fh:
            data = json.load(fh)
        if isinstance(data, dict):
            return data
    return {"cursor": 0}


def next_rotation_batch(codes, state, limit):
    """Take the next slice of catalogue codes and wrap at the end."""
    if not codes or limit <= 0:
        return [], dict(state or {})
    start = int((state or {}).get("cursor") or 0) % len(codes)
    batch = []
    i = start
    while len(batch) < min(limit, len(codes)):
        batch.append(codes[i])
        i = (i + 1) % len(codes)
        if i == start:
            break
    nxt = dict(state or {})
    nxt["cursor"] = i
    nxt["catalogue_size"] = len(codes)
    nxt["updated"] = today()
    nxt["last_batch"] = batch
    return batch, nxt


DIECAST_HINT = re.compile(
    r"mini\s*gt|minigt|ミニ\s*gt|kaido|街道ハウス|ホットウィール|hot\s*wheels|tomica|トミカ|"
    r"matchbox|majorette|マジョレット|tarmac|ターマック|inno\s*64|pop\s*race|spark|スパーク|"
    r"minichamps|ミニチャンプ|京商|kyosho|tlv|トミカリミテッド|die[\s-]?cast|ダイキャスト|"
    r"ミニカー|1\s*[/：:]\s*(12|18|24|32|43|64|72|87)",
    re.I,
)
NOT_DIECAST = re.compile(
    r"タッチパネル|GOT\s*2000|三菱電機|mitsubishi\s+electric|g[\s-]?shock|腕時計|titleist|"
    r"ミニドライバー|ゴルフ|コレクタブルキー|キーホルダー|無線LAN",
    re.I,
)


def is_diecast_listing(title, description=""):
    """True when an unmatched listing is clearly a die-cast car."""
    blob = " ".join([title or "", description or ""])
    if DIECAST_HINT.search(blob):
        return True
    if NOT_DIECAST.search(blob):
        return False
    return False


def keep_sold_row(row):
    """Keep matched catalogue cars, and unmatched rows only when clearly die-cast."""
    if row.get("car_number"):
        return True
    return is_diecast_listing(row.get("title"), row.get("description_excerpt") or row.get("description"))


def match_code(text, catalogue):
    """Match a maker code to one catalogue car. Mini GT suffixes such as -R map to the base code."""
    blob = text or ""
    found = []
    for m in MGT_CODE.finditer(blob):
        base = m.group(1).upper()
        if base in catalogue and base not in found:
            found.append(base)
    upper = blob.upper()
    # Longest exact catalogue code wins, so MGT00140 is preferred to a shorter token.
    # Short codes such as GT280 are skipped: they collide with unrelated goods.
    hits = []
    for code in catalogue:
        if len(code) < 6 and not code.startswith(("MGT", "KHMG")):
            continue
        if re.search(r"(?<![A-Z0-9])" + re.escape(code) + r"(?![A-Z0-9])", upper):
            hits.append(code)
    hits.sort(key=len, reverse=True)
    for code in hits:
        if code not in found:
            found.append(code)
    if len(found) == 1:
        return found[0], catalogue[found[0]]
    if len(found) > 1:
        return None, None
    return None, None


def classify_listing(title, description, condition, set_entry=False):
    tag = listing_tags.classify(title or "", "", listing_tags.desc_flags(description or ""), set_entry)
    blob = " ".join([title or "", description or "", condition or ""])
    if JP_DAMAGED.search(blob) or (condition in ("傷や汚れあり", "全体的に状態が悪い")):
        return "damaged"
    if not set_entry and JP_BUNDLE.search(blob):
        return "set_bundle"
    if JP_SIGNED.search(blob):
        return "signed"
    if JP_CHASE.search(blob):
        return "chase"
    if tag != "normal":
        return tag
    if condition in CONDITION_OPENED or JP_OPENED.search(title or ""):
        return "opened_preowned"
    return "normal"


def fetch_robots():
    req = urllib.request.Request(ORIGIN + "/robots.txt", headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=25) as resp:
        return resp.read().decode("utf-8", "replace")


def allowed(robots, path):
    return shop_robots.allowed(robots, path, agent=shop_robots.TOKEN)


# --- Chrome DevTools Protocol, standard library only -------------------------

class _WS:
    def __init__(self, url):
        if not url.startswith("ws://"):
            raise RuntimeError("only local ws:// CDP is used")
        hostport, path = url[5:].split("/", 1)
        host, port = hostport.split(":")
        self.sock = socket.create_connection((host, int(port)), timeout=15)
        key = base64.b64encode(os.urandom(16)).decode()
        req = (
            f"GET /{path} HTTP/1.1\r\nHost: {hostport}\r\nUpgrade: websocket\r\n"
            f"Connection: Upgrade\r\nSec-WebSocket-Key: {key}\r\n"
            f"Sec-WebSocket-Version: 13\r\n\r\n"
        )
        self.sock.sendall(req.encode())
        buf = b""
        while b"\r\n\r\n" not in buf:
            chunk = self.sock.recv(4096)
            if not chunk:
                raise RuntimeError("CDP handshake closed")
            buf += chunk
        if b"101" not in buf.split(b"\r\n", 1)[0]:
            raise RuntimeError("CDP handshake failed")

    def send(self, payload):
        data = payload.encode()
        header = bytearray([0x81])
        n = len(data)
        if n < 126:
            header.append(0x80 | n)
        elif n < 65536:
            header.append(0x80 | 126)
            header.extend(struct.pack("!H", n))
        else:
            header.append(0x80 | 127)
            header.extend(struct.pack("!Q", n))
        mask = os.urandom(4)
        header.extend(mask)
        masked = bytes(b ^ mask[i % 4] for i, b in enumerate(data))
        self.sock.sendall(header + masked)

    def recv(self):
        def recvn(n):
            buf = b""
            while len(buf) < n:
                chunk = self.sock.recv(n - len(buf))
                if not chunk:
                    raise RuntimeError("CDP socket closed")
                buf += chunk
            return buf

        hdr = recvn(2)
        opcode = hdr[0] & 0x0F
        ln = hdr[1] & 0x7F
        if ln == 126:
            ln = struct.unpack("!H", recvn(2))[0]
        elif ln == 127:
            ln = struct.unpack("!Q", recvn(8))[0]
        if hdr[1] & 0x80:
            mask = recvn(4)
            data = bytes(b ^ mask[i % 4] for i, b in enumerate(recvn(ln)))
        else:
            data = recvn(ln)
        if opcode == 0x8:
            raise RuntimeError("CDP websocket closed")
        if opcode == 0x9:
            return self.recv()
        return data.decode()

    def close(self):
        try:
            self.sock.close()
        except OSError:
            pass


class Browser:
    def __init__(self, port=9334):
        self.port = port
        self.proc = None
        self.profile = None
        self.ws = None
        self.msg_id = 0

    def start(self):
        chrome = None
        for candidate in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser"):
            if subprocess.call(["bash", "-lc", f"command -v {candidate}"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL) == 0:
                chrome = candidate
                break
        if not chrome:
            raise RuntimeError("no Chrome or Chromium found to render public Mercari pages")
        self.profile = tempfile.mkdtemp(prefix="m164-mercari-")
        self.proc = subprocess.Popen(
            [
                chrome, "--headless=new", "--disable-gpu", "--no-sandbox",
                "--disable-dev-shm-usage", f"--user-data-dir={self.profile}",
                f"--remote-debugging-port={self.port}", "--window-size=1280,1800",
                "about:blank",
            ],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        deadline = time.time() + 15
        last = None
        while time.time() < deadline:
            try:
                tabs = json.load(urllib.request.urlopen(f"http://127.0.0.1:{self.port}/json", timeout=2))
                page = next(t for t in tabs if t.get("type") == "page" and t.get("webSocketDebuggerUrl"))
                self.ws = _WS(page["webSocketDebuggerUrl"])
                self.call("Page.enable")
                self.call("Runtime.enable")
                return
            except Exception as exc:
                last = exc
                time.sleep(0.3)
        raise RuntimeError("Chrome CDP did not start: %s" % last)

    def call(self, method, params=None, timeout=20):
        self.msg_id += 1
        mid = self.msg_id
        self.ws.send(json.dumps({"id": mid, "method": method, "params": params or {}}))
        deadline = time.time() + timeout
        while time.time() < deadline:
            self.ws.sock.settimeout(max(0.1, deadline - time.time()))
            try:
                data = json.loads(self.ws.recv())
            except socket.timeout:
                continue
            if data.get("id") == mid:
                if "error" in data:
                    raise RuntimeError(data["error"])
                return data.get("result") or {}
        raise TimeoutError(method)

    def render(self, url, wait_js, timeout=25):
        self.call("Page.navigate", {"url": url})
        deadline = time.time() + timeout
        last = None
        while time.time() < deadline:
            time.sleep(0.6)
            result = self.call(
                "Runtime.evaluate",
                {"expression": wait_js, "returnByValue": True},
            )
            last = (result.get("result") or {}).get("value")
            if last:
                html = self.call(
                    "Runtime.evaluate",
                    {"expression": "document.documentElement.outerHTML", "returnByValue": True},
                    timeout=20,
                )
                return (html.get("result") or {}).get("value") or ""
        html = self.call(
            "Runtime.evaluate",
            {"expression": "document.documentElement.outerHTML", "returnByValue": True},
            timeout=20,
        )
        markup = (html.get("result") or {}).get("value") or ""
        visible = text_of(markup)
        blocked = looks_blocked(markup, visible)
        if blocked:
            raise Blocked(blocked)
        return markup

    def stop(self):
        if self.ws:
            self.ws.close()
        if self.proc:
            self.proc.terminate()
            try:
                self.proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                self.proc.kill()


SEARCH_READY = """(() => {
  const cells = document.querySelectorAll('[data-testid="item-cell"]').length;
  const links = document.querySelectorAll('a[href*="/item/"]').length;
  const empty = (document.body && document.body.innerText || '').includes('該当する商品がありません');
  return cells > 0 || links > 0 || empty;
})()"""

ITEM_READY = """(() => {
  const t = document.body && document.body.innerText || '';
  const html = document.documentElement && document.documentElement.outerHTML || '';
  const priced = html.includes('product:price:amount') || t.includes('¥') || t.includes('商品の説明');
  return priced && (t.includes('売り切れました') || t.includes('購入手続きへ') || t.includes('商品の説明'));
})()"""


def convert_jpy(amount, cache):
    if amount is None:
        return None, None, None
    if "rate" not in cache:
        url = "https://api.frankfurter.dev/v1/latest?from=JPY&to=GBP"
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                data = json.load(resp)
            cache["rate"] = float(data["rates"]["GBP"])
            cache["on"] = data.get("date")
        except Exception:
            cache["rate"] = None
            cache["on"] = None
    rate = cache.get("rate")
    if not rate:
        return None, None, None
    return round(amount * rate, 2), rate, cache.get("on")


def record_from_item(item, catalogue, observed_on, fx_cache):
    text = " ".join([item.get("title") or "", item.get("description") or ""])
    code, row = match_code(text, catalogue)
    set_entry = bool(row and row.get("is_set"))
    tag = classify_listing(item.get("title"), item.get("description"), item.get("condition"), set_entry)
    gbp, rate, fx_on = convert_jpy(item.get("price"), fx_cache)
    return {
        "listing_id": item.get("listing_id"),
        "source": SOURCE,
        "source_url": ORIGIN + "/item/" + item["listing_id"],
        "car_number": code,
        "matched_code": code,
        "title": item.get("title"),
        "currency": item.get("currency") or "JPY",
        "price": item.get("price"),
        "price_gbp": gbp,
        "fx_rate": rate,
        "fx_on": fx_on,
        "shipping_included": item.get("shipping_included"),
        "condition": item.get("condition"),
        "listing_tag": tag,
        "status": "sold_out" if item.get("sold") else ("trading" if item.get("trading") else "unknown"),
        "observed_sold_on": observed_on,
        "sold_on": None,
        "sale_date_known": False,
        "relative_age": item.get("relative_age"),
        "description_excerpt": (item.get("description") or "")[:400],
    }


def collect(keywords, catalogue, limit_items=40, pause=DELAY):
    robots = fetch_robots()
    if not allowed(robots, "/search") or not allowed(robots, "/item/"):
        raise Blocked("robots.txt disallows the public search or item path")
    browser = Browser()
    browser.start()
    observed = today()
    fx_cache = {}
    found = []
    seen = set()
    report = {
        "observed_sold_on": observed,
        "keywords": keywords,
        "search_cards": 0,
        "item_pages": 0,
        "sold_confirmed": 0,
        "matched": 0,
        "blocked": None,
        "skipped_not_sold": 0,
        "skipped_not_diecast": 0,
    }
    try:
        for keyword in keywords:
            path = "/search?keyword=%s&status=sold_out%%7Ctrading" % urllib.parse.quote(keyword)
            if not allowed(robots, "/search"):
                raise Blocked("robots.txt disallows search")
            markup = browser.render(ORIGIN + path, SEARCH_READY)
            parsed = parse_search(markup)
            report["search_cards"] += len(parsed["cards"])
            time.sleep(pause)
            for card in parsed["cards"]:
                if card["listing_id"] in seen:
                    continue
                if len(found) >= limit_items:
                    break
                seen.add(card["listing_id"])
                item_markup = browser.render(card["url"], ITEM_READY)
                report["item_pages"] += 1
                item = parse_item(item_markup, card["listing_id"])
                time.sleep(pause)
                if not item["sold"]:
                    report["skipped_not_sold"] += 1
                    continue
                rec = record_from_item(item, catalogue, observed, fx_cache)
                if not keep_sold_row(rec):
                    report["skipped_not_diecast"] = report.get("skipped_not_diecast", 0) + 1
                    continue
                found.append(rec)
                report["sold_confirmed"] += 1
                if rec["car_number"]:
                    report["matched"] += 1
            if len(found) >= limit_items:
                break
    except Blocked as exc:
        report["blocked"] = str(exc)
    finally:
        browser.stop()
    return found, report


def merge_into(path, rows):
    existing = {"updated": None, "source": SOURCE, "listings": []}
    if path and os.path.exists(path):
        with open(path, encoding="utf-8") as fh:
            existing = json.load(fh)
    by_id = {r["listing_id"]: r for r in existing.get("listings") or [] if keep_sold_row(r)}
    for row in rows:
        if keep_sold_row(row):
            by_id[row["listing_id"]] = row
    listings = sorted(by_id.values(), key=lambda r: (r.get("car_number") or "", r["listing_id"]))
    by_car = {}
    for row in listings:
        if row.get("car_number"):
            by_car.setdefault(row["car_number"], []).append(row["listing_id"])
    out = {
        "updated": today(),
        "source": SOURCE,
        "note": "Sold Mercari Japan listings. Source is recorded on every row. Sale date is unknown unless sold_on is set.",
        "listings": listings,
        "by_car": by_car,
    }
    return out


def main():
    parser = argparse.ArgumentParser(description="Read sold Mercari Japan listings from public pages")
    parser.add_argument("--catalogue", default="catalogue_publish.txt")
    parser.add_argument("--keyword", action="append", default=[])
    parser.add_argument("--mini-gt", action="store_true", help="search Mini GT catalogue codes")
    parser.add_argument("--rotate", action="store_true", help="search the next slice of the whole catalogue")
    parser.add_argument("--rotation-state", default="p/mercari_rotation.json")
    parser.add_argument("--limit-codes", type=int, default=0)
    parser.add_argument("--limit-items", type=int, default=40)
    parser.add_argument("--dry-run", action="store_true", help="print the codes that would be searched")
    parser.add_argument("--out", default="p/mercari_sold.json")
    parser.add_argument("--report", default="")
    args = parser.parse_args()

    catalogue = load_catalogue(args.catalogue)
    keywords = list(args.keyword)
    rotation_state = None
    if args.rotate:
        codes = rotation_codes(catalogue)
        limit = args.limit_codes or 80
        rotation_state = load_rotation(args.rotation_state)
        batch, rotation_state = next_rotation_batch(codes, rotation_state, limit)
        keywords.extend(batch)
    elif args.mini_gt:
        codes = mini_gt_codes(catalogue)
        if args.limit_codes:
            codes = codes[: args.limit_codes]
        keywords.extend(codes)
    if not keywords:
        keywords = ["MGT00140"]

    if args.dry_run:
        brands = {}
        for code in keywords:
            row = catalogue.get(code.upper()) or {}
            brands[row.get("brand") or "?"] = brands.get(row.get("brand") or "?", 0) + 1
        print(json.dumps({
            "keywords": keywords,
            "brands": brands,
            "cursor": (rotation_state or {}).get("cursor"),
            "catalogue_size": (rotation_state or {}).get("catalogue_size") or len(catalogue),
        }, ensure_ascii=False, indent=2))
        return 0

    try:
        rows, report = collect(keywords, catalogue, limit_items=args.limit_items)
    except Blocked as exc:
        print("BLOCKED:", exc)
        return 2

    payload = merge_into(args.out if os.path.exists(args.out) else "", rows)
    os.makedirs(os.path.dirname(os.path.abspath(args.out)) or ".", exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump(payload, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    print("wrote", args.out, "listings", len(payload["listings"]))
    if args.rotate and rotation_state is not None and not report.get("blocked"):
        os.makedirs(os.path.dirname(os.path.abspath(args.rotation_state)) or ".", exist_ok=True)
        with open(args.rotation_state, "w", encoding="utf-8") as fh:
            json.dump(rotation_state, fh, ensure_ascii=False, indent=2)
            fh.write("\n")
        print("rotation cursor", rotation_state.get("cursor"), "of", rotation_state.get("catalogue_size"))
    if args.report:
        with open(args.report, "w", encoding="utf-8") as fh:
            json.dump(report, fh, ensure_ascii=False, indent=2)
            fh.write("\n")
    return 1 if report.get("blocked") else 0


if __name__ == "__main__":
    sys.exit(main())

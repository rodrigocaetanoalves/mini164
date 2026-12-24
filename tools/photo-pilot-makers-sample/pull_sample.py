#!/usr/bin/env python3
"""myMINI164 photo pilot, maker sample: Schuco, Minichamps, Spark.

Dry run tool. Reads public catalogue files and public maker photo addresses,
writes only into --out-dir on the machine it runs on. Never uploads anything,
never changes p/i, p/d or the catalogue.

Rules (Claude Code, 23 December 2026):
  - Schuco and Spark: maker-hosted rows on minimax.fra1.cdn.digitaloceanspaces.com;
    the stored -mobile-1x.webp address is rewritten to -mobile-2x.webp (1200x800).
    If -mobile-2x.webp is gone (404/410) the car is skipped, no fallback.
  - Minichamps: maker-hosted rows on www.minichamps.de, stored address as-is.
  - Plain HTTP GET, honest User-Agent, no Referer, no browser headers.
  - HTTP 403, 429 or a block page stops that host at once (status refused).
  - Never enlarge. Longest side under 600 px: skipped_small.
    Longest side over 1280 px: resized down to 1280 (LANCZOS). Otherwise kept.
  - Re-encoded to WebP quality 80, method 6 (same as tools/photo-pilot/pull_photos.py).
  - Sample: --per-maker cars per maker, evenly spaced over the car-number-sorted
    list of maker-hosted cars, known wrong-photo rows excluded.

Usage:
  python3 pull_sample.py --repo /path/to/mini164 --out-dir . --per-maker 20
"""
import argparse
import csv
import hashlib
import html
import io
import json
import os
import re
import shutil
import statistics
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone

from PIL import Image, ImageOps

UA = "myMINI164-photo-pilot/1.0 (catalogue photo copy for mymini164.com)"
MAX_SIDE = 1280
MIN_SIDE = 600
QUALITY = 80
GONE_CODES = {404, 410}
REFUSAL_CODES = {403, 429}
DELAY = 0.3

MAKERS = [
    ("schuco", "Schuco", "minimax.fra1.cdn.digitaloceanspaces.com", True),
    ("minichamps", "Minichamps", "www.minichamps.de", False),
    ("spark", "Spark", "minimax.fra1.cdn.digitaloceanspaces.com", True),
]
# Known wrong-photo rows (already outside the maker-host sets, excluded anyway).
WRONG_PHOTO = {"Y281", "Y411", "Y420", "452030900"}

FIELDS = [
    "car_number", "maker", "brand", "scale", "title", "source_url", "fetched_url",
    "status", "http_status", "note", "orig_w", "orig_h", "orig_bytes", "orig_format",
    "out_w", "out_h", "out_bytes", "out_sha256", "old_w", "old_h", "old_bytes",
]


def unpack_column(obj, key):
    n = obj["n"]
    c = obj["c"][key]
    if isinstance(c, list):
        return c
    v = c.get("v", [])
    d = c.get("d")
    x = c.get("x")
    m = c.get("m")
    out = [None] * n
    if x is not None:
        for j, idx in enumerate(x):
            out[idx] = d[v[j]] if d is not None else v[j]
    elif m is not None:
        gap = set(m)
        for j in range(n):
            if j in gap:
                continue
            out[j] = d[v[j]] if d is not None else v[j]
    else:
        for j in range(n):
            out[j] = d[v[j]] if d is not None else v[j]
    return out


def col(c, key, i):
    x = c[key]
    if "d" in x:
        val = x["d"][x["v"][i]]
    else:
        val = x["v"][i]
    if "m" in x and i in set(x["m"]):
        return None
    return val


def load_catalogue(repo):
    shelf = json.load(open(os.path.join(repo, "builder/src/shelf.json")))["c"]
    nums = shelf["n"]["v"]
    index = {n: i for i, n in enumerate(nums)}
    url = {}
    pd = os.path.join(repo, "p/d")
    for fn in os.listdir(pd):
        if not fn[:-5].isdigit() or not fn.endswith(".json"):
            continue
        d = json.load(open(os.path.join(pd, fn)))
        vals = unpack_column(d, "i") if "i" in d["c"] else [None] * d["n"]
        st = index.get(d["n0"])
        if st is None:
            continue
        for j in range(d["n"]):
            url[nums[st + j]] = vals[j]
    return shelf, nums, url


def maker_rows(shelf, nums, url, maker, host):
    out = []
    for i, n in enumerate(nums):
        br = col(shelf, "br", i) or ""
        if not (br == maker or br.startswith(maker + " ")):
            continue
        u = url.get(n)
        if not isinstance(u, str) or not u.startswith("https://" + host + "/"):
            continue
        if n in WRONG_PHOTO:
            continue
        out.append(n)
    return sorted(out)


def pick(rows, k):
    n = len(rows)
    if n <= k:
        return list(rows)
    return [rows[round(j * (n - 1) / (k - 1))] for j in range(k)]


def safe_name(car):
    return re.sub(r"[^A-Za-z0-9._-]", "_", car)


class Fetcher:
    def __init__(self, delay):
        self.delay = delay
        self.last = 0.0
        self.stopped_hosts = {}

    def get(self, u):
        gap = time.monotonic() - self.last
        if self.last and gap < self.delay:
            time.sleep(self.delay - gap)
        self.last = time.monotonic()
        req = urllib.request.Request(u, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.status, r.headers.get("Content-Type", ""), r.read(), None
        except urllib.error.HTTPError as e:
            try:
                body = e.read()
            except Exception:
                body = b""
            return e.code, e.headers.get("Content-Type", "") if e.headers else "", body, f"HTTP {e.code}"
        except Exception as e:
            return None, "", b"", f"network error: {e}"[:160]


def make_webp(data, dest):
    with Image.open(io.BytesIO(data)) as src:
        im = ImageOps.exif_transpose(src)
        w, h = im.size
        longest = max(w, h)
        resized = False
        if longest > MAX_SIDE:
            scale = MAX_SIDE / longest
            im = im.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.LANCZOS)
            resized = True
        has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
        im = im.convert("RGBA" if has_alpha else "RGB")
        tmp = dest + ".tmp"
        im.save(tmp, "WEBP", quality=QUALITY, method=6)
        os.replace(tmp, dest)
    out = open(dest, "rb").read()
    with Image.open(io.BytesIO(out)) as o:
        size = o.size
    return size, len(out), hashlib.sha256(out).hexdigest(), resized


def dims(path):
    with Image.open(path) as im:
        return im.size


def process(car, key, maker, host, rewrite, shelf, nums, url, repo, out_dir, fx):
    i = nums.index(car)
    src = url[car]
    fetched = src[: -len("-mobile-1x.webp")] + "-mobile-2x.webp" if rewrite else src
    row = {f: None for f in FIELDS}
    row.update(car_number=car, maker=maker, brand=col(shelf, "br", i),
               scale=col(shelf, "sc", i), title=col(shelf, "t", i),
               source_url=src, fetched_url=fetched)
    old = os.path.join(repo, "p/i", car + ".webp")
    if os.path.exists(old):
        row["old_w"], row["old_h"] = dims(old)
        row["old_bytes"] = os.path.getsize(old)
        bdir = os.path.join(out_dir, "before", key)
        os.makedirs(bdir, exist_ok=True)
        shutil.copyfile(old, os.path.join(bdir, safe_name(car) + ".webp"))
    if host in fx.stopped_hosts:
        row.update(status="refused", note="host stopped earlier: " + fx.stopped_hosts[host])
        return row
    status = None
    for attempt in range(3):
        if attempt:
            time.sleep(3 * attempt)
        status, ctype, data, err = fx.get(fetched)
        if status == 200 or status in GONE_CODES or status in REFUSAL_CODES:
            break
        if status is not None and status < 500:
            break
    row["http_status"] = status
    if status in REFUSAL_CODES:
        fx.stopped_hosts[host] = f"HTTP {status}"
        row.update(status="refused", note=f"HTTP {status}")
        return row
    if status in GONE_CODES:
        row.update(status="gone", note=f"HTTP {status}")
        return row
    if status != 200 or not data:
        row.update(status="error", note=err or f"HTTP {status}")
        return row
    try:
        with Image.open(io.BytesIO(data)) as im:
            im = ImageOps.exif_transpose(im)
            im.load()
            ow, oh = im.size
            row["orig_format"] = im.format
    except Exception:
        if "html" in (ctype or "").lower() or data[:200].lower().lstrip().startswith(b"<"):
            fx.stopped_hosts[host] = "non-image (block page) response"
            row.update(status="refused", note=f"non-image response, content-type {ctype}")
        else:
            row.update(status="error", note=f"not a valid image, content-type {ctype}")
        return row
    row.update(orig_w=ow, orig_h=oh, orig_bytes=len(data))
    if max(ow, oh) < MIN_SIDE:
        row.update(status="skipped_small", note=f"longest side {max(ow, oh)} under {MIN_SIDE}")
        return row
    wdir = os.path.join(out_dir, "webp", key)
    os.makedirs(wdir, exist_ok=True)
    dest = os.path.join(wdir, safe_name(car) + ".webp")
    (row["out_w"], row["out_h"]), row["out_bytes"], row["out_sha256"], resized = make_webp(data, dest)
    row["status"] = "ok"
    if resized:
        row["note"] = "resized down to 1280 longest side"
    return row


def fmt_bytes(b):
    return "" if b is None else f"{b:,} B"


def stats(rows):
    ok = [r for r in rows if r["status"] == "ok"]
    ob = sorted(r["out_bytes"] for r in ok)
    s = {
        "sampled": len(rows),
        "ok": len(ok),
        "gone": sum(r["status"] == "gone" for r in rows),
        "skipped_small": sum(r["status"] == "skipped_small" for r in rows),
        "refused": sum(r["status"] == "refused" for r in rows),
        "error": sum(r["status"] == "error" for r in rows),
    }
    if ok:
        s.update(
            orig_dims=sorted({f"{r['orig_w']}x{r['orig_h']}" for r in ok}),
            out_dims=sorted({f"{r['out_w']}x{r['out_h']}" for r in ok}),
            orig_longest_min=min(max(r["orig_w"], r["orig_h"]) for r in ok),
            orig_longest_max=max(max(r["orig_w"], r["orig_h"]) for r in ok),
            out_longest_min=min(max(r["out_w"], r["out_h"]) for r in ok),
            out_longest_max=max(max(r["out_w"], r["out_h"]) for r in ok),
            out_bytes_min=ob[0],
            out_bytes_median=round(statistics.median(ob)),
            out_bytes_mean=round(statistics.mean(ob)),
            out_bytes_max=ob[-1],
            orig_bytes_mean=round(statistics.mean(r["orig_bytes"] for r in ok)),
            before_bytes_mean=round(statistics.mean(r["old_bytes"] for r in ok if r["old_bytes"])),
        )
    return s


CSS = """body{font-family:system-ui,sans-serif;margin:20px;background:#fafafa;color:#222}
table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:6px;vertical-align:top;background:#fff}
img{max-width:420px;height:auto;background:#fff;display:block}
.u{font-size:11px;word-break:break-all;color:#555}.s{font-size:13px}"""


def sheet(key, maker, rows, st, out_dir, full_count):
    e = html.escape
    parts = [f"<!doctype html><html><head><meta charset='utf-8'><title>{e(maker)} sample: before and after</title><style>{CSS}</style></head><body>",
             f"<h1>{e(maker)}: {len(rows)}-car sample, before and after</h1>",
             f"<p class='s'>Maker-hosted cars available: {full_count:,}. Before = current p/i photo on the site. After = new WebP, quality 80, never enlarged, longest side at most 1280 px.</p>",
             "<p class='s'>" + e(json.dumps({k: v for k, v in st.items()})) + "</p>",
             "<table><tr><th>#</th><th>Car</th><th>Before (current p/i)</th><th>After (new)</th><th>Source</th></tr>"]
    for j, r in enumerate(rows, 1):
        sn = safe_name(r["car_number"])
        before = (f"<img src='before/{key}/{sn}.webp' loading='lazy'><div class='s'>{r['old_w']}x{r['old_h']}, {fmt_bytes(r['old_bytes'])}</div>"
                  if r["old_bytes"] else "<div class='s'>no current p/i photo</div>")
        if r["status"] == "ok":
            after = f"<img src='webp/{key}/{sn}.webp' loading='lazy'><div class='s'>{r['out_w']}x{r['out_h']}, {fmt_bytes(r['out_bytes'])}</div><div class='s'>original {r['orig_w']}x{r['orig_h']}, {fmt_bytes(r['orig_bytes'])}, {e(str(r['orig_format']))}</div>"
        else:
            after = f"<div class='s'>status: {e(r['status'])} {e(str(r['note'] or ''))}</div>"
        parts.append(f"<tr><td>{j}</td><td><b>{e(r['car_number'])}</b><div class='s'>{e(str(r['brand'] or ''))}, {e(str(r['scale'] or ''))}</div><div class='s'>{e(str(r['title'] or ''))}</div></td>"
                     f"<td>{before}</td><td>{after}</td><td class='u'>stored: {e(r['source_url'])}<br>fetched: {e(r['fetched_url'])}<br>HTTP {e(str(r['http_status']))}</td></tr>")
    parts.append("</table></body></html>")
    p = os.path.join(out_dir, f"check-sheet-{key}.html")
    open(p, "w", encoding="utf-8").write("\n".join(parts))
    return p


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", required=True)
    ap.add_argument("--out-dir", default=".")
    ap.add_argument("--per-maker", type=int, default=20)
    ap.add_argument("--delay", type=float, default=DELAY)
    a = ap.parse_args()
    os.makedirs(a.out_dir, exist_ok=True)
    shelf, nums, url = load_catalogue(a.repo)
    fx = Fetcher(a.delay)
    all_rows, summary, sheets = [], {}, {}
    started = datetime.now(timezone.utc)
    for key, maker, host, rewrite in MAKERS:
        rows_all = maker_rows(shelf, nums, url, maker, host)
        sample = pick(rows_all, a.per_maker)
        rows = []
        for car in sample:
            r = process(car, key, maker, host, rewrite, shelf, nums, url, a.repo, a.out_dir, fx)
            rows.append(r)
            print(key, car, r["status"], r["http_status"], f"{r['orig_w']}x{r['orig_h']}", r["out_bytes"], flush=True)
        st = stats(rows)
        st["maker_hosted_cars"] = len(rows_all)
        st["sample_positions"] = sample
        summary[key] = st
        sheets[key] = sheet(key, maker, rows, st, a.out_dir, len(rows_all))
        all_rows += rows
    summary["_run"] = {
        "started_at_utc": started.isoformat(),
        "finished_at_utc": datetime.now(timezone.utc).isoformat(),
        "stopped_hosts": fx.stopped_hosts,
        "settings": {"max_side": MAX_SIDE, "min_side": MIN_SIDE, "quality": QUALITY, "method": 6,
                     "delay": a.delay, "user_agent": UA, "per_maker": a.per_maker,
                     "selection": "evenly spaced over car-number-sorted maker-hosted rows, indices round(j*(N-1)/(k-1))"},
        "wrong_photo_excluded": sorted(WRONG_PHOTO),
    }
    json.dump({"summary": summary, "items": all_rows}, open(os.path.join(a.out_dir, "manifest.json"), "w"), indent=1, ensure_ascii=False)
    with open(os.path.join(a.out_dir, "manifest.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(all_rows)
    print(json.dumps(summary, indent=1))


if __name__ == "__main__":
    sys.exit(main())

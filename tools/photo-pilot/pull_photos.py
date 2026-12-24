#!/usr/bin/env python3
"""myMINI164 photo pilot: pull original car photos and make larger WebP copies.

Dry run tool. It only reads public files and writes into --out-dir on the
machine it runs on. It never uploads anything and never changes p/i.

For each car number it:
  1. finds the car's original photo address in p/d (column "i"),
  2. downloads it politely (one request a second, a plain desktop browser
     user agent, stopping after 5 refusals),
  3. skips originals whose longest side is under 600 px,
  4. writes <out-dir>/webp/<car_number>.webp with the longest side at most
     1280 px (never enlarged), WebP quality 80,
  5. records source, output and live p/i photo details in manifest.json
     and manifest.csv.

How p/d is laid out: p/catalogue-app.meta.json gives detail_blocks (number of
p/d/<n>.json files). Each block holds n rows, starts at car n0, and stores
columns as p/d "c"; column "i" is {"v": [url, ...]} in catalogue order, the
same order as the "n" column of p/catalogue-app.json. Blocks are contiguous
in that order, so a car's row in its block is its catalogue index minus the
catalogue index of n0.

Usage examples:
  python3 pull_photos.py --cars MGT00001 MGT00113 --out-dir out
  python3 pull_photos.py --cars-file cars.txt --out-dir out
  python3 pull_photos.py --cars-file cars.txt --pd-dir ./pd --catalogue catalogue-app.json --out-dir out
"""
import argparse
import csv
import hashlib
import io
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

from PIL import Image, ImageOps

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
DEFAULT_SITE = "https://mymini164.com"
MAX_SIDE = 1280
MIN_SIDE = 600
QUALITY = 80
REFUSAL_CODES = {401, 403, 429}
MAX_REFUSALS = 5

FIELDS = [
    "car_number", "name", "source_url", "source_width", "source_height",
    "source_bytes", "output_file", "output_width", "output_height",
    "output_bytes", "output_sha256", "status", "note",
    "live_url", "live_width", "live_height", "live_bytes", "live_sha256",
]


class Pacer:
    """Keeps at least one second between outgoing requests."""

    def __init__(self, delay):
        self.delay = delay
        self.last = 0.0

    def wait(self):
        gap = time.monotonic() - self.last
        if self.last and gap < self.delay:
            time.sleep(self.delay - gap)
        self.last = time.monotonic()


class StopRun(Exception):
    pass


def fetch(url, pacer, timeout=60):
    """GET url. Returns (status, bytes, error_kind).

    error_kind is None, 'refused' (403/401/429/5xx or connection refused) or
    'error' (other failures such as 404).
    """
    pacer.wait()
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read(), None
    except urllib.error.HTTPError as e:
        kind = "refused" if (e.code in REFUSAL_CODES or e.code >= 500) else "error"
        return e.code, b"", kind
    except (urllib.error.URLError, ConnectionError, TimeoutError, OSError) as e:
        reason = getattr(e, "reason", e)
        refused = isinstance(reason, ConnectionRefusedError) or "refused" in str(reason).lower()
        return None, b"", "refused" if refused else "error"


def load_json_source(local, url, pacer):
    if local:
        with open(local, "rb") as f:
            return json.loads(f.read())
    status, body, _ = fetch(url, pacer)
    if status != 200:
        raise SystemExit(f"could not read {url}: HTTP {status}")
    return json.loads(body)


def column(cat, key):
    c = cat["c"][key]
    if isinstance(c, list):
        return c
    if "x" in c:
        out = [None] * cat["n"]
        for i, x in enumerate(c["x"]):
            out[i] = c["v"][i]
        return out
    return c["v"]


class DetailLookup:
    """Maps a car number to its original photo address in p/d, column i."""

    def __init__(self, site, pd_dir, pd_base_url, catalogue, meta, pacer):
        self.site = site
        self.pd_dir = pd_dir
        self.pd_base_url = pd_base_url or f"{site}/p/d"
        self.pacer = pacer
        self.nums = column(catalogue, "n")
        self.titles = column(catalogue, "t") if "t" in catalogue["c"] else [None] * len(self.nums)
        self.index = {n: i for i, n in enumerate(self.nums)}
        self.blocks = meta["detail_blocks"]
        self.cache = {}
        self.starts = None

    def block(self, b):
        if b not in self.cache:
            local = os.path.join(self.pd_dir, f"{b}.json") if self.pd_dir else None
            self.cache[b] = load_json_source(local, f"{self.pd_base_url}/{b}.json", self.pacer)
        return self.cache[b]

    def block_starts(self):
        # Read every block header once; blocks are contiguous in catalogue order.
        if self.starts is None:
            self.starts = []
            for b in range(self.blocks):
                d = self.block(b)
                self.starts.append((self.index.get(d["n0"]), d["n"]))
        return self.starts

    def lookup(self, car):
        if car not in self.index:
            return None, None, "car number not in catalogue"
        idx = self.index[car]
        for b, (start, n) in enumerate(self.block_starts()):
            if start is not None and start <= idx < start + n:
                d = self.block(b)
                col = d.get("c", {}).get("i", {})
                v = col.get("v", [])
                j = idx - start
                url = v[j] if j < len(v) else None
                name = self.titles[idx]
                if not isinstance(url, str) or not url:
                    return None, name, "no original address in p/d column i"
                return url, name, None
        return None, self.titles[idx], "car not found in p/d blocks"


def safe_name(car):
    return re.sub(r"[^A-Za-z0-9._-]", "_", car)


def image_size(data):
    with Image.open(io.BytesIO(data)) as im:
        im = ImageOps.exif_transpose(im)
        return im.size, im


def make_webp(data, dest):
    with Image.open(io.BytesIO(data)) as src:
        im = ImageOps.exif_transpose(src)
        w, h = im.size
        longest = max(w, h)
        if longest > MAX_SIDE:
            scale = MAX_SIDE / longest
            im = im.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.LANCZOS)
        has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
        im = im.convert("RGBA" if has_alpha else "RGB")
        im.save(dest, "WEBP", quality=QUALITY, method=6)
    with open(dest, "rb") as f:
        out = f.read()
    with Image.open(io.BytesIO(out)) as o:
        size = o.size
    return size, len(out), hashlib.sha256(out).hexdigest()


def read_cars(args):
    cars = list(args.cars or [])
    if args.cars_file:
        with open(args.cars_file, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#"):
                    cars.append(line.split(",")[0].strip())
    seen, out = set(), []
    for c in cars:
        if c not in seen:
            seen.add(c)
            out.append(c)
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cars", nargs="*", help="car numbers")
    ap.add_argument("--cars-file", help="file with one car number per line (or CSV, first column)")
    ap.add_argument("--out-dir", required=True)
    ap.add_argument("--site", default=DEFAULT_SITE, help="site that serves p/ catalogue files and p/i photos")
    ap.add_argument("--pd-dir", help="local folder with p/d/<n>.json files (otherwise downloaded from the site)")
    ap.add_argument("--pd-base-url", help="base URL for p/d/<n>.json (default <site>/p/d)")
    ap.add_argument("--catalogue", help="local p/catalogue-app.json")
    ap.add_argument("--meta", help="local p/catalogue-app.meta.json")
    ap.add_argument("--delay", type=float, default=1.0, help="seconds between requests (default 1.0)")
    ap.add_argument("--no-live", action="store_true", help="do not fetch the live p/i photo for the manifest")
    args = ap.parse_args()

    cars = read_cars(args)
    if not cars:
        ap.error("give car numbers or --cars-file")
    os.makedirs(os.path.join(args.out_dir, "webp"), exist_ok=True)
    live_dir = os.path.join(args.out_dir, "live")
    if not args.no_live:
        os.makedirs(live_dir, exist_ok=True)
    pacer = Pacer(args.delay)

    catalogue = load_json_source(args.catalogue, f"{args.site}/p/catalogue-app.json", pacer)
    meta = load_json_source(args.meta, f"{args.site}/p/catalogue-app.meta.json", pacer)
    lookup = DetailLookup(args.site, args.pd_dir, args.pd_base_url, catalogue, meta, pacer)

    rows, refusals, stopped = [], 0, False
    for car in cars:
        row = {k: None for k in FIELDS}
        row["car_number"] = car
        rows.append(row)
        if stopped:
            row["status"] = "not_attempted"
            row["note"] = f"stopped after {MAX_REFUSALS} refusals"
            continue
        url, name, err = lookup.lookup(car)
        row["name"] = name
        row["source_url"] = url
        if err:
            row["status"] = "no_source"
            row["note"] = err
        else:
            status, data, kind = fetch(url, pacer)
            if kind == "refused":
                refusals += 1
                row["status"] = "refused"
                row["note"] = f"HTTP {status}" if status else "connection refused"
                if refusals >= MAX_REFUSALS:
                    stopped = True
            elif kind == "error" or status != 200:
                row["status"] = "download_failed"
                row["note"] = f"HTTP {status}" if status else "network error"
            else:
                row["source_bytes"] = len(data)
                try:
                    (sw, sh), _ = image_size(data)
                except Exception as e:  # not an image
                    row["status"] = "not_an_image"
                    row["note"] = str(e)[:120]
                    sw = sh = None
                if sw is not None:
                    row["source_width"], row["source_height"] = sw, sh
                    if max(sw, sh) < MIN_SIDE:
                        row["status"] = "skipped_small"
                        row["note"] = f"original longest side {max(sw, sh)} px is under {MIN_SIDE} px"
                    else:
                        dest = os.path.join(args.out_dir, "webp", safe_name(car) + ".webp")
                        (ow, oh), ob, osha = make_webp(data, dest)
                        row.update(output_file=f"webp/{safe_name(car)}.webp", output_width=ow,
                                   output_height=oh, output_bytes=ob, output_sha256=osha, status="ok")
        if not args.no_live:
            live_url = f"{args.site}/p/i/{urllib.parse.quote(car)}.webp"
            row["live_url"] = live_url
            st, ldata, _ = fetch(live_url, pacer)
            if st == 200 and ldata:
                try:
                    (lw, lh), _ = image_size(ldata)
                    row.update(live_width=lw, live_height=lh, live_bytes=len(ldata),
                               live_sha256=hashlib.sha256(ldata).hexdigest())
                    with open(os.path.join(live_dir, safe_name(car) + ".webp"), "wb") as f:
                        f.write(ldata)
                except Exception as e:
                    row["note"] = ((row["note"] or "") + f" live photo unreadable: {e}").strip()
            else:
                row["note"] = ((row["note"] or "") + f" live photo HTTP {st}").strip()
        print(f"{car}: {row['status']} source {row['source_width']}x{row['source_height']} "
              f"output {row['output_width']}x{row['output_height']} {row['output_bytes']} bytes", flush=True)

    summary = {
        "cars": len(rows),
        "ok": sum(r["status"] == "ok" for r in rows),
        "skipped_small": sum(r["status"] == "skipped_small" for r in rows),
        "refused": sum(r["status"] == "refused" for r in rows),
        "other_failures": sum(r["status"] not in ("ok", "skipped_small", "refused") for r in rows),
        "stopped_after_refusals": stopped,
        "settings": {"max_side": MAX_SIDE, "min_side": MIN_SIDE, "quality": QUALITY, "delay": args.delay},
    }
    ok_bytes = [r["output_bytes"] for r in rows if r["status"] == "ok"]
    summary["output_bytes_total"] = sum(ok_bytes)
    summary["output_bytes_average"] = round(sum(ok_bytes) / len(ok_bytes)) if ok_bytes else None
    with open(os.path.join(args.out_dir, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"summary": summary, "items": rows}, f, indent=1, ensure_ascii=False)
    with open(os.path.join(args.out_dir, "manifest.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)
    print(json.dumps(summary))
    return 0


if __name__ == "__main__":
    sys.exit(main())

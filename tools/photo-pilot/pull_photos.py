#!/usr/bin/env python3
"""myMINI164 photo pilot: pull original car photos and make larger WebP copies.

Dry run tool. It only reads public files and writes into --out-dir on the
machine it runs on. It never uploads anything and never changes p/i.

For each car number it:
  1. finds the car's original photo address in p/d (column "i"), expanding
     catalogue shorthand prefixes (~m, ~t, ~j, ~) the same way app.js does,
  2. downloads it politely (one request a second, a plain desktop browser
     user agent):
     - retries up to 3 times (4 total attempts, with 3s/6s/9s backoff) when
       the download fails or the response is not a valid image,
     - treats only HTTP 404 and 410 as status "gone",
     - treats HTTP 403 and 429 as status "refused" and stops the whole run
       after 25 refusals in a row,
  3. skips originals whose longest side is under 600 px (status "skipped_small"),
  4. writes <out-dir>/webp/<car_number>.webp with the longest side at most
     1280 px (never enlarged), WebP quality 80 (status "ok"),
  5. records source, output and optional live p/i photo details in
     manifest.json and manifest.csv with statuses strictly in:
     ok, skipped_small, refused, gone, error.

Usage examples:
  python3 pull_photos.py --cars MGT00001 MGT00113 --out-dir out
  python3 pull_photos.py --cars-file cars.txt --pd-dir ./pd --catalogue catalogue-app.json --meta meta.json --out-dir out --no-live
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
from datetime import datetime, timezone

from PIL import Image, ImageOps

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
DEFAULT_SITE = "https://mymini164.com"
IMGBASE = "https://minigt.tsm-models.com/"
WIKIA = "https://static.wikia.nocookie.net/hotwheels/images/"
WIKIA_MGT = "https://static.wikia.nocookie.net/minigt/images/"
WIKIA_TOM = "https://static.wikia.nocookie.net/tomica6057/images/"
TOMYTEC_IMG = "https://minicar.tomytec.co.jp/common/api/image.php?id="

MAX_SIDE = 1280
MIN_SIDE = 600
QUALITY = 80
GONE_CODES = {404, 410}
REFUSAL_CODES = {403, 429}
MAX_CONSECUTIVE_REFUSALS = 25
MAX_RETRIES = 3  # up to 3 retries after initial attempt (4 total attempts)
RETRY_BACKOFFS = (3.0, 6.0, 9.0)

FIELDS = [
    "car_number", "name", "source_url", "source_width", "source_height",
    "source_bytes", "output_file", "output_width", "output_height",
    "output_bytes", "output_sha256", "status", "note",
    "live_url", "live_width", "live_height", "live_bytes", "live_sha256",
]


class Pacer:
    """Keeps at least --delay seconds between outgoing requests."""

    def __init__(self, delay):
        self.delay = delay
        self.last = 0.0

    def wait(self):
        gap = time.monotonic() - self.last
        if self.last and gap < self.delay:
            time.sleep(self.delay - gap)
        self.last = time.monotonic()


def fetch_once(url, pacer, timeout=60):
    """Single HTTP GET. Returns (http_status_or_None, bytes, error_str_or_None)."""
    pacer.wait()
    headers = {"User-Agent": UA, "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8"}
    # The Mini GT wiki image host (Fandom CDN) answers 403 to requests without a
    # wiki Referer, and 200 to the same request with one, as a browser sends
    # when the image is shown on the wiki page.
    if urllib.parse.urlsplit(url).netloc == "static.wikia.nocookie.net":
        headers["Referer"] = "https://minigt.fandom.com/"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read(), None
    except urllib.error.HTTPError as e:
        return e.code, b"", f"HTTP {e.code}"
    except (urllib.error.URLError, ConnectionError, TimeoutError, OSError) as e:
        reason = getattr(e, "reason", e)
        return None, b"", f"network error: {reason}"[:160]


def load_json_source(local, url, pacer):
    if local:
        with open(local, "rb") as f:
            return json.loads(f.read())
    status, body, err = fetch_once(url, pacer)
    if status != 200:
        raise SystemExit(f"could not read {url}: {err or status}")
    return json.loads(body)


def unpack_column(obj, key):
    """Unpack a packed column matching app.js unpackCat() (handles x, m, d, v)."""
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


def expand_remote_src(car_num, raw_i):
    """Expand p/d column i the same way app.js remoteSrc() does."""
    if car_num == "MGT01412-CHVM":
        return ""
    if not raw_i or not isinstance(raw_i, str):
        return ""
    s = raw_i.strip()
    if not s:
        return ""
    if s.startswith("~m"):
        return WIKIA_MGT + s[2:]
    if s.startswith("~t"):
        return WIKIA_TOM + s[2:]
    if s.startswith("~j"):
        return TOMYTEC_IMG + s[2:] + "&num=1"
    if s.startswith("~"):
        return WIKIA + s[1:]
    if s.startswith("http://") or s.startswith("https://"):
        return s
    return IMGBASE + s


class DetailLookup:
    """Maps a car number to its original photo address in p/d, column i."""

    def __init__(self, site, pd_dir, pd_base_url, catalogue, meta, pacer):
        self.site = site
        self.pd_dir = pd_dir
        self.pd_base_url = pd_base_url or f"{site}/p/d"
        self.pacer = pacer
        self.nums = unpack_column(catalogue, "n")
        self.titles = unpack_column(catalogue, "t") if "t" in catalogue["c"] else [None] * len(self.nums)
        self.index = {n: i for i, n in enumerate(self.nums)}
        self.blocks = meta["detail_blocks"]
        self.cache = {}
        self.i_cache = {}
        self.starts = None

    def block(self, b):
        if b not in self.cache:
            local = os.path.join(self.pd_dir, f"{b}.json") if self.pd_dir else None
            self.cache[b] = load_json_source(local, f"{self.pd_base_url}/{b}.json", self.pacer)
            self.i_cache[b] = unpack_column(self.cache[b], "i") if "i" in self.cache[b]["c"] else [None] * self.cache[b]["n"]
        return self.cache[b]

    def block_starts(self):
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
                self.block(b)
                raw = self.i_cache[b][idx - start]
                url = expand_remote_src(car, raw)
                name = self.titles[idx]
                if not url:
                    return None, name, "no original address in p/d column i"
                return url, name, None
        return None, self.titles[idx], "car not found in p/d blocks"


def safe_name(car):
    return re.sub(r"[^A-Za-z0-9._-]", "_", car)


def validate_image(data):
    """Verify bytes decode as a real image and return (width, height)."""
    with Image.open(io.BytesIO(data)) as im:
        im.verify()
    with Image.open(io.BytesIO(data)) as im:
        im = ImageOps.exif_transpose(im)
        im.load()
        return im.size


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
        tmp_dest = dest + ".tmp"
        im.save(tmp_dest, "WEBP", quality=QUALITY, method=6)
        os.replace(tmp_dest, dest)
    with open(dest, "rb") as f:
        out = f.read()
    with Image.open(io.BytesIO(out)) as o:
        size = o.size
    return size, len(out), hashlib.sha256(out).hexdigest()


def fetch_image_with_retries(url, pacer):
    """Download and verify an image with retries.

    Returns (outcome, data, dims, note):
      outcome in ("ok_image", "gone", "refused", "error")
    - Only 404 and 410 -> "gone" (no retry)
    - 403 and 429 -> "refused" (no retry)
    - Download failure (network error / 5xx / other non-200) or non-image body ->
      retry up to MAX_RETRIES times (4 total attempts) with backoff.
    """
    last_note = ""
    for attempt in range(MAX_RETRIES + 1):
        if attempt > 0:
            backoff = RETRY_BACKOFFS[min(attempt - 1, len(RETRY_BACKOFFS) - 1)]
            time.sleep(backoff)
        status, data, err = fetch_once(url, pacer)
        if status in GONE_CODES:
            return "gone", b"", None, f"HTTP {status}"
        if status in REFUSAL_CODES:
            return "refused", b"", None, f"HTTP {status}"
        if status == 200 and data:
            try:
                dims = validate_image(data)
                note = f"succeeded on attempt {attempt + 1}" if attempt > 0 else None
                return "ok_image", data, dims, note
            except Exception as e:
                last_note = f"not an image ({len(data)} B): {str(e)[:100]}"
        else:
            last_note = err or f"HTTP {status}"
    return "error", b"", None, f"failed after {MAX_RETRIES + 1} attempts: {last_note}"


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
    ap.add_argument("--resume", action="store_true", help="resume from progress.jsonl in --out-dir")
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

    progress_path = os.path.join(args.out_dir, "progress.jsonl")
    done_map = {}
    if args.resume and os.path.exists(progress_path):
        with open(progress_path, encoding="utf-8") as pf:
            for line in pf:
                line = line.strip()
                if not line:
                    continue
                rec = json.loads(line)
                done_map[rec["car_number"]] = rec
        print(f"Resuming: loaded {len(done_map)} completed cars from progress.jsonl", flush=True)

    started_at = datetime.now(timezone.utc)
    t0 = time.monotonic()

    rows = []
    consec_refusals = 0
    max_consec_seen = 0
    stopped = False

    prog_mode = "a" if args.resume else "w"
    with open(progress_path, prog_mode, encoding="utf-8") as pf:
        for idx_i, car in enumerate(cars, 1):
            if car in done_map:
                rows.append(done_map[car])
                continue

            row = {k: None for k in FIELDS}
            row["car_number"] = car
            rows.append(row)

            if stopped:
                row["status"] = "error"
                row["note"] = f"stopped after {MAX_CONSECUTIVE_REFUSALS} consecutive refusals"
                pf.write(json.dumps(row, ensure_ascii=False) + "\n")
                pf.flush()
                continue

            url, name, err = lookup.lookup(car)
            row["name"] = name
            row["source_url"] = url

            if err:
                row["status"] = "error"
                row["note"] = err
                consec_refusals = 0
            else:
                outcome, data, dims, note = fetch_image_with_retries(url, pacer)
                if outcome == "refused":
                    consec_refusals += 1
                    max_consec_seen = max(max_consec_seen, consec_refusals)
                    row["status"] = "refused"
                    row["note"] = note
                    if consec_refusals >= MAX_CONSECUTIVE_REFUSALS:
                        stopped = True
                else:
                    consec_refusals = 0
                    if outcome == "gone":
                        row["status"] = "gone"
                        row["note"] = note
                    elif outcome == "error":
                        row["status"] = "error"
                        row["note"] = note
                    else:
                        sw, sh = dims
                        row["source_bytes"] = len(data)
                        row["source_width"], row["source_height"] = sw, sh
                        if max(sw, sh) < MIN_SIDE:
                            row["status"] = "skipped_small"
                            row["note"] = f"original longest side {max(sw, sh)} px is under {MIN_SIDE} px"
                        else:
                            dest = os.path.join(args.out_dir, "webp", safe_name(car) + ".webp")
                            (ow, oh), ob, osha = make_webp(data, dest)
                            row.update(
                                output_file=f"webp/{safe_name(car)}.webp",
                                output_width=ow,
                                output_height=oh,
                                output_bytes=ob,
                                output_sha256=osha,
                                status="ok",
                                note=note,
                            )

            if not args.no_live and not stopped:
                live_url = f"{args.site}/p/i/{urllib.parse.quote(car)}.webp"
                row["live_url"] = live_url
                st, ldata, _ = fetch_once(live_url, pacer)
                if st == 200 and ldata:
                    try:
                        lw, lh = validate_image(ldata)
                        row.update(
                            live_width=lw,
                            live_height=lh,
                            live_bytes=len(ldata),
                            live_sha256=hashlib.sha256(ldata).hexdigest(),
                        )
                        with open(os.path.join(live_dir, safe_name(car) + ".webp"), "wb") as lf:
                            lf.write(ldata)
                    except Exception as e:
                        row["note"] = ((row["note"] or "") + f" live photo unreadable: {e}").strip()
                else:
                    row["note"] = ((row["note"] or "") + f" live photo HTTP {st}").strip()

            pf.write(json.dumps(row, ensure_ascii=False) + "\n")
            pf.flush()

            if idx_i % 50 == 0 or idx_i == len(cars) or row["status"] != "ok":
                elapsed = time.monotonic() - t0
                print(
                    f"[{idx_i}/{len(cars)} {elapsed:.0f}s] {car}: {row['status']} "
                    f"src={row['source_width']}x{row['source_height']} "
                    f"out={row['output_width']}x{row['output_height']} {row['output_bytes']}B"
                    + (f" ({row['note']})" if row["note"] else ""),
                    flush=True,
                )

    finished_at = datetime.now(timezone.utc)
    elapsed_sec = round(time.monotonic() - t0, 1)

    ok_bytes = [r["output_bytes"] for r in rows if r["status"] == "ok"]
    summary = {
        "cars": len(rows),
        "ok": sum(r["status"] == "ok" for r in rows),
        "skipped_small": sum(r["status"] == "skipped_small" for r in rows),
        "refused": sum(r["status"] == "refused" for r in rows),
        "gone": sum(r["status"] == "gone" for r in rows),
        "error": sum(r["status"] == "error" for r in rows),
        "stopped_after_refusals": stopped,
        "max_consecutive_refusals": max_consec_seen,
        "output_bytes_total": sum(ok_bytes),
        "output_bytes_average": round(sum(ok_bytes) / len(ok_bytes)) if ok_bytes else None,
        "started_at_utc": started_at.isoformat(),
        "finished_at_utc": finished_at.isoformat(),
        "elapsed_seconds": elapsed_sec,
        "settings": {
            "max_side": MAX_SIDE,
            "min_side": MIN_SIDE,
            "quality": QUALITY,
            "delay": args.delay,
            "max_retries": MAX_RETRIES,
            "max_consecutive_refusals": MAX_CONSECUTIVE_REFUSALS,
        },
    }
    with open(os.path.join(args.out_dir, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"summary": summary, "items": rows}, f, indent=1, ensure_ascii=False)
    with open(os.path.join(args.out_dir, "manifest.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)
    print("DONE:", json.dumps(summary), flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""myMINI164 photo pilot: full Schuco pull (maker-hosted photos only).

Runs on the box only. Reads public catalogue files and public maker photo
addresses, writes only into --out-dir. Never uploads anything, never changes
p/i, p/d or the catalogue.

Rules (Claude Code, 23 December 2026):
  - Schuco rows whose photo address is on minimax.fra1.cdn.digitaloceanspaces.com.
    The stored -mobile-1x.webp address is rewritten to -mobile-2x.webp (1200x800).
    If -mobile-2x.webp is gone (404/410) the car is status gone and skipped;
    no fallback to -mobile-1x.webp.
  - Plain HTTP GET, User-Agent myMINI164-photo-pilot/1.0, no Referer, about
    0.2 s between requests, timeout 20 s, one retry for a transient 5xx or
    timeout. HTTP 429 (or a block page) stops the host at once (first run also stopped on 403; see resume rule).
  - Each file is processed in memory as it arrives; only the final output
    WebP is written to disk.
  - Longest side under 600 px: skipped_small. Never enlarged.
  - Original already WebP and longest side at most 1280: the maker's exact
    bytes are stored unchanged (encoding passthrough_webp).
  - Otherwise: resized down to 1280 longest side if larger (LANCZOS, aspect
    kept) and saved as WebP quality 80, method 6 (encoding reencoded_q80).
  - Cars whose current p/i photo is on the known wrong-photo or real-car
    lists are flagged (flagged_wrong_or_real) and left out of large-schuco.json.

Resume rule (Claude Code, 23 December 2026): on this host only, HTTP 403
  means the object does not exist, so 403 is recorded as gone and the pull
  carries on. Stop at once on HTTP 429, on 3 requests in a row answering 5xx,
  or on 10 files in a row answering 403. --resume reuses cars already ok in
  the existing manifest.json (their WebP kept, sha256 checked) and fetches
  the rest.

Usage:
  python3 pull_schuco.py --repo /path/to/mini164 --out-dir . [--resume]
"""
import argparse
import csv
import hashlib
import io
import json
import os
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timezone

from PIL import Image

UA = "myMINI164-photo-pilot/1.0"
HOST = "minimax.fra1.cdn.digitaloceanspaces.com"
MAX_SIDE = 1280
MIN_SIDE = 600
QUALITY = 80
TIMEOUT = 20
GONE_CODES = {403, 404, 410}  # 403 = missing object on this Spaces host
STOP_429 = 429
MAX_CONSEC_5XX = 3
MAX_CONSEC_403 = 10
REFUSAL_CODES = {403, 429}

# Known wrong-photo and real-car lists found on the box (see manifest "lists_checked").
WRONG_OR_REAL = {
    # project brief item 17 (Image Intelligence thread, 29 Sep) and 908-photo pass
    "Y281", "Y411", "Y420", "452030900",
    "QZ00101", "QZ00201", "QZ00301", "QZ00401", "QZ00501", "QZ00502", "QZ00204", "QZ00302",
    "KHMG030", "KHMG048", "KHMG049", "PRE039", "JKX22", "JKX23",
    # maker sample 23 Dec: real car
    "S9336",
    # /workspace/collection_check_queue.json missing_photos "wrong photo"
    "HW26-JBL27",
}

FIELDS = [
    "car_number", "brand", "scale", "title", "source_url", "fetched_url", "http_status",
    "status", "encoding", "orig_format", "orig_w", "orig_h", "orig_bytes", "orig_sha256",
    "out_w", "out_h", "out_bytes", "out_sha256", "old_w", "old_h", "old_bytes",
    "flagged_wrong_or_real", "note",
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
    val = x["d"][x["v"][i]] if "d" in x else x["v"][i]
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


def schuco_rows(shelf, nums, url):
    out = []
    for i, n in enumerate(nums):
        br = col(shelf, "br", i) or ""
        if not (br == "Schuco" or br.startswith("Schuco ")):
            continue
        u = url.get(n)
        if isinstance(u, str) and u.startswith("https://" + HOST + "/"):
            out.append(n)
    return sorted(out)


class Fetcher:
    def __init__(self, delay):
        self.delay = delay
        self.last = 0.0

    def get(self, u):
        gap = time.monotonic() - self.last
        if self.last and gap < self.delay:
            time.sleep(self.delay - gap)
        self.last = time.monotonic()
        req = urllib.request.Request(u, headers={"User-Agent": UA})
        assert "Referer" not in req.headers
        try:
            with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
                return r.status, r.headers.get("Content-Type", ""), r.read(), None, False
        except urllib.error.HTTPError as e:
            try:
                body = e.read()
            except Exception:
                body = b""
            transient = e.code >= 500
            return e.code, (e.headers.get("Content-Type", "") if e.headers else ""), body, f"HTTP {e.code}", transient
        except Exception as e:
            return None, "", b"", f"network error: {e}"[:160], True


def fetch(fx, u):
    """Return (status, ctype, data, err, seen) where seen lists every HTTP status received."""
    status, ctype, data, err, transient = fx.get(u)
    seen = [status]
    if transient and status != STOP_429:
        time.sleep(2)
        status, ctype, data, err, transient = fx.get(u)
        seen.append(status)
        err = (err or "") + " (after one retry)" if err else err
    return status, ctype, data, err, seen


def convert(data):
    """Return (status, encoding, info, out_bytes or None)."""
    with Image.open(io.BytesIO(data)) as im:
        fmt = im.format
        ow, oh = im.size
        im.load()
        info = {"orig_format": fmt, "orig_w": ow, "orig_h": oh, "orig_bytes": len(data),
                "orig_sha256": hashlib.sha256(data).hexdigest()}
        longest = max(ow, oh)
        if longest < MIN_SIDE:
            return "skipped_small", None, info, None
        if fmt == "WEBP" and longest <= MAX_SIDE:
            info.update(out_w=ow, out_h=oh)
            return "ok", "passthrough_webp", info, data
        if longest > MAX_SIDE:
            scale = MAX_SIDE / longest
            im = im.resize((max(1, round(ow * scale)), max(1, round(oh * scale))), Image.LANCZOS)
        has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
        im = im.convert("RGBA" if has_alpha else "RGB")
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=QUALITY, method=6)
        out = buf.getvalue()
    with Image.open(io.BytesIO(out)) as o:
        info.update(out_w=o.size[0], out_h=o.size[1])
    return "ok", "reencoded_q80", info, out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", required=True)
    ap.add_argument("--out-dir", default=".")
    ap.add_argument("--delay", type=float, default=0.2)
    ap.add_argument("--resume", action="store_true")
    a = ap.parse_args()
    out_dir = a.out_dir
    wdir = os.path.join(out_dir, "webp")
    os.makedirs(wdir, exist_ok=True)
    shelf, nums, url = load_catalogue(a.repo)
    cars = schuco_rows(shelf, nums, url)
    pos = {n: i for i, n in enumerate(nums)}
    print("schuco maker-hosted rows:", len(cars), flush=True)
    fx = Fetcher(a.delay)
    stopped = None
    rows = []
    reuse = {}
    prev_runs = []
    if a.resume and os.path.exists(os.path.join(out_dir, "manifest.json")):
        prev = json.load(open(os.path.join(out_dir, "manifest.json")))
        prev_runs = prev.get("run", {}).get("previous_runs", []) + [
            {k: v for k, v in prev.get("run", {}).items() if k != "previous_runs"} | {"summary": prev.get("summary")}]
        for pr in prev["items"]:
            if pr["status"] == "ok":
                fp = os.path.join(wdir, pr["car_number"] + ".webp")
                if os.path.exists(fp) and hashlib.sha256(open(fp, "rb").read()).hexdigest() == pr["out_sha256"]:                    reuse[pr["car_number"]] = pr
        print("resume: reusing", len(reuse), "ok cars from the earlier manifest", flush=True)
    consec_5xx = 0
    consec_403 = 0
    reused = 0
    started = datetime.now(timezone.utc)
    for k, car in enumerate(cars, 1):
        i = pos[car]
        src = url[car]
        fetched = src[: -len("-mobile-1x.webp")] + "-mobile-2x.webp" if src.endswith("-mobile-1x.webp") else src
        row = {f: None for f in FIELDS}
        row.update(car_number=car, brand=col(shelf, "br", i), scale=col(shelf, "sc", i),
                   title=col(shelf, "t", i), source_url=src, fetched_url=fetched,
                   flagged_wrong_or_real=car in WRONG_OR_REAL)
        old = os.path.join(a.repo, "p/i", car + ".webp")
        if os.path.exists(old):
            with Image.open(old) as o:
                row["old_w"], row["old_h"] = o.size
            row["old_bytes"] = os.path.getsize(old)
        if not src.endswith("-mobile-1x.webp"):
            row.update(status="error", note="stored address is not -mobile-1x.webp")
            rows.append(row)
            continue
        if car in reuse:
            keep = dict(reuse[car])
            keep["flagged_wrong_or_real"] = car in WRONG_OR_REAL
            keep["note"] = ((keep.get("note") + "; ") if keep.get("note") else "") + "reused from first run, not fetched again"
            rows.append(keep)
            reused += 1
            continue
        if stopped:
            row.update(status="refused", note="host stopped earlier: " + stopped)
            rows.append(row)
            continue
        status, ctype, data, err, seen = fetch(fx, fetched)
        row["http_status"] = status
        for s5 in seen:
            if s5 is not None and s5 >= 500:
                consec_5xx += 1
            else:
                consec_5xx = 0
        consec_403 = consec_403 + 1 if status == 403 else 0
        if status == STOP_429:
            stopped = "HTTP 429"
            row.update(status="refused", note="HTTP 429")
        elif consec_5xx >= MAX_CONSEC_5XX:
            row.update(status="error", note=(err or f"HTTP {status}"))
            stopped = f"{consec_5xx} requests in a row answered 5xx"
        elif status in GONE_CODES:
            row.update(status="gone", note=f"HTTP {status}")
            if consec_403 >= MAX_CONSEC_403:
                stopped = f"{consec_403} files in a row answered HTTP 403"
        elif status != 200 or not data:
            row.update(status="error", note=err or f"HTTP {status}")
        else:
            try:
                st, enc, info, out = convert(data)
            except Exception as e:
                if "html" in (ctype or "").lower() or data[:200].lower().lstrip().startswith(b"<"):
                    stopped = "non-image (block page) response"
                    row.update(status="refused", note=f"non-image response, content-type {ctype}")
                else:
                    row.update(status="error", note=f"not a valid image: {e}"[:160])
            else:
                row.update(info)
                row["status"] = st
                if st == "skipped_small":
                    row["note"] = f"longest side {max(info['orig_w'], info['orig_h'])} under {MIN_SIDE}"
                else:
                    row["encoding"] = enc
                    dest = os.path.join(wdir, car + ".webp")
                    with open(dest, "wb") as f:
                        f.write(out)
                    back = open(dest, "rb").read()
                    row["out_bytes"] = len(back)
                    row["out_sha256"] = hashlib.sha256(back).hexdigest()
                    if enc == "passthrough_webp" and back != data:
                        row["note"] = "WARNING passthrough bytes differ from download"
        rows.append(row)
        print(k, car, row["status"], row["encoding"] or "", row["http_status"],
              f"{row['orig_w']}x{row['orig_h']}", row["out_bytes"], flush=True)
        if stopped:
            print("HOST STOPPED:", stopped, flush=True)
    finished = datetime.now(timezone.utc)
    ok = [r for r in rows if r["status"] == "ok"]
    summary = {
        "total": len(rows),
        "ok": len(ok),
        "gone": sum(r["status"] == "gone" for r in rows),
        "skipped_small": sum(r["status"] == "skipped_small" for r in rows),
        "refused": sum(r["status"] == "refused" for r in rows),
        "error": sum(r["status"] == "error" for r in rows),
        "flagged_wrong_or_real": sum(bool(r["flagged_wrong_or_real"]) for r in rows),
        "passthrough_webp": sum(r["encoding"] == "passthrough_webp" for r in ok),
        "reencoded_q80": sum(r["encoding"] == "reencoded_q80" for r in ok),
        "ok_total_bytes": sum(r["out_bytes"] for r in ok),
    }
    manifest = {
        "summary": summary,
        "run": {
            "started_at_utc": started.isoformat(),
            "finished_at_utc": finished.isoformat(),
            "host_stopped": stopped,
            "resumed": bool(a.resume),
            "reused_ok_from_earlier_run": reused,
            "previous_runs": prev_runs,
            "settings": {"user_agent": UA, "referer": None, "delay": a.delay, "timeout": TIMEOUT,
                         "retry_transient_5xx_or_timeout": 1, "max_side": MAX_SIDE, "min_side": MIN_SIDE,
                         "reencode": {"format": "WEBP", "quality": QUALITY, "method": 6},
                         "rewrite": "-mobile-1x.webp -> -mobile-2x.webp, no fallback",
                         "gone_codes_on_this_host": sorted(GONE_CODES),
                         "stop_on": ["HTTP 429", "3 requests in a row 5xx", "10 files in a row 403"]},
            "lists_checked_for_flags": {
                "known_wrong_photo": sorted(WRONG_OR_REAL - {"S9336", "HW26-JBL27"}),
                "real_car": ["S9336", "BBR1875C (shop sweep v2 real_car_photos_removed.csv)"],
                "lionel_photo_excluded": "18 Lionel codes, none Schuco",
            },
        },
        "items": rows,
    }
    json.dump(manifest, open(os.path.join(out_dir, "manifest.json"), "w"), indent=1, ensure_ascii=False)
    with open(os.path.join(out_dir, "manifest.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)
    large = {
        "v": 1,
        "base": "https://zxemttgikhcusnxlfhjs.supabase.co/storage/v1/object/public/catalogue-photos/l/",
        "n": sorted(r["car_number"] for r in ok if not r["flagged_wrong_or_real"]),
    }
    json.dump(large, open(os.path.join(out_dir, "large-schuco.json"), "w"), separators=(",", ":"), ensure_ascii=False)
    print(json.dumps(summary, indent=1))
    print("large-schuco.json entries:", len(large["n"]))


if __name__ == "__main__":
    sys.exit(main())

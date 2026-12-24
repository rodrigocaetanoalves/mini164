#!/usr/bin/env python3
"""Mini GT photo pilot upload (branch photo-pilot-upload only).

Uploads the 1,231 ok Mini GT WebP files to the public Supabase Storage bucket
"catalogue-photos" under l/<car number>.webp, then verifies the result.

Standard library only. The service role key is read from the environment
variable SUPABASE_SERVICE_KEY and is never printed. Only counts are printed.

Steps:
  A  local verification of webp/ against manifest.json and large.json,
     before any network call
  B  create the bucket catalogue-photos through the Storage API if missing,
     or check its settings if it exists
  C  upload each file (x-upsert false; an existing object of equal size counts
     as done, so a re-run is safe)
  D  verify by listing: count, total bytes and every size
  E  anonymous checks with no key: upload, delete and list refused, public GET
     of two photos returns 200 with the right length
"""
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

BASE = "https://zxemttgikhcusnxlfhjs.supabase.co"
BUCKET = "catalogue-photos"
PREFIX = "l"
EXPECTED_COUNT = 1231
EXPECTED_BYTES = 44280954
BUCKET_SETTINGS = {"public": True, "file_size_limit": 1048576, "allowed_mime_types": ["image/webp"]}
CACHE_CONTROL = "public, max-age=31536000, immutable"
HERE = Path(__file__).resolve().parent
WEBP = HERE / "webp"
TIMEOUT = 60
RETRIES = 3


class Fail(Exception):
    pass


def log(msg):
    print(msg, flush=True)


# ---------------------------------------------------------------- Step A
def step_a():
    manifest = json.loads((HERE / "manifest.json").read_text(encoding="utf-8"))
    large = json.loads((HERE / "large.json").read_text(encoding="utf-8"))
    if not (isinstance(large, dict) and large.get("v") == 1 and isinstance(large.get("n"), list)):
        raise Fail("A: large.json is not of the form {v:1, base, n:[...]}")
    names = large["n"]
    if len(names) != len(set(names)):
        raise Fail("A: large.json lists a car number more than once")
    items = manifest["items"]
    ok = {}
    for it in items:
        if it.get("status") == "ok":
            cn = it["car_number"]
            if cn in ok:
                raise Fail("A: manifest lists an ok car number more than once")
            ok[cn] = it
    held = {it["car_number"] for it in items if it.get("status") == "held"}
    problems = 0
    if set(names) != set(ok):
        problems += 1
        log(f"A: large.json and manifest ok set differ: in index only {len(set(names) - set(ok))}, ok only {len(set(ok) - set(names))}")
    if len(names) != EXPECTED_COUNT:
        problems += 1
        log(f"A: large.json has {len(names)} cars, expected {EXPECTED_COUNT}")
    if set(names) & held:
        problems += 1
        log(f"A: {len(set(names) & held)} held cars are in large.json")
    if not WEBP.is_dir():
        raise Fail("A: tools/photo-pilot/webp/ is missing")
    on_disk = set()
    for p in WEBP.iterdir():
        if not p.is_file() or p.suffix != ".webp":
            problems += 1
            continue
        on_disk.add(p.name[: -len(".webp")])
    missing = set(names) - on_disk
    extra = on_disk - set(names)
    if missing or extra:
        problems += 1
        log(f"A: webp/ missing {len(missing)}, extra {len(extra)}")
    total = 0
    bad_size = bad_hash = 0
    sizes = {}
    for cn in names:
        it = ok.get(cn)
        p = WEBP / f"{cn}.webp"
        if it is None or not p.is_file():
            continue
        data = p.read_bytes()
        total += len(data)
        sizes[cn] = it["output_bytes"]
        if len(data) != it["output_bytes"]:
            bad_size += 1
        if hashlib.sha256(data).hexdigest() != it["output_sha256"]:
            bad_hash += 1
        if it.get("output_file") not in (None, f"webp/{cn}.webp"):
            problems += 1
    if bad_size or bad_hash:
        problems += 1
    if total != EXPECTED_BYTES:
        problems += 1
    log(f"A: index {len(names)}, manifest ok {len(ok)}, held {len(held)}, files {len(on_disk)}, "
        f"missing {len(missing)}, extra {len(extra)}, size mismatches {bad_size}, sha256 mismatches {bad_hash}, "
        f"total bytes {total}")
    if problems:
        raise Fail("A: local verification failed; nothing was sent")
    return list(names), sizes


# ---------------------------------------------------------------- HTTP
def request(method, path, key=None, body=None, headers=None, retries=RETRIES):
    """Return (status, body_bytes, response_headers). Network errors and 5xx are retried."""
    url = BASE + path
    hdrs = dict(headers or {})
    if key:
        hdrs["Authorization"] = "Bearer " + key
        hdrs["apikey"] = key
    attempt = 0
    while True:
        attempt += 1
        req = urllib.request.Request(url, data=body, method=method, headers=hdrs)
        try:
            with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
                return resp.status, resp.read(), {k.lower(): v for k, v in resp.headers.items()}
        except urllib.error.HTTPError as e:
            data = e.read()
            if e.code >= 500 and attempt <= retries:
                time.sleep(2 * attempt)
                continue
            return e.code, data, {k.lower(): v for k, v in (e.headers or {}).items()}
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError):
            if attempt <= retries:
                time.sleep(2 * attempt)
                continue
            return 0, b"", {}


def body_json(data):
    try:
        return json.loads(data.decode("utf-8"))
    except Exception:
        return None


def is_not_found(status, data):
    if status == 404:
        return True
    j = body_json(data)
    if status == 400 and isinstance(j, dict):
        return str(j.get("statusCode")) == "404" or j.get("error") in ("Bucket not found", "not_found")
    return False


def is_duplicate(status, data):
    if status == 409:
        return True
    j = body_json(data)
    if status == 400 and isinstance(j, dict):
        text = (str(j.get("error", "")) + " " + str(j.get("message", ""))).lower()
        return str(j.get("statusCode")) == "409" or "duplicate" in text or "already exists" in text
    return False


def obj_path(cn):
    return f"/storage/v1/object/{BUCKET}/{PREFIX}/{urllib.parse.quote(cn, safe='')}.webp"


def public_path(cn):
    return f"/storage/v1/object/public/{BUCKET}/{PREFIX}/{urllib.parse.quote(cn, safe='')}.webp"


# ---------------------------------------------------------------- Step B
def settings_match(b):
    diffs = []
    if b.get("id") != BUCKET:
        diffs.append("id")
    if b.get("name") != BUCKET:
        diffs.append("name")
    if b.get("public") is not True:
        diffs.append("public")
    if b.get("file_size_limit") != 1048576:
        diffs.append("file_size_limit")
    if b.get("allowed_mime_types") != ["image/webp"]:
        diffs.append("allowed_mime_types")
    return diffs


def step_b(key):
    st, data, _ = request("GET", f"/storage/v1/bucket/{BUCKET}", key=key)
    if st == 200:
        b = body_json(data) or {}
        diffs = settings_match(b)
        if diffs:
            raise Fail(f"B: bucket {BUCKET} exists with different settings: {', '.join(diffs)}")
        log("B: bucket already exists with the expected settings")
        return "existed"
    if not is_not_found(st, data):
        raise Fail(f"B: could not check the bucket (HTTP {st})")
    payload = json.dumps({"id": BUCKET, "name": BUCKET, **BUCKET_SETTINGS}).encode("utf-8")
    st, data, _ = request("POST", "/storage/v1/bucket", key=key, body=payload,
                          headers={"Content-Type": "application/json"}, retries=0)
    if st not in (200, 201):
        raise Fail(f"B: could not create the bucket (HTTP {st})")
    st, data, _ = request("GET", f"/storage/v1/bucket/{BUCKET}", key=key)
    b = body_json(data) or {}
    diffs = settings_match(b) if st == 200 else ["unreadable"]
    if diffs:
        raise Fail(f"B: bucket created but settings differ: {', '.join(diffs)}")
    log("B: bucket did not exist; created with the expected settings")
    return "created"


# ---------------------------------------------------------------- listing
def list_objects(key):
    found = {}
    offset = 0
    limit = 1000
    while True:
        payload = json.dumps({"prefix": PREFIX, "limit": limit, "offset": offset,
                              "sortBy": {"column": "name", "order": "asc"}}).encode("utf-8")
        st, data, _ = request("POST", f"/storage/v1/object/list/{BUCKET}", key=key, body=payload,
                              headers={"Content-Type": "application/json"})
        if st != 200:
            raise Fail(f"list: HTTP {st}")
        rows = body_json(data)
        if not isinstance(rows, list):
            raise Fail("list: unexpected response")
        for r in rows:
            name = r.get("name") or ""
            if name.startswith(PREFIX + "/"):
                name = name[len(PREFIX) + 1:]
            if r.get("id") is None and r.get("metadata") is None:
                # a folder placeholder; not expected under l/
                found["<folder>/" + name] = None
                continue
            size = (r.get("metadata") or {}).get("size")
            found[name] = size
        if len(rows) < limit:
            break
        offset += limit
    return found


# ---------------------------------------------------------------- Step C
def existing_size(key, cn, listed):
    name = f"{cn}.webp"
    if name in listed:
        return listed[name]
    st, data, _ = request("GET", public_path(cn), key=key)
    if st == 200:
        return len(data)
    return None


def step_c(key, names, sizes):
    uploaded = already = 0
    listed = None
    for cn in names:
        data = (WEBP / f"{cn}.webp").read_bytes()
        st, body, _ = request("POST", obj_path(cn), key=key, body=data, headers={
            "Content-Type": "image/webp",
            "cache-control": CACHE_CONTROL,
            "x-upsert": "false",
        })
        if st in (200, 201):
            uploaded += 1
            continue
        if is_duplicate(st, body):
            if listed is None:
                listed = list_objects(key)
            size = existing_size(key, cn, listed)
            if size == sizes[cn]:
                already += 1
                continue
            raise Fail(f"C: an existing object has a different size (uploaded {uploaded}, already present {already}); stopped")
        raise Fail(f"C: upload failed with HTTP {st} (uploaded {uploaded}, already present {already}); stopped")
    log(f"C: uploaded {uploaded}, already present with equal size {already}, total {uploaded + already}")
    return uploaded, already


# ---------------------------------------------------------------- Step D
def step_d(key, names, sizes):
    found = list_objects(key)
    want = {f"{cn}.webp": sizes[cn] for cn in names}
    missing = set(want) - set(found)
    extra = set(found) - set(want)
    mismatch = sum(1 for k in set(want) & set(found) if found[k] != want[k])
    total = sum(v or 0 for v in found.values())
    log(f"D: objects under {PREFIX}/ {len(found)}, total bytes {total}, missing {len(missing)}, "
        f"extra {len(extra)}, size mismatches {mismatch}")
    if len(found) != EXPECTED_COUNT or total != EXPECTED_BYTES or missing or extra or mismatch:
        raise Fail("D: listing verification failed")


# ---------------------------------------------------------------- Step E
def step_e(names, sizes):
    first, last = names[0], names[-1]
    fails = []
    tiny = b"RIFF\x00\x00\x00\x00WEBP"
    st, _, _ = request("POST", f"/storage/v1/object/{BUCKET}/{PREFIX}/_anon_test.webp", body=tiny,
                       headers={"Content-Type": "image/webp", "x-upsert": "false"}, retries=0)
    up_ok = 400 <= st < 500
    if not up_ok:
        fails.append("anonymous upload not refused")
    st, _, _ = request("DELETE", obj_path(first), retries=0)
    del_ok = 400 <= st < 500
    if not del_ok:
        fails.append("anonymous delete not refused")
    payload = json.dumps({"prefix": PREFIX, "limit": 10}).encode("utf-8")
    st, data, _ = request("POST", f"/storage/v1/object/list/{BUCKET}", body=payload,
                          headers={"Content-Type": "application/json"}, retries=0)
    rows = body_json(data)
    list_refused = 400 <= st < 500
    list_empty = st == 200 and rows == []
    if not (list_refused or list_empty):
        fails.append("anonymous list not refused or empty")
    gets = []
    for cn in (first, last):
        st, data, hdrs = request("GET", public_path(cn), retries=1)
        good = st == 200 and len(data) == sizes[cn] and "image/webp" in (hdrs.get("content-type") or "")
        cc = hdrs.get("cache-control") or ""
        gets.append((st, len(data), sizes[cn], good, "max-age=31536000" in cc))
        if not good:
            fails.append("anonymous public GET failed")
    log(f"E: anonymous upload refused {up_ok}, anonymous delete refused {del_ok}, "
        f"anonymous list {'refused' if list_refused else ('empty' if list_empty else 'NOT refused')}")
    for i, (st, n, want, good, ccok) in enumerate(gets, 1):
        log(f"E: public GET {i}: HTTP {st}, bytes {n}, expected {want}, ok {good}, cache-control has max-age=31536000: {ccok}")
    # confirm the two refused writes changed nothing
    if fails:
        raise Fail("E: " + "; ".join(sorted(set(fails))))


def main():
    try:
        names, sizes = step_a()
        if "--verify-only" in sys.argv:
            log("verify-only: local verification passed; no network call made")
            return 0
        key = os.environ.get("SUPABASE_SERVICE_KEY", "")
        if not key:
            raise Fail("SUPABASE_SERVICE_KEY is not set")
        step_b(key)
        step_c(key, names, sizes)
        step_d(key, names, sizes)
        step_e(names, sizes)
        step_d(key, names, sizes)
        log("done: all checks passed")
        return 0
    except Fail as e:
        log(f"FAILED: {e}")
        return 1


if __name__ == "__main__":
    sys.exit(main())

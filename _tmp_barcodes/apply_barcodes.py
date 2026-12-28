#!/usr/bin/env python3
"""Apply the 2,763 verified PR 48 barcodes to a checkout of rodrigocaetanoalves/mini164 main
and rebuild the live bundle + app catalogue files via builder/hosted.py.

Usage:
  python3 apply_barcodes.py /path/to/mini164 /workspace/mymini164_dev/pr48_rebuild_20261228/verified_barcodes.csv
"""
import csv, json, os, re, shutil, subprocess, sys, tempfile

repo = os.path.abspath(sys.argv[1])
csv_path = os.path.abspath(sys.argv[2])

shelf_path = os.path.join(repo, 'builder', 'src', 'shelf.json')
prefix_path = os.path.join(repo, 'builder', 'src', 'app_prefix.js')

rows = list(csv.DictReader(open(csv_path, encoding='utf-8')))
shelf = json.load(open(shelf_path, encoding='utf-8'))
names = shelf['c']['n']['v']
idx = {n: i for i, n in enumerate(names)}
jc = shelf['c']['jan']
jan_by_idx = {i: jc['v'][j] for j, i in enumerate(jc['x'])}

for r in rows:
    cid = r['catalogue_id'].strip()
    b = r['barcode'].strip()
    assert cid in idx, f'Missing catalogue_id: {cid}'
    i = idx[cid]
    assert i not in jan_by_idx, f'Already has jan: {cid}'
    jan_by_idx[i] = b

xs = sorted(jan_by_idx.keys())
shelf['c']['jan'] = {'x': xs, 'v': [jan_by_idx[i] for i in xs]}
with open(shelf_path, 'w', encoding='utf-8', newline='') as fh:
    fh.write(json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))

prefix = open(prefix_path, encoding='utf-8', newline='').read()
m = list(re.finditer(r'\bvar\s+BARCODES\s*=\s*', prefix))
assert len(m) == 1
start = m[0].end()
depth = 0; quote = None; j = start
while j < len(prefix):
    ch = prefix[j]
    if quote:
        if ch == '\\': j += 2; continue
        if ch == quote: quote = None
    elif ch in '"\'': quote = ch
    elif ch in '{[': depth += 1
    elif ch in '}]':
        depth -= 1
        if depth == 0:
            end = j + 1
            break
    j += 1

bar_obj = json.loads(prefix[start:end])
for r in rows:
    b = r['barcode'].strip()
    cid = r['catalogue_id'].strip()
    assert b not in bar_obj, f'Duplicate barcode in BARCODES: {b}'
    bar_obj[b] = cid

new_prefix = prefix[:start] + json.dumps(bar_obj, separators=(',', ':'), ensure_ascii=True) + prefix[end:]
with open(prefix_path, 'w', encoding='utf-8', newline='') as fh:
    fh.write(new_prefix)

out_dir = tempfile.mkdtemp(prefix='m164-barcodes-')
try:
    subprocess.run([sys.executable, os.path.join(repo, 'builder', 'hosted.py'), '--out', out_dir], check=True)
    meta = json.load(open(os.path.join(out_dir, 'p', 'catalogue-app.meta.json'), encoding='utf-8'))
    bundle_rel = meta['bundle']
    for rel in ('index.html', bundle_rel, 'p/catalogue-app.json', 'p/catalogue-app.extras.json', 'p/catalogue-app.meta.json'):
        shutil.copyfile(os.path.join(out_dir, rel), os.path.join(repo, rel))
    print('Applied', len(rows), 'barcodes and copied rebuilt files; new bundle:', bundle_rel)
finally:
    shutil.rmtree(out_dir, ignore_errors=True)

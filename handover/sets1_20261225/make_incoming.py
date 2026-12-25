#!/usr/bin/env python3
"""Write one builder/src/incoming JSON (and its webp, when there is one) per row of a reviewed batch csv.
Usage: make_incoming.py <batch.csv> <webp dir> <repo> [--source mfr] [--family NASCAR]"""
import csv, json, os, shutil, sys
batch, webp, repo = sys.argv[1:4]
opt = dict(zip(sys.argv[4::2], sys.argv[5::2]))
inc = os.path.join(repo, 'builder', 'src', 'incoming')
n = ph = 0
for r in csv.DictReader(open(batch, encoding='utf-8')):
    code = r['code']
    # Optional csv column "range": the catalogue range the row sits in (for example "Bburago 1/64 Race"), with brand as the maker.
    row = {'code': code, 'brand': r.get('range') or r['brand'], 'brands_list': [r['brand']], 'brands': r['brand'], 'marque': r['marque'],
           'title': r['title'], 'scale': r['scale'], 'released': int(r['released']), 'source': opt.get('--source', 'mfr')}
    if (r.get('set') or '') == '1': row['k'] = 1; row['is_set'] = 1
    fam = r.get('series') or opt.get('--family')
    if fam: row['family'] = fam; row['extra'] = {'fam': fam}
    src = os.path.join(webp, code + '.webp')
    row['photo'] = os.path.isfile(src)
    if row['photo']: shutil.copyfile(src, os.path.join(inc, code + '.webp')); ph += 1
    json.dump(row, open(os.path.join(inc, code + '.json'), 'w', encoding='utf-8'), ensure_ascii=False); n += 1
print('wrote', n, 'rows,', ph, 'with a photograph')

#!/usr/bin/env python3
"""Compares a repository folder before and after retire_rows.py. Usage: check_retired.py before after retire.csv
Also writes retired_rows_before.json (each retired row as it was) when --keep file is given."""
import csv, json, sys, os, re
b, a, lst = sys.argv[1:4]
rows = list(csv.DictReader(open(lst, encoding='utf-8')))
def shelf(p):
    c = json.load(open(p + '/builder/src/shelf.json', encoding='utf-8'))['c']; n = len(c['n']['v']); out = [dict() for _ in range(n)]
    for k, col in c.items():
        miss = set(col.get('m', [])); d = col.get('d')
        for i, v in (zip(col['x'], col['v']) if 'x' in col else enumerate(col['v'])):
            if i not in miss: out[i][k] = d[v] if d else v
    return out
def tables(p):
    t = open(p + '/builder/src/app_prefix.js', encoding='utf-8', newline='').read(); r = {}; rest = t
    for name in ('CAT_ALIAS', 'BARCODES'):
        m = re.search(r'\b%s\s*=\s*' % name, t); v, e = json.JSONDecoder().raw_decode(t[m.end():]); r[name] = v; rest = rest.replace(t[m.end():m.end() + e], '')
    return r, rest
B, A = shelf(b), shelf(a); (tb, rb), (ta, ra) = tables(b), tables(a)
assert len(B) == len(A) and rb == ra
R = {r['retire']: r for r in rows}; K = {r['keep'] for r in rows}; diff = {}
for x, y in zip(B, A):
    assert x['n'] == y['n']
    for k in set(x) | set(y):
        if x.get(k) != y.get(k):
            assert x['n'] in R or x['n'] in K, x['n']; diff.setdefault(k, []).append(x['n'])
print('rows', len(A), 'changed fields', {k: len(v) for k, v in diff.items()})
assert set(diff) <= {'hid', 'ph', 'jan', 'col'} and set(diff['hid']) == set(R) and all(y['hid'] == 1 for y in A if y['n'] in R)
P = [open(p + '/builder/src/catalogue/catalogue_publish.txt', encoding='utf-8').read().split('\n') for p in (b, a)]
ch = [(x, y) for x, y in zip(*P) if x != y]; assert len(P[0]) == len(P[1]) and len(ch) == len(R) and all(x[:-1] == y[:-1] and y[-1] == '1' for x, y in ch)
M = [json.load(open(p + '/builder/src/catalogue/i.manifest.json')) for p in (b, a)]
mc = {k for k in M[1] if M[0].get(k) != M[1][k]}; assert not set(M[0]) - set(M[1]) and mc == {r['keep'] for r in rows if r['picture'] == 'yes'}
al = ta['CAT_ALIAS']; new = {k for k in al if tb['CAT_ALIAS'].get(k) != al[k]}; hid = {y['n'] for y in A if 'hid' in y}; codes = {y['n'] for y in A}
print('old numbers new or moved', len(new), 'pictures', len(mc)); assert not set(tb['CAT_ALIAS']) - set(al)
assert not [k for k, v in al.items() if v in R or v in al], 'an old number leads to an old number'
assert not [k for k in al if re.fullmatch(r'(19|20)\d\d', k) and k in new]
assert not [k for k, v in ta['BARCODES'].items() if v in R] and len(ta['BARCODES']) == len(tb['BARCODES'])
print('all checks passed')
if '--keep' in sys.argv:
    pr = json.load(open(b + '/p/prices.json')); ti = json.load(open(b + '/p/shop_titles.json')); line = {x.split('|', 1)[0]: x for x in P[0]}; out = {}
    for i, x in enumerate(B):
        if x['n'] not in R: continue
        s = json.load(open('%s/builder/src/catalogue/d/%d.json' % (b, i // 250))); det = {}
        for k, col in s['c'].items():
            d = col.get('d'); miss = set(col.get('m', []))
            for j, v in (zip(col['x'], col['v']) if 'x' in col else enumerate(col['v'])):
                if j == i % 250 and j not in miss: det[k] = d[v] if d else v
        shops = {n: dict({k: v[k][x['n']] for k in ('in', 'out', 'sp') if x['n'] in (v.get(k) or {})}, title=((ti['shops'].get(n) or {}).get(x['n']))) for n, v in pr['shops'].items() if any(x['n'] in (v.get(k) or {}) for k in ('in', 'out', 'sp'))}
        out[x['n']] = {'kept': R[x['n']]['keep'], 'row': x, 'details': det, 'publish_line': line[x['n']], 'picture': M[0].get(x['n']), 'shops': shops,
                       'kept_picture_before': M[0].get(R[x['n']]['keep']), 'old_numbers_leading_here': [k for k, v in tb['CAT_ALIAS'].items() if v == x['n']], 'barcodes': [k for k, v in tb['BARCODES'].items() if v == x['n']]}
    json.dump(out, open(sys.argv[sys.argv.index('--keep') + 1], 'w', encoding='utf-8'), ensure_ascii=False, indent=0); print('kept a copy of', len(out), 'rows,', sum(bool(v['shops']) for v in out.values()), 'with shop prices')

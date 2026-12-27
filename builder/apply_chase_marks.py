#!/usr/bin/env python3
"""Mark chase cars on existing catalogue rows in the builder source.

Reads a csv with code, mark. mark is one of:
  is      this row is the chase car itself (adds "chase" to the hwa column)
  exists  a chase of this car was made (sets the chase column to 1 when it is empty)
Only those two columns are touched and nothing already there is removed. Undo: revert the commit.

Usage: python3 builder/apply_chase_marks.py marks.csv [--dry-run]
"""
import csv
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib


def main():
    args = [a for a in sys.argv[1:] if a != '--dry-run']
    dry = '--dry-run' in sys.argv
    if len(args) != 1:
        lib.die('usage: apply_chase_marks.py marks.csv [--dry-run]')
    path = os.path.join(lib.SRC, 'shelf.json')
    shelf, _ = lib.load_shelf(path)
    index = {code: i for i, code in enumerate(shelf['c']['n']['v'])}
    cols = {}
    for k in ('hwa', 'chase'):
        col = shelf['c'][k]
        if set(col) != {'x', 'v'} or len(col['x']) != len(col['v']):
            lib.die('the %s column is not a plain sparse column; not touching it' % k)
        cols[k] = dict(zip(col['x'], col['v']))
    done = {'is': 0, 'exists': 0, 'already': 0}
    for r in csv.DictReader(open(args[0], encoding='utf-8')):
        if r['code'] not in index:
            lib.die('%s is not in the shelf' % r['code'])
        i, mark = index[r['code']], r['mark']
        if mark == 'is':
            have = list(cols['hwa'].get(i) or [])
            if 'chase' in have:
                done['already'] += 1
                continue
            cols['hwa'][i] = ['chase'] + have
        elif mark == 'exists':
            if cols['chase'].get(i):
                done['already'] += 1
                continue
            cols['chase'][i] = 1
        else:
            lib.die('%s: unknown mark %r' % (r['code'], mark))
        done[mark] += 1
    print(done, '(dry run, nothing written)' if dry else '')
    if dry:
        return
    for k, d in cols.items():
        xs = sorted(d)
        shelf['c'][k]['x'] = xs
        shelf['c'][k]['v'] = [d[i] for i in xs]
    open(path, 'w', encoding='utf-8', newline='').write(
        json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))


if __name__ == '__main__':
    main()

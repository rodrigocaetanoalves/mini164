#!/usr/bin/env python3
"""Give existing catalogue rows a series (family) where they have none.

Reads a csv with code, old, new. `old` must be empty and the row must have no series, in the
shelf (column fam) and in builder/src/catalogue/catalogue_publish.txt (field 6); `new` must be a
series another row already has. Anything else stops the run and nothing is written. Nothing else
in a row is touched. Undo: revert the commit.

Usage: python3 builder/apply_family_fixes.py fixes.csv [--dry-run]
"""
import bisect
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
        lib.die('usage: apply_family_fixes.py fixes.csv [--dry-run]')
    fixes = list(csv.DictReader(open(args[0], encoding='utf-8')))
    shelf_path = os.path.join(lib.SRC, 'shelf.json')
    shelf, _ = lib.load_shelf(shelf_path)
    index = {code: i for i, code in enumerate(shelf['c']['n']['v'])}
    col = shelf['c']['fam']
    if set(col) != {'x', 'v', 'd'} or len(col['x']) != len(col['v']):
        lib.die('the series column is not a plain sparse column; not touching it')
    pub_path = os.path.join(lib.SRC, 'catalogue', 'catalogue_publish.txt')
    lines = open(pub_path, encoding='utf-8', newline='').read().split('\n')
    line_of = {ln.split('|', 1)[0]: i for i, ln in enumerate(lines) if ln}
    for f in fixes:
        code, old, new = f['code'], f['old'], f['new']
        if code not in index or code not in line_of:
            lib.die('%s is not in the shelf and the publish file' % code)
        if new not in col['d']:
            lib.die('%s: %r is not a series the catalogue uses' % (code, new))
        i = index[code]
        at = bisect.bisect_left(col['x'], i)
        parts = lines[line_of[code]].split('|')
        if old or (at < len(col['x']) and col['x'][at] == i) or len(parts) != 13 or parts[5]:
            lib.die('%s: the series is not empty' % code)
        col['x'].insert(at, i)
        col['v'].insert(at, col['d'].index(new))
        parts[5] = new
        lines[line_of[code]] = '|'.join(parts)
    print('%d series filled%s' % (len(fixes), ' (dry run, nothing written)' if dry else ''))
    if dry:
        return
    open(shelf_path, 'w', encoding='utf-8', newline='').write(
        json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))
    open(pub_path, 'w', encoding='utf-8', newline='').write('\n'.join(lines))


if __name__ == '__main__':
    main()

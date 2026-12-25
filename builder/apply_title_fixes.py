#!/usr/bin/env python3
"""Correct the title of existing catalogue rows in the builder source.

Reads a csv with code, old_title, new_title. A row is changed only when its current shelf
title (column t) equals old_title; anything else stops the run and nothing is written.
Nothing else in a row is touched. Undo: revert the commit.

Usage: python3 builder/apply_title_fixes.py fixes.csv [--dry-run]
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
        lib.die('usage: apply_title_fixes.py fixes.csv [--dry-run]')
    fixes = list(csv.DictReader(open(args[0], encoding='utf-8')))
    shelf_path = os.path.join(lib.SRC, 'shelf.json')
    shelf, _ = lib.load_shelf(shelf_path)
    names = shelf['c']['n']['v']
    col = shelf['c']['t']
    vals = col['v']
    if len(vals) != len(names) or 'x' in col or 'd' in col:
        lib.die('the title column is not a plain full column; not touching it')
    index = {code: i for i, code in enumerate(names)}
    for f in fixes:
        code, old, new = f['code'], f['old_title'], f['new_title'].strip()
        if code not in index:
            lib.die('%s is not in the shelf' % code)
        if vals[index[code]] != old:
            lib.die('%s: shelf title is %r, expected %r' % (code, vals[index[code]], old))
        if len(new) < 6:
            lib.die('%s: the new title is too short' % code)
    for f in fixes:
        vals[index[f['code']]] = f['new_title'].strip()
    print('%d titles corrected%s' % (len(fixes), ' (dry run, nothing written)' if dry else ''))
    if dry:
        return
    open(shelf_path, 'w', encoding='utf-8', newline='').write(
        json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))


if __name__ == '__main__':
    main()

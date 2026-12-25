#!/usr/bin/env python3
"""Correct the make (marque) of existing catalogue rows in the builder source.

Reads a csv with code, old, new. A row is changed only when its current make equals `old`
and `new` is a make the catalogue already uses; anything else stops the run and nothing is
written. The shelf (column m) and builder/src/catalogue/catalogue_publish.txt (field 4) are
updated together. Nothing else in a row is touched. Undo: revert the commit.

Usage: python3 builder/apply_marque_fixes.py fixes.csv [--dry-run]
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
        lib.die('usage: apply_marque_fixes.py fixes.csv [--dry-run]')
    fixes = list(csv.DictReader(open(args[0], encoding='utf-8')))
    shelf_path = os.path.join(lib.SRC, 'shelf.json')
    shelf, _ = lib.load_shelf(shelf_path)
    names = shelf['c']['n']['v']
    col = shelf['c']['m']
    dic, vals = col['d'], col['v']
    if len(vals) != len(names) or 'x' in col or 'm' in col:
        lib.die('the make column is not a plain full column; not touching it')
    index = {code: i for i, code in enumerate(names)}
    pub_path = os.path.join(lib.SRC, 'catalogue', 'catalogue_publish.txt')
    text = open(pub_path, encoding='utf-8', newline='').read()
    lines = text.split('\n')
    line_of = {ln.split('|', 1)[0]: i for i, ln in enumerate(lines) if ln}
    for f in fixes:
        code, old, new = f['code'], f['old'], f['new']
        if code not in index or code not in line_of:
            lib.die('%s is not in the shelf and the publish file' % code)
        if new not in dic:
            lib.die('%s: %s is not a make the catalogue uses' % (code, new))
        i = index[code]
        if dic[vals[i]] != old:
            lib.die('%s: shelf make is %s, expected %s' % (code, dic[vals[i]], old))
        parts = lines[line_of[code]].split('|')
        if len(parts) != 13 or parts[3] != old:
            lib.die('%s: publish line make is %s, expected %s' % (code, parts[3] if len(parts) > 3 else '?', old))
    for f in fixes:
        i = index[f['code']]
        vals[i] = dic.index(f['new'])
        parts = lines[line_of[f['code']]].split('|')
        parts[3] = f['new']
        lines[line_of[f['code']]] = '|'.join(parts)
    print('%d makes corrected%s' % (len(fixes), ' (dry run, nothing written)' if dry else ''))
    if dry:
        return
    open(shelf_path, 'w', encoding='utf-8', newline='').write(
        json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))
    open(pub_path, 'w', encoding='utf-8', newline='').write('\n'.join(lines))


if __name__ == '__main__':
    main()

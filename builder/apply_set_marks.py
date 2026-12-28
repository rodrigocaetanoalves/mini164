#!/usr/bin/env python3
"""Mark existing catalogue rows as sets (k 1), so they do not count as a car.

codes.txt has one code per line. A row is taken only when it is k 0 in both the shelf and
builder/src/catalogue/catalogue_publish.txt (field 8); anything else stops the run and
nothing is written. Nothing else in a row is touched. Undo: revert the commit.
Check first that no member owns the row: a set does not count in garage totals.

Usage: python3 builder/apply_set_marks.py codes.txt [--dry-run]
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib


def main():
    args = [a for a in sys.argv[1:] if a != '--dry-run']
    if len(args) != 1:
        lib.die('usage: apply_set_marks.py codes.txt [--dry-run]')
    codes = [c.strip() for c in open(args[0], encoding='utf-8') if c.strip()]
    shelf_path = os.path.join(lib.SRC, 'shelf.json')
    shelf, _ = lib.load_shelf(shelf_path)
    names = shelf['c']['n']['v']
    col = shelf['c']['k']
    if len(col['v']) != len(names) or col.get('d') != [0, 1] or 'x' in col or 'm' in col:
        lib.die('the set column is not in the expected form; not touching it')
    index = {code: i for i, code in enumerate(names)}
    pub_path = os.path.join(lib.SRC, 'catalogue', 'catalogue_publish.txt')
    lines = open(pub_path, encoding='utf-8', newline='').read().split('\n')
    line_of = {ln.split('|', 1)[0]: i for i, ln in enumerate(lines) if ln}
    for code in codes:
        if code not in index or code not in line_of:
            lib.die('%s is not in the shelf and the publish file' % code)
        parts = lines[line_of[code]].split('|')
        if col['v'][index[code]] != 0 or len(parts) != 13 or parts[7] != '0':
            lib.die('%s is not a plain k 0 row' % code)
    for code in codes:
        col['v'][index[code]] = 1
        parts = lines[line_of[code]].split('|')
        parts[7] = '1'
        lines[line_of[code]] = '|'.join(parts)
    print('%d rows marked as sets%s' % (len(codes), ' (dry run, nothing written)' if '--dry-run' in sys.argv else ''))
    if '--dry-run' in sys.argv:
        return
    open(shelf_path, 'w', encoding='utf-8', newline='').write(
        json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))
    open(pub_path, 'w', encoding='utf-8', newline='').write('\n'.join(lines))


if __name__ == '__main__':
    main()

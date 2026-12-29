#!/usr/bin/env python3
"""Correct, move or remove barcodes that are live on the wrong car.

Usage: python3 builder/fix_barcodes.py fixes.csv [--dry-run]

The csv has code, old_barcode, new_barcode, move_old_to. The old barcode is taken off code. When
new_barcode is filled in, code gets it. When move_old_to is filled in, that row gets the old barcode.
With both empty the old barcode is only removed. Column jan of the shelf and BARCODES in
app_prefix.js are changed, nothing else. A row with a second barcode keeps it.

The run stops, and nothing is written, when the old barcode is not on that car now, when a new
barcode is not valid or already in use, or when a code is not in the shelf. Undo: revert the commit.
"""
import csv
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib
from add_barcodes import good, table


def change(names, jan, codes, alias, rows):
    """-> (jan, codes) with the fixes made. jan is {row number: barcode}, codes is {barcode: code}."""
    index = {code: i for i, code in enumerate(names)}
    jan, codes = dict(jan), dict(codes)
    key = lambda b: b.zfill(14)
    taken = {key(a) for a in alias if a.isdigit()}
    seen = set()
    for r in rows:
        code, old = r['code'], r['old_barcode']
        if key(old) in seen:
            lib.die('%s is listed twice' % old)
        seen.add(key(old))
        for c in (code, r['move_old_to']):
            if c and c not in index:
                lib.die('%s is not in the shelf' % c)
        if r['move_old_to'] == code:
            lib.die('%s: the barcode cannot move to the car it is on' % code)
        i = index[code]
        mine = [b for b, c in codes.items() if key(b) == key(old)]
        in_jan = key(jan.get(i, '')) == key(old) if i in jan else False
        if any(codes[b] != code for b in mine) or not (mine or in_jan):
            lib.die('%s does not have barcode %s now' % (code, old))
        for b in mine:
            del codes[b]
        if in_jan:
            del jan[i]
    for r in rows:
        for code, bar in ((r['code'], r['new_barcode']), (r['move_old_to'], r['old_barcode'])):
            if not code or not bar:
                continue
            if not good(bar):
                lib.die('%s: %s is not a valid barcode' % (code, bar))
            used = {key(b) for b in jan.values()} | {key(b) for b in codes} | taken
            if key(bar) in used:
                lib.die('%s: %s is already in use' % (code, bar))
            codes[bar] = code
            jan.setdefault(index[code], bar)
    for r in rows:                                   # a second barcode takes the empty place
        i = index[r['code']]
        if i not in jan:
            left = [b for b, c in codes.items() if c == r['code']]
            if left:
                jan[i] = left[0]
    return jan, codes


def main():
    args = [a for a in sys.argv[1:] if a != '--dry-run']
    if len(args) != 1:
        lib.die('usage: fix_barcodes.py fixes.csv [--dry-run]')
    rows = list(csv.DictReader(open(args[0], encoding='utf-8')))
    shelf_path = os.path.join(lib.SRC, 'shelf.json')
    shelf, _ = lib.load_shelf(shelf_path)
    jan = shelf['c']['jan']
    if sorted(jan) != ['v', 'x']:
        lib.die('the barcode column is not in the expected form; not touching it')
    prefix_path = os.path.join(lib.SRC, 'app_prefix.js')
    text = open(prefix_path, encoding='utf-8', newline='').read()
    start, end, codes = table(text, 'BARCODES')
    if json.dumps(codes, separators=(',', ':'), ensure_ascii=False) != text[start:end]:
        lib.die('BARCODES is not in the expected form; not touching it')
    new_jan, new_codes = change(shelf['c']['n']['v'], zip(jan['x'], jan['v']), codes, table(text, 'CAT_ALIAS')[2], rows)
    print('%d barcodes corrected, moved or removed' % len(rows))
    if '--dry-run' in sys.argv:
        return
    pairs = sorted(new_jan.items())
    jan['x'], jan['v'] = [p[0] for p in pairs], [p[1] for p in pairs]
    open(shelf_path, 'w', encoding='utf-8', newline='').write(json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))
    text = text[:start] + json.dumps(new_codes, separators=(',', ':'), ensure_ascii=False) + text[end:]
    open(prefix_path, 'w', encoding='utf-8', newline='').write(text)


if __name__ == '__main__':
    main()

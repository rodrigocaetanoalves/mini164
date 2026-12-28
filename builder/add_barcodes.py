#!/usr/bin/env python3
"""Add barcodes to catalogue rows that have none.

Usage: python3 builder/add_barcodes.py barcodes.csv [--dry-run]

The csv has code, barcode. A barcode is written to column jan of the shelf and to BARCODES in
app_prefix.js. The run stops, and nothing is written, when a code is not in the shelf or already
has a barcode, when the check digit is wrong, or when a barcode is already used by any row, is a
key of BARCODES or CAT_ALIAS, or is listed twice. Nothing else is touched. Undo: revert the commit.
"""
import csv
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib


def good(code):
    if not code.isdigit() or len(code) not in (8, 12, 13, 14):
        return False
    return sum(int(d) * (3 if i % 2 == 0 else 1) for i, d in enumerate(code.zfill(14))) % 10 == 0


def table(text, name):
    m = re.search(r'\b%s\s*=\s*' % name, text)
    value, end = json.JSONDecoder().raw_decode(text[m.end():])
    return m.end(), m.end() + end, value


def main():
    args = [a for a in sys.argv[1:] if a != '--dry-run']
    if len(args) != 1:
        lib.die('usage: add_barcodes.py barcodes.csv [--dry-run]')
    rows = [(r['code'], r['barcode']) for r in csv.DictReader(open(args[0], encoding='utf-8'))]
    shelf_path = os.path.join(lib.SRC, 'shelf.json')
    shelf, _ = lib.load_shelf(shelf_path)
    names = shelf['c']['n']['v']
    index = {code: i for i, code in enumerate(names)}
    jan = shelf['c']['jan']
    if sorted(jan) != ['v', 'x']:
        lib.die('the barcode column is not in the expected form; not touching it')
    prefix_path = os.path.join(lib.SRC, 'app_prefix.js')
    text = open(prefix_path, encoding='utf-8', newline='').read()
    start, end, codes = table(text, 'BARCODES')
    if json.dumps(codes, separators=(',', ':'), ensure_ascii=False) != text[start:end]:
        lib.die('BARCODES is not in the expected form; not touching it')
    alias = table(text, 'CAT_ALIAS')[2]
    used = {b.zfill(14) for b in jan['v']} | {b.zfill(14) for b in codes} | {a.zfill(14) for a in alias if a.isdigit()}
    has = set(jan['x'])
    for code, bar in rows:
        if code not in index:
            lib.die('%s is not in the shelf' % code)
        if index[code] in has:
            lib.die('%s already has a barcode' % code)
        if not good(bar):
            lib.die('%s: %s is not a valid barcode' % (code, bar))
        if bar.zfill(14) in used:
            lib.die('%s: %s is already in use' % (code, bar))
        used.add(bar.zfill(14))
        has.add(index[code])
        codes[bar] = code
    print('%d barcodes to add' % len(rows))
    if '--dry-run' in sys.argv:
        return
    pairs = sorted(list(zip(jan['x'], jan['v'])) + [(index[c], b) for c, b in rows])
    jan['x'], jan['v'] = [p[0] for p in pairs], [p[1] for p in pairs]
    open(shelf_path, 'w', encoding='utf-8', newline='').write(json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))
    text = text[:start] + json.dumps(codes, separators=(',', ':'), ensure_ascii=False) + text[end:]
    open(prefix_path, 'w', encoding='utf-8', newline='').write(text)


if __name__ == '__main__':
    main()

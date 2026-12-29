#!/usr/bin/env python3
"""Retire catalogue rows that are a second row for the same car.

Usage: python3 builder/retire_rows.py retire.csv [--pictures p/i] [--dry-run]

retire.csv has retire, keep, old_number, picture, barcode, colour. For each row:
  hides the retired row (column hid, publish field 13). It is not deleted;
  old_number yes: adds retired -> kept to CAT_ALIAS, and any older number that led to the
      retired row now leads to the kept one. A bare year (1969) is refused: a search for that
      year would open one certain car;
  picture yes: the kept row takes the retired row's picture (read from the --pictures folder);
  barcode: moves from the retired row to the kept one, which must have none in column jan. Any
      other barcode that found the retired row now finds the kept one;
  colour: is written to column col of the kept row, which must have none.
No row, price, history or picture is deleted. A row that is not as expected stops the run and
nothing is written. Undo: revert the commit.
"""
import csv
import json
import os
import re
import shutil
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib
from add_barcodes import table


def main():
    args = sys.argv[1:]
    dry = '--dry-run' in args
    args = [a for a in args if a != '--dry-run']
    folder = os.path.join(lib.REPO, 'p', 'i')
    if '--pictures' in args:
        at = args.index('--pictures')
        folder = args[at + 1]
        del args[at:at + 2]
    if len(args) != 1:
        lib.die('usage: retire_rows.py retire.csv [--pictures p/i] [--dry-run]')
    rows = list(csv.DictReader(open(args[0], encoding='utf-8')))
    shelf_path = os.path.join(lib.SRC, 'shelf.json')
    shelf, _ = lib.load_shelf(shelf_path)
    c = shelf['c']
    names = c['n']['v']
    index = {code: i for i, code in enumerate(names)}
    cat = os.path.join(lib.SRC, 'catalogue')
    pub_path = os.path.join(cat, 'catalogue_publish.txt')
    lines = open(pub_path, encoding='utf-8', newline='').read().split('\n')
    line_of = {ln.split('|', 1)[0]: i for i, ln in enumerate(lines) if ln}
    prefix_path = os.path.join(lib.SRC, 'app_prefix.js')
    text = open(prefix_path, encoding='utf-8', newline='').read()
    tables = {}
    for name in ('CAT_ALIAS', 'BARCODES'):
        a, b, value = table(text, name)
        if json.dumps(value, separators=(',', ':'), ensure_ascii=False) != text[a:b]:
            lib.die(name + ' is not in the expected form; not touching it')
        tables[name] = value
    alias, codes = tables['CAT_ALIAS'], tables['BARCODES']
    manifest = os.path.join(cat, 'i.manifest.json')
    raw = open(manifest, 'rb').read()
    held = json.loads(raw.decode('utf-8'))
    if c['hid']['d'] != [1] or c['ph']['d'] != [1] or 'x' in c['ph'] or 'x' in c['hid']:
        lib.die('the hidden or photo column is not in the expected form')
    shown, no_photo = set(c['hid']['m']), set(c['ph'].get('m', []))
    jan = dict(zip(c['jan']['x'], c['jan']['v']))
    colour = dict(zip(c['col']['x'], c['col']['v']))
    out = [r['retire'] for r in rows]
    if len(set(out)) != len(out) or set(out) & {r['keep'] for r in rows}:
        lib.die('a number is listed twice, or is both kept and retired')
    pictures, moved = {}, 0
    for r in rows:
        old, new = r['retire'], r['keep']
        for code in (old, new):
            if code not in index or code not in line_of:
                lib.die('%s is not in the shelf and the publish file' % code)
            if index[code] not in shown:
                lib.die('%s is already hidden' % code)
        parts = lines[line_of[old]].split('|')
        if len(parts) != 13 or parts[12] != '0':
            lib.die('%s: its publish line is not as expected' % old)
        parts[12] = '1'
        lines[line_of[old]] = '|'.join(parts)
        if r['old_number'] == 'yes':
            if re.fullmatch(r'(19|20)\d\d', old):
                lib.die('%s is a bare year and may not be an old number' % old)
            if old in alias or new in alias:
                lib.die('%s or %s is already an old number' % (old, new))
            for k in [k for k, v in alias.items() if v == old]:
                alias[k] = new
                moved += 1
            alias[old] = new
        elif r['old_number'] != 'no':
            lib.die('%s: old_number is yes or no' % old)
        elif old in alias.values():
            lib.die('%s has older numbers leading to it' % old)
        if r['barcode']:
            i, j, bar = index[old], index[new], r['barcode']
            if j in jan or codes.get(bar) != old or jan.get(i, bar) != bar:
                lib.die('%s: barcode %s is not as expected' % (old, bar))
            jan.pop(i, None)
            jan[j] = bar
            codes[bar] = new
        if r['colour']:
            if index[new] in colour or r['colour'] not in c['col']['d']:
                lib.die('%s has a colour, or %s is not a known colour' % (new, r['colour']))
            colour[index[new]] = c['col']['d'].index(r['colour'])
        if r['picture'] == 'yes':
            src = os.path.join(folder, old + '.webp')
            if new in pictures or old not in held or not os.path.isfile(src):
                lib.die('%s: no picture to give, or given twice' % old)
            if (new in held) == (index[new] in no_photo):
                lib.die('%s: photo mark and images index do not agree' % new)
            if [lib.sha256_file(src), os.path.getsize(src)] != held[old]:
                lib.die('%s: the picture is not the one in the images index' % old)
            pictures[new] = src
            if new in held:
                piece = ('"%s": ["%s", %d]' % (new, *held[new])).encode('ascii')
                if raw.count(piece) != 1:
                    lib.die('%s: its images entry is not in the expected form' % new)
                raw = raw.replace(piece, ('"%s": ["%s", %d]' % (new, *held[old])).encode('ascii'))
            else:
                raw = raw[:-1] + (', "%s": ["%s", %d]' % (new, *held[old])).encode('ascii') + b'}'
    keep_of = {r['retire']: r['keep'] for r in rows}
    scans = 0
    for bar, code in codes.items():
        if code in keep_of:   # the kept row has a barcode of its own: this one finds it as well
            codes[bar] = keep_of[code]
            scans += 1
    after = json.loads(raw.decode('utf-8'))
    if len(after) != len(held) + sum(n not in held for n in pictures):
        lib.die('the images index did not come out as expected')
    print('%d rows hidden, %d old numbers added, %d older numbers moved, %d pictures, %d barcodes, %d more barcodes that now find the kept row, %d colours%s' % (
        len(rows), sum(r['old_number'] == 'yes' for r in rows), moved, len(pictures),
        sum(bool(r['barcode']) for r in rows), scans, sum(bool(r['colour']) for r in rows),
        ' (dry run, nothing written)' if dry else ''))
    if dry:
        return
    gone = {index[r['retire']] for r in rows}
    c['hid']['m'] = [i for i in c['hid']['m'] if i not in gone]
    given = {index[n] for n in pictures}
    c['ph']['m'] = [i for i in c['ph']['m'] if i not in given]
    c['jan']['x'], c['jan']['v'] = sorted(jan), [jan[i] for i in sorted(jan)]
    c['col']['x'], c['col']['v'] = sorted(colour), [colour[i] for i in sorted(colour)]
    images = os.path.join(cat, 'new_images')
    os.makedirs(images, exist_ok=True)
    for new, src in pictures.items():
        shutil.copyfile(src, os.path.join(images, new + '.webp'))
    open(manifest, 'wb').write(raw)
    for name in ('CAT_ALIAS', 'BARCODES'):
        a, b, _v = table(text, name)
        text = text[:a] + json.dumps(tables[name], separators=(',', ':'), ensure_ascii=False) + text[b:]
    open(prefix_path, 'w', encoding='utf-8', newline='').write(text)
    open(pub_path, 'w', encoding='utf-8', newline='').write('\n'.join(lines))
    open(shelf_path, 'w', encoding='utf-8', newline='').write(
        json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))


if __name__ == '__main__':
    main()

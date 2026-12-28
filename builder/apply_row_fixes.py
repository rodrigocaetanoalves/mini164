#!/usr/bin/env python3
"""Correct single fields of existing catalogue rows that have no tool of their own.

Reads a csv with code, field, old, new. Fields:
  maker  the one-name maker list (column bs, publish field 3)
  scale  column sc and publish field 5
  released  1 or 0: column s and publish field 7
  photo  old 1, new empty: takes the picture off a row whose picture is not in the images index
         (put there before the index was kept; for all others use remove_photos.py)
  note   new empty: takes the row out of the detail note (snote); old is a phrase the note must hold
         new given: replaces the note; old must be the whole note
  jan    new empty: takes a false barcode out of column jan; old is the barcode
Every row must hold the old value; anything else stops the run and nothing is written.
Code, title, make and set mark are never touched. Undo: revert the commit.

Usage: python3 builder/apply_row_fixes.py fixes.csv [--dry-run]
"""
import csv
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib

PUB = {'maker': 2, 'scale': 4, 'released': 6}


def main():
    args = [a for a in sys.argv[1:] if a != '--dry-run']
    dry = '--dry-run' in sys.argv
    if len(args) != 1:
        lib.die('usage: apply_row_fixes.py fixes.csv [--dry-run]')
    fixes = list(csv.DictReader(open(args[0], encoding='utf-8')))
    shelf_path = os.path.join(lib.SRC, 'shelf.json')
    shelf, _ = lib.load_shelf(shelf_path)
    cols = shelf['c']
    names = cols['n']['v']
    index = {code: i for i, code in enumerate(names)}
    cat = os.path.join(lib.SRC, 'catalogue')
    pub_path = os.path.join(cat, 'catalogue_publish.txt')
    lines = open(pub_path, encoding='utf-8', newline='').read().split('\n')
    line_of = {ln.split('|', 1)[0]: i for i, ln in enumerate(lines) if ln}
    held = json.load(open(os.path.join(cat, 'i.manifest.json'), encoding='utf-8'))
    makers = set(b for v in cols['bs']['v'] for b in v)
    gaps = set(cols['ph']['m'])
    scale_gaps = set(cols['sc'].get('m', []))
    shards = {}
    count = {}
    for f in fixes:
        code, field, old, new = f['code'], f['field'], f['old'], f['new']
        if code not in index or code not in line_of:
            lib.die('%s is not in the shelf and the publish file' % code)
        i = index[code]
        if field in PUB:
            parts = lines[line_of[code]].split('|')
            # the publish file may already hold the right released value: the shelf is then brought in line
            fine = (old, new) if field == 'released' else (old,)
            if len(parts) != 13 or parts[PUB[field]] not in fine:
                lib.die('%s: publish line %s is not %r' % (code, field, old))
            if field == 'maker':
                if cols['bs']['v'][i] != [old] or new not in makers:
                    lib.die('%s: maker is %r, or %r is not a known maker' % (code, cols['bs']['v'][i], new))
                cols['bs']['v'][i] = [new]
            elif field == 'released':
                dic, vals = cols['s']['d'], cols['s']['v']
                if sorted([old, new]) != ['0', '1'] or dic[vals[i]] != int(old):
                    lib.die('%s: released is not %r' % (code, old))
                vals[i] = dic.index(int(new))
            else:
                dic, vals = cols['sc']['d'], cols['sc']['v']
                if i in scale_gaps or dic[vals[i]] != old or new not in dic:
                    lib.die('%s: scale is not %r, or %r is not a known scale' % (code, old, new))
                vals[i] = dic.index(new)
            parts[PUB[field]] = new
            lines[line_of[code]] = '|'.join(parts)
        elif field == 'photo':
            if i in gaps or code in held or old != '1' or new:
                lib.die('%s: not a row with a picture outside the images index' % code)
            gaps.add(i)
        elif field == 'note':
            shard = i // 250
            if shard not in shards:
                path = os.path.join(cat, 'd', '%d.json' % shard)
                shards[shard] = json.load(open(path, encoding='utf-8'))
                if shards[shard]['n0'] != names[shard * 250]:
                    lib.die('detail block %d does not line up' % shard)
            col = shards[shard]['c'].get('snote', {})
            if set(col) != {'x', 'v'} or i % 250 not in col['x']:
                lib.die('%s has no note in the expected form' % code)
            at = col['x'].index(i % 250)
            if not old or old not in col['v'][at]:
                lib.die('%s: the note does not hold %r' % (code, old))
            if new:
                if old != col['v'][at]:
                    lib.die('%s: the whole old note is needed to replace it' % code)
                col['v'][at] = new
            else:
                del col['x'][at], col['v'][at]
        elif field == 'jan':
            col = cols['jan']
            if new or i not in col['x'] or col['v'][col['x'].index(i)] != old:
                lib.die('%s: barcode is not %r' % (code, old))
            at = col['x'].index(i)
            del col['x'][at], col['v'][at]
        else:
            lib.die('%s: field %r is not handled' % (code, field))
        count[field] = count.get(field, 0) + 1
    print('%s%s' % (count, ' (dry run, nothing written)' if dry else ''))
    if dry:
        return
    cols['ph']['m'] = sorted(gaps)
    for shard, data in shards.items():
        open(os.path.join(cat, 'd', '%d.json' % shard), 'w', encoding='utf-8', newline='').write(
            json.dumps(data, separators=(',', ':'), ensure_ascii=False))
    open(shelf_path, 'w', encoding='utf-8', newline='').write(
        json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))
    open(pub_path, 'w', encoding='utf-8', newline='').write('\n'.join(lines))


if __name__ == '__main__':
    main()

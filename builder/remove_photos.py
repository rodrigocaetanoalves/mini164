#!/usr/bin/env python3
"""Take the photograph off catalogue rows (the opposite of add_photos.py).

Usage: python3 builder/remove_photos.py codes.txt [--dry-run]

codes.txt has one code per line. A row is taken only when it is in the shelf, is marked as
having a photograph (its index is not in the gap list of column ph) and is in the images
index. Anything else stops the run and nothing is written. For each row: its index goes
back into the gap list of column ph, its entry is cut from the images index and its file is
removed from builder/src/catalogue/new_images if it is there. Nothing else in a row is
touched. The served copy p/i/CODE.webp is removed by hand in the same commit.
Undo: revert the commit.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib


def main():
    args = [a for a in sys.argv[1:] if a != '--dry-run']
    dry = '--dry-run' in sys.argv
    if len(args) != 1:
        lib.die('usage: remove_photos.py codes.txt [--dry-run]')
    codes = [c.strip() for c in open(args[0], encoding='utf-8') if c.strip()]
    if len(set(codes)) != len(codes):
        lib.die('a code is listed twice')
    shelf_path = os.path.join(lib.SRC, 'shelf.json')
    shelf, _ = lib.load_shelf(shelf_path)
    names = shelf['c']['n']['v']
    col = shelf['c']['ph']
    if 'x' in col or len(col['v']) != len(names) or col.get('d') != [1]:
        lib.die('the photo column is not in the expected form; not touching it')
    gap_list = col.get('m', [])
    if gap_list != sorted(gap_list):
        lib.die('the gap list is not in order; not touching it')
    gaps = set(gap_list)
    index = {code: i for i, code in enumerate(names)}
    manifest = os.path.join(lib.SRC, 'catalogue', 'i.manifest.json')
    raw = open(manifest, 'rb').read()
    held = json.loads(raw.decode('utf-8'))
    pieces = {}
    for code in codes:
        if code not in index:
            lib.die('%s is not in the shelf' % code)
        if index[code] in gaps:
            lib.die('%s is already marked as having no photograph' % code)
        if code not in held:
            lib.die('%s is not in the images index' % code)
        digest, size = held[code]
        piece = (', "%s": ["%s", %d]' % (code, digest, size)).encode('ascii')
        if raw.count(piece) != 1:
            lib.die('%s: its entry is not in the index exactly once in the expected form' % code)
        pieces[code] = piece
    print('%d photographs to remove%s' % (len(codes), ' (dry run, nothing written)' if dry else ''))
    if dry:
        return
    for code in codes:
        raw = raw.replace(pieces[code], b'')
    after = json.loads(raw.decode('utf-8'))
    if len(after) != len(held) - len(codes) or any(c in after for c in codes):
        lib.die('the images index did not come out as expected; nothing written')
    col['m'] = sorted(gaps | set(index[c] for c in codes))
    with open(manifest, 'wb') as fh:
        fh.write(raw)
    images = os.path.join(lib.SRC, 'catalogue', 'new_images')
    for code in codes:
        path = os.path.join(images, code + '.webp')
        if os.path.isfile(path):
            os.remove(path)
    open(shelf_path, 'w', encoding='utf-8', newline='').write(
        json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))


if __name__ == '__main__':
    main()

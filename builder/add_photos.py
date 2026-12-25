#!/usr/bin/env python3
"""Add a photograph to catalogue rows that were published without one.

Usage: python3 builder/add_photos.py codes.txt folder_of_webps [--dry-run]

codes.txt has one code per line; the folder holds CODE.webp for each. A row is taken only
when it is in the shelf, is marked as having no photograph (its index is in the gap list of
column ph) and is not in the images index. Anything else stops the run and nothing is
written. For each row: the gap is removed from column ph, the picture is copied to
builder/src/catalogue/new_images and its hash and size are added to the images index.
Nothing else in a row is touched. Undo: revert the commit.
"""
import json
import os
import shutil
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib


def main():
    args = [a for a in sys.argv[1:] if a != '--dry-run']
    dry = '--dry-run' in sys.argv
    if len(args) != 2:
        lib.die('usage: add_photos.py codes.txt folder_of_webps [--dry-run]')
    codes = [c.strip() for c in open(args[0], encoding='utf-8') if c.strip()]
    if len(set(codes)) != len(codes):
        lib.die('a code is listed twice')
    folder = args[1]
    shelf_path = os.path.join(lib.SRC, 'shelf.json')
    shelf, _ = lib.load_shelf(shelf_path)
    names = shelf['c']['n']['v']
    col = shelf['c']['ph']
    if 'x' in col or len(col['v']) != len(names) or col.get('d') != [1]:
        lib.die('the photo column is not in the expected form; not touching it')
    gaps = set(col.get('m', []))
    index = {code: i for i, code in enumerate(names)}
    manifest = os.path.join(lib.SRC, 'catalogue', 'i.manifest.json')
    held = json.load(open(manifest, encoding='utf-8'))
    for code in codes:
        if code not in index:
            lib.die('%s is not in the shelf' % code)
        if index[code] not in gaps:
            lib.die('%s is already marked as having a photograph' % code)
        if code in held:
            lib.die('%s is already in the images index' % code)
        photo = os.path.join(folder, code + '.webp')
        if not os.path.isfile(photo) or open(photo, 'rb').read(4) != b'RIFF':
            lib.die('%s: no webp picture in the folder' % code)
    print('%d photographs to add%s' % (len(codes), ' (dry run, nothing written)' if dry else ''))
    if dry:
        return
    images = os.path.join(lib.SRC, 'catalogue', 'new_images')
    os.makedirs(images, exist_ok=True)
    taken = set(index[c] for c in codes)
    col['m'] = [i for i in col['m'] if i not in taken]
    for code in codes:
        dest = os.path.join(images, code + '.webp')
        shutil.copyfile(os.path.join(folder, code + '.webp'), dest)
        lib.append_manifest_entry(manifest, code, dest)
    open(shelf_path, 'w', encoding='utf-8', newline='').write(
        json.dumps(shelf, separators=(',', ':'), ensure_ascii=True))


if __name__ == '__main__':
    main()

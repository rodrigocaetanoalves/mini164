#!/usr/bin/env python3
"""Fold builder/src/incoming/*.json into the builder source.

Each file is one release. After a successful fold the file moves to
builder/src/incoming/applied/ so the next build does not add it twice.
The shelf, the detail shards, catalogue_publish.txt and, when a photo is
supplied, the images index are updated in builder/src. The live checkout
is not touched.

Usage:
  python3 builder/apply_incoming.py
  python3 builder/apply_incoming.py --dry-run
"""
import argparse
import glob
import json
import os
import shutil
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib

REQUIRED = ('code', 'brand', 'marque', 'title')


def main():
    parser = argparse.ArgumentParser(description='Fold incoming releases into builder/src')
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args()
    folder = os.path.join(lib.SRC, 'incoming')
    paths = sorted(glob.glob(os.path.join(folder, '*.json')))
    if not paths:
        print('no incoming JSON files')
        return

    rows = []
    for path in paths:
        row = json.load(open(path, encoding='utf-8'))
        for key in REQUIRED:
            if not str(row.get(key) or '').strip():
                lib.die('%s is missing %s' % (os.path.basename(path), key))
        row['_path'] = path
        rows.append(row)
    codes = [row['code'] for row in rows]
    if len(codes) != len(set(codes)):
        lib.die('two incoming files use the same code')

    shelf, _text = lib.load_shelf(os.path.join(lib.SRC, 'shelf.json'))
    publish_path = os.path.join(lib.SRC, 'catalogue', 'catalogue_publish.txt')
    publish = open(publish_path, encoding='utf-8', newline='').read()
    known = {line.split('|', 1)[0] for line in publish.splitlines() if line}
    names = shelf['c']['n']['v']
    for row in rows:
        if row['code'] in names or row['code'] in known:
            lib.die('%s is already in the catalogue source' % row['code'])

    detail_dir = os.path.join(lib.SRC, 'catalogue', 'd')
    nums = lib.numeric_shards(detail_dir)
    last_num = nums[-1]
    last_path = os.path.join(detail_dir, '%d.json' % last_num)
    shard = json.load(open(last_path, encoding='utf-8'))

    for row in rows:
        lib.append_shelf_row(shelf, row)
    new_shards = place_in_shards(shard, codes, last_num)

    # Resolve photos before any source file is rewritten, so a missing
    # picture stops the fold with the source still as it was.
    photos = {row['code']: photo_path(row) for row in rows}

    print('folding %d releases: %s' % (len(rows), ', '.join(codes)))
    if args.dry_run:
        print('dry run, source not written')
        return

    shelf_json = json.dumps(shelf, separators=(',', ':'), ensure_ascii=True)
    with open(os.path.join(lib.SRC, 'shelf.json'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(shelf_json)
        fh.write('\n')
    lib.write_json(last_path, shard, False)
    for number, fresh in new_shards:
        lib.write_json(os.path.join(detail_dir, '%d.json' % number), fresh, False)

    if publish and not publish.endswith('\n'):
        publish += '\n'
    publish += ''.join(lib.publish_line(row) + '\n' for row in rows)
    with open(publish_path, 'w', encoding='utf-8', newline='') as fh:
        fh.write(publish)

    manifest = os.path.join(lib.SRC, 'catalogue', 'i.manifest.json')
    images = os.path.join(lib.SRC, 'catalogue', 'new_images')
    os.makedirs(images, exist_ok=True)
    for row in rows:
        photo = photos[row['code']]
        if not photo:
            continue
        dest = os.path.join(images, row['code'] + '.webp')
        shutil.copyfile(photo, dest)
        lib.append_manifest_entry(manifest, row['code'], dest)

    applied = os.path.join(folder, 'applied')
    os.makedirs(applied, exist_ok=True)
    for row in rows:
        base = os.path.basename(row['_path'])
        shutil.move(row['_path'], os.path.join(applied, base))
        beside = os.path.splitext(row['_path'])[0] + '.webp'
        # The path was already moved, so the sibling webp still sits beside
        # where the json was. photo_path recorded the original location.
        if os.path.isfile(beside):
            shutil.move(beside, os.path.join(applied, os.path.basename(beside)))

    versions_path = os.path.join(lib.SRC, 'versions.json')
    versions = json.load(open(versions_path, encoding='utf-8'))
    detail_ver, detail_blocks = lib.detail_ver_of(detail_dir)
    versions['detail_ver'] = detail_ver
    versions['detail_blocks'] = detail_blocks
    versions['shelf_rows'] = shelf['n']
    versions['publish_lines'] = sum(1 for line in publish.splitlines() if line)
    with open(versions_path, 'w', encoding='utf-8', newline='') as fh:
        json.dump(versions, fh, indent=2)
        fh.write('\n')
    print('folded into builder/src. Shelf rows %d. Detail blocks %d. Detail ver %s.'
          % (shelf['n'], detail_blocks, detail_ver))
    print('Build with: python3 builder/hosted.py --out /tmp/m164-rebuild')


def place_in_shards(shard, codes, last_num):
    """Extend the last shard, then open new ones while more than 250 would land in it."""
    if shard['n'] > lib.DETAIL_BLOCK:
        lib.die('detail shard already holds more than %d rows' % lib.DETAIL_BLOCK)
    queue = list(codes)
    room = lib.DETAIL_BLOCK - shard['n']
    take, queue = queue[:room], queue[room:]
    if take and not lib.extend_detail_shard(shard, len(take)):
        lib.die('the last detail shard could not take %d rows' % len(take))
    made = []
    number = last_num + 1
    while queue:
        chunk, queue = queue[:lib.DETAIL_BLOCK], queue[lib.DETAIL_BLOCK:]
        made.append((number, lib.fresh_detail_shard(shard, chunk)))
        number += 1
    return made


def photo_path(row):
    if not row.get('photo'):
        return None
    named = row.get('photo_file')
    if named:
        path = named if os.path.isabs(named) else os.path.join(os.path.dirname(row['_path']), named)
        if not os.path.isfile(path):
            lib.die('photo file for %s was not found' % row['code'])
        return path
    beside = os.path.splitext(row['_path'])[0] + '.webp'
    if os.path.isfile(beside):
        return beside
    lib.die('%s says photo is true but there is no webp next to the JSON' % row['code'])


if __name__ == '__main__':
    main()

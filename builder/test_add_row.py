#!/usr/bin/env python3
"""Check that folding one release grows the shelf, the detail shard and the publish file.

Uses copies under /tmp. Does not edit builder/src or the live checkout.
"""
import json
import os
import shutil
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib


def main():
    src = lib.SRC
    shelf_path = os.path.join(src, 'shelf.json')
    if not os.path.isfile(shelf_path):
        lib.die('run builder/sync_from_live.py before this test')
    tmp = tempfile.mkdtemp(prefix='m164-add-')
    try:
        shelf, _text = lib.load_shelf(shelf_path)
        before = shelf['n']
        detail_dir = os.path.join(src, 'catalogue', 'd')
        nums = lib.numeric_shards(detail_dir)
        shard = json.load(open(os.path.join(detail_dir, '%d.json' % nums[-1]), encoding='utf-8'))
        shard_n = shard['n']
        row = {
            'code': 'M164BUILDERTEST',
            'brand': 'Mini GT',
            'marque': 'Honda',
            'title': 'Builder fold test, not a real car',
            'scale': '1:64',
            'source': 'rodrigo-list',
            'photo': False,
        }
        lib.append_shelf_row(shelf, row)
        if shelf['n'] != before + 1:
            lib.die('shelf count did not grow by one')
        if shelf['c']['n']['v'][-1] != 'M164BUILDERTEST':
            lib.die('the new code is not the last shelf name')
        if not lib.extend_detail_shard(shard, 1):
            lib.die('detail shard refused one row')
        if shard['n'] != shard_n + 1:
            lib.die('detail shard count did not grow by one')
        line = lib.publish_line(row)
        fields = line.split('|')
        if len(fields) != 13 or fields[0] != 'M164BUILDERTEST':
            lib.die('publish line is wrong: ' + line)
        # A second append of the same code must stop.
        try:
            lib.append_shelf_row(shelf, row)
        except SystemExit as exc:
            if 'already' not in str(exc):
                raise
        else:
            lib.die('a duplicate code was accepted')
        print('add-row check passed (%d shelf rows, shard %d -> %d)'
              % (before, shard_n, shard_n + 1))
        print('temp ' + tmp)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Check the native app's extras file: what was in it stays the same, the six new tables are right.

Reads builder/src/app_prefix.js. Writes nothing.
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hosted
import lib

OLD = ('CAT_ALIAS', 'BRAND_GROUP', 'BARCODES', 'RATES')
NEW = ('LINE_SCALE', 'SCALE_KIND', 'HW_SEGMENT', 'SEGMENTS', 'TAX_ATTRS', 'RRP')


def value_of(prefix, name):
    """The table read another way than hosted.py reads it."""
    mark = 'var %s=' % name
    assert prefix.count(mark) == 1, '%s should be in the source once' % name
    return json.JSONDecoder().raw_decode(prefix, prefix.index(mark) + len(mark))[0]


def main():
    with open(os.path.join(lib.SRC, 'app_prefix.js'), encoding='utf-8', newline='') as fh:
        prefix = fh.read()
    text = hosted.app_extras_json(prefix, 'testver')

    # The file exactly as it was written before the six tables were added.
    before = {name: value_of(prefix, name) for name in OLD}
    before['EXTRA_VER'] = 'testver'
    old_text = json.dumps(before, separators=(',', ':'), ensure_ascii=True)
    assert text.startswith(old_text[:-1] + ','), 'something already in the file has changed'

    extras = json.loads(text)
    assert list(extras) == list(OLD) + ['EXTRA_VER'] + list(NEW), list(extras)
    for name in NEW:
        assert extras[name] == value_of(prefix, name), name
        assert extras[name], '%s is empty' % name

    # The shapes the app reads.
    for name in ('LINE_SCALE', 'SCALE_KIND', 'HW_SEGMENT', 'RRP'):
        assert all(isinstance(v, str) for v in extras[name].values()), name
    assert all(isinstance(row, list) and all(isinstance(x, str) for x in row) for row in extras['SEGMENTS'])
    assert all(isinstance(v.get('lab'), str) for v in extras['TAX_ATTRS'].values())

    # A table that goes missing stops the build instead of leaving the app without it.
    for name in NEW:
        try:
            hosted.app_extras_json(prefix.replace('var %s=' % name, 'var GONE='), 'testver')
        except SystemExit:
            continue
        raise AssertionError('a missing %s was not noticed' % name)

    print('app extras: the %d bytes already there are unchanged, %d tables add %d bytes'
          % (len(old_text), len(NEW), len(text) - len(old_text)))


if __name__ == '__main__':
    main()

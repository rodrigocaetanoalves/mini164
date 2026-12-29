#!/usr/bin/env python3
"""python3 builder/test_printed_numbers.py : the maker letters the app knows are those of tools/printed_numbers.csv,
and every line of that file is a row of the catalogue under that maker. Reads only. """
import csv
import json
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hosted
import lib

ROOT = os.path.dirname(lib.HERE)


def lines():
    with open(os.path.join(ROOT, 'tools', 'printed_numbers.csv'), encoding='utf-8', newline='') as fh:
        return list(csv.DictReader(fh))


def letters():
    prefix = open(os.path.join(lib.SRC, 'app_prefix.js'), encoding='utf-8', newline='').read()
    return json.loads(hosted.js_object_literal(prefix, 'PRINTED_LETTERS'))


class PrintedNumbers(unittest.TestCase):
    def test_the_letters_are_those_of_the_file(self):
        from_file = {}
        for row in lines():
            first, rest = row['our_number'].split('-', 1)
            self.assertEqual(rest, row['printed_number'], row['our_number'])
            self.assertEqual(from_file.setdefault(first, row['maker']), row['maker'], first)
        self.assertEqual(letters(), from_file)

    def test_every_line_is_a_row_of_that_maker(self):
        shelf, _ = lib.load_shelf(os.path.join(lib.SRC, 'shelf.json'))
        cols = shelf['c']
        maker = dict(zip(cols['n']['v'], (cols['br']['d'][i] for i in cols['br']['v'])))
        wrong = [r['our_number'] for r in lines() if not maker.get(r['our_number'], '').startswith(r['maker'])]
        self.assertEqual(wrong[:5], [])


if __name__ == '__main__':
    unittest.main()

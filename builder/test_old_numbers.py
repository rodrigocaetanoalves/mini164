"""An old number may never be the number of another shown car. Run: python3 builder/test_old_numbers.py"""
import json
import os
import re
import unittest

import hosted
import lib


def shelf(*rows):
    """The way shelf.json stores it: every value is a place in the word list, and a row that is
    not hidden has a 0 too but is named in the list of gaps."""
    return {'c': {'n': {'v': [r[0] for r in rows]},
                  'hid': {'v': [0 for r in rows], 'd': [1], 'm': [i for i, r in enumerate(rows) if not r[1]]}}}


class OldNumbers(unittest.TestCase):
    def test_a_shown_row_is_found(self):
        self.assertEqual(hosted.old_numbers_in_use({'57093': 'HW03-57093'}, shelf(('57093', 0), ('A', 0))), ['57093'])

    def test_a_hidden_row_is_allowed(self):
        self.assertEqual(hosted.old_numbers_in_use({'57093': 'HW03-57093'}, shelf(('57093', 1))), [])

    def test_the_hidden_rows_of_the_catalogue_are_seen(self):
        rows, _ = lib.load_shelf(os.path.join(lib.SRC, 'shelf.json'))
        numbers, hid = rows['c']['n']['v'], rows['c']['hid']
        gaps = set(hid['m'])
        one = next(i for i in range(len(numbers)) if i not in gaps)
        self.assertEqual(hosted.old_numbers_in_use({numbers[one]: 'X'}, rows), [])
        self.assertEqual(hosted.old_numbers_in_use({numbers[0]: 'X'}, rows), [numbers[0]])

    def test_the_catalogue_as_it_is(self):
        prefix = open(os.path.join(lib.SRC, 'app_prefix.js'), encoding='utf-8', newline='').read()
        alias = json.loads(hosted.js_object_literal(prefix, 'CAT_ALIAS'))
        rows, _ = lib.load_shelf(os.path.join(lib.SRC, 'shelf.json'))
        self.assertEqual(hosted.old_numbers_in_use(alias, rows), [])
        for number in ('57091', '57093', '57143'):
            self.assertNotIn(number, alias)

    def test_no_bare_year_is_an_old_number(self):
        """A search, invoice line or import with 1969 in it must not lead to one certain car."""
        prefix = open(os.path.join(lib.SRC, 'app_prefix.js'), encoding='utf-8', newline='').read()
        alias = json.loads(hosted.js_object_literal(prefix, 'CAT_ALIAS'))
        self.assertEqual([k for k in alias if re.fullmatch(r'(19|20)\d\d', k.strip())], [])


if __name__ == '__main__':
    unittest.main()

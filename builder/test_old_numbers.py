"""An old number may never be the number of another shown car. Run: python3 builder/test_old_numbers.py"""
import json
import os
import unittest

import hosted
import lib


def shelf(*rows):
    return {'c': {'n': {'v': [r[0] for r in rows]}, 'hid': {'v': [r[1] for r in rows]}}}


class OldNumbers(unittest.TestCase):
    def test_a_shown_row_is_found(self):
        self.assertEqual(hosted.old_numbers_in_use({'57093': 'HW03-57093'}, shelf(('57093', 0), ('A', 0))), ['57093'])

    def test_a_hidden_row_is_allowed(self):
        self.assertEqual(hosted.old_numbers_in_use({'57093': 'HW03-57093'}, shelf(('57093', 1))), [])

    def test_the_catalogue_as_it_is(self):
        prefix = open(os.path.join(lib.SRC, 'app_prefix.js'), encoding='utf-8', newline='').read()
        alias = json.loads(hosted.js_object_literal(prefix, 'CAT_ALIAS'))
        rows, _ = lib.load_shelf(os.path.join(lib.SRC, 'shelf.json'))
        self.assertEqual(hosted.old_numbers_in_use(alias, rows), [])
        for number in ('57091', '57093', '57143'):
            self.assertNotIn(number, alias)


if __name__ == '__main__':
    unittest.main()

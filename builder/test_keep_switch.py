"""KEEP_CATALOGUE in lib.py: the page names the small app file, or not. Run: python3 builder/test_keep_switch.py"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib


class Switch(unittest.TestCase):
    def line(self, on):
        was, lib.KEEP_CATALOGUE = lib.KEEP_CATALOGUE, on
        try:
            return lib.script_line('app-0123456789ab.js', 5, 'aaa', 'bbb', 'core-0123456789ab.js', 'ccc')
        finally:
            lib.KEEP_CATALOGUE = was

    def test_on(self):
        self.assertTrue(self.line(True).endswith('var CORE_URL="p/core-0123456789ab.js",CAT_VER="ccc";</script>'))

    def test_off_leaves_both_out_and_nothing_else(self):
        off = self.line(False)
        self.assertNotIn('CORE_URL', off)
        self.assertNotIn('CAT_VER', off)
        self.assertEqual(self.line(True).replace('var CORE_URL="p/core-0123456789ab.js",CAT_VER="ccc";', ''), off)


if __name__ == '__main__':
    unittest.main()

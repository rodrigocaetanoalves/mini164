#!/usr/bin/env python3
"""python3 builder/test_catalogue_size.py : the published catalogue file stays inside its size rule.

Rule of 29 Dec 2026: p/catalogue-app.json at most 32 MB as stored and 6 MB with gzip, which is what the
website and both apps download again after every catalogue publish. The build prints a warning above
5.5 MB with gzip. Reads only. """
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hosted
import lib

ROOT = os.path.dirname(lib.HERE)


class CatalogueSize(unittest.TestCase):
    def test_the_catalogue_file_is_inside_the_rule(self):
        raw, sent = hosted.catalogue_size(os.path.join(ROOT, 'p', 'catalogue-app.json'))
        self.assertLessEqual(raw, hosted.CAT_MAX_RAW, 'stored size %d' % raw)
        self.assertLessEqual(sent, hosted.CAT_MAX_GZIP, 'gzip size %d' % sent)

    def test_the_warning_comes_before_the_limit(self):
        self.assertLess(hosted.CAT_WARN_GZIP, hosted.CAT_MAX_GZIP)


if __name__ == '__main__':
    unittest.main()

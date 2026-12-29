"""Every page of the site names the site's icon, so no browser asks for /favicon.ico, which does not exist.
Run: python3 tools/test_page_icons.py"""
import glob
import os
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import re

ICONS = ('mini164-favicon.svg', 'mini164-favicon-32.png')


def pages():
    found = glob.glob(os.path.join(ROOT, '*.html')) + glob.glob(os.path.join(ROOT, '*', 'index.html'))
    # Google's ownership file must stay exactly as Google wrote it.
    return sorted(p for p in found if not os.path.basename(p).startswith('google'))


class PageIcons(unittest.TestCase):
    def test_every_page_names_both_icons(self):
        self.assertGreaterEqual(len(pages()), 11)
        for page in pages():
            head = open(page, encoding='utf-8').read().split('</head>')[0]
            named = re.findall(r'<link rel="icon"[^>]* href="([^"]+)"', head)
            for icon in ICONS:
                self.assertTrue(any(n.endswith('p/' + icon) for n in named), '%s does not name %s' % (os.path.relpath(page, ROOT), icon))
            for n in named:      # and each one is a file that is there, from where the page sits
                there = os.path.normpath(os.path.join(ROOT, n.lstrip('/')) if n.startswith('/') else os.path.join(os.path.dirname(page), n))
                self.assertEqual(os.path.relpath(there, ROOT), os.path.join('p', os.path.basename(n)), os.path.relpath(page, ROOT))

    def test_there_is_still_no_favicon_ico(self):
        """If one is ever added, this test and the links can be looked at again."""
        self.assertFalse(os.path.exists(os.path.join(ROOT, 'favicon.ico')))


if __name__ == '__main__':
    unittest.main()

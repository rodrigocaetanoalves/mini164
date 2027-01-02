"""A shop prints the maker's bare number. The price job must still find the car after we renamed it.
Run: python3 tools/test_renamed_numbers.py   (no network)"""
import contextlib, io, json, os, sys, tempfile, unittest
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import brand_matcher as bm
import refresh_prices as R
import retired_codes as RC


def product(i, title, vendor, sku):
    return {'handle': 'p%d' % i, 'title': title, 'vendor': vendor, 'tags': [],
            'variants': [{'sku': sku, 'price': '50', 'available': True, 'title': 'Default Title', 'id': i}]}


class Renamed(unittest.TestCase):
    def map(self, codes):
        fh = tempfile.NamedTemporaryFile('w', suffix='.json', delete=False)
        fh.write(json.dumps(codes)); fh.close()
        self.addCleanup(os.remove, fh.name)
        return fh.name

    def read(self, catalogue, path):
        saved, off = R.crawl, dict(bm._M)
        bm._M.clear(); bm._M['m'] = None                 # the brand matcher has its own test below
        R.crawl = lambda *a, **k: [product(0, 'Kess Alfa Romeo 1900C', 'Kess', '43000461')] + \
            [product(n, 'Other %d' % n, 'x', 'ZZ%d' % n) for n in range(1, 41)]
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                e, _ = R.read_shop('Test', 'test.shop', 'EUR', RC.add_old(catalogue, path), {}, {'shops': {}},
                                   '2026-12-29', None, lambda price, url: [price, url])
                return RC.move_all({'shops': {'Test': e}}, None, path)['shops']['Test']['in']
        finally:
            R.crawl = saved
            bm._M.clear(); bm._M.update(off)

    def test_the_bare_number_leads_to_the_new_one(self):
        row = [50.0, 'https://test.shop/products/p0']
        self.assertEqual(self.read({'KES-43000461'}, self.map({'43000461': 'KES-43000461'})), {'KES-43000461': row})
        self.assertEqual(self.read({'KES-43000461'}, self.map({})), {})       # what happens without the list

    def test_add_old(self):
        path = self.map({'1': 'A-1', '2': 'A-2', '3': 'A-3'})
        self.assertEqual(RC.add_old({'A-1': 'one', 'A-2': 'two', '2': 'another car'}, path),
                         {'A-1': 'one', '1': 'one', 'A-2': 'two', '2': 'another car'})
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(RC.add_old({'A-1'}, self.map(['wrong'])), {'A-1'})

    def test_brand_matcher(self):
        rows = [dict(n='NOR-310940', br='Norev', t='Renault 4L 1966 Rouge Esterel', sc='1:43')]
        for renamed, sku, want in (({'310940': 'NOR-310940'}, 'NV-310940', ('confident', ['310940'])),
                                   ({'310940': 'NOR-310940'}, 'NOR-310940', ('confident', ['NOR-310940'])),
                                   ({}, 'NV-310940', ('none', []))):
            m = bm.Matcher(rows, {'NOR-310940', '310940'} if renamed else (), renamed)
            r = m.classify(product(1, '1966 Renault 4L (Esterel Red)', 'Norev', sku))
            self.assertEqual((r['status'], r['keys']), want)

    def test_the_wrong_scale_is_still_refused(self):
        rows = [dict(n='NOR-310940', br='Norev', t='Renault 4L 1966 Rouge Esterel', sc='1:43')]
        r = bm.Matcher(rows, (), {'310940': 'NOR-310940'}).classify(product(1, 'Renault 4L 1966 Esterel 1:18', 'Norev', '310940'))
        self.assertEqual(r['status'], 'doubtful')

    def test_todays_list_changes_nothing(self):
        """Every number in it today is still a row (hidden), so the job works as before."""
        here = os.path.dirname(os.path.abspath(__file__))
        names = {l.split('|', 1)[0] for l in open(os.path.join(here, '..', 'catalogue_publish.txt'), encoding='utf-8') if l.strip()}
        codes = RC.read_map()
        self.assertLessEqual({n for n in RC.add_old(set(names)) if n not in names}, set(codes))


if __name__ == '__main__':
    unittest.main()

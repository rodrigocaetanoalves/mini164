"""The rename step on a small throwaway repository. Run: python3 builder/test_rename_rows.py"""
import contextlib
import io
import json
import os
import shutil
import subprocess
import tempfile
import unittest

import lib
import rename_rows as R

C = (',', ':')


def line(code, hidden='0'):
    return '|'.join((code, 'Kess', 'Kess', 'Alfa Romeo', '1:43', '', '1', '0', '0', '', '', '', hidden))


def dump(d, ascii_=True, **k):
    return json.dumps(d, ensure_ascii=ascii_, **(k or {'separators': C}))


def small_site(root, alias=None):
    """Rows 43001 (picture, prices), 43002 (nothing), SET1 (holds 43001), 1969, OTHER and a hidden 43009."""
    names = ['43001', '43002', 'SET1', '1969', 'OTHER', '43009']
    shelf = {'n': 6, 'f': ['n', 't', 'hid', 'parts'], 'c': {
        'n': {'v': names}, 't': {'v': ['43001', 'b', 'c', 'd', 'e', 'f']},
        'hid': {'v': [0] * 6, 'd': [1], 'm': [0, 1, 2, 3, 4]},
        'parts': {'x': [2], 'v': [['43001', 'OTHER']]}}}
    picture = b'the picture'
    alias = alias if alias is not None else {'OLDER': '43001'}
    prefix = ('var PHOTOSRC={"43001":"a shop"};var PHOTOSHARED={"43001":["OTHER"],"OTHER":["43001"]};var RRP={"43001":"x"};\n'
              'var CAT_ALIAS=%s;\nvar CODE_SEEN={"k43001":"43001"};var RELATED=[{"r":"drive","ns":["43001","OTHER"]}];'
              'var BARCODES={"5012345":"43001"};var LOCAL_IMAGES=["43001"];\n' % dump(alias, False))
    man = '{"43001": ["%s", 11], "OTHER": ["b", 2]}' % ('a' * 64)
    history = dump({'updated': 'x', 'cars': {'43001': {'yearly': [{'period': '43001'}]}}}) + '\n'
    sold = dump({'by_car': {'43001': ['m1']}, 'listings': [{'id': 1, 'car_number': '43001', 'matched_code': None}]}, False, indent=2) + '\n'
    prices = dump({'v': 1, 'shops': {'Shop é': {'ok': True, 'in': {'43001': [5, 'u'], '43002': [6, 'v'], 'KX': [1, 'k']},
                                               'out': {'OTHER': 'w'}, 'sp': {'43001': [[9, 'u', 'chase', '', 't', '43001']]},
                                               'lowconf': ['43001']}, 'Bad': None}}, False)
    files = {
        'builder/src/shelf.json': dump(shelf), 'builder/src/app_prefix.js': prefix,
        'catalogue_publish.txt': '\n'.join([line(n) for n in names[:5]] + [line('43009', '1'), '']),
        'p/large.json': dump({'v': 1, 'base': 'b', 'n': ['OTHER']}),
        'p/prices.json': prices, 'p/shop_titles.json': dump({'v': 1, 'shops': {'Shop é': {'43001': ['é', '43001']}}}, False),
        'tools/kidbx_refs.json': dump({'https://k/1.html': '43001'}, indent=0),
        'tools/price_seed.json': dump({'_asof': {'Shop': '2026'}, 'Shop': {'43001': 'https://u/43001'}}),
        'tools/retired_codes.json': dump({'GONE': '43001'}, indent=0),
        'builder/src/blocks/26-redesign-step-8-start.html': '<script>\nvar CARS = ["OTHER","43001"]; var x = "43001";\n</script>\n',
        'builder/src/catalogue/prices.json': prices,
        'builder/src/catalogue/new_images/43001.webp': picture, 'p/i/43001.webp': picture, 'p/i/OTHER.webp': b'o'}
    for base in ('p/', 'builder/src/catalogue/'):
        files.update({base + 'extra.json': dump({'43001': {'a': 1}}), base + 'rarity.json': dump({'43001': [1]}),
                      base + 'market_history.json': history, base + 'mercari_sold.json': sold,
                      base + 'version_images.json': dump({'43001': 'p/i/43001.webp', '43001-L': 'p/i/43001-L.webp'}, indent=0),
                      base + 'i.manifest.json': man, base + 'd/0.json': '{"n":6,"c":{},"n0":"43001"}',
                      base + 'd/1.json': '{"n":1,"c":{"i":{"v":["p/i/43001.webp"]}},"n0":"OTHER"}'})
    files['builder/src/catalogue/catalogue_publish.txt'] = files['catalogue_publish.txt']
    for name, text in files.items():
        os.makedirs(os.path.dirname(os.path.join(root, name)) or root, exist_ok=True)
        with open(os.path.join(root, name), 'wb') as fh:
            fh.write(text if isinstance(text, bytes) else text.encode('utf-8'))
    for args in (['init', '-q'], ['add', '-A'], ['-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qm', 'x']):
        subprocess.run(['git', '-C', root] + args, check=True, stdout=subprocess.DEVNULL)


class RenameRows(unittest.TestCase):
    def setUp(self):
        self.root = tempfile.mkdtemp()
        self.addCleanup(shutil.rmtree, self.root)

    def files(self):
        out = {}
        for d, _s, names in os.walk(self.root):
            if '.git' not in d:
                for n in names:
                    p = os.path.join(d, n)
                    out[os.path.relpath(p, self.root)] = open(p, 'rb').read()
        return out

    def js(self, name):
        return json.loads(open(os.path.join(self.root, name), encoding='utf-8').read())

    def refused(self, pairs, words):
        before = self.files()
        with self.assertRaises(SystemExit) as e:
            R.Rename(self.root, pairs).run()
        self.assertIn(words, str(e.exception))
        self.assertEqual(self.files(), before)

    def test_everything_follows(self):
        small_site(self.root)
        before = self.files()
        job = R.Rename(self.root, [('43001', 'KES-43001')]).run()
        self.assertEqual(self.files(), before, 'counting changes nothing')
        for name, (a, b, c, d) in job.count.items():
            self.assertEqual((a - b, c) if name not in ('builder/src/app_prefix.js', 'tools/retired_codes.json') else (d - a, c),
                             (d, 0) if name not in ('builder/src/app_prefix.js', 'tools/retired_codes.json') else (1, 0), name)
        job.write(with_prices=True)
        shelf = self.js('builder/src/shelf.json')['c']
        self.assertEqual(shelf['n']['v'][:3], ['KES-43001', '43002', 'SET1'])
        self.assertEqual(shelf['parts']['v'], [['KES-43001', 'OTHER']])
        self.assertEqual(shelf['t']['v'][0], '43001', 'a title is never touched')
        for name in ('catalogue_publish.txt', 'builder/src/catalogue/catalogue_publish.txt'):
            self.assertEqual(self.files()[name], before[name].replace(b'43001|', b'KES-43001|'))
        text = self.files()['builder/src/app_prefix.js'].decode()
        table = lambda n: R.table(text, n)[2]
        self.assertEqual(table('CAT_ALIAS'), {'OLDER': 'KES-43001', '43001': 'KES-43001'})
        self.assertEqual(table('PHOTOSHARED'), {'KES-43001': ['OTHER'], 'OTHER': ['KES-43001']})
        self.assertEqual((table('BARCODES'), table('CODE_SEEN')), ({'5012345': 'KES-43001'}, {'k43001': 'KES-43001'}))
        self.assertEqual((table('RELATED')[0]['ns'], table('LOCAL_IMAGES')), (['KES-43001', 'OTHER'], ['KES-43001']))
        self.assertEqual((list(table('PHOTOSRC')), list(table('RRP'))), (['KES-43001'],) * 2)
        for base in ('p/', 'builder/src/catalogue/'):
            self.assertEqual(self.js(base + 'i.manifest.json'), {'KES-43001': ['a' * 64, 11], 'OTHER': ['b', 2]})
            self.assertEqual(self.js(base + 'market_history.json')['cars'], {'KES-43001': {'yearly': [{'period': '43001'}]}})
            self.assertEqual(self.js(base + 'mercari_sold.json')['listings'][0], {'id': 1, 'car_number': 'KES-43001', 'matched_code': None})
            self.assertEqual(self.js(base + 'version_images.json'), {'KES-43001': 'p/i/KES-43001.webp', '43001-L': 'p/i/43001-L.webp'})
            self.assertEqual((self.js(base + 'd/0.json')['n0'], self.js(base + 'd/1.json')['c']['i']['v']), ('KES-43001', ['p/i/KES-43001.webp']))
        shop = self.js('p/prices.json')['shops']['Shop é']
        self.assertEqual(shop['in'], {'KES-43001': [5, 'u'], '43002': [6, 'v'], 'KX': [1, 'k']})
        self.assertEqual((shop['sp'], shop['lowconf']), ({'KES-43001': [[9, 'u', 'chase', '', 't', '43001']]}, ['KES-43001']))
        self.assertEqual(self.js('p/shop_titles.json')['shops']['Shop é'], {'KES-43001': ['é', '43001']})
        self.assertEqual(self.js('tools/kidbx_refs.json'), {'https://k/1.html': 'KES-43001'})
        self.assertEqual(self.js('tools/price_seed.json')['Shop'], {'KES-43001': 'https://u/43001'})
        self.assertEqual(self.js('tools/retired_codes.json'), {'GONE': 'KES-43001', '43001': 'KES-43001'})
        self.assertIn(b'["OTHER","KES-43001"]; var x = "43001"', self.files()['builder/src/blocks/26-redesign-step-8-start.html'])
        self.assertEqual(set(os.listdir(os.path.join(self.root, 'p/i'))), {'KES-43001.webp', 'OTHER.webp'})
        self.assertEqual(os.listdir(os.path.join(self.root, 'builder/src/catalogue/new_images')), ['KES-43001.webp'])
        tracked = job.git('ls-files', 'p/i').split()
        self.assertEqual(tracked, ['p/i/KES-43001.webp', 'p/i/OTHER.webp'])

    def test_the_price_files_wait_unless_asked(self):
        small_site(self.root)
        before = self.files()
        skipped = R.Rename(self.root, [('43001', 'KES-43001')]).run().write()
        self.assertEqual(sorted(skipped), sorted(R.PRICE_FILES))
        for name in R.PRICE_FILES:
            self.assertEqual(self.files()[name], before[name])
        self.assertEqual(self.js('tools/retired_codes.json')['43001'], 'KES-43001')

    def test_there_and_back_is_the_same(self):
        small_site(self.root, alias={})
        before = self.files()
        R.Rename(self.root, [('43001', 'KES-43001')]).run().write(True)
        job = R.Rename(self.root, [('KES-43001', '43001')]).run()     # its own old number: the link is turned round
        self.assertEqual(job.links, (1, 0, 1))
        job.write(True)
        after = self.files()
        for name in before:
            if name not in ('builder/src/app_prefix.js', 'tools/retired_codes.json', 'p/prices.json', 'builder/src/catalogue/prices.json'):
                self.assertEqual(after[name], before[name], name)
        self.assertEqual(R.table(after['builder/src/app_prefix.js'].decode(), 'CAT_ALIAS')[2], {'KES-43001': '43001'})

    def test_refused(self):
        small_site(self.root, alias={'KES-43001': 'OTHER', 'SS-43002': '43002'})
        self.refused([('43001', 'OTHER')], 'live already')
        self.refused([('43001', 'other')], 'live already')
        self.refused([('43001', '43009')], 'live already')             # a hidden row keeps its number
        self.refused([('43001', 'KES-43001')], 'an old number of OTHER')
        self.refused([('43001', 'kes-43001')], 'an old number of OTHER')
        self.refused([('43002', 'SS-43001'), ('43001', 'SS-43001')], 'in the list twice')
        self.refused([('43001', 'KES-1'), ('43001', 'KES-2')], 'in the list twice')
        self.refused([('43001', '43002'), ('43002', 'KES-2')], 'both an old and a new')
        self.refused([('NONE', 'KES-1')], 'not in the catalogue')
        self.refused([('43009', 'KES-43009')], 'a hidden row')
        self.refused([('1969', 'KES-1969')], 'bare year')
        self.refused([('43001', 'KES 1|2')], 'not a good new number')
        self.assertEqual(R.Rename(self.root, [('43002', 'SS-43002')]).run().links, (1, 0, 1))

    def test_large_pictures_must_be_copied_first(self):
        small_site(self.root)
        with self.assertRaises(SystemExit):
            R.Rename(self.root, [('OTHER', 'KES-OTHER')]).run().write()
        R.Rename(self.root, [('OTHER', 'KES-OTHER')], large_copied=True).run().write()
        self.assertEqual(self.js('p/large.json')['n'], ['KES-OTHER'])

    def test_a_picture_that_is_not_there(self):
        small_site(self.root)
        subprocess.run(['git', '-C', self.root, 'rm', '-q', '--cached', 'p/i/43001.webp'], check=True)
        self.refused([('43001', 'KES-43001')], 'no file')

    def test_pictures_not_on_disk(self):
        """A small checkout leaves p/i out. git still renames them."""
        small_site(self.root)
        subprocess.run(['git', '-C', self.root, 'update-index', '--skip-worktree', 'p/i/43001.webp'], check=True)
        os.remove(os.path.join(self.root, 'p/i/43001.webp'))
        job = R.Rename(self.root, [('43001', 'KES-43001')]).run()
        job.write()
        self.assertEqual(job.git('diff', '--cached', '--name-status', '-M', '--', 'p/i').split(), ['R100', 'p/i/43001.webp', 'p/i/KES-43001.webp'])
        self.assertEqual(job.git('diff', '--name-only', '--', 'p/i'), '')

    def test_the_real_files_can_be_read(self):
        """Every real file is in the form this step expects; one row is tried, nothing is written."""
        shelf, _ = lib.load_shelf(os.path.join(lib.SRC, 'shelf.json'))
        c = shelf['c']
        text = open(os.path.join(lib.SRC, 'app_prefix.js'), encoding='utf-8').read()
        alias = R.table(text, 'CAT_ALIAS')[2]
        one = next(c['n']['v'][i] for i in c['hid']['m'] if c['n']['v'][i] not in alias)
        with contextlib.redirect_stdout(io.StringIO()):
            job = R.Rename(lib.REPO, [(one, 'ZZZ-TEST-' + one.replace('/', '-').replace(' ', '-'))]).run()
            job.report()
        self.assertEqual(job.count['builder/src/shelf.json'][3], 1)


if __name__ == '__main__':
    unittest.main()

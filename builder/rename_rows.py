#!/usr/bin/env python3
"""Give live catalogue rows a new number, in every file that carries the number.

  python3 builder/rename_rows.py list.csv                      count only, nothing is written
  python3 builder/rename_rows.py list.csv --places places.csv  and list every place that would change
  python3 builder/rename_rows.py list.csv --write              do it
      --with-prices   also write the three files the price job writes. Never while a price read runs
      --large-copied  the large pictures in Supabase storage have been copied to the new names
      --root DIR      work on another copy of the repository

list.csv has old_number and new_number; other columns are not read. One wrong line stops the run and
nothing is written: a new number that is live, or that is an old number of another car, or two rows
with one new number, or an old number that is not a shown row or is a bare year (1969).

The old number becomes an old number of the new one (CAT_ALIAS), so a saved car, a search and a link
follow. Older numbers that led to the row lead to the new number. If the new number was itself an old
number of this row, that link is turned round.

Prices: every rename is added to tools/retired_codes.json, and the price job moves today's prices and
titles with it. So the price files can wait for the next read. A car has no shop price until then.

Afterwards run builder/hosted.py as always: it writes the bundle, p/catalogue-app*, index.html and the
root catalogue_publish.txt. Not done here: anything in the database (saved cars, price history,
catalogue_releases, storage). Undo: revert the commit.
"""
import argparse
import collections
import csv
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib
from add_barcodes import table

COMPACT = {'separators': (',', ':')}
CAT = 'builder/src/catalogue/'
PREFIX, SHELF = 'builder/src/app_prefix.js', 'builder/src/shelf.json'
START_CARS = 'builder/src/blocks/26-redesign-step-8-start.html'
RETIRED = 'tools/retired_codes.json'
# The tables in app_prefix.js that name cars, and whether the number is a key, a value or both.
TABLES = (('PHOTOSRC', 'key'), ('PHOTOSHARED', 'both'), ('RRP', 'key'), ('CODE_SEEN', 'value'),
          ('RELATED', 'value'), ('BARCODES', 'value'), ('LOCAL_IMAGES', 'value'))
# Written by the price job.
PRICE_FILES = ('p/prices.json', 'p/shop_titles.json', 'tools/kidbx_refs.json')
GOOD = re.compile(r'[A-Za-z0-9][A-Za-z0-9.\-_()]*')       # a number is also a file name and part of a publish line


class Rename:
    def __init__(self, root, pairs, large_copied=False):
        self.root, self.to = root, dict(pairs)
        self.new = set(self.to.values())
        self.large_copied = large_copied
        self.files = {}                          # path -> new text
        self.places = []                         # (path, line, place, old, new)
        self.count = collections.OrderedDict()   # path -> [old before, old after, new before, new after]
        self.notes = []
        self.pictures = []                       # (old path, new path)
        if len(self.to) != len(pairs) or len(self.new) != len(pairs):
            lib.die('a number is in the list twice')
        both = self.new & set(self.to)
        if both:
            lib.die('both an old and a new number in the list: ' + ', '.join(sorted(both)[:10]))
        bad = [n for n in self.new if not GOOD.fullmatch(n)]
        if bad:
            lib.die('not a good new number: ' + ', '.join(bad[:10]))
        years = [n for n in self.to if re.fullmatch(r'(19|20)\d\d', n)]
        if years:
            lib.die('a bare year may not be an old number: ' + ', '.join(years[:10]))

    # ---- small helpers
    def path(self, name):
        return os.path.join(self.root, name)

    def read(self, name):
        with open(self.path(name), encoding='utf-8', newline='') as fh:
            return fh.read()

    def has(self, name):
        return os.path.isfile(self.path(name))

    def hit(self, name, place, old, line=1):
        self.places.append((name, line, place, old, self.to[old]))
        return self.to[old]

    def keep(self, name, before, after, old, new):
        """Remember a file's new text and its counts. old and new count its own numbers in a text."""
        self.count[name] = [old(before), old(after), new(before), new(after)]
        if after != before:
            self.files[name] = after

    def walk(self, value, place, name, how):
        """A copy of value with the numbers changed. how: key, value or both. Only a whole text counts."""
        if isinstance(value, dict):
            out = {}
            for k, v in value.items():
                n = self.hit(name, place + ' key', k) if how != 'value' and k in self.to else k
                if n in out:
                    lib.die('%s: %s is there already in %s' % (name, n, place))
                out[n] = v if how == 'key' else self.walk(v, place, name, how)
            return out
        if how == 'key':
            return value
        if isinstance(value, list):
            return [self.walk(v, place, name, how) for v in value]
        if isinstance(value, str) and value in self.to:
            return self.hit(name, place, value)
        return value

    def quoted(self, numbers):
        """Counts texts that are exactly one of the numbers."""
        return lambda text: sum(m in numbers for m in re.findall(r'"([^"\\\n]*)"', text))

    def json_file(self, name, change, **form):
        """Change one JSON file, only if it can be written back exactly as it was."""
        if not self.has(name):
            return
        text = self.read(name)
        data = json.loads(text)
        end = '\n' if text.endswith('\n') else ''
        if json.dumps(data, **form) + end != text:
            lib.die(name + ' is not in the expected form; not touching it')
        after = json.dumps(change(data), **form) + end
        self.keep(name, text, after, self.quoted(set(self.to)), self.quoted(self.new))

    # ---- the checks and the files, one after another
    def run(self):
        self.shelf()
        self.publish()
        self.prefix()
        self.manifests()
        self.details()
        for name in (CAT, 'p/'):
            self.json_file(name + 'extra.json', lambda d, n=name: self.walk(d, 'car', n + 'extra.json', 'key'),
                           ensure_ascii=True, **COMPACT)
            self.json_file(name + 'rarity.json', lambda d, n=name: self.walk(d, 'car', n + 'rarity.json', 'key'),
                           ensure_ascii=True, **COMPACT)
            self.json_file(name + 'market_history.json', lambda d, n=name: self.cars(d, n + 'market_history.json'),
                           ensure_ascii=True, **COMPACT)
            self.json_file(name + 'mercari_sold.json', lambda d, n=name: self.sold(d, n + 'mercari_sold.json'),
                           ensure_ascii=False, indent=2)
            self.json_file(name + 'version_images.json', lambda d, n=name: self.versions(d, n + 'version_images.json'),
                           ensure_ascii=True, indent=0)
        self.json_file('p/large.json', self.large, ensure_ascii=True, **COMPACT)
        self.start_cars()
        self.prices()
        self.picture_files()
        return self

    def shelf(self):
        text = self.read(SHELF)
        shelf = json.loads(text)
        c = shelf['c']
        names = c['n']['v']
        at = {n: i for i, n in enumerate(names)}
        low = {n.lower() for n in names} - {o.lower() for o in self.to}
        lost = [o for o in self.to if o not in at]
        if lost:
            lib.die('not in the catalogue: ' + ', '.join(lost[:10]))
        live = [n for n in self.new if n in at or n.lower() in low]
        if live:
            lib.die('the new number is live already: ' + ', '.join(sorted(live)[:10]))
        shown = set(c['hid']['m'])
        hidden = [o for o in self.to if at[o] not in shown]
        if hidden:
            lib.die('a hidden row: ' + ', '.join(hidden[:10]))
        if json.dumps(shelf, ensure_ascii=True, **COMPACT) != text:
            lib.die(SHELF + ' is not in the expected form')
        for o in self.to:
            self.hit(SHELF, 'row %d' % at[o], o)
        c['n']['v'] = [self.to.get(n, n) for n in names]
        if 'parts' in c:
            for k in ('v', 'd'):
                if k in c['parts']:
                    c['parts'][k] = self.walk(c['parts'][k], 'cars of a set', SHELF, 'value')
        after = json.dumps(shelf, ensure_ascii=True, **COMPACT)

        def counter(numbers):
            def f(t):
                d = json.loads(t)['c']
                sets = json.dumps(d.get('parts', {}))
                return sum(n in numbers for n in d['n']['v']) + self.quoted(numbers)(sets)
            return f
        self.keep(SHELF, text, after, counter(set(self.to)), counter(self.new))

    def publish(self):
        for name in (CAT + 'catalogue_publish.txt', 'catalogue_publish.txt'):
            text = self.read(name)
            lines, seen = text.split('\n'), set()
            for i, line in enumerate(lines):
                code, bar, rest = line.partition('|')
                if code in self.new:
                    lib.die('%s: %s is there already' % (name, code))
                if code in self.to:
                    if code in seen or line.count('|') != 12:
                        lib.die('%s line %d is not as expected' % (name, i + 1))
                    seen.add(code)
                    lines[i] = self.hit(name, 'row', code, i + 1) + bar + rest
            if len(seen) != len(self.to):
                lib.die('%s: %d of the rows are not there' % (name, len(self.to) - len(seen)))
            first = lambda numbers: lambda t: sum(l.split('|', 1)[0] in numbers for l in t.split('\n'))
            self.keep(name, text, '\n'.join(lines), first(set(self.to)), first(self.new))

    def prefix(self):
        text = before = self.read(PREFIX)
        line = lambda pos: before.count('\n', 0, pos) + 1
        a, b, alias = table(text, 'CAT_ALIAS')
        if json.dumps(alias, ensure_ascii=False, **COMPACT) != text[a:b]:
            lib.die('CAT_ALIAS is not in the expected form')
        used = [o for o in self.to if o in alias]
        if used:
            lib.die('already an old number itself: ' + ', '.join(used[:10]))
        lower = {k.lower(): k for k in alias}
        turned = 0
        for old, new in self.to.items():
            k = lower.get(new.lower())
            if k is None:
                continue
            if k != new or alias[k] != old:
                lib.die('%s is an old number of %s' % (k, alias[k]))
            del alias[k]
            turned += 1
            self.places.append((PREFIX, line(a), 'CAT_ALIAS link turned round', old, new))
        moved = 0
        for k, v in alias.items():
            if v in self.to:
                alias[k] = self.hit(PREFIX, 'CAT_ALIAS ' + k + ' leads to', v, line(a))
                moved += 1
        for old, new in self.to.items():
            alias[old] = new
            self.places.append((PREFIX, line(a), 'CAT_ALIAS new old number', old, new))
        self.links = (len(self.to), moved, turned)
        text = text[:a] + json.dumps(alias, ensure_ascii=False, **COMPACT) + text[b:]
        for name, how in TABLES:
            if not re.search(r'\b%s\s*=\s*' % name, text):
                continue
            a, b, value = table(text, name)
            if json.dumps(value, ensure_ascii=False, **COMPACT) != text[a:b]:
                lib.die(name + ' is not in the expected form')
            value = self.walk(value, name, PREFIX, how)
            text = text[:a] + json.dumps(value, ensure_ascii=False, **COMPACT) + text[b:]
        self.keep(PREFIX, before, text, self.quoted(set(self.to)), self.quoted(self.new))

    def manifests(self):
        entry = re.compile(r'"([^"]+)": \["')
        self.has_picture = set()
        for name in (CAT + 'i.manifest.json', 'p/i.manifest.json'):
            text = self.read(name)

            def swap(m, name=name):
                if m[1] in self.new:
                    lib.die('%s: a picture of %s is there already' % (name, m[1]))
                if m[1] not in self.to:
                    return m[0]
                self.has_picture.add(m[1])
                return '"%s": ["' % self.hit(name, 'picture', m[1])
            after = entry.sub(swap, text)
            if len(json.loads(after)) != len(json.loads(text)):
                lib.die(name + ' did not come out as expected')
            self.keep(name, text, after, self.quoted(set(self.to)), self.quoted(self.new))

    def details(self):
        """The first row's number stands in n0 of each block. A picture address in a block may name it too."""
        address = {'p/i/%s.webp' % o: 'p/i/%s.webp' % n for o, n in self.to.items()}
        for folder in (CAT + 'd/', 'p/d/'):
            if not os.path.isdir(self.path(folder)):
                continue
            for f in sorted(os.listdir(self.path(folder))):
                if not f.endswith('.json'):
                    continue
                name = folder + f
                text = after = self.read(name)
                m = re.search(r'"n0": ?"([^"]*)"', text)
                if m and m[1] in self.to:
                    after = text[:m.start(1)] + self.hit(name, 'first row', m[1]) + text[m.end(1):]
                for a in set(re.findall(r'p/i/[^"\\]+?\.webp', after)) & set(address):
                    after = after.replace(a, address[a])
                    old = a[4:-5]
                    self.places.append((name, 1, 'picture address', old, self.to[old]))
                if after != text:
                    self.keep(name, text, after, self.quoted(set(self.to)), self.quoted(self.new))

    def cars(self, data, name):
        data['cars'] = self.walk(data['cars'], 'price history', name, 'key')
        return data

    def sold(self, data, name):
        data['by_car'] = self.walk(data['by_car'], 'sold cars', name, 'key')
        for row in data['listings']:
            for k in ('car_number', 'matched_code'):
                row[k] = self.walk(row.get(k), 'sold listing ' + k, name, 'value') if k in row else None
        return data

    def versions(self, data, name):
        data = self.walk(data, 'version picture', name, 'key')
        for k, v in data.items():
            m = re.fullmatch(r'p/i/(.+)\.webp', v)
            if m and m[1] in self.to:
                data[k] = 'p/i/%s.webp' % self.hit(name, 'version picture address', m[1])
        return data

    def large(self, data):
        mine = [n for n in data['n'] if n in self.to]
        if mine and not self.large_copied:
            self.notes.append('STOP before writing: %d large pictures are in Supabase storage under the old number and must '
                              'be copied there first (then --large-copied): %s' % (len(mine), ', '.join(mine[:5])))
        data['n'] = self.walk(data['n'], 'large picture', 'p/large.json', 'value')
        return data

    def start_cars(self):
        """The cars that drive over the start page are named in the page itself."""
        if not self.has(START_CARS):
            return
        text = self.read(START_CARS)
        m = re.search(r'var CARS = \[[^\]]*\]', text)
        if not m:
            lib.die('the list of cars on the start page was not found')
        line = text.count('\n', 0, m.start()) + 1
        part = re.sub(r'"([^"]+)"', lambda q: '"%s"' % self.hit(START_CARS, 'start page', q[1], line)
                      if q[1] in self.to else q[0], m[0])
        self.keep(START_CARS, text, text[:m.start()] + part + text[m.end():],
                  self.quoted(set(self.to)), self.quoted(self.new))

    def shops(self, name):
        def change(data):
            for shop, v in data['shops'].items():
                if not isinstance(v, dict):
                    continue
                if name.endswith('shop_titles.json'):       # the second value of a row is the shop's own number: it stays
                    data['shops'][shop] = self.walk(v, shop, name, 'key')
                    continue
                for k in ('in', 'out', 'sp'):
                    if isinstance(v.get(k), dict):
                        v[k] = dict(sorted(self.walk(v[k], shop + ' ' + k, name, 'key').items())) \
                            if set(v[k]) & set(self.to) else v[k]
                if isinstance(v.get('lowconf'), list):
                    v['lowconf'] = [self.walk(x, shop + ' lowconf', name, 'value') if isinstance(x, str) else x
                                    for x in v['lowconf']]
            return data
        return change

    def prices(self):
        text = self.read(RETIRED)
        codes = json.loads(text)
        if json.dumps(codes, ensure_ascii=True, indent=0) != text:
            lib.die(RETIRED + ' is not in the expected form')
        for old, new in self.to.items():
            if old in codes:
                lib.die('%s is a retired number' % old)
            if new in codes:
                if codes[new] != old:
                    lib.die('%s is a retired number of %s' % (new, codes[new]))
                del codes[new]
        codes = {k: self.hit(RETIRED, k + ' moves to', v) if v in self.to else v for k, v in codes.items()}
        for old, new in self.to.items():
            codes[old] = new
            self.places.append((RETIRED, 1, 'prices move', old, new))
        self.keep(RETIRED, text, json.dumps(codes, ensure_ascii=True, indent=0),
                  self.quoted(set(self.to)), self.quoted(self.new))
        self.json_file('tools/price_seed.json', lambda d: self.walk(d, 'known link', 'tools/price_seed.json', 'key')
                       if not any(isinstance(v, dict) for v in d.values()) else
                       {k: self.walk(v, k, 'tools/price_seed.json', 'key') for k, v in d.items()},
                       ensure_ascii=True, **COMPACT)
        for name in ('p/prices.json', CAT + 'prices.json', 'p/shop_titles.json'):
            self.json_file(name, self.shops(name), ensure_ascii=False, **COMPACT)
        self.json_file('tools/kidbx_refs.json', lambda d: self.walk(d, 'Kidbx page', 'tools/kidbx_refs.json', 'value'),
                       ensure_ascii=True, indent=0)

    def git(self, *args, **more):
        return subprocess.run(['git', '-C', self.root] + list(args), check=True, capture_output=True, text=True, **more).stdout

    def picture_files(self):
        """p/i is not on disk in a small checkout, so the names are read from git."""
        tracked = {}
        for line in self.git('-c', 'core.quotePath=false', 'ls-files', '-s', '--', 'p/i').split('\n'):
            if line:
                left, name = line.split('\t', 1)
                tracked[name] = left.split()[:2]
        missing = []
        for old in self.to:
            a, b = 'p/i/%s.webp' % old, 'p/i/%s.webp' % self.to[old]
            if b in tracked:
                lib.die(b + ' is there already')
            if a in tracked:
                self.pictures.append((a, b, tracked[a]))
                self.places.append((a, '', 'picture file', old, self.to[old]))
            elif old in self.has_picture:
                missing.append(old)
        if missing:
            lib.die('in the images index but no file: ' + ', '.join(missing[:10]))
        extra = self.new_images()
        same = [n for n in self.to if n + '.webp' in extra]
        for old in same:
            self.places.append((CAT + 'new_images/%s.webp' % old, '', 'picture file', old, self.to[old]))
        if same:
            self.notes.append('%d pictures also lie in new_images and move there' % len(same))

    def new_images(self):
        folder = self.path(CAT + 'new_images')
        return set(os.listdir(folder)) if os.path.isdir(folder) else set()

    # ---- the end
    def report(self, out=print):
        out('%-46s %9s %9s %9s %9s' % ('file', 'old now', 'old after', 'new now', 'new after'))
        for name, c in self.count.items():
            out('%-46s %9d %9d %9d %9d' % ((name,) + tuple(c)))
        out('%-46s %9d %9d %9d %9d' % ('p/i, picture files', len(self.pictures), 0, 0, len(self.pictures)))
        out('%d rows; old numbers: %d new, %d older ones moved on, %d turned round' % ((len(self.to),) + self.links))
        for n in self.notes:
            out(n)

    def write(self, with_prices=False):
        for n in self.notes:
            if n.startswith('STOP'):
                lib.die(n[5:])
        skipped = [n for n in PRICE_FILES if n in self.files and not with_prices]
        for name, text in self.files.items():
            if name in skipped:
                continue
            with open(self.path(name) + '.tmp', 'w', encoding='utf-8', newline='') as fh:
                fh.write(text)
        for name in self.files:
            if name not in skipped:
                os.replace(self.path(name) + '.tmp', self.path(name))
        if self.pictures:
            lines = ''.join('0 %s\t%s\n%s %s 0\t%s\n' % ('0' * 40, a, mode, blob, b) for a, b, (mode, blob) in self.pictures)
            flags = [a for a, _b, _m in self.pictures if not os.path.exists(self.path(a))]
            self.git('update-index', '--index-info', input=lines)
            for a, b, _m in self.pictures:
                if a not in flags:
                    os.rename(self.path(a), self.path(b))
            if flags:                            # not on disk before, so not on disk after
                self.git('update-index', '--skip-worktree', '--stdin', input=''.join(
                    b + '\n' for a, b, _m in self.pictures if a in set(flags)))
        extra = self.new_images()
        for old, new in self.to.items():
            if old + '.webp' in extra:
                folder = self.path(CAT + 'new_images')
                os.rename(os.path.join(folder, old + '.webp'), os.path.join(folder, new + '.webp'))
        return skipped


def main():
    ap = argparse.ArgumentParser(description='Give live rows a new number')
    ap.add_argument('list')
    ap.add_argument('--write', action='store_true')
    ap.add_argument('--with-prices', action='store_true')
    ap.add_argument('--large-copied', action='store_true')
    ap.add_argument('--places')
    ap.add_argument('--root', default=lib.REPO)
    a = ap.parse_args()
    with open(a.list, encoding='utf-8-sig', newline='') as fh:
        pairs = [(r['old_number'], r['new_number']) for r in csv.DictReader(fh)]
    if not pairs or any(not o or not n or o != o.strip() or n != n.strip() for o, n in pairs):
        lib.die('the list is empty, or a line has no old or new number')
    job = Rename(os.path.abspath(a.root), pairs, a.large_copied).run()
    job.report()
    if a.places:
        with open(a.places, 'w', encoding='utf-8', newline='') as fh:
            w = csv.writer(fh)
            w.writerow(('file', 'line', 'place', 'old_number', 'new_number'))
            w.writerows(job.places)
        print('%d places written to %s' % (len(job.places), a.places))
    if not a.write:
        print('nothing was changed (add --write)')
        return
    skipped = job.write(a.with_prices)
    print('written' + ('; left for the next price read: ' + ', '.join(skipped) if skipped else ''))


if __name__ == '__main__':
    main()

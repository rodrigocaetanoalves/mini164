#!/usr/bin/env python3
"""Save today's shop read on main, also when main changed while the shops were being read (29 Dec 2026).

The step "Commit when something changed" of .github/workflows/refresh-prices.yml runs this:

  python3 tools/save_prices.py --read DIR

DIR holds a copy of the files as the job read them, made by that step before anything else, so the
workflow can keep them when this fails.

  1. Main has not touched the files: today's commit is put on the newest main and pushed, as before.
  2. Main has touched them: three versions are compared shop by shop and car by car: the one the job
     started from, main's and today's. Today's read wins, also for a price somebody changed by hand,
     except: a shop, car or version taken out on main stays out, one put in stays in, and a link put
     right stays, with main's price, while today read the old link. A shop switched off stays off. A shop
     that could not be read today keeps main's rows, marked stale. A shop renamed on main keeps the
     new name with today's read. Retired
     numbers are moved in all three first, so a car that moved to its kept number is not taken for one
     removed by hand. Then "drop keys not live" runs. Both steps are the newest main's own.
  3. Main moved between the fetch and the push: all of it again on the newer main, up to TRIES times.
     Never forced.

Two stated limits (tests report_8 and report_9):
  - A link put right on main while today read the old link: main's row stays whole, its stock too. Today
    may have found the old page sold out, or back in stock; that is the page main has just said is not
    the car's. The next read uses the right link and settles it.
  - A shop read again on the same day with exactly the same result looks like a shop that was not read
    (same rows, same "checked" date), so a price changed by hand on main in between stays until a read
    finds anything different in that shop. Then today's read wins as usual.

It ends with an error when the read could not be saved. Test: python3 tools/test_save_prices.py
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time

PRICES, TITLES, REFS = 'p/prices.json', 'p/shop_titles.json', 'tools/kidbx_refs.json'
FILES = (PRICES, TITLES, REFS)
MESSAGE = 'Refresh shop prices'
TRIES = 5
WAIT = float(os.environ.get('SAVE_PRICES_WAIT', '10'))   # seconds, times the number of the try
NONE = object()


# ---------- comparing the three versions

def pick(key, base, main, today):
    """One value: main's when only main changed it, else today's."""
    return main if today == base else today


def pick_dict(base, main, today, value=pick):
    """Key by key. A key main took out stays out, a key main put in stays in, the rest goes to value()."""
    out = {}
    for k in list(today) + [k for k in main if k not in today]:
        b, m, t = base.get(k, NONE), main.get(k, NONE), today.get(k, NONE)
        if m is NONE and b is not NONE:
            continue                                   # taken out on main
        if m is NONE:
            v = t                                      # new today
        elif t is NONE:
            v = NONE if m == b else m                  # gone today, unless main changed or added it
        elif b is NONE or m == b:
            v = t
        else:
            v = value(k, b, m, t)
        if v is not NONE:
            out[k] = v
    return out


KINDS = ('in', 'out', 'sp')     # a car is priced, sold out, or has chase and other versions
READ = ('ok', 'why', 'stale', 'checked', 'asof', 'products', 'fx', 'currency', 'rate', 'rate_date', 'rate_source')
# how refresh_prices.py explains a shop it could not read; any other reason was written by a person
NOT_READ = re.compile(r"the (crawl failed|product list came back short|exchange rate could not|shop's pages did not"
                      r"|product list did not)")


def failed(shop):
    """The job could not read it. A shop in pounds then has no rows left, the others keep them, marked stale."""
    return shop.get('ok') is False and bool(shop.get('stale') or NOT_READ.match(shop.get('why') or ''))


def off(shop):
    return shop.get('ok') is False and not failed(shop)


def cars(shop):
    return {c for k in KINDS for c in (shop.get(k) or {})}


def pick_cars(base, main, today, link):
    """Row by row. Today's read wins, with two exceptions: what main took out or put in by hand, and a row
    whose link main put right while today read the old link or nothing. Its price stays too: today's
    price was read on the wrong page."""
    out = {}
    for c in list(today) + [c for c in main if c not in today]:
        b, m, t = base.get(c), main.get(c), today.get(c)
        if m is None and b is not None:
            continue                                       # taken out on main
        if m is not None and (t is None if b is None else link(m) != link(b) and (t is None or link(t) == link(b))):
            t = m                                          # put in, or its link put right, on main
        if t is not None:
            out[c] = t
    return out


def pick_stock(base, main, today):
    """in and out together, so that a car is in one of them: the one today's read says."""
    def rows(shop):
        d = {c: ('out', url) for c, url in (shop.get('out') or {}).items()}
        d.update((c, ('in', row)) for c, row in (shop.get('in') or {}).items())
        return d
    got = pick_cars(rows(base), rows(main), rows(today), lambda x: x[1][1] if x[0] == 'in' else x[1])
    return [{c: row for c, (kind, row) in sorted(got.items()) if kind == k} for k in ('in', 'out')]


def pick_variants(base, main, today):
    """sp: the list of a car's chase and other versions, told apart by link, tag and name."""
    def keyed(shop, c):
        return {json.dumps([r[1]] + r[3:5]): r for r in (shop.get('sp') or {}).get(c) or []}
    out, gone = {}, set(base.get('sp') or {}) - set(main.get('sp') or {})
    for c in sorted((set(main.get('sp') or {}) | set(today.get('sp') or {})) - gone):
        rows = pick_cars(keyed(base, c), keyed(main, c), keyed(today, c), lambda r: r[1])
        if rows:
            out[c] = list(rows.values())
    return out


def pick_list(base, main, today):
    gone, new = [x for x in base if x not in main], [x for x in main if x not in base]
    return [x for x in today if x not in gone] + [x for x in new if x not in today]


def pick_shop(name, base, main, today):
    if today == base or off(main):
        return main                                        # not read today, or switched off on main
    if failed(main) and not cars(main):
        return today                                       # main has nothing but a read that failed
    if today.get('ok') is False:
        if main.get('ok') is False or (main.get('checked') or '') > (base.get('checked') or '') or not cars(main):
            return main
        # today's rows are the old ones, so main's are better: kept, and marked as the job marks them
        return dict(main, ok=False, stale=True, why=today.get('why'))

    def field(k, b, m, t):
        if k == 'lowconf' and all(isinstance(x, list) for x in (b, m, t)):
            return pick_list(b, m, t)
        return pick(k, b, m, t)
    out = pick_dict(base, main, today, field)
    for k in READ:                                         # what today's read says of itself
        out.pop(k, None)
        if k in today:
            out[k] = today[k]
    out['in'], out['out'] = pick_stock(base, main, today)
    out['sp'] = pick_variants(base, main, today)
    # a car main took out of the shop altogether does not come back in another list
    gone = cars(base) - cars(main)
    out['sp'] = {c: v for c, v in out['sp'].items() if c not in gone}
    for k in KINDS:
        if not out[k] and k not in main and k not in today:
            del out[k]
    return {k: out[k] for k in list(today) + sorted(out) if k in out}


def renamed(base, main):
    """{old name: new name} of the shops main gave another name: most links are the same, and no other shop fits."""
    def links(shop):
        return {r[1] for r in (shop.get('in') or {}).values()} | set((shop.get('out') or {}).values())
    fits = [(a, b) for a in base if a not in main for b in main if b not in base
            if 2 * len(links(base[a]) & links(main[b])) >= max(1, len(links(base[a])), len(links(main[b])))]
    return {a: b for a, b in fits if sum(a == x or b == y for x, y in fits) == 1}


def merge(base, main, today):
    """Each is {file: data}. Returns the same, and the lines that say what of main was kept."""
    names = renamed(*(d[PRICES].get('shops') or {} for d in (base, main)))
    said = ['%s: renamed %s on main' % x for x in sorted(names.items())]

    def part(data, name, key):
        return {names.get(s, s) if data is not main else s: v for s, v in (data[name].get(key) or {}).items()}
    bs, ms, ts = (part(d, PRICES, 'shops') for d in (base, main, today))
    shops = pick_dict(bs, ms, ts, pick_shop)
    for s in sorted(set(bs) | set(ms)):
        b, m = bs.get(s), ms.get(s)
        if b == m:
            continue
        if m is None:
            said.append('%s: taken out on main, stays out' % s)
        elif b is None:
            said.append('%s: put in on main, kept' % s)
        elif off(m):
            said.append('%s: switched off on main, stays off' % s)
        else:
            n = sum(1 for k in KINDS for c in set(b.get(k) or {}) | set(m.get(k) or {})
                    if (b.get(k) or {}).get(c) != (m.get(k) or {}).get(c))
            said.append('%s: changed on main (%d cars), compared car by car' % (s, n))
    prices = dict(today[PRICES], shops=shops)

    # titles follow the shop: none for a shop without a good read, and only for cars that are there
    bt, mt, tt = (part(d, TITLES, 'shops') for d in (base, main, today))
    be, me, te = (part(d, TITLES, 'stats') for d in (base, main, today))
    titles = dict(today[TITLES], shops={}, stats={})
    for s, shop in shops.items():
        if shop.get('ok') is False:
            continue
        m = ms.get(s) or {}
        lost = failed(m)                                   # main's failed read took the titles away, not a person
        if shop is m and s in mt:
            t, e = mt[s], me.get(s)
        elif lost or s not in mt:
            t, e = tt.get(s) if lost or s not in bt else None, te.get(s)
        else:
            t, e = pick_dict(bt.get(s) or {}, mt[s], tt.get(s) or {}), pick(s, be.get(s), me.get(s), te.get(s))
        if t is None:
            continue
        gone = set() if lost and not cars(m) else cars(bs.get(s) or {}) - cars(m)
        titles['shops'][s] = {c: v for c, v in t.items() if c not in gone and (shop is m or c in cars(shop) or c in (tt.get(s) or {}))}
        if e is not None:
            titles['stats'][s] = e
    titles['rules'] = pick_rules(base, main, today, shops, names)
    if not titles['rules']:
        titles.pop('rules', None)
    elif 'rules' not in today[TITLES] and 'rules' not in main[TITLES] and 'rules' not in base[TITLES]:
        titles.pop('rules', None)
    return {PRICES: prices, TITLES: titles, REFS: pick_dict(base[REFS], main[REFS], today[REFS])}, said


def row_url(shop, code):
    """The product link of one car in a shop entry, or None."""
    if not isinstance(shop, dict):
        return None
    row = (shop.get('in') or {}).get(code)
    if isinstance(row, list) and len(row) > 1:
        return row[1]
    url = (shop.get('out') or {}).get(code)
    return url if isinstance(url, str) else None


def pick_rules(base, main, today, shops, names):
    """Keep a rule mark only on a row that is still rule-made: today's mark, or main's when main's row was kept."""
    def part(data):
        return {names.get(s, s) if data is not main else s: v for s, v in ((data[TITLES].get('rules') or {}).items())}
    br, mr, tr = (part(d) for d in (base, main, today))
    bs, ms, ts = (part_shops(d, names, main) for d in (base, main, today))
    out = {}
    for s, shop in shops.items():
        if shop.get('ok') is False:
            continue
        marks = {}
        today_marks, main_marks = tr.get(s) or {}, mr.get(s) or {}
        for c in cars(shop):
            url = row_url(shop, c)
            if c in today_marks and row_url(ts.get(s), c) == url:
                marks[c] = today_marks[c]
            elif c in main_marks and row_url(ms.get(s), c) == url:
                marks[c] = main_marks[c]
        if marks:
            out[s] = dict(sorted(marks.items()))
    return out


def part_shops(data, names, main):
    return {names.get(s, s) if data is not main else s: v for s, v in (data[PRICES].get('shops') or {}).items()}


# ---------- run in the newest main, as a process of its own so that it loads the newest main's tools

def load(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def write(path, data, **how):
    with open(path + '.tmp', 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, **how)
    os.replace(path + '.tmp', path)


def merge_files(work):
    sys.path.insert(0, os.path.abspath('tools'))
    import refresh_prices as job
    three = {}
    for name in ('base', 'main', 'today'):
        d = os.path.join(work, name)
        prices = load(os.path.join(d, PRICES))
        if job.retired_codes:
            prices = job.retired_codes.move_all(prices, os.path.join(d, TITLES))
        three[name] = {PRICES: prices, TITLES: load(os.path.join(d, TITLES)), REFS: load(os.path.join(d, REFS))}
    out, said = merge(three['base'], three['main'], three['today'])
    print('\n'.join(said) or 'no edit by hand on main in these files')
    if not any(v.get('ok') for v in out[PRICES]['shops'].values()):
        raise SystemExit('no shop left after the comparison, nothing written')
    small = {'separators': (',', ':')}
    write(TITLES, out[TITLES], **small)
    catalogue = {ln.split('|', 1)[0] for ln in open('catalogue_publish.txt', encoding='utf-8') if ln.strip()}
    job.drop_keys_not_live(out[PRICES], TITLES, catalogue)
    write(PRICES, out[PRICES], **small)
    if out[REFS] != three['main'][REFS]:
        write(REFS, out[REFS], indent=0, sort_keys=True)     # as product_page_reader.py writes it


# ---------- git

def git(*args, text=True):
    return subprocess.run(('git',) + args, check=True, stdout=subprocess.PIPE, text=text).stdout


def blobs(rev):
    return [git('rev-parse', '%s:%s' % (rev, f)).strip() for f in FILES]


def staged():
    git('add', *FILES)
    return subprocess.run(('git', 'diff', '--cached', '--quiet')).returncode != 0


def put_on_main(start, mine, read, script):
    """Leaves HEAD ready to push. Returns False when main already has all of it."""
    git('fetch', 'origin', 'main')
    new = git('rev-parse', 'FETCH_HEAD').strip()
    git('reset', '-q', '--hard', new)
    if blobs(start) == blobs(new):
        git('checkout', '-q', mine, '--', *FILES)
        if not staged():
            return False
        git('commit', '-q', '-m', MESSAGE)
        return True
    print('main changed the price files since this job started (%s to %s)' % (start[:10], new[:10]))
    with tempfile.TemporaryDirectory() as work:
        for f in FILES:
            for name in ('base', 'main', 'today'):
                os.makedirs(os.path.dirname(os.path.join(work, name, f)), exist_ok=True)
            for name, rev in (('base', start), ('main', new)):
                with open(os.path.join(work, name, f), 'wb') as out:
                    out.write(git('show', '%s:%s' % (rev, f), text=False))
            shutil.copyfile(os.path.join(read, f), os.path.join(work, 'today', f))
        subprocess.run((sys.executable, '-B', script, '--merge', work), check=True)
    if not staged():
        return False
    git('commit', '-q', '-m', MESSAGE)
    return True


def save(read):
    def output(changed):
        if os.environ.get('GITHUB_OUTPUT'):
            with open(os.environ['GITHUB_OUTPUT'], 'a', encoding='utf-8') as f:
                f.write('changed=%s\n' % changed)
        print('changed=%s' % changed)

    start = git('rev-parse', 'HEAD').strip()
    if not staged():
        return output('no')
    git('commit', '-q', '-m', MESSAGE)
    mine = git('rev-parse', 'HEAD').strip()
    with tempfile.TemporaryDirectory() as d:
        script = shutil.copy(os.path.abspath(__file__), d)   # the reset below may replace this file
        for n in range(1, TRIES + 1):
            try:
                if not put_on_main(start, mine, read, script):
                    return output('no')
                git('push', 'origin', 'HEAD:main')
                return output('yes')
            except subprocess.CalledProcessError as e:
                print('try %d of %d failed: %s' % (n, TRIES, ' '.join(map(str, e.cmd[:3]))), flush=True)
                if n < TRIES:
                    time.sleep(WAIT * n)
    sys.exit('today\'s read is not saved on main')


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--read')
    ap.add_argument('--merge')
    a = ap.parse_args()
    sys.stdout.reconfigure(line_buffering=True)
    merge_files(a.merge) if a.merge else save(os.path.abspath(a.read))

#!/usr/bin/env python3
"""Save today's shop read on main, also when main changed while the shops were being read (29 Dec 2026).

The step "Commit when something changed" of .github/workflows/refresh-prices.yml runs this:

  python3 tools/save_prices.py --read DIR

DIR holds a copy of the files as the job read them, made by that step before anything else, so the
workflow can keep them when this fails.

  1. Main has not touched the files: today's commit is put on the newest main and pushed, as before.
  2. Main has touched them: three versions are compared shop by shop and car by car: the one the job
     started from, main's and today's. Today's read wins, except where main was edited by hand: a shop,
     a link or a price taken out there stays out, and one put in or corrected there stays. Retired
     numbers are moved in all three first, so a car that moved to its kept number is not taken for one
     removed by hand. Then "drop keys not live" runs. Both steps are the newest main's own.
  3. Main moved between the fetch and the push: all of it again on the newer main, up to TRIES times.
     Never forced.

It ends with an error when the read could not be saved. Test: python3 tools/test_save_prices.py
"""
import argparse
import json
import os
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


def pick_row(key, base, main, today):
    """[price, link, ...]: a link corrected on main stays while today still found the old one."""
    try:
        if main[1] != base[1] and today[1] == base[1]:
            return main
    except (TypeError, IndexError, KeyError):
        pass
    return pick(key, base, main, today)


def pick_variants(key, base, main, today):
    """sp: the list of a car's chase and other versions, told apart by link, tag and name."""
    def keyed(rows):
        return {json.dumps([r[1]] + r[3:5]): r for r in rows}
    try:
        return list(pick_dict(keyed(base), keyed(main), keyed(today), pick_row).values())
    except (TypeError, IndexError):
        return pick(key, base, main, today)


def pick_list(base, main, today):
    gone, new = [x for x in base if x not in main], [x for x in main if x not in base]
    return [x for x in today if x not in gone] + [x for x in new if x not in today]


CARS = {'in': pick_row, 'out': pick, 'sp': pick_variants}


def cars(shop):
    return {c for s in CARS for c in (shop.get(s) or {})}


def pick_shop(name, base, main, today):
    if today == base or (main.get('ok') is False and base.get('ok') is not False):
        return main                                    # not read today, or switched off on main
    if today.get('ok') is False:
        return main if base.get('ok') is False else today

    def field(k, b, m, t):
        if k in CARS and all(isinstance(x, dict) for x in (b, m, t)):
            return pick_dict(b, m, t, CARS[k])
        if k == 'lowconf' and all(isinstance(x, list) for x in (b, m, t)):
            return pick_list(b, m, t)
        return pick(k, b, m, t)
    out = pick_dict(base, main, today, field)
    # a car main took out of the shop altogether does not come back in another list
    gone = cars(base) - cars(main)
    for s in CARS:
        if isinstance(out.get(s), dict):
            out[s] = {c: v for c, v in sorted(out[s].items()) if c not in gone}
    # priced and sold out at once: what today's read says counts
    for c in set(out.get('in') or {}) & set(out.get('out') or {}):
        del out['in' if c in (today.get('out') or {}) else 'out'][c]
    return out


def merge(base, main, today):
    """Each is {file: data}. Returns the same, and the lines that say what of main was kept."""
    said = []
    bs, ms, ts = (d[PRICES].get('shops') or {} for d in (base, main, today))
    shops = pick_dict(bs, ms, ts, pick_shop)
    for s in sorted(set(bs) | set(ms)):
        b, m = bs.get(s), ms.get(s)
        if b == m:
            continue
        if m is None:
            said.append('%s: taken out on main, stays out' % s)
        elif b is None:
            said.append('%s: put in on main, kept' % s)
        elif m.get('ok') is False and b.get('ok') is not False:
            said.append('%s: switched off on main, stays off' % s)
        else:
            n = sum(1 for k in CARS for c in set(b.get(k) or {}) | set(m.get(k) or {})
                    if (b.get(k) or {}).get(c) != (m.get(k) or {}).get(c))
            said.append('%s: edited on main (%d cars), compared car by car' % (s, n))
    prices = dict(today[PRICES], shops=shops)

    bt, mt, tt = (d[TITLES] for d in (base, main, today))
    titles = dict(tt)
    titles['shops'] = pick_dict(bt.get('shops') or {}, mt.get('shops') or {}, tt.get('shops') or {},
                                lambda s, b, m, t: pick_dict(b, m, t))
    titles['stats'] = pick_dict(bt.get('stats') or {}, mt.get('stats') or {}, tt.get('stats') or {})
    for s in list(titles['shops']):
        if s not in shops or shops[s].get('ok') is False:
            del titles['shops'][s]
            titles['stats'].pop(s, None)
            continue
        gone = cars(bs.get(s) or {}) - cars(ms.get(s) or {})
        titles['shops'][s] = {c: v for c, v in titles['shops'][s].items() if c not in gone}
    return {PRICES: prices, TITLES: titles, REFS: pick_dict(base[REFS], main[REFS], today[REFS])}, said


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

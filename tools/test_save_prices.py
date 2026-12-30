#!/usr/bin/env python3
"""python3 tools/test_save_prices.py : the price job saves its read whatever main did meanwhile.

Every case makes small throwaway git repositories in a temporary folder: a "GitHub", the job's checkout
(one commit deep, as actions/checkout makes it) and somebody else's checkout that changes main while the
shops are read. It then runs the real step out of refresh-prices.yml with the real tools. No network.
"""
import copy
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
P, T, R = 'p/prices.json', 'p/shop_titles.json', 'tools/kidbx_refs.json'
CARS = ['OLD1', 'NEW1', 'OLD2', 'NEW2'] + ['CAR%d' % n for n in range(1, 9)]


def shop(day, ins, outs=None, **more):
    return dict({'ok': True, 'checked': day, 'products': 100, 'in': ins, 'out': outs or {}, 'cc': 'GB'}, **more)


BASE = {
    P: {'v': 1, 'updated': '2026-12-28T00:00:00Z', 'shops': {
        'Alpha': shop('2026-12-28', {'CAR1': [10, 'a/1'], 'CAR2': [20, 'a/2'], 'CAR4': [40, 'a/4'], 'OLD1': [5, 'a/old1']},
                      {'CAR3': 'a/3', 'OLD2': 'a/old2'}, sp={'CAR1': [[50, 'a/1c', None, 'chase', 'Chase']]}),
        'Beta': shop('2026-12-28', {'CAR1': [11, 'b/1'], 'CAR5': [15, 'b/5']}),
        'Gamma': shop('2026-12-27', {'CAR6': [16, 'g/6'], 'CAR7': [17, 'g/7']})}},
    T: {'v': 1, 'updated': '2026-12-28T00:00:00Z', 'shops': {
        'Alpha': {'CAR1': ['One', 's1'], 'CAR2': ['Two', 's2'], 'CAR4': ['Four', 's4'], 'OLD1': ['Old one', 'o1']},
        'Beta': {'CAR1': ['One', 'b1'], 'CAR5': ['Five', 'b5']}, 'Gamma': {'CAR6': ['Six', 'g6'], 'CAR7': ['Seven', 'g7']}},
        'stats': {s: {'products': 100, 'matched': 5, 'unmatched': 95} for s in ('Alpha', 'Beta', 'Gamma')}},
    R: {'https://kidbx.example/1': 'M1', 'https://kidbx.example/2': 'M2'}}

# today: Alpha and Beta read, Gamma's turn is tomorrow
TODAY = copy.deepcopy(BASE)
TODAY[P]['updated'] = TODAY[T]['updated'] = '2026-12-29T08:21:00Z'
TODAY[P]['shops']['Alpha'] = shop('2026-12-29', {'CAR1': [9, 'a/1'], 'CAR2': [21, 'a/2'], 'CAR3': [30, 'a/3'], 'OLD1': [4, 'a/old1']},
                                  {'CAR4': 'a/4', 'OLD2': 'a/old2'}, sp={'CAR1': [[55, 'a/1c', None, 'chase', 'Chase']]})
TODAY[P]['shops']['Beta'] = shop('2026-12-29', {'CAR1': [12, 'b/1'], 'CAR5': [14, 'b/5'], 'CAR8': [18, 'b/8']})
TODAY[T]['shops']['Beta']['CAR8'] = ['Eight', 'b8']
TODAY[R]['https://kidbx.example/3'] = 'M3'


def text(name, data):
    if name == R:
        return json.dumps(data, ensure_ascii=False, indent=0, sort_keys=True)
    return json.dumps(data, ensure_ascii=False, separators=(',', ':'))


def put(folder, data):
    for name, d in data.items():
        path = os.path.join(folder, name)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(d if isinstance(d, str) else text(name, d))


def git(folder, *args):
    who = ('-c', 'user.name=Somebody', '-c', 'user.email=somebody@example.com')
    return subprocess.run(('git',) + who + args, cwd=folder, check=True, text=True,
                          stdout=subprocess.PIPE, stderr=subprocess.PIPE).stdout


def step():
    """The shell lines of the real step, and a check that the step after it keeps the files."""
    yml = open(os.path.join(ROOT, '.github/workflows/refresh-prices.yml'), encoding='utf-8').read()
    part = yml.split('- name: Commit when something changed\n')[1]
    lines = part.split('        run: |\n')[1].split('\n\n')[0].split('\n')
    keep = part.split('\n      - ')[1]
    assert "failure() && steps.commit.outcome == 'failure'" in keep and 'upload-artifact' in keep, 'nothing keeps the files'
    assert '${{ runner.temp }}/read' in keep
    assert not re.search(r'git push.*(-f\b|--force|\+HEAD)', yml + open(os.path.join(HERE, 'save_prices.py')).read()), 'forced push'
    return '\n'.join(x[10:] for x in lines)


class Case:
    def __init__(self, today=TODAY, main=None, hook=None, base=BASE):
        self.dir = tempfile.mkdtemp(prefix='save_prices_')
        hub, job, other = (os.path.join(self.dir, x) for x in ('hub.git', 'job', 'other'))
        git(self.dir, 'init', '-q', '--bare', '-b', 'main', hub)
        git(self.dir, 'clone', '-q', hub, other)
        git(other, 'checkout', '-q', '-B', 'main')
        os.makedirs(os.path.join(other, 'tools'))
        for f in os.listdir(HERE):
            if f.endswith('.py') and not f.startswith('test_'):
                shutil.copy(os.path.join(HERE, f), os.path.join(other, 'tools', f))
        put(other, base)
        put(other, {'tools/retired_codes.json': '{}', 'catalogue_publish.txt': ''.join(c + '|x\n' for c in CARS),
                    'index.html': 'APP_URL="p/app-0a.js"', 'p/app-0a.js': ' '.join(CARS)})
        git(other, 'add', '-A')
        git(other, 'commit', '-q', '-m', 'start')
        git(other, 'push', '-q', 'origin', 'main')
        git(self.dir, 'clone', '-q', '--depth', '1', 'file://' + hub, job)
        self.hub, self.job, self.other = hub, job, other
        if main:                                   # somebody changes main while the shops are read
            self.change(main)
        self.before = self.log()
        if hook:
            path = os.path.join(hub, 'hooks', 'pre-receive')
            open(path, 'w').write('#!/bin/sh\nunset GIT_QUARANTINE_PATH GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES\n' + hook % {'dir': self.dir})
            os.chmod(path, 0o755)
        put(job, today)                            # the read
        temp = os.path.join(self.dir, 'temp')
        os.makedirs(temp)
        out = os.path.join(self.dir, 'output')
        t0 = time.time()
        r = subprocess.run(['bash', '-e', '-c', step()], cwd=job, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                           env=dict(os.environ, RUNNER_TEMP=temp, GITHUB_OUTPUT=out, SAVE_PRICES_WAIT='0.05', GIT_CONFIG_GLOBAL='/dev/null'))
        self.seconds, self.code, self.said = time.time() - t0, r.returncode, r.stdout
        self.output = open(out).read().strip() if os.path.exists(out) else ''
        self.kept = os.path.join(temp, 'read')

    def change(self, main):
        put(self.other, main)
        git(self.other, 'add', '-A')
        git(self.other, 'commit', '-q', '-m', 'somebody else')
        git(self.other, 'push', '-q', 'origin', 'main')

    def log(self):
        return git(self.hub, 'log', '--format=%an: %s', 'main').strip().split('\n')

    def text(self, name):
        return git(self.hub, 'show', 'main:' + name)

    def data(self, name):
        return json.loads(self.text(name))

    def saved(self, new=1):
        assert self.code == 0 and self.output == 'changed=yes', self.said
        assert self.log() == ['myMINI164 price refresh: Refresh shop prices'] * new + self.before, self.log()
        return self.data(P)['shops'], self.data(T)['shops']


def edited(change, of=BASE):
    d = copy.deepcopy(of)
    change(d)
    return d


def nothing_read():
    c = Case(today=BASE)
    assert c.code == 0 and c.output == 'changed=no' and c.log() == c.before, c.said
    return c


def main_the_same():
    c = Case()
    c.saved()
    assert all(c.text(n) == text(n, TODAY[n]) for n in (P, T, R)), 'not byte for byte what was read'
    return c


def main_changed_elsewhere():
    c = Case(main={'index.html': 'APP_URL="p/app-0b.js"', 'p/app-0b.js': ' '.join(CARS)})
    c.saved()
    assert all(c.text(n) == text(n, TODAY[n]) for n in (P, T, R)) and 'app-0b' in c.text('index.html')
    return c


def changed_prices():
    def change(d):
        a = d[P]['shops']['Alpha']
        a['in']['CAR1'][0] = 1                                  # a price: today's read is newer
        a['in']['CAR2'] = [20, 'a/2-right']                     # a link put right: stays
        del a['in']['CAR4'], d[T]['shops']['Alpha']['CAR4']     # a wrong match taken out: stays out
        a['sp'] = {}                                            # a wrong chase taken out: stays out
        d[P]['shops']['Gamma']['in']['CAR6'] = [6, 'g/6']       # a shop not read today
        d[P]['shops']['Beta']['in']['CAR2'] = [22, 'b/2']       # a car put in by hand
        d[R]['https://kidbx.example/4'] = 'M4'
        del d[R]['https://kidbx.example/1']
    c = Case(main=edited(change))
    s, t = c.saved()
    assert s['Alpha']['in'] == {'CAR1': [9, 'a/1'], 'CAR2': [20, 'a/2-right'], 'CAR3': [30, 'a/3'], 'OLD1': [4, 'a/old1']}, s['Alpha']
    assert s['Alpha']['out'] == {'OLD2': 'a/old2'} and s['Alpha']['sp'] == {} and s['Alpha']['checked'] == '2026-12-29'
    assert 'CAR4' not in t['Alpha']
    assert s['Gamma']['in']['CAR6'] == [6, 'g/6'] and s['Gamma']['checked'] == '2026-12-27'
    assert s['Beta']['in'] == {'CAR1': [12, 'b/1'], 'CAR2': [22, 'b/2'], 'CAR5': [14, 'b/5'], 'CAR8': [18, 'b/8']}
    assert c.data(P)['updated'] == '2026-12-29T08:21:00Z'
    assert c.data(R) == {'https://kidbx.example/%d' % n: 'M%d' % n for n in (2, 3, 4)}
    assert 'Alpha: changed on main' in c.said
    return c


def retired_pair():
    """What pull request 201 did: the rows moved to the kept number and one car left the catalogue."""
    def change(d):
        a, t = d[P]['shops']['Alpha'], d[T]['shops']['Alpha']
        a['in']['NEW1'] = a['in'].pop('OLD1')
        a['out']['NEW2'] = a['out'].pop('OLD2')
        t['NEW1'] = t.pop('OLD1')
        d['tools/retired_codes.json'] = json.dumps({'OLD1': 'NEW1', 'OLD2': 'NEW2'})
        d['index.html'], d['p/app-0c.js'] = 'APP_URL="p/app-0c.js"', ' '.join(x for x in CARS if x != 'CAR8')
    c = Case(main=edited(change))
    s, t = c.saved()
    assert s['Alpha']['in'] == {'CAR1': [9, 'a/1'], 'CAR2': [21, 'a/2'], 'CAR3': [30, 'a/3'], 'NEW1': [4, 'a/old1']}, s['Alpha']
    assert s['Alpha']['out'] == {'CAR4': 'a/4', 'NEW2': 'a/old2'}
    assert t['Alpha']['NEW1'] == ['Old one', 'o1'] and 'OLD1' not in t['Alpha']
    assert 'CAR8' not in s['Beta']['in'] and 'CAR8' not in t['Beta'], 'drop keys not live did not run on the newest main'
    assert 'no edit by hand' in c.said, 'a retired number was taken for an edit by hand'
    return c


def removed_shop():
    def change(d):
        for x in (d[P]['shops'], d[T]['shops'], d[T]['stats']):
            del x['Beta']
        d[P]['shops']['Delta'] = shop('2026-12-29', {'CAR7': [7, 'd/7']})
    c = Case(main=edited(change))
    s, t = c.saved()
    assert set(s) == {'Alpha', 'Gamma', 'Delta'} and 'Beta' not in t and 'Beta' not in c.data(T)['stats']
    assert s['Alpha'] == TODAY[P]['shops']['Alpha'] and 'Beta: taken out on main, stays out' in c.said
    return c


def shop_switched_off():
    off = {'ok': False, 'why': 'the shop asked us to stop', 'asof': '2026-12-28'}
    c = Case(main=edited(lambda d: d[P]['shops'].update(Beta=off)))
    s, t = c.saved()
    assert s['Beta'] == off and 'Beta' not in t and s['Alpha'] == TODAY[P]['shops']['Alpha']
    return c


# The seven reports on pull request 208 (29 Dec 2026), one case each, and two of the same kind.

OFF = {'ok': False, 'why': 'the shop asked us to stop', 'asof': '2026-12-28'}


def failed(d, shop='Beta', rows=True):
    """What the job writes for a shop it could not read: a shop in pounds loses its rows, the others keep them."""
    old = d[P]['shops'][shop]
    d[P]['shops'][shop] = dict(old, ok=False, stale=True, why='the shop\'s pages did not all come back (timed out)') if rows \
        else {'ok': False, 'why': 'the crawl failed (HTTP 503)', 'asof': old['checked'], 'cc': 'GB'}
    d[T]['shops'].pop(shop), d[T]['stats'].pop(shop)


def report_1_switched_off_while_failing():
    for rows in (True, False):
        base = edited(lambda d: failed(d, rows=rows))
        c = Case(base=base, main=edited(lambda d: d[P]['shops'].update(Beta=OFF), base))
        s, t = c.saved()
        assert s['Beta'] == OFF and 'Beta' not in t and 'Beta' not in c.data(T)['stats'], s['Beta']
        assert 'Beta: switched off on main' in c.said, c.said
    return c


def report_2_not_read_today():
    def change(d):
        d[P]['shops']['Beta']['in'].update(CAR1=[13, 'b/1-right'], CAR5=[16, 'b/5'])
    for rows in (True, False):
        c = Case(today=edited(lambda d: failed(d, rows=rows), TODAY if not rows else BASE), main=edited(change))
        s, t = c.saved()
        assert s['Beta']['in'] == {'CAR1': [13, 'b/1-right'], 'CAR5': [16, 'b/5']}, s['Beta']
        assert s['Beta']['ok'] is False and s['Beta']['stale'] and s['Beta']['checked'] == '2026-12-28' and s['Beta']['why']
        assert 'Beta' not in t
    # main has a newer good read of it: nothing to mark
    def newer(d):
        d[P]['shops']['Beta'].update(checked='2026-12-29', **{'in': {'CAR1': [13, 'b/1']}})
        d[T]['shops']['Beta'] = {'CAR1': ['One', 'b1']}
    c = Case(today=edited(failed, TODAY), main=edited(newer))
    s, t = c.saved()
    assert s['Beta'] == edited(newer)[P]['shops']['Beta'] and t['Beta'] == {'CAR1': ['One', 'b1']}, s['Beta']
    return c


def report_3_no_longer_listed():
    def change(d):
        a = d[P]['shops']['Alpha']
        a['in']['CAR2'][0] = 19                                 # only the price: gone with today's read
        a['in']['CAR4'] = [44, 'a/4-right']                     # the link put right: today read the wrong page
        a['sp']['CAR1'][0][0] = 49
        d[T]['shops']['Alpha']['CAR2'] = ['Two, tidied', 's2']
    def read(d):
        a = d[P]['shops']['Alpha']
        del a['in']['CAR2'], a['out']['CAR4'], a['sp'], d[T]['shops']['Alpha']['CAR2']
    c = Case(today=edited(read, TODAY), main=edited(change))
    s, t = c.saved()
    assert s['Alpha']['in'] == {'CAR1': [9, 'a/1'], 'CAR3': [30, 'a/3'], 'CAR4': [44, 'a/4-right'], 'OLD1': [4, 'a/old1']}, s['Alpha']
    assert not s['Alpha'].get('sp') and 'CAR2' not in t['Alpha'], (s['Alpha'], t['Alpha'])
    return c


def report_4_same_price_found_again():
    def change(d):
        d[P]['shops']['Alpha']['in']['CAR1'][0] = 1
        d[P]['shops']['Alpha']['sp']['CAR1'][0][0] = 2
    def read(d):
        d[P]['shops']['Alpha']['in']['CAR1'][0] = 10
        d[P]['shops']['Alpha']['sp']['CAR1'][0][0] = 50
    c = Case(today=edited(read, TODAY), main=edited(change))
    s, t = c.saved()
    assert s['Alpha']['in']['CAR1'] == [10, 'a/1'] and s['Alpha']['sp']['CAR1'][0][0] == 50, s['Alpha']
    return c


def report_5_link_put_right():
    """Not a fault: today's price was read at the old link, so it is not the price of the right one."""
    def change(d):
        d[P]['shops']['Alpha']['in'].update(CAR1=[70, 'a/1-right'], CAR2=[20, 'a/2-right'])
    def read(d):
        d[P]['shops']['Alpha']['in']['CAR2'] = [21, 'a/2-right']   # today found the right link itself
    c = Case(today=edited(read, TODAY), main=edited(change))
    s, t = c.saved()
    assert s['Alpha']['in']['CAR1'] == [70, 'a/1-right'] and s['Alpha']['in']['CAR2'] == [21, 'a/2-right'], s['Alpha']
    return c


def report_6_failed_read_on_main():
    for rows in (True, False):
        c = Case(main=edited(lambda d: failed(d, rows=rows)))
        s, t = c.saved()
        assert s['Beta'] == TODAY[P]['shops']['Beta'], s['Beta']
        assert t['Beta'] == TODAY[T]['shops']['Beta'] and 'Beta' in c.data(T)['stats']
        assert 'switched off' not in c.said, c.said
    return c


def report_7_shop_renamed():
    def change(d):
        for x in (d[P]['shops'], d[T]['shops'], d[T]['stats']):
            x['Beta Models'] = x.pop('Beta')
        d[P]['shops']['Beta Models']['in']['CAR5'] = [15, 'b/5-right']
    c = Case(main=edited(change))
    s, t = c.saved()
    assert 'Beta' not in s and 'Beta' not in t and s['Beta Models']['checked'] == '2026-12-29', s
    assert s['Beta Models']['in'] == {'CAR1': [12, 'b/1'], 'CAR5': [15, 'b/5-right'], 'CAR8': [18, 'b/8']}, s['Beta Models']
    assert 'CAR8' in t['Beta Models'] and 'Beta Models' in c.data(T)['stats'] and 'renamed' in c.said
    return c


def report_8_link_put_right_other_stock():
    """A stated limit, not a fault: main put a link right and today's read, made at the old link, says the
    opposite of main about stock. Main's row stays whole. What today saw is the old page, which main has
    just said is not the car's page (often the old listing is the sold-out one and the new one sells)."""
    def change(d):
        a = d[P]['shops']['Alpha']
        a['out']['CAR3'] = 'a/3-right'                 # sold out, link put right; today finds a/3 in stock
        a['in']['CAR4'] = [40, 'a/4-right']            # in stock, link put right; today finds a/4 sold out
    c = Case(main=edited(change))
    s, t = c.saved()
    a = s['Alpha']
    assert a['out'].get('CAR3') == 'a/3-right' and 'CAR3' not in a['in'], a
    assert a['in'].get('CAR4') == [40, 'a/4-right'] and 'CAR4' not in a['out'], a
    # the same two cars when today's read already used the right link: today's read says which it is
    def read(d):
        a = d[P]['shops']['Alpha']
        a['in']['CAR3'], a['out']['CAR4'] = [30, 'a/3-right'], 'a/4-right'
    c2 = Case(today=edited(read, TODAY), main=edited(change))
    a = c2.saved()[0]['Alpha']
    shutil.rmtree(c2.dir)
    assert a['in'].get('CAR3') == [30, 'a/3-right'] and a['out'].get('CAR4') == 'a/4-right', a
    assert 'CAR3' not in a['out'] and 'CAR4' not in a['in'], a
    return c


def report_9_read_again_the_same_day():
    """A stated limit: the job started from files already dated today, read Alpha again and found exactly
    the same, and main changed one of its prices by hand meanwhile. The files cannot tell this from a
    shop that was not read, so main's price stays until the next read that finds anything different."""
    def today_already(d):
        d[P]['shops']['Alpha']['checked'] = '2026-12-29'
    base = edited(today_already)
    def read(d):
        d[P]['updated'] = d[T]['updated'] = '2026-12-29T20:21:00Z'
        d[P]['shops']['Beta'] = copy.deepcopy(TODAY[P]['shops']['Beta'])
        d[T]['shops']['Beta'] = copy.deepcopy(TODAY[T]['shops']['Beta'])
    def change(d):
        d[P]['shops']['Alpha']['in']['CAR1'][0] = 1
    c = Case(base=base, today=edited(read, base), main=edited(change, base))
    s, t = c.saved()
    assert s['Alpha']['in']['CAR1'] == [1, 'a/1'] and s['Alpha']['checked'] == '2026-12-29', s['Alpha']
    assert s['Beta'] == TODAY[P]['shops']['Beta'], s['Beta']
    # as soon as the read differs in anything in that shop, it is known to be read, and its prices win
    def read2(d):
        read(d)
        d[P]['shops']['Alpha']['in']['CAR2'][0] = 22
    c2 = Case(base=base, today=edited(read2, base), main=edited(change, base))
    a = c2.saved()[0]['Alpha']
    shutil.rmtree(c2.dir)
    assert a['in']['CAR1'] == [10, 'a/1'] and a['in']['CAR2'] == [22, 'a/2'], a
    return c


def sold_out_or_back_on_main():
    """Main moved a car between priced and sold out: today's read says which it is."""
    def change(d):
        a = d[P]['shops']['Alpha']
        a['out']['CAR1'] = a['in'].pop('CAR1')[1]
        a['in']['OLD2'] = [7, a['out'].pop('OLD2')]
    c = Case(main=edited(change))
    s, t = c.saved()
    assert s['Alpha'] == TODAY[P]['shops']['Alpha'], s['Alpha']
    return c


MOVE = '''n=$(cat %(dir)s/count 2>/dev/null || echo 0)
[ "$n" -ge 2 ] && exit 0
[ -f %(dir)s/busy ] && exit 0
touch %(dir)s/busy; echo $((n+1)) > %(dir)s/count
cd %(dir)s/other && unset GIT_DIR && sed -i.bak "s/\\[1[0-9.]*,\\"a\\/1\\"/[1$n,\\"a\\/1\\"/" p/prices.json && rm p/prices.json.bak
date > moved$n.txt; git add -A && git -c user.name=Somebody -c user.email=s@example.com commit -q -m "somebody else" && git push -q origin main
rm %(dir)s/busy; exit 0
'''


def refused_push():
    """Main moves between the fetch and the push, twice. The first time only another file changes, then a price."""
    c = Case(hook=MOVE)
    assert c.code == 0 and c.output == 'changed=yes', c.said
    log = c.log()
    assert log == ['myMINI164 price refresh: Refresh shop prices'] + ['Somebody: somebody else'] * 2 + c.before, log
    assert c.said.count('failed: git push') == 2 and 'main changed the price files' in c.said, c.said
    assert c.data(P)['shops']['Alpha'] == TODAY[P]['shops']['Alpha'] and c.text('moved1.txt')
    return c


def never_saved(**how):
    c = Case(**how)
    assert c.code != 0 and c.output == '' and c.log() == c.before, c.said
    for n in (P, T, R):
        assert open(os.path.join(c.kept, n), encoding='utf-8').read() == text(n, TODAY[n]), 'the read is not kept: ' + n
    assert len(open(os.path.join(c.kept, 'started_from.txt')).read().strip()) == 40
    assert c.said.count('failed:') == 5, c.said
    return c


def always_refused():
    return never_saved(hook='echo refused; exit 1\n')


def main_is_damaged():
    return never_saved(main={P: '{"v":1,"shops":{"Al'})


def rules_record_matches_after_main_keeps_a_rule_row():
    """Main put a rule-made row's link right, and today's read dropped that row.
    The merge keeps main's row, so the rules record must still mark it, or the row must go.
    On b33298a85 the rules record is taken whole from today's read (save_prices.py line 209)."""
    import save_prices as sp

    def shop(day, ins):
        return {'ok': True, 'checked': day, 'products': 100, 'in': ins, 'out': {}}

    base = {
        P: {'v': 1, 'shops': {'Alpha': shop('2026-12-28', {
            '76FE005': [9.99, 'https://a.test/products/escort'],
            'S8454': [9.99, 'https://a.test/products/exact']})}},
        T: {'v': 1, 'shops': {'Alpha': {'76FE005': ['Ford Escort', 'OXF76FE005'], 'S8454': ['Porsche', 'S8454']}},
            'stats': {}, 'rules': {'Alpha': {'76FE005': 'D'}}},
        R: {},
    }
    main = copy.deepcopy(base)
    main[P]['shops']['Alpha']['in']['76FE005'] = [9.99, 'https://a.test/products/escort-right']
    today = copy.deepcopy(base)
    today[P]['shops']['Alpha'] = shop('2026-12-29', {'S8454': [9.99, 'https://a.test/products/exact']})
    today[T]['shops']['Alpha'] = {'S8454': ['Porsche', 'S8454']}
    today[T]['rules'] = {}
    out, said = sp.merge(base, main, today)
    kept = out[P]['shops']['Alpha']['in']
    marked = (out[T].get('rules') or {}).get('Alpha') or {}
    assert '76FE005' not in kept or '76FE005' in marked, (
        'main kept the rule-made row 76FE005, but the rules record lost its mark: prices %r, rules %r'
        % (kept, out[T].get('rules')))
    return type('C', (), {'seconds': 0})()


def main():
    bad = []
    for case in (nothing_read, main_the_same, main_changed_elsewhere, changed_prices, retired_pair, removed_shop,
                 shop_switched_off, report_1_switched_off_while_failing, report_2_not_read_today, report_3_no_longer_listed,
                 report_4_same_price_found_again, report_5_link_put_right, report_6_failed_read_on_main, report_7_shop_renamed,
                 report_8_link_put_right_other_stock, report_9_read_again_the_same_day,
                 sold_out_or_back_on_main, refused_push, always_refused, main_is_damaged,
                 rules_record_matches_after_main_keeps_a_rule_row):
        if '-k' in sys.argv:                       # go on after a failure, to list them all
            try:
                c = case()
            except AssertionError as e:
                print('BAD %s: %s' % (case.__name__, str(e)[:300]))
                bad.append(case.__name__)
                continue
        else:
            c = case()
        print('ok  %-24s %.1f s' % (case.__name__.replace('_', ' '), c.seconds))
        if '-v' in sys.argv:
            print(c.said)
        if getattr(c, 'dir', None):
            shutil.rmtree(c.dir)
    if bad:
        sys.exit('%d failed' % len(bad))
    print('saving the prices: all tests passed')


if __name__ == '__main__':
    main()

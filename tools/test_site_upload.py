#!/usr/bin/env python3
"""python3 tools/test_site_upload.py : the site publishes every address that is used, or not at all.

It makes small throwaway git repositories with the real pages of this repository, a small application and
a history of builds, and runs tools/site_upload.py in a checkout one commit deep, as the workflow does.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import site_upload as U

PAGES = ('404.html', 'contact.html', 'delete-account.html', 'privacy.html', 'terms.html', 'pay/index.html', 'pricing/index.html',
         'refund/index.html', 'refunds/index.html', 'values/index.html', 'robots.txt', 'sitemap.xml', 'p/mini164.webmanifest')
DAY = 86400


def build(n):
    return 'p/app-%012x.js' % n


def index(n):
    page = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    a = page.index('<script>var APP_URL=')
    b = page.index('</script>', a)
    return page[:a] + '<script>var APP_URL="%s";var DETAIL_DIR="p/d/",DETAIL_BLOCKS=2;var CORE_URL="p/core-00000000000c.js"' % build(n) + page[b:]


def put(root, files):
    for name, text in files.items():
        path = os.path.join(root, name)
        os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
        if text is None:
            os.remove(path)
        else:
            open(path, 'w', encoding='utf-8').write(text)


class Site:
    def __init__(self, ages=(0,), **change):
        """ages: how many days ago each build went live, oldest first. The last one is the build of today."""
        self.dir = tempfile.mkdtemp(prefix='site_upload_')
        src, self.job = os.path.join(self.dir, 'src'), os.path.join(self.dir, 'job')
        os.makedirs(src)
        subprocess.run(['git', 'init', '-q', '-b', 'main', src], check=True)
        put(src, {f: open(os.path.join(ROOT, f), encoding='utf-8').read() for f in PAGES})
        put(src, {f: '{}' for f in U.ASKED if f.startswith('p/')})
        put(src, {'p/d/0.json': '{}', 'p/d/1.json': '{}', 'p/catalogue-app.json': '[]', 'p/catalogue-app.extras.json': '{}',
                  'p/i/A.webp': 'a', 'p/i/A.22.webp': 'a', 'p/core-00000000000c.js': 'fetch("p/prices.json")',
                  'p/i.manifest.json': '{}', 'p/mercari_sold.json': '{}', 'CNAME': 'mymini164.com', '_headers': '', '.nojekyll': '',
                  'googleff2b890fa974f3ac.html': 'x', 'README.md': 'x', 'catalogue_publish.txt': 'x', 'builder/src/index.html': 'x',
                  'handover/a.html': 'x', 'tools/a.py': 'x', 'supabase/a.sql': 'x', '.github/a.yml': 'x'})
        put(src, {'p/mini164-%s' % f: 'x' for f in ('icon-512.png', 'icon-192.png', 'icon-180.png', 'favicon.svg', 'favicon-32.png')})
        now = time.time()
        for n, age in enumerate(ages, 1):
            put(src, {'index.html': index(n), build(n): 'var P="p/i/";fetch("p/extra.json?v=1");h="<a href=\\"./terms.html\\">"',
                      'p/catalogue-app.meta.json': json.dumps({'file': 'p/catalogue-app.json', 'extras_file': 'p/catalogue-app.extras.json', 'bundle': build(n)})})
            if n == len(ages):
                put(src, change.get('change', {}))
            self.commit(src, now - age * DAY)
        subprocess.run(['git', 'clone', '-q', '--depth', '1', 'file://' + src, self.job], check=True)
        r = subprocess.run([sys.executable, os.path.join(HERE, 'site_upload.py'), '--out', '_site', '--builds', change.get('builds', 'all')],
                           cwd=self.job, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        self.code, self.said = r.returncode, r.stdout
        out = os.path.join(self.job, '_site')
        self.files = {os.path.relpath(os.path.join(d, f), out) for d, _, fs in os.walk(out) for f in fs}

    def commit(self, src, t):
        subprocess.run(['git', 'add', '-A'], cwd=src, check=True)
        subprocess.run(['git', '-c', 'user.name=x', '-c', 'user.email=x@example.com', 'commit', '-q', '-m', 'x'], cwd=src, check=True,
                       env=dict(os.environ, GIT_COMMITTER_DATE='%d +0000' % t, GIT_AUTHOR_DATE='%d +0000' % t))

    def builds(self):
        assert self.code == 0, self.said
        return sorted(f for f in self.files if f.startswith('p/app-'))


def main():
    done = []

    def site(**how):
        s = Site(**how)
        done.append(s)
        return s
    # everything used is there, nothing else
    s = site()
    assert s.code == 0 and 'every used address is there' in s.said, s.said
    top = {f.split('/')[0] for f in s.files}
    assert not top & {'builder', 'handover', 'tools', 'supabase', '.github', '.git', 'README.md', 'catalogue_publish.txt'}, top
    assert {'index.html', 'pay/index.html', 'refund/index.html', 'CNAME', '_headers', '.nojekyll', 'googleff2b890fa974f3ac.html',
            'p/shop_titles.json', 'p/i/A.22.webp', 'p/d/1.json'} <= s.files
    assert not s.files & set(U.P_NOT_SERVED)
    print('ok  only what is used is published')

    # a used address that is missing stops the publishing, and is named
    for gone in ('p/shop_titles.json', 'p/extra.json', 'p/d/1.json', 'p/core-00000000000c.js', 'p/mini164-icon-192.png', 'terms.html',
                 'values/index.html', 'p/catalogue-app.extras.json', build(1), 'sitemap.xml'):
        s = site(change={gone: None})
        assert s.code != 0 and 'NOT PUBLISHED' in s.said and gone + ' (asked for by' in s.said, (gone, s.said)
    for page, text, want in (('contact.html', '<a href="./new-page/">', 'new-page/index.html'), (build(1), 'fetch("p/new.json?v=2")', 'p/new.json'),
                             ('sitemap.xml', '<loc>https://mymini164.com/about.html</loc>', 'about.html')):
        s = site(change={page: text})
        assert s.code != 0 and want in s.said, s.said
    s = site(change={'p/i/A.webp': None, 'p/i/A.22.webp': None})
    assert s.code != 0 and 'pictures' in s.said, s.said
    print('ok  a missing address stops it, 14 trials')

    # a new page is published without touching the script
    s = site(change={'about.html': 'x', 'help/index.html': 'x', '.well-known/assetlinks.json': '[]'})
    assert {'about.html', 'help/index.html', '.well-known/assetlinks.json'} <= s.files
    print('ok  a new page is published by itself')

    # old builds. Live from: 1 thirty days ago, 2 ten days ago, 3 two days ago, 4 one hour ago
    ages = (30, 10, 2, 0.04)
    assert site(ages=ages).builds() == [build(n) for n in (1, 2, 3, 4)], 'all'
    assert site(ages=ages, builds='1').builds() == [build(3), build(4)], 'build 3 was live until an hour ago'
    assert site(ages=ages, builds='7').builds() == [build(2), build(3), build(4)], 'build 2 was live until two days ago'
    assert site(ages=ages, builds='0').builds() == [build(4)]
    assert site(ages=(30,), builds='3').builds() == [build(1)], 'the build of today is old'
    print('ok  old builds: all, or those live in the last days')

    yml = open(os.path.join(ROOT, '.github/workflows/pages.yml'), encoding='utf-8').read()
    assert 'python3 tools/site_upload.py --out _site ' in yml and "path: '_site'" in yml and "path: '.'" not in yml
    assert yml.index('site_upload.py') < yml.index('upload-pages-artifact') < yml.index('actions/deploy-pages')
    print('ok  the workflow uploads what was checked')
    for s in done:
        shutil.rmtree(s.dir)
    print('the upload of the site: all tests passed')


if __name__ == '__main__':
    main()

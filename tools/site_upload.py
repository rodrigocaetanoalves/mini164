#!/usr/bin/env python3
"""Choose what the website publishes, and refuse to publish when a used address is missing (29 Dec 2026).

  python3 tools/site_upload.py --out _site [--builds all|DAYS]

.github/workflows/pages.yml runs this before it uploads. It puts only the files somebody asks for in _site:
the pages, robots.txt and the like, and p/. The builder, handover, tools, supabase and catalogue_publish.txt
stay in the repository only. Then it reads the page, the application and the other pages, lists every address
of our own they ask for, adds the ones the apps and the server functions ask for (ASKED), and stops with an
error if one is not there. The site then stays as it was.

--builds: how many old p/app-*.js the site still serves. all: every one in the repository. A number: today's,
and each one that was live at any moment in the last so many days, for pages that are still open on it.
Nothing is ever removed from the repository.

Test: python3 tools/test_site_upload.py
"""
import argparse
import fnmatch
import json
import os
import posixpath
import re
import subprocess
import sys
import time

# fnmatch, where * also matches a slash
SERVED = ('*.html', 'robots.txt', 'sitemap.xml', 'CNAME', '_headers', '.nojekyll', '.well-known/*', 'p/*')
FOLDERS_NOT_SERVED = ('builder/', 'handover/', 'supabase/', 'tools/', '.github/')
# in p/ for the builder and the daily jobs, asked for by no page, app or function
P_NOT_SERVED = ('p/i.manifest.json', 'p/mercari_sold.json', 'p/mercari_rotation.json')
BUILDS = ('p/app-*.js', 'p/core-*.js')

# Addresses that are not written in any page here. Who asks for them:
ASKED = {
    'p/shop_titles.json': 'the server function price-capture',
    'p/prices.json': 'price-capture, the page and both apps',
    'p/catalogue-app.meta.json': 'both apps',
    'p/large.json': 'both apps and the page',
    'p/extra.json': 'both apps and the page',
    'p/rarity.json': 'both apps and the page',
    'p/version_images.json': 'the page',
    'p/market_history.json': 'the page',
    'p/d/dicts.json': 'both apps and the page',
    'pay/index.html': 'Paddle and create-checkout-session (/pay?_ptxn=...)',
    'pricing/index.html': 'the apps, Paddle',
    'refunds/index.html': 'the apps, Paddle',
    'refund/index.html': 'the old address of refunds',
    'values/index.html': 'both apps',
    'privacy.html': 'both apps, Apple and Google',
    'terms.html': 'both apps, Apple and Google',
    'contact.html': 'the apps',
    'delete-account.html': 'Google Play',
    '404.html': 'GitHub Pages',
    'robots.txt': 'search engines',
    'sitemap.xml': 'search engines',
    'googleff2b890fa974f3ac.html': 'Google Search Console',
}
OWN = re.compile(r'^https?://(?:www\.)?mymini164\.com(?=/|$)')


def git(*args):
    return subprocess.run(('git',) + args, check=True, stdout=subprocess.PIPE).stdout.decode('utf-8', 'replace')


def is_served(path):
    if path.startswith(FOLDERS_NOT_SERVED) or path in P_NOT_SERVED:
        return False
    return any(fnmatch.fnmatchcase(path, p) for p in SERVED)


def is_build(path):
    return any(fnmatch.fnmatchcase(path, p) for p in BUILDS)


def builds_in(page):
    return set(re.findall(r'\b(?:APP|CORE)_URL\s*=\s*"(p/(?:app|core)-[0-9a-f]+\.js)"', page))


def live_builds(days, now=None):
    """The builds index.html named at any moment in the last `days` days, from main's own history."""
    since = int((now or time.time()) - days * 86400)
    # the workflow's checkout is one commit deep: go back until a commit from before the period is in it,
    # because the build of that commit was still live when the period began
    while (git('rev-parse', '--is-shallow-repository').strip() == 'true'
           and int(git('log', '--first-parent', '--format=%ct').split()[-1]) >= since):
        git('fetch', '-q', '--filter=blob:none', '--deepen=100', 'origin')
    found, until = set(), None
    for line in git('log', '--first-parent', '--format=%H %ct', '--', 'index.html').split('\n'):
        if not line:
            continue
        sha, t = line.split()
        if until is not None and until < since:
            break
        found |= builds_in(git('show', sha + ':index.html'))
        until = int(t)
    return found


def choose(files, builds):
    keep = [f for f in files if is_served(f)]
    if builds != 'all':
        with open('index.html', encoding='utf-8') as f:
            live = builds_in(f.read()) | live_builds(float(builds))
        keep = [f for f in keep if not is_build(f) or f in live]
    return keep


# ---------- the addresses that are asked for

def own_path(address, page):
    """The file an address on this page asks for, or None when it is not one of ours."""
    a = OWN.sub('', address.strip()) or '/'
    if re.match(r'[a-z][a-z0-9+.-]*:|//|#|\?', a, re.I):
        return None
    a = re.split(r'[?#]', a)[0]
    full = a.lstrip('/') if a.startswith('/') else posixpath.join(posixpath.dirname(page), a)
    path = posixpath.normpath(full) if full else '.'
    if path.startswith('..'):
        return None
    last = posixpath.basename(path)
    return posixpath.normpath(posixpath.join(path, 'index.html')) if a.endswith('/') or path == '.' or '.' not in last else path


def read(root, path):
    with open(os.path.join(root, path), encoding='utf-8', errors='replace') as f:
        return f.read()


def asked(root):
    """{file: who asks for it}, read from what is about to be published."""
    out = dict(ASKED)

    def add(path, who):
        if path:
            out.setdefault(path, who)
    pages = [f for f in os.listdir(root) if f.endswith('.html')]
    pages += [d + '/index.html' for d in os.listdir(root) if os.path.isfile(os.path.join(root, d, 'index.html'))]
    code = []
    for page in pages:
        text = read(root, page)
        for a in re.findall(r'<(?:a|link|script|img|source|iframe|form)\b[^>]*?\b(?:href|src|action)=["\']([^"\'<>{}+]+)["\']', text):
            add(own_path(a, page), page)
        for a in re.findall(r'<meta\b[^>]*?\bcontent=["\'](https?://[^"\']+)["\']', text):
            if OWN.match(a):
                add(own_path(a, page), page)
        for a in re.findall(r'\burl=(/[^"\']+)["\']', text):
            add(own_path(a, page), page)
        code.append((page, text))
    index = read(root, 'index.html')
    for b in sorted(builds_in(index)):
        add(b, 'index.html')
        if os.path.exists(os.path.join(root, b)):
            code.append((b, read(root, b)))
    if not builds_in(index):
        raise SystemExit('index.html names no build (APP_URL)')
    for name, text in code:                                  # "p/prices.json", "./p/market_history.json", "./pricing/"
        for a in re.findall(r'["\'`]((?:\./|/)?p/[A-Za-z0-9_./-]+\.[a-z0-9]{2,12})(?:\?[^"\'`]*)?["\'`]', text):
            add(own_path(a, 'index.html'), name)
        for a in re.findall(r'href=\\["\'](\./[a-z-]+(?:\.html|/))\\["\']', text):
            add(own_path(a, 'index.html'), name)
    n = re.search(r'\bDETAIL_BLOCKS\s*=\s*(\d+)', index)
    for i in range(int(n.group(1)) if n else 0):
        add('p/d/%d.json' % i, 'the car details, page and apps')
    if os.path.exists(os.path.join(root, 'sitemap.xml')):
        for a in re.findall(r'<loc>([^<]+)</loc>', read(root, 'sitemap.xml')):
            add(own_path(a, 'sitemap.xml'), 'sitemap.xml')
    for f in ('p/mini164.webmanifest', 'p/catalogue-app.meta.json'):
        if os.path.exists(os.path.join(root, f)):
            d = json.loads(read(root, f))
            for icon in d.get('icons', []):
                add(own_path(icon['src'], f), f)
            for k in ('file', 'extras_file', 'bundle'):
                add(d.get(k), f)
    return out


def missing(root, files):
    gone = ['%s (asked for by %s)' % (p, who) for p, who in sorted(asked(root).items())
            if not os.path.isfile(os.path.join(root, p))]
    pictures = [f for f in files if f.startswith('p/i/') and not os.path.isfile(os.path.join(root, f))]
    if pictures or not any(f.startswith('p/i/') for f in files):
        gone.append('pictures: %d missing, for example %s' % (len(pictures), pictures[:3]))
    return gone


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', required=True)
    ap.add_argument('--builds', default='all')
    a = ap.parse_args()
    if os.path.exists(a.out):
        sys.exit('%s is there already' % a.out)
    files = [f for f in git('ls-files', '-z').split('\0') if f]
    size = {f: os.path.getsize(f) for f in files if os.path.isfile(f)}
    keep = [f for f in choose(files, a.builds) if f in size]
    for f in keep:
        to = os.path.join(a.out, f)
        os.makedirs(os.path.dirname(to), exist_ok=True)
        os.link(f, to)                                       # the same file under a second name: takes no room or time
    mb = lambda names: sum(size[f] for f in names) / 1e6
    builds = [f for f in keep if is_build(f)]
    print('published: %d files, %.0f MB, of them %d builds, %.0f MB' % (len(keep), mb(keep), len(builds), mb(builds)))
    kept = set(keep)
    rest = [f for f in size if f not in kept]
    print('stays in the repository only: %d files, %.0f MB' % (len(rest), mb(rest)))
    odd = [f for f in rest if not f.startswith(FOLDERS_NOT_SERVED) and not is_build(f)]
    print('  outside the folders %s: %s' % (' '.join(FOLDERS_NOT_SERVED), ' '.join(odd)))
    gone = missing(a.out, files)
    if gone:
        sys.exit('NOT PUBLISHED, these addresses are used and would be missing:\n  ' + '\n  '.join(gone))
    print('every used address is there: %d checked, and all the pictures' % len(asked(a.out)))


if __name__ == '__main__':
    main()

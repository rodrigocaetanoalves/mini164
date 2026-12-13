#!/usr/bin/env python3
"""Compare a scratch build with the live checkout.

Usage:
  python3 builder/diff_live.py /tmp/m164-rebuild

Exit 0 when every file the builder writes matches the same path in the
checkout. Photographs under p/i and old bundles are not expected in the
scratch folder unless you passed --link-photos to the build. Those are
reported as left in the checkout, not as failures.
"""
import filecmp
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib

SKIP_PREFIXES = (
    'p/i/',
    'p/app-',
)
OWNED_ROOTS = (
    'index.html',
    'catalogue_publish.txt',
    '404.html',
    'contact.html',
    'privacy.html',
    'terms.html',
    'robots.txt',
    'sitemap.xml',
    'CNAME',
    '_headers',
    '.nojekyll',
)


def rel_files(root):
    found = []
    for dirpath, _dirs, files in os.walk(root):
        for name in files:
            full = os.path.join(dirpath, name)
            rel = os.path.relpath(full, root).replace(os.sep, '/')
            found.append(rel)
    return found


def main():
    if len(sys.argv) != 2:
        lib.die('usage: python3 builder/diff_live.py <scratch folder>')
    scratch = os.path.abspath(sys.argv[1])
    repo = lib.REPO
    if not os.path.isdir(scratch):
        lib.die('scratch folder does not exist: ' + scratch)

    built = rel_files(scratch)
    mismatches = []
    missing_live = []
    seen = set()
    for rel in sorted(built):
        if rel.startswith('p/i/') or rel in seen:
            continue
        seen.add(rel)
        live = os.path.join(repo, rel)
        got = os.path.join(scratch, rel)
        if not os.path.isfile(live):
            missing_live.append(rel)
            continue
        if not filecmp.cmp(got, live, shallow=False):
            mismatches.append(rel)

    index = open(os.path.join(scratch, 'index.html'), encoding='utf-8').read()
    import re
    found = re.search(r'var APP_URL="p/(app-[0-9a-f]+\.js)"', index)
    if not found:
        lib.die('scratch index.html has no APP_URL')
    bundle = 'p/' + found.group(1)
    bundle_note = 'bundle name matches and the bytes match'
    if not os.path.isfile(os.path.join(scratch, bundle)):
        mismatches.append(bundle + ' (named by index.html but not written)')
    elif not os.path.isfile(os.path.join(repo, bundle)):
        bundle_note = 'bundle %s is not in the checkout, so the hash differs from live' % bundle
        if bundle not in missing_live:
            missing_live.append(bundle)
    elif not filecmp.cmp(os.path.join(scratch, bundle), os.path.join(repo, bundle), shallow=False):
        if bundle not in mismatches:
            mismatches.append(bundle)

    only_live = []
    for rel in ('index.html', 'catalogue_publish.txt'):
        if rel not in built:
            only_live.append(rel + ' (builder did not write it)')
    live_detail = lib.numeric_shards(os.path.join(repo, 'p', 'd'))
    scratch_detail = lib.numeric_shards(os.path.join(scratch, 'p', 'd'))
    if live_detail != scratch_detail:
        mismatches.append('p/d shard numbers %s vs live %s' % (scratch_detail[-3:], live_detail[-3:]))

    print('scratch %s' % scratch)
    print('checkout %s' % repo)
    print('files compared: %d' % (len(built) - sum(1 for r in built if r.startswith('p/i/'))))
    print(bundle_note)
    if mismatches:
        print('DIFFERENT (%d):' % len(mismatches))
        for rel in mismatches:
            print('  ' + rel)
    else:
        print('every compared file matches the checkout byte for byte')
    if missing_live:
        print('in the scratch build but not in the checkout (%d):' % len(missing_live))
        for rel in missing_live:
            print('  ' + rel)
    print('not compared, and left as they are in the checkout:')
    print('  p/i/*.webp photographs (the images index is compared)')
    print('  older p/app-*.js bundles other than %s' % bundle)
    print('  handover/, tools/, .github/, README.md, builder/')
    extra_missing = [rel for rel in missing_live if rel != bundle]
    if mismatches or extra_missing:
        sys.exit(1)
    if missing_live == [bundle]:
        print('only difference: the bundle hash name')


if __name__ == '__main__':
    main()

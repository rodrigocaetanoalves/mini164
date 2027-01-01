#!/usr/bin/env python3
"""Build the myMINI164 site from builder/src into a scratch folder.

Does not edit the live checkout. Does not call GitHub or Supabase.
Does not need a key. The page's publishable key already lives in the shell
source, because the live page ships it. The service role key belongs only in
the GitHub secret SUPABASE_SERVICE_KEY and is not read here.

Usage:
  python3 builder/hosted.py --out /tmp/m164-rebuild

Refuses to write into the checkout. Old bundles are not deleted, because this
build writes a new folder and leaves p/ in the checkout alone.
"""
import argparse
import gzip
import hashlib
import json
import os
import shutil
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import catalogue_delta
import lib


def js_object_literal(source, name):
    """The object or list literal assigned to `var <name> = {...};` in the app source, as text."""
    import re
    found = list(re.finditer(r'\bvar\s+' + re.escape(name) + r'\s*=\s*', source))
    if len(found) != 1:
        lib.die('expected one `var %s =` in the app source, found %d' % (name, len(found)))
    i = found[0].end()
    if source[i] not in '{[':
        lib.die('%s is not an object or list literal' % name)
    depth = 0
    quote = None
    j = i
    while j < len(source):
        ch = source[j]
        if quote:
            if ch == '\\':
                j += 2
                continue
            if ch == quote:
                quote = None
        elif ch in '"\'':
            quote = ch
        elif ch in '{[':
            depth += 1
        elif ch in '}]':
            depth -= 1
            if depth == 0:
                return source[i:j + 1]
        j += 1
    lib.die('%s has no closing brace' % name)


APP_EXTRAS_FIRST = ('CAT_ALIAS', 'BRAND_GROUP', 'BARCODES', 'RATES')
# Added 28 Dec 2026, after EXTRA_VER so that everything before it stays as it was: the scale
# of each range, Hot Wheels segments, classification names and the notes on retail prices.
# Added 29 Dec 2026, last, so that everything before it stays as it was: PRINTED_LETTERS, the
# maker letters in front of a maker's own number ("TRO" is Trofeu), for the printed-number search.
APP_EXTRAS_MORE = ('LINE_SCALE', 'SCALE_KIND', 'HW_SEGMENT', 'SEGMENTS', 'TAX_ATTRS', 'RRP',
                   'PRINTED_LETTERS')


def app_extras_json(prefix, extra_ver):
    """Small catalogue extras for the native app: the lookup tables and rates the web
    bundle carries in its prefix, plus EXTRA_VER, so the app need not download the bundle."""
    import json

    def table(name):
        literal = js_object_literal(prefix, name)
        try:
            return json.loads(literal)
        except ValueError:
            lib.die('%s in the app source is not plain JSON' % name)

    extras = {name: table(name) for name in APP_EXTRAS_FIRST}
    extras['EXTRA_VER'] = extra_ver
    extras.update((name, table(name)) for name in APP_EXTRAS_MORE)
    return json.dumps(extras, separators=(',', ':'), ensure_ascii=True)


# Sixteen Hot Wheels that have two shown rows, one for each number. Both are the same car, so the
# old number leads to the right place. They leave this list when their old row is hidden.
SAME_CAR_TWICE = frozenset((
    'HW-CC2025-OFFROAD-03', 'HW-FAST2025-MIX03-04', 'HW-POP2023-SPEEDSHOP-02',
    'HW-POP2023-SPEEDSHOP-03', 'HW-POP2023-VINTAGE-05', 'HW-POP2024-MIX1-02',
    'HW-POP2024-MIX3-02', 'HW-POP2025-MIX1-01', 'HW-POP2025-MIX1-03', 'HW-POP2025-MIX1-04',
    'HW-POP2026-MIX2-01', 'HW-POP2026-MIX2-02', 'HW-POP2026-MIX3-01', 'HW-POP2026-MIX4-01',
    'HW-POP2026-MIX4-03', 'HW-POP2026-MIX5-01'))


def old_numbers_in_use(alias, shelf):
    """Old numbers that are also the number of a shown row. At sign-in the website moves a
    member's car from an old number to the new one, so such a number would turn one car into
    another (57093, a NewRay Honda, became a Hot Wheels: found 29 Dec 2026)."""
    hid = shelf['c']['hid']
    unset = set(hid.get('m', ()))      # a row without the field is stored as 0 and listed here
    words = hid.get('d')               # with a word list, the stored value is a place in it

    def hidden(index):
        if index in unset:
            return False
        value = hid['v'][index]
        return bool(words[value] if words else value)

    return sorted(number for index, number in enumerate(shelf['c']['n']['v'])
                  if number in alias and number not in SAME_CAR_TWICE and not hidden(index))


# The catalogue file every member downloads again after each catalogue publish (rule of 29 Dec 2026).
CAT_MAX_RAW = 32_000_000    # bytes as stored
CAT_MAX_GZIP = 6_000_000    # bytes as sent (gzip, level 6)
CAT_WARN_GZIP = 5_500_000


def catalogue_size(path):
    """(raw bytes, gzip bytes) of the catalogue file at path."""
    with open(path, 'rb') as fh:
        data = fh.read()
    return len(data), len(gzip.compress(data, 6, mtime=0))


def main():
    parser = argparse.ArgumentParser(description='Build myMINI164 from builder/src')
    parser.add_argument('--out', required=True, help='scratch directory to write')
    parser.add_argument('--link-photos', action='store_true',
                        help='hard-link p/i photographs into the scratch folder')
    args = parser.parse_args()
    out = os.path.abspath(args.out)
    repo = os.path.abspath(lib.REPO)
    if out == repo or out.startswith(repo + os.sep):
        lib.die('refusing to write into the checkout (%s). Pass a folder outside it.' % out)
    incoming = pending_incoming()
    if incoming:
        lib.die('unapplied releases in builder/src/incoming: %s. '
                'Run python3 builder/apply_incoming.py first.'
                % ', '.join(incoming))

    if os.path.isdir(out):
        shutil.rmtree(out)
    os.makedirs(os.path.join(out, 'p'))

    src = lib.SRC
    prefix = open(os.path.join(src, 'app_prefix.js'), encoding='utf-8', newline='').read()
    suffix = open(os.path.join(src, 'app_suffix.js'), encoding='utf-8', newline='').read()
    shelf, shelf_json = lib.load_shelf(os.path.join(src, 'shelf.json'))
    clash = old_numbers_in_use(json.loads(js_object_literal(prefix, 'CAT_ALIAS')), shelf)
    if clash:
        lib.die('old numbers in CAT_ALIAS that are also the number of a shown car: %s'
                % ', '.join(clash[:20]))
    bundle = lib.build_bundle(prefix, suffix, shelf_json)
    name = lib.bundle_name(bundle)
    bundle_path = os.path.join(out, 'p', name)
    with open(bundle_path, 'w', encoding='utf-8', newline='') as fh:
        fh.write(bundle)
    check = subprocess.run(['node', '--check', bundle_path], capture_output=True, text=True)
    if check.returncode != 0:
        lib.die('the bundle does not parse: ' + (check.stderr or '').splitlines()[:2].__repr__())

    core = lib.build_core(prefix, suffix)
    core_name = lib.core_name(core)
    if lib.KEEP_CATALOGUE:
        with open(os.path.join(out, 'p', core_name), 'w', encoding='utf-8', newline='') as fh:
            fh.write(core)

    cat = os.path.join(src, 'catalogue')
    detail_src = os.path.join(cat, 'd')
    detail_out = os.path.join(out, 'p', 'd')
    os.makedirs(detail_out)
    lib.copy_tree_files(detail_src, detail_out)
    shutil.copyfile(os.path.join(cat, 'catalogue_publish.txt'),
                    os.path.join(out, 'catalogue_publish.txt'))
    for filename in lib.CATALOGUE_FILES:
        shutil.copyfile(os.path.join(cat, filename), os.path.join(out, 'p', filename))
    new_images = os.path.join(cat, 'new_images')
    if os.path.isdir(new_images):
        photo_out = os.path.join(out, 'p', 'i')
        os.makedirs(photo_out, exist_ok=True)
        for filename in os.listdir(new_images):
            src_file = os.path.join(new_images, filename)
            if os.path.isfile(src_file):
                shutil.copyfile(src_file, os.path.join(photo_out, filename))

    app_version = hashlib.sha256(shelf_json.encode('utf-8')).hexdigest()[:12]
    versions = json.load(open(os.path.join(src, 'versions.json'), encoding='utf-8'))
    detail_ver, detail_blocks = lib.detail_ver_of(detail_out)
    extra_ver = lib.extra_ver_of(os.path.join(out, 'p', 'extra.json'), versions)
    shell = open(os.path.join(src, 'index.shell.html'), encoding='utf-8', newline='').read()
    blocks = lib.load_blocks(os.path.join(src, 'blocks'),
                             os.path.join(src, 'blocks', 'order.txt'))
    page = lib.assemble_index(
        shell, blocks,
        lib.script_line(name, detail_blocks, detail_ver, extra_ver, core_name, app_version))
    with open(os.path.join(out, 'index.html'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(page)

    # Catalogue for the native iPhone and iPad app (17 Dec 2026): the same packed shelf the
    # bundle carries in CAT_SRC, as plain JSON, plus a small meta file the app checks first.
    with open(os.path.join(out, 'p', 'catalogue-app.json'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(shelf_json)
    # Extras for the native app (18 Dec 2026): the tables named in APP_EXTRAS_FIRST and
    # APP_EXTRAS_MORE and EXTRA_VER, taken from the same prefix the bundle is built from.
    extras_json = app_extras_json(prefix, extra_ver)
    extras_version = hashlib.sha256(extras_json.encode('utf-8')).hexdigest()[:12]
    extras_bytes = len(extras_json.encode('utf-8'))
    with open(os.path.join(out, 'p', 'catalogue-app.extras.json'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(extras_json)
    with open(os.path.join(out, 'p', 'catalogue-app.meta.json'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(json.dumps({'version': app_version, 'rows': shelf['n'], 'detail_ver': detail_ver,
                             'detail_blocks': detail_blocks, 'bundle': 'p/' + name,
                             'file': 'p/catalogue-app.json',
                             'extras_file': 'p/catalogue-app.extras.json',
                             'extras_version': extras_version,
                             'extras_bytes': extras_bytes}, separators=(',', ':')) + '\n')

    for filename in lib.STATIC_FILES:
        src_file = os.path.join(repo, filename)
        if os.path.isfile(src_file):
            shutil.copyfile(src_file, os.path.join(out, filename))
    for dirname in lib.STATIC_DIRS:
        src_dir = os.path.join(repo, dirname)
        if os.path.isdir(src_dir):
            shutil.copytree(src_dir, os.path.join(out, dirname))

    if args.link_photos:
        link_photos(os.path.join(repo, 'p', 'i'), os.path.join(out, 'p', 'i'))

    print('wrote %s' % out)
    print('bundle p/%s, %.1f MB, shelf rows %d, detail blocks %d, detail ver %s, extra ver %s'
          % (name, os.path.getsize(bundle_path) / 1048576, shelf['n'],
             detail_blocks, detail_ver, extra_ver))
    print('node --check passed')
    raw, sent = catalogue_size(os.path.join(out, 'p', 'catalogue-app.json'))
    print('catalogue file %d bytes, %d with gzip (limits %d and %d)' % (raw, sent, CAT_MAX_RAW, CAT_MAX_GZIP))
    if raw > CAT_MAX_RAW or sent > CAT_MAX_GZIP:
        print('WARNING: the catalogue file is over its limit; builder/test_catalogue_size.py fails')
    elif sent > CAT_WARN_GZIP:
        print('WARNING: the catalogue file is within %d bytes of its gzip limit' % (CAT_MAX_GZIP - sent))
    # What changed since the catalogue in the checkout, for clients that keep a copy. A refusal is not an error.
    published = os.path.join(repo, 'p', 'catalogue-app.json')
    if os.path.isfile(published):
        delta, refusal = catalogue_delta.write_catalogue_delta(
            published, os.path.join(out, 'p', 'catalogue-app.json'), os.path.join(out, 'p', 'delta'))
        if delta:
            print('delta p/delta/%s, %d bytes, %d with gzip' % ((os.path.basename(delta),) + catalogue_size(delta)))
            catalogue_delta.write_delta_index(delta, os.path.join(repo, 'p', 'delta', 'index.json'), os.path.join(out, 'p', 'delta'))
        else:
            print('no delta: ' + refusal)


def pending_incoming():
    folder = os.path.join(lib.SRC, 'incoming')
    if not os.path.isdir(folder):
        return []
    return sorted(n for n in os.listdir(folder) if n.endswith('.json'))


def link_photos(src, dest):
    os.makedirs(dest, exist_ok=True)
    linked = 0
    for name in os.listdir(src):
        src_file = os.path.join(src, name)
        dest_file = os.path.join(dest, name)
        if not os.path.isfile(src_file) or os.path.exists(dest_file):
            continue
        try:
            os.link(src_file, dest_file)
        except OSError:
            shutil.copyfile(src_file, dest_file)
        linked += 1
    print('photographs linked: %d' % linked)


if __name__ == '__main__':
    main()

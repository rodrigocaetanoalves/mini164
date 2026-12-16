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
import os
import shutil
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib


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
    bundle = lib.build_bundle(prefix, suffix, shelf_json)
    name = lib.bundle_name(bundle)
    bundle_path = os.path.join(out, 'p', name)
    with open(bundle_path, 'w', encoding='utf-8', newline='') as fh:
        fh.write(bundle)
    check = subprocess.run(['node', '--check', bundle_path], capture_output=True, text=True)
    if check.returncode != 0:
        lib.die('the bundle does not parse: ' + (check.stderr or '').splitlines()[:2].__repr__())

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

    import json
    versions = json.load(open(os.path.join(src, 'versions.json'), encoding='utf-8'))
    detail_ver, detail_blocks = lib.detail_ver_of(detail_out)
    extra_ver = lib.extra_ver_of(os.path.join(out, 'p', 'extra.json'), versions)
    shell = open(os.path.join(src, 'index.shell.html'), encoding='utf-8', newline='').read()
    blocks = lib.load_blocks(os.path.join(src, 'blocks'),
                             os.path.join(src, 'blocks', 'order.txt'))
    page = lib.assemble_index(
        shell, blocks,
        lib.script_line(name, detail_blocks, detail_ver, extra_ver))
    with open(os.path.join(out, 'index.html'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(page)

    # Catalogue for the native iPhone and iPad app (17 Dec 2026): the same packed shelf the
    # bundle carries in CAT_SRC, as plain JSON, plus a small meta file the app checks first.
    import hashlib
    app_version = hashlib.sha256(shelf_json.encode('utf-8')).hexdigest()[:12]
    with open(os.path.join(out, 'p', 'catalogue-app.json'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(shelf_json)
    with open(os.path.join(out, 'p', 'catalogue-app.meta.json'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(json.dumps({'version': app_version, 'rows': shelf['n'], 'detail_ver': detail_ver,
                             'detail_blocks': detail_blocks, 'bundle': 'p/' + name,
                             'file': 'p/catalogue-app.json'}, separators=(',', ':')) + '\n')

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

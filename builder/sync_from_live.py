#!/usr/bin/env python3
"""Copy the live checkout into builder/src so the next build matches it.

Run this when main has moved (a catalogue push, a new marked block) and
before a rebuild that should include that move. It does not edit index.html,
the bundles or p/. It rewrites builder/src only.

Usage:
  python3 builder/sync_from_live.py
"""
import os
import shutil
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib


def git_rev(repo):
    try:
        return subprocess.check_output(
            ['git', 'rev-parse', 'HEAD'], cwd=repo, text=True).strip()
    except (subprocess.CalledProcessError, FileNotFoundError):
        return 'unknown'


def main():
    repo = lib.REPO
    index_path = os.path.join(repo, 'index.html')
    index = open(index_path, encoding='utf-8', newline='').read()
    shell, blocks, script = lib.split_index(index)
    rebuilt = lib.assemble_index(shell, blocks, script)
    if rebuilt != index:
        lib.die('splitting index.html and putting it back did not match the file')

    app = re_app(index)
    bundle_path = os.path.join(repo, 'p', app)
    if not os.path.isfile(bundle_path):
        lib.die('index.html names %s and that file is not in p/' % app)
    blob = open(bundle_path, encoding='utf-8', newline='').read()
    marker = "const CAT_SRC='"
    at = blob.find(marker)
    if at < 0 or blob.find(marker, at + 1) >= 0:
        lib.die('the bundle does not contain exactly one CAT_SRC line')
    line_end = blob.find('\n', at)
    if line_end < 0:
        lib.die('the CAT_SRC line has no newline after it')
    line = blob[at:line_end]
    if not line.endswith("';"):
        lib.die('the CAT_SRC line does not end the way the page expects')
    prefix, suffix = blob[:at], blob[line_end:]
    shelf_json = unescape_cat(line[len(marker):-2])
    shelf = __import__('json').loads(shelf_json)
    again = __import__('json').dumps(shelf, separators=(',', ':'), ensure_ascii=True)
    if again != shelf_json:
        lib.die('the shelf JSON does not round-trip, so a rebuild would change the bundle')
    rejoined = lib.build_bundle(prefix, suffix, again)
    if rejoined != blob:
        lib.die('the split bundle does not rejoin to the live file')

    src = lib.SRC
    # Keep incoming rows. Everything else under src is replaced from live.
    incoming = os.path.join(src, 'incoming')
    kept = os.path.join(lib.HERE, '_incoming_keep')
    if os.path.exists(kept):
        shutil.rmtree(kept)
    if os.path.isdir(incoming):
        shutil.move(incoming, kept)
    else:
        kept = None
    if os.path.isdir(src):
        shutil.rmtree(src)
    os.makedirs(src)

    with open(os.path.join(src, 'app_prefix.js'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(prefix)
    with open(os.path.join(src, 'app_suffix.js'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(suffix)
    with open(os.path.join(src, 'shelf.json'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(again)
        fh.write('\n')
    with open(os.path.join(src, 'index.shell.html'), 'w', encoding='utf-8', newline='') as fh:
        fh.write(shell)

    blocks_dir = os.path.join(src, 'blocks')
    os.makedirs(blocks_dir)
    order = []
    for n, (name, piece) in enumerate(blocks, 1):
        filename = '%02d-%s.html' % (n, lib.slug(name))
        with open(os.path.join(blocks_dir, filename), 'w', encoding='utf-8', newline='') as fh:
            fh.write(piece)
        order.append(filename)
    with open(os.path.join(blocks_dir, 'order.txt'), 'w', encoding='utf-8', newline='') as fh:
        fh.write('\n'.join(order) + '\n')

    cat = os.path.join(src, 'catalogue')
    detail = os.path.join(cat, 'd')
    os.makedirs(detail)
    live_detail = os.path.join(repo, 'p', 'd')
    for name in os.listdir(live_detail):
        src_file = os.path.join(live_detail, name)
        if os.path.isfile(src_file):
            shutil.copyfile(src_file, os.path.join(detail, name))
    shutil.copyfile(os.path.join(repo, 'catalogue_publish.txt'),
                    os.path.join(cat, 'catalogue_publish.txt'))
    for name in lib.CATALOGUE_FILES:
        shutil.copyfile(os.path.join(repo, 'p', name), os.path.join(cat, name))
    os.makedirs(os.path.join(cat, 'new_images'))

    if kept:
        shutil.move(kept, incoming)
    else:
        os.makedirs(incoming)
    readme = os.path.join(incoming, 'README.txt')
    if not os.path.exists(readme):
        with open(readme, 'w', encoding='utf-8', newline='') as fh:
            fh.write(
                'Drop one JSON file per new release here, then run\n'
                'python3 builder/apply_incoming.py\n'
                'The shape of the file is in handover/REBUILD.md.\n'
                'This readme is not a release and is ignored.\n'
            )

    extra_path = os.path.join(cat, 'extra.json')
    detail_ver, detail_blocks = lib.detail_ver_of(detail)
    versions = {
        'detail_block': lib.DETAIL_BLOCK,
        'detail_blocks': detail_blocks,
        'detail_ver': detail_ver,
        'extra_ver': extra_ver_from(script),
        'extra_sha256': lib.sha256_file(extra_path),
        'level_commit': git_rev(repo),
        'bundle': app,
        'shelf_rows': shelf['n'],
        'publish_lines': sum(1 for _ in open(os.path.join(cat, 'catalogue_publish.txt'),
                                              encoding='utf-8')),
    }
    lib.write_json(os.path.join(src, 'versions.json'), versions, True)
    # versions.json is read by json.load, so spacing does not have to match a
    # previous build. Write it indented so a person can read the pin.
    import json
    with open(os.path.join(src, 'versions.json'), 'w', encoding='utf-8', newline='') as fh:
        json.dump(versions, fh, indent=2)
        fh.write('\n')

    # Prove the sources just written still assemble the live page and bundle.
    check_sources(src, index, blob, script)
    print('levelled builder/src against %s' % versions['level_commit'])
    print('bundle %s' % app)
    print('shelf rows %d, publish lines %d, detail blocks %d, detail ver %s'
          % (versions['shelf_rows'], versions['publish_lines'],
             detail_blocks, detail_ver))
    print('blocks:')
    for name in order:
        print('  ' + name)


def re_app(index):
    import re
    found = re.search(r'var APP_URL="p/(app-[0-9a-f]+\.js)"', index)
    if not found:
        lib.die('index.html has no APP_URL')
    return found.group(1)


def extra_ver_from(script):
    import re
    found = re.search(r'EXTRA_VER="([0-9a-f]+)"', script)
    if not found:
        lib.die('EXTRA_VER missing from the script line')
    return found.group(1)


def unescape_cat(escaped):
    out = []
    i = 0
    while i < len(escaped):
        ch = escaped[i]
        if ch == '\\':
            nxt = escaped[i + 1]
            if nxt == 'x':
                out.append(chr(int(escaped[i + 2:i + 4], 16)))
                i += 4
            elif nxt == 'u':
                out.append(chr(int(escaped[i + 2:i + 6], 16)))
                i += 6
            else:
                out.append(nxt)
                i += 2
        else:
            out.append(ch)
            i += 1
    return ''.join(out)


def check_sources(src, index, blob, script):
    prefix = open(os.path.join(src, 'app_prefix.js'), encoding='utf-8', newline='').read()
    suffix = open(os.path.join(src, 'app_suffix.js'), encoding='utf-8', newline='').read()
    _shelf, shelf_json = lib.load_shelf(os.path.join(src, 'shelf.json'))
    if lib.build_bundle(prefix, suffix, shelf_json) != blob:
        lib.die('sources on disk do not rebuild the live bundle')
    shell = open(os.path.join(src, 'index.shell.html'), encoding='utf-8', newline='').read()
    blocks = lib.load_blocks(os.path.join(src, 'blocks'),
                             os.path.join(src, 'blocks', 'order.txt'))
    if lib.assemble_index(shell, blocks, script) != index:
        lib.die('sources on disk do not rebuild live index.html')


if __name__ == '__main__':
    main()

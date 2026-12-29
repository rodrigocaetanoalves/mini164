"""Shared pieces of the myMINI164 builder.

The live site is assembled from the files under builder/src. Nothing here
talks to GitHub or Supabase, and nothing here writes the checkout that holds
the live pages.
"""
import hashlib
import json
import os
import re
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
SRC = os.path.join(HERE, 'src')

DETAIL_BLOCK = 250
APP_PLACEHOLDER = '<script>/* BUILDER_APP_SCRIPT */</script>'
BLOCK_MARKER = '<!-- BUILDER_BLOCKS -->'

# Files the build copies beside the catalogue. Photographs under p/i stay in
# the checkout: the builder carries the images index, not the picture bytes.
CATALOGUE_FILES = (
    'extra.json',
    'rarity.json',
    'prices.json',
    'mercari_sold.json',
    'market_history.json',
    'version_images.json',
    'i.manifest.json',
    'mini164-favicon-32.png',
    'mini164-favicon.svg',
    'mini164-icon-180.png',
    'mini164-icon-192.png',
    'mini164-icon-512.png',
    'mini164.webmanifest',
)

# Pages that are not generated. A scratch build copies them so the folder can
# be served, and so a diff against the checkout is empty for these paths.
STATIC_FILES = (
    '404.html',
    'contact.html',
    'delete-account.html',
    'privacy.html',
    'terms.html',
    'robots.txt',
    'sitemap.xml',
    'CNAME',
    '_headers',
    '.nojekyll',
)
STATIC_DIRS = ('pay', 'pricing', 'refund', 'refunds')

BLOCK_OPEN = re.compile(r'^<!-- ([A-Z][A-Z0-9 ]+?) \(')


def die(message):
    raise SystemExit('STOP: ' + message)


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, 'rb') as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b''):
            h.update(chunk)
    return h.hexdigest()


def js_escape(text):
    """Escape a JSON text so it can sit inside a single-quoted JavaScript string.

    A backslash and an apostrophe are escaped. A less-than sign is left as it
    is. The catalogue travels in a .js file, not inside an HTML script element,
    and the live line keeps a raw less-than (the Hong Kong <> Zhaoqing title).
    Escaping it the way an HTML page would would change the bundle hash.
    """
    return text.replace('\\', '\\\\').replace("'", "\\'")


def shelf_to_line(shelf):
    body = json.dumps(shelf, separators=(',', ':'), ensure_ascii=True)
    return "const CAT_SRC='" + js_escape(body) + "';"


def load_shelf(path):
    with open(path, encoding='utf-8') as fh:
        shelf = json.load(fh)
    # The bytes that go into the bundle have to be the same bytes the page
    # was built with. Loading and dumping is the check that the file on disk
    # still round-trips.
    again = json.dumps(shelf, separators=(',', ':'), ensure_ascii=True)
    return shelf, again


def split_index(text):
    """Pull every marked additive block out of index.html.

    A block starts with a line `<!-- NAME (` and ends at `<!-- /NAME -->`.
    NAME is capitals, digits and spaces. The shell keeps a single marker
    where the blocks were, and a placeholder for the bundle script line.
    """
    lines = text.splitlines(keepends=True)
    shell = []
    blocks = []
    placed = False
    i = 0
    while i < len(lines):
        match = BLOCK_OPEN.match(lines[i])
        if not match:
            shell.append(lines[i])
            i += 1
            continue
        name = match.group(1)
        close = '<!-- /%s -->' % name
        buf = [lines[i]]
        if close not in lines[i]:
            i += 1
            while i < len(lines) and close not in lines[i]:
                buf.append(lines[i])
                i += 1
            if i >= len(lines):
                die('block %s has no closing marker' % name)
            buf.append(lines[i])
        if not placed:
            shell.append(BLOCK_MARKER + '\n')
            placed = True
        blocks.append((name, ''.join(buf)))
        i += 1
    if not blocks:
        die('no marked blocks found in index.html')
    shell_text = ''.join(shell)
    script = re.search(
        r'<script>var APP_URL="p/app-[0-9a-f]+\.js";var DETAIL_DIR="p/d/",'
        r'DETAIL_BLOCK=\d+,DETAIL_BLOCKS=\d+,DETAIL_VER="[0-9a-f]+",'
        r'EXTRA_VER="[0-9a-f]+";(?:var CORE_URL="p/core-[0-9a-f]+\.js",CAT_VER="[0-9a-f]+";)?</script>',
        shell_text)
    if not script:
        die('the bundle script line was not found in index.html')
    if shell_text.count(script.group(0)) != 1:
        die('the bundle script line appears more than once')
    shell_text = shell_text.replace(script.group(0), APP_PLACEHOLDER, 1)
    return shell_text, blocks, script.group(0)


def assemble_index(shell_text, blocks, script_line):
    if APP_PLACEHOLDER not in shell_text:
        die('the shell has no bundle placeholder')
    if shell_text.count(BLOCK_MARKER) != 1:
        die('the shell should contain the block marker once')
    body = ''.join(piece for _name, piece in blocks)
    if body and not body.endswith('\n'):
        body += '\n'
    page = shell_text.replace(APP_PLACEHOLDER, script_line, 1)
    page = page.replace(BLOCK_MARKER + '\n', body, 1)
    return page


# The catalogue kept in the browser between visits (keptApp in index.shell.html). False switches it
# off at the next build: every visit loads the whole app file, and the page deletes the kept copies.
KEEP_CATALOGUE = True


def script_line(bundle_name, detail_blocks, detail_ver, extra_ver, core_name, cat_ver):
    kept = 'var CORE_URL="p/%s",CAT_VER="%s";' % (core_name, cat_ver) if KEEP_CATALOGUE else ''
    return (
        '<script>var APP_URL="p/%s";var DETAIL_DIR="p/d/",DETAIL_BLOCK=%d,'
        'DETAIL_BLOCKS=%d,DETAIL_VER="%s",EXTRA_VER="%s";'
        '%s</script>'
        % (bundle_name, DETAIL_BLOCK, detail_blocks, detail_ver, extra_ver, kept)
    )


def numeric_shards(detail_dir):
    nums = []
    for name in os.listdir(detail_dir):
        if name.endswith('.json') and name[:-5].isdigit():
            nums.append(int(name[:-5]))
    return sorted(nums)


def detail_ver_of(detail_dir):
    nums = numeric_shards(detail_dir)
    if not nums:
        die('no detail shards in ' + detail_dir)
    # All blocks count: a correction in an old block must change the version too, or phones keep the old copy.
    digest = hashlib.sha256()
    for num in nums:
        digest.update(open(os.path.join(detail_dir, '%d.json' % num), 'rb').read())
    return digest.hexdigest()[:12], len(nums)


def extra_ver_of(extra_path, versions):
    digest = sha256_file(extra_path)
    pinned = versions.get('extra_sha256')
    if pinned and digest == pinned:
        return versions['extra_ver']
    return digest[:12]


def slug(name):
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')


def read_order(order_path):
    names = []
    for line in open(order_path, encoding='utf-8'):
        line = line.strip()
        if line and not line.startswith('#'):
            names.append(line)
    return names


def load_blocks(blocks_dir, order_path):
    order = read_order(order_path)
    present = [n for n in os.listdir(blocks_dir) if n.endswith('.html')]
    missing = [n for n in order if not os.path.exists(os.path.join(blocks_dir, n))]
    extra = sorted(set(present) - set(order))
    if missing:
        die('order.txt names missing block files: ' + ', '.join(missing))
    if extra:
        die('block files not listed in order.txt: ' + ', '.join(extra))
    blocks = []
    for name in order:
        with open(os.path.join(blocks_dir, name), encoding='utf-8', newline='') as fh:
            blocks.append((name, fh.read()))
    return blocks


def build_bundle(prefix, suffix, shelf_json):
    """prefix and suffix are the app source. shelf_json is the compact JSON text."""
    line = "const CAT_SRC='" + js_escape(shelf_json) + "';"
    return prefix + line + suffix


def build_core(prefix, suffix):
    """The same application without the catalogue, for a browser that has kept the catalogue
    from an earlier visit. The page puts it in window.__M164_CAT first (see keptApp there).
    The whole bundle is still written and is what the page falls back to."""
    return prefix + 'const CAT_SRC=window.__M164_CAT;' + suffix


def core_name(source):
    return 'core-' + hashlib.sha256(source.encode('utf-8')).hexdigest()[:12] + '.js'


def bundle_name(source):
    return 'app-' + hashlib.sha256(source.encode('utf-8')).hexdigest()[:12] + '.js'


def copy_tree_files(src_dir, dest_dir):
    os.makedirs(dest_dir, exist_ok=True)
    for name in os.listdir(src_dir):
        src = os.path.join(src_dir, name)
        if os.path.isfile(src):
            shutil.copyfile(src, os.path.join(dest_dir, name))


def publish_line(row):
    """One catalogue_publish.txt line. Thirteen fields, same columns as the file."""
    scale = row.get('scale') or '1:64'
    family = row.get('family') or ''
    released = str(int(row.get('released', 1)))
    is_set = str(int(row.get('is_set', 0)))
    cancelled = str(int(row.get('cancelled', 0)))
    price = '' if row.get('price') in (None, '') else str(row['price'])
    brand = row['brand']
    parts = [
        row['code'], brand, row.get('brands') or brand, row['marque'],
        scale, family, released, is_set, cancelled, '', '', price, '0',
    ]
    if len(parts) != 13:
        die('publish line for %s does not have 13 fields' % row['code'])
    return '|'.join(parts)


def _dval(column, value):
    dictionary = column.setdefault('d', [])
    if value in dictionary:
        return dictionary.index(value)
    dictionary.append(value)
    return len(dictionary) - 1


def _add_full(column, index, value):
    if 'x' in column:
        die('tried to append a full value onto a sparse column')
    if value is None:
        column['v'].append(0)
        column.setdefault('m', []).append(index)
        return
    if 'd' in column:
        column['v'].append(_dval(column, value))
    else:
        column['v'].append(value)


def _insert_sparse(column, index, value):
    if 'x' not in column:
        die('tried to insert a sparse value onto a full column')
    stored = _dval(column, value) if 'd' in column else value
    xs = column['x']
    k = 0
    while k < len(xs) and xs[k] < index:
        k += 1
    xs.insert(k, index)
    column['v'].insert(k, stored)


# Fields written on every new shelf row. Anything else that is a full column
# is left as a gap, which is how a row that does not carry that field is stored.
SHELF_DEFAULTS = {
    's': 1,
    'k': 0,
    'v': 0.0,
    'e': 0,
    'sh': [],
    'yr': None,
    'hid': None,
    'sc': '1:64',
    'p': 'rodrigo-list',
}


def append_shelf_row(shelf, row):
    code = row['code']
    names = shelf['c']['n']['v']
    if code in names:
        die('%s is already in the shelf' % code)
    index = shelf['n']
    columns = shelf['c']
    photo = bool(row.get('photo'))
    box = row.get('box', None)
    values = {
        'n': code,
        's': int(row.get('released', SHELF_DEFAULTS['s'])),
        'k': int(row.get('k', SHELF_DEFAULTS['k'])),
        'm': row['marque'],
        'v': float(row.get('value', SHELF_DEFAULTS['v'])),
        'e': int(row.get('e', SHELF_DEFAULTS['e'])),
        'sh': list(row['shops']) if row.get('shops') is not None else [],
        'br': row['brand'],
        'bs': list(row['brands_list']) if row.get('brands_list') else [row['brand']],
        'p': row.get('source') or SHELF_DEFAULTS['p'],
        't': row['title'],
        'ph': 1 if photo else None,
        'b': box if box not in ('', None) else None,
        'yr': row.get('year', SHELF_DEFAULTS['yr']),
        'hid': row.get('hid', SHELF_DEFAULTS['hid']),
        'sc': row.get('scale') or SHELF_DEFAULTS['sc'],
    }
    extras = row.get('extra') or {}
    for field in shelf['f']:
        column = columns[field]
        if 'x' in column:
            if field in extras:
                _insert_sparse(column, index, extras[field])
            continue
        if field in values:
            _add_full(column, index, values[field])
        elif field in extras:
            _add_full(column, index, extras[field])
        else:
            _add_full(column, index, None)
    shelf['n'] = index + 1
    for field in shelf['f']:
        column = columns[field]
        if 'x' not in column and len(column['v']) != shelf['n']:
            die('column %s length %d after appending %s' % (field, len(column['v']), code))
    return index


def extend_detail_shard(shard, count):
    """Give the newest rows an empty slot, the same way a patched shard grows."""
    if shard['n'] + count > DETAIL_BLOCK:
        return False
    start = shard['n']
    for column in shard['c'].values():
        if 'x' in column:
            continue
        for _ in range(count):
            column['v'].append(0)
        column.setdefault('m', []).extend(range(start, start + count))
    shard['n'] = start + count
    return True


def fresh_detail_shard(template, codes):
    """A new block of 250, holding only the rows that did not fit in the last one."""
    count = len(codes)
    shard = {'n': count, 'f': list(template['f']), 'c': {}, 'n0': codes[0]}
    for field in template['f']:
        old = template['c'][field]
        column = {}
        if 'd' in old:
            column['d'] = list(old['d'])
        if 'dk' in old:
            column['dk'] = old['dk']
        if 'x' in old:
            column['x'] = []
            column['v'] = []
        else:
            column['v'] = [0] * count
            column['m'] = list(range(count))
        shard['c'][field] = column
    return shard


def write_json(path, obj, ensure_ascii):
    text = json.dumps(obj, separators=(',', ':'), ensure_ascii=ensure_ascii)
    with open(path, 'w', encoding='utf-8', newline='') as fh:
        fh.write(text)


def append_manifest_entry(manifest_path, code, photo_path):
    raw = open(manifest_path, 'rb').read()
    if not raw.endswith(b'}'):
        die('images index does not end with }')
    digest = sha256_file(photo_path)
    size = os.path.getsize(photo_path)
    # Same spacing as the file already uses: ,"CODE": ["hash", size]
    piece = (', "%s": ["%s", %d]' % (code, digest, size)).encode('ascii')
    with open(manifest_path, 'wb') as fh:
        fh.write(raw[:-1] + piece + b'}')

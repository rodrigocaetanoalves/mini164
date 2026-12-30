"""Per-version delta writer and applier for p/catalogue-app.json.

Standard library only. Pure functions apply_delta and dump_catalogue do no I/O
and do not mutate their inputs.
"""
import copy
import hashlib
import json
import os
import tempfile


def dump_catalogue(obj):
    """Exact bytes written by builder/hosted.py for p/catalogue-app.json."""
    return json.dumps(obj, separators=(',', ':'), ensure_ascii=True).encode('utf-8')


def _same_value(a, b):
    """JSON-strict equality: distinguishes int from float (8 vs 8.0) and bool from int."""
    if type(a) is not type(b):
        return False
    if isinstance(a, list):
        return len(a) == len(b) and all(_same_value(x, y) for x, y in zip(a, b))
    if isinstance(a, dict):
        return list(a.keys()) == list(b.keys()) and all(_same_value(a[k], b[k]) for k in a)
    if isinstance(a, float) and a == 0.0 and b == 0.0:
        return repr(a) == repr(b)
    return a == b


def _diff_dense(old_col, new_col, n_old, field):
    delta = {}
    if 'd' in old_col:
        old_d, new_d = old_col['d'], new_col['d']
        if len(new_d) < len(old_d) or not all(_same_value(a, b) for a, b in zip(old_d, new_d)):
            return None, 'column %s: d list is not an append-only extension' % field
        if len(new_d) > len(old_d):
            delta['d_add'] = new_d[len(old_d):]

    old_v, new_v = old_col['v'], new_col['v']
    v_set = [[i, new_v[i]] for i in range(n_old) if not _same_value(old_v[i], new_v[i])]
    if v_set:
        delta['v_set'] = v_set
    if len(new_v) > n_old:
        delta['v_add'] = new_v[n_old:]

    if 'm' in old_col:
        old_m, new_m = old_col['m'], new_col['m']
        if old_m != new_m:
            old_set, new_set = set(old_m), set(new_m)
            m_del = [i for i in old_m if i not in new_set]
            m_add = [i for i in new_m if i not in old_set]
            if m_del:
                delta['m_del'] = m_del
            if m_add:
                delta['m_add'] = m_add

    return delta, None


def _diff_sparse(old_col, new_col, field):
    delta = {}
    if 'd' in old_col:
        old_d, new_d = old_col['d'], new_col['d']
        if len(new_d) < len(old_d) or not all(_same_value(a, b) for a, b in zip(old_d, new_d)):
            return None, 'column %s: d list is not an append-only extension' % field
        if len(new_d) > len(old_d):
            delta['d_add'] = new_d[len(old_d):]

    old_x, old_v = old_col['x'], old_col['v']
    new_x, new_v = new_col['x'], new_col['v']
    if old_x == new_x and all(_same_value(a, b) for a, b in zip(old_v, new_v)):
        return delta, None

    old_map = dict(zip(old_x, old_v))
    new_set = set(new_x)
    old_set = set(old_x)

    surviving_old = [r for r in old_x if r in new_set]
    surviving_new = [r for r in new_x if r in old_set]
    if surviving_old != surviving_new:
        return None, 'column %s: surviving sparse x entries were reordered' % field

    x_del = [r for r in old_x if r not in new_set]
    if x_del:
        delta['x_del'] = x_del

    xv_set = [[r, v] for r, v in zip(new_x, new_v) if r in old_map and not _same_value(old_map[r], v)]
    if xv_set:
        delta['xv_set'] = xv_set

    # Split new sparse entries into middle insertions (before the last surviving entry)
    # and trailing appends (after it), preserving arbitrary stored order such as cb.
    last_surviving = -1
    for pos, r in enumerate(new_x):
        if r in old_set:
            last_surviving = pos

    x_ins = []
    for pos in range(last_surviving + 1):
        r = new_x[pos]
        if r not in old_set:
            x_ins.append([pos, r, new_v[pos]])
    if x_ins:
        delta['x_ins'] = x_ins

    if last_surviving + 1 < len(new_x):
        delta['x_add'] = new_x[last_surviving + 1:]
        delta['v_add'] = new_v[last_surviving + 1:]

    return delta, None


def apply_delta(old_obj, delta_obj):
    """Return a new catalogue object by applying delta_obj to old_obj. Does not mutate inputs."""
    if old_obj['n'] != delta_obj['n_old']:
        raise ValueError('row count mismatch: old has %d, delta expects %d'
                         % (old_obj['n'], delta_obj['n_old']))

    new_f = list(delta_obj['f']) if 'f' in delta_obj else list(old_obj['f'])
    col_deltas = delta_obj['c']
    new_c = {}

    for field in new_f:
        cd = col_deltas.get(field)
        if field not in old_obj['c']:
            if not cd or 'full' not in cd:
                raise ValueError('new column %s missing full definition in delta' % field)
            new_c[field] = copy.deepcopy(cd['full'])
            continue

        old_col = old_obj['c'][field]
        if not cd:
            new_c[field] = copy.deepcopy(old_col)
            continue

        # Rebuild in the exact key order of old_col.
        col = {}
        for key in old_col:
            col[key] = copy.deepcopy(old_col[key])

        if 'd_add' in cd:
            col['d'].extend(copy.deepcopy(cd['d_add']))

        if 'x' in col:
            x, v = col['x'], col['v']
            if 'x_del' in cd:
                rem = set(cd['x_del'])
                kept = [(r, val) for r, val in zip(x, v) if r not in rem]
                x = [p[0] for p in kept]
                v = [p[1] for p in kept]
            if 'xv_set' in cd:
                pos_by_row = {r: i for i, r in enumerate(x)}
                for r, val in cd['xv_set']:
                    v[pos_by_row[r]] = copy.deepcopy(val)
            if 'x_ins' in cd:
                for pos, r, val in cd['x_ins']:
                    x.insert(pos, r)
                    v.insert(pos, copy.deepcopy(val))
            if 'x_add' in cd:
                x.extend(cd['x_add'])
                v.extend(copy.deepcopy(cd['v_add']))
            col['x'] = x
            col['v'] = v
        else:
            if 'v_set' in cd:
                for idx, val in cd['v_set']:
                    col['v'][idx] = copy.deepcopy(val)
            if 'v_add' in cd:
                col['v'].extend(copy.deepcopy(cd['v_add']))
            if 'm' in col and ('m_del' in cd or 'm_add' in cd):
                m = col['m']
                if 'm_del' in cd:
                    rem = set(cd['m_del'])
                    m = [i for i in m if i not in rem]
                if 'm_add' in cd:
                    add = cd['m_add']
                    if not m or add[0] > m[-1]:
                        m.extend(add)
                    else:
                        m = sorted(m + add)
                col['m'] = m

        new_c[field] = col

    return {'n': delta_obj['n_new'], 'f': new_f, 'c': new_c}


def build_catalogue_delta(prev_bytes, new_bytes):
    """Build a delta dict from prev_bytes to new_bytes, or return (None, reason) on refusal."""
    from_sha = hashlib.sha256(prev_bytes).hexdigest()
    to_sha = hashlib.sha256(new_bytes).hexdigest()
    from_ver, to_ver = from_sha[:12], to_sha[:12]
    if from_sha == to_sha:
        return None, 'unchanged catalogue (version %s)' % to_ver

    old_obj = json.loads(prev_bytes.decode('utf-8'))
    new_obj = json.loads(new_bytes.decode('utf-8'))

    if list(old_obj.keys()) != ['n', 'f', 'c'] or list(new_obj.keys()) != ['n', 'f', 'c']:
        return None, 'unexpected top-level key layout'
    if list(old_obj['c'].keys()) != old_obj['f'] or list(new_obj['c'].keys()) != new_obj['f']:
        return None, 'column map key order does not match field list f'

    n_old, n_new = old_obj['n'], new_obj['n']
    if n_new < n_old:
        return None, 'rows were removed (%d -> %d)' % (n_old, n_new)

    old_nums = old_obj['c']['n']['v']
    new_nums = new_obj['c']['n']['v']
    if len(old_nums) != n_old or len(new_nums) != n_new:
        return None, 'row count n does not match length of column n'
    if new_nums[:n_old] != old_nums:
        return None, 'existing catalogue numbers changed or were reordered in first %d rows' % n_old

    old_f, new_f = old_obj['f'], new_obj['f']
    if new_f[:len(old_f)] != old_f:
        return None, 'existing fields in f were removed or reordered'

    col_deltas = {}
    for field in old_f:
        old_col, new_col = old_obj['c'][field], new_obj['c'][field]
        if tuple(old_col.keys()) != tuple(new_col.keys()):
            return None, 'column %s key layout changed (%s -> %s)' % (
                field, tuple(old_col.keys()), tuple(new_col.keys()))
        if 'x' in old_col:
            cd, err = _diff_sparse(old_col, new_col, field)
        else:
            cd, err = _diff_dense(old_col, new_col, n_old, field)
        if err:
            return None, err
        if cd:
            col_deltas[field] = cd

    for field in new_f[len(old_f):]:
        col_deltas[field] = {'full': new_obj['c'][field]}

    delta = {
        'from': from_ver,
        'to': to_ver,
        'sha256': to_sha,
        'n_old': n_old,
        'n_new': n_new,
    }
    if new_f != old_f:
        delta['f'] = list(new_f)
    delta['c'] = col_deltas

    # Verify byte-for-byte round-trip before accepting.
    rebuilt = apply_delta(old_obj, delta)
    if dump_catalogue(rebuilt) != new_bytes:
        return None, 'rebuild check failed: applied delta did not match new file byte for byte'

    return delta, None


def write_catalogue_delta(prev_path, new_path, out_dir):
    """Write <out_dir>/<from>-<to>.json from prev_path to new_path.

    Returns (delta_path, None) on success, or (None, reason) on refusal without writing.
    """
    with open(prev_path, 'rb') as fh:
        prev_bytes = fh.read()
    with open(new_path, 'rb') as fh:
        new_bytes = fh.read()

    delta, reason = build_catalogue_delta(prev_bytes, new_bytes)
    if reason is not None:
        return None, reason

    os.makedirs(out_dir, exist_ok=True)
    target = os.path.join(out_dir, '%s-%s.json' % (delta['from'], delta['to']))
    payload = dump_catalogue(delta)
    fd, tmp_path = tempfile.mkstemp(prefix='.delta-', suffix='.tmp', dir=out_dir)
    try:
        with os.fdopen(fd, 'wb') as fh:
            fh.write(payload)
        os.chmod(tmp_path, 0o644)    # mkstemp makes a private file
        os.replace(tmp_path, target)
    except Exception:
        if os.path.exists(tmp_path):
            os.unlink(tmp_path)
        raise
    return target, None


def write_delta_index(delta_path, published_index, out_dir, keep=30):
    """Write <out_dir>/index.json: the published chain with this delta at the end, newest last."""
    with open(delta_path, 'rb') as fh:
        raw = fh.read()
    delta = json.loads(raw)
    chain = []
    if os.path.isfile(published_index):
        with open(published_index, encoding='utf-8') as fh:
            chain = json.load(fh)['chain']
    step = {'from': delta['from'], 'to': delta['to'], 'rows': delta['n_new'], 'bytes': len(raw)}
    chain = [s for s in chain if (s['from'], s['to']) != (step['from'], step['to'])] + [step]
    with open(os.path.join(out_dir, 'index.json'), 'wb') as fh:
        fh.write(dump_catalogue({'chain': chain[-keep:]}))


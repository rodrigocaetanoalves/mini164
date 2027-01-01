"""Tests for per-version catalogue deltas. Run: python3 builder/test_catalogue_delta.py"""
import copy
import hashlib
import json
import os
import tempfile
import unittest

import catalogue_delta as cd


def make_shelf(rows, d_v=None, m_hid=None, cb_x=None, cb_v=None, extra_cols=None):
    """Build a small packed catalogue fixture matching p/catalogue-app.json layout."""
    n = len(rows)
    d_v = [8.0, 12.5] if d_v is None else list(d_v)
    m_hid = list(range(n)) if m_hid is None else list(m_hid)
    cb_x = [] if cb_x is None else list(cb_x)
    cb_v = [] if cb_v is None else list(cb_v)
    c = {
        'n': {'v': [r[0] for r in rows]},
        't': {'v': [r[1] for r in rows]},
        'v': {'v': [r[2] for r in rows], 'd': d_v},
        'hid': {'v': [0] * n, 'm': m_hid, 'd': [1]},
        'cb': {'x': cb_x, 'v': cb_v, 'd': ['Blue', 'Red']},
    }
    f = list(c.keys())
    if extra_cols:
        for k, col in extra_cols.items():
            f.append(k)
            c[k] = col
    return {'n': n, 'f': f, 'c': c}


class CatalogueDeltaTests(unittest.TestCase):
    def _round_trip(self, old_obj, new_obj):
        old_bytes = cd.dump_catalogue(old_obj)
        new_bytes = cd.dump_catalogue(new_obj)
        with tempfile.TemporaryDirectory() as tmp:
            p_old = os.path.join(tmp, 'old.json')
            p_new = os.path.join(tmp, 'new.json')
            out_dir = os.path.join(tmp, 'delta')
            with open(p_old, 'wb') as fh:
                fh.write(old_bytes)
            with open(p_new, 'wb') as fh:
                fh.write(new_bytes)
            path, reason = cd.write_catalogue_delta(p_old, p_new, out_dir)
            self.assertIsNone(reason)
            self.assertTrue(os.path.isfile(path))
            with open(path, 'rb') as fh:
                delta = json.loads(fh.read().decode('utf-8'))
            self.assertEqual(delta['sha256'], hashlib.sha256(new_bytes).hexdigest())
            self.assertEqual(os.path.basename(path), '%s-%s.json' % (delta['from'], delta['to']))
            old_snapshot = copy.deepcopy(old_obj)
            delta_snapshot = copy.deepcopy(delta)
            rebuilt = cd.apply_delta(old_obj, delta)
            self.assertEqual(old_obj, old_snapshot)
            self.assertEqual(delta, delta_snapshot)
            self.assertEqual(cd.dump_catalogue(rebuilt), new_bytes)
            return delta

    def test_append_only(self):
        old = make_shelf([('MGT001', 'Porsche 911', 0)], m_hid=[0])
        new = make_shelf([('MGT001', 'Porsche 911', 0), ('MGT002', 'BMW M3', 1)], m_hid=[0, 1])
        delta = self._round_trip(old, new)
        self.assertEqual(delta['n_old'], 1)
        self.assertEqual(delta['n_new'], 2)
        self.assertNotIn('f', delta)
        self.assertEqual(delta['c']['n'], {'v_add': ['MGT002']})
        self.assertEqual(delta['c']['hid'], {'v_add': [0], 'm_add': [1]})

    def test_changed_cells_and_new_d_entry(self):
        old = make_shelf([('MGT001', 'Old Title', 0), ('MGT002', 'Keep', 1)], d_v=[8.0, 12.5])
        new = make_shelf([('MGT001', 'New Title', 2), ('MGT002', 'Keep', 1)], d_v=[8.0, 12.5, 19.99])
        delta = self._round_trip(old, new)
        self.assertEqual(delta['c']['t'], {'v_set': [[0, 'New Title']]})
        self.assertEqual(delta['c']['v'], {'d_add': [19.99], 'v_set': [[0, 2]]})

    def test_m_and_unsorted_cb_sparse_changes(self):
        old = make_shelf(
            [('A', 'a', 0), ('B', 'b', 0), ('C', 'c', 0), ('D', 'd', 0)],
            m_hid=[0, 1, 2, 3],
            cb_x=[3, 1],
            cb_v=[0, 1],
        )
        new = make_shelf(
            [('A', 'a', 0), ('B', 'b', 0), ('C', 'c', 0), ('D', 'd', 0), ('E', 'e', 0)],
            m_hid=[0, 2, 3, 4],
            cb_x=[2, 3, 0, 4],
            cb_v=[1, 1, 0, 0],
        )
        delta = self._round_trip(old, new)
        self.assertEqual(delta['c']['hid']['m_del'], [1])
        self.assertEqual(delta['c']['hid']['m_add'], [4])
        # Unsorted order [2, 3, 0, 4] is preserved without sorting.
        self.assertEqual(delta['c']['cb']['x_del'], [1])
        self.assertEqual(delta['c']['cb']['xv_set'], [[3, 1]])
        self.assertEqual(delta['c']['cb']['x_ins'], [[0, 2, 1]])
        self.assertEqual(delta['c']['cb']['x_add'], [0, 4])

    def test_non_ascii_astral_and_floats_round_trip(self):
        old = make_shelf([('A', 'Citro\u00ebn', 0)], d_v=[0.0, 8.0])
        new = make_shelf(
            [('A', 'Citro\u00ebn', 0), ('B', 'Datsun 510 \U0001f1fa\U0001f1f8\nLine 2 / "GT"\\', 2)],
            d_v=[0.0, 8.0, 12.0],
        )
        delta = self._round_trip(old, new)
        rebuilt_bytes = cd.dump_catalogue(cd.apply_delta(old, delta))
        self.assertIn(b'8.0', rebuilt_bytes)
        self.assertIn(b'12.0', rebuilt_bytes)
        self.assertIn(b'\\ud83c\\uddfa\\ud83c\\uddf8', rebuilt_bytes)
        self.assertIn(b' / ', rebuilt_bytes)

    def _assert_refused(self, old_obj, new_obj, expected_substr):
        with tempfile.TemporaryDirectory() as tmp:
            p_old = os.path.join(tmp, 'old.json')
            p_new = os.path.join(tmp, 'new.json')
            out_dir = os.path.join(tmp, 'delta')
            with open(p_old, 'wb') as fh:
                fh.write(cd.dump_catalogue(old_obj))
            with open(p_new, 'wb') as fh:
                fh.write(cd.dump_catalogue(new_obj))
            path, reason = cd.write_catalogue_delta(p_old, p_new, out_dir)
            self.assertIsNone(path)
            self.assertIn(expected_substr, reason)
            self.assertFalse(os.path.exists(out_dir))

    def test_refuses_row_removal(self):
        old = make_shelf([('A', 'a', 0), ('B', 'b', 0)])
        new = make_shelf([('A', 'a', 0)])
        self._assert_refused(old, new, 'removed')

    def test_refuses_reorder(self):
        old = make_shelf([('A', 'a', 0), ('B', 'b', 0)])
        new = make_shelf([('B', 'b', 0), ('A', 'a', 0)])
        self._assert_refused(old, new, 'reordered')

    def test_refuses_non_append_d(self):
        old = make_shelf([('A', 'a', 0)], d_v=[8.0, 12.5])
        new = make_shelf([('A', 'a', 0)], d_v=[8.0, 13.0])
        self._assert_refused(old, new, 'append-only')

    def test_refuses_layout_change(self):
        old = make_shelf([('A', 'a', 0)])
        new = make_shelf([('A', 'a', 0)])
        new['c']['v'] = {'d': [8.0, 12.5], 'v': [0]}
        self._assert_refused(old, new, 'layout')

    def test_refuses_unchanged(self):
        old = make_shelf([('A', 'a', 0)])
        self._assert_refused(old, old, 'unchanged')


class DeltaIndexTests(unittest.TestCase):
    def _delta(self, tmp, old_rows, new_rows, tag):
        old = make_shelf(old_rows)
        new = make_shelf(new_rows)
        p_old = os.path.join(tmp, tag + '-old.json')
        p_new = os.path.join(tmp, tag + '-new.json')
        out_dir = os.path.join(tmp, 'delta')
        with open(p_old, 'wb') as fh:
            fh.write(cd.dump_catalogue(old))
        with open(p_new, 'wb') as fh:
            fh.write(cd.dump_catalogue(new))
        path, reason = cd.write_catalogue_delta(p_old, p_new, out_dir)
        self.assertIsNone(reason)
        with open(path, 'rb') as fh:
            raw = fh.read()
        delta = json.loads(raw.decode('utf-8'))
        step = {'from': delta['from'], 'to': delta['to'], 'rows': delta['n_new'], 'bytes': len(raw)}
        return path, out_dir, step

    def _index(self, out_dir):
        with open(os.path.join(out_dir, 'index.json'), encoding='utf-8') as fh:
            return json.load(fh)

    def test_first_index_with_no_published_one(self):
        with tempfile.TemporaryDirectory() as tmp:
            path, out_dir, step = self._delta(
                tmp, [('A', 'a', 0)], [('A', 'a', 0), ('B', 'b', 0)], 'one')
            published = os.path.join(tmp, 'missing-index.json')
            self.assertFalse(os.path.isfile(published))
            cd.write_delta_index(path, published, out_dir)
            self.assertEqual(self._index(out_dir), {'chain': [step]})

    def test_appends_to_published_chain_newest_last(self):
        with tempfile.TemporaryDirectory() as tmp:
            path1, out_dir, step1 = self._delta(
                tmp, [('A', 'a', 0)], [('A', 'a', 0), ('B', 'b', 0)], 'one')
            published = os.path.join(tmp, 'published-index.json')
            cd.write_delta_index(path1, os.path.join(tmp, 'missing.json'), out_dir)
            with open(os.path.join(out_dir, 'index.json'), 'rb') as fh:
                published_bytes = fh.read()
            with open(published, 'wb') as fh:
                fh.write(published_bytes)
            path2, out_dir, step2 = self._delta(
                tmp, [('A', 'a', 0), ('B', 'b', 0)],
                [('A', 'a', 0), ('B', 'b', 0), ('C', 'c', 0)], 'two')
            cd.write_delta_index(path2, published, out_dir)
            self.assertEqual(self._index(out_dir)['chain'], [step1, step2])

    def test_same_step_not_doubled(self):
        with tempfile.TemporaryDirectory() as tmp:
            path, out_dir, step = self._delta(
                tmp, [('A', 'a', 0)], [('A', 'a', 0), ('B', 'b', 0)], 'one')
            published = os.path.join(tmp, 'published-index.json')
            cd.write_delta_index(path, os.path.join(tmp, 'missing.json'), out_dir)
            with open(os.path.join(out_dir, 'index.json'), 'rb') as fh:
                published_bytes = fh.read()
            with open(published, 'wb') as fh:
                fh.write(published_bytes)
            cd.write_delta_index(path, published, out_dir)
            self.assertEqual(self._index(out_dir)['chain'], [step])

    def test_limit_of_30_steps_kept(self):
        with tempfile.TemporaryDirectory() as tmp:
            path, out_dir, step = self._delta(
                tmp, [('A', 'a', 0)], [('A', 'a', 0), ('B', 'b', 0)], 'one')
            published = os.path.join(tmp, 'published-index.json')
            old_chain = [{'from': '%012x' % i, 'to': '%012x' % (i + 1), 'rows': i, 'bytes': i}
                         for i in range(30)]
            with open(published, 'wb') as fh:
                fh.write(cd.dump_catalogue({'chain': old_chain}))
            cd.write_delta_index(path, published, out_dir)
            chain = self._index(out_dir)['chain']
            self.assertEqual(len(chain), 30)
            self.assertEqual(chain[0], old_chain[1])
            self.assertEqual(chain[-1], step)
            self.assertNotIn(old_chain[0], chain)


if __name__ == '__main__':
    unittest.main()

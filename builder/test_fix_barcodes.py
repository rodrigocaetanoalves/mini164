"""python3 builder/test_fix_barcodes.py"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fix_barcodes as f

A, B, C, D = '0194735263127', '3551091838326', '9580006958419', '4893993382446'
NAMES = ['a', 'b', 'c']


def row(code, old, new='', to=''):
    return dict(code=code, old_barcode=old, new_barcode=new, move_old_to=to)


class Fix(unittest.TestCase):
    def go(self, rows, jan={0: A, 1: B}, codes={A: 'a', B: 'b'}, alias={}):
        return f.change(NAMES, jan, codes, alias, rows)

    def test_remove(self):
        self.assertEqual(self.go([row('a', A)]), ({1: B}, {B: 'b'}))

    def test_correct(self):
        self.assertEqual(self.go([row('a', A, C)]), ({1: B, 0: C}, {B: 'b', C: 'a'}))

    def test_move_and_correct(self):
        self.assertEqual(self.go([row('a', A, C, 'c')]), ({1: B, 0: C, 2: A}, {B: 'b', C: 'a', A: 'c'}))

    def test_second_barcode_stays_and_takes_the_place(self):
        self.assertEqual(self.go([row('a', A)], {0: A}, {A: 'a', D: 'a'}), ({0: D}, {D: 'a'}))

    def test_input_is_not_changed(self):
        jan, codes = {0: A}, {A: 'a'}
        self.go([row('a', A)], jan, codes)
        self.assertEqual((jan, codes), ({0: A}, {A: 'a'}))

    def test_stops(self):
        for rows in ([row('b', A)], [row('a', C)], [row('z', A)], [row('a', A, B)], [row('a', A, '0194735263128')],
                     [row('a', A, '', 'z')], [row('a', A, '', 'a')], [row('a', A), row('a', A)]):
            with self.assertRaises(SystemExit):
                self.go(rows)
        with self.assertRaises(SystemExit):
            self.go([row('a', A, C)], alias={C: 'x'})


if __name__ == '__main__':
    unittest.main()

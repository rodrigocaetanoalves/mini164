"""Tests for tools/export_unmatched.py (python3 -m unittest discover -s tools -p 'test_export_unmatched.py'). No network."""
import os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import export_unmatched as ex


def prod(title, available=True, tags=(), vendor="", price="9.99"):
    return dict(title=title, vendor=vendor, product_type="", tags=list(tags), handle="h", body_html="",
                variants=[dict(sku="X1", title="Default Title", price=price, available=available)])


class Tests(unittest.TestCase):
    def test_out_of_stock_and_preorder(self):
        self.assertTrue(ex.in_stock(prod("Greenlight Ford")))
        self.assertFalse(ex.in_stock(prod("Greenlight Ford", available=False)))
        self.assertFalse(ex.in_stock(prod("[Pre-Order] Greenlight Ford")))

    def test_condition_and_pack_are_left_out(self):
        for t in ["Hot Wheels Lolux (Card Creased)", "Spark Audi (B-Stock)", "Mini GT Nissan opened box",
                  "Hot Wheels 5-Pack", "Greenlight Ford damaged"]:
            self.assertTrue(ex.special(prod(t)), t)
        self.assertFalse(ex.special(prod("Greenlight 1970 Dodge Charger")))

    def test_brand_guess(self):
        self.assertEqual(ex.brand_guess(prod("x", vendor="Greenlight"), None), "Greenlight")
        self.assertEqual(ex.brand_guess(prod("Tomica Limited Vintage Neo LV-N1a", vendor="Tomytec"), None), "TLV")
        self.assertEqual(ex.brand_guess(prod("Thing", vendor="PK Diecast"), None), "Unknown")


if __name__ == "__main__":
    unittest.main()

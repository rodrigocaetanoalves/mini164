"""Tests for tools/shop_code_rules.py (python3 -m unittest tools/test_shop_code_rules.py). No network."""
import json, os, sys, tempfile, unittest
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import refresh_prices as rp
import shop_code_rules as sr


def row(n, bs, t, sc, m="", **k):
    return dict(n=n, bs=[bs], br=bs, t=t, sc=sc, m=m, **k)


ROWS = [
    row("76FE005", "Oxford Diecast", "Oxford Diecast Ford Escort Mk1 Blue", "1:76", "Ford"),
    row("S8454", "Spark", "Porsche 963 No.6 Le Mans 24H 2023", "1:43", "Porsche"),
    row("T64G-047-84ROC05", "Tarmac Works", "Mercedes-Benz 190 E 2.3-16 Race of Champion 1984", "1:64", "Mercedes-Benz"),
    row("S1804315A", "Solido", "Nissan Skyline GT-R (R34) Silver 1999", "1:18", "Nissan"),
    row("97170-B", "Greenlight", "1983 Dodge Ram D-100 Tow Truck", "1:64", "Dodge"),
    row("97170B", "Greenlight", "1983 Dodge Ram D-100 Tow Truck", "1:64", "Dodge"),
    row("AWSP196B", "Auto World", "1991 Eagle Talon TSi Quartz", "1:64", "Eagle"),
    row("KPGC110", "Pop Race", "Nissan Skyline Hakosuka", "1:64", "Nissan"),
    row("PR640001", "Pop Race", "Nissan Skyline KPGC110 Black", "1:64", "Nissan"),
    row("PR640002", "Pop Race", "Honda Civic EG6 #9 Red", "1:64", "Honda"),
    row("PR640003", "Pop Race", "Honda Civic EG6 three car set", "1:64", "Honda", k=1),
    row("PR640004", "Pop Race", "Honda NSX White", "1:64", "Honda"),
    row("437142408", "Minichamps", "BMW M235i No.308", "1:43", "BMW"),
    row("28190-A", "Greenlight", "2017 Dodge Challenger SXT Plus", "1:64", "Dodge"),
]
CAT = {r["n"] for r in ROWS}
R = sr.Rules(ROWS, {"AW-64512-B-05": "AWSP196B"}, {"4895183667449": "PR640001"}, CAT)


def prod(title, sku="", vendor="", variants=None, **k):
    return dict(dict(title=title, vendor=vendor, product_type="", tags=[], handle="h", body_html="",
                     variants=variants or [dict(id=1, sku=sku, title="Default Title", price="9.99", available=True)]), **k)


class Judge(unittest.TestCase):
    def ok(self, p, k, rule):
        self.assertEqual(R.judge(p), (k, rule, ""))

    def no(self, p, why):
        self.assertEqual(R.judge(p), (None, None, why))

    def test_each_rule(self):
        self.ok(prod("Mercedes 190 E 2.3-16 Race of Champion 1984", "t64g 047 84roc05", "Tarmac Works"), "T64G-047-84ROC05", "C")
        self.ok(prod("1991 Eagle Talon TSi (Medium Quartz)", "AW-64512-B-05", "Auto World"), "AWSP196B", "B")
        self.ok(prod("Ford Escort Mk1 Blue 1:76", "OXF76FE005", "Oxford"), "76FE005", "D")
        self.ok(prod("Porsche 963 Le Mans 2023 #6", "SPK8454", "Spark Models"), "S8454", "I")
        self.ok(prod("Pop Race Honda NSX White PR640004", "B-01-22"), "PR640004", "E")

    def test_the_maker_must_be_named(self):
        self.no(prod("Porsche 963 Le Mans 2023 #6", "SPK8454"), "maker")
        self.no(prod("Spark Porsche 963 Le Mans 2023 #6", "SPK8454", "Minichamps"), "maker")
        self.no(prod("Honda NSX White PR640004", "", "Solido"), "maker")

    def test_the_scale_must_agree(self):
        self.no(prod("Porsche 963 Le Mans 2023 #6 1:18", "SPK8454", "Spark"), "scale")
        self.no(prod("Porsche 963 Le Mans 2023 #6", "SPK8454", "Spark", tags=["1:64"]), "scale")
        self.no(prod("Porsche 963 Le Mans 2023 #6", "SPK8454", "Spark", body_html="Scale: 1/18"), "scale")

    def test_two_cars_are_refused(self):
        self.no(prod("1983 Dodge Ram D-100 Tow Truck", "GL-97170-B", "Greenlight"), "two cars could match")
        self.no(prod("Pop Race Honda NSX White PR640004", "XX-PR640002", "Pop Race"), "two cars could match")

    def test_names_and_guards(self):
        self.no(prod("Ferrari F40", "OXF76FE005", "Oxford"), "name")
        self.no(prod("Honda Civic EG6 #8 PR640002", "", "Pop Race"), "race number")
        self.no(prod("Honda Civic EG6 Blue PR640002", "", "Pop Race"), "colour")
        self.no(prod("2017 Dodge Challenger SRT Hellcat", "GL28190A", "Greenlight"), "version")
        self.no(prod("Pop Race Nissan Skyline KPGC110 Hakosuka"), "")          # a car's name, never read as a code
        self.no(prod("Pop Race Honda NSX White PR640004", body_html="EAN 4895183667449"), "barcode of another car")

    def test_only_one_car_for_sale(self):
        self.no(prod("Honda NSX White PR640004 set of 3", "", "Pop Race"), "set, pack or condition wording")
        self.no(prod("Honda NSX White PR640004 (Blister Cracked)", "", "Pop Race"), "set, pack or condition wording")
        for sku in ("PR640004 FAULTY", "PR640004 FTY", "PR640004 POOR BOX", "PR640004 PERSPEX ONLY"):
            self.no(prod("Honda NSX White PR640004", sku, "Pop Race"), "set, pack or condition wording")
        self.no(prod("Honda NSX White PR640004 (Tatty Card)", "PR640004X", "Pop Race"), "set, pack or condition wording")
        self.no(prod("Honda NSX White PR640004 decals", "", "Pop Race"), "kit, part or other goods")
        self.no(prod("Honda Civic EG6 PR640003", "", "Pop Race"), "our row is a set")
        two = [dict(id=i, sku="", title=t, price="9.99", available=True) for i, t in enumerate(("Red", "Blue"))]
        self.no(prod("Honda NSX White PR640004", "", "Pop Race", two), "several variants")

    def test_description_is_never_used(self):
        self.no(prod("Honda NSX White", "", "Pop Race", body_html="Code PR640004"), "")


class Job(unittest.TestCase):
    """The rules inside read_shop: nothing placed before may change, and the rows can be taken out again."""
    def setUp(self):
        sr._R["r"] = R
        sr.MADE.clear()
        rp.RULES_MADE.clear()
        rp.FX_SHOPS["T"] = ("t.test", "EUR")
        fill = [prod("Filler %d" % i, "Z%d" % i, handle="f%d" % i) for i in range(40)]
        self.products = fill + [prod("Spark Porsche 963 Le Mans 2023 #6", "S8454", "Spark", handle="exact"),
                                prod("Spark Porsche 963 Le Mans 2023 #6 cheap", "SPK8454", "Spark", handle="other",
                                     variants=[dict(id=2, sku="SPK8454", title="Default Title", price="1.00", available=True)]),
                                prod("Ford Escort Mk1 Blue", "OXF76FE005", "Oxford", handle="escort")]
        self.old = rp.crawl, rp.brand_matcher
        rp.crawl = lambda *a: self.products
        rp.brand_matcher = None

    def tearDown(self):
        rp.crawl, rp.brand_matcher = self.old
        del rp.FX_SHOPS["T"]
        os.environ.pop("SHOP_CODE_RULES", None)

    def read(self, prev=None):
        e, _ = rp.read_shop("T", "t.test", "EUR", CAT, {}, {"shops": {"T": prev or {}}}, "2026-12-28", None, lambda p, u: [p, u, p])
        return e

    def test_existing_row_stays_and_new_one_is_added(self):
        e = self.read()
        self.assertTrue(e["in"]["S8454"][1].endswith("/exact"))
        self.assertEqual(e["in"]["S8454"][0], 9.99)
        self.assertTrue(e["in"]["76FE005"][1].endswith("/escort"))
        self.assertEqual(sr.MADE["T"], {"76FE005": "D"})

    def test_second_day_is_the_same_and_off_takes_it_out(self):
        first = self.read()
        rp.RULES_MADE["T"] = dict(sr.MADE["T"])
        self.assertEqual(self.read(first)["in"], first["in"])
        os.environ["SHOP_CODE_RULES"] = "off"
        e = self.read(first)
        self.assertNotIn("76FE005", e["in"])
        self.assertNotIn("76FE005", e["out"])
        self.assertIn("S8454", e["in"])

    def test_a_tie_that_stops_holding_goes(self):
        first = self.read()
        rp.RULES_MADE["T"] = dict(sr.MADE["T"])
        self.products[-1]["title"] = "Ford Transit Red"
        e = self.read(first)
        self.assertNotIn("76FE005", {**e["in"], **e["out"]})

    def test_gone_from_the_shop_or_sold_out(self):
        first = self.read()
        rp.RULES_MADE["T"] = dict(sr.MADE["T"])
        self.products[-1]["variants"][0]["available"] = False
        self.assertIn("76FE005", self.read(first)["out"])
        self.products.pop()
        self.assertIn("76FE005", self.read(first)["out"])

    def test_skipped_shop(self):
        sr.SKIP_SHOPS.add("T")
        try:
            self.assertNotIn("76FE005", self.read()["in"])
        finally:
            sr.SKIP_SHOPS.discard("T")


if __name__ == "__main__":
    unittest.main()

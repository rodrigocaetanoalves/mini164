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
    # rows with our letters in front, and other makers' rows with the same bare number (29 Dec 2026)
    row("HER-020190", "Herpa", "BMW 3er Touring E46 silver", "1:87", "BMW"),
    row("ERT-45900", "ERTL", "John Deere 561R Round Baler with Bale", "1:16", "John Deere"),
    row("45900", "Ebbro", "Honda S800 Coupe 1966 Yellow", "1:43", "Honda"),
    row("MOTORMAX-73601", "Motor Max", "Chrysler Howler Yellow", "1:64", "Chrysler"),
    row("73601", "AUTOart", "Jaguar E-Type Roadster Series I 3.8 (Red)", "1:18", "Jaguar"),
    row("JADA-36755", "Jada", "Fast & Furious 2011 Bugatti Veyron White (36755)", "1:32", "Bugatti"),
    row("36755", "Brekina", 'Mercedes Benz O 309 "DB Rufbus", Green/white', "1:87", "Mercedes-Benz"),
    row("JADA-38362", "Jada", "F&F Twin Pack - Johnny's Honda S2000 & Jesse's VW Jetta", "1:32", "Volkswagen"),
    row("38362", "American Diorama", '"Race Day" Two Diecast Figures Set 4 for 1/43 Scale Models', "1:43", "Other"),
    row("JADA-38363", "Jada", "F&F Twin Pack - Suki's Honda S2000 & Orange JLS Mazda RX-7", "1:32", "Honda"),
    row("38363", "American Diorama", '"Race Day" Two Diecast Figures Set 5 for 1/43 Scale Models', "1:43", "Other"),
    row("MAJORETTE-8504103000-ISUZU-NPR-WITH-MAZDA-RX-7-FD3S", "Majorette", "Isuzu NPR with Mazda RX-7 FD3S", None, "Isuzu"),
    row("4715F", "Sun Star", "Lincoln Continental Mk3 Open Convertible Elvis Presley Red 1958", "1:18", "Lincoln"),
    row("SS-4715F", "Sun Star", "1958 Lincoln Continental Mk3 Open Convertible Elvis Presley", "1:18", "Lincoln"),
    row("MAJORETTE-212051031-HONDA-CIVIC-TYPE-R-EK9-WHITE", "Majorette", "Honda Civic TYPE R EK9", None, "Honda"),
    row("MAJORETTE-212051031-NISSAN-SKYLINE-GT-R-R34-BLUE", "Majorette", "Nissan Skyline GT-R (R34)", None, "Nissan"),
    row("MAJORETTE-212051031-NISSAN-CEFIRO-A31-GREEN", "Majorette", "Nissan Cefiro A31", None, "Nissan"),
    # the review of 29 Dec 2026: leading zeros, two rows of one maker with one number, a number-only code
    row("HER-012911", "Herpa", "Audi A4 Avant blue metallic", "1:87", "Audi"),
    row("PG-02001", "Paragon", "BMW X5 E53 Sterling Grey LHD", "1:18", "BMW"),
    row("PA-55381", "Paragon", "Nissan Skyline GT-R R34 Bayside Blue LHD", "1:64", "Nissan"),
    row("PB-55381", "Paragon", "Nissan Skyline GT-R R34 Midnight Purple RHD", "1:64", "Nissan"),
    row("TOMICA-13", "Tomica", "Nissan Fairlady Z Nismo GT500", "1:65", "Nissan"),
    row("188704", "Norev", "Volvo 1800 S 1969 Gris avec interieur rouge", "1:18", "Volvo"),
    row("610202001", "Almost Real", "Land Rover Defender 90 2015 RHD Silver", "1:64", "Land Rover"),
]
LETTERS = {"Herpa": ["HER"], "ERTL": ["ERT"], "Motor Max": ["MOTORMAX", "MMX"], "Jada": ["JADA", "JAD"], "Majorette": ["MAJORETTE", "MAJ"], "Sun Star": ["SS"],
           "Paragon": ["PG", "PA", "PB"]}
CAT = {r["n"] for r in ROWS}
R = sr.Rules(ROWS, {"AW-64512-B-05": "AWSP196B"}, {"4895183667449": "PR640001"}, CAT, LETTERS)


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


class BareNumber(unittest.TestCase):
    """A row with our letters in front, and the maker's bare number in the shop."""
    def test_the_number_inside_our_code(self):
        self.assertEqual(sr.bare_number("HER-020190", ["HER"]), "020190")
        self.assertEqual(sr.bare_number("MOTORMAX-73601", ["MOTORMAX", "MMX"]), "73601")
        self.assertEqual(sr.bare_number("MAJORETTE-212051031-HONDA-CIVIC-TYPE-R-EK9-WHITE", ["MAJORETTE"]), "212051031")
        self.assertEqual(sr.bare_number("BB-18-26032YL", ["BB"]), "1826032YL")
        self.assertEqual(sr.bare_number("HERALD-1", ["HER"]), "")         # letters, then neither hyphen nor digit
        self.assertEqual(sr.bare_number("S8454", ["HER"]), "")

    def test_reaches_the_row_only_when_the_maker_is_named(self):
        self.assertEqual(R.judge(prod("Herpa BMW 3er Touring E46 silver 1:87", "020190")), ("HER-020190", "P", ""))
        self.assertEqual(R.judge(prod("BMW 3er Touring E46 silver 1:87", "HERPA 020190", "Herpa")), ("HER-020190", "P", ""))
        self.assertEqual(R.judge(prod("John Deere 561R Round Baler w/ Bale Diecast 1:16 Scale Model - ERTL 45900", "X1")),
                         ("ERT-45900", "P", ""))
        self.assertEqual(R.judge(prod("BMW 3er Touring E46 silver 1:87", "020190"))[2], "maker")     # nobody named
        self.assertEqual(R.judge(prod("Wiking BMW 3er Touring E46 silver 1:87", "020190", "Wiking"))[0], None)
        self.assertEqual(R.judge(prod("Herpa Audi A4 Avant blue 1:87", "020190"))[2], "name")

    def test_the_other_makers_car_with_the_number_is_not_ours(self):
        # an Ebbro Honda sold under 45900 (written EB45900) is not the ERTL baler ERT-45900
        k, rule, why = R.judge(prod("Ebbro Honda S800 Coupe 1966 Yellow 1:43", "EB45900", "Ebbro"))
        self.assertEqual((k, rule), ("45900", "D"))

    def test_a_car_held_twice_stays_with_the_rule_that_found_it_before(self):
        p = prod("Lincoln Continental Mk3 Open Convertible Elvis Presley Red 1958 1:18 Scale Diecast Car - Sun Star", "SUN-4715F")
        self.assertEqual(R.judge(p), ("4715F", "D", ""))

    def test_a_shared_number_needs_the_name(self):
        self.assertEqual(R.judge(prod("Majorette Honda Civic Type R EK9 white", "212051031")),
                         ("MAJORETTE-212051031-HONDA-CIVIC-TYPE-R-EK9-WHITE", "P", ""))
        self.assertEqual(R.judge(prod("Majorette Premium Cars", "212051031"))[2], "shared number, the name does not pick one")
        self.assertEqual(R.judge(prod("Majorette Nissan 1:64", "212051031"))[0], None)                 # two Nissans
        # an assortment number with one row only: the name must still fit in full (ours has a Mazda on the lorry)
        self.assertEqual(R.judge(prod("Majorette JDM Legends Tuning Transporter Isuzu NPR + Honda S2000 1:64", "8504103000"))[2],
                         "name")
        self.assertEqual(R.judge(prod("Majorette Isuzu NPR with Mazda RX-7 FD3S 1:64", "8504103000"))[1], "P")


class Review(unittest.TestCase):
    """Cases the review of 29 Dec 2026 asked for, on rule P."""

    def test_no_readable_maker_stays_unmatched(self):
        self.assertIsNone(R.judge(prod("BMW 3er Touring E46 silver 1:87", "020190"))[0])

    def test_a_vendor_naming_another_maker_is_refused(self):
        self.assertIsNone(R.judge(prod("Herpa BMW 3er Touring E46 silver 1:87", "020190", "Norev"))[0])
        self.assertEqual(R.judge(prod("BMW 3er Touring E46 silver 1:87", "020190", "Herpa"))[:2], ("HER-020190", "P"))

    def test_leading_zeros_are_part_of_the_number(self):
        self.assertEqual(R.judge(prod("Herpa Audi A4 Avant blue metallic 1:87", "012911"))[:2], ("HER-012911", "P"))
        self.assertIsNone(R.judge(prod("Herpa Audi A4 Avant blue metallic 1:87", "12911"))[0])
        self.assertEqual(R.judge(prod("Paragon BMW X5 E53 Sterling Grey LHD 1:18", "02001"))[:2], ("PG-02001", "P"))
        self.assertIsNone(R.judge(prod("Paragon BMW X5 E53 Sterling Grey LHD 1:18", "2001"))[0])

    def test_two_rows_with_one_number_and_no_deciding_name_stay_unmatched(self):
        k, _, why = R.judge(prod("Paragon Nissan Skyline GT-R R34 1:64", "55381"))
        self.assertIsNone(k)
        self.assertEqual(why, "shared number, the name does not pick one")
        self.assertEqual(R.judge(prod("Paragon Nissan Skyline GT-R R34 Midnight Purple 1:64", "55381"))[:2], ("PB-55381", "P"))


class GiveWay(unittest.TestCase):
    """The four rows AGR Models had on other makers' cars on 28 Dec 2026, and what must not move."""
    def setUp(self):
        sr._R["r"] = R
        sr.MADE.clear()
        del sr.GAVE_WAY[:]
        rp.RULES_MADE.clear()
        rp.FX_SHOPS["T"] = ("t.test", "GBP")
        fill = [prod("Filler %d" % i, "Z%d" % i, handle="f%d" % i) for i in range(40)]
        self.products = fill + [
            prod("MotorMax Chrysler Howler Yellow (1/64)", "73601", "MotorMax", handle="howler"),
            prod("Jada Fast & Furious 2011 Bugatti Veyron White (1:32 Scale) (36755)", "36755", "Jada", handle="veyron"),
            prod("Jada F&F Twin Pack - Johnny's Honda S2000 & Jesse's VW Jetta (1:32)", "38362", "Jada", handle="twin1"),
            prod("Jada F&F Twin Pack - Suki's Honda S2000 & Orange JLS Mazda RX-7 (1:32)", "38363", "Jada", handle="twin2"),
            prod("Ebbro Honda S800 Coupe 1966 Yellow 1:43", "45900", "Ebbro", handle="honda")]
        self.prev = {"products": 45, "in": {c: [9.99, "https://t.test/products/" + h, 9.99] for c, h in
                                            (("73601", "howler"), ("36755", "veyron"), ("38362", "twin1"), ("38363", "twin2"))}}
        self.old = rp.crawl, rp.brand_matcher
        rp.crawl = lambda *a: self.products
        rp.brand_matcher = None

    def tearDown(self):
        rp.crawl, rp.brand_matcher = self.old
        del rp.FX_SHOPS["T"]
        os.environ.pop("SHOP_CODE_RULES", None)

    def read(self, prev=None):
        e, _ = rp.read_shop("T", "t.test", "GBP", CAT, {}, {"shops": {"T": self.prev if prev is None else prev}}, "2026-12-29", None,
                            lambda p, u: [p, u, p])
        return e

    def test_the_named_maker_wins_and_the_saved_price_is_let_go(self):
        e = self.read()
        for wrong in ("73601", "36755", "38362", "38363"):
            self.assertNotIn(wrong, e["in"])
            self.assertNotIn(wrong, e["out"])
        self.assertTrue(e["in"]["MOTORMAX-73601"][1].endswith("/howler"))
        self.assertTrue(e["in"]["JADA-36755"][1].endswith("/veyron"))
        # the twin packs leave the figure sets, but a pack is not tied to a row by this module
        self.assertNotIn("JADA-38362", e["in"])
        self.assertEqual(sr.MADE["T"], {"MOTORMAX-73601": "P", "JADA-36755": "P"})

    def test_the_same_on_a_first_read(self):
        e = self.read({})
        self.assertNotIn("73601", e["in"])
        self.assertIn("MOTORMAX-73601", e["in"])

    def test_the_right_maker_on_the_exact_number_stays(self):
        self.assertTrue(self.read()["in"]["45900"][1].endswith("/honda"))
        self.products.append(prod("AUTOart Jaguar E-Type Roadster Series I 3.8 Red 1:18", "73601", "AUTOart", handle="jaguar"))
        e = self.read()
        self.assertTrue(e["in"]["73601"][1].endswith("/jaguar"))
        self.assertTrue(e["in"]["MOTORMAX-73601"][1].endswith("/howler"))

    def test_the_good_prices_on_the_same_numbers_stay(self):
        # FMB and Schaal sell the Brekina bus 36755, ModelCars.com and Canadian Die Cast the figure sets 38362 and 38363
        self.products[41:44] = [
            prod('Brekina 36755 Mercedes Benz O 309 "DB Rufbus" 1:87', "36755", "Brekina", handle="veyron"),
            prod('"Race Day" Two Diecast Figures Set 4 for 1/43 Scale Models by American Diorama', "38362", "American Diorama", handle="twin1"),
            prod('"Race Day" Two Diecast Figures Set 5 for 1/43 Scale Models by American Diorama', "38363", "American Diorama", handle="twin2")]
        e = self.read()
        for k, h in (("36755", "veyron"), ("38362", "twin1"), ("38363", "twin2")):
            self.assertTrue(e["in"][k][1].endswith("/" + h))
        self.assertNotIn("JADA-36755", e["in"])

    def test_a_price_let_go_does_not_come_back_by_the_saved_link_or_the_seed(self):
        seed = {"T": {"73601": "https://t.test/products/howler"}}
        e, _ = rp.read_shop("T", "t.test", "GBP", CAT, seed, {"shops": {"T": self.prev}}, "2026-12-29", None, lambda p, u: [p, u, p])
        self.assertNotIn("73601", {**e["in"], **e["out"]})
        rp.RULES_MADE["T"] = dict(sr.MADE["T"])
        e2, _ = rp.read_shop("T", "t.test", "GBP", CAT, seed, {"shops": {"T": e}}, "2026-12-30", None, lambda p, u: [p, u, p])
        self.assertNotIn("73601", {**e2["in"], **e2["out"]})
        self.assertEqual(e2["in"], e["in"])

    def test_a_failed_or_short_read_changes_nothing(self):
        def fail(*a):
            raise RuntimeError("refused")
        rp.crawl = fail
        self.assertIsNone(self.read())                    # the job then keeps the shop's old entry as it is
        rp.crawl = lambda *a: self.products[:10]
        self.assertIsNone(self.read())
        self.assertEqual(sr.GAVE_WAY, [])
        self.assertIn("73601", self.prev["in"])

    def test_a_number_only_code_naming_another_maker_and_another_car_is_let_go(self):
        self.products += [prod("Tomica Nissan Fairlady Z Nismo GT500 (No 13) (1:65 Scale) Takara Tomy", "188704", "Tomica", handle="tomica"),
                          prod("1/64 Land Rover Defender 90 2015 RHD Silver - AR Box - 610202001", "610202001", "AR Box", handle="arbox")]
        self.prev["in"]["188704"] = [5.0, "https://t.test/products/tomica", 5.0]
        e = self.read()
        self.assertNotIn("188704", {**e["in"], **e["out"]})
        self.assertTrue(e["in"]["610202001"][1].endswith("/arbox"))      # the same car, filed under another maker here: stays
        self.products[-2] = prod("Nissan Fairlady Z Nismo GT500 1:65", "188704", "", handle="tomica")
        self.assertIn("188704", self.read()["in"])                        # no maker we know is named: stays

    def test_a_page_shop_gets_the_maker_check_and_no_new_ties(self):
        del rp.FX_SHOPS["T"]
        try:
            e = self.read()
        finally:
            rp.FX_SHOPS["T"] = ("t.test", "GBP")
        self.assertNotIn("73601", {**e["in"], **e["out"]})
        self.assertNotIn("MOTORMAX-73601", e["in"])

    def test_no_maker_named_changes_nothing(self):
        self.products[40] = prod("Chrysler Howler Yellow (1/64)", "73601", "", handle="howler")
        e = self.read()
        self.assertTrue(e["in"]["73601"][1].endswith("/howler"))
        self.assertNotIn("MOTORMAX-73601", e["in"])

    def test_switched_off_nothing_gives_way(self):
        os.environ["SHOP_CODE_RULES"] = "off"
        e = self.read()
        self.assertIn("73601", e["in"])
        self.assertNotIn("MOTORMAX-73601", e["in"])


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


class PrintedNumbers(unittest.TestCase):
    """tools/printed_numbers.csv: the printed number of a row with our letters, as the catalogue session writes it."""

    def setUp(self):
        import tempfile
        self.f = tempfile.NamedTemporaryFile("w", suffix=".csv", delete=False, encoding="utf-8")
        self.f.write("printed_number,our_number,maker\n18-26032YL,BBU-1826032YL,Bburago\n020190,HER-020190,Norev\n"
                     "0024,TRO-0024,Trofeu\n99999,NOT-THERE,Herpa\n")
        self.f.close()
        rows = ROWS + [row("BBU-1826032YL", "Bburago", "Ferrari SF90 Stradale", "1/18", "Ferrari"),
                       row("TRO-0024", "Trofeu", "Ford Escort RS 1600", "1/43", "Ford")]
        self.P = sr.printed_numbers(self.f.name)
        self.R = sr.Rules(rows, {}, {}, CAT | {"BBU-1826032YL", "TRO-0024"}, {}, self.P)

    def tearDown(self):
        os.unlink(self.f.name)

    def test_the_file_gives_the_number_without_the_letters_table(self):
        self.assertEqual(self.R.cat["BBU-1826032YL"]["bare"], "1826032YL")
        self.assertEqual(self.R.judge(prod("Bburago 1:18 Ferrari SF90 Stradale yellow", "18-26032YL"))[:2], ("BBU-1826032YL", "P"))
        self.assertIsNone(self.R.judge(prod("Ferrari SF90 Stradale yellow 1:18", "18-26032YL"))[0])   # maker not named

    def test_a_line_for_another_maker_or_a_row_not_held_is_ignored(self):
        self.assertNotIn("bare", self.R.cat["HER-020190"])       # the file says Norev, the row is Herpa: not used
        self.assertNotIn("99999", self.R.bare)

    def test_a_short_number_is_kept_but_never_trusted(self):
        self.assertIsNone(self.R.judge(prod("Trofeu Ford Escort RS 1600 1:43", "0024"))[0])

    def test_no_file_is_no_error(self):
        self.assertEqual(sr.printed_numbers(self.f.name + ".none"), {})


class CompareMakers(unittest.TestCase):
    """tools/compare_price_makers.py: a page that lands on another maker's car is found, unless the move is allowed."""

    def test_moves(self):
        import compare_price_makers as cm
        maker = {"73601": "AUTOart", "MOTORMAX-73601": "Motor Max", "S8454": "Spark", "S8454B": "Spark"}.get
        b = {"shops": {"T": {"in": {"73601": [1, "https://t.test/products/howler"], "S8454": [2, "https://t.test/products/p"]}}}}
        a = {"shops": {"T": {"in": {"MOTORMAX-73601": [1, "https://www.t.test/products/howler?x=1"], "S8454B": [2, "https://t.test/products/p"]}}}}
        self.assertEqual(cm.moves(b, a, maker), [("T", "t.test/products/howler", "73601", "MOTORMAX-73601")])
        self.assertEqual(cm.moves(b, a, maker, {("T", "73601", "MOTORMAX-73601")}), [])
        self.assertEqual(cm.moves(b, b, maker), [])


def _main_refresh():
    """Load origin/main's refresh_prices.py, so test 4 can compare with main's own result."""
    import importlib.util
    import subprocess
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    src = subprocess.check_output(["git", "show", "origin/main:tools/refresh_prices.py"], cwd=root)
    path = os.path.join(tempfile.mkdtemp(prefix="main_rp_"), "refresh_prices.py")
    with open(path, "wb") as f:
        f.write(src)
    spec = importlib.util.spec_from_file_location("refresh_prices_main", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class DemandedBeforeLive(unittest.TestCase):
    """Five of the six cases the review of 30 Dec 2026 asked for. The sixth is in test_save_prices.py."""

    EXTRA = [
        row("HW26-JHX97", "Hot Wheels", "Hot Wheels '17 Ford F-150 Raptor Oxford White Metallic", "1:64", "Ford"),
        row("51269", "Maisto", "Ford Mustang Boss 302 orange", "1:24", "Ford"),
        row("ACME-1", "ACME", "Ford GT", "1:18", "Ford"),
        row("1920", "Siku", "Mercedes-Benz Sprinter DHL Parcel Service", None, "Mercedes-Benz"),
        row("BUS001", "IXO Models", "GREYHOUND SCENICRUISER 1956 Blue/Silver/white", "1:43", "Other"),
        row("TINY-1", "Tiny", "Tiny City Toyota Hiace", "1:64", "Toyota"),
        row("JKF08", "Matchbox", "Matchbox 2021 Cadillac CT5-V", "1:64", "Cadillac"),
    ]

    def setUp(self):
        self.rows = ROWS + self.EXTRA
        self.cat = {r["n"] for r in self.rows}
        self.R = sr.Rules(self.rows, {}, {}, self.cat, LETTERS)
        sr._R["r"] = self.R
        sr.MADE.clear()
        rp.RULES_MADE.clear()
        rp.FX_SHOPS["T"] = ("t.test", "GBP")
        self.old = rp.crawl, rp.brand_matcher
        rp.brand_matcher = None

    def tearDown(self):
        rp.crawl, rp.brand_matcher = self.old
        rp.FX_SHOPS.pop("T", None)
        os.environ.pop("SHOP_CODE_RULES", None)
        rp.RULES_MADE.clear()

    def read(self, products, prev):
        rp.crawl = lambda *a: products
        e, _ = rp.read_shop("T", "t.test", "GBP", self.cat, {}, {"shops": {"T": prev}}, "2026-12-29", None,
                            lambda p, u: [p, u, p])
        return e

    def fill(self):
        return [prod("Filler %d" % i, "Z%d" % i, handle="f%d" % i) for i in range(40)]

    def priced(self, entry):
        return {c: row[1] for c, row in {**entry["in"], **{c: [None, u] for c, u in entry["out"].items()}}.items()
                if not c.startswith("Z")}

    def test_1_a_two_car_set_is_never_priced_on_a_single_car(self):
        team = prod("Hot Wheels Team Transport #96 - Rob'N Pinks / '17 Ford F-150 Raptor", "JHX97", "Hot Wheels")
        got = self.R.judge(team)
        self.assertIsNone(got[0], "Team Transport set tied to the single car HW26-JHX97: %r" % (got,))
        for title in ("Hot Wheels Twin Pack '17 Ford F-150 Raptor Oxford White Metallic",
                      "Hot Wheels 2-Pack '17 Ford F-150 Raptor Oxford White Metallic"):
            got = self.R.judge(prod(title, "JHX97", "Hot Wheels"))
            self.assertIsNone(got[0], "%s tied to the single car: %r" % (title, got))

    def test_2_diecast64_51269_and_modelcarshop_1920_are_released(self):
        products = self.fill() + [
            prod("ACME Ramp Truck with Ford Mustang Boss 302", "51269", "ACME", handle="acme"),
            prod("Mercedes-Benz SL AMG", "1920", "", handle="sl")]
        prev = {"products": 42, "in": {
            "51269": [9.99, "https://t.test/products/acme", 9.99],
            "1920": [9.99, "https://t.test/products/sl", 9.99]}}
        got = self.priced(self.read(products, prev))
        self.assertNotIn("51269", got, "Diecast64 51269 kept: ACME ramp truck with a Mustang stays on Maisto 51269: %r" % (got,))
        self.assertNotIn("1920", got, "modelcarshop.ch 1920 kept: Mercedes SL AMG stays on Siku Sprinter 1920: %r" % (got,))

    def test_3_a_lettered_code_naming_another_maker_is_refused(self):
        products = self.fill() + [
            prod("Tiny City Bus", "BUS001", "Tiny City", handle="bus"),
            prod("Hot Wheels 2021 Cadillac CT5-V", "JKF08", "Hot Wheels", handle="jkf")]
        prev = {"products": 42, "in": {
            "BUS001": [9.99, "https://t.test/products/bus", 9.99],
            "JKF08": [9.99, "https://t.test/products/jkf", 9.99]}}
        got = self.priced(self.read(products, prev))
        self.assertNotIn("BUS001", got, "BUS001 kept: Tiny City bus stays on the IXO row: %r" % (got,))
        self.assertNotIn("JKF08", got, "JKF08 kept: Hot Wheels listing stays on the Matchbox row: %r" % (got,))

    def test_4_off_after_on_equals_mains_result_exactly(self):
        products = self.fill() + [
            prod("MotorMax Chrysler Howler Yellow (1/64)", "73601", "MotorMax", handle="howler"),
            prod("Tomica Nissan Fairlady Z Nismo GT500 (No 13) (1:65 Scale) Takara Tomy", "188704", "Tomica", handle="tomica")]
        prev = {"products": 42, "in": {
            "73601": [3.99, "https://t.test/products/howler", 3.99],
            "188704": [8.99, "https://t.test/products/tomica", 8.99]}}
        on = self.read(products, prev)
        self.assertNotIn("73601", self.priced(on))
        self.assertNotIn("188704", self.priced(on))
        rp.RULES_MADE.clear()
        rp.RULES_MADE["T"] = dict(sr.MADE.get("T") or {})
        os.environ["SHOP_CODE_RULES"] = "off"
        off = self.read(products, on)
        main_rp = _main_refresh()
        old = main_rp.crawl, main_rp.brand_matcher
        main_rp.FX_SHOPS["T"] = ("t.test", "GBP")
        main_rp.crawl = lambda *a: products
        main_rp.brand_matcher = None
        try:
            main_e, _ = main_rp.read_shop("T", "t.test", "GBP", self.cat, {}, {"shops": {"T": prev}}, "2026-12-29", None,
                                          lambda p, u: [p, u, p])
        finally:
            main_rp.crawl, main_rp.brand_matcher = old
            main_rp.FX_SHOPS.pop("T", None)
        self.assertEqual(off["in"], main_e["in"], "off after on prices differ from main: off %r main %r" % (off["in"], main_e["in"]))
        self.assertEqual(off["out"], main_e["out"], "off after on sold-out rows differ from main: off %r main %r" % (off["out"], main_e["out"]))
        self.assertIn("73601", self.priced(off), "main prices 73601, so off after on must too: %r" % (self.priced(off),))
        self.assertIn("188704", self.priced(off), "main prices 188704, so off after on must too: %r" % (self.priced(off),))

    def test_6_the_not_live_clean_up_also_drops_the_rules_record(self):
        folder = tempfile.mkdtemp(prefix="rules_clean_")
        titles = os.path.join(folder, "shop_titles.json")
        with open(titles, "w", encoding="utf-8") as f:
            json.dump({"v": 1, "shops": {"Alpha": {"GONE1": ["Gone", "g"], "KEEP1": ["Keep", "k"]}},
                       "rules": {"Alpha": {"GONE1": "C", "KEEP1": "D"}}}, f)
        result = {"shops": {"Alpha": {"ok": True, "in": {"GONE1": [1, "u"], "KEEP1": [2, "v"]}, "out": {}}}}
        old = rp.live_catalogue_codes
        rp.live_catalogue_codes = lambda catalogue: {"KEEP1"}
        try:
            rp.drop_keys_not_live(result, titles, {"KEEP1", "GONE1"})
        finally:
            rp.live_catalogue_codes = old
        with open(titles, encoding="utf-8") as f:
            saved = json.load(f)
        self.assertNotIn("GONE1", result["shops"]["Alpha"]["in"])
        self.assertNotIn("GONE1", saved["shops"]["Alpha"])
        self.assertNotIn("GONE1", (saved.get("rules") or {}).get("Alpha") or {},
                         "rules record still holds the removed code: %r" % (saved.get("rules"),))
        self.assertEqual((saved.get("rules") or {}).get("Alpha", {}).get("KEEP1"), "D")


class PoundShopLoop(unittest.TestCase):
    """AGR Models is read by the pound-shop loop in main(), not by read_shop."""

    EXTRA = DemandedBeforeLive.EXTRA

    def setUp(self):
        self.rows = ROWS + self.EXTRA
        self.cat = {r["n"] for r in self.rows}
        self.R = sr.Rules(self.rows, {}, {}, self.cat, LETTERS)
        sr._R["r"] = self.R
        sr.MADE.clear()
        rp.RULES_MADE.clear()
        self.folder = tempfile.mkdtemp(prefix="pound_")
        self.cat_path = os.path.join(self.folder, "catalogue.txt")
        with open(self.cat_path, "w", encoding="utf-8") as f:
            f.write("".join(c + "|x\n" for c in sorted(self.cat)))
        self.seed = os.path.join(self.folder, "seed.json")
        with open(self.seed, "w", encoding="utf-8") as f:
            json.dump({}, f)
        self.prev = os.path.join(self.folder, "prev.json")
        self.titles = os.path.join(self.folder, "titles.json")
        self.out = os.path.join(self.folder, "out.json")
        self.old = {k: getattr(rp, k) for k in ("crawl", "brand_matcher", "SHOPS", "FX_SHOPS", "prefetch",
                                                "machrun_refresh", "page_refresh", "page_only_refresh",
                                                "woo_refresh", "sitemap_refresh", "live_catalogue_codes")}
        rp.brand_matcher = None
        rp.SHOPS = {"T": "t.test"}
        rp.FX_SHOPS = {}
        rp.prefetch = lambda *a, **k: None
        for name in ("machrun_refresh", "page_refresh", "page_only_refresh", "woo_refresh", "sitemap_refresh"):
            setattr(rp, name, lambda *a, **k: None)
        rp.live_catalogue_codes = lambda catalogue: None
        os.environ["PRICE_ROTATE_DAYS"] = "1"

    def tearDown(self):
        for k, v in self.old.items():
            setattr(rp, k, v)
        os.environ.pop("SHOP_CODE_RULES", None)
        os.environ.pop("PRICE_ROTATE_DAYS", None)
        rp.RULES_MADE.clear()

    def write_prev(self, ins, rules=None):
        with open(self.prev, "w", encoding="utf-8") as f:
            json.dump({"v": 1, "shops": {"T": {"ok": True, "checked": "2026-12-28", "products": 42, "in": ins, "out": {}}}}, f)
        titles = {"v": 1, "shops": {"T": {c: ["t", c] for c in ins}}, "stats": {}}
        if rules:
            titles["rules"] = {"T": rules}
        with open(self.titles, "w", encoding="utf-8") as f:
            json.dump(titles, f)

    def run_main(self, products):
        rp.RULES_MADE.clear()
        rp.TITLES.clear()
        rp.STATS.clear()
        sr.MADE.clear()
        rp.crawl = lambda *a, **k: products
        sys.argv = ["refresh_prices.py", "--catalogue", self.cat_path, "--seed", self.seed, "--prev", self.prev,
                    "--out", self.out, "--titles-out", self.titles, "--cache", self.folder]
        rp.main()
        with open(self.out, encoding="utf-8") as f:
            return json.load(f)

    def fill(self):
        return [prod("Filler %d" % i, "Z%d" % i, handle="f%d" % i) for i in range(40)]

    def test_pound_shop_releases_the_set_and_the_lettered_wrong_maker(self):
        products = self.fill() + [
            prod("Hot Wheels Team Transport #96 - Rob'N Pinks / '17 Ford F-150 Raptor", "JHX97", "Hot Wheels", handle="team"),
            prod("Tiny City Bus", "BUS001", "Tiny City", handle="bus"),
            prod("Hot Wheels 2021 Cadillac CT5-V", "JKF08", "Hot Wheels", handle="jkf")]
        self.write_prev({
            "HW26-JHX97": [19.99, "https://t.test/products/team"],
            "BUS001": [9.99, "https://t.test/products/bus"],
            "JKF08": [9.99, "https://t.test/products/jkf"]})
        got = self.run_main(products)["shops"]["T"]["in"]
        self.assertNotIn("HW26-JHX97", got, "pound shop kept the Team Transport set on the single car: %r" % (got,))
        self.assertNotIn("BUS001", got)
        self.assertNotIn("JKF08", got)
        products = self.fill() + [
            prod("Hot Wheels '17 Ford F-150 Raptor Oxford White Metallic", "JHX97", "Hot Wheels", handle="single")]
        self.write_prev({})
        got = self.run_main(products)["shops"]["T"]["in"]
        self.assertTrue(got.get("HW26-JHX97", [None, ""])[1].endswith("/single"),
                        "pound shop lost the single-car listing: %r" % (got.get("HW26-JHX97"),))

    def test_off_after_on_strips_rule_rows_of_a_shop_not_read(self):
        self.write_prev({"76FE005": [9.99, "https://t.test/products/escort"],
                         "S8454": [9.99, "https://t.test/products/exact"]},
                        rules={"76FE005": "D"})
        rp.SHOPS = {}
        os.environ["SHOP_CODE_RULES"] = "off"
        got = self.run_main(self.fill())
        self.assertNotIn("76FE005", got["shops"]["T"]["in"])
        self.assertIn("S8454", got["shops"]["T"]["in"])
        with open(self.titles, encoding="utf-8") as f:
            titles = json.load(f)
        self.assertFalse((titles.get("rules") or {}).get("T"))


if __name__ == "__main__":
    unittest.main()

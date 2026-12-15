"""Tests for tools/brand_matcher.py (python3 -m unittest tools/test_brand_matcher.py). No network."""
import os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import brand_matcher as bm

ROWS = [
    dict(n="33150-B", br="Greenlight", t="2013 International Durastar Box Van, United Parcel Service", sc="1:64"),
    dict(n="30495-A", br="Greenlight", t="Ford Bronco Red", sc="1:64"),
    dict(n="30495-B", br="Greenlight", t="Ford Bronco Blue", sc="1:64"),
    dict(n="LV-N269a", br="Tomica Limited Vintage NEO", t="Honda S2000 (99)", sc="1:64"),
    dict(n="HW24-HTB65", br="Mainline", t="Hot Wheels Lolux", yr=2024),
    dict(n="64S251", br="Spark", t="Genesis GMR-001 Test", sc="1:64"),
    dict(n="537255681", br="Minichamps 1/43", t="MCLAREN FORMULA 1 TEAM MCL39 - OSCAR PIASTRI", sc="1:43"),
    dict(n="310940", br="Norev", t="Renault 4L 1966 Rouge Esterel", sc="1:43"),
    dict(n="MGT00853", br="Mini GT", t="Porsche 911 (992) GT3 RS Weissach Package White with Indigo Blue", sc="1:64"),
    dict(n="TOM-no-69-aquarium-truck", br="Tomica", t="No. 69 Aquarium Truck"),
]
M = bm.Matcher(ROWS)


def prod(title, sku="", vendor="", tags=(), variant_title="Default Title", ptype=""):
    return dict(title=title, vendor=vendor, product_type=ptype, tags=list(tags), handle="h",
                variants=[dict(sku=sku, title=variant_title, price="9.99", available=True)])


class Tests(unittest.TestCase):
    def ok(self, p, key):
        r = M.classify(p)
        self.assertEqual((r["status"], r["keys"], r["hold"]), ("confident", [key], ""), r)

    def test_shop_prefix_is_stripped(self):
        self.ok(prod("2013 International Durastar Box Van - United Parcel Service", "GL-HD15-33150-B", "Greenlight"), "33150-B")
        self.ok(prod("Genesis GMR-001 Test 1:64 Scale Diecast Car - Spark", "SPA 64S251", "Spark"), "64S251")
        self.ok(prod("McLaren F1 Team MCL39 Oscar Piastri", "MIN 537 255681", "Minichamps"), "537255681")
        self.ok(prod("1966 Renault 4L (Esterel Red)", "NV-310940", "Norev"), "310940")
        self.ok(prod("Hot Wheels - Lolux Grey (SC) HTB65 (2024 HW Modified)", "HTB65", "Hot Wheels"), "HW24-HTB65")

    def test_tlv_code_in_title(self):
        self.ok(prod("Tomica Limited Vintage Neo LV-N269a Honda S2000 99 year", "B-009-002", "Takara Tomy"), "LV-N269a")

    def test_minigt_printed_number(self):
        self.ok(prod("Mini GT #853 Porsche 911 (992) GT3 RS Weissach Package White Indigo Blue", "", "Mini GT"), "MGT00853")

    def test_never_guessed(self):
        self.assertEqual(M.classify(prod("Tomica No. 69 Aquarium Truck", "", "Takara Tomy"))["status"], "none")   # Tomica stays off
        self.assertEqual(M.classify(prod("Greenlight something", "ZZ-99999", "Greenlight"))["status"], "none")
        self.assertEqual(M.classify(prod("Some car", "310940", "Solido"))["status"], "none")                       # wrong brand

    def test_base_number_is_doubtful(self):
        r = M.classify(prod("Ford Bronco", "GLT30495", "Greenlight"))
        self.assertEqual(r["status"], "doubtful")

    def test_name_and_scale_checks(self):
        r = M.classify(prod("Completely different truck", "NV-310940", "Norev"))
        self.assertEqual(r["status"], "doubtful")
        r = M.classify(prod("Genesis GMR-001 Test 1:18", "SPA 64S251", "Spark"))
        self.assertEqual(r["status"], "doubtful")

    def test_condition_is_held_back(self):
        for t, tags, vt in [("Hot Wheels - Lolux Grey HTB65 (Card Creased)", (), ""), ("Hot Wheels Lolux HTB65", ("preowned",), ""),
                            ("Hot Wheels Lolux HTB65", (), "B-Stock"), ("Hot Wheels Lolux HTB65 3-Pack", (), "")]:
            r = M.classify(prod(t, "HTB65", "Hot Wheels", tags, vt or "Default Title"))
            self.assertEqual(r["status"], "confident")
            self.assertTrue(r["hold"], (t, r))

    def test_apply_leaves_existing_matches_alone(self):
        bm._M.clear(); bm._M["m"] = M
        keys = {r["n"] for r in ROWS}
        p1 = prod("Hot Wheels - Lolux Grey HTB65", "HTB65", "Hot Wheels"); p1["handle"] = "a"
        p2 = prod("Genesis GMR-001 Test 1:64", "SPA 64S251", "Spark"); p2["handle"] = "b"
        recs = {"a": ("a", False, [("HTB65", 2.5, True)]), "b": ("b", False, [("SPA 64S251", 40.0, True)]), "c": ("c", False, [("64S251", 55.0, True)])}
        by_sku = {"64S251": recs["c"]}                   # held by the existing rules: must not move
        bm.apply("T", [p1, p2], keys, recs, by_sku, {}, single=True)
        self.assertEqual(by_sku["64S251"], recs["c"])
        self.assertEqual(by_sku["HW24-HTB65"], recs["a"])


if __name__ == "__main__":
    unittest.main()

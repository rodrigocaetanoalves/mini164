import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mercari_sold_reader as R

SEARCH = '''
<html><body>
<p>MGT00140 の検索結果</p>
<p>売り切れ</p>
<ul>
<li data-testid="item-cell"><a href="/item/m85077771489"><span>SOLD</span> MINIGT LIBERTY WALK Nissan GT-RR35 JPS</a></li>
<li data-testid="item-cell"><a href="/item/m11111111111"><span>販売中</span> MINI GT on sale</a></li>
</ul>
</body></html>
'''

ITEM_SOLD = '''
<html><head>
<title>MINIGT LIBERTY WALK Nissan GT-RR35 JPS - メルカリ</title>
<meta name="product:price:amount" content="8700"/>
<meta name="product:price:currency" content="JPY"/>
</head><body>
<p>MINIGT LIBERTY WALK Nissan GT-RR35 JPS</p>
<p>¥ 8,700</p>
<p>売り切れました</p>
<p>1か月前</p>
<h2>商品の説明</h2>
<p>型番: MGT00140-R 未開封のまま保管していました。あくまで中古品です</p>
<h2>商品の情報</h2>
<p>商品の状態 新品、未使用</p>
<p>送料込み(出品者負担)</p>
</body></html>
'''

ITEM_SALE = ITEM_SOLD.replace("売り切れました", "購入手続きへ")


class Reader(unittest.TestCase):
    def setUp(self):
        self.catalogue = {
            "MGT00140": {"car_number": "MGT00140", "brand": "Mini GT", "scale": "1:64", "is_set": False},
            "MGT00141": {"car_number": "MGT00141", "brand": "Mini GT", "scale": "1:64", "is_set": False},
        }

    def test_search_keeps_sold_sticker_and_item_ids(self):
        parsed = R.parse_search(SEARCH)
        ids = [c["listing_id"] for c in parsed["cards"]]
        self.assertEqual(ids, ["m85077771489", "m11111111111"])
        self.assertTrue(parsed["cards"][0]["sold_sticker"])
        self.assertFalse(parsed["cards"][1]["sold_sticker"])

    def test_item_sold_reads_yen_code_and_unknown_sale_date(self):
        item = R.parse_item(ITEM_SOLD, "m85077771489")
        self.assertTrue(item["sold"])
        self.assertEqual(item["price"], 8700)
        self.assertEqual(item["currency"], "JPY")
        self.assertEqual(item["relative_age"], "1か月前")
        rec = R.record_from_item(item, self.catalogue, "2026-12-23", {"rate": 0.005, "on": "2026-12-23"})
        self.assertEqual(rec["car_number"], "MGT00140")
        self.assertEqual(rec["source"], "mercari_jp")
        self.assertIsNone(rec["sold_on"])
        self.assertFalse(rec["sale_date_known"])
        self.assertEqual(rec["observed_sold_on"], "2026-12-23")
        self.assertEqual(rec["price"], 8700)
        self.assertEqual(rec["currency"], "JPY")

    def test_on_sale_item_is_not_sold(self):
        item = R.parse_item(ITEM_SALE, "m85077771489")
        self.assertFalse(item["sold"])

    def test_suffix_code_matches_catalogue_base(self):
        code, row = R.match_code("型番: MGT00140-R", self.catalogue)
        self.assertEqual(code, "MGT00140")
        self.assertEqual(row["brand"], "Mini GT")

    def test_chase_and_bundle_are_tagged(self):
        self.assertEqual(R.classify_listing("Mini GT chase MGT00140", "", "新品、未使用"), "chase")
        self.assertEqual(R.classify_listing("MINI GT 3台セット", "", "新品、未使用"), "set_bundle")
        self.assertEqual(R.classify_listing("Mini GT MGT00140", "", "目立った傷や汚れなし"), "opened_preowned")

    def test_plain_search_without_cards_is_empty_not_invented(self):
        parsed = R.parse_search("<html><body>MGT00140 の検索結果 売り切れ</body></html>")
        self.assertEqual(parsed["cards"], [])

    def test_shipping_yen_is_not_taken_as_the_sold_price(self):
        markup = ITEM_SOLD.replace("<p>¥ 8,700</p>", "<p>US$ 56.47</p><p>送料 ¥450</p>")
        item = R.parse_item(markup, "m85077771489")
        self.assertEqual(item["price"], 8700)
        self.assertEqual(item["currency"], "JPY")

    def test_short_unrelated_code_is_not_matched(self):
        catalogue = dict(self.catalogue)
        catalogue["GT280"] = {"car_number": "GT280", "brand": "GT Spirit", "scale": "1:18", "is_set": False}
        code, row = R.match_code("Titleist GT280 mini driver", catalogue)
        self.assertIsNone(code)
        self.assertIsNone(row)

    def test_unmatched_diecast_is_kept_and_touch_panels_are_dropped(self):
        self.assertTrue(R.is_diecast_listing("MINI GT 1/64 トヨタ ヴェルファイア"))
        self.assertTrue(R.is_diecast_listing("【新品未開封】マジョレット ショールーム NISSAN GT-R"))
        self.assertFalse(R.is_diecast_listing("三菱電機 タッチパネル GT2103-PMBD GOT2000シリーズ GT21"))
        self.assertFalse(R.is_diecast_listing("Titleist GT280 ミニドライバー 未使用"))
        self.assertFalse(R.is_diecast_listing("CASIO G-SHOCK MT-G-B3000BD-1AJF 専用箱付き"))
        self.assertTrue(R.keep_sold_row({"car_number": "MGT00140", "title": "anything"}))
        self.assertFalse(R.keep_sold_row({"car_number": None, "title": "三菱電機 タッチパネル GT2103-PMBD"}))

    def test_rotation_covers_every_brand_over_successive_days(self):
        catalogue = {
            "MGT00140": {"car_number": "MGT00140", "brand": "Mini GT", "scale": "1:64", "is_set": False},
            "HW1": {"car_number": "HW1", "brand": "Hot Wheels", "scale": "1:64", "is_set": False},
            "SP1": {"car_number": "SP1", "brand": "Spark", "scale": "1:43", "is_set": False},
        }
        codes = R.rotation_codes(catalogue)
        self.assertEqual(codes[0], "MGT00140")
        self.assertEqual(set(codes), {"MGT00140", "HW1", "SP1"})
        state = {"cursor": 0}
        seen = []
        for _ in range(3):
            batch, state = R.next_rotation_batch(codes, state, 1)
            seen.extend(batch)
        self.assertEqual(seen, codes)
        batch, state = R.next_rotation_batch(codes, state, 1)
        self.assertEqual(batch, ["MGT00140"])


if __name__ == "__main__":
    unittest.main()

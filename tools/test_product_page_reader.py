import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import product_page_reader as R

SHOPSERVE = '''<h2 class="goods"><a href="/SHOP/SP-F2050.html">スパーク 1/43 ブラバム BT36</a></h2>
<div class="fixed">通常価格: <s>13,970円(税込)</s></div><div class="price">セール価格: <span> 12,573円</span>(税込)</div>
<h2 class="goods"><a href="/SHOP/SP-X1.html">スパーク 1/43 テスト</a></h2><div class="price">SOLD OUT 9,000円(税込)</div>
<p>1/29ページ</p>'''
GP21 = '''<section class="column4"><h2><a href="/SHOP/202612081607.html" title="x">【スパーク(64S080)】1/64 マクラーレン</a></h2>
<p class="price"><span class="selling_price">&#165;3,300</span><span class="taxin">(税込)</span></p><p class="sps-itemList-stockDisp">在庫 ○</p></section>
<div class="quantity">45件中1件～16件を表示</div>'''
MAKESHOP = '''<div class="M_innerBox"><p class="M_cl_name"><a href="/shopdetail/000000158533/spark_new/page1/order/">新品 S7396 スパーク 1/43 Ligier</a></p>
<p class="M_cl_price"><span class="M_cl_taxPrice">税込 13,970円</span></p></div><a href="/shopbrand/spark_new/page10/">10</a>'''


class Reader(unittest.TestCase):
    def test_shopserve(self):
        rows, pages = R.shopserve_list(SHOPSERVE, "https://x.jp/")
        self.assertEqual(pages, 29)
        self.assertEqual(rows[0]["price"], 12573.0)          # the sale price, tax included
        self.assertTrue(rows[0]["avail"])
        self.assertFalse(rows[1]["avail"])                   # sold out is never priced

    def test_gp21(self):
        rows, pages = R.shopserve_list2(GP21, "https://x.jp/")
        self.assertEqual(rows[0]["price"], 3300.0)
        self.assertEqual(pages, 3)
        self.assertEqual(R.code_in_title(rows[0]["title"]), "64S080")

    def test_makeshop(self):
        rows, pages = R.makeshop_list(MAKESHOP, "https://x.jp/")
        self.assertEqual((rows[0]["price"], pages), (13970.0, 10))
        self.assertEqual(R.code_in_title(rows[0]["title"]), "S7396")

    def test_condition_words_reach_listing_tags(self):
        p = R.product("https://x/1", "新品 S1 スパーク 1/43 箱傷み", "S1", 100.0, True)
        self.assertIn("damaged", p["title"])
        p = R.product("https://x/2", "スパーク 直筆サイン入", "S2", 100.0, True)
        self.assertIn("signed", p["title"])
        self.assertEqual(R.product("https://x/3", "ノレブ 1/43 ルノー", "517421", 5.0, True)["vendor"], "Norev")

    def test_robots_refusal(self):
        f = R.Fetcher("example.invalid", "/tmp/ld111_test_cache")
        f.robots = "User-agent: *\nDisallow: /searchresults?nobotcode\n"
        self.assertIsNone(f.get("https://example.invalid/searchresults?nobotcode=1"))
        self.assertEqual(len(f.refused), 1)


if __name__ == "__main__":
    unittest.main()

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


def _kb_article(pid, title, brand, price, sold=False, pre=False):
    flags = '<li class="product-flag new">New</li>' + ('<li class="product-flag out_of_stock">Sold Out</li>' if sold else '')
    detail = '<div class="product-detail"><p>Reserve this model today with only a 30% deposit.</p></div>' if pre else '<div class="product-detail"></div>'
    label = '<div class="presta_pre_order_label"> <span class="presta_pre_order_label_span">Preorder</span></div>' if pre else ''
    url = 'https://kidbx.com/Model-Cars/%d-x.html' % pid
    return ('<article class="product_item"><div class="product-miniature" data-id-product="%d"><a href="%s" class="thumbnail product-thumbnail"></a>'
            '<ul class="product-flags js-product-flags">%s</ul><span class="product-brand">%s</span>'
            '<span class="h3 product-title"><a href="%s" content="%s">%s</a></span>%s'
            '<div class="product-price-and-shipping"> <span class="price">%s</span>%s</div></article>'
            % (pid, url, flags, brand, url, url, title, detail, price, label))


KIDBX = (_kb_article(1, 'Norev Mercedes S Class AMG 2021 1:18 Model Car White', 'Norev', '&euro;108.40')
         + _kb_article(2, 'Mr Collection LAMBORGHINI COUNTACH 2021 1:18 Model Car RED', 'Mr Collection', '&euro;503.36', sold=True)
         + _kb_article(3, 'GT Spirit Porsche RWB 2025 1:18 Model Car Red', 'GT Spirit', '&euro;27.48', pre=True)
         + '<a href="https://kidbx.com/19-Model-Cars?page=2">2</a><a href="https://kidbx.com/19-Model-Cars?page=37">37</a>')


class KidBX(unittest.TestCase):
    def test_list(self):
        rows, pages = R.prestashop_list(KIDBX, 'https://kidbx.com/')
        self.assertEqual((len(rows), pages), (3, 37))
        self.assertEqual((rows[0]['price'], rows[0]['brand'], rows[0]['avail'], rows[0]['pre']), (108.40, 'Norev', True, False))
        self.assertFalse(rows[1]['avail'])                   # sold out is skipped
        self.assertTrue(rows[2]['pre'])                      # a preorder price is the 30% deposit, so it is skipped
        self.assertEqual(R.euro('&euro;1,249.00'.replace('&euro;', '\u20ac')), 1249.0)

    def test_product_page_reference(self):
        page = '<script>{"@type": "Product", "sku": "183807", "offers": {"availability": "https://schema.org/InStock"}}</script>'
        self.assertEqual(R.prestashop_page(page), {'code': '183807', 'avail': True, 'pre': False})
        page2 = '<div class="product-reference"> <label class="label">Reference :</label> <span itemprop="sku">GP168CWD</span></div>'
        self.assertEqual(R.prestashop_page(page2)['code'], 'GP168CWD')

    def test_paging(self):
        self.assertEqual(R.paged('/19-Model-Cars', 2), '/19-Model-Cars?page=2')
        self.assertEqual(R.paged('/20-Model-Trucks', 1), '/20-Model-Trucks')
        self.assertEqual(R.paged('/modellautos/norev/', 2), '/modellautos/norev/?p=2')

    def test_shop_is_live_and_distinct_from_kidbox(self):
        self.assertIn('KidBX', R.LIVE)
        self.assertEqual(R.SHOPS['KidBX']['host'], 'kidbx.com')
        self.assertEqual(R.SHOPS['KidBox']['host'], 'www.kidbox.co.jp')
        self.assertEqual(R.SHOPS['KidBX']['lists'], ['/19-Model-Cars', '/20-Model-Trucks'])

    def test_refs_roundtrip(self):
        import tempfile
        f = os.path.join(tempfile.mkdtemp(), 'refs.json')
        R.save_refs(f, {'https://kidbx.com/a.html': 'A1'})
        self.assertEqual(R.load_refs(f), {'https://kidbx.com/a.html': 'A1'})
        self.assertEqual(R.load_refs(f + '.missing'), {})


if __name__ == "__main__":
    unittest.main()

"""Tests for the deposit guard (22 December 2026): deposits, bookings and pre-order reservations are never a price.
Run: python3 tools/test_deposit_guard.py"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import deposit_guard as g
import refresh_prices as rp


def prod(title, variants, body="", tags=None, options=None, handle="h"):
    vs = []
    for i, v in enumerate(variants):
        vs.append({"id": i + 1, "title": v[0], "price": v[1], "available": v[2] if len(v) > 2 else True,
                   "sku": v[3] if len(v) > 3 else "", "compare_at_price": v[4] if len(v) > 4 else None})
    return {"title": title, "handle": handle, "body_html": body, "tags": tags or [],
            "options": [{"name": o} for o in (options or ["Title"])], "variants": vs}


def priced(p):
    """The variants read_product would let through as available, with their price."""
    h, pre, vs = rp.read_product(p)
    return None if pre else sorted(v[1] for v in vs if v[2] and v[1])


MK_BODY = ("<p>Miniatura em fase de pré encomenda, previsão de disponibilidade no 2º Trimestre de 2027.</p>"
           "<p>PVP: 199,95€. Preço especial: 179,95€ (portes não incluídos) preço especial para pré encomendas com 10% de desconto incluído."
           " Pedimos o pagamento de 20€ como sinal para a Pré-Reserva, quando a miniatura estiver disponível contactamo-lo.</p>")


class DepositGuard(unittest.TestCase):
    def test_modelkit_sinal_deposit(self):
        p = prod("Jaguar XJR9 #22 - 24 Horas de Le Mans 1988", [("Default Title", "20.00", True, "18S1363", "199.95")],
                 MK_BODY, ["B2C", "Coming Soon"])
        self.assertIsNone(priced(p))

    def test_modelkit_sinal_part_payment_not_equal(self):
        body = MK_BODY.replace("pagamento de 20€", "pagamento de 15€")
        p = prod("Toyota GR Yaris Rally2", [("Default Title", "20.00", True, "X", "74.95")], body, ["Coming Soon"])
        self.assertIsNone(priced(p))

    def test_modelkit_sinal_text_but_full_price_kept(self):
        body = MK_BODY.replace("pagamento de 20€", "pagamento de 15€").replace("PVP: 199,95€. Preço especial: 179,95€", "PVP: 79,95€")
        p = prod("Porsche 911 SC Gr.4", [("Default Title", "75.95", True, "X", "79.95")], body, ["Coming Soon"])
        self.assertEqual(priced(p), [75.95])

    def test_modelkit_deposit_close_to_full_price_skipped(self):
        # 750027: listed 10,00 EUR, the description says "pagamento de 10€ como sinal", PVP 11,95, special 10,75.
        body = MK_BODY.replace("PVP: 199,95€. Preço especial: 179,95€", "PVP: 11,95€. Preço especial: 10,75€").replace("pagamento de 20€", "pagamento de 10€")
        p = prod("Porsche 901 911 Coupé", [("Default Title", "10.00", True, "X", "11.95")], body, ["Coming Soon"])
        self.assertIsNone(priced(p))

    def test_modelkit_deposit_above_full_price_skipped(self):
        # 311010: listed 10,00 EUR deposit, PVP 6,95, special 6,25.
        body = MK_BODY.replace("PVP: 199,95€. Preço especial: 179,95€", "PVP: 6,95€. Preço especial: 6,25€").replace("pagamento de 20€", "pagamento de 10€")
        p = prod("Alpine A290 Rally", [("Default Title", "10.00", True, "X")], body, ["Coming Soon"])
        self.assertIsNone(priced(p))

    def test_modelkit_deposit_equal_to_full_price_kept(self):
        body = MK_BODY.replace("PVP: 199,95€. Preço especial: 179,95€", "PVP: 10,00€").replace("pagamento de 20€", "pagamento de 10€")
        p = prod("Cheap car", [("Default Title", "10.00", True, "X")], body, ["Coming Soon"])
        self.assertEqual(priced(p), [10.0])

    def test_coming_soon_full_price_kept(self):
        p = prod("Hyundai i20 N Rally1", [("Default Title", "71.20", True, "X", "74.95")],
                 "<p>Fabricante: Ixo Models</p>", ["B2C", "Coming Soon"])
        self.assertEqual(priced(p), [71.2])

    def test_real_sale_kept(self):
        p = prod("Toyota GR DKR Hilux T1 + #200", [("Default Title", "10.00", True, "IXORAM986", "39.95")],
                 "<p>Fabricante: Ixo Models</p>", ["B2C"])
        self.assertEqual(priced(p), [10.0])

    def test_dsr_booking_variant_skipped_full_kept(self):
        p = prod("HONDA CIVIC (EF9) #15 JTC 1991 InterTEC",
                 [("₹99", "99.00", True, "PR640553"), ("100% (₹100 off)", "1599.00", True, "PR640553-100")], options=["Deposit"])
        self.assertEqual(priced(p), [1599.0])

    def test_dsr_only_booking_available_not_priced(self):
        p = prod("HONDA CIVIC (EF9) #15 JTC 1991 InterTEC",
                 [("₹99", "99.00", True, "PR640553"), ("100% (₹100 off)", "1599.00", False, "PR640553-100")], options=["Deposit"])
        self.assertEqual(priced(p), [])

    def test_dsr_half_deposit_and_100_deposit_name(self):
        p = prod("[Pre Order, Box] MiniGT", [("50% Deposit", "599.00", True), ("100% Deposit", "1199.00", True)], options=["Price"])
        h, pre, vs = rp.read_product(p)
        self.assertTrue(pre)   # a pre-order stays a pre-order
        p2 = prod("MiniGT box", [("50% Deposit", "599.00", True), ("100% Deposit", "1199.00", True)], options=["Price"])
        self.assertEqual(priced(p2), [1199.0])

    def test_dsr_balance_payment_listing(self):
        p = prod("Balance payment — MiniGT McLaren F1 GTR", [("Default Title", "750.00", True, "MGT01318-BL-PV")],
                 "<p>This is the remaining balance for a pre-order you have already placed. It is not a separate model</p>")
        self.assertIsNone(priced(p))

    def test_dsr_single_deposit_in_description(self):
        body = "<p>Price - 1399 (Box)</p><p>Deposit - 199 (Non Refundable)</p>"
        p = prod("Tarmac Works - Porsche 928 S - Safety Car", [("Default Title", "199.00", True)])
        p["body_html"] = body
        self.assertIsNone(priced(p))

    def test_big_boy_deposit_product(self):
        self.assertIsNone(priced(prod("Pre order deposit £15", [("Default Title", "15.00", True)])))

    def test_driven_by_deposit_variant(self):
        p = prod("Lamborghini Fenomeno", [("50% Deposit 訂金", "1990.00", True), ("Full Pay 付全數", "3980.00", True)], options=["Payment option"])
        self.assertEqual(priced(p), [3980.0])

    def test_torque_tribe_reserve_variants(self):
        p = prod("Retro Studio 1:64 LS430", [("Pay to Reserve (25%)", "700.00", True), ("Full Payment (₹100 off)", "2699.00", True),
                                        ("Pay ₹99 Now (balance on arrival)", "99.00", True)])
        self.assertEqual(priced(p), [2699.0])
        p = prod("Hot Wheels Ferrari 312P", [("Pay to Reserve (₹4,999)", "4999.00", True), ("Full Payment (₹6,899)", "6899.00", True)])
        self.assertEqual(priced(p), [6899.0])

    def test_scale_variants_untouched(self):
        p = prod("Model in three scales", [("1:64", "220.00", True), ("1:43", "698.00", True), ("1:18", "1698.00", True)], options=["Scale"])
        self.assertEqual(priced(p), [220.0, 698.0, 1698.0])

    def test_quantity_variants_untouched(self):
        p = prod("Minifigures", [("1", "4.75", True), ("24", "109.90", True)], options=["Products"])
        self.assertEqual(priced(p), [4.75, 109.9])

    def test_reserve_in_car_name_kept(self):
        p = prod("Mini GT Mazda RX-7 LB-Super Silhouette #41 Numero Reserve", [("Default Title", "16.99", True)])
        self.assertEqual(priced(p), [16.99])

    def test_booking_office_kept(self):
        p = prod("Mobile Trailer Circus Booking Office 1:76", [("Default Title", "16.95", True)], tags=["Coming Soon"])
        self.assertEqual(priced(p), [16.95])

    def test_no_deposit_policy_kept(self):
        p = prod("Oxford Mini", [("Default Title", "7.45", True)], "<p>No deposit necessary. To place a pre order...</p>")
        self.assertEqual(priced(p), [7.45])

    def test_deposit_policy_text_full_price_kept(self):
        p = prod("Tomica #27 Honda CR-V", [("Default Title", "5.95", True)],
                 "<p>*If the store fails to provide the goods, the paid deposit will be refunded.</p>")
        self.assertEqual(priced(p), [5.95])

    def test_page_check_dsr(self):
        page = ('<button data-brand="Tarmac Works" data-model="Porsche 911 GT3 R - DTM 2026"data-price="₹ 2,049" '
                'data-deposit="₹ 99" data-balance="₹ 1,950" data-preorder="true" data-url="x">')
        self.assertTrue(g.page_says_deposit(page, 99.0))
        self.assertFalse(g.page_says_deposit(page, 2049.0))
        full = ('<button data-brand="Tiny" data-model="Mini Cooper" data-price="₹ 1,199" '
                'data-deposit="₹ 1,199" data-preorder="true" data-url="x"><p>Price: ₹ 1,599</p>')
        self.assertFalse(g.page_says_deposit(full, 1199.0))

    def test_page_check_modelkit(self):
        page = "<div>Lancia Delta Integrale 16V #7 Pré-encomenda €35,95 €39,95 Sinal: €15,00 Impostos incluídos.</div>"
        self.assertTrue(g.page_says_deposit(page, 15.0))
        sale = "<div>Toyota GR DKR Hilux Em promoção · −75% €10,00 €39,95 Impostos. Pré-encomendas: o sinal só é reembolsado</div>"
        self.assertFalse(g.page_says_deposit(sale, 10.0))

    def test_future_arrival_listed_under_named_full_price(self):
        body = "<p>(64S114) Spark Porsche 911 GT3 R</p><p><strong>Price</strong> - 2099 shipped</p><p><strong>ETA</strong> - Nov 2026</p>"
        p = prod("(64S114) Spark - Porsche 911 GT3 R (992) No.22 SCHUMACHER CLRT",
                 [("Default Title", "200.00", True, "", None)], body)
        self.assertIsNone(priced(p))

    def test_in_stock_sale_keeps_listed_price(self):
        body = "<p>Price - 2099</p><p>Now on sale.</p>"
        p = prod("Spark Porsche 911 GT3 R", [("Default Title", "1899.00", True)], body)
        self.assertEqual(priced(p), [1899.00])

    def test_in_stock_sale_with_preorder_policy_and_compare_at_kept(self):
        # An in-stock car on sale. The description only mentions pre-orders as shop policy,
        # and the compare-at price is higher. The sale price is the real price.
        body = "<p>We also take pre-orders for future releases.</p><p>This car is in stock and on sale.</p>"
        p = prod("Spark Porsche 911 GT3 R", [("Default Title", "10.00", True, "IXO", "39.95")], body)
        self.assertEqual(priced(p), [10.00])
        self.assertIsNone(g.listing_reason(p))

    def test_page_mark_read_by_read_product(self):
        p = prod("Porsche 911 GT3 R - DTM 2026", [("Default Title", "99.00", True)])
        p["_deposit_page"] = True
        self.assertIsNone(priced(p))


if __name__ == "__main__":
    unittest.main()

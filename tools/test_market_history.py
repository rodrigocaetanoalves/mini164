import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import market_history as H


class History(unittest.TestCase):
    def test_median_odd_and_even(self):
        self.assertEqual(H.median([3, 1, 2]), 2)
        self.assertEqual(H.median([1, 2, 3, 4]), 2.5)

    def test_combined_median_includes_mercari_and_keeps_source_out_of_maths(self):
        shops = [
            {"price_gbp": 10, "listing_tag": "normal", "source_key": "Modelmatic"},
            {"price_gbp": 30, "listing_tag": "normal", "source_key": "Jadlam"},
        ]
        sold = [
            {"price_gbp": 20, "listing_tag": "normal", "source": "mercari_jp", "status": "sold_out"},
        ]
        prices = H.combined_prices(shops, sold)
        self.assertEqual(sorted(prices), [10, 20, 30])
        self.assertEqual(H.summarise(prices)["typical"], 20)

    def test_special_listings_do_not_enter_the_average(self):
        shops = [{"price_gbp": 10, "listing_tag": "normal"}]
        sold = [
            {"price_gbp": 99, "listing_tag": "chase", "status": "sold_out"},
            {"price_gbp": 12, "listing_tag": "normal", "status": "sold_out"},
        ]
        self.assertEqual(sorted(H.combined_prices(shops, sold)), [10, 12])

    def test_missing_pound_figure_is_left_out_not_guessed(self):
        sold = [{"price": 8700, "currency": "JPY", "price_gbp": None, "listing_tag": "normal", "status": "sold_out"}]
        self.assertEqual(H.combined_prices([], sold), [])

    def test_gaps_are_not_filled(self):
        shops = {
            "2026-12-14": [{"price_gbp": 10, "listing_tag": "normal"}],
            "2026-12-16": [{"price_gbp": 12, "listing_tag": "normal"}],
        }
        daily = H.daily_series(shops, {})
        self.assertEqual([p["day"] for p in daily], ["2026-12-14", "2026-12-16"])
        monthly = H.monthly_series(daily)
        self.assertEqual(monthly[0]["period"], "2026-12")
        self.assertEqual(monthly[0]["days"], 2)
        self.assertEqual(monthly[0]["typical"], 11)

    def test_history_uses_observed_sold_day_when_sale_date_unknown(self):
        hist = H.history_for_car(
            [{"observed_on": "2026-12-22", "price_gbp": 15, "listing_tag": "normal"}],
            [{"observed_sold_on": "2026-12-23", "sold_on": None, "sale_date_known": False,
              "price_gbp": 25, "listing_tag": "normal", "status": "sold_out", "source": "mercari_jp"}],
        )
        self.assertEqual([p["day"] for p in hist["daily"]], ["2026-12-22", "2026-12-23"])
        self.assertEqual(hist["daily"][1]["n_mercari"], 1)
        self.assertEqual(hist["yearly"][0]["period"], "2026")


if __name__ == "__main__":
    unittest.main()

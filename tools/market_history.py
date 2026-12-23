"""Combined market-value history: shop asking prices and sold Mercari prices.

The car page shows one average series. Each stored price keeps its source, so a
Mercari sale can still be told from a shop asking price. Members' paid prices
stay out of this series. A value a member typed in is never written here.

Rules:
  * Median, never mean.
  * Only ordinary listings (listing_tag normal) count.
  * A missing day, month or year stays missing. Nothing is interpolated.
  * Original currency and amount are kept on the stored Mercari row.
  * The combined figure is in pounds, using a converted pound amount when the
    original price was not in pounds. A price with no pound figure is left out
    of the average rather than guessed.

Standard library only.
"""
from __future__ import annotations

from collections import defaultdict
from datetime import date


NORMAL = "normal"


def median(values):
    nums = sorted(float(v) for v in values if v is not None)
    n = len(nums)
    if not n:
        return None
    mid = n // 2
    if n % 2:
        return nums[mid]
    return (nums[mid - 1] + nums[mid]) / 2.0


def r2(value):
    if value is None:
        return None
    return round(float(value) + 1e-12, 2)


def month_key(day):
    if isinstance(day, date):
        return day.strftime("%Y-%m")
    return str(day)[:7]


def year_key(day):
    if isinstance(day, date):
        return day.strftime("%Y")
    return str(day)[:4]


def combined_prices(shop_rows, mercari_rows):
    """Pound prices that count towards the combined average.

    shop_rows: dicts with price_gbp (or price when currency is GBP), listing_tag.
    mercari_rows: dicts with price_gbp, listing_tag, source.
    """
    out = []
    for row in shop_rows or []:
        if (row.get("listing_tag") or NORMAL) != NORMAL:
            continue
        if row.get("excluded"):
            continue
        gbp = row.get("price_gbp")
        if gbp is None and (row.get("currency") or "GBP") == "GBP":
            gbp = row.get("price")
        if gbp is None:
            continue
        gbp = float(gbp)
        if gbp > 0:
            out.append(gbp)
    for row in mercari_rows or []:
        if (row.get("listing_tag") or NORMAL) != NORMAL:
            continue
        if row.get("status") and row.get("status") not in ("sold_out", "sold"):
            continue
        gbp = row.get("price_gbp")
        if gbp is None:
            continue
        gbp = float(gbp)
        if gbp > 0:
            out.append(gbp)
    return out


def summarise(prices):
    prices = [float(p) for p in prices if p is not None and float(p) > 0]
    if not prices:
        return None
    return {
        "typical": r2(median(prices)),
        "low": r2(min(prices)),
        "high": r2(max(prices)),
        "n": len(prices),
    }


def daily_series(shop_by_day, mercari_by_day):
    """One combined point per day that actually has a price. Gaps stay absent."""
    days = sorted(set(shop_by_day) | set(mercari_by_day))
    series = []
    for day in days:
        shops = shop_by_day.get(day) or []
        sold = mercari_by_day.get(day) or []
        prices = combined_prices(shops, sold)
        summary = summarise(prices)
        if not summary:
            continue
        series.append({
            "day": day,
            "typical": summary["typical"],
            "low": summary["low"],
            "high": summary["high"],
            "n": summary["n"],
            "n_shop": len(combined_prices(shops, [])),
            "n_mercari": len(combined_prices([], sold)),
        })
    return series


def rollup(daily_points, key_fn):
    """Median of the daily typical figures in each month or year. Empty periods omitted."""
    groups = defaultdict(list)
    counts = defaultdict(lambda: {"n": 0, "n_shop": 0, "n_mercari": 0, "days": 0})
    for point in daily_points:
        key = key_fn(point["day"])
        groups[key].append(point["typical"])
        counts[key]["n"] += point.get("n") or 0
        counts[key]["n_shop"] += point.get("n_shop") or 0
        counts[key]["n_mercari"] += point.get("n_mercari") or 0
        counts[key]["days"] += 1
    out = []
    for key in sorted(groups):
        typical = median(groups[key])
        if typical is None:
            continue
        out.append({
            "period": key,
            "typical": r2(typical),
            "low": r2(min(groups[key])),
            "high": r2(max(groups[key])),
            "n": counts[key]["n"],
            "n_shop": counts[key]["n_shop"],
            "n_mercari": counts[key]["n_mercari"],
            "days": counts[key]["days"],
        })
    return out


def monthly_series(daily_points):
    return rollup(daily_points, month_key)


def yearly_series(daily_points):
    return rollup(daily_points, year_key)


def history_for_car(shop_rows, mercari_rows):
    shop_by_day = defaultdict(list)
    mercari_by_day = defaultdict(list)
    for row in shop_rows or []:
        day = row.get("observed_on") or row.get("day")
        if day:
            shop_by_day[str(day)[:10]].append(row)
    for row in mercari_rows or []:
        # Sale date is often unknown. The day we saw the listing sold is the
        # date this price can honestly sit on.
        day = row.get("observed_sold_on") or row.get("observed_on")
        if day:
            mercari_by_day[str(day)[:10]].append(row)
    daily = daily_series(shop_by_day, mercari_by_day)
    return {
        "daily": daily,
        "monthly": monthly_series(daily),
        "yearly": yearly_series(daily),
    }

#!/usr/bin/env python3
"""Build daily, monthly and yearly combined market-value snapshots.

Reads:
  * shop asking prices from a JSON export or from p/prices.json for today
  * sold Mercari listings from p/mercari_sold.json

Writes p/market_history.json for the car page. Does not talk to Supabase and
does not need a key. Does not change a member's typed value.

  python3 tools/snapshot_market_history.py \
      --shops p/shop_history.json \
      --mercari p/mercari_sold.json \
      --out p/market_history.json

If --shops is omitted, today's in-stock shop prices from p/prices.json are
used as the shop side of today's snapshot only. Earlier shop days then come
from an existing --out file, so history accumulates instead of being replaced.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import market_history as H


def load_json(path, default):
    if not path or not os.path.exists(path):
        return default
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def shops_from_prices(path, day):
    data = load_json(path, {})
    rows = []
    shops = data.get("shops") or {}
    for name, shop in shops.items():
        if not shop or not shop.get("ok"):
            continue
        instock = shop.get("in") or {}
        checked = shop.get("checked") or day
        for code, info in instock.items():
            if not info:
                continue
            gbp = info[0] if isinstance(info, list) else info
            try:
                gbp = float(gbp)
            except (TypeError, ValueError):
                continue
            if gbp <= 0:
                continue
            rows.append({
                "car_number": code,
                "observed_on": checked,
                "price_gbp": gbp,
                "currency": "GBP",
                "listing_tag": "normal",
                "source_key": name,
                "source": "shop",
                "kind": "retail",
            })
        special = shop.get("sp") or {}
        for code, listings in special.items():
            for item in listings or []:
                if not item or len(item) < 4:
                    continue
                try:
                    gbp = float(item[0])
                except (TypeError, ValueError):
                    continue
                rows.append({
                    "car_number": code,
                    "observed_on": checked,
                    "price_gbp": gbp,
                    "currency": "GBP",
                    "listing_tag": item[3],
                    "source_key": name,
                    "source": "shop",
                    "kind": "retail",
                })
    return rows


def group(rows, key="car_number"):
    out = {}
    for row in rows or []:
        car = row.get(key)
        if not car:
            continue
        out.setdefault(car, []).append(row)
    return out


def snapshot(shop_rows, mercari_rows, previous=None):
    previous = previous or {}
    cars = set(group(shop_rows)) | set(group(mercari_rows)) | set((previous.get("cars") or {}))
    shop_g = group(shop_rows)
    merc_g = group(mercari_rows)
    out_cars = {}
    for car in sorted(cars):
        hist = H.history_for_car(shop_g.get(car) or [], merc_g.get(car) or [])
        # Keep earlier daily points that this run did not rebuild, so a day
        # already snapshotted is not dropped when today's shop file is thin.
        old = ((previous.get("cars") or {}).get(car) or {}).get("daily") or []
        have = {p["day"] for p in hist["daily"]}
        merged = list(hist["daily"])
        for point in old:
            if point.get("day") not in have:
                merged.append(point)
        merged.sort(key=lambda p: p["day"])
        if not merged and not hist["daily"]:
            continue
        out_cars[car] = {
            "daily": merged,
            "monthly": H.monthly_series(merged),
            "yearly": H.yearly_series(merged),
        }
    return {
        "updated": dt.date.today().isoformat(),
        "basis": "median of shop asking prices and sold Mercari Japan prices, ordinary listings only",
        "note": "One combined average. Each Mercari row keeps source mercari_jp. Gaps are left blank.",
        "cars": out_cars,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--shops", default="")
    parser.add_argument("--prices", default="p/prices.json")
    parser.add_argument("--mercari", default="p/mercari_sold.json")
    parser.add_argument("--out", default="p/market_history.json")
    args = parser.parse_args()

    day = dt.date.today().isoformat()
    if args.shops:
        shop_rows = load_json(args.shops, [])
        if isinstance(shop_rows, dict):
            shop_rows = shop_rows.get("observations") or shop_rows.get("rows") or []
    else:
        shop_rows = shops_from_prices(args.prices, day)
    mercari = load_json(args.mercari, {})
    mercari_rows = mercari.get("listings") if isinstance(mercari, dict) else mercari
    previous = load_json(args.out, {})
    payload = snapshot(shop_rows, mercari_rows or [], previous)
    os.makedirs(os.path.dirname(os.path.abspath(args.out)) or ".", exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump(payload, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write("\n")
    print("cars", len(payload["cars"]), "wrote", args.out)


if __name__ == "__main__":
    main()

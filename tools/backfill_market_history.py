#!/usr/bin/env python3
"""Rebuild p/market_history.json from stored shop observations and sold Mercari rows.

Shop rows come from a JSON export of public.market_observations. Only real
stored prices are used. Nothing is interpolated.

  python3 tools/backfill_market_history.py \
      --shops /tmp/shop_observations.json \
      --mercari p/mercari_sold.json \
      --out p/market_history.json
"""
from __future__ import annotations

import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import snapshot_market_history as S
import mercari_sold_reader as M


def load_rows(paths):
    rows = []
    for path in paths:
        with open(path, encoding="utf-8") as fh:
            data = json.load(fh)
        if isinstance(data, dict):
            data = data.get("observations") or data.get("rows") or data.get("result") or []
        rows.extend(data)
    return rows


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--shops", nargs="+", required=True)
    parser.add_argument("--prices", default="p/prices.json")
    parser.add_argument("--mercari", default="p/mercari_sold.json")
    parser.add_argument("--out", default="p/market_history.json")
    parser.add_argument("--keep-day", default="2026-12-23")
    args = parser.parse_args()

    shop_rows = load_rows(args.shops)
    # Today's shop file can hold a day that is not yet in market_observations.
    if args.keep_day and os.path.exists(args.prices):
        for row in S.shops_from_prices(args.prices, args.keep_day):
            if row.get("observed_on") == args.keep_day:
                shop_rows.append(row)

    mercari = S.load_json(args.mercari, {})
    listings = mercari.get("listings") if isinstance(mercari, dict) else mercari
    listings = [row for row in (listings or []) if M.keep_sold_row(row)]
    payload = S.snapshot(shop_rows, listings, previous={})
    os.makedirs(os.path.dirname(os.path.abspath(args.out)) or ".", exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump(payload, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write("\n")
    days = {}
    for car in payload["cars"].values():
        for point in car.get("daily") or []:
            days[point["day"]] = days.get(point["day"], 0) + 1
    print("cars", len(payload["cars"]), "days", dict(sorted(days.items())))
    print("wrote", args.out)


if __name__ == "__main__":
    main()

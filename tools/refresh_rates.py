#!/usr/bin/env python3
"""Refresh the baked-in GBP exchange rates in builder/src/app_prefix.js.

The page also reads the same source on load, so a member sees a current rate
even between rebuilds. This script is the rebuild path: run it, then rebuild
with builder/hosted.py so the bundle and p/catalogue-app.extras.json carry
the new figures.

Source: https://open.er-api.com/v6/latest/GBP
"""
import json
import os
import sys
import urllib.request
from datetime import datetime, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
PREFIX = os.path.join(REPO, "builder", "src", "app_prefix.js")
URL = "https://open.er-api.com/v6/latest/GBP"
KEEP = (
    "GBP", "USD", "EUR", "INR", "AUD", "CAD", "JPY", "SGD", "HKD", "CNY",
    "AED", "BRL", "MXN", "ZAR", "NZD", "CHF", "SEK", "PLN", "THB", "MYR", "PHP",
)


def main():
    with urllib.request.urlopen(URL, timeout=30) as resp:
        data = json.load(resp)
    if data.get("result") != "success" or not isinstance(data.get("rates"), dict):
        sys.exit("exchange-rate read failed")
    rates = {}
    for code in KEEP:
        if code == "GBP":
            rates[code] = 1
            continue
        value = data["rates"].get(code)
        if not isinstance(value, (int, float)) or value <= 0:
            sys.exit("missing rate for %s" % code)
        rates[code] = value
    fetched = datetime.fromtimestamp(data["time_last_update_unix"], timezone.utc).strftime("%Y-%m-%d")
    obj = {"base": "GBP", "fetched": fetched, "source": "open.er-api.com", "rates": rates}
    line = "var RATES=" + json.dumps(obj, separators=(",", ":")) + ";\n"
    with open(PREFIX, encoding="utf-8") as fh:
        lines = fh.readlines()
    if len(lines) < 2 or not lines[1].startswith("var RATES="):
        sys.exit("builder/src/app_prefix.js line 2 is not the RATES assignment")
    if lines[1] == line:
        print("RATES already current, fetched %s" % fetched)
        return
    lines[1] = line
    with open(PREFIX, "w", encoding="utf-8", newline="") as fh:
        fh.writelines(lines)
    print("updated RATES, fetched %s, INR %s" % (fetched, rates["INR"]))


if __name__ == "__main__":
    main()

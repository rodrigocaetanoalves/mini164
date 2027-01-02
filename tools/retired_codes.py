#!/usr/bin/env python3
"""Move shop links and prices from a retired catalogue number to the number that was kept.

tools/retired_codes.json maps retired number to kept number. refresh_prices.py still matches shop
products to the retired numbers, so it calls move_all just before drop_keys_not_live. If anything
is wrong there, move_all says so and gives today's prices back unmoved: the job never stops for it.
By hand, once, after rows are retired:

  python3 tools/retired_codes.py p/prices.json p/shop_titles.json

If a shop has both numbers in stock, the lower price wins. In stock wins over sold out. Only today's
links and prices move: market_history.json is never touched.
"""
import copy
import json
import os
import sys


def read_map(path=None):
    path = path or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'retired_codes.json')
    codes = json.load(open(path, encoding='utf-8'))
    if not isinstance(codes, dict) or not all(isinstance(v, str) and v and v not in codes for v in codes.values()):
        raise ValueError('retired_codes.json is not a list of retired to kept numbers')
    return codes


def add_old(table, path=None):
    """Shops print the number a car had before it was renamed (43000461 is KES-43000461 here). Such a number is no
    longer in the catalogue, so it is added to a set or dictionary of catalogue numbers with what the new one has.
    A number that is still a row of its own is left alone. Returns the same table, also when the list is damaged."""
    try:
        codes = read_map(path)
    except Exception as e:
        print('RETIRED NUMBERS: old numbers not looked for (%s: %s)' % (type(e).__name__, e))
        return table
    for old, new in codes.items():
        if old not in table and new in table:
            if isinstance(table, set):
                table.add(old)
            else:
                table[old] = table[new]
    return table


def move_result(result, codes):
    """Returns {(shop, retired)} whose title should follow, and the number of entries moved."""
    follow, moved = set(), 0
    for shop, v in (result.get('shops') or {}).items():
        if not isinstance(v, dict):
            continue
        ins, outs, sp = (v.get(k) if isinstance(v.get(k), dict) else {} for k in ('in', 'out', 'sp'))
        for old, new in codes.items():
            if old in ins:
                row = ins.pop(old)
                moved += 1
                if new not in ins or row[0] < ins[new][0]:
                    ins[new] = row
                    follow.add((shop, old))
                outs.pop(new, None)
                outs.pop(old, None)
            elif old in outs:
                url = outs.pop(old)
                moved += 1
                if new not in ins and new not in outs:
                    outs[new] = url
                    follow.add((shop, old))
            if old in sp:
                sp.setdefault(new, []).extend(sp.pop(old))
                moved += 1
        if isinstance(v.get('lowconf'), list) and any(isinstance(c, str) and c in codes for c in v['lowconf']):
            v['lowconf'] = list(dict.fromkeys(codes.get(c, c) if isinstance(c, str) else c for c in v['lowconf']))
        for k in ('in', 'out', 'sp'):
            if isinstance(v.get(k), dict):
                v[k] = dict(sorted(v[k].items()))
    return follow, moved


def move_titles(path, codes, follow):
    if not path or not os.path.exists(path):
        return
    data = json.load(open(path, encoding='utf-8'))
    for shop, rows in (data.get('shops') or {}).items():
        if isinstance(rows, dict):
            for old, new in codes.items():
                if old in rows:
                    row = rows.pop(old)
                    if (shop, old) in follow or new not in rows:
                        rows[new] = row
    write(path, data)


def move_all(result, titles_path=None, map_path=None):
    """Returns the result to write: a moved copy, or the one it was given if anything failed."""
    try:
        codes = read_map(map_path)
        new = copy.deepcopy(result)
        follow, moved = move_result(new, codes)
    except Exception as e:
        print('RETIRED NUMBERS: not moved, today\'s prices are written as they are (%s: %s)' % (type(e).__name__, e))
        return result
    print('retired numbers: %d entries moved to the kept numbers' % moved)
    try:
        move_titles(titles_path, codes, follow)
    except Exception as e:
        print('RETIRED NUMBERS: the prices moved, the shop titles did not (%s: %s)' % (type(e).__name__, e))
    return new


def write(path, data):
    with open(path + '.tmp', 'w', encoding='utf-8') as fh:
        json.dump(data, fh, separators=(',', ':'), ensure_ascii=False)
    os.replace(path + '.tmp', path)


def main():
    prices, titles = sys.argv[1], (sys.argv[2:] or [None])[0]
    codes = read_map()
    data = json.load(open(prices, encoding='utf-8'))
    follow, moved = move_result(data, codes)
    write(prices, data)
    move_titles(titles, codes, follow)
    print('%d entries moved to the kept numbers' % moved)


if __name__ == '__main__':
    main()

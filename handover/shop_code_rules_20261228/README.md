# Matching rules for shop codes: what they do and what was tested (28 Dec 2026)

tools/shop_code_rules.py ties shop listings that the exact match misses because the shop writes the maker's code its own way. It runs after both existing matchers, looks only at listings nothing else placed, and offers only cars that shop has no row for. The guards are listed at the top of the file.

Left out as asked: codes found only in a description, and matching by name alone. Also left out: ties by barcode alone (barcodes are only used to refuse).

## Dry run

The real job was run offline on the shop lists saved on 25 Dec, with the network shut, by tools/dry_run_shop_rules.py. The price workflow was not run.

| | Before | After |
|---|---|---|
| Price rows, in stock | 96,412 | 127,551 |
| Cars with a price | 39,748 | 49,715 |
| Rows changed or lost | | 0 |

31,139 new price rows and 106 chase or special rows, at 100 shops. 9,967 cars get their first price.

| Rule | Listings tied | With a price | First price for the car | Wrong in 100 read |
|---|---|---|---|---|
| D shop letters before the code | 14,139 | 14,130 | 4,187 | 0 |
| I shop's own spelling | 7,116 | 7,116 | 2,627 | 0 |
| E code in the title | 4,855 | 4,776 | 1,596 | 0 |
| C hyphens, spaces, letter case | 3,788 | 3,774 | 1,753 | 0 |
| B old numbers | 1,347 | 1,343 | 710 | 0 |

Refused, main reasons: maker not named or another maker 17,074; set, pack or condition wording 2,678; names do not agree 1,637; our row is a set 1,172; two cars could match 608; SKU is a longer code 481; scale 376; kit or part 370; colour 272; year 189.

## Reading the samples

sample_100_per_rule.txt holds 100 random ties of each rule. They were read against our titles by Claude, not by a person. No wrong car was found. Six were the right car with a damaged box or a missing part (Tatty Card, POOR BOX, FTY), so the guard was widened; those six are marked "now refused". The table is from the run after that.

An earlier sample of 500 found one wrong version (GreenLight 28190-A, Hellcat against SXT Plus), which is why GT3, SRT and similar words are now compared.

"0 in 100" does not mean none: at that sample size up to about 3 in 100 could still be wrong.

Prices were also compared with other shops' for the same car. The spread is like that of today's exact matches, except for House of Diecast Cars, which shows a flat 3,000 or 100 dollars on many cars. That shop and Model Car Planet are left out of the rules.

## Other runs

- Unchanged main on the same lists gives the same prices as this branch with the rules off.
- Second day, fed its own output: the same rows, less one chrome chase row at Karson Diecast Co. (30564-E). Unchanged main drops that same row on its second day, so it is not from this change.
- Switched off after a day on: every rule-made row is gone, and the result is identical to unchanged main's second day.

## Cost

- Database: about 31,000 more rows a day once every shop has been read, at about 671 bytes a row with indexes, so about 20 MB a day. Today it is 88,000 to 93,000 rows, about 56 to 59 MB a day. So about a third more. The capture has a 120 second limit; its time should be watched after the first runs.
- p/prices.json, which the website loads: 12.3 to 16.0 MB, or 2.3 to 2.9 MB compressed.
- p/shop_titles.json: 8.3 to 11.6 MB.

## Limits

- Lists of 25 Dec. Only shops with a Shopify product list. Page, WooCommerce and sitemap shops are unchanged.
- The GitHub runner's own time and memory were not measured. On a Mac the whole dry run took about 3.5 minutes and 5 GB, most of it the saved lists.

## Undo

A plain revert is not enough: the rows would stay in prices.json as known cars. Set SHOP_CODE_RULES to off for the refresh step in refresh-prices.yml, let every shop be read once (about two days), then revert.

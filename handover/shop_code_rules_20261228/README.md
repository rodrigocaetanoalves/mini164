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

## Added 29 Dec 2026: rows with maker letters, and numbers two makers share

New rows get two or three maker letters in front of a maker's own number (HER-020190, KES-43024020, NOV-121540), and 2,449 live rows already have letters we added (ERT-, RIE-, EBBRO-, MOTORMAX- and others). Shops print the bare number, so these rows got almost no prices: 47 of 2,449.

Three changes in tools/shop_code_rules.py, with tools/maker_letters.json (maker to letters, 113 makers):

1. Rule P. A bare number reaches a row with letters only when the listing names that row's maker. All the other checks stay (scale, name, colour, race number, year, one car for sale, barcode). "Herpa 020190" is HER-020190; "020190" with no maker named is nothing. A bare number never takes a listing from a car another rule found.
2. Give way. When the exact match puts a listing on another maker's row with the same number, and the listing names the maker of the row with letters and not the maker of the row it landed on, the exact match gives way and the price saved on the wrong row is let go. A listing that names neither maker stays where it was.
3. Shared numbers. Several rows of one maker with the same bare number (Majorette assortments) are tied only when every word of our title is in the listing and that holds for exactly one row.

Dry run on the lists of 25 Dec, previous prices of 28 Dec 21:43 UTC, catalogue of main 08ed86380, network shut:

| | price rows | cars with a price |
|---|---|---|
| rules off (same as main) | 99,073 | 41,385 |
| this branch before the change | 132,369 | 52,845 |
| this branch with the change | 133,608 | 53,481 |

- 1,244 rows added, 637 cars get their first price. 1,746 ties by rule P, on 1,454 cars.
- 5 rows gone, all wanted: AGR Models 73601, 36755, 38362 and 38363 (Motor Max and Jada toys that sat on an AUTOart, a Brekina and two American Diorama rows), and Phillips Hobbies 4654121 (an Atlas model on the Oxford row; it moves to ATL4654121). 73601 is the only car left without a price, and that price was wrong.
- No other row changed, no tie of the earlier rules was lost, nothing moved to "not listed".
- About 110 of the new ties read against our titles: no wrong car in the final run. An earlier run tied a Majorette lorry carrying a Honda to our row with a Mazda; change 3's full-name check came from that. Doubtful on colour, as with the earlier rules: orange against red (GT Spirit US058), "candy blue with white top" against blue (Motor Max 79021).

tools/printed_numbers.csv (printed_number,our_number,maker), when it is there, gives the printed number of a row and wins over the worked-out one. A line is used only when our_number is a live row and maker is that row's maker. No file is no error. Checked against the 2,300 lines of draft 219 with its catalogue: all 2,300 are read as written, and each equals the worked-out number.

Run again on 29 Dec after the rebase on main 6a410144f, previous prices the saved file of 13:17 UTC (35aad3931), lists of 25 Dec: rules off 99,347 rows and 41,677 cars, this branch 133,882 rows and 53,756 cars. 99,342 rows kept, 34,540 added, 5 released (the same five as above).

### After the review of 29 Dec (evening)

The reviewer proposed a stricter rule: take an exact match on a number-only code only when the listing names that row's maker. Measured on the lists of 25 Dec, among 18,243 priced rows with a number-only code and a saved listing: 17,748 name our maker, 411 name no maker we can read, 84 name another maker. Of the 411, a sample of 60 read were all the right car (New Ray written with a space, Miniaturas.pt never printing the maker, Diecast Masters sold as BRP Models). Of the 84, 74 are the right car filed under another maker here (AR Box and Almost Real, Atlas and Oxford, Kilo Works and NZG). The strict rule would take away about 485 good prices to remove about 10 wrong ones, and it cannot be judged at all for the 8,969 rows with no saved listing. So it was not built.

Built instead, in give_way: a number-only code is let go when the listing names another maker, does not name ours, and the name or scale does not fit our row. The saved price is let go with it, because a saved price is found again by its page address (a rebuild alone would bring it back). The shops read from pages get this check too (check_makers in read_shop), and no new ties. manual_prices.py reads a stock list with no names in it, so there is nothing to check there.

Dry run, same inputs as above: rules off 99,347 rows and 41,677 cars; this branch 133,896 rows and 53,755 cars. 99,337 kept, 34,559 added, 10 released: the five above and AGR Models 188704 and 33201, Canadian Die Cast 51269, ModelCars.com 51269, modelcarshop.ch 2569. Letting go of wrong number hits also freed 47 listings that the rules then tied to the right car (all 47 read).

tools/compare_price_makers.py compares two price files, every shop, and fails when a page lands on another maker's car. With wanted_moves.csv (the three moves read and wanted) it passes: 0 others.

Still not caught: codes with letters (AGR Models BUS001, JKF08), and listings whose maker we do not know by name (Hobby Shoppy 1953 and 1920, Scale Arts 76924, AGR Models 10110), and modelcarshop.ch 1920 where the name half fits. A shop whose read fails keeps its old entry, wrong price included, until its next good read. The price history table keeps the wrong prices already captured for the released rows.

Run again after merging main 015d305df (4,843 new rows, tools/printed_numbers.csv with 2,300 lines), same lists and price file: rules off 99,772 rows and 41,965 cars; this branch 134,637 rows and 54,267 cars. 99,762 kept, 34,875 added, 10 released (the same ten). compare_price_makers.py passes. 314 of the added prices are on rows that went live that day, for 238 cars: 220 by rule P, 52 C, 23 E, 19 D.

Limits of this part:
- The bare number is worked out from the code with the letters table, only for the maker the letters belong to. A row whose code is not letters, then a hyphen or a digit, is not covered.
- Four-digit numbers (Eligor 1077, One Model 1006) are too short for any rule here and stay unmatched.
- Give way only acts where a row with letters exists. Ten other wrong prices of the same kind found on 29 Dec (AGR Models 188704, 33201, 10110, BUS001, JKF08; Hobby Shoppy 1953, 1920; Scale Arts 76924; modelcarshop.ch 1920, 2569; Premium Modelcars 30490) are not touched by it.
- Makers too plain to prove by name (One Model, Tiny City, Model 1) never get a rule P tie.

## Undo

A plain revert is not enough: the rows would stay in prices.json as known cars. Set SHOP_CODE_RULES to off for the refresh step in refresh-prices.yml, let every shop be read once (about two days), then revert.

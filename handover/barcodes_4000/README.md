# Barcodes, 29 Dec 2026

4,021 barcodes for cars that have none, and 32 live barcodes put right, so that scanning finds more cars and names the right one. Barcodes only: no title, price, picture or other field changes. Replaces 168, which can be closed (its rows went live in 171).

This is a draft. It holds the lists, a small tool for corrections and its tests. It does not hold the built catalogue, because that goes stale each time something else is published. Merging it alone changes nothing on the site.

## To put it live

1. Take the newest main.
2. `python3 builder/fix_barcodes.py handover/barcodes_4000/fixes.csv`
3. `python3 builder/add_barcodes.py handover/barcodes_4000/barcodes.csv`
4. Build as usual.

Fixes come first. Both tools stop and write nothing if a car has gone, already has a barcode, or a barcode is in use.

## New barcodes

| Maker | Two shops | Maker page | One shop and number inside | All |
| --- | --- | --- | --- | --- |
| Spark | 172 | 0 | 2015 | 2187 |
| Norev | 68 | 0 | 485 | 553 |
| Hot Wheels | 385 | 0 | 0 | 385 |
| Tomica | 8 | 183 | 0 | 191 |
| AUTOart | 11 | 0 | 71 | 82 |
| Mini GT | 52 | 0 | 0 | 52 |
| Tarmac Works | 51 | 0 | 0 | 51 |
| PARA64 | 5 | 0 | 42 | 47 |
| Jada | 2 | 0 | 33 | 35 |
| BBR | 34 | 0 | 0 | 34 |
| IXO Models | 34 | 0 | 0 | 34 |
| Corgi | 1 | 0 | 32 | 33 |
| Otto Mobile | 28 | 0 | 0 | 28 |
| Bburago | 15 | 5 | 7 | 27 |
| Pop Race | 26 | 0 | 0 | 26 |
| Solido | 25 | 0 | 0 | 25 |
| Minichamps | 24 | 0 | 0 | 24 |
| Inno64 | 21 | 0 | 0 | 21 |
| Looksmart | 20 | 0 | 0 | 20 |
| 28 other makers | 135 | 10 | 21 | 166 |
| All | 1117 | 198 | 2706 | 4021 |

- Two shops: shops that copy each other count as one.
- Number inside: one shop, and the barcode contains the car's own number.

## Live barcodes put right

15 are taken off, 13 move to the car they belong to, and 7 cars get the right barcode instead of a wrong one (3 of these are also among the 13). Reasons are in fixes.csv. The new barcode for 86551 was worked out from its number, not seen on a page.

## Checked

- Every barcode has a right check digit, is on one car only, and starts like a barcode that maker already has live. In the two source group, 49 are in a range new for that maker; two sources agree on each.
- Trial build before and after on main 9139ec26d: in the catalogue only the barcode column changes, in the extras only BARCODES (14,315 to 18,324), exactly as listed. 145,781 rows before and after.
- A random 40 opened on the shop or maker page: all 40 show the same barcode. They were drawn from the 710 rows whose page may be opened. Shopify shops were not opened, so most Spark rows are checked against saved lists only. One page (VA04703) has the wrong car in its heading, but its address names ours. List: checked_40.csv.
- Tests: builder/test_fix_barcodes.py, 6 pass.

## Held

27 in held.csv: 25 where another of our cars has the same number with a different letter, and 2 Norev in a range not live yet.

## Not checked

No barcode has been tried with a real scan.

Rollback: revert the commit that puts it live.

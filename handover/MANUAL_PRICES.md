# Shop prices sent by hand (18 Dec 2026, Claude, for Rodrigo)

Gadsby's blocks automated reading, so the daily "Refresh shop prices" job cannot price it. Rodrigo exports
Gadsby's in-stock Mini GT list himself (CSV with columns sku,price,date).

To add a new list:
1. Save it as tools/manual_prices/gadsbys_minigt_instock_YYYY-MM-DD.csv (the newest file is used; older ones can stay).
2. Optional, to show it straight away: python3 tools/manual_prices.py p/prices.json (changes only the Gadsby's entry).
3. Commit. From then on the daily job rebuilds the Gadsby's entry from the newest list every run.

What the page shows: the price with "checked <the list's date>", turning amber after 14 days. A list older than
45 days is not shown (MAX_AGE_DAYS). The nightly capture stores it once, on the list's date.

Matching: SKU car number to catalogue code (MGT00453-L and MGT00453MJ are MGT00453; MGTKHMG127 is KHMG127;
MGT00900-007E is MGT00900). The lowest ordinary listing is the price; -CH and -BLC go to the chase listings;
SKUs with no catalogue car are skipped and listed under "skipped". Link: the shop's search for the code.

First list, 18 Dec 2026: 445 listings, 262 cars priced, 2 chase listings, 2 skipped (MGTOM045-25, QZ002PACK3).

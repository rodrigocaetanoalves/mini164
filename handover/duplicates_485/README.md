# 485 double catalogue rows retired

Rodrigo approved these 485 on 29 December 2026. The other 165 found in the same check are not approved and are not here.

Made with `python3 builder/retire_rows.py handover/duplicates_485/retire.csv` and `python3 tools/retired_codes.py p/prices.json p/shop_titles.json`.

- 485 rows are hidden, not deleted.
- 449 retired numbers lead to the kept row. The 36 that are only a year (1969) do not: a search for that year would open one certain car. retire_rows.py refuses a bare year, and two tests check it.
- 316 kept rows take the larger picture of the retired row.
- 340 shop links and prices follow to the kept number. Price history is not touched.
- tools/refresh_prices.py makes the same move every night. If the list or the script is missing or damaged, it says so and today's prices are written as they are. tools/test_retired_codes.py runs the job's own lines in each of those cases.
- The built site files are in the same commit. They were made on 268a82573 (pull request 205, on main d96e95b7e). If main moves, start again from a clean main and build again, never merge the built files by hand.

Before the merge: count member use of all 970 numbers again. If a retired number is in use, take its line out of retire.csv and tools/retired_codes.json and run again from a clean main.

The way back: revert the pull request. retired_rows_before.json holds every retired row as it was.

Check: `python3 handover/duplicates_485/check_retired.py before after handover/duplicates_485/retire.csv`, with two copies of the repository.

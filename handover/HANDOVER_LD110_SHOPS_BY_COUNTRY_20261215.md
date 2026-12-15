# LD110: Shops grouped by country (15 December 2026, UK time)

Branch: ld110-shops-by-country, from main a8b410a65. Nothing pushed to main, no index.html push, no pull request. Claude must be told before index.html goes live.

Rodrigo's request (15 Dec, 12:18 and 12:20): shops grouped by country so a member sees the shops for their own country; sign-up asks for a country; existing members get a notification that takes them to the setting; the country can be changed any time in Settings.

## Rules kept
- Never hide a shop. The member's country comes first, labelled "Shops in <country>" with "Your country"; every other shop stays, under its own country heading; a shop with no country goes last under "Other shops".
- Converted prices keep the "*" and the footnote. The block only moves existing shop rows (same links, same prices; checked 10 of 10 rows, same hrefs, before and after).

## Database (APPLIED 15 Dec 2026, backed up first)
- Backups: backup.market_sources_20261215_country (11 rows), backup.member_settings_20261215_country (0 rows).
- Migration: handover/migrations/ld110_shops_country_migration_20261215.sql. Rollback: ld110_shops_country_rollback_20261215.sql.
- market_sources.country filled for all 11 rows (check constraint ISO alpha-2). member_settings.country (nullable). public.my_country() and public.set_my_country(text) (SECURITY INVOKER, signed-in members only, '' clears).
- public.user_lists and public.car_reviews untouched.

## Shop to country (from each shop's own site)
GB: Modelmatic, Jadlam, AGR Models, Diecast Model Centre, KRW Models, Mini Toy Sensei, PK Diecast, Spider-Lily Toys, Mach Run. IT: 1-64 Specialist. HK: Mobile Garage HK, Driven By. AU: Hobbyco. US: MJ Toys.
Gadsby's (GB) and Minicar Specials (GB) are UNCONFIRMED: .co.uk shops, the site refused (429) or no address was found. They are not in market_sources, only in prices.json.
Driven By, Hobbyco and MJ Toys have no market_sources row yet; the front end and tools/refresh_prices.py know them by those exact names.

## Front end
- index.html: one block FEATURE SHOPS BY COUNTRY before </body>; carried to builder/src/blocks/41-feature-shops-by-country.html by sync_from_live.py. ld106-shop-value (FEATURE SHOP VALUE) also wants number 41: whoever merges second renumbers (rename the file, fix order.txt, run sync_from_live.py). The two blocks do not touch each other.
- Uses live CSS variables only. No fixed or sticky element, so nothing sits under the tab bar.
- Country source: p/prices.json field cc on each shop (written by tools/refresh_prices.py SHOP_COUNTRY from the next nightly run); until then a built-in name list in the block.
- Device guess: time zone first, then the browser language's region. Signed-out visitors use the guess, or the country they picked on this device.
- Sign-up: a "Your country" box, pre-filled with the guess, required. Saved to the account at the first sign-in (works with email confirmation too).
- Settings: "Your country" under Prices in; change any time; "Not chosen" clears it.
- Notification: kind news, headline "Choose your country" (the notifications kind check has no country kind). The block shows it without the "News:" prefix; tapping lands on Settings with the country box focused.

## Checks (scratch build, 15 Dec)
- diff_live.py: bundle name and bytes match, every compared file matches. node --check passed on the bundle and on the block's script.
- Controls, signed in, 390x844, 16 data-v views plus home, settings and a car page, before and after: none lost, one added (the settings box) and one on sign-up. See LD110_controls_before_after.txt.
- Where to buy: UK first (8 shops), Hong Kong, Italy; Italy, Japan (no shop, says so) and Australia as the member's country all behave; the shop-list cc field overrides the built-in list.
- Six skins, dark and light: text contrast of the new headings, counts, sign-up box and settings box 4.68 or better.
- Sign-up with a blank country is refused with a message; the chosen one is applied after sign-in; an existing saved country is not overwritten.
- Notification tap: lands on Settings, country box focused, the page behind keeps its view.

## Not done on purpose
- Notification NOT inserted. Prepared: handover/migrations/ld110_country_notification_PREPARED_NOT_RUN_20261215.sql (backup, dry run = 10 members, insert, rollback). Run only when the front end is live and Rodrigo is told.
- p/prices.json not committed (the nightly job rewrites it).
- No push of index.html.

## Suggested follow-up
Add a proper 'country' notification kind to the notifications check and the core bundle, so the row needs no marker headline.

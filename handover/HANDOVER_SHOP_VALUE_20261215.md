# LD-106 market value from shop prices (15 Dec 2026, Lead Developer)

Status: prepared on branch ld106-shop-value. NOT merged and NOT live. index.html on main is untouched. Claude must be told before it goes to main.

What it does
- A car that shops have in stock today takes its market value from those shops: the median of one price per in-stock shop, in pounds, using only shops checked in the last 2 days (the 48 hour rule). Converted prices count at their pound figure and keep the star footnote.
- Bars: 1 shop = 1, 2 to 4 shops = 2, 5 or more shops = 3 (newest check within 30 days).
- A car with no current shop stock keeps today's method (the catalogue value). A value a member typed in is never replaced. Sold, paid and asking prices stay separate. eBay is not used. No listing is dropped for its price.
- Movement: the car page says how the value moved since the check before. Signed-in members also see, under the collection value in the menu, how the whole collection moved on shop prices. Both compare like with like (the same shops' previous check). Free Plan A members do not see money, so the total line is hidden for them like the other money figures.

Backend (applied 15 Dec 2026, nothing members see changes by itself)
- New view public.market_value_shop_basis (security invoker, select only for signed-in members, nothing for anon). Migration ld106_market_value_shop_basis.
- Backup: backup.market_retail_metrics_pre_ld106_20261215 (copy of market_retail_metrics) and /workspace/mymini164-backups/ld106_shop_value_*.sql.
- Rollback: drop view if exists public.market_value_shop_basis;

Front end (this branch)
- One additive marked block, FEATURE SHOP VALUE, before the closing body tag in index.html, carried into builder/src/blocks/41-feature-shop-value.html (order.txt updated). No bundle change. Undo: delete everything between the two FEATURE SHOP VALUE markers.
- The catalogue value is only swapped in while the page draws and put back straight after, so it can never be saved into a member's collection.
- It also lays the shop prices back over the catalogue after sign-in. The app rebuilds the catalogue from its shipped copy at sign-in, which drops the live shop prices it had just applied (found in testing). Without this the shop value would not appear for signed-in members. Side effect: signed-in members now see the live shop prices (as designed) rather than the older baked rows, so Buyable now moves up (954 against 770 on the test account).
- Checks: python3 builder/hosted.py --out /tmp/m164-rebuild then python3 builder/diff_live.py /tmp/m164-rebuild: every compared file matches byte for byte. node --check passes. Phone test (390 x 844, signed in, mock backend): 16 views, no control removed or added by this block, no page errors.

To go live (after Claude has been told): merge branch ld106-shop-value into main as a fast-forward.

LD-108 (15 Dec 2026): special listings kept but marked (Rodrigo: "kept but marked as such, we might have to add some extra graphs").
Tags: normal, chase, signed, set_bundle, opened_preowned, damaged (tools/listing_tags.py, from the shop's own title, variant name and description). Only normal counts towards value.
Capture (tools/refresh_prices.py, class Collector): every variant in stock is its own listing. prices.json "in" holds the normal listing only ([gbp, url, original amount or null, variant name]); each shop also gets "sp": {code: [[gbp, url, original or null, tag, variant, shop title, sku], ...]}, one per tag. Mobile Garage HK Normal and Chase choices are separate rows. Rule 5: a choice that names another car on a shared page (NSX #800 on the #798 page) goes to that car if it is in the catalogue, is dropped if not, and an unnumbered choice on a page shared by several cars is not placed. Set words only mark a bundle on Mini GT and Kaido House cars (MGTS, MGTAC, Hot Wheels packs and figures are sold as sets, so their own listing is normal). A description phrase counts only when it is specific (has been opened, pre-owned, damaged box, bundle set), never a bare word.
Database (applied 15 Dec, backup backup.market_observations_pre_ld108_20261215, files /workspace/mymini164-backups/ld108_special_listings_*_20261215.sql): market_observations.listing_tag (default normal) and variant; unique index now includes the tag; capture_shop_prices stores in and sp; refresh_retail_metrics, refresh_daily_metrics and admin_price_coverage count normal only (no market_daily_metrics column changed); market_value_shop_basis uses normal only (same columns); new views market_value_shop_special and market_value_shop_special_daily (for graphs). Edge function price-capture is version 3 (passes sp over; before-copy ld108_price_capture_edge_before_20261215.ts). History for 13 and 14 Dec was tagged from the shop web address only.
Page: FEATURE SHOP VALUE adds a separate "Chase: £x (n shops)" style line under the value on a car's page, hidden when money is private and for Plan A free. It draws no bars (Claude's bars read the basis wording).
Nothing here is live on the page until the branch is merged. The nightly job on main still writes the old prices.json until then.


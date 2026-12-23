# Market value history and sold Mercari prices (23 December 2026)

Status: on branch `cursor/market-history-mercari-sold-b42f`. Not merged. Not deployed.
The migration is written and has not been applied to production.

## What the car page shows

Every car page, every scale, gets a Market value over time card with Daily, Monthly and Yearly views.
The figure is one combined median of ordinary shop asking prices and ordinary sold Mercari Japan prices.
Mercari is not drawn as its own graph. Members' paid prices stay on the Prices from collectors card.
A value a member typed in is never replaced. A car with no prices shows an empty state. Gaps stay blank.

The card reads the public `p/market_history.json` file, so it does not depend on the database migration.
It is drawn on every car page that is open, and it does not wait for a signed-in session. Public shop
prices already come from `p/prices.json` without the database. The live app still puts a sign-in gate
in front of the catalogue, so a signed-out visitor does not reach a car page until that gate is passed.
Free Collector-plan members see the same money hiding as the other price cards. The chart does not
draw a line across a missing day, month or year.

## How a sold Mercari listing is identified

1. Open the public search page with `status=sold_out|trading`. The listing grid is drawn in the browser.
2. Keep cards that carry the SOLD sticker.
3. Open the public item page and keep it only when the page itself says 売り切れました.
4. Read the yen price, condition, title and description from that rendered item page.
5. Match a maker code to the catalogue. Mini GT suffixes such as MGT00140-R match MGT00140.
6. Record `observed_sold_on` as the day we saw it sold. Leave `sold_on` empty and `sale_date_known` false
   unless an exact sale date is actually shown. Relative ages such as 1か月前 are stored as text only.

Plain fetches of the search page do not include the listing grid. Rendered public pages do.
Undocumented internal APIs are not used. A login wall or CAPTCHA stops the reader.

## Migration to apply after backup

`supabase/migrations/20261223160000_market_history_mercari_sold.sql`

Adds `mercari_sold_listings`, `market_value_history_daily`, `market_value_history_monthly` and
`market_value_history_yearly`, plus `private.refresh_market_value_history`.
Does not change `public.market_value_shop_basis`.

## Backfill on 23 December 2026

`p/market_history.json` was rebuilt from `public.market_observations` for 13 to 22 December.
Early days were stored and later marked stale; those stored normal asking prices are included
so the daily view has every day already held. Special-edition and deposit prices stay out.
23 December shop prices come from `p/prices.json`. Sold Mercari prices stay in the same average.

Unmatched Mercari rows that are not clearly die-cast cars, such as Mitsubishi GOT touch panels,
Casio G-Shock watches and Titleist clubs, were removed from `p/mercari_sold.json`.

## Test collection on 23 December 2026

Public rendered pages, no login, no CAPTCHA, no internal API.
Two runs together confirmed 72 sold listings. 11 catalogue cars matched by maker code,
including MGT00140 from the known sold item m85077771489 at ¥8,700.
Every row has source `mercari_jp`, `sold_on` empty and `sale_date_known` false.

## Daily snapshot going forward

`tools/snapshot_market_history.py` writes `p/market_history.json`.
`.github/workflows/market-history.yml` is ready for after merge. It is not live until then.
Each daily run searches the next 80 catalogue codes, every brand and scale, Mini GT first,
and stores the cursor in `p/mercari_rotation.json`. Only listings confirmed sold are kept.
After the migration is applied, schedule `private.refresh_market_value_history(current_date)`.

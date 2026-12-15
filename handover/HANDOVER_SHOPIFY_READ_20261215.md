# Shopify shop price reading, 15 December 2026 (LD-104)

Rodrigo approved on 15 Dec 2026 at 08:08 reading shop prices from Shopify public product lists, once a day, gently, honouring robots.txt.

What it does: the existing daily refresh (tools/refresh_prices.py, workflow refresh-prices.yml, now 22:17 UTC) already read each shop's /products.json. Now it also
- reads each shop's robots.txt first (tools/shop_robots.py) and reads /products.json only if allowed, keeping any Crawl-delay; a shop that disallows, or whose robots.txt gives a server error, is not read and the page keeps its last prices;
- waits at least 2 seconds between requests to a shop, one request at a time, at most 100 pages of 250 per list, honest user agent;
- writes p/shop_titles.json: for every row written, the shop's product title and SKU, plus per shop counts of products, products carrying a catalogue code and products skipped for having none.

Database: public.capture_shop_prices stores "title | SKU x" in market_observations.title (migration ld104_capture_shop_titles, no table change); the price-capture edge function (version 2) passes the titles over. Without a titles file nothing changes. Rollback files: /workspace/mymini164-backups/ld104_capture_titles_rollback_20261215.sql and ld104_price_capture_edge_before_20261215.ts.

Matching: by the shop's SKU, or a catalogue code printed in the title, plus the earlier curated product addresses in tools/price_seed.json and the last file. Products without a code are skipped and counted, never guessed. Shop prices stay in retail rows, apart from sold and paid prices. Nothing is excluded on price.
- 15 Dec 2026, 12:18 UK approval: Driven By (HKD) and Hobbyco (AUD, Diecast Models collection only) added to the daily 22:17 UTC shop price read, prices converted to pounds and marked as converted; MJ Toys left out because its public prices are trade prices (guests see only MSRP, member login needed). market_sources rows 13 and 14, backup and rollback in /workspace/mymini164-backups/market_sources_*world_shops_20261215_1240.

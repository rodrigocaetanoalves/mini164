-- Rollback for LD-113: remove KidBX from market_sources.
-- Backup taken before the insert: backup.market_sources_20261215_ld113 (20 rows, RLS on, no access for anon, authenticated or public).
-- Only the KidBX row added by LD-113 is deleted. KidBox (id 19) and every other shop are not touched.
delete from public.market_sources where id = 23 and name = 'KidBX';

-- To stop the daily read as well, revert the LD-113 commit in tools/product_page_reader.py, tools/refresh_prices.py and .github/workflows/refresh-prices.yml.
-- Check: the table should then match the backup plus any rows other jobs added.
-- select count(*) from public.market_sources;

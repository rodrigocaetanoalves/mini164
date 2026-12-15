-- Rollback for LD-111: remove KidBox, Minicar FS, Modellautos Dresden and Romu Romu from market_sources.
-- Backup taken before the insert: backup.market_sources_20261215_ld111 (16 rows, RLS on, no access for anon, authenticated or public).
-- Only the four rows added by LD-111 are deleted. Rows added by other jobs (15, 16, 17) are not touched.
delete from public.market_sources
 where (id, name) in ((19, 'KidBox'), (20, 'Romu Romu'), (21, 'Modellautos Dresden'), (22, 'Minicar FS'));

-- To stop the daily read as well, revert the LD-111 commit in tools/refresh_prices.py and tools/product_page_reader.py.
-- Check: the table should then match the backup plus any rows other jobs added.
-- select count(*) from public.market_sources;

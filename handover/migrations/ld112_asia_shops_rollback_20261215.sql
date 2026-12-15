-- Rollback for LD-112: remove The Model Car Shop, Scale Arts and Hobby Shoppy from market_sources.
-- Backup taken before the insert: backup.market_sources_20261215_ld112 (13 rows, RLS on, no access for anon, authenticated or public).
-- Only the three rows added by LD-112 are deleted. Rows added by other jobs are not touched.
delete from public.market_sources
 where (id, name) in ((15, 'The Model Car Shop'), (16, 'Scale Arts'), (17, 'Hobby Shoppy'));

-- Check: the table should then match the backup.
-- select count(*) from public.market_sources;  -- 13 at the time of the backup
-- To restore a changed row from the backup instead:
-- update public.market_sources m set country = b.country, currency = b.currency, max_age_hours = b.max_age_hours
--   from backup.market_sources_20261215_ld112 b where b.id = m.id;

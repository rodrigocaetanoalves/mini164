-- LD-117 one-off backfill, run 15 Dec 2026 after the backup backup.market_sources_20261215_ld117.
update public.market_sources s
   set last_success = m.mx
  from (select source_id, max(created_at) mx from public.market_observations where source_id is not null group by source_id) m
 where m.source_id = s.id and s.last_success is distinct from m.mx;

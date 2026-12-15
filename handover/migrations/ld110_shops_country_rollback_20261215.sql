-- Rollback of LD110 shops by country (15 Dec 2026).
begin;
drop function if exists public.set_my_country(text);
drop function if exists public.my_country();
alter table public.member_settings drop constraint if exists member_settings_country_iso;
alter table public.member_settings drop column if exists country;
alter table public.market_sources drop constraint if exists market_sources_country_iso;
update public.market_sources m set country = b.country, notes = b.notes
  from backup.market_sources_20261215_country b where b.id = m.id;
commit;
-- Backups kept: backup.market_sources_20261215_country, backup.member_settings_20261215_country

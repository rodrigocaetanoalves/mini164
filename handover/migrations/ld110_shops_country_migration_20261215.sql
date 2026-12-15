-- LD110 shops by country, backend. Applied 15 Dec 2026.
-- Backups: backup.market_sources_20261215_country, backup.member_settings_20261215_country
begin;

-- 1. Shops. market_sources.country already existed (nullable). Fill the three that were blank and
--    check the form of the code. Each country comes from the shop's own site (Shopify meta.json:
--    city and country; Mach Run from its footer, Machynlleth, Wales).
update public.market_sources set country = 'IT',
  notes = coalesce(notes || ' ', '') || 'Country IT checked 15 Dec 2026 from the shop''s own site (Milano, Italy).' where name = '1-64 Specialist' and country is null;
update public.market_sources set country = 'GB',
  notes = coalesce(notes || ' ', '') || 'Country GB checked 15 Dec 2026 from the shop''s own site (Somerset, England).' where name = 'Jadlam' and country is null;
update public.market_sources set country = 'GB',
  notes = coalesce(notes || ' ', '') || 'Country GB checked 15 Dec 2026 from the shop''s own site (Wednesbury, England).' where name = 'PK Diecast' and country is null;
alter table public.market_sources
  add constraint market_sources_country_iso check (country is null or country ~ '^[A-Z]{2}$');

-- 2. Members' own country: nullable, two capital letters (ISO 3166 alpha-2).
alter table public.member_settings add column country text;
alter table public.member_settings
  add constraint member_settings_country_iso check (country is null or country ~ '^[A-Z]{2}$');

create or replace function public.set_my_country(p_country text)
returns text
language plpgsql
security invoker
set search_path = ''
as $f$
declare
  uid uuid := (select auth.uid());
  v text;
begin
  if uid is null then
    raise exception 'sign in first' using errcode = '28000';
  end if;
  v := nullif(upper(btrim(coalesce(p_country, ''))), '');
  if v is not null and v !~ '^[A-Z]{2}$' then
    raise exception 'country must be a two-letter code' using errcode = '22023';
  end if;
  insert into public.member_settings (user_id, country, updated_at)
  values (uid, v, now())
  on conflict (user_id) do update set country = excluded.country, updated_at = now();
  return v;
end
$f$;

create or replace function public.my_country()
returns text
language sql
stable
security invoker
set search_path = ''
as $f$
  select s.country from public.member_settings s where s.user_id = (select auth.uid())
$f$;

revoke all on function public.set_my_country(text) from public, anon;
revoke all on function public.my_country() from public, anon;
grant execute on function public.set_my_country(text) to authenticated;
grant execute on function public.my_country() to authenticated;

commit;

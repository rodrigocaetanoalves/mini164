-- Applied to the live database on 28 Dec 2026, 20:17 UTC, with Rodrigo's yes. This file is the record of it.
-- It was run directly, so it is not in supabase_migrations.schema_migrations. Do not run it again: the check at
-- the top stops it if the view is not the old one.
-- market_value_shop_basis keeps its name, its 13 columns and members' read access, but now reads a small table
-- that a job refills at 00:05, 02:05, 13:05 and 21:05 UTC, instead of reading every shop price on each call.
-- Before: 265 of 410 calls failed in 24 hours. If a refill fails, the previous figures stay, with no error shown.
-- Rollback: 20261228201700_market_value_shop_basis_cache_rollback.sql
begin;
set local statement_timeout = '110s';
set local lock_timeout = '5s';
do $g$ begin
  if md5(pg_get_viewdef('public.market_value_shop_basis'::regclass)) <> 'f382edb6e965b3874ffee4b33d2a1696' then
    raise exception 'the live view is not the one this file was written for'; end if;
end $g$;

alter view public.market_value_shop_basis rename to market_value_shop_basis_live;
revoke all on public.market_value_shop_basis_live from authenticated, anon;

create table public.market_value_shop_basis_cache as
  select * from public.market_value_shop_basis_live with no data;
alter table public.market_value_shop_basis_cache add primary key (car_number);
alter table public.market_value_shop_basis_cache enable row level security;
revoke all on public.market_value_shop_basis_cache from public, anon, authenticated;
grant select on public.market_value_shop_basis_cache to authenticated;
create policy mvsb_cache_read on public.market_value_shop_basis_cache
  for select to authenticated using (true);

create function private.refresh_shop_basis() returns integer
  language plpgsql security definer set search_path to ''
as $f$
declare n integer;
begin
  -- one transaction: readers see the old rows until the new ones are in
  delete from public.market_value_shop_basis_cache;
  insert into public.market_value_shop_basis_cache select * from public.market_value_shop_basis_live;
  get diagnostics n = row_count;
  if n = 0 then raise exception 'shop basis came out empty, keeping the previous figures'; end if;
  return n;
end $f$;
revoke all on function private.refresh_shop_basis() from public, anon, authenticated;

select private.refresh_shop_basis();

create view public.market_value_shop_basis with (security_invoker = true) as
  select car_number, value_now, n_shops, n_converted, low, high, bars, now_day, prev_value, prev_shops, prev_day, change_pct, basis
    from public.market_value_shop_basis_cache;
revoke all on public.market_value_shop_basis from public, anon, authenticated;
grant select on public.market_value_shop_basis to authenticated;

-- after each capture, and just after midnight because the figures depend on the date
select cron.schedule('mymini164-shop-basis', '5 0,2,13,21 * * *', 'select private.refresh_shop_basis();');

do $c$ begin
  if not has_table_privilege('authenticated','public.market_value_shop_basis','select')
     or has_table_privilege('authenticated','public.market_value_shop_basis_live','select') then
    raise exception 'grants are not as intended'; end if;
end $c$;
commit;

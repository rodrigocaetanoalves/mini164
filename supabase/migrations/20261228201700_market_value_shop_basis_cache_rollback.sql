-- Rollback of 20261228201700_market_value_shop_basis_cache.sql: the live view gets its name and access back.
begin;
select cron.unschedule('mymini164-shop-basis');
drop view public.market_value_shop_basis;
alter view public.market_value_shop_basis_live rename to market_value_shop_basis;
grant select on public.market_value_shop_basis to authenticated;
grant maintain on public.market_value_shop_basis to authenticated; -- as today; leave out if 05 has been run
drop function private.refresh_shop_basis();
drop table public.market_value_shop_basis_cache;
commit;

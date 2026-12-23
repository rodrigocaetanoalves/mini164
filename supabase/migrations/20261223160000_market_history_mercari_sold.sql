-- Combined market-value history and sold Mercari Japan listings.
-- Review this file, take a backup, then apply it. This pull request does not
-- run it against the live database.
--
-- Does not change public.market_value_shop_basis.
-- Does not write a member's typed value.
-- Sold Mercari prices keep source = 'mercari_jp' on every row.
-- The history tables store one combined median of shop asking prices and
-- ordinary sold Mercari prices. Members' paid prices stay in their own tables.
-- A missing day, month or year is left missing. Nothing is interpolated.
-- Exact Mercari sale dates are usually unknown: sold_on stays null and
-- sale_date_known stays false. observed_sold_on is the day we saw it sold.

create table if not exists public.mercari_sold_listings (
  listing_id text primary key,
  car_number text,
  source text not null default 'mercari_jp',
  source_url text not null,
  title text,
  description_excerpt text,
  currency text not null default 'JPY',
  price numeric(12, 2) not null,
  price_gbp numeric(12, 2),
  fx_rate numeric,
  fx_on date,
  shipping_included boolean,
  condition text,
  listing_tag text not null default 'normal',
  status text not null default 'sold_out',
  observed_sold_on date not null,
  sold_on date,
  sale_date_known boolean not null default false,
  relative_age text,
  matched_code text,
  created_at timestamptz not null default now(),
  constraint mercari_sold_listings_source_check check (source = 'mercari_jp'),
  constraint mercari_sold_listings_currency_check check (char_length(currency) = 3),
  constraint mercari_sold_listings_price_check check (price >= 0),
  constraint mercari_sold_listings_tag_check check (
    listing_tag = any (array['normal', 'chase', 'signed', 'set_bundle', 'opened_preowned', 'damaged'])
  ),
  constraint mercari_sold_listings_status_check check (
    status = any (array['sold_out', 'trading'])
  ),
  constraint mercari_sold_listings_sale_date_check check (
    (sale_date_known = false and sold_on is null)
    or (sale_date_known = true and sold_on is not null)
  )
);

comment on table public.mercari_sold_listings is
  'Sold Mercari Japan listings. Source is always mercari_jp. sold_on is null when the exact sale date is unknown.';

create index if not exists mercari_sold_listings_car_idx
  on public.mercari_sold_listings (car_number, observed_sold_on)
  where car_number is not null;

create index if not exists mercari_sold_listings_observed_idx
  on public.mercari_sold_listings (observed_sold_on);

create table if not exists public.market_value_history_daily (
  car_number text not null,
  day date not null,
  typical numeric(12, 2),
  low numeric(12, 2),
  high numeric(12, 2),
  n integer not null default 0,
  n_shop integer not null default 0,
  n_mercari integer not null default 0,
  currency text not null default 'GBP',
  computed_at timestamptz not null default now(),
  primary key (car_number, day)
);

comment on table public.market_value_history_daily is
  'One combined daily median per car from shop asking prices and ordinary sold Mercari prices. Gaps are omitted, not filled.';

create index if not exists market_value_history_daily_day_idx
  on public.market_value_history_daily (day);

create table if not exists public.market_value_history_monthly (
  car_number text not null,
  month date not null,
  typical numeric(12, 2),
  low numeric(12, 2),
  high numeric(12, 2),
  n integer not null default 0,
  n_shop integer not null default 0,
  n_mercari integer not null default 0,
  days integer not null default 0,
  currency text not null default 'GBP',
  computed_at timestamptz not null default now(),
  primary key (car_number, month),
  constraint market_value_history_monthly_month_check check (month = date_trunc('month', month)::date)
);

comment on table public.market_value_history_monthly is
  'Monthly combined market value: median of the daily typical figures in that month. Months with no checks are absent.';

create table if not exists public.market_value_history_yearly (
  car_number text not null,
  year integer not null,
  typical numeric(12, 2),
  low numeric(12, 2),
  high numeric(12, 2),
  n integer not null default 0,
  n_shop integer not null default 0,
  n_mercari integer not null default 0,
  months integer not null default 0,
  currency text not null default 'GBP',
  computed_at timestamptz not null default now(),
  primary key (car_number, year)
);

comment on table public.market_value_history_yearly is
  'Yearly combined market value: median of the monthly typical figures in that year. Years with no checks are absent.';

alter table public.mercari_sold_listings enable row level security;
alter table public.market_value_history_daily enable row level security;
alter table public.market_value_history_monthly enable row level security;
alter table public.market_value_history_yearly enable row level security;

drop policy if exists mercari_sold_read on public.mercari_sold_listings;
create policy mercari_sold_read
  on public.mercari_sold_listings
  for select
  to authenticated
  using (true);

drop policy if exists mvh_daily_read on public.market_value_history_daily;
create policy mvh_daily_read
  on public.market_value_history_daily
  for select
  to authenticated
  using (true);

drop policy if exists mvh_monthly_read on public.market_value_history_monthly;
create policy mvh_monthly_read
  on public.market_value_history_monthly
  for select
  to authenticated
  using (true);

drop policy if exists mvh_yearly_read on public.market_value_history_yearly;
create policy mvh_yearly_read
  on public.market_value_history_yearly
  for select
  to authenticated
  using (true);

grant select on public.mercari_sold_listings to authenticated;
grant select on public.market_value_history_daily to authenticated;
grant select on public.market_value_history_monthly to authenticated;
grant select on public.market_value_history_yearly to authenticated;

revoke all on public.mercari_sold_listings from anon;
revoke all on public.market_value_history_daily from anon;
revoke all on public.market_value_history_monthly from anon;
revoke all on public.market_value_history_yearly from anon;

-- Refresh one day of combined history from existing shop observations and
-- Mercari sold rows. Does not touch market_value_shop_basis.
create or replace function private.refresh_market_value_history(p_day date default current_date)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_daily int := 0;
  v_month date := date_trunc('month', p_day)::date;
  v_year int := extract(year from p_day)::int;
begin
  with shop as (
    select car_number, price_gbp
      from public.market_observations
     where kind = 'retail'
       and not excluded
       and listing_tag = 'normal'
       and price_gbp is not null
       and observed_on = p_day
  ), sold as (
    select car_number, price_gbp
      from public.mercari_sold_listings
     where listing_tag = 'normal'
       and status = 'sold_out'
       and price_gbp is not null
       and car_number is not null
       and observed_sold_on = p_day
  ), combined as (
    select car_number, price_gbp, 'shop'::text as src from shop
    union all
    select car_number, price_gbp, 'mercari'::text as src from sold
  ), agg as (
    select car_number,
           round(percentile_cont(0.5) within group (order by price_gbp)::numeric, 2) as typical,
           min(price_gbp) as low,
           max(price_gbp) as high,
           count(*)::int as n,
           count(*) filter (where src = 'shop')::int as n_shop,
           count(*) filter (where src = 'mercari')::int as n_mercari
      from combined
     group by car_number
  ), upserted as (
    insert into public.market_value_history_daily
      (car_number, day, typical, low, high, n, n_shop, n_mercari, currency, computed_at)
    select car_number, p_day, typical, low, high, n, n_shop, n_mercari, 'GBP', now()
      from agg
    on conflict (car_number, day) do update set
      typical = excluded.typical,
      low = excluded.low,
      high = excluded.high,
      n = excluded.n,
      n_shop = excluded.n_shop,
      n_mercari = excluded.n_mercari,
      computed_at = excluded.computed_at
    returning 1
  )
  select count(*) into v_daily from upserted;

  insert into public.market_value_history_monthly
    (car_number, month, typical, low, high, n, n_shop, n_mercari, days, currency, computed_at)
  select car_number,
         v_month,
         round(percentile_cont(0.5) within group (order by typical)::numeric, 2),
         min(typical),
         max(typical),
         sum(n)::int,
         sum(n_shop)::int,
         sum(n_mercari)::int,
         count(*)::int,
         'GBP',
         now()
    from public.market_value_history_daily
   where day >= v_month
     and day < (v_month + interval '1 month')::date
     and typical is not null
   group by car_number
  on conflict (car_number, month) do update set
    typical = excluded.typical,
    low = excluded.low,
    high = excluded.high,
    n = excluded.n,
    n_shop = excluded.n_shop,
    n_mercari = excluded.n_mercari,
    days = excluded.days,
    computed_at = excluded.computed_at;

  insert into public.market_value_history_yearly
    (car_number, year, typical, low, high, n, n_shop, n_mercari, months, currency, computed_at)
  select car_number,
         v_year,
         round(percentile_cont(0.5) within group (order by typical)::numeric, 2),
         min(typical),
         max(typical),
         sum(n)::int,
         sum(n_shop)::int,
         sum(n_mercari)::int,
         count(*)::int,
         'GBP',
         now()
    from public.market_value_history_monthly
   where month >= make_date(v_year, 1, 1)
     and month < make_date(v_year + 1, 1, 1)
     and typical is not null
   group by car_number
  on conflict (car_number, year) do update set
    typical = excluded.typical,
    low = excluded.low,
    high = excluded.high,
    n = excluded.n,
    n_shop = excluded.n_shop,
    n_mercari = excluded.n_mercari,
    months = excluded.months,
    computed_at = excluded.computed_at;

  return jsonb_build_object('day', p_day, 'daily_rows', v_daily);
end
$$;

revoke all on function private.refresh_market_value_history(date) from public;
grant execute on function private.refresh_market_value_history(date) to postgres;

-- After this file is applied, schedule a daily snapshot so monthly and yearly
-- history accumulates. Example, not run here:
--   select cron.schedule(
--     'market-value-history',
--     '20 4 * * *',
--     $$select private.refresh_market_value_history(current_date)$$
--   );
-- Also backfill the shop days already held:
--   select private.refresh_market_value_history(d)
--     from generate_series(date '2026-12-14', current_date, interval '1 day') as d;

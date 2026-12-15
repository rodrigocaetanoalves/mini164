-- LD-116 want-list price-drop alerts (backend only). Ships OFF.
-- Flag: public.paywall_config.price_drop_alerts_enabled (default false). The nightly job does nothing while it is false.
-- No email. In-app notification only, through public.notifications (kind 'catalogue', payload.source 'price_drop').
-- Backup first (table altered: public.paywall_config).
create table if not exists backup.paywall_config_20261215_ld116 as select * from public.paywall_config;
revoke all on backup.paywall_config_20261215_ld116 from anon, authenticated;

alter table public.paywall_config
  add column if not exists price_drop_alerts_enabled boolean not null default false;

-- Dedupe memory: one row per member and car (last alerted price and time). Private, RLS on.
create table if not exists private.price_drop_alert_log (
  user_id        uuid not null references auth.users(id) on delete cascade,
  car_number     text not null,
  shop_id        bigint,
  last_price_gbp numeric(10,2) not null,
  alerted_at     timestamptz not null default now(),
  primary key (user_id, car_number)
);
alter table private.price_drop_alert_log enable row level security;
revoke all on private.price_drop_alert_log from public, anon, authenticated;
drop policy if exists price_drop_alert_log_select_own on private.price_drop_alert_log;
create policy price_drop_alert_log_select_own on private.price_drop_alert_log
  for select to authenticated using (user_id = (select auth.uid()));

-- Selection: who would be told about what tonight (no writes).
-- Want list = user_cars.want > 0 and status 0 (not owned, not on the way). Ceiling = user_cars.data.mx (GBP, number).
-- Shop price = market_observations kind 'retail', not excluded, price_gbp set, listing normal or chase, source active and
-- written within the shop's max_age_hours. Cheapest qualifying shop per member and car. Collector plan = subscriber or founding.
create or replace function private.price_drop_alerts_plan()
 returns table(user_id uuid, car_number text, shop_id bigint, shop_name text, price_gbp numeric, ceiling_gbp numeric)
 language sql stable
 set search_path to ''
as $fn$
  with wants as (
    select distinct on (uc.user_id, uc.car_number)
           uc.user_id, uc.car_number,
           case when jsonb_typeof(uc.data -> 'mx') = 'number' then (uc.data ->> 'mx')::numeric end as mx
      from public.user_cars uc
     where uc.want > 0 and uc.status = 0
     order by uc.user_id, uc.car_number,
              case when jsonb_typeof(uc.data -> 'mx') = 'number' then (uc.data ->> 'mx')::numeric end desc nulls last
  ), cand as (
    select distinct on (w.user_id, w.car_number)
           w.user_id, w.car_number, s.id as shop_id, s.name as shop_name, o.price_gbp, w.mx
      from wants w
      join public.market_observations o on o.car_number = w.car_number
      join public.market_sources s on s.id = o.source_id
     where w.mx > 0
       and s.active and s.kind = 'shop'
       and o.kind = 'retail' and not o.excluded
       and o.price_gbp is not null and o.price_gbp > 0 and o.price_gbp <= w.mx
       and coalesce(o.listing_tag, 'normal') in ('normal', 'chase')
       and o.created_at >= now() - make_interval(hours => s.max_age_hours)
     order by w.user_id, w.car_number, o.price_gbp, s.name
  )
  select c.user_id, c.car_number, c.shop_id, c.shop_name, c.price_gbp, c.mx
    from cand c
    join auth.users u on u.id = c.user_id
    left join private.price_drop_alert_log l on l.user_id = c.user_id and l.car_number = c.car_number
   where u.deleted_at is null and (u.banned_until is null or u.banned_until < now())
     and private.account_state_for(c.user_id) in ('subscriber', 'founding')
     and (l.user_id is null or c.price_gbp < l.last_price_gbp or l.alerted_at <= now() - interval '7 days')
$fn$;

-- Runner. p_dry = true counts only (works even while the flag is off). p_dry = false does nothing while the flag is off.
create or replace function private.price_drop_alerts_run(p_dry boolean default true)
 returns jsonb
 language plpgsql
 set search_path to ''
as $fn$
declare
  v_on boolean := coalesce((select c.price_drop_alerts_enabled from public.paywall_config c where c.id = 1), false);
  v_today date := (now() at time zone 'Europe/London')::date;
  v_n integer;
begin
  if p_dry then
    select count(*)::integer into v_n from private.price_drop_alerts_plan();
    return jsonb_build_object('dry_run', true, 'flag_enabled', v_on, 'alerts_would_create', v_n);
  end if;
  if not v_on then
    return jsonb_build_object('skipped', 'price_drop_alerts_enabled is false');
  end if;
  if not pg_try_advisory_xact_lock(hashtext('mymini164_price_drop_alerts')) then
    return jsonb_build_object('skipped', 'another run is in progress');
  end if;
  with plan as materialized (select * from private.price_drop_alerts_plan()),
  ins as (
    insert into public.notifications (user_id, kind, actor_id, payload, dedupe_key)
    select p.user_id, 'catalogue', null,
           jsonb_build_object('text', p.car_number || ' is now £' || to_char(p.price_gbp, 'FM999990.00') || ' at ' || p.shop_name,
                              'source', 'price_drop', 'day', v_today, 'car', p.car_number,
                              'shop', p.shop_name, 'price_gbp', p.price_gbp),
           'price_drop:' || p.car_number || ':' || v_today
      from plan p
    on conflict (user_id, dedupe_key) where dedupe_key is not null do nothing
    returning user_id, (payload ->> 'car') as car_number
  ), logged as (
    insert into private.price_drop_alert_log as l (user_id, car_number, shop_id, last_price_gbp, alerted_at)
    select p.user_id, p.car_number, p.shop_id, p.price_gbp, now()
      from plan p join ins i on i.user_id = p.user_id and i.car_number = p.car_number
    on conflict (user_id, car_number) do update
      set shop_id = excluded.shop_id, last_price_gbp = excluded.last_price_gbp, alerted_at = excluded.alerted_at
    returning 1
  )
  select count(*)::integer into v_n from logged;
  return jsonb_build_object('dry_run', false, 'day', v_today, 'notifications_created', v_n);
end $fn$;

revoke all on function private.price_drop_alerts_plan() from public, anon, authenticated;
revoke all on function private.price_drop_alerts_run(boolean) from public, anon, authenticated;

-- Nightly 21:05 (pg_cron runs in GMT, the capture is 20:35 on the same clock). Does nothing while the flag is false.
select cron.unschedule(jobid) from cron.job where jobname = 'mymini164-price-drop-alerts';
select cron.schedule('mymini164-price-drop-alerts', '5 21 * * *', $$select private.price_drop_alerts_run(false);$$);

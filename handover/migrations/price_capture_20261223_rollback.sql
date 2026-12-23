-- Price capture rollback, 23 December 2026.
-- PREPARED ONLY. Do not run this file unless Rodrigo asks.
-- Restores the previous private.edition_targets, private.apply_edition_exclusions
-- and public.capture_shop_prices definitions, and drops the public service-role wrapper.
-- Redeploy the previous edge function first:
-- handover/migrations/price_capture_20261223_edge_function_before.ts
-- Then run this SQL. If the batched edge function is left in place, skip_edition and the
-- wrapper would no longer match.

CREATE OR REPLACE FUNCTION private.edition_targets()
 RETURNS TABLE(id uuid, reason text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  with obs as (
    select o.id, o.car_number, o.source_key,
           case
             when n ~ '\mchase\M' and o.car_number !~* '(#|-)ch(ase)?$' then 'chase'
             when n ~ '\mevent ver(sion)?\M' then 'event version'
             when n ~ '\mlimited edition\M' then 'limited edition'
             when n ~ '\mltd edn\M' then 'ltd edn'
             when n ~ '\mltd edition\M' then 'ltd edition'
           end as reason
      from (select m.*, lower(regexp_replace(coalesce(m.source_url, ''), '[-_]+', ' ', 'g')) as n
              from public.market_observations m
             where m.kind = 'retail' and m.observed_on >= current_date - 90) o
  ), cons as (
    select car_number, reason, count(distinct source_key) as shops
      from obs where reason is not null group by car_number, reason
  ), clean as (
    select distinct car_number, source_key from obs where reason is null
  )
  select o.id, o.reason
    from obs o
    join cons c on c.car_number = o.car_number and c.reason = o.reason
   where o.reason is not null
     and c.shops < 2
     and (o.reason <> 'limited edition'
          or exists (select 1 from clean k where k.car_number = o.car_number and k.source_key <> o.source_key));
$function$;

CREATE OR REPLACE FUNCTION private.apply_edition_exclusions()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_ex int; v_un int;
begin
  update public.market_observations m
     set excluded = true, exclude_why = 'special edition: ' || t.reason
    from private.edition_targets() t
   where m.id = t.id and (not m.excluded);
  get diagnostics v_ex = row_count;

  update public.market_observations m
     set excluded = false, exclude_why = null
   where m.kind = 'retail' and m.excluded and m.exclude_why like 'special edition:%'
     and not exists (select 1 from private.edition_targets() t where t.id = m.id);
  get diagnostics v_un = row_count;
  return jsonb_build_object('excluded', v_ex, 'restored', v_un);
end;
$function$
;

CREATE OR REPLACE FUNCTION public.capture_shop_prices(payload jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
 SET statement_timeout TO '120s'
AS $function$
declare
  v_ins int := 0; v_upd int := 0; v_shops int := 0; v_edn jsonb;
begin
  if coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb->>'role' is distinct from 'service_role' then
    raise exception 'not allowed';
  end if;

  -- LD-108: "in" holds the ordinary (normal) listing of a car at a shop: [gbp, url, original amount or null, variant name].
  -- "sp" holds the special listings kept apart: [gbp, url, original amount or null, tag, variant name, shop title, sku],
  -- tag one of chase, signed, set_bundle, opened_preowned, damaged. One row per car, shop, day and tag.
  create temp table _cap on commit drop as
  with src as (
    select s.key as shop, e.key as car, e.value as v, s.value as sv, 'in'::text as kind
      from jsonb_each(payload->'shops') s
      cross join lateral jsonb_each(s.value->'in') e
     where jsonb_typeof(e.value) = 'array'
    union all
    select s.key, e.key, x.value, s.value, 'sp'
      from jsonb_each(payload->'shops') s
      cross join lateral jsonb_each(case when jsonb_typeof(s.value->'sp') = 'object' then s.value->'sp' else '{}'::jsonb end) e
      cross join lateral jsonb_array_elements(case when jsonb_typeof(e.value) = 'array' then e.value else '[]'::jsonb end) x
     where jsonb_typeof(x.value) = 'array'
  )
  select shop, car,
         (v->>0)::numeric as price,
         nullif(v->>1, '') as url,
         case when jsonb_typeof(v->2) = 'number' then (v->>2)::numeric end as orig,
         case when kind = 'in' then 'normal' else v->>3 end as tag,
         left(nullif(btrim(case when kind = 'in' then (case when jsonb_typeof(v->3) = 'string' then v->>3 end) else v->>4 end), ''), 60) as variant,
         sv->>'currency' as cur,
         sv->>'rate' as rate,
         sv->>'rate_date' as rate_date,
         case when kind = 'in' then left(nullif(btrim(sv->'titles'->car->>0), ''), 200)
              else left(nullif(btrim(v->>5), ''), 200) end as title,
         case when kind = 'in' then left(nullif(btrim(sv->'titles'->car->>1), ''), 60)
              else left(nullif(btrim(v->>6), ''), 60) end as sku,
         sv->>'rate_source' as rate_source,
         (sv->>'checked')::date as obs
    from src
   where coalesce((sv->>'ok')::boolean, false)
     and not coalesce((sv->>'stale')::boolean, false)
     and (sv->>'checked') ~ '^\d{4}-\d{2}-\d{2}$'
     and (sv->>'checked')::date between current_date - 3 and current_date + 1
     and (v->>0) ~ '^\d+(\.\d+)?$'
     and (kind = 'in' or (v->>3) in ('chase', 'signed', 'set_bundle', 'opened_preowned', 'damaged'));

  select count(distinct shop) into v_shops from _cap;

  with one as (
    select distinct on (car, shop, obs, tag) *
      from _cap order by car, shop, obs, tag, price
  ), up as (
    insert into public.market_observations
      (car_number, kind, source_key, source_type, source_url, currency, price, observed_on, note, title, listing_tag, variant)
    select c.car, 'retail', c.shop, 'shop', c.url, 'GBP', c.price, c.obs,
           case when c.orig is not null
                then 'Converted to GBP from ' || c.orig || ' ' || coalesce(c.cur, '?')
                     || ' at ' || coalesce(c.rate, '?') || ' per GBP (' || coalesce(c.rate_source, 'ECB reference rate')
                     || ', rate date ' || coalesce(c.rate_date, '?') || ')'
           end,
           case when c.title is not null then c.title || coalesce(' | SKU ' || c.sku, '') end,
           c.tag, c.variant
      from one c
      join public.catalogue_releases r on r.car_number = c.car
     where c.price > 0 and c.price < 5000
    on conflict (car_number, source_key, observed_on, kind, listing_tag) where kind = 'retail'
    do update set price = excluded.price, source_url = excluded.source_url, note = excluded.note,
                  title = coalesce(excluded.title, public.market_observations.title),
                  variant = excluded.variant
      where (public.market_observations.price, public.market_observations.source_url, public.market_observations.note, public.market_observations.title, public.market_observations.variant)
            is distinct from (excluded.price, excluded.source_url, excluded.note, coalesce(excluded.title, public.market_observations.title), excluded.variant)
    returning (xmax = 0) as inserted
  )
  select count(*) filter (where inserted), count(*) filter (where not inserted) into v_ins, v_upd from up;

  -- LD-117 (15 Dec 2026): record a successful capture for each shop that got rows in this run.
  update public.market_sources ms
     set last_success = now(), last_error = null
   where ms.name in (
     select distinct c.shop from _cap c
       join public.catalogue_releases r on r.car_number = c.car
      where c.price > 0 and c.price < 5000);

  v_edn := private.apply_edition_exclusions();

  return jsonb_build_object('shops', v_shops, 'inserted', v_ins, 'updated', v_upd, 'edition', v_edn);
end;
$function$
;

DROP FUNCTION IF EXISTS public.apply_edition_exclusions();

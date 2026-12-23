-- If this fix went wrong, a member could see shop prices stuck on an earlier day, or special-edition listings mixed into ordinary values.
-- PREPARED ONLY. Do not run this file unless Rodrigo asks. Nothing in this pull request applies it.
-- Price capture stage 2, 23 December 2026.
-- Use this only if a real run after stage 1 still takes more than 60 seconds.
-- Apply stage 1 first: handover/migrations/price_capture_stage1_20261223_migration.sql
--
-- Stage 2 adds optional payload.skip_edition on public.capture_shop_prices and a
-- service-role-only public.apply_edition_exclusions wrapper. The current edge function
-- stays compatible: a single call without skip_edition still runs edition exclusions
-- at the end. Batching needs the proposed edge function redeployed after this SQL.
-- Proposed source: handover/migrations/price_capture_stage2_20261223_edge_function.ts
-- The proposed function sends smaller groups of shops with skip_edition true, then
-- calls public.apply_edition_exclusions once.
--
-- The edge function must be redeployed for batching.
-- Rollback: handover/migrations/price_capture_stage2_20261223_rollback.sql
-- Previous edge function source: handover/migrations/price_capture_stage2_20261223_edge_function_before.ts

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

  -- Optional skip_edition: the batched edge function asks each shop group to skip this,
  -- then calls public.apply_edition_exclusions once after the last group.
  if coalesce((payload->>'skip_edition')::boolean, false) then
    v_edn := null;
  else
    v_edn := private.apply_edition_exclusions();
  end if;

  return jsonb_build_object('shops', v_shops, 'inserted', v_ins, 'updated', v_upd, 'edition', v_edn);
end;
$function$
;

-- Service-role-only wrapper so the edge function can run edition exclusions once per capture.
CREATE OR REPLACE FUNCTION public.apply_edition_exclusions()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
 SET statement_timeout TO '120s'
AS $function$
begin
  if coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb->>'role' is distinct from 'service_role' then
    raise exception 'not allowed';
  end if;
  return private.apply_edition_exclusions();
end;
$function$;

REVOKE ALL ON FUNCTION public.apply_edition_exclusions() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.apply_edition_exclusions() FROM anon, authenticated;
GRANT EXECUTE ON FUNCTION public.apply_edition_exclusions() TO service_role;

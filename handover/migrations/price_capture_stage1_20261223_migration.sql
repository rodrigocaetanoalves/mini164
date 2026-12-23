-- If this fix went wrong, a member could see shop prices stuck on an earlier day, or special-edition listings mixed into ordinary values.
-- PREPARED ONLY. Do not run this file unless Rodrigo asks. Nothing in this pull request applies it.
-- Price capture stage 1, 23 December 2026. SQL only. The current edge function stays as it is.
--
-- Cause: private.run_price_capture calls the price-capture edge function through pg_net with
-- timeout_milliseconds 120000. The edge function sends every shop in one call to
-- public.capture_shop_prices. That function took 112 to 117 seconds on the last three runs
-- (115.8 s, 117.0 s and 112.0 s). private.edition_targets alone took 41.2 seconds in a
-- read-only EXPLAIN ANALYZE on 23 December 2026. private.apply_edition_exclusions calls
-- private.edition_targets twice, and public.capture_shop_prices calls
-- private.apply_edition_exclusions at the end.
--
-- Edition lookup timings:
-- Before: private.edition_targets() 41.2 seconds (read-only EXPLAIN ANALYZE, 23 December 2026).
-- After: this rewritten lookup 1.4 seconds.
-- Full capture_shop_prices calls: 115.8 s, 117.0 s and 112.0 s.
-- The lookup drops from about 82 seconds (41 twice) to about 1.4 once, so a full capture
-- should finish in roughly 35 seconds, well under the 120 second wait.
--
-- The rewrite prefilters source_url with strpos for chase, event, limited and ltd, and uses
-- translate(lower(coalesce(source_url,'')), '-_', '  ') instead of regexp_replace.
-- The + in the patterns allows a run of separators, which is what the original regexp_replace
-- did. No recent retail URL has two literal spaces in a row. The rewritten lookup classified
-- the same reasons as the current function on all 147,598 recent retail rows.
--
-- Only the edition lookup has been exercised read-only. private.apply_edition_exclusions
-- itself, the two updates using the temp table, has not been exercised, including inside a
-- rolled-back transaction.
--
-- This stage contains only the rewritten private.edition_targets and
-- private.apply_edition_exclusions. public.capture_shop_prices is unchanged.
-- Stage 2, the batched edge function and public wrapper, is only for use if a real run
-- after stage 1 still takes more than 60 seconds.
--
-- Rollback: handover/migrations/price_capture_stage1_20261223_rollback.sql

CREATE OR REPLACE FUNCTION private.edition_targets()
 RETURNS TABLE(id uuid, reason text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  with obs as materialized (
    select m.id, m.car_number, m.source_key, translate(lower(coalesce(m.source_url, '')), '-_', '  ') as n
      from public.market_observations m
     where m.kind = 'retail' and m.observed_on >= current_date - 90
       and (strpos(lower(coalesce(m.source_url,'')), 'chase') > 0
         or strpos(lower(coalesce(m.source_url,'')), 'event') > 0
         or strpos(lower(coalesce(m.source_url,'')), 'limited') > 0
         or strpos(lower(coalesce(m.source_url,'')), 'ltd') > 0)
  ), tagged as materialized (
    select o.id, o.car_number, o.source_key,
           case
             when o.n ~ '\mchase\M' and o.car_number !~* '(#|-)ch(ase)?$' then 'chase'
             when o.n ~ '\mevent +ver(sion)?\M' then 'event version'
             when o.n ~ '\mlimited +edition\M' then 'limited edition'
             when o.n ~ '\mltd +edn\M' then 'ltd edn'
             when o.n ~ '\mltd +edition\M' then 'ltd edition'
           end as reason
      from obs o
  ), cons as materialized (
    select car_number, reason, count(distinct source_key) as shops
      from tagged where reason is not null group by car_number, reason
  ), clean as materialized (
    select distinct m.car_number, m.source_key
      from public.market_observations m
     where m.kind = 'retail' and m.observed_on >= current_date - 90
       and m.car_number in (select car_number from cons where reason = 'limited edition' and shops < 2)
       and not (translate(lower(coalesce(m.source_url, '')), '-_', '  ') ~ '\mchase\M' and m.car_number !~* '(#|-)ch(ase)?$')
       and translate(lower(coalesce(m.source_url, '')), '-_', '  ') !~ '\mevent +ver(sion)?\M'
       and translate(lower(coalesce(m.source_url, '')), '-_', '  ') !~ '\mlimited +edition\M'
       and translate(lower(coalesce(m.source_url, '')), '-_', '  ') !~ '\mltd +edn\M'
       and translate(lower(coalesce(m.source_url, '')), '-_', '  ') !~ '\mltd +edition\M'
  )
  select o.id, o.reason
    from tagged o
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
  drop table if exists pg_temp._edn;
  create temp table pg_temp._edn on commit drop as
    select t.id, t.reason from private.edition_targets() t;

  update public.market_observations m
     set excluded = true, exclude_why = 'special edition: ' || t.reason
    from pg_temp._edn t
   where m.id = t.id and (not m.excluded);
  get diagnostics v_ex = row_count;

  update public.market_observations m
     set excluded = false, exclude_why = null
   where m.kind = 'retail' and m.excluded and m.exclude_why like 'special edition:%'
     and not exists (select 1 from pg_temp._edn t where t.id = m.id);
  get diagnostics v_un = row_count;
  return jsonb_build_object('excluded', v_ex, 'restored', v_un);
end;
$function$
;

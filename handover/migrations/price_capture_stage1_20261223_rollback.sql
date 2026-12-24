-- Price capture stage 1 rollback, 23 December 2026.
-- PREPARED ONLY. Do not run this file unless Rodrigo asks.
-- Restores the previous private.edition_targets and private.apply_edition_exclusions
-- definitions. public.capture_shop_prices is not changed by stage 1.
-- If stage 2 has been applied, roll stage 2 back first.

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

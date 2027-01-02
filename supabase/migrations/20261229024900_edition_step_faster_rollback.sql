-- Rollback of 20261229024900_edition_step_faster.sql. Puts back the two functions of 28 Dec 2026 and removes the three indexes. No price changes.
begin;
set local lock_timeout = '5s';
do $check$
begin
  if (select md5(prosrc) from pg_proc where oid = 'private.edition_targets()'::regprocedure) <> '3ce72c5e3b2996c79c84f5731dc26183'
     or (select md5(prosrc) from pg_proc where oid = 'private.apply_edition_exclusions()'::regprocedure) <> 'dce271291e0eac1edb7b5f1ac34fdcf7' then
    raise exception '16 rollback: the live functions are not the ones file 16 wrote';
  end if;
end
$check$;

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
$function$;

drop index public.mo_edition_words;
drop index public.mo_edition_long;
drop index public.mo_edition_marked;
commit;

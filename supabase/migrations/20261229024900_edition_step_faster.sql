-- Applied to the live database on 29 Dec 2026, about 02:49 UTC, with Rodrigo's yes. This file is the record of it.
-- It was run directly, so it is not in supabase_migrations.schema_migrations.
-- The "special edition" step of the price capture read every price of 90 days, link by link. Three small indexes and the
-- same rule written better: same answer (checked in the same transaction), 0.3 seconds instead of 5.5 to 8.7.
-- Rollback: 20261229024900_edition_step_faster_rollback.sql
begin;
set local lock_timeout = '5s';
set local statement_timeout = '120s';
do $check$
begin
  if (select md5(prosrc) from pg_proc where oid = 'private.edition_targets()'::regprocedure) <> '7072de964cd593f45e30b4164261b727'
     or (select md5(prosrc) from pg_proc where oid = 'private.apply_edition_exclusions()'::regprocedure) <> '870d95fa1c7684e91b8306cc73860e92' then
    raise exception '16: the live functions have changed since this was written';
  end if;
end
$check$;

create index mo_edition_words on public.market_observations (observed_on) include (id, car_number, source_key, source_url)
  where kind = 'retail' and octet_length(source_url) <= 2000 and lower(source_url) ~ 'chase|event|limited|ltd';
create index mo_edition_long on public.market_observations (observed_on)
  where kind = 'retail' and octet_length(source_url) > 2000;
create index mo_edition_marked on public.market_observations (id)
  where kind = 'retail' and excluded and exclude_why like 'special edition:%';

create temp table _before on commit drop as select * from private.edition_targets();

CREATE OR REPLACE FUNCTION private.edition_targets()
 RETURNS TABLE(id uuid, reason text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  -- Same answer as before, found through the small indexes mo_edition_words, mo_edition_long and the car index.
  with obs as materialized (
    select m.id, m.car_number, m.source_key, translate(lower(m.source_url), '-_', '  ') as n
      from public.market_observations m
     where m.kind = 'retail' and m.observed_on >= current_date - 90
       and octet_length(m.source_url) <= 2000 and lower(m.source_url) ~ 'chase|event|limited|ltd'
    union all
    select m.id, m.car_number, m.source_key, translate(lower(m.source_url), '-_', '  ')
      from public.market_observations m
     where m.kind = 'retail' and m.observed_on >= current_date - 90
       and octet_length(m.source_url) > 2000 and lower(m.source_url) ~ 'chase|event|limited|ltd'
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
  ), one_shop as materialized (      -- words only one shop uses for that car
    select car_number, reason, min(source_key) as shop
      from tagged where reason is not null
     group by car_number, reason having min(source_key) = max(source_key)
  ), keep as materialized (          -- 'limited edition' also needs another shop selling the car without such words
    select o.car_number, o.reason
      from one_shop o
     where o.reason <> 'limited edition'
        or exists (select 1 from public.market_observations m
            where m.car_number = o.car_number and m.source_key < o.shop
              and m.kind = 'retail' and m.observed_on >= current_date - 90
              and translate(lower(coalesce(m.source_url, '')), '-_', '  ') !~ '\m(event +ver(sion)?|limited +edition|ltd +edn|ltd +edition)\M'
              and not (translate(lower(coalesce(m.source_url, '')), '-_', '  ') ~ '\mchase\M' and m.car_number !~* '(#|-)ch(ase)?$'))
        or exists (select 1 from public.market_observations m
            where m.car_number = o.car_number and m.source_key > o.shop
              and m.kind = 'retail' and m.observed_on >= current_date - 90
              and translate(lower(coalesce(m.source_url, '')), '-_', '  ') !~ '\m(event +ver(sion)?|limited +edition|ltd +edn|ltd +edition)\M'
              and not (translate(lower(coalesce(m.source_url, '')), '-_', '  ') ~ '\mchase\M' and m.car_number !~* '(#|-)ch(ase)?$'))
  )
  select t.id, t.reason from tagged t join keep k on k.car_number = t.car_number and k.reason = t.reason;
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
  analyze pg_temp._edn;

  update public.market_observations m
     set excluded = true, exclude_why = 'special edition: ' || t.reason
    from (select e.id, e.reason from pg_temp._edn e
           where not exists (select 1 from public.market_observations x      -- marked already: nothing to do
                              where x.id = e.id and x.kind = 'retail' and x.excluded and x.exclude_why like 'special edition:%')) t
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

do $check$
begin
  if exists (select * from private.edition_targets() except all select * from pg_temp._before)
     or exists (select * from pg_temp._before except all select * from private.edition_targets()) then
    raise exception '16: the new step does not give the same answer';
  end if;
end
$check$;
commit;

-- Applied to the live database on 28 Dec 2026, about 20:44 UTC, with Rodrigo's yes. This file is the record of it.
-- It was run directly, so it is not in supabase_migrations.schema_migrations.
-- 1. The nightly freshness job timed out every night from 25 Dec: "not in" on a long list. Same rules, written so it can
--    finish. First real run: 29 Dec, 03:45 UTC.
-- 2. The daily metrics job is paused: it timed out twice a day and nothing reads its table. The rows are kept.
-- Rollback: 20261228204400_freshness_and_daily_metrics_jobs_rollback.sql
begin;
set local lock_timeout = '5s';

do $$
begin
  if md5(pg_get_functiondef('private.enforce_market_freshness(boolean)'::regprocedure))
     <> '1ce77584ce55025affcfca318f86da1f' then
    raise exception 'enforce_market_freshness is not the version this file was written against; read it again before replacing it';
  end if;
end $$;

CREATE OR REPLACE FUNCTION private.enforce_market_freshness(p_dry_run boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_mark int := 0; v_unmark int := 0; v_del int := 0; v_would_del int := 0;
begin
  drop table if exists pg_temp._stale;
  -- stale = shop/listing observation older than its source's max_age_hours (null = never stale)
  create temp table _stale on commit drop as
    select o.id, s.delete_on_end
      from public.market_observations o
      join public.market_sources s on s.id = o.source_id
     where o.kind in ('retail','listing')
       and s.max_age_hours is not null
       and ((o.observed_on + 1)::timestamptz) <= now() - make_interval(hours => s.max_age_hours);
  analyze pg_temp._stale;

  select count(*) into v_would_del from _stale where delete_on_end;
  select count(*) into v_mark from public.market_observations o
   where not o.excluded
     and exists (select 1 from _stale st where st.id = o.id and not st.delete_on_end);
  select count(*) into v_unmark from public.market_observations o
   where o.excluded and o.exclude_why = 'stale'
     and not exists (select 1 from _stale st where st.id = o.id);

  if p_dry_run then
    return jsonb_build_object('dry_run', true, 'would_mark_stale', v_mark, 'would_unmark', v_unmark, 'would_delete', v_would_del, 'marked_stale', 0, 'deleted', 0);
  end if;

  delete from public.market_observations o
   where exists (select 1 from _stale st where st.id = o.id and st.delete_on_end);
  get diagnostics v_del = row_count;

  update public.market_observations o set excluded = true, exclude_why = 'stale'
   where not o.excluded
     and exists (select 1 from _stale st where st.id = o.id and not st.delete_on_end);
  get diagnostics v_mark = row_count;

  update public.market_observations o set excluded = false, exclude_why = null
   where o.excluded and o.exclude_why = 'stale'
     and not exists (select 1 from _stale st where st.id = o.id);
  get diagnostics v_unmark = row_count;

  return jsonb_build_object('dry_run', false, 'marked_stale', v_mark, 'unmarked', v_unmark, 'deleted', v_del, 'rows', v_mark + v_del);
end $function$;

commit;

select cron.alter_job((select jobid from cron.job where jobname = 'mymini164-daily-metrics'), active := false);

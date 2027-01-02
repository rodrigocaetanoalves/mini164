-- Rollback of 20261228204400_freshness_and_daily_metrics_jobs.sql. Prices already marked stale stay marked: that is right under both versions.
begin;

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

  select count(*) into v_would_del from _stale where delete_on_end;
  select count(*) into v_mark from public.market_observations o
   where o.id in (select id from _stale where not delete_on_end) and not o.excluded;
  select count(*) into v_unmark from public.market_observations o
   where o.excluded and o.exclude_why = 'stale' and o.id not in (select id from _stale);

  if p_dry_run then
    return jsonb_build_object('dry_run', true, 'would_mark_stale', v_mark, 'would_unmark', v_unmark, 'would_delete', v_would_del, 'marked_stale', 0, 'deleted', 0);
  end if;

  delete from public.market_observations o where o.id in (select id from _stale where delete_on_end);
  get diagnostics v_del = row_count;

  update public.market_observations o set excluded = true, exclude_why = 'stale'
   where o.id in (select id from _stale where not delete_on_end) and not o.excluded;
  get diagnostics v_mark = row_count;

  update public.market_observations o set excluded = false, exclude_why = null
   where o.excluded and o.exclude_why = 'stale' and o.id not in (select id from _stale);
  get diagnostics v_unmark = row_count;

  return jsonb_build_object('dry_run', false, 'marked_stale', v_mark, 'unmarked', v_unmark, 'deleted', v_del, 'rows', v_mark + v_del);
end $function$;

commit;

select cron.alter_job((select jobid from cron.job where jobname = 'mymini164-daily-metrics'), active := true);

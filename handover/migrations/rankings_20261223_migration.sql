-- If this fix went wrong, a member could see ranking tables that are empty or stuck on old figures.
-- PREPARED ONLY. Do not run this file unless Rodrigo asks. Nothing in this pull request applies it.
-- Rankings, 23 December 2026.
--
-- Bare DELETE statements fail where a WHERE clause is required
-- ("21000 DELETE requires a WHERE clause"). This file changes those deletes to
-- DELETE ... WHERE true, and clears last_error and resets failures to 0 after a good refresh.
--
-- Functions changed:
-- private.rank_denoms: delete from public.brand_catalogue_size;
-- private.rank_brands: delete from public.ranking_brand_aggregates;
-- private.rank_people: delete from public.ranking_aggregates;
-- public.refresh_scarcity: delete from public.release_ownership; and delete from public.brand_collectors;
-- private.rankings_live_refresh and private.rankings_retry_dirty: clear last_error and set failures to 0
-- after a good refresh. private.rankings_retry_dirty also clears last_error and sets failures to 0
-- when dirty is false and last_error is not null, because it otherwise returns at once and the
-- saved error would stay. A one-off UPDATE in this file does the same clear.
--
-- Rollback: handover/migrations/rankings_20261223_rollback.sql
-- Rollback restores the previous retry function. It does not restore the old error text.

CREATE OR REPLACE FUNCTION private.rank_denoms()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  delete from public.brand_catalogue_size where true;
  insert into public.brand_catalogue_size (brand, releases)
  select b, count(*) from public.catalogue_releases cr
    cross join lateral unnest(cr.brands) b
   where not cr.is_set and not cr.cancelled and not cr.held_back group by b;
end $function$
;

CREATE OR REPLACE FUNCTION private.rank_brands()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
begin
  delete from public.ranking_brand_aggregates where true;
  -- catalogue_size is PER PERSON: the brand's non-cancelled releases (brand_catalogue_size)
  -- plus the cancelled releases of that brand this person owns. A cancelled car nobody owns
  -- never raises anybody's denominator, and an owned one can never push completion over 100%.
  insert into public.ranking_brand_aggregates
    (user_id, brand, unique_releases, physical_pieces, catalogue_size, completion, rarity_avg, rarity_sample)
  select o.user_id, b, count(*), sum(o.copies),
         coalesce(bs.releases, 0) + (count(*) filter (where o.cancelled))::integer,
         case when coalesce(bs.releases,0) + count(*) filter (where o.cancelled) > 0
              then least(1, round(count(*)::numeric / (coalesce(bs.releases,0) + count(*) filter (where o.cancelled)), 4))
              else null end,
         round(avg(o.rarity_score) filter (where o.rarity_score is not null and o.rarity_conf >= 1)::numeric, 2),
         count(*) filter (where o.rarity_score is not null and o.rarity_conf >= 1)
  from _owned o cross join lateral unnest(o.brands) b
  left join public.brand_catalogue_size bs on bs.brand = b
  where o.user_id in (select user_id from public.ranking_population()) and not o.held_back
  group by o.user_id, b, bs.releases;
end $function$
;

CREATE OR REPLACE FUNCTION private.rank_people()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
begin
  delete from public.ranking_aggregates where true;
  insert into public.ranking_aggregates (
    user_id, unique_releases, physical_pieces, on_the_way,
    brands_collected, marques_collected, scales_collected, ranges_collected,
    badges, rarity_avg, rarity_sample, value_total, valued_releases, value_coverage, algorithm)
  select u.user_id,
    (select count(*) from _owned o where o.user_id = u.user_id),
    (select coalesce(sum(o.copies),0) from _owned o where o.user_id = u.user_id),
    (select count(*) from public.user_cars uc
       join public.catalogue_releases cr on cr.car_number = uc.car_number
      where uc.user_id = u.user_id and uc.status = 2 and not cr.is_set and not cr.cancelled),
    (select count(distinct b) from _owned o cross join lateral unnest(o.brands) b where o.user_id = u.user_id),
    (select count(distinct o.marque) from _owned o where o.user_id = u.user_id and o.marque is not null and o.marque <> 'Other'),
    (select count(distinct o.scale) from _owned o where o.user_id = u.user_id and o.scale is not null),
    (select count(distinct o.brand) from _owned o where o.user_id = u.user_id and o.brand is not null),
    (select count(*) from public.user_badges ub where ub.user_id = u.user_id),
    (select round(avg(o.rarity_score)::numeric, 2) from _owned o where o.user_id = u.user_id and o.rarity_score is not null and o.rarity_conf >= 1),
    (select count(*) from _owned o where o.user_id = u.user_id and o.rarity_score is not null and o.rarity_conf >= 1),
    (select round(sum(o.market_value * o.copies)::numeric, 2) from _owned o where o.user_id = u.user_id and o.market_value is not null),
    (select count(*) from _owned o where o.user_id = u.user_id and o.market_value is not null),
    (select case when count(*) = 0 then 0 else round(count(*) filter (where o.market_value is not null)::numeric / count(*), 4) end from _owned o where o.user_id = u.user_id),
    'collector-v1'
  from public.ranking_population() u;
end $function$
;

CREATE OR REPLACE FUNCTION public.refresh_scarcity(mapping jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_releases integer;
  v_brands integer;
  v_cfg public.scarcity_config%rowtype;
begin
  if not private.is_publisher() then
    raise exception 'refresh_scarcity is an administrative operation';
  end if;
  select * into v_cfg from public.scarcity_config where id = 1;

  delete from public.release_ownership where true;
  insert into public.release_ownership (car_number, unique_owners, onway_owners, wishlist_count, computed_at)
  select car_number,
         count(distinct user_id) filter (where status = 1),
         count(distinct user_id) filter (where status = 2),
         count(distinct user_id) filter (where want > 0),
         now()
  from public.user_cars
  where not coalesce(is_custom, false)
  group by car_number
  having count(distinct user_id) filter (where status = 1) > 0
      or count(distinct user_id) filter (where want > 0) > 0;
  get diagnostics v_releases = row_count;

  delete from public.brand_collectors where true;
  insert into public.brand_collectors (brand, relevant_collectors, releases_owned, computed_at)
  select b.brand, count(distinct uc.user_id), count(distinct uc.car_number), now()
  from public.user_cars uc
  join lateral (
    select jsonb_array_elements_text(coalesce(mapping -> uc.car_number, '[]'::jsonb)) as brand
  ) b on true
  where uc.status = 1 and not coalesce(uc.is_custom, false)
  group by b.brand;
  get diagnostics v_brands = row_count;

  -- One honest point on the line, once a day at most. Nothing is backfilled.
  -- relevant_collectors is the denominator: the largest brand_collectors count among the
  -- makers this release is filed under in the mapping (as first written on 26 September
  -- 2026, before migration admin_guards_refuse_by_default dropped these two columns).
  insert into public.release_ownership_history (car_number, snapshot_on, unique_owners, relevant_collectors, ownership_pct)
  select ro.car_number, current_date, ro.unique_owners,
         coalesce(max(bc.relevant_collectors), 0),
         case when coalesce(max(bc.relevant_collectors), 0) > 0
              then round(100.0 * ro.unique_owners / max(bc.relevant_collectors), 4) end
  from public.release_ownership ro
  left join lateral (
    select jsonb_array_elements_text(coalesce(mapping -> ro.car_number, '[]'::jsonb)) as brand
  ) b on true
  left join public.brand_collectors bc on bc.brand = b.brand
  where ro.unique_owners > 0
  group by ro.car_number, ro.unique_owners
  on conflict (car_number, snapshot_on) do update
    set unique_owners = excluded.unique_owners,
        relevant_collectors = excluded.relevant_collectors,
        ownership_pct = excluded.ownership_pct;

  update public.scarcity_config set computed_at = now() where id = 1;

  return jsonb_build_object('releases', v_releases, 'brands', v_brands,
                            'computed_at', now());
end $function$
;

CREATE OR REPLACE FUNCTION private.rankings_live_refresh()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_prev_lock text := current_setting('lock_timeout');
  v_prev_stmt text := current_setting('statement_timeout');
  v_got boolean;
begin
  -- Statement-level, so a bulk import recomputes once per statement, not once per row.
  -- Never let the refresh fail or stall the collector's own write.
  begin
    perform set_config('lock_timeout', '3s', true);
    perform set_config('statement_timeout', '10s', true);
    v_got := pg_try_advisory_xact_lock(hashtext('mymini164_rankings_recompute'));
    if not v_got then
      -- Another recompute is running and may have read the tables before this change.
      -- Leave it to the retry job rather than wait behind it.
      update private.rankings_dirty set dirty = true, dirty_at = clock_timestamp() where id;
    else
      perform private.recompute_rankings_internal(false);
      update public.ranking_runs set note = note || ' (live)'
       where id = (select max(id) from public.ranking_runs);
      update private.rankings_dirty
         set dirty = false, last_live_at = clock_timestamp(),
             last_error = null, failures = 0
       where id and dirty;
      update private.rankings_dirty
         set last_live_at = clock_timestamp(),
             last_error = null, failures = 0
       where id and not dirty;
    end if;
    perform set_config('lock_timeout', v_prev_lock, true);
    perform set_config('statement_timeout', v_prev_stmt, true);
  exception when others then
    begin
      update private.rankings_dirty
         set dirty = true, dirty_at = clock_timestamp(),
             last_error = left(sqlstate || ' ' || sqlerrm, 300),
             failures = failures + 1
       where id;
    exception when others then
      null;
    end;
  end;
  return null;
end
$function$
;

CREATE OR REPLACE FUNCTION private.rankings_retry_dirty()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if not exists (select 1 from private.rankings_dirty where id and dirty) then
    update private.rankings_dirty
       set last_error = null, failures = 0
     where id and not dirty and last_error is not null;
    return;
  end if;
  if not pg_try_advisory_xact_lock(hashtext('mymini164_rankings_recompute')) then
    return;
  end if;
  -- Mark clean before recomputing, so a change that fails meanwhile sets it dirty again.
  update private.rankings_dirty set dirty = false where id;
  perform private.recompute_rankings_internal(false);
  update public.ranking_runs set note = note || ' (retry)'
   where id = (select max(id) from public.ranking_runs);
  update private.rankings_dirty
     set last_error = null, failures = 0
   where id;
end
$function$
;

-- Clear a saved error that is still present while rankings are already clean.
update private.rankings_dirty
   set last_error = null, failures = 0
 where dirty is false
   and last_error is not null;

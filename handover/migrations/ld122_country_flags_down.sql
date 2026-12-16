-- LD-122 rollback: removes country flags and per-country rankings and restores the
-- original leaderboard(text, text, integer, integer) and my_rank(text, text) exactly as they were.
-- Members' show_flag choices are dropped with the column.

drop function if exists public.ranking_countries();
drop function if exists public.collector_countries(uuid[]);
drop function if exists public.my_show_flag();
drop function if exists public.set_show_flag(boolean);
drop function if exists public.leaderboard(text, text, integer, integer, text);
drop function if exists public.my_rank(text, text, text);

CREATE OR REPLACE FUNCTION public.leaderboard(metric text DEFAULT 'score'::text, brand_filter text DEFAULT NULL::text, limit_n integer DEFAULT 50, offset_n integer DEFAULT 0)
 RETURNS TABLE(rank integer, user_id uuid, username text, display_name text, avatar_url text, value numeric, extra text, friend_state text, is_me boolean)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me uuid := auth.uid(); lim integer := greatest(1, least(100, coalesce(limit_n, 50)));
begin
  if me is null then return; end if;

  -- EVERY BOARD THIS SYSTEM HAS, AND NO OTHERS. A name that is not here is not a board,
  -- and the answer to a board that does not exist is no rows, never a different board.
  if brand_filter is not null then
    if coalesce(metric, 'unique') not in ('unique', 'completion', 'pieces', 'rarity') then
      return;
    end if;
  elsif coalesce(metric, 'score') not in
        ('score', 'unique', 'pieces', 'brands', 'marques', 'diversity',
         'ranges', 'badges', 'rarity', 'value') then
    return;
  end if;

  if brand_filter is not null then
    -- BRAND BOARDS ONLY WHERE THE CATALOGUE CAN CARRY ONE. A completion figure
    -- against a list of nine releases says more about the list than the
    -- collector, so a brand with fewer than twenty-five releases on file gets
    -- no leaderboard rather than a misleading one.
    if coalesce((select releases from public.brand_catalogue_size where brand = brand_filter), 0) < 25 then
      return;
    end if;
    return query
    with board as (
      select ba.user_id,
             case metric when 'completion' then ba.completion * 100
                         when 'pieces'     then ba.physical_pieces::numeric
                         when 'rarity'     then ba.rarity_avg
                         else ba.unique_releases::numeric end as v,
             ba.unique_releases, ba.catalogue_size, ba.completion
        from public.ranking_brand_aggregates ba
        join public.user_privacy pv on pv.user_id = ba.user_id
       where ba.brand = brand_filter
         and pv.rankings_opt_in and not pv.excluded_from_rankings
         and ba.unique_releases > 0
         -- A rarity board needs a sample; a completion board needs the brand's
         -- own denominator to exist.
         and (metric <> 'rarity'     or (ba.rarity_avg is not null and ba.rarity_sample >= 5))
         and (metric <> 'completion' or ba.completion is not null)
    ), ranked as (
      select b.*, row_number() over (order by b.v desc nulls last, b.user_id) as rn from board b
    )
    select r.rn::integer, r.user_id, pr.username, pr.display_name, pr.avatar_url,
           round(r.v, 2),
           r.unique_releases || ' of ' || r.catalogue_size,
           case when r.user_id = me then 'self'
                when public.are_friends(me, r.user_id) then 'friends' else 'none' end,
           (r.user_id = me)
      from ranked r join public.profiles pr on pr.id = r.user_id
     where not public.blocked_between(me, r.user_id)
     order by r.rn limit lim offset greatest(0, coalesce(offset_n, 0));
    return;
  end if;

  -- THE VALUE BOARD, WHICH IS NOT LIKE THE OTHERS.
  if metric = 'value' then
    return query
    with board as (
      select ra.user_id, ra.value_total as v, ra.value_coverage, ra.unique_releases
        from public.ranking_aggregates ra
        join public.user_privacy pv on pv.user_id = ra.user_id
       -- BOTH FLAGS. Being in the rankings is not consent to this one.
       where pv.rankings_opt_in and pv.value_ranking_opt_in and not pv.excluded_from_rankings
         and ra.value_total is not null
         -- A MINIMUM COVERAGE, so that a collector with a tenth of their
         -- collection valued is not put beside one with nearly all of it as
         -- though the two figures meant the same thing. Sixty per cent, and at
         -- least ten releases with a value behind them.
         and ra.value_coverage >= 0.60
         and ra.valued_releases >= 10
    ), ranked as (
      select b.*, row_number() over (order by b.v desc, b.user_id) as rn from board b
    )
    select r.rn::integer, r.user_id, pr.username, pr.display_name, pr.avatar_url,
           r.v,
           round(r.value_coverage * 100)::text || '% of the collection valued',
           case when r.user_id = me then 'self'
                when public.are_friends(me, r.user_id) then 'friends' else 'none' end,
           (r.user_id = me)
      from ranked r join public.profiles pr on pr.id = r.user_id
     where not public.blocked_between(me, r.user_id)
     order by r.rn limit lim offset greatest(0, coalesce(offset_n, 0));
    return;
  end if;

  -- EVERY OTHER BOARD. One consent flag, and nothing financial in any of them.
  return query
  with board as (
    select ra.user_id,
           case metric
             when 'unique'    then ra.unique_releases::numeric
             when 'pieces'    then ra.physical_pieces::numeric
             when 'brands'    then ra.brands_collected::numeric
             when 'marques'   then ra.marques_collected::numeric
             when 'diversity' then (ra.brands_collected + ra.marques_collected
                                    + ra.scales_collected + ra.ranges_collected)::numeric
             when 'ranges'    then ra.ranges_completed::numeric
             when 'badges'    then ra.badges::numeric
             when 'rarity'    then ra.rarity_avg
             else ra.collector_score::numeric
           end as v,
           ra.unique_releases, ra.brands_collected, ra.rarity_sample
      from public.ranking_aggregates ra
      join public.user_privacy pv on pv.user_id = ra.user_id
     where pv.rankings_opt_in and not pv.excluded_from_rankings
       and ra.unique_releases > 0
       -- An average rarity over three releases is not a fact about a
       -- collection. Ten is the floor, and below it the collector simply is
       -- not in this particular board.
       and (metric <> 'rarity' or (ra.rarity_avg is not null and ra.rarity_sample >= 10))
  ), ranked as (
    select b.*, row_number() over (order by b.v desc nulls last, b.user_id) as rn from board b
  )
  select r.rn::integer, r.user_id, pr.username, pr.display_name, pr.avatar_url,
         round(r.v, 2),
         r.unique_releases || ' releases · ' || r.brands_collected || ' catalogues',
         case when r.user_id = me then 'self'
              when public.are_friends(me, r.user_id) then 'friends' else 'none' end,
         (r.user_id = me)
    from ranked r join public.profiles pr on pr.id = r.user_id
   where not public.blocked_between(me, r.user_id)
   order by r.rn limit lim offset greatest(0, coalesce(offset_n, 0));
end $function$;
revoke all on function public.leaderboard(text, text, integer, integer) from public, anon;
grant execute on function public.leaderboard(text, text, integer, integer) to authenticated, service_role;

CREATE OR REPLACE FUNCTION public.my_rank(metric text DEFAULT 'score'::text, brand_filter text DEFAULT NULL::text)
 RETURNS TABLE(rank integer, eligible integer, value numeric, participating boolean)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me uuid := auth.uid(); opted boolean; val_opted boolean;
begin
  if me is null then return; end if;
  select rankings_opt_in, value_ranking_opt_in into opted, val_opted
    from public.user_privacy where user_id = me;
  opted := coalesce(opted, false); val_opted := coalesce(val_opted, false);

  -- NOT IN THE RANKINGS AT ALL, or in them but not in the value one. This is the only
  -- case that answers with a row, because "you are not taking part" is a different
  -- statement from "this board does not exist" and the interface says different things.
  if not opted or (metric = 'value' and not val_opted) then
    return query select null::integer, null::integer, null::numeric, false;
    return;
  end if;

  if brand_filter is not null then
    -- THE SAME FLOOR THE BOARD ITSELF APPLIES. A rank on a board that is not shown is
    -- a figure about nothing.
    if coalesce(metric, 'unique') not in ('unique', 'completion', 'pieces', 'rarity') then
      return;
    end if;
    if coalesce((select releases from public.brand_catalogue_size where brand = brand_filter), 0) < 25 then
      return;
    end if;
    return query
    with board as (
      select ba.user_id,
             case metric when 'completion' then ba.completion * 100
                         when 'pieces'     then ba.physical_pieces::numeric
                         when 'rarity'     then ba.rarity_avg
                         else ba.unique_releases::numeric end as v
        from public.ranking_brand_aggregates ba
        join public.user_privacy pv on pv.user_id = ba.user_id
       where ba.brand = brand_filter and pv.rankings_opt_in
         and not pv.excluded_from_rankings and ba.unique_releases > 0
         and (metric <> 'rarity'     or (ba.rarity_avg is not null and ba.rarity_sample >= 5))
         and (metric <> 'completion' or ba.completion is not null)
    ), ranked as (select b.*, row_number() over (order by b.v desc nulls last, b.user_id) rn from board b)
    select r.rn::integer, (select count(*)::integer from board), round(r.v,2), true
      from ranked r where r.user_id = me;
    return;
  end if;

  if coalesce(metric, 'score') not in
     ('score', 'unique', 'pieces', 'brands', 'marques', 'diversity',
      'ranges', 'badges', 'rarity', 'value') then
    return;
  end if;

  return query
  with board as (
    select ra.user_id,
           case metric
             when 'unique'    then ra.unique_releases::numeric
             when 'pieces'    then ra.physical_pieces::numeric
             when 'brands'    then ra.brands_collected::numeric
             when 'marques'   then ra.marques_collected::numeric
             when 'diversity' then (ra.brands_collected + ra.marques_collected
                                    + ra.scales_collected + ra.ranges_collected)::numeric
             when 'ranges'    then ra.ranges_completed::numeric
             when 'badges'    then ra.badges::numeric
             when 'rarity'    then ra.rarity_avg
             when 'value'     then ra.value_total
             else ra.collector_score::numeric
           end as v
      from public.ranking_aggregates ra
      join public.user_privacy pv on pv.user_id = ra.user_id
     where pv.rankings_opt_in and not pv.excluded_from_rankings
       and ra.unique_releases > 0
       and (metric <> 'value' or (pv.value_ranking_opt_in and ra.value_total is not null
                                  and ra.value_coverage >= 0.60 and ra.valued_releases >= 10))
       and (metric <> 'rarity' or (ra.rarity_avg is not null and ra.rarity_sample >= 10))
  ), ranked as (select b.*, row_number() over (order by b.v desc nulls last, b.user_id) rn from board b)
  select r.rn::integer, (select count(*)::integer from board), round(r.v,2), true
    from ranked r where r.user_id = me;
end $function$;
revoke all on function public.my_rank(text, text) from public, anon;
grant execute on function public.my_rank(text, text) to authenticated, service_role;

alter table public.member_settings drop column if exists show_flag;

notify pgrst, 'reload schema';

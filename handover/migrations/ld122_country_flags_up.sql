-- LD-122 country flags and per-country rankings (16 Dec 2026). Approved by Rodrigo in chat at 20:19 UK.
-- Backups first: backup.member_settings_20261216_ld122, backup.objects_20261216_ld122.

-- 1. show_flag on member_settings (default true: flags shown unless the member hides them)
alter table public.member_settings add column if not exists show_flag boolean not null default true;

create or replace function public.my_show_flag()
 returns boolean
 language sql
 stable
 set search_path to ''
as $function$
  select case
    when (select auth.uid()) is null then null
    else coalesce((select s.show_flag from public.member_settings s where s.user_id = (select auth.uid())), true)
  end
$function$;
revoke all on function public.my_show_flag() from public, anon;
grant execute on function public.my_show_flag() to authenticated, service_role;

create or replace function public.set_show_flag(p_show boolean)
 returns boolean
 language plpgsql
 volatile
 set search_path to ''
as $function$
declare
  uid uuid := (select auth.uid());
begin
  if uid is null then
    raise exception 'sign in first' using errcode = '28000';
  end if;
  if p_show is null then
    raise exception 'show_flag must be true or false' using errcode = '22023';
  end if;
  insert into public.member_settings (user_id, show_flag, updated_at)
  values (uid, p_show, now())
  on conflict (user_id) do update set show_flag = excluded.show_flag, updated_at = now();
  return p_show;
end
$function$;
revoke all on function public.set_show_flag(boolean) from public, anon;
grant execute on function public.set_show_flag(boolean) to authenticated, service_role;

-- 2. Countries for a list of collectors (for the flag beside a name)
create or replace function public.collector_countries(p_ids uuid[])
 returns table(user_id uuid, country text)
 language plpgsql
 stable security definer
 set search_path to ''
as $function$
declare me uuid := (select auth.uid());
begin
  if me is null then return; end if;
  if p_ids is null or cardinality(p_ids) = 0 then return; end if;
  return query
  with ids as (
    select x.id, min(x.ord) as ord
      from unnest(p_ids) with ordinality as x(id, ord)
     where x.id is not null
     group by x.id
     order by min(x.ord)
     limit 200
  )
  select ms.user_id, ms.country
    from ids i
    join public.member_settings ms on ms.user_id = i.id
   where ms.show_flag
     and ms.country is not null
     and not public.blocked_between(me, ms.user_id)
   order by i.ord;
end
$function$;
revoke all on function public.collector_countries(uuid[]) from public, anon;
grant execute on function public.collector_countries(uuid[]) to authenticated, service_role;

-- 3. Rankings: optional p_country as the last argument. Old signatures dropped so there is one of each.
drop function if exists public.leaderboard(text, text, integer, integer);
drop function if exists public.my_rank(text, text);

create or replace function public.leaderboard(metric text DEFAULT 'score'::text, brand_filter text DEFAULT NULL::text, limit_n integer DEFAULT 50, offset_n integer DEFAULT 0, p_country text DEFAULT NULL::text)
 returns table(rank integer, user_id uuid, username text, display_name text, avatar_url text, value numeric, extra text, friend_state text, is_me boolean)
 language plpgsql
 stable security definer
 set search_path to ''
as $function$
declare me uuid := auth.uid(); lim integer := greatest(1, least(100, coalesce(limit_n, 50)));
  v_country text := nullif(upper(btrim(coalesce(p_country, ''))), '');
begin
  if me is null then return; end if;

  -- COUNTRY BOARDS. Blank means the global board, exactly as before. A country code that is
  -- not two letters, or a country with fewer than five ranked collectors who show their flag,
  -- gets no rows, so a lone collector cannot be singled out by passing p_country directly.
  if v_country is not null then
    if v_country !~ '^[A-Z]{2}$' then
      return;
    end if;
    if (select count(*)
          from public.ranking_aggregates ra
          join public.user_privacy pv on pv.user_id = ra.user_id
          join public.member_settings ms on ms.user_id = ra.user_id
         where pv.rankings_opt_in and not pv.excluded_from_rankings
           and ra.unique_releases > 0
           and ms.show_flag and ms.country = v_country) < 5 then
      return;
    end if;
  end if;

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
         and (v_country is null or exists (select 1 from public.member_settings ms
                                            where ms.user_id = ba.user_id
                                              and ms.show_flag and ms.country = v_country))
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
         and (v_country is null or exists (select 1 from public.member_settings ms
                                            where ms.user_id = ra.user_id
                                              and ms.show_flag and ms.country = v_country))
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
       and (v_country is null or exists (select 1 from public.member_settings ms
                                          where ms.user_id = ra.user_id
                                            and ms.show_flag and ms.country = v_country))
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
revoke all on function public.leaderboard(text, text, integer, integer, text) from public, anon;
grant execute on function public.leaderboard(text, text, integer, integer, text) to authenticated, service_role;

create or replace function public.my_rank(metric text DEFAULT 'score'::text, brand_filter text DEFAULT NULL::text, p_country text DEFAULT NULL::text)
 returns table(rank integer, eligible integer, value numeric, participating boolean)
 language plpgsql
 stable security definer
 set search_path to ''
as $function$
declare me uuid := auth.uid(); opted boolean; val_opted boolean;
  v_country text := nullif(upper(btrim(coalesce(p_country, ''))), '');
begin
  if me is null then return; end if;

  -- COUNTRY BOARDS: the same rule as leaderboard. Checked before anything else, so a
  -- country below the floor answers with no rows whatever the caller's own settings.
  if v_country is not null then
    if v_country !~ '^[A-Z]{2}$' then
      return;
    end if;
    if (select count(*)
          from public.ranking_aggregates ra
          join public.user_privacy pv on pv.user_id = ra.user_id
          join public.member_settings ms on ms.user_id = ra.user_id
         where pv.rankings_opt_in and not pv.excluded_from_rankings
           and ra.unique_releases > 0
           and ms.show_flag and ms.country = v_country) < 5 then
      return;
    end if;
  end if;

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
         and (v_country is null or exists (select 1 from public.member_settings ms
                                            where ms.user_id = ba.user_id
                                              and ms.show_flag and ms.country = v_country))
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
       and (v_country is null or exists (select 1 from public.member_settings ms
                                          where ms.user_id = ra.user_id
                                            and ms.show_flag and ms.country = v_country))
  ), ranked as (select b.*, row_number() over (order by b.v desc nulls last, b.user_id) rn from board b)
  select r.rn::integer, (select count(*)::integer from board), round(r.v,2), true
    from ranked r where r.user_id = me;
end $function$;
revoke all on function public.my_rank(text, text, text) from public, anon;
grant execute on function public.my_rank(text, text, text) to authenticated, service_role;

-- 4. Countries that have a country table (five or more ranked collectors showing their flag)
create or replace function public.ranking_countries()
 returns table(country text, ranked integer)
 language plpgsql
 stable security definer
 set search_path to ''
as $function$
begin
  if (select auth.uid()) is null then return; end if;
  return query
  select ms.country, count(*)::integer as ranked
    from public.ranking_aggregates ra
    join public.user_privacy pv on pv.user_id = ra.user_id
    join public.member_settings ms on ms.user_id = ra.user_id
   where pv.rankings_opt_in and not pv.excluded_from_rankings
     and ra.unique_releases > 0
     and ms.show_flag and ms.country is not null
   group by ms.country
  having count(*) >= 5
   order by count(*) desc, ms.country asc;
end
$function$;
revoke all on function public.ranking_countries() from public, anon;
grant execute on function public.ranking_countries() to authenticated, service_role;

notify pgrst, 'reload schema';

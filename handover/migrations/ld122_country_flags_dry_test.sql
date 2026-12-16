-- LD-122 test. Run as one call: begin; [migration up, dry run only]; <this script>; rollback;
-- The DO block ends with RAISE, so everything (migration in the dry run, fake users, rows) rolls back.
-- The snapshot of the global boards is taken before the migration in the dry run, and on the live
-- objects in the live retest (where global behaviour must still be the same as with p_country blank).
-- Synthetic data, all rolled back: FR 6 ranked showing flags (V plus fr1..fr5), FR 1 ranked hiding flag (FH),
-- DE 4 ranked (below floor), GB +2 ranked (live GB 3, so GB reaches 5). XX is a caller in FR, not ranked.
create temp table ld122_snap (k text primary key, v text) on commit drop;

do $snap$
declare u uuid; m text; b text; j jsonb := '{}'::jsonb; bm text[] := array['score','unique','pieces','brands','marques','diversity','ranges','badges','rarity','value'];
begin
  for u in select ra.user_id from public.ranking_aggregates ra join public.user_privacy pv on pv.user_id = ra.user_id
            where pv.rankings_opt_in and not pv.excluded_from_rankings and ra.unique_releases > 0 loop
    perform set_config('request.jwt.claims', json_build_object('sub', u::text, 'role','authenticated')::text, true);
    foreach m in array bm loop
      execute 'select coalesce(jsonb_agg(to_jsonb(t) order by t.rank), ''[]''::jsonb) from public.leaderboard($1, null, 100, 0) t' into b using m;
      j := j || jsonb_build_object(u::text || '|lb|' || m, b::jsonb);
      execute 'select coalesce(jsonb_agg(to_jsonb(t)), ''[]''::jsonb) from public.leaderboard($1, null, 2, 1) t' into b using m;
      j := j || jsonb_build_object(u::text || '|lbpage|' || m, b::jsonb);
      execute 'select coalesce(jsonb_agg(to_jsonb(t) order by t.rank), ''[]''::jsonb) from public.leaderboard($1, ''Mini GT'', 100, 0) t' into b using m;
      j := j || jsonb_build_object(u::text || '|lbmg|' || m, b::jsonb);
      execute 'select coalesce(jsonb_agg(to_jsonb(t)), ''[]''::jsonb) from public.my_rank($1, null) t' into b using m;
      j := j || jsonb_build_object(u::text || '|mr|' || m, b::jsonb);
      execute 'select coalesce(jsonb_agg(to_jsonb(t)), ''[]''::jsonb) from public.my_rank($1, ''Mini GT'') t' into b using m;
      j := j || jsonb_build_object(u::text || '|mrmg|' || m, b::jsonb);
    end loop;
  end loop;
  perform set_config('request.jwt.claims', '', true);
  insert into ld122_snap values ('before', j::text);
end $snap$;

do $t$
declare
  lg text[] := '{}';
  V uuid := gen_random_uuid();
  fr uuid[] := '{}'; de uuid[] := '{}'; gb uuid[] := '{}';
  FH uuid := gen_random_uuid(); NN uuid := gen_random_uuid(); XX uuid := gen_random_uuid();
  allu uuid[]; u uuid; r1 boolean; r2 boolean;
  i int; m text; b text; j jsonb := '{}'::jsonb; jb jsonb; n int; ok boolean; t text;
  bm text[] := array['score','unique','pieces','brands','marques','diversity','ranges','badges','rarity','value'];
  ids uuid[]; got uuid[];
  real_ranked uuid[];
begin
  for i in 1..5 loop fr := fr || gen_random_uuid(); end loop;
  for i in 1..4 loop de := de || gen_random_uuid(); end loop;
  for i in 1..2 loop gb := gb || gen_random_uuid(); end loop;
  allu := array[V] || fr || de || gb || array[FH, NN, XX];
  insert into auth.users (id, email, aud, role, instance_id)
  select q.x, 'ld122-' || left(q.x::text, 8) || '@example.invalid', 'authenticated', 'authenticated', '00000000-0000-0000-0000-000000000000'
    from unnest(allu) q(x);
  insert into public.profiles (id) select q.x from unnest(allu) q(x) on conflict do nothing;
  select array_agg(ra.user_id) into real_ranked from public.ranking_aggregates ra join public.user_privacy pv on pv.user_id = ra.user_id
   where pv.rankings_opt_in and not pv.excluded_from_rankings and ra.unique_releases > 0 and not (ra.user_id = any(allu));

  -- column and defaults
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='member_settings' and column_name='show_flag' and data_type='boolean' and is_nullable='NO' and column_default='true') then lg := array_append(lg, 'PASS show_flag boolean not null default true'); else lg := array_append(lg, 'FAIL show_flag column definition'); end if;
  if (select bool_and(show_flag) from public.member_settings) then lg := array_append(lg, 'PASS existing member_settings rows all show_flag true'); else lg := array_append(lg, 'FAIL existing rows show_flag'); end if;

  -- one signature each, return columns, grants
  select count(*) into n from pg_proc p join pg_namespace ns on ns.oid=p.pronamespace where ns.nspname='public' and p.proname='leaderboard';
  if n = 1 and to_regprocedure('public.leaderboard(text,text,integer,integer,text)') is not null and to_regprocedure('public.leaderboard(text,text,integer,integer)') is null then lg := array_append(lg, 'PASS leaderboard one overload, 5 args'); else lg := array_append(lg, 'FAIL leaderboard overloads ' || n); end if;
  select count(*) into n from pg_proc p join pg_namespace ns on ns.oid=p.pronamespace where ns.nspname='public' and p.proname='my_rank';
  if n = 1 and to_regprocedure('public.my_rank(text,text,text)') is not null and to_regprocedure('public.my_rank(text,text)') is null then lg := array_append(lg, 'PASS my_rank one overload, 3 args'); else lg := array_append(lg, 'FAIL my_rank overloads ' || n); end if;
  if pg_get_function_result('public.leaderboard(text,text,integer,integer,text)'::regprocedure) = 'TABLE(rank integer, user_id uuid, username text, display_name text, avatar_url text, value numeric, extra text, friend_state text, is_me boolean)' then lg := array_append(lg, 'PASS leaderboard return columns unchanged'); else lg := array_append(lg, 'FAIL leaderboard return columns'); end if;
  if pg_get_function_result('public.my_rank(text,text,text)'::regprocedure) = 'TABLE(rank integer, eligible integer, value numeric, participating boolean)' then lg := array_append(lg, 'PASS my_rank return columns unchanged'); else lg := array_append(lg, 'FAIL my_rank return columns'); end if;
  if pg_get_function_result('public.collector_countries(uuid[])'::regprocedure) = 'TABLE(user_id uuid, country text)' then lg := array_append(lg, 'PASS collector_countries returns (user_id uuid, country text)'); else lg := array_append(lg, 'FAIL collector_countries return'); end if;
  if pg_get_function_result('public.ranking_countries()'::regprocedure) = 'TABLE(country text, ranked integer)' then lg := array_append(lg, 'PASS ranking_countries returns (country text, ranked integer)'); else lg := array_append(lg, 'FAIL ranking_countries return'); end if;
  foreach t in array array['public.leaderboard(text,text,integer,integer,text)','public.my_rank(text,text,text)','public.collector_countries(uuid[])','public.ranking_countries()','public.my_show_flag()','public.set_show_flag(boolean)'] loop
    if not has_function_privilege('anon', t, 'execute') and has_function_privilege('authenticated', t, 'execute') then lg := array_append(lg, 'PASS grants authenticated only: ' || t); else lg := array_append(lg, 'FAIL grants: ' || t); end if;
  end loop;
  if (select prosecdef from pg_proc where oid='public.my_show_flag()'::regprocedure) = false and (select prosecdef from pg_proc where oid='public.set_show_flag(boolean)'::regprocedure) = false then lg := array_append(lg, 'PASS my_show_flag and set_show_flag security invoker like my_country'); else lg := array_append(lg, 'FAIL invoker check'); end if;

  -- global boards: snapshot (before migration in the dry run) compared with calls using no country, blank and spaces
  jb := (select s.v from ld122_snap s where s.k='before')::jsonb;
  lg := array_append(lg, 'INFO snapshot entries: ' || (select count(*) from jsonb_object_keys(jb)) || ', real ranked members: ' || coalesce(cardinality(real_ranked), 0));
  foreach u in array real_ranked loop
    perform set_config('request.jwt.claims', json_build_object('sub', u::text, 'role','authenticated')::text, true);
    foreach m in array bm loop
      execute 'select coalesce(jsonb_agg(to_jsonb(t) order by t.rank), ''[]''::jsonb) from public.leaderboard($1, null, 100, 0) t' into b using m;
      j := j || jsonb_build_object(u::text || '|lb|' || m, b::jsonb);
      execute 'select coalesce(jsonb_agg(to_jsonb(t) order by t.rank), ''[]''::jsonb) from public.leaderboard(metric => $1, p_country => '''') t' into b using m;
      j := j || jsonb_build_object(u::text || '|lbblank|' || m, b::jsonb);
      execute 'select coalesce(jsonb_agg(to_jsonb(t) order by t.rank), ''[]''::jsonb) from public.leaderboard($1, null, 100, 0, ''   '') t' into b using m;
      j := j || jsonb_build_object(u::text || '|lbspaces|' || m, b::jsonb);
      execute 'select coalesce(jsonb_agg(to_jsonb(t) order by t.rank), ''[]''::jsonb) from public.leaderboard($1, ''Mini GT'', 100, 0) t' into b using m;
      j := j || jsonb_build_object(u::text || '|lbmg|' || m, b::jsonb);
      execute 'select coalesce(jsonb_agg(to_jsonb(t)), ''[]''::jsonb) from public.leaderboard($1, null, 2, 1) t' into b using m;
      j := j || jsonb_build_object(u::text || '|lbpage|' || m, b::jsonb);
      execute 'select coalesce(jsonb_agg(to_jsonb(t)), ''[]''::jsonb) from public.my_rank($1, null) t' into b using m;
      j := j || jsonb_build_object(u::text || '|mr|' || m, b::jsonb);
      execute 'select coalesce(jsonb_agg(to_jsonb(t)), ''[]''::jsonb) from public.my_rank(metric => $1, p_country => '''') t' into b using m;
      j := j || jsonb_build_object(u::text || '|mrblank|' || m, b::jsonb);
      execute 'select coalesce(jsonb_agg(to_jsonb(t)), ''[]''::jsonb) from public.my_rank($1, ''Mini GT'') t' into b using m;
      j := j || jsonb_build_object(u::text || '|mrmg|' || m, b::jsonb);
    end loop;
  end loop;
  perform set_config('request.jwt.claims', '', true);
  ok := true;
  foreach m in array array['lb','lbpage','lbmg','mr','mrmg'] loop
    if (select jsonb_object_agg(e.k, e.v) from jsonb_each(j) e(k, v) where split_part(e.k, '|', 2) = m) is distinct from (select jsonb_object_agg(e.k, e.v) from jsonb_each(jb) e(k, v) where split_part(e.k, '|', 2) = m) then ok := false; lg := array_append(lg, 'FAIL global unchanged ' || m); end if;
  end loop;
  if ok then lg := array_append(lg, 'PASS global leaderboard and my_rank identical to the snapshot (all 10 metrics, Mini GT brand board, paging)'); end if;
  ok := true;
  foreach u in array real_ranked loop
    foreach m in array bm loop
      if j->(u::text || '|lbblank|' || m) is distinct from jb->(u::text || '|lb|' || m) or j->(u::text || '|lbspaces|' || m) is distinct from jb->(u::text || '|lb|' || m) then ok := false; end if;
      if j->(u::text || '|mrblank|' || m) is distinct from jb->(u::text || '|mr|' || m) then ok := false; end if;
    end loop;
  end loop;
  if ok then lg := array_append(lg, 'PASS blank or spaces p_country gives the global board'); else lg := array_append(lg, 'FAIL blank p_country'); end if;

  -- my_show_flag / set_show_flag
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', NN::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if public.my_show_flag() = true then lg := array_append(lg, 'PASS my_show_flag true with no member_settings row'); else lg := array_append(lg, 'FAIL my_show_flag no row'); end if;
  if public.set_my_country('PT') = 'PT' then lg := array_append(lg, 'PASS NN sets country PT'); else lg := array_append(lg, 'FAIL NN set country'); end if;
  if public.set_show_flag(false) = false then lg := array_append(lg, 'PASS set_show_flag(false) returns false'); else lg := array_append(lg, 'FAIL set_show_flag false'); end if;
  if public.my_show_flag() = false then lg := array_append(lg, 'PASS my_show_flag false after hiding'); else lg := array_append(lg, 'FAIL my_show_flag after hiding'); end if;
  if public.my_country() = 'PT' then lg := array_append(lg, 'PASS set_show_flag keeps country'); else lg := array_append(lg, 'FAIL country clobbered: ' || coalesce(public.my_country(), 'null')); end if;
  r1 := public.set_show_flag(true); r2 := public.my_show_flag();
  if r1 = true and r2 = true and public.my_country() = 'PT' then lg := array_append(lg, 'PASS set_show_flag(true) and country still PT'); else lg := array_append(lg, 'FAIL set_show_flag true'); end if;
  begin perform public.set_show_flag(null); lg := array_append(lg, 'FAIL set_show_flag(null) no error'); exception when others then if sqlstate = '22023' then lg := array_append(lg, 'PASS set_show_flag(null) 22023'); else lg := array_append(lg, 'FAIL set_show_flag(null) got ' || sqlstate); end if; end;
  perform set_config('role','none',true);
  delete from public.member_settings where user_id = NN;
  perform set_config('request.jwt.claims', json_build_object('sub', NN::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  r1 := public.set_show_flag(false); r2 := public.my_show_flag();
  if r1 = false and r2 = false and (select count(*) from public.member_settings where user_id = NN and country is null) = 1 then lg := array_append(lg, 'PASS set_show_flag inserts a row when none exists'); else lg := array_append(lg, 'FAIL set_show_flag insert new row'); end if;
  update public.member_settings set show_flag = false where user_id <> NN;
  get diagnostics n = row_count;
  if n = 0 then lg := array_append(lg, 'PASS RLS stops a member changing another member''s show_flag'); else lg := array_append(lg, 'FAIL RLS other rows updated ' || n); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', '', true);
  perform set_config('role','authenticated',true);
  if public.my_show_flag() is null then lg := array_append(lg, 'PASS my_show_flag null when not signed in (authenticated role, no uid)'); else lg := array_append(lg, 'FAIL my_show_flag no uid'); end if;
  begin perform public.set_show_flag(true); lg := array_append(lg, 'FAIL set_show_flag no uid no error'); exception when others then if sqlstate = '28000' then lg := array_append(lg, 'PASS set_show_flag no uid 28000'); else lg := array_append(lg, 'FAIL set_show_flag no uid got ' || sqlstate); end if; end;
  if (select count(*) from public.collector_countries(array[V])) = 0 and (select count(*) from public.ranking_countries()) = 0 then lg := array_append(lg, 'PASS collector_countries and ranking_countries empty when not signed in'); else lg := array_append(lg, 'FAIL not signed in reads'); end if;
  perform set_config('role','none',true);

  -- synthetic ranking data (after all profile/privacy writes, which recompute rankings)
  update public.user_privacy set rankings_opt_in = true, value_ranking_opt_in = true, excluded_from_rankings = false where user_id = any(allu);
  insert into public.member_settings (user_id, country) select q.x, 'FR' from unnest(array[V] || fr) q(x)
    on conflict (user_id) do update set country = 'FR';
  insert into public.member_settings (user_id, country, show_flag) values (FH, 'FR', false) on conflict (user_id) do update set country = 'FR', show_flag = false;
  insert into public.member_settings (user_id, country) select q.x, 'DE' from unnest(de) q(x) on conflict (user_id) do update set country = 'DE';
  insert into public.member_settings (user_id, country) select q.x, 'GB' from unnest(gb) q(x) on conflict (user_id) do update set country = 'GB';
  insert into public.member_settings (user_id, country) values (XX, 'FR') on conflict (user_id) do update set country = 'FR';
  i := 0;
  foreach u in array (array[V] || fr || array[FH] || de || gb) loop
    i := i + 1;
    insert into public.ranking_aggregates (user_id, unique_releases, physical_pieces, brands_collected, marques_collected, scales_collected, ranges_collected, ranges_completed, badges, rarity_avg, rarity_sample, value_total, valued_releases, value_coverage, collector_score)
    values (u, 100 - i, 120 - i, 5, 5, 1, 3, 1, 2, 0.5, 20, 1000 - i * 10, 50, 0.9, 500 - i * 10)
    on conflict (user_id) do update set unique_releases = excluded.unique_releases, physical_pieces = excluded.physical_pieces, brands_collected = excluded.brands_collected, marques_collected = excluded.marques_collected, rarity_avg = excluded.rarity_avg, rarity_sample = excluded.rarity_sample, value_total = excluded.value_total, valued_releases = excluded.valued_releases, value_coverage = excluded.value_coverage, collector_score = excluded.collector_score;
    insert into public.ranking_brand_aggregates (user_id, brand, unique_releases, physical_pieces, catalogue_size, completion, rarity_avg, rarity_sample)
    values (u, 'Mini GT', 90 - i, 95 - i, 1724, (90 - i)::numeric / 1724, 0.4, 20)
    on conflict (user_id, brand) do update set unique_releases = excluded.unique_releases, completion = excluded.completion, rarity_avg = excluded.rarity_avg, rarity_sample = excluded.rarity_sample;
  end loop;
  lg := array_append(lg, 'INFO FR ranked showing flags: ' || (select count(*) from public.ranking_aggregates ra join public.user_privacy pv on pv.user_id=ra.user_id join public.member_settings ms on ms.user_id=ra.user_id where pv.rankings_opt_in and not pv.excluded_from_rankings and ra.unique_releases>0 and ms.show_flag and ms.country='FR')
    || ', DE: ' || (select count(*) from public.ranking_aggregates ra join public.user_privacy pv on pv.user_id=ra.user_id join public.member_settings ms on ms.user_id=ra.user_id where pv.rankings_opt_in and not pv.excluded_from_rankings and ra.unique_releases>0 and ms.show_flag and ms.country='DE')
    || ', GB: ' || (select count(*) from public.ranking_aggregates ra join public.user_privacy pv on pv.user_id=ra.user_id join public.member_settings ms on ms.user_id=ra.user_id where pv.rankings_opt_in and not pv.excluded_from_rankings and ra.unique_releases>0 and ms.show_flag and ms.country='GB'));

  -- ranking_countries
  perform set_config('request.jwt.claims', json_build_object('sub', XX::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  select string_agg(rc.country || '=' || rc.ranked, ',' order by rc.ranked desc, rc.country) into t from public.ranking_countries() rc;
  lg := array_append(lg, 'INFO ranking_countries: ' || coalesce(t, 'none'));
  if t like '%FR=6%' and t like '%GB=5%' and coalesce(t, '') not like '%DE%' then lg := array_append(lg, 'PASS ranking_countries lists FR (6) and GB (5), not DE (4)'); else lg := array_append(lg, 'FAIL ranking_countries ' || coalesce(t, 'none')); end if;

  -- collector_countries
  select array_agg(cc.user_id) into got from public.collector_countries(array[V] || fr || array[FH, NN, de[1], null]) cc;
  if got @> (array[V] || fr || de[1]) and (array[V] || fr || de[1]) @> got and cardinality(got) = 7 and not (FH = any(got)) and not (NN = any(got)) then lg := array_append(lg, 'PASS collector_countries returns members showing flags (6 FR and 1 DE), not the hidden one or one without a row'); else lg := array_append(lg, 'FAIL collector_countries basic ' || coalesce(cardinality(got),0)); end if;
  if (select cc.country from public.collector_countries(array[de[1]]) cc) = 'DE' then lg := array_append(lg, 'PASS collector_countries returns the country code'); else lg := array_append(lg, 'FAIL collector_countries country code'); end if;
  if (select count(*) from public.collector_countries(null)) = 0 then lg := array_append(lg, 'PASS collector_countries null ids gives 0 rows'); else lg := array_append(lg, 'FAIL collector_countries null'); end if;
  if (select count(*) from public.collector_countries('{}')) = 0 then lg := array_append(lg, 'PASS collector_countries empty ids gives 0 rows'); else lg := array_append(lg, 'FAIL collector_countries empty'); end if;
  ids := array[XX];
  for i in 1..199 loop ids := ids || gen_random_uuid(); end loop;
  ids := ids || V;
  if (select count(*) from public.collector_countries(ids) cc where cc.user_id = V) = 0 and (select count(*) from public.collector_countries(ids) cc where cc.user_id = XX) = 1 then lg := array_append(lg, 'PASS collector_countries ignores ids past the first 200'); else lg := array_append(lg, 'FAIL collector_countries 200 cap'); end if;
  ids := array[XX, null, XX];
  for i in 1..198 loop ids := ids || gen_random_uuid(); end loop;
  ids := ids || V || fr[1];
  if (select count(*) from public.collector_countries(ids) cc where cc.user_id = V) = 1 and (select count(*) from public.collector_countries(ids) cc where cc.user_id = fr[1]) = 0 then lg := array_append(lg, 'PASS collector_countries cap counts distinct non-null ids (200th kept, 201st dropped)'); else lg := array_append(lg, 'FAIL collector_countries cap distinct'); end if;
  perform set_config('role','none',true);
  insert into public.user_blocks (blocker_id, blocked_id) values (fr[1], XX);
  perform set_config('role','authenticated',true);
  if (select count(*) from public.collector_countries(array[fr[1], V]) cc where cc.user_id = fr[1]) = 0 and (select count(*) from public.collector_countries(array[fr[1], V]) cc where cc.user_id = V) = 1 then lg := array_append(lg, 'PASS collector_countries hides a member who blocked the caller'); else lg := array_append(lg, 'FAIL collector_countries blocked by'); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', fr[1]::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (select count(*) from public.collector_countries(array[XX])) = 0 then lg := array_append(lg, 'PASS collector_countries hides a member the caller blocked'); else lg := array_append(lg, 'FAIL collector_countries blocker sees blocked'); end if;
  perform set_config('role','none',true); delete from public.user_blocks where blocker_id = fr[1] and blocked_id = XX;
  perform set_config('request.jwt.claims', '', true);

  -- country leaderboards, caller XX (FR, not ranked)
  perform set_config('request.jwt.claims', json_build_object('sub', XX::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  select count(*), string_agg(lb.rank::text, ',' order by lb.rank) into n, t from public.leaderboard('unique', null, 100, 0, 'FR') lb;
  if n = 6 and t = '1,2,3,4,5,6' and not exists (select 1 from public.leaderboard('unique', null, 100, 0, 'FR') lb where lb.user_id = FH) then lg := array_append(lg, 'PASS FR unique board 6 rows numbered 1 to 6, hidden-flag member left out'); else lg := array_append(lg, 'FAIL FR unique board n=' || n || ' ranks ' || coalesce(t,'')); end if;
  perform set_config('role','none',true);
  if (select array_agg(lb.user_id order by lb.rank) from public.leaderboard('unique', null, 100, 0, 'fr') lb) = (select array_agg(ra.user_id order by ra.unique_releases desc, ra.user_id) from public.ranking_aggregates ra where ra.user_id = any(array[V] || fr)) then lg := array_append(lg, 'PASS FR board ordered by value, lower case fr accepted'); else lg := array_append(lg, 'FAIL FR board order'); end if;
  perform set_config('role','authenticated',true);
  if (select count(*) from public.leaderboard('unique', null, 100, 0, '  Fr ')) = 6 then lg := array_append(lg, 'PASS country trimmed'); else lg := array_append(lg, 'FAIL country trim'); end if;
  ok := true;
  foreach m in array bm loop
    execute 'select count(*) from public.leaderboard($1, null, 100, 0, ''FR'')' into i using m;
    if i <> 6 then ok := false; lg := array_append(lg, 'FAIL FR board ' || m || ' rows ' || i); end if;
    execute 'select string_agg(lb.rank::text, '','' order by lb.rank) from public.leaderboard($1, null, 100, 0, ''FR'') lb' into t using m;
    if t is distinct from '1,2,3,4,5,6' then ok := false; lg := array_append(lg, 'FAIL FR board ' || m || ' ranks ' || coalesce(t, '')); end if;
  end loop;
  if ok then lg := array_append(lg, 'PASS FR boards for all 10 metrics return the 6 FR members showing flags, numbered 1 to 6'); end if;
  if (select count(*) from public.leaderboard('unique', 'Mini GT', 100, 0, 'FR')) = 6 and (select string_agg(lb.rank::text, ',' order by lb.rank) from public.leaderboard('unique', 'Mini GT', 100, 0, 'FR') lb) = '1,2,3,4,5,6' then lg := array_append(lg, 'PASS FR Mini GT brand board 6 rows numbered 1 to 6'); else lg := array_append(lg, 'FAIL FR brand board'); end if;
  if (select count(*) from public.leaderboard('unique', null, 100, 0, 'DE')) = 0 then lg := array_append(lg, 'PASS DE board (4 ranked) returns 0 rows, floor of 5'); else lg := array_append(lg, 'FAIL DE floor leaderboard'); end if;
  if (select count(*) from public.leaderboard('unique', null, 100, 0, 'GB')) = 5 then lg := array_append(lg, 'PASS GB board (5 ranked) returns 5 rows'); else lg := array_append(lg, 'FAIL GB board ' || (select count(*) from public.leaderboard('unique', null, 100, 0, 'GB'))); end if;
  if (select count(*) from public.leaderboard('unique', null, 100, 0, 'UA')) = 0 then lg := array_append(lg, 'PASS UA board (1 ranked) returns 0 rows'); else lg := array_append(lg, 'FAIL UA floor'); end if;
  foreach t in array array['FRA', 'F', 'F1', '12', 'France'] loop
    if (select count(*) from public.leaderboard('unique', null, 100, 0, t)) = 0 then lg := array_append(lg, 'PASS invalid country ' || t || ' returns 0 rows'); else lg := array_append(lg, 'FAIL invalid country ' || t); end if;
  end loop;
  if (select count(*) from public.leaderboard('nonsense', null, 100, 0, null)) = 0 then lg := array_append(lg, 'PASS unknown metric still returns 0 rows'); else lg := array_append(lg, 'FAIL unknown metric'); end if;
  if (select count(*) from public.leaderboard('unique', null, 2, 2, 'FR')) = 2 and (select min(lb.rank) from public.leaderboard('unique', null, 2, 2, 'FR') lb) = 3 then lg := array_append(lg, 'PASS FR board paging limit 2 offset 2 starts at rank 3'); else lg := array_append(lg, 'FAIL FR paging'); end if;
  perform set_config('role','none',true);
  if (select count(*) from public.leaderboard('unique', null, 100, 0, null)) = (select count(*) from public.ranking_aggregates ra join public.user_privacy pv on pv.user_id = ra.user_id where pv.rankings_opt_in and not pv.excluded_from_rankings and ra.unique_releases > 0) then lg := array_append(lg, 'PASS global unique board still lists every ranked member, all countries'); else lg := array_append(lg, 'FAIL global board size'); end if;
  perform set_config('role','authenticated',true);

  -- my_rank country
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', fr[3]::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  select mr.rank, mr.eligible into n, i from public.my_rank('unique', null, 'FR') mr;
  if i = 6 and n = (select lb.rank from public.leaderboard('unique', null, 100, 0, 'FR') lb where lb.user_id = fr[3]) then lg := array_append(lg, 'PASS my_rank FR matches the FR board position, eligible 6'); else lg := array_append(lg, 'FAIL my_rank FR rank ' || coalesce(n::text,'null') || ' eligible ' || coalesce(i::text,'null')); end if;
  select mr.rank, mr.eligible into n, i from public.my_rank('unique', null, null) mr;
  if i = (select count(*) from public.leaderboard('unique', null, 100, 0)) and n = (select lb.rank from public.leaderboard('unique', null, 100, 0) lb where lb.user_id = fr[3]) then lg := array_append(lg, 'PASS my_rank global matches the global board'); else lg := array_append(lg, 'FAIL my_rank global eligible ' || coalesce(i::text, 'null')); end if;
  select mr.rank, mr.eligible into n, i from public.my_rank('unique', 'Mini GT', 'FR') mr;
  if i = 6 then lg := array_append(lg, 'PASS my_rank FR Mini GT brand board eligible 6'); else lg := array_append(lg, 'FAIL my_rank FR brand eligible ' || coalesce(i::text,'null')); end if;
  select mr.rank, mr.eligible into n, i from public.my_rank('value', null, 'FR') mr;
  if i = 6 then lg := array_append(lg, 'PASS my_rank FR value board eligible 6'); else lg := array_append(lg, 'FAIL my_rank FR value eligible ' || coalesce(i::text,'null')); end if;
  if (select count(*) from public.my_rank('unique', null, 'DE')) = 0 then lg := array_append(lg, 'PASS my_rank DE (below floor) returns 0 rows'); else lg := array_append(lg, 'FAIL my_rank DE floor'); end if;
  if (select count(*) from public.my_rank('unique', null, 'FRA')) = 0 then lg := array_append(lg, 'PASS my_rank invalid country returns 0 rows'); else lg := array_append(lg, 'FAIL my_rank invalid country'); end if;
  perform set_config('role','none',true);
  update public.user_privacy set rankings_opt_in = false where user_id = fr[3];
  perform set_config('request.jwt.claims', json_build_object('sub', fr[3]::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (select count(*) from public.my_rank('unique', null, 'DE')) = 0 then lg := array_append(lg, 'PASS my_rank DE below floor returns 0 rows even for a member not taking part'); else lg := array_append(lg, 'FAIL my_rank DE floor not participating'); end if;
  perform set_config('role','none',true);
  update public.user_privacy set rankings_opt_in = true where user_id = fr[3];
  -- note: the privacy update recomputes rankings, which may drop synthetic aggregate rows; re-seed if so
  if (select count(*) from public.ranking_aggregates ra where ra.user_id = V and ra.unique_releases > 0) = 0 then
    lg := array_append(lg, 'INFO rankings recomputed after privacy update, reseeding synthetic aggregates');
    i := 0;
    foreach u in array (array[V] || fr || array[FH] || de || gb) loop
      i := i + 1;
      insert into public.ranking_aggregates (user_id, unique_releases, physical_pieces, brands_collected, marques_collected, scales_collected, ranges_collected, ranges_completed, badges, rarity_avg, rarity_sample, value_total, valued_releases, value_coverage, collector_score)
      values (u, 100 - i, 120 - i, 5, 5, 1, 3, 1, 2, 0.5, 20, 1000 - i * 10, 50, 0.9, 500 - i * 10)
      on conflict (user_id) do update set unique_releases = excluded.unique_releases, value_total = excluded.value_total, valued_releases = excluded.valued_releases, value_coverage = excluded.value_coverage, collector_score = excluded.collector_score, rarity_avg = excluded.rarity_avg, rarity_sample = excluded.rarity_sample;
    end loop;
  end if;
  perform set_config('request.jwt.claims', json_build_object('sub', FH::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (select count(*) from public.my_rank('unique', null, 'FR')) = 0 then lg := array_append(lg, 'PASS my_rank FR for a member hiding the flag returns 0 rows'); else lg := array_append(lg, 'FAIL my_rank hidden flag member'); end if;

  -- floor reacts to the toggle: two FR members hide their flags, FR falls from 6 to 4
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', fr[1]::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  perform public.set_show_flag(false);
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', fr[2]::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  perform public.set_show_flag(false);
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', XX::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (select count(*) from public.leaderboard('unique', null, 100, 0, 'FR')) = 0 and (select count(*) from public.my_rank('unique', null, 'FR')) = 0 and not exists (select 1 from public.ranking_countries() rc where rc.country = 'FR') then lg := array_append(lg, 'PASS FR drops below 5 when two hide flags: board, my_rank and ranking_countries all empty for FR'); else lg := array_append(lg, 'FAIL FR floor after toggles'); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', fr[1]::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  perform public.set_show_flag(true);
  perform set_config('role','none',true); perform set_config('request.jwt.claims', json_build_object('sub', XX::text, 'role','authenticated')::text, true); perform set_config('role','authenticated',true);
  if (select count(*) from public.leaderboard('unique', null, 100, 0, 'FR')) = 5 then lg := array_append(lg, 'PASS FR back to 5 showing flags: board returns 5 rows'); else lg := array_append(lg, 'FAIL FR back to 5'); end if;
  perform set_config('role','none',true); perform set_config('request.jwt.claims', '', true);

  -- anon
  perform set_config('role','anon',true);
  begin perform public.my_show_flag(); lg := array_append(lg, 'FAIL anon my_show_flag no error'); exception when others then if sqlstate='42501' then lg := array_append(lg, 'PASS anon my_show_flag refused 42501'); else lg := array_append(lg, 'FAIL anon my_show_flag ' || sqlstate); end if; end;
  begin perform public.set_show_flag(false); lg := array_append(lg, 'FAIL anon set_show_flag no error'); exception when others then if sqlstate='42501' then lg := array_append(lg, 'PASS anon set_show_flag refused 42501'); else lg := array_append(lg, 'FAIL anon set_show_flag ' || sqlstate); end if; end;
  begin perform * from public.collector_countries(array[V]); lg := array_append(lg, 'FAIL anon collector_countries no error'); exception when others then if sqlstate='42501' then lg := array_append(lg, 'PASS anon collector_countries refused 42501'); else lg := array_append(lg, 'FAIL anon collector_countries ' || sqlstate); end if; end;
  begin perform * from public.ranking_countries(); lg := array_append(lg, 'FAIL anon ranking_countries no error'); exception when others then if sqlstate='42501' then lg := array_append(lg, 'PASS anon ranking_countries refused 42501'); else lg := array_append(lg, 'FAIL anon ranking_countries ' || sqlstate); end if; end;
  begin perform * from public.leaderboard('score', null, 50, 0, 'FR'); lg := array_append(lg, 'FAIL anon leaderboard no error'); exception when others then if sqlstate='42501' then lg := array_append(lg, 'PASS anon leaderboard refused 42501'); else lg := array_append(lg, 'FAIL anon leaderboard ' || sqlstate); end if; end;
  begin perform * from public.leaderboard(); lg := array_append(lg, 'FAIL anon leaderboard global no error'); exception when others then if sqlstate='42501' then lg := array_append(lg, 'PASS anon leaderboard global refused 42501'); else lg := array_append(lg, 'FAIL anon leaderboard global ' || sqlstate); end if; end;
  begin perform * from public.my_rank('score', null, 'FR'); lg := array_append(lg, 'FAIL anon my_rank no error'); exception when others then if sqlstate='42501' then lg := array_append(lg, 'PASS anon my_rank refused 42501'); else lg := array_append(lg, 'FAIL anon my_rank ' || sqlstate); end if; end;
  perform set_config('role','none',true);

  raise exception 'TESTLOG%', E'\n' || array_to_string(lg, E'\n');
end $t$;
rollback;

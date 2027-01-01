-- If this fix went wrong, a member could miss the day's news, or see items from sources that have no feed address.
-- PREPARED ONLY. Do not run this file unless Rodrigo asks. Nothing in this pull request applies it.
-- News, 23 December 2026.
--
-- public.news_sources_due currently requires last_checked < now() - min_interval_mins,
-- and min_interval_mins is 1440. last_checked is stamped seconds after the daily 08:07
-- London run starts, so the next day's 08:07 run finds 0 sources due. This file makes a
-- source due about 60 minutes sooner.
--
-- It also switches off mattel_corporate, minigt_tsm and topspeed_tsm when they have no
-- feed address. They are enabled and have no feed address.
--
-- Rollback: handover/migrations/news_20261223_rollback.sql

CREATE OR REPLACE FUNCTION public.news_sources_due()
 RETURNS TABLE(key text, name text, url text, feed_url text, source_type text, brands text[], region text, supports_events boolean, supports_releases boolean, reliability smallint)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if not private.is_publisher() then raise exception 'the source list is for the publisher' using errcode='42501'; end if;
  return query
  select s.key, s.name, s.url, s.feed_url, s.source_type, s.brands, s.region,
         s.supports_events, s.supports_releases, s.reliability
    from public.news_sources s
   where s.enabled
     and coalesce(s.robots_allows, true)
     and (s.last_checked is null
          or s.last_checked < now() - make_interval(mins => greatest(1, s.min_interval_mins - 60)))
   order by s.reliability desc, s.key;
end $function$
;

update public.news_sources
   set enabled = false
 where key in ('mattel_corporate', 'minigt_tsm', 'topspeed_tsm')
   and (feed_url is null or btrim(feed_url) = '');

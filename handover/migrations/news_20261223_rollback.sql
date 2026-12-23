-- News rollback, 23 December 2026.
-- PREPARED ONLY. Do not run this file unless Rodrigo asks.
-- Restores the previous public.news_sources_due definition and switches
-- mattel_corporate, minigt_tsm and topspeed_tsm back on.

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
          or s.last_checked < now() - make_interval(mins => greatest(1, s.min_interval_mins)))
   order by s.reliability desc, s.key;
end $function$
;

update public.news_sources
   set enabled = true
 where key in ('mattel_corporate', 'minigt_tsm', 'topspeed_tsm');

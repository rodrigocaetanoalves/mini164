-- my_paywall_status names 'google' as billing_source for a live Google Play plan. Nothing else changes; no row is touched.
-- Refuses to run if the live function is not the one this was written against.
do $do$
declare d text := pg_get_functiondef('public.my_paywall_status()'::regprocedure);
begin
  if md5(d) <> '623a65b91dca89bc60a36358ff34f658' then raise exception 'my_paywall_status has changed since 28 Dec 2026: read it again first'; end if;
  execute replace(d, $a$          THEN 'paddle'
$a$, $b$          THEN 'paddle'
        WHEN EXISTS (SELECT 1 FROM public.entitlements e
                      WHERE e.user_id = (SELECT auth.uid()) AND e.kind = 'subscription' AND e.provider = 'google_play'
                        AND e.status IN ('active','trialing','past_due') AND e.current_period_end > now())
          THEN 'google'
$b$);
end $do$;

-- Rollback (puts back the function byte for byte):
-- do $do$
-- declare d text := pg_get_functiondef('public.my_paywall_status()'::regprocedure);
-- begin
--   d := replace(d, $b$        WHEN EXISTS (SELECT 1 FROM public.entitlements e
--                       WHERE e.user_id = (SELECT auth.uid()) AND e.kind = 'subscription' AND e.provider = 'google_play'
--                         AND e.status IN ('active','trialing','past_due') AND e.current_period_end > now())
--           THEN 'google'
-- $b$, '');
--   if md5(d) <> '623a65b91dca89bc60a36358ff34f658' then raise exception 'rollback would not give the old function'; end if;
--   execute d;
-- end $do$;

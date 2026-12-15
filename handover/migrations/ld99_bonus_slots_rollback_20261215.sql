-- ld99_bonus_slots_rollback_20261215.sql
-- UNAPPLIED. Restores private.plan_a_bonus_slots(uuid) to the body it had on 15 December 2026 (read from the live database).

CREATE OR REPLACE FUNCTION private.plan_a_bonus_slots(p_uid uuid)
 RETURNS integer
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT CASE
    WHEN p_uid IS NULL OR p_uid IS DISTINCT FROM (SELECT auth.uid()) THEN 0
    ELSE LEAST(150, 25 * (
      SELECT count(*)::integer
        FROM public.plan_a_referrals r
       WHERE r.referrer_id = p_uid
         AND r.rewarded_at IS NOT NULL
    ))
  END
$function$;

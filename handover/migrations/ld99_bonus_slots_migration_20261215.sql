-- ld99_bonus_slots_migration_20261215.sql
-- UNAPPLIED. Prepared by the Lead Developer on 15 December 2026 (UK time). Needs Rodrigo's own yes before it runs.
--
-- Why: private.plan_a_bonus_slots(p_uid) returns 0 unless p_uid is the caller. Anything that asks it (directly, or through
-- private.collection_allowance) about another member therefore understates the Plan A bonus. The current admin screens do not
-- hit this: private.admin_allowance computes the bonus itself behind private.admin_assert(). This change closes the gap for any
-- future admin code that calls collection_allowance for another member, without widening what members can see.
--
-- What it does: the same function, with one added branch. A caller who is not p_uid still gets 0, unless
-- private.is_admin() is true (the caller's own profiles.role is 'admin', checked server side from auth.uid()). An admin gets the real
-- value for any member. A member asking about themselves, or about someone else, gets exactly what they get today.
-- Signature, language, volatility, security definer and empty search_path are unchanged, so existing grants stay.
-- Enforcement is not affected: the cap trigger only fires when auth.uid() = the row owner, where the result is the same as before.
--
-- Roll back with ld99_bonus_slots_rollback_20261215.sql (the original body).

CREATE OR REPLACE FUNCTION private.plan_a_bonus_slots(p_uid uuid)
 RETURNS integer
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT CASE
    WHEN p_uid IS NULL THEN 0
    WHEN p_uid IS DISTINCT FROM (SELECT auth.uid()) AND NOT private.is_admin() THEN 0
    ELSE LEAST(150, 25 * (
      SELECT count(*)::integer
        FROM public.plan_a_referrals r
       WHERE r.referrer_id = p_uid
         AND r.rewarded_at IS NOT NULL
    ))
  END
$function$;

-- Checks, read only. Run as postgres with a claim set (the SQL editor):
--   select set_config('request.jwt.claims', '{"sub":"<member id>","role":"authenticated"}', true);
--   select private.plan_a_bonus_slots('<another member id>');   -- 0 for a member, the real value for an admin

-- ld99_free_cap_migration_20261215.sql
-- UNAPPLIED. Prepared by the Lead Developer on 15 December 2026 (UK time). Needs Rodrigo's own yes before it runs.
--
-- Why: public.paywall_config.free_cap is still 25 (the pre Plan A value). Plan A is live (plan_a true, enforcing true),
-- where the free allowance is 100 cars (plus 25 per qualifying invite, up to 250). free_cap is read by:
--   private.issue_founding_notice  (writes free_cap into the founding notice, and skips members holding no more than it)
--   private.collection_allowance, private.admin_allowance, public.my_paywall_status  (only as the allowance when plan_a is OFF)
-- With plan_a on, enforcement does not use it, so this change does not alter who can add cars.
-- It makes the founding-member notice say "The free plan now holds 100 cars" and keeps the plan_a-off fallback in step.
--
-- What it changes:
--   1. public.paywall_config row id 1: free_cap 25 -> 100 (fires paywall_config_touch, which only sets updated_at;
--      paywall_config_after only acts when enforcing flips from false to true, which it does not here).
--   2. The one existing founding notice (id 4ced1f85-5aed-4cf5-ad7a-936ad5aeecaa, created 11 December 2026) carries
--      payload free_cap 25, so it would still read 25. Its payload is set to 100. This changes what that member reads.
--
-- BEFORE RUNNING: take a backup as in handover/backups (schema and these two rows). Pre-image captured on 15 December 2026:
--   paywall_config: free_cap 25, plan_a true, enforcing true
--   notifications 4ced1f85-5aed-4cf5-ad7a-936ad5aeecaa payload {"badge_id":"honours-early","free_cap":25,"badge_name":"Founding Collector"}
-- Roll back with ld99_free_cap_rollback_20261215.sql.

begin;

update public.paywall_config
   set free_cap = 100
 where id = 1
   and free_cap = 25;

update public.notifications
   set payload = jsonb_set(payload, '{free_cap}', '100'::jsonb)
 where id = '4ced1f85-5aed-4cf5-ad7a-936ad5aeecaa'
   and kind = 'founding'
   and (payload ->> 'free_cap') = '25';

-- Check, read only: expect free_cap 100 and the notice payload free_cap 100.
select (select free_cap from public.paywall_config where id = 1) as free_cap,
       (select payload ->> 'free_cap' from public.notifications where id = '4ced1f85-5aed-4cf5-ad7a-936ad5aeecaa') as notice_free_cap;

commit;

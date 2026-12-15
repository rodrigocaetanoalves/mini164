-- ld99_free_cap_rollback_20261215.sql
-- UNAPPLIED. Undoes ld99_free_cap_migration_20261215.sql. Puts the two values back to the pre-image of 15 December 2026.

begin;

update public.paywall_config
   set free_cap = 25
 where id = 1
   and free_cap = 100;

update public.notifications
   set payload = jsonb_set(payload, '{free_cap}', '25'::jsonb)
 where id = '4ced1f85-5aed-4cf5-ad7a-936ad5aeecaa'
   and kind = 'founding'
   and (payload ->> 'free_cap') = '100';

select (select free_cap from public.paywall_config where id = 1) as free_cap,
       (select payload ->> 'free_cap' from public.notifications where id = '4ced1f85-5aed-4cf5-ad7a-936ad5aeecaa') as notice_free_cap;

commit;

-- LD110 PREPARED, NOT RUN. In-app notice for existing members: "Choose your country".
-- Run only when (1) the front end with FEATURE SHOPS BY COUNTRY is live and (2) Rodrigo has been told.
-- Rodrigo's rule (15 Dec 2026): do not insert for members before then.
--
-- How it shows: kind 'news' (the notifications kind check has no 'country' kind and the app
-- bundle shows any other kind as "Something new in the community" with no tap). The bell row reads
-- "Choose your country". The FEATURE SHOPS BY COUNTRY block recognises that headline, and tapping
-- the row opens Settings on the Your country box.
-- One row per member (dedupe_key makes a second run do nothing). Members who already chose a
-- country in member_settings are skipped. Payload stays under the 4000 byte check.

-- 1. BACKUP (run first, never overwrite an older one: change the date in the name if it exists)
create table backup.notifications_20261215_country as table public.notifications;
alter table backup.notifications_20261215_country enable row level security;
revoke all on backup.notifications_20261215_country from anon, authenticated, public;

-- 2. DRY RUN: how many members would get it (10 on 15 Dec 2026)
select count(*) as would_notify
from auth.users u
where not exists (select 1 from public.member_settings ms where ms.user_id = u.id and ms.country is not null)
  and not exists (select 1 from public.notifications n where n.user_id = u.id and n.dedupe_key = 'country-choose-2026-12');

-- 3. INSERT
insert into public.notifications (user_id, kind, payload, dedupe_key)
select u.id, 'news',
       jsonb_build_object('headline', 'Choose your country',
                          'body', 'Pick your country and the shops near you come first in Where to buy. You can change it any time in Settings.'),
       'country-choose-2026-12'
from auth.users u
where not exists (select 1 from public.member_settings ms where ms.user_id = u.id and ms.country is not null)
on conflict (user_id, dedupe_key) where dedupe_key is not null do nothing;
-- (the unique index notifications_user_dedupe is partial, so the where clause is needed; checked with EXPLAIN, not run)

-- 4. ROLLBACK for this insert only (removes just these rows, leaves every other notification alone)
-- delete from public.notifications where dedupe_key = 'country-choose-2026-12' and kind = 'news';
-- Full restore from the backup, if ever needed:
-- truncate public.notifications; insert into public.notifications select * from backup.notifications_20261215_country;

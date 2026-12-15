-- LD-113 (15 Dec 2026, Rodrigo approved 19:55 UK): add KidBX (Berlin, DE, EUR). Not the Japanese KidBox (id 19).
-- Backup taken first: backup.market_sources_20261215_ld113 (20 rows, RLS on, no access for anon, authenticated or public).
create table backup.market_sources_20261215_ld113 as table public.market_sources;
alter table backup.market_sources_20261215_ld113 enable row level security;
revoke all on backup.market_sources_20261215_ld113 from anon, authenticated, public;

insert into public.market_sources (name, country, currency, kind, method, platform, base_url, terms_status, active, max_age_hours, delete_on_end, notes)
select 'KidBX', 'DE', 'EUR', 'shop', 'html', 'prestashop', 'https://kidbx.com', 'unknown', true, 48, false,
 'Added 15 Dec 2026 (Rodrigo approved 19:55 UK). Berlin shop, not the Japanese KidBox (id 19). Public Model Cars and Model Trucks list pages and in-stock product pages read by tools/product_page_reader.py, once a day at 22:17 UTC, robots.txt honoured, 2 seconds between requests. Preorders are left out because their listed price is only the 30% deposit; out-of-stock items are skipped. Prices in EUR, converted to pounds at the ECB rate; the page marks converted prices. Terms read 15 Dec: no separate AGB, none of the policies bans automated access.'
where not exists (select 1 from public.market_sources m where m.name = 'KidBX');
-- Result: id 23 KidBX. Applied 15 Dec 2026.

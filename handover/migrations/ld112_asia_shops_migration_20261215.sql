-- LD-112 (15 Dec 2026, Rodrigo approved 17:40 UK): add The Model Car Shop (MY, MYR), Scale Arts (IN, INR) and Hobby Shoppy (IN, INR).
-- Backup first: backup.market_sources_20261215_ld112.
create table backup.market_sources_20261215_ld112 as select * from public.market_sources;
alter table backup.market_sources_20261215_ld112 enable row level security;
revoke all on backup.market_sources_20261215_ld112 from public, anon, authenticated;

insert into public.market_sources (name, country, currency, kind, method, platform, base_url, terms_status, active, max_age_hours, delete_on_end, notes)
select v.name, v.country, v.currency, 'shop', 'shopify_json', 'shopify', v.base_url, 'unknown', true, 48, false, v.notes
from (values
 ('The Model Car Shop','MY','MYR','https://themodelcarshop.co','Added 15 Dec 2026 (Rodrigo approved 17:40). Shopify public products.json, read once a day at 22:17 UTC, robots.txt honoured, 2 seconds between requests. Prices in MYR, converted to pounds at the ECB rate; the page marks converted prices. Terms read 15 Dec: no ban on automated access.'),
 ('Scale Arts','IN','INR','https://scalearts.in','Added 15 Dec 2026 (Rodrigo approved 17:40). Shopify public products.json, read once a day at 22:17 UTC, robots.txt honoured, 2 seconds between requests. Prices in INR, converted to pounds at the ECB rate; the page marks converted prices. Terms read 15 Dec: no ban on automated access.'),
 ('Hobby Shoppy','IN','INR','https://www.hobbyshoppy.in','Added 15 Dec 2026 (Rodrigo approved 17:40). Shopify public products.json, read once a day at 22:17 UTC, robots.txt honoured, 2 seconds between requests. Prices in INR, converted to pounds at the ECB rate; the page marks converted prices. Terms read 15 Dec: no ban on automated access.')
) as v(name, country, currency, base_url, notes)
where not exists (select 1 from public.market_sources m where m.name = v.name);
-- Result: ids 15 The Model Car Shop, 16 Scale Arts, 17 Hobby Shoppy.

-- LD-111 (15 Dec 2026, Rodrigo approved 17:40 UK): add KidBox (JP, JPY), Romu Romu (JP, JPY), Modellautos Dresden (DE, EUR) and Minicar FS (JP, JPY).
-- Grand Prix 21 was not approved and is not added.
-- Backup taken first: backup.market_sources_20261215_ld111 (16 rows, RLS on, no access for anon, authenticated or public).
create table backup.market_sources_20261215_ld111 as table public.market_sources;
alter table backup.market_sources_20261215_ld111 enable row level security;
revoke all on backup.market_sources_20261215_ld111 from anon, authenticated, public;

-- method must be one of api, shopify_json, feed, html, unknown: these shops are read from their public HTML pages, so html.
insert into public.market_sources (name, country, currency, kind, method, platform, base_url, terms_status, active, max_age_hours, delete_on_end, notes)
select v.name, v.country, v.currency, 'shop', 'html', v.platform, v.base_url, 'unknown', true, 48, false, v.notes
from (values
 ('KidBox','JP','JPY','shopserve','https://www.kidbox.co.jp','Added 15 Dec 2026 (Rodrigo approved 17:40). Public catalogue list pages read by tools/product_page_reader.py, once a day at 22:17 UTC, robots.txt honoured, 2 seconds between requests. Prices in JPY, converted to pounds at the ECB rate; the page marks converted prices. Sold out items are marked 完売 on the list. Terms read 15 Dec: no ban on automated access.'),
 ('Minicar FS','JP','JPY','makeshop','https://minicar-fs.jp','Added 15 Dec 2026 (Rodrigo approved 17:40). Public catalogue list pages read by tools/product_page_reader.py, once a day at 22:17 UTC, robots.txt honoured, 2 seconds between requests. Prices in JPY, converted to pounds at the ECB rate; the page marks converted prices. Terms read 15 Dec: no ban on automated access.'),
 ('Modellautos Dresden','DE','EUR','shopware5','https://modellautos-dresden.de','Added 15 Dec 2026 (Rodrigo approved 17:40). Public catalogue list and product pages read by tools/product_page_reader.py, once a day at 22:17 UTC, robots.txt honoured, 2 seconds between requests. Prices in EUR, converted to pounds at the ECB rate; the page marks converted prices. Terms read 15 Dec: no ban on automated access.'),
 ('Romu Romu','JP','JPY','shopserve','https://romu-romu.com','Added 15 Dec 2026 (Rodrigo approved 17:40). Public catalogue list pages read by tools/product_page_reader.py, once a day at 22:17 UTC, robots.txt honoured, 2 seconds between requests. Prices in JPY, converted to pounds at the ECB rate; the page marks converted prices. Terms read 15 Dec: no ban on automated access.')
) as v(name, country, currency, platform, base_url, notes)
where not exists (select 1 from public.market_sources m where m.name = v.name);
-- Result: ids 19 KidBox, 20 Romu Romu, 21 Modellautos Dresden, 22 Minicar FS (18 was used up by a first insert that the method check refused).

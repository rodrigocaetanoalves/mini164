# Global 1/64 diecast shops for myMINI164

Checked 24 Dec 2026 (America/New_York). Read-only: nothing was pushed, committed or changed in Supabase.

## Shops already in myMINI164

- **146 shop names are configured** in the readers on origin/main (0a29f95bd). 142 are read by the daily refresh; Gadsby's, Minicar Specials, Minifygram and The Diecast Store are configured but not read.
- p/prices.json (published 24 Dec 2026 02:46 UTC, 21:46 ET on 23 Dec) has 136 shops. SHOP_COUNTRY has 144 entries.
- Shops are **not stored in Supabase**. They are Python dicts in the repo:

| File | Symbol | Reader | Schema to register a shop |
|---|---|---|---|
| tools/refresh_prices.py | SHOPS | Shopify public /products.json, prices in GBP | "Shop Name": "host"  OR  "Shop Name": ("host", ["collection-handle", ...]) to read only those collections |
| tools/refresh_prices.py | FX_SHOPS | Shopify public /products.json in the shop's own currency, converted with the ECB rate | "Shop Name": ("host", "CUR")  OR  ("host", "CUR", ["collection-handle", ...]) |
| tools/refresh_prices.py | SHOP_COUNTRY | country tag written as cc in p/prices.json (Where to buy by country) | "Shop Name": "ISO 3166 alpha-2" |
| tools/refresh_prices.py | NAME_CHECKED | shops whose rows must pass the name check in tools/new_shop_check.py | set of shop names (new shops from Rodrigo's lists are added here) |
| tools/refresh_prices.py | NOT_FETCHED | shops listed but not read | "Shop Name": "reason" |
| tools/woo_reader.py | SHOPS | WooCommerce public Store API /wp-json/wc/store/v1/products | "Shop Name": ("host", "CUR", "CC") |
| tools/sitemap_reader.py | SHOPS | shops with no feed, read through their sitemap (only product URLs carrying one of our codes) | "Shop Name": dict(host=..., currency=..., country=..., keep=r"regex", cap=N) |
| tools/product_page_reader.py | SHOPS / LIVE | list-page readers for ShopServe, MakeShop, Shopware 5, PrestaShop | "Shop Name": dict(host=..., country=..., currency=..., platform=..., lists=[...], pages=N, cap=N); name must also be in LIVE |
| tools/page_only_reader.py | SHOPS / LIVE | page-only readers (Nuvemshop, Loja Integrada, Ecwid, ColorMe, custom) | "Shop Name": dict(host=..., country=..., currency=..., kind=..., cap=N, ...); name must also be in LIVE |
| tools/manual_prices.py | manual CSV lists | Gadsby's manual list | "Gadsby's": ("gadsbys_*.csv", search url) |
| tools/refresh_prices.py | Mach Run section | Mach Run WooCommerce category, hardcoded | mach-run.co.uk |
| p/prices.json | shops | published output, one entry per shop with cc, checked, in{code:[price,url]} | output only, not a registration point |
| tools/price_seed.json | seed links | older hand-collected product links, includes littlelucastoys.com, diecastmanshop.com, bigboytoysus.com, modelcars.com which are NOT configured as shops | shop or domain -> {code: url} |

Every new shop also needs its country in `SHOP_COUNTRY` in tools/refresh_prices.py, and shops from Rodrigo's lists are added to `NAME_CHECKED` so the name check runs.

Configured by reader: tools/refresh_prices.py: FX_SHOPS: 68, tools/page_only_reader.py: SHOPS/LIVE: 16, tools/sitemap_reader.py: SHOPS: 4, tools/refresh_prices.py: SHOPS: 22, tools/woo_reader.py: SHOPS: 28, tools/refresh_prices.py: NOT_FETCHED: 2, tools/product_page_reader.py: SHOPS/LIVE: 5, tools/refresh_prices.py: Mach Run section: 1.

## New shops verified

- **68 verified new shops**: 35 with a working Shopify or WooCommerce JSON feed, 33 directory-only (live, but no public JSON feed, so they need a page reader or stay as directory entries).
- Plus 4 live shops that earlier reviews already looked at and did not add (listed separately below).
- None of the verified shops is already configured (checked by normalised domain). None of their robots.txt files disallows the product feed for `*`.

| Region | Feed-ready | Directory-only | Previously reviewed |
|---|---|---|---|
| UK & Europe | 5 | 21 | 1 |
| North America | 16 | 4 | 0 |
| Asia-Pacific | 10 | 5 | 3 |
| Latin America / Other | 4 | 3 | 0 |
| Total | 35 | 33 | 4 |

Feed-ready split: 29 Shopify `/products.json`, 6 WooCommerce Store API.

## UK & Europe

**Feed-ready (can go straight into the price/sweep pipeline)**

| Shop | URL | Country | Currency | Feed | Sample brands | Notes |
|---|---|---|---|---|---|---|
| Slick-Shifts | https://slickshifts.co.uk/ | GB | GBP | shopify products.json | Mini GT, Kaido House, Greenlight | General model/hobby shop; Mini GT present but a minority of the catalogue (6 of first 250 products). |
| Banba Toys | https://banbatoys.ie/ | IE | EUR | shopify products.json | Mini GT, Kaido House, Hot Wheels | General toy shop with a Mini GT range; 1/64 is a minority. |
| Modelcars Passion | https://modelcars-passion.de/ | DE | EUR | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Tomica Limited Vintage, Street Weapon, PARA64, BBR, GCD | Strong 1/64 specialist (246 of first 250 are 1:64). |
| GearAndGo | https://gearandgo.cz/ | CZ | CZK | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Hot Wheels, Street Weapon, BBR | Strong 1/64 shop. CZK is published by the ECB. |
| Toy Finder | https://toyfinder.es/ | ES | EUR | woocommerce store api | Mini GT, Kaido House, Tarmac Works, Pop Race, Hot Wheels, BBR | Madrid Hot Wheels/Mini GT shop. WooCommerce Store API works; Mini GT search returned 19 listings. |

**Directory-only (live shop, no public JSON feed)**

| Shop | URL | Country | Currency | Platform | Sample brands | Notes |
|---|---|---|---|---|---|---|
| Minizee | https://minizee.de/ | DE | EUR | ecwid / website builder | Mini GT, Kaido House, Tarmac Works, Hot Wheels | German 1:64 specialist. No Shopify/Woo feed. |
| MRs Modellautos | https://mrs-modellautos.de/ | DE | EUR | Gambio | Mini GT, Kaido House, Tarmac Works, Sparky, BBR | German model car specialist with a Mini GT / TSM 1:64 category. |
| Modellisto | https://modellisto.at/ | AT | EUR | Joomla VirtueMart | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Sparky, Tomica Limited Vintage, Era Car, Street Weapon, BBR | Austrian 1:64 specialist, very broad brand range. |
| Sobre Rodas (miniat.pt) | https://miniat.pt/ | PT | EUR | prestashop | Mini GT, Kaido House, Tarmac Works, Pop Race, Hot Wheels, Tomica | Portuguese shop. |
| Hobby Sector | https://hobbysector.com/ | PT | EUR | prestashop | Mini GT, Tarmac Works, Inno64, Pop Race, Era Car, PARA64, BBR | Portuguese hobby shop. Homepage is empty over HTTP/1.1 but loads over HTTP/2 (curl). |
| Loja dos POP's | https://lojadospops.pt/ | PT | EUR | custom | Mini GT, Hot Wheels | Portuguese collectibles shop with a Mini GT brand page. |
| Coches de Metal | https://cochesdemetal.es/ | ES | EUR | prestashop | Mini GT, Tarmac Works, Pop Race, Hot Wheels, Greenlight | Spanish diecast shop. |
| Overnight Diecast Spain | https://overnight.es/ | ES | EUR | prestashop | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Tomica Limited Vintage, BBR | Spanish 1/64 diecast shop, broad brands. |
| The Diecast Company | https://diecastcompany.nl/ | NL | EUR | custom | Mini GT, Tarmac Works, Pop Race, XCarToys, Tomica Limited Vintage, Street Weapon, BBR, GCD | Dutch diecast shop, broad 1/64 brands. |
| Curbstone Models (modelauto.shop) | https://modelauto.shop/ | NL | EUR | ePages | Mini GT, Hot Wheels, Greenlight, BBR | Dutch model car shop. |
| DriftShop | https://driftshop.fr/ | FR | EUR | custom (Magento-like) | Tarmac Works, Mini GT | French official distributor for Mini GT and Tarmac Works. |
| AN Model Cars | https://anmodelcars.com/ | FR | EUR | prestashop | Tarmac Works, Tomica Limited Vintage, Ignition Model, BBR | French high-end miniature car shop. |
| La F1 del Modellismo | https://laf1delmodellismo.net/ | IT | EUR | woocommerce (Store API returns no Mini GT) | Mini GT, Tarmac Works, Greenlight | Italian shop. Store API answers but its product search for Mini GT returned 0, so treat as directory-only until checked. |
| Toys Planet | https://toys-planet.it/ | IT | EUR | prestashop | Mini GT, Tarmac Works, Pop Race, Era Car, PARA64, BBR | Italian model shop with a Mini GT 1/64 section. |
| Diecast.gr | https://diecast.gr/ | GR | EUR | prestashop | Mini GT, Tarmac Works, Pop Race, Era Car, CM Model, Street Weapon, BBR | Greek diecast shop. Different from Diecast64 (diecast64.gr), already configured. |
| Skala64 | https://skala64.pl/ | PL | PLN | Sky-Shop | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Era Car, Street Weapon, BBR, GCD | Polish 1:64 specialist. |
| MR64 | https://mr64.com.pl/ | PL | PLN | Shoper | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, CM Model, BBR | Polish collectible model shop. |
| Mini GT CZ | https://minigt.cz/ | CZ | CZK | prestashop | Mini GT, Kaido House, Tarmac Works, BBR | Czech official Mini GT distribution shop. |
| Czech Auto Legends | https://czechautolegends.cz/ | CZ | CZK | prestashop | Mini GT, Kaido House, BBR | Czech model shop. |
| Svět Autíček | https://svetauticek.cz/ | CZ | CZK | custom | Mini GT, Tarmac Works, Pop Race, Hot Wheels | Czech model car shop. |
| Raceland | https://raceland.eu/ | DE | EUR | shopware | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, XCarToys, Street Weapon, BBR | Listed on 20 Dec as no public product list. |

## North America

**Feed-ready (can go straight into the price/sweep pipeline)**

| Shop | URL | Country | Currency | Feed | Sample brands | Notes |
|---|---|---|---|---|---|---|
| GP Mini Auto | https://gpminiauto.com/ | US | USD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Hot Wheels, BBR | Mini GT focused (132 of first 187 products are Mini GT). |
| Diecastmanshop | https://diecastmanshop.com/ | US | USD | shopify products.json | Mini GT, Kaido House, Inno64, Pop Race, Hot Wheels, Greenlight, Auto World, GCD | Mostly Hot Wheels plus Mini GT, Kaido House, Inno64. Links already in tools/price_seed.json, not configured. |
| Karson Diecast Co. | https://karsondiecast.com/ | US | USD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Greenlight, Auto World, Era Car | Mixed scales; carries Mini GT, Kaido House, Greenlight 1/64. |
| DiecastTalk Shop | https://shopdiecasttalk.com/ | US | USD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, XCarToys, CM Model, BBR, GCD | All first 250 products are 1:64. |
| Foundry Diecast | https://foundrydiecast.com/ | US | USD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, XCarToys, CM Model, BBR, GCD | Strong 1/64 specialist. |
| ModelCars.com | https://modelcars.com/ | US | USD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Pop Race, CM Model, BBR | Mixed scales, good 1/64 range. Links already in tools/price_seed.json, not configured. |
| Big Boy Toys | https://bigboytoysus.com/ | US | USD | shopify products.json | Tarmac Works, Inno64, Pop Race | Small catalogue (88 products), strong on Pop Race, Tarmac Works, Inno64. Links already in tools/price_seed.json, not configured. |
| DP Die Cast Store | https://dpdiecaststore.com/ | US | USD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Pop Race, Hot Wheels | 1/64 diecast store. |
| Passion Diecast | https://passiondiecast.com/ | CA | CAD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Greenlight, Auto World, BBR | Canadian shop, mixed scales, Mini GT and Greenlight 1/64. |
| Toronto Motorsports | https://tomotorsports.com/ | CA | CAD | shopify products.json | Mini GT, BBR | Motorsport model shop; Mini GT 1:64 section. |
| Rhyno's Die Cast Canada | https://rhynos-die-cast.ca/ | CA | CAD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Hot Wheels | Canadian 1/64 shop. |
| Hanz Driven | https://hanzdriven.com/ | CA | CAD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Sparky, PARA64, BBR, GCD | Strong 1/64 shop. |
| CarBro MC | https://carbromc.com/ | CA | CAD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, CM Model, Street Weapon, BBR, GCD | Strong 1/64 shop (244 of first 250 are 1:64). |
| BT Diecast | https://btdiecast.com/ | US | USD | woocommerce store api | Mini GT, Kaido House, Tarmac Works, Pop Race | Irwindale, California (shop About page / business listings). WooCommerce Store API works. |
| Pablo's Diecast Garage | https://pablosdiecastgarage.com/ | US | USD | woocommerce store api | Mini GT, Tarmac Works, Pop Race, Street Weapon | Texas (site title). WooCommerce Store API works. Also sells display cases. |
| Five Diecast | https://fivediecast.com/ | US | USD | woocommerce store api | Mini GT, Kaido House, BBR, Sparky | US (phone +1 321). Mixed scales, Mini GT and Sparky 1/64. WooCommerce Store API works. |

**Directory-only (live shop, no public JSON feed)**

| Shop | URL | Country | Currency | Platform | Sample brands | Notes |
|---|---|---|---|---|---|---|
| Diecast Garage | https://shopdiecastgarage.com/ | US | USD | Wix | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Greenlight, GCD | US 1:64 shop on Wix. |
| LiveCarModel | https://livecarmodel.com/ | US | USD | bigcommerce | Mini GT, Tarmac Works, Pop Race, Greenlight, BBR | US diecast shop on BigCommerce. |
| Diecast Direct | https://diecastdirect.com/ | US | USD | custom | Mini GT, Kaido House, Tarmac Works, Pop Race, Greenlight, BBR, GCD | US diecast retailer. Listed on 20 Dec as having no public product list. |
| House64 Toronto | https://house64toronto.com/ | CA | CAD | Wix | Mini GT, Kaido House, Tarmac Works, Inno64 | Toronto diecast shop and diorama maker. |

## Asia-Pacific

**Feed-ready (can go straight into the price/sweep pipeline)**

| Shop | URL | Country | Currency | Feed | Sample brands | Notes |
|---|---|---|---|---|---|---|
| Little Luca's Toys | https://littlelucastoys.com/ | AU | AUD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Hot Wheels, CM Model, Street Weapon, BBR, GCD | Strong 1/64 specialist (237 of first 250 products are 1:64). Shopify meta.json says country AU, currency AUD. Product links already appear in tools/price_seed.json, but the shop is not configured in any reader. |
| All Gassed Up Diecast | https://allgassedupdiecast.com/ | AU | AUD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Sparky, Hot Wheels | Australian 1/64 shop. |
| Hung Hing Toys | https://hunghingtoys.com/ | HK | HKD | shopify products.json | Pop Race, BBR, Mini GT | Hong Kong toy shop (Wan Chai); Pop Race and BBR 1/64. Smaller 1/64 range. |
| Diecast Toyz SG | https://diecasttoyzsg.com/ | SG | SGD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Hobby Japan, BBR, GCD | Strong 1/64 specialist. Separate shop from Diecast Toyz Australia (diecasttoyz.com.au), which is already configured. |
| House of Cars Singapore | https://houseofcars-singapore.com/ | SG | SGD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Sparky, Hot Wheels | Separate from House of Cars Virginia and House of Diecast Cars (US), already configured. |
| Dazas Diecast | https://dazasdiecast.co.nz/ | NZ | NZD | shopify products.json | Mini GT, Kaido House, PARA64 | NZ diecast shop. |
| Hobbiestock Collectibles | https://hobbiestock.com/ | PH | PHP | shopify products.json | Mini GT, Kaido House, Inno64 | Philippine collectibles shop with Mini GT and Kaido House. |
| Southern Diecast | https://southerndiecast.net.au/ | AU | AUD | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, Hot Wheels | Australian 1/64 shop. |
| Limited24 Store (極致模型) | https://limited24-store.com.tw/ | TW | TWD | woocommerce store api | Mini GT, Kaido House | New Taipei. WooCommerce Store API works. TWD is NOT published by the ECB; the 20 Dec review left out Taiwan-dollar shops for that reason. |
| The Toy Collector | https://thetoycollector.co.nz/ | NZ | NZD | woocommerce store api | Mini GT, Inno64 | NZ shop, mixed scales. WooCommerce Store API works; Mini GT search returned 6. |

**Directory-only (live shop, no public JSON feed)**

| Shop | URL | Country | Currency | Platform | Sample brands | Notes |
|---|---|---|---|---|---|---|
| Tiny | https://tiny.com.hk/ | HK | HKD | custom | Mini GT, Inno64, Pop Race, Sparky, XCarToys, PARA64, BBR | Hong Kong maker and shop. Listed on 20 Dec as no public product list. |
| Toy Street HK | https://toystreethk.com/ | HK | HKD | custom | Mini GT, Tarmac Works, Inno64, Pop Race, Era Car | Hong Kong diecast shop (Yuen Long). |
| Jia Toys (小賈斯汀的模型玩具社) | https://jiatoys.easy.co/ | TW | TWD | EasyStore | Mini GT, Tarmac Works, Pop Race, BBR | Taiwan model toy shop. TWD not in ECB rates. |
| Hobby Station | https://hobbystation.co.nz/ | NZ | NZD | bigcommerce | Mini GT, Tarmac Works, Inno64, Pop Race, PARA64, BBR | NZ hobby shop. |
| Gift2kids | https://gift2kids.co.th/ | TH | THB | custom | Mini GT, Tarmac Works, Inno64, Tomica | Thai diecast shop. |

## Latin America / Other

**Feed-ready (can go straight into the price/sweep pipeline)**

| Shop | URL | Country | Currency | Feed | Sample brands | Notes |
|---|---|---|---|---|---|---|
| Grail27 | https://grail27.com/ | AE | AED | shopify products.json | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, PARA64, BBR, GCD | Dubai 1/64 shop. AED is NOT published by the ECB; the 20 Dec review left out shops priced in dirhams for that reason. Feed works, but prices cannot be converted with the current rate source. |
| GP Models | https://gpmodels.co.za/ | ZA | ZAR | shopify products.json | Mini GT, Kaido House | General hobby shop (Boksburg) with a Mini GT range. |
| Minimodels | https://mini64.myshopify.com/ | CN | USD | shopify products.json | Mini GT, Tarmac Works, Inno64, Pop Race, XCarToys, CM Model, PARA64, BBR, GCD | minimodel64.com redirects here. Shopify meta.json says country CN, currency USD. Many listings are PreSale. |
| Cocoland Toys | https://cocolandtoys.com/ | IN | INR | shopify products.json | Mini GT, Kaido House, Hot Wheels, BBR | Indian toy shop with a Mini GT range; mixed toys. |

**Directory-only (live shop, no public JSON feed)**

| Shop | URL | Country | Currency | Platform | Sample brands | Notes |
|---|---|---|---|---|---|---|
| Verdi Miniaturas | https://verdiminiaturas.com.br/ | BR | BRL | nuvemshop | Mini GT, Kaido House, Tarmac Works, BBR, GCD | Brazilian shop on Nuvemshop, which the page-only reader already supports (kind nuvem). |
| Casa do Colecionador CWB | https://casadocolecionadorcwb.com.br/ | BR | BRL | nuvemshop | Mini GT, Kaido House, Hot Wheels | Brazilian shop on Nuvemshop (supported by the page-only reader). |
| Minidiecast | https://minidiecast.cl/ | CL | CLP | jumpseller | Mini GT, Kaido House, Tarmac Works, Inno64, Pop Race, CM Model, PARA64, BBR, GCD | Chilean 1:64 shop. CLP not in ECB rates. |

## Live, but already reviewed earlier and not added

| Shop | URL | Country | Currency | Feed | Notes |
|---|---|---|---|---|---|
| GTZ Diecast | https://gtzdiecast.com/ | HK | USD | shopify products.json | PREVIOUSLY REVIEWED 15 Dec 2026 (handover/world_shops_asia): flagged for Rodrigo's call, 29 Mini GT but only 4 new cars then. Not configured. meta.json country US, earlier probe recorded HK. |
| Network Shuttle | https://networkshuttle.com/ | HK | USD | shopify products.json | PREVIOUSLY REVIEWED 15 Dec 2026: flagged for Rodrigo's call (terms carry the standard Shopify scraping clause), 233 new cars then. Not configured. |
| Diecast Grail | https://diecastgrail.com/ | HK | USD | woocommerce store api | PREVIOUSLY REVIEWED 15 Dec 2026: conditional, Rodrigo's call (terms limit excessive scraping), 80 new cars then. WooCommerce reader now exists. Not configured. |
| Little Bolide | https://littlebolide.com/ | FR | EUR | woocommerce store api | PREVIOUSLY REVIEWED 20 Dec 2026: not added because its WooCommerce list timed out page after page. Store API answers now (Mini GT search returned 100), but the timeout risk remains. |

## Caveats

- Grail27 (AED) and Limited24 Store (TWD) have working feeds, but the ECB does not publish AED or TWD rates, and the 20 Dec review left such shops out for that reason.
- Currency and country for Shopify shops come from each shop's own /meta.json. WooCommerce currency comes from the Store API. Directory-only currency is inferred from the country.
- Some shops answered Python's HTTP/1.1 request with an empty page but loaded normally with curl over HTTP/2 (Hobby Sector, Coches de Metal, Mini GT CZ and others). They were checked with curl.
- Blocked and left alone: tpi-modellauto.ch (403), carmod.pl and markas.my (Cloudflare challenge).
- Switzerland: no Swiss 1/64 shop could be verified. tpi-modellauto.ch returned 403.
- Japan: no new Japanese shop with a public feed was verified. Gulliver did not answer.
- Brand samples come from the homepage and the first 100 to 250 products of the feed, so a brand missing from the sample may still be stocked.

## Excluded candidates

- tpi-modellauto.ch: HTTP 403, blocked
- carmod.pl: HTTP 403 Cloudflare challenge, blocked
- markas.my: HTTP 403 Cloudflare challenge, blocked
- smallcars.pl: domain parked (Aftermarket.eu)
- smallcars.sk: domain now redirects to an unrelated site
- smallcars.cz: redirects to modelcarworld.com
- formulaminis.com: parked (redirects to /lander)
- gulliver-inc.com: did not answer (connection failed)
- ehobbyshop.com.tw: did not answer properly (HTTP 202 / connection broken)
- boutique.mininches.com: did not answer
- albminis.com: did not answer
- tinycarhaven.com: did not answer
- minimundodiecast.com: did not answer
- godzminiaturas.com: did not answer
- collectionhousee.com: did not answer
- premiumdiecast.com: classifieds / collector marketplace, not a retail shop
- syntaxdiecast.com: news and price site, not a shop
- 164custom.com: collector list site, not a shop
- miniatuurauto.be: model car news site, not a shop
- mininches.com: blog; boutique host did not answer
- letzshop.lu: marketplace of local shops
- carmodel.com: price guide / catalogue, not a shop
- gridwalk.co.uk: NASCAR merchandise shop, no target 1/64 brands
- thetoybarn.co.uk: general toy shop, BigCommerce, no useful 1/64 range seen
- cartima-modelcars.de: no 1/64 brands seen on homepage
- shop.autohaus-graupner.de: car dealer shop, minor Mini GT range
- 1001hobbies.es: general hobby shop
- mijnspeeleiland.nl: general toy shop
- bpsracing.com: motorsport parts shop
- okini.land: no 1/64 brands seen
- peckamodel.cz: general model kit shop
- munclemikes.com: mostly Bachmann trains; Mini GT minor
- 99diecast.com: mostly Hot Wheels mainline, few 1/64 specialist brands
- globaldiecastdirect.com: Hot Wheels / Tomica, few target brands
- bigdtoys.com: Hot Wheels focused
- toykingdom.com.ph: general toy chain
- hobbyshop.mx: tabletop games shop
- boystoysshop.co.za: general outdoor/toy shop
- jixhobbies.co.za: previously left out (whole large list for few cars); general hobby shop
- moonroadhk.com: card/anime store
- otakume.com: anime/hobby store, few 1/64
- orilliadiecast.com: Hot Wheels focused, custom platform
- tsurumai-hobby.jp: plastic model shop
- hs-tamtam.co.jp: general hobby shop
- ig-model.online: maker's own ignition model / Hobby Japan shop, few target brands
- orangeboxminiaturas.com.br: previously reviewed 23 Dec: hides selling price (Pix figure), not added
- evsminis.com: no 1/64 brands seen
- glcollect.com: Greenlight brand site
- orangetrackdiecast.com: Hot Wheels blog/shop
- themodelhubhk.com: no content seen
- poprace-store.com: brand store, platform unclear, not verified as retailer feed
- ck-modelcars.de: previously reviewed, needs own reader
- bayhobbies.co.nz: small Mini GT range, BigCommerce
- rcimportstore.com: Wix shop, directory candidate not fully checked

## Recommended next step

1. Open a branch from main and add the feed-ready shops: Shopify shops in pounds go in `SHOPS`, Shopify shops in other currencies in `FX_SHOPS` as (host, currency), WooCommerce shops in `woo_reader.SHOPS` as (host, currency, country). Add each name to `SHOP_COUNTRY` and `NAME_CHECKED`.
2. Do a trial read with the existing rules (robots.txt first, 2 seconds between requests, name check, 20+ of our cars in stock) and record the result in a handover note.
3. Ask Rodrigo about Grail27 and Limited24 (no ECB rate), Minimodels (country CN, many PreSale listings), and the four previously reviewed shops.
4. Open the PR for Claude Code review. Do not deploy.
5. After approval, sweep the new feeds for models missing from the catalogue, the same way as the earlier missing-models sweep, and send Claude the missing models collected so far.
6. Directory-only shops can be listed for collectors now, but pricing them needs page readers (PrestaShop, Nuvemshop, Sky-Shop, Shoper, Wix, BigCommerce, VirtueMart, Gambio, ePages). The two Brazilian Nuvemshop shops could use the existing `nuvem` reader.

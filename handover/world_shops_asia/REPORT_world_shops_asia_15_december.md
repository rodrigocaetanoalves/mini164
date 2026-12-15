# World shops trial, India, Brazil, Malaysia, Hong Kong, China, Japan, 15 December 2026

Trial only. Nothing was added to market_sources, p/prices.json, the workflow, index.html or main. Branch asia-shops-trial. Scripts: handover/world_shops_asia/probeA.py (robots, platform, terms) and probeB.py (crawl and match with tools/refresh_prices.py read_shop, tools/brand_matcher.py, tools/listing_tags.py and the vendor and brand clash check). Tomica stays off in the brand matcher. Run on the box, 15 December 2026.

Rules kept: robots.txt read first, 2 seconds between requests to one shop, public product lists only, one read per shop (pages cached under /workspace/world-shops-asia/cache), no marketplaces, no trade or members prices, doubtful matches dropped, damaged, opened, set and chase listings tagged and kept apart from the normal price. Shopify shops read through products.json (up to 40 pages of 250). WooCommerce shops read through the public Store API (100 a page). Prices stay in each shop's own currency; the app converts at the ECB rate as it does for Driven By and Hobbyco.

Cars matched = confident catalogue cars listed, in stock or not. New cars covered = cars in stock as a normal listing that have no in-stock price from any current shop (baseline: p/prices.json on main, 4bba0dac4). Price check: where a car is also priced by another shop, the new shops' prices in pounds sit at 0.87 to 1.02 of the cheapest current price, except Diecast Grail (1.27, US dollars) and MG Minis (1.16), so the currencies are right.

## Totals
- Shops probed: 44 candidates (Dream Toys and HobbyDigi re-checked, both stay out). 16 read in full. 28 not read: 5 marketplaces or refused sites are out, the others have no product list these tools can read or could not be reached (see below).
- Read: 16 shops, 24,422 products, 1,443 cars matched, 1,384 in stock as normal listings.
- New cars covered: 947 across all 16 shops (union). 621 from the three clean-terms Shopify shops I recommend (The Model Car Shop, Scale Arts, Hobby Shoppy): Solido 115, Hobby Japan 77, Ignition Model 65, PARA64 48, GCD 32, Spark 23, Kyosho 21, IXO Models 19, Time Micro 19, KK Scale 16. Network Shuttle (flagged) adds 233 more, Diecast Grail and MG Minis add the rest.
- Mini GT: small gain. MG Minis (BR) lists 131 Mini GT cars with 13 not priced anywhere today, Diecast Grail 55 with 10 new, GTZ 29 with none new. Tarmac Works: 2 new (MG Minis).
- Tomica rows (24 at Network Shuttle) matched by SKU, not by the brand matcher; check them before any go live.

## Recommended to add (Rodrigo's yes needed)
1. The Model Car Shop (Malaysia, MYR, themodelcarshop.co): 250 new cars.
2. Scale Arts (India, INR, scalearts.in): 275 new cars.
3. Hobby Shoppy (India, INR, www.hobbyshoppy.in): 100 new cars.
These three are Shopify, terms read with no ban, and run through the existing FX_SHOPS pattern with SHOP_COUNTRY MY, IN, IN.
Rodrigo's call (terms carry the standard Shopify clause "spider, crawl, or scrape", like Mini Toy Sensei and PK Diecast, already live): Network Shuttle (HK, USD, 233 new cars).
Conditional: Diecast Grail (HK, USD, terms ban "automated systems to excessively scrape", a once a day read is not excessive but it is Rodrigo's call) and MG Minis (BR, BRL, no terms page found, 131 Mini GT cars). Both are WooCommerce, which refresh_prices.py cannot read yet (it builds product links as /products/handle). A small WooCommerce reader with the permalink URLs would be needed first.

### India

| Shop | Currency | Terms | Products read | Cars matched | In stock, normal | New cars covered | Verdict |
|---|---|---|---|---|---|---|---|
| Scale Arts (scalearts.in) | INR | clean, own terms read, no scraping clause | 7721 | 295 | 294 | 275 | add |
| Hobby Shoppy (hobbyshoppy.in) | INR | clean, terms read | 2633 | 146 | 141 | 100 | add |
| Cocoland Toys (cocolandtoys.com) | INR | clean, terms read | 2859 | 6 | 6 | 0 | passes, 6 cars and no new ones, not worth adding yet |
| Miniature Store (miniaturestore.shop) | INR | clean, terms read | 620 | 0 | 0 | 0 | passes, no cars matched |
| Toykoo (toykoo.in) | INR | clean, terms read | 149 | 0 | 0 | 0 | passes, no cars matched |
| Hobby Toys (hobbytoys.co) | INR | standard Shopify clause (spider, crawl or scrape) | 384 | 0 | 0 | 0 | flagged, no cars matched, leave out |
| The Peppy Store (thepeppystore.in) | INR | standard Shopify clause | 2971 | 22 | 0 | 0 | flagged, 22 cars but none in stock as a normal listing, leave out |
| Harla Hot Wheels Diecast (harlahotwheelsdiecast.com) | INR | terms page not found, robots allows | 111 | 0 | 0 | 0 | no cars matched, leave out |
| Miniature Toy Shop (miniaturetoyshop.com) | INR | clean, terms read | 634 | 0 | 0 | 0 | no cars matched (no SKUs), leave out |
| Total India | | | 18082 | 469 | 441 | 374 new (union) | |

New cars by brand: Solido 111, PARA64 48, GCD 32, Kyosho 21, IXO Models 19, KK Scale 16, Time Micro 13, Greenlight 11

### Brazil

| Shop | Currency | Terms | Products read | Cars matched | In stock, normal | New cars covered | Verdict |
|---|---|---|---|---|---|---|---|
| MG Minis (mgminis.com) | BRL | terms page not found, robots allows | 292 | 149 | 149 | 18 | conditional: 131 Mini GT cars, 13 new. Needs a WooCommerce reader |
| Mac Toys (mactoys.com.br) | BRL | terms page not found (privacy page only), robots allows | 40 | 0 | 0 | 0 | no cars matched, leave out |
| Total Brazil | | | 332 | 149 | 149 | 18 new (union) | |

New cars by brand: Mini GT 13, BBR 3, Tarmac Works 2

### Malaysia

| Shop | Currency | Terms | Products read | Cars matched | In stock, normal | New cars covered | Verdict |
|---|---|---|---|---|---|---|---|
| The Model Car Shop (themodelcarshop.co) | MYR | clean, terms read | 1239 | 382 | 378 | 250 | add |
| Total Malaysia | | | 1239 | 382 | 378 | 250 new (union) | |

New cars by brand: Hobby Japan 77, Ignition Model 65, Spark 22, Micro Turbo 11, Pop Race 10, Inno64 9, Make Up 6, Time Micro 6

### Hong Kong

| Shop | Currency | Terms | Products read | Cars matched | In stock, normal | New cars covered | Verdict |
|---|---|---|---|---|---|---|---|
| Network Shuttle (networkshuttle.com) | USD | standard Shopify clause | 3466 | 257 | 257 | 233 | flagged, Rodrigo's call: 233 new cars |
| GTZ Diecast (gtzdiecast.com) | USD | standard Shopify clause | 459 | 33 | 32 | 4 | flagged, Rodrigo's call: 29 Mini GT cars but only 4 new |
| Diecast Grail (diecastgrail.com) | USD | limited: bans using automated systems to excessively scrape | 763 | 150 | 124 | 80 | conditional, Rodrigo's call: 80 new cars incl 10 Mini GT. Needs a WooCommerce reader |
| Moonroad (moonroadhk.com) | HKD | clean, terms read | 81 | 3 | 3 | 0 | passes, a card store with 3 cars, not worth adding |
| Total Hong Kong | | | 4769 | 443 | 416 | 316 new (union) | |

New cars by brand: AUTOart 89, Model 1 37, Hot Wheels 25, Tomica 24, Ignition Model 17, Diecast Masters 16, Almost Real 12, MotorHelix 11


## Shops probed but not read in this trial
Public pages only (no products.json, no Store API). The product-page reader job can take these. Robots.txt allowed the whole site unless stated.

| Country | Shop | Platform | Robots | Terms | Note |
|---|---|---|---|---|---|
| India | thediecaststore.in | custom, product list at /catalog | allows | clean | page reader |
| India | minifygram.com | custom | allows | clean | page reader |
| India | dreamdiecast.in | custom, /products | allows | clean | page reader |
| India | 1isto64.com | custom, /collections | allows | clean | page reader |
| India | ogmini.com | custom with product sitemap (api/sitemap-products.xml) | allows | clean | page reader |
| India | karzanddolls.com | public pages | no robots.txt (404) | clean | page reader |
| Brazil | omundodasminis.com.br | Nuvemshop | allows | not found | page reader |
| Brazil | artminis.com.br | public pages | allows | not found | page reader |
| Brazil | tarmacbrasil.com.br | public pages | no robots.txt (404) | not found | page reader, owner of Tarmac Works Brazil |
| Brazil | orangeboxminiaturas.com.br | unknown | cannot connect (TLS handshake fails from the box) | not read | not probed |
| Brazil | paulodavenda.com.br | unknown | cannot connect (TLS handshake fails) | not read | not probed |
| Malaysia | my64.com.my | public pages (ASP) | allows | standard clause (spider, crawl, scrape) | flagged, page reader |
| Malaysia | dailydiecast.shop | public pages, product sitemap | allows | clean | page reader |
| Malaysia | markas.my | Cloudflare challenge (403) | 403 | not read | left out, no browser tried |
| Malaysia | tinycarhaven.com | unknown | cannot connect (TLS handshake fails) | not read | not probed |
| Malaysia | hobbydigi.com/my | Magento | allows | earlier ban stands (no access by automated means); product list returns 403 | left out |
| Hong Kong | toystreethk.com | public pages | allows | not found | page reader |
| Hong Kong | The Model Hub (themodelhubhk.com) | public pages, products.json 403 | allows | clean | page reader |
| Hong Kong | Dream Toys (dreamtoys.com.hk) | Shopline | allows, crawl delay 5 | ban: clause 9.3 forbids copying the content without written consent | left out |
| Hong Kong | HobbyDigi (hobbydigi.com) | Magento | allows | earlier ban stands; product list 403 | left out |
| Japan | www.1999.co.jp (Hobby Search) | custom | allows | not read | left out: Cloudflare challenge (403) on the home page |
| Japan | hs-tamtam.co.jp | public pages | allows | content may not be copied or reused without permission (copyright clause) | flagged |
| Japan | store-starhobby.com | Colorme | allows | not found | page reader |
| Japan | kidbox.co.jp | public pages | no robots.txt (404) | not found | page reader |
| Japan | tarmac-shop.com | Makeshop | no robots.txt (404) | policy pages read, no ban | page reader |
| Japan | ig-model.com | shop-pro | allows | not found | page reader, yen |
| China | carloverdiecast.com | unknown | no robots.txt (404), the site does not answer from the box | not read | left out |
| China | carloverdiecast.cn | unknown | cannot connect (TLS handshake fails) | not read | left out |

Left out as marketplaces: Mercado Livre, Carousell, Taobao, Tmall, JD. rcMart is out because its robots.txt refuses.

## Notes
- Miniature Toy Shop answered 403 on its first read and 200 on the retry. Every other shop was read once and cached.
- Japan, China and most of Brazil and India are not covered by the product lists the tools can read. The product-page reader job is the route for those, so no Japanese shop is priced yet.
- To add a shop later, follow commit 0ec65a263: one line in FX_SHOPS with the host and currency, the name in SHOP_COUNTRY and WORLD_BRAND_CHECK.
- Raw results: handover/world_shops_asia/results_read_shops.json (per shop counts and the new car codes) and probeA_results.json (robots, platform, terms verdicts).

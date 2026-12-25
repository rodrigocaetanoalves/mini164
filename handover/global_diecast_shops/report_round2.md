# myMINI164 diecast shops: round 2 (all scales, no cap per country)

Generated 25 Dec 2026 (Europe/London). Research only: nothing was committed, pushed or written to Supabase. All files are in /tmp/global_diecast_shops/.

## Summary

- **135 new shops verified in round 2**: 61 with a working Shopify, WooCommerce or Haravan JSON feed, and 74 directory-only (live, but no public JSON feed we can use).
- 22 of these are Models118 country storefronts (one Polish operator, local language and currency per country).
- Round 1 found 68 new shops. Rounds 1 and 2 together add 203 shops.
- **55 countries** now have at least one shop (existing + round 1 + round 2). **37** have 3 or more; **18** still have fewer than 3.
- No round 2 shop duplicates an existing or round 1 shop (checked by domain).
- Scope followed Rodrigo's notes: all scales, not just 1:64, and no cap of 3-4 per country.

## Country coverage

| Country | Existing | Round 1 | Round 2 | Total | 3+ |
|---|---|---|---|---|---|
| US | 13 | 14 | 7 | 34 | yes |
| GB | 31 | 1 | 0 | 32 | yes |
| IN | 28 | 1 | 1 | 30 | yes |
| BR | 10 | 2 | 5 | 17 | yes |
| CA | 8 | 6 | 2 | 16 | yes |
| AU | 6 | 3 | 5 | 14 | yes |
| DE | 7 | 4 | 3 | 14 | yes |
| FR | 0 | 2 | 8 | 10 | yes |
| CZ | 0 | 4 | 5 | 9 | yes |
| ES | 3 | 3 | 3 | 9 | yes |
| HK | 4 | 3 | 2 | 9 | yes |
| NZ | 3 | 3 | 3 | 9 | yes |
| PL | 2 | 2 | 5 | 9 | yes |
| IT | 4 | 2 | 2 | 8 | yes |
| HU | 0 | 0 | 7 | 7 | yes |
| JP | 4 | 0 | 3 | 7 | yes |
| PT | 3 | 3 | 1 | 7 | yes |
| CL | 0 | 1 | 5 | 6 | yes |
| MX | 1 | 0 | 5 | 6 | yes |
| VN | 0 | 0 | 6 | 6 | yes |
| ZA | 4 | 1 | 1 | 6 | yes |
| BE | 1 | 0 | 4 | 5 | yes |
| NL | 2 | 2 | 1 | 5 | yes |
| RO | 1 | 0 | 4 | 5 | yes |
| DK | 1 | 0 | 3 | 4 | yes |
| GR | 1 | 1 | 2 | 4 | yes |
| SG | 2 | 2 | 0 | 4 | yes |
| AT | 1 | 1 | 1 | 3 | yes |
| CH | 0 | 0 | 3 | 3 | yes |
| FI | 0 | 0 | 3 | 3 | yes |
| ID | 1 | 0 | 2 | 3 | yes |
| IE | 1 | 1 | 1 | 3 | yes |
| LT | 1 | 0 | 2 | 3 | yes |
| MY | 1 | 0 | 2 | 3 | yes |
| SE | 0 | 0 | 3 | 3 | yes |
| TR | 0 | 0 | 3 | 3 | yes |
| TW | 0 | 2 | 1 | 3 | yes |
| AE | 0 | 1 | 1 | 2 | no |
| BG | 0 | 0 | 2 | 2 | no |
| EE | 0 | 0 | 2 | 2 | no |
| LV | 0 | 0 | 2 | 2 | no |
| PE | 0 | 0 | 2 | 2 | no |
| PH | 1 | 1 | 0 | 2 | no |
| SK | 0 | 0 | 2 | 2 | no |
| TH | 0 | 1 | 1 | 2 | no |
| UA | 0 | 0 | 2 | 2 | no |
| AR | 0 | 0 | 1 | 1 | no |
| CN | 0 | 1 | 0 | 1 | no |
| CO | 0 | 0 | 1 | 1 | no |
| LU | 0 | 0 | 1 | 1 | no |
| NO | 1 | 0 | 0 | 1 | no |
| RS | 0 | 0 | 1 | 1 | no |
| SA | 0 | 0 | 1 | 1 | no |
| SI | 0 | 0 | 1 | 1 | no |
| UY | 0 | 0 | 1 | 1 | no |

Round 1 counts leave out the 4 live shops that earlier reviews looked at and did not add (GTZ Diecast, Network Shuttle, Diecast Grail, Little Bolide).

Still under 3: AE (2), BG (2), EE (2), LV (2), PE (2), PH (2), SK (2), TH (2), UA (2), AR (1), CN (1), CO (1), LU (1), NO (1), RS (1), SA (1), SI (1), UY (1). South Korea had candidates, but they sit behind a Cafe24 bot challenge, so none were verified. No shop was verified for Israel, Croatia or Norway beyond the one existing Norwegian shop.

## Feed-ready shops

| Shop | Domain | Country | Currency | Platform | Scales seen | Notes |
|---|---|---|---|---|---|---|
| Dturman | dturman.com | AE | AED | shopify | 1:12, 1:18, 1:43, 1:64 | Dubai, luxury 1:18 plus Hot Wheels 1:64. AED has no ECB rate, same open question as Grail27. |
| Models118 AT | models118.at | AT | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Jays Models | jaysmodels.com.au | AU | AUD | woocommerce | 1:18, 1:50, 1:64 | Melbourne. Diecast including 1:18 and 1:50 trucks. |
| Prestige Model Cars | prestigemodelcars.com | AU | AUD | shopify | 1:18, 1:43 | Melbourne. Mostly 1:18. |
| Redline Diecast | redlinediecast.com.au | AU | AUD | shopify | 1:64 | Mostly Hot Wheels, with Mini GT and Kaido House. |
| Models118 BE | models118.be | BE | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Beepdiecast | beepdiecast.com | BG | EUR | woocommerce | 1:18, 1:24, 1:43, 1:64 | Sofia. |
| Models118 BG | models118.bg | BG | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Model Cars Canada | modelcarscanada.com | CA | CAD | shopify | 1:18 | Mississauga. 1:18 specialist. |
| Racing Model Shop | racingmodelshop.com | CA | CAD | shopify | 1:18, 1:43 | Pointe-Claire. F1 models 1:43/1:18. |
| Vroomi | vroomimodels.com | CH | EUR | shopify | 1:18, 1:43 | Stabio, Switzerland; sells in EUR. Marketplace-style. |
| modelcarshop.ch | modelcarshop.ch | CH | CHF | shopify | 1:18 | 1:18 specialist. |
| Diecast Garage Chile | diecastgaragechile.cl | CL | CLP | shopify | 1:64 | CLP has no ECB rate. |
| Models118 CZ | models118.cz | CZ | CZK | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Models118 DE | models118.de | DE | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Models118 DK | models118.dk | DK | DKK | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Models118 EE | models118.ee | EE | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Mudelautod.ee | mudelautod.ee | EE | EUR | woocommerce | 1:18, 1:24, 1:43, 1:64 | Estonian model car shop, all scales. |
| Models118 ES | models118.es | ES | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Models118 FI | models118.fi | FI | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Les Miniatures | lesminiatures.com | FR | EUR | woocommerce | 1:18, 1:24, 1:43, 1:64 | Listed in the Mini PDLV directory of French miniature shops. |
| Minicarweb | minicarweb.fr | FR | EUR | woocommerce | 1:43 | 1:43 specialist. |
| Modelkars | modelkars.com | FR | EUR | woocommerce | 1:18 | 1:18 specialist. |
| Models118 FR | models118.fr | FR | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Models118 GR | models118.gr | GR | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| AUTOart Models Shop Hong Kong | autoartmodelsshop.myshopify.com | HK | HKD | shopify | 1:18, 1:43, 1:64 | AUTOart brand shop on myshopify.com. |
| Models118 HU | models118.hu | HU | HUF | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Mini GT Indonesia (Diecast Indonesia) | diecastindonesia.com | ID | IDR | woocommerce | 1:64 | 1:64 specialist. |
| Diecast Models 4U | diecastmodels4u.ie | IE | EUR | woocommerce | 1:18, 1:24, 1:43 | Galway. 1:18/1:43/1:76 diecast, some aircraft. |
| Mini Diecast (India) | minidiecast.com | IN | INR | shopify | 1:64 | Dindigul. Not the same shop as minidiecast.cl. |
| Models118 IT | models118.it | IT | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Motorsport Italia store | store.motorsportitalia.it | IT | EUR | woocommerce | 1:18, 1:24, 1:43, 1:64 | Homepage returned 503 during the check, but the Store API answered 200 with Spark 1:64 F1 and other models. |
| Racing Models | racingmodels.jp | JP | JPY | shopify | 1:12, 1:18, 1:43, 1:64 | Yokohama. Many Spark pre-orders dated 2027 in the feed. |
| Models118 LT | models118.lt | LT | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Models118 LU | models118.lu | LU | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Models118 LV | models118.lv | LV | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Maisto & Bburago Mexico | maisto.mx | MX | MXN | shopify | 1:18, 1:24, 1:43, 1:64 | Official Maisto/Bburago Mexico store. |
| Omega Diecast | omegadiecast.co.nz | NZ | NZD | shopify | 1:18, 1:24, 1:32, 1:43, 1:64 | Auckland. |
| Zoladi | zoladi.com | PE | PEN | shopify | 1:18, 1:24, 1:43, 1:64 | Lima. Mixed toy shop with a scale-car range. PEN has no ECB rate. |
| Modeleo | modeleo.pl | PL | PLN | woocommerce | 1:18, 1:24, 1:43 | 1:18/1:24/1:43. |
| Models118 PL | models118.pl | PL | PLN | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Samochody w Skali | samochodywskali.pl | PL | PLN | woocommerce | 1:43 | Mostly 1:43. |
| Models118 PT | models118.pt | PT | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Collectors Corner | collectorscorner.ro | RO | RON | woocommerce | 1:18, 1:24, 1:43, 1:64 | All scales 1:18/1:24/1:43/1:64. Store API 100 products read. |
| Models118 RO | models118.ro | RO | RON | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Diecast Arab | diecastarab.com | SA | SAR | woocommerce | 1:18, 1:32 | Small catalogue (10 products on the Store API), mostly 1:18. SAR has no ECB rate. |
| Models118 SE | models118.se | SE | SEK | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| Models118 SI | models118.si | SI | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| AutoModelShop.sk | automodelshop.sk | SK | EUR | woocommerce | 1:18, 1:24, 1:43, 1:64 | 1:18/1:43/1:64. |
| Models118 SK | models118.sk | SK | EUR | woocommerce | 1:12, 1:18, 1:43 | One Polish operator runs local-language Models118 storefronts per country, each priced in the local currency. The WooCommerce Store API answered, but slowly (15-40 s) and sometimes cut off mid-response, so a reader would need a long timeout. robots.txt allows the Store API for everyone. |
| NNS Model | nnsmodel.com | TH | THB | woocommerce | 1:18, 1:24, 1:32 | Thai model car shop, mostly 1:32 pull-back models plus 1:18. |
| Carolinas Diecast | carolinasdiecast.com | US | USD | shopify | 1:18, 1:24, 1:43, 1:64 | Lexington. |
| Diecastz | diecastz.com | US | USD | shopify | 1:64 | Moreno Valley, California. |
| J Toys Hobby | j-toys-hobby.com | US | USD | shopify | 1:64 | Berne. |
| Mid Atlantic Diecast | midatlanticdiecastllc.com | US | USD | shopify | 1:64 | Mercersburg. Small catalogue (54 products). |
| Model Cars Houston | modelcarshouston.com | US | USD | shopify | 1:18, 1:43, 1:64 | Friendswood, Texas. Many pre-orders. |
| MyGuy Collectibles | myguycollectibles.com | US | USD | shopify | 1:64 | Covina, California. |
| Autono1 | autono1.vn | VN | VND | haravan (Shopify-like) | 1:12, 1:18, 1:24, 1:64 | Haravan: feed at /collections/all/products.json, 50 per page. VND has no ECB rate. |
| MINIGT.VN | minigt.vn | VN | VND | woocommerce | 1:64 | 1:64 specialist. VND has no ECB rate (same issue as AED/TWD). |
| Toyzone | toyzone.vn | VN | VND | haravan (Shopify-like) | 1:12, 1:18, 1:24, 1:43, 1:64 | Haravan: /products.json is 404, but /collections/all/products.json returns Shopify-shaped JSON, 50 per page. Needs a small reader tweak. Mixed toy shop with many 1:64 cars. VND has no ECB rate. |
| Unnew | unnew.co.za | ZA | ZAR | woocommerce | 1:43, 1:64 | Hot Wheels and diecast store. |

## Directory-only shops

| Shop | Domain | Country | Currency | Platform | Scales seen | Notes |
|---|---|---|---|---|---|---|
| Vinci Toys | vincitoys.com.ar | AR | ARS | nuvemshop |  | Argentine toy/diecast shop. |
| Diecast Model Cars Australia | diecastmodelcarsaustralia.com.au | AU | AUD | squarespace | 1:18, 1:24, 1:43, 1:64 | Australian diecast shop, all scales. |
| Pit Stop Models | diecastmodels.net.au | AU | AUD | opencart | 1:18, 1:43, 1:64 | Australian diecast shop. |
| Fast 64 | fast64.be | BE | EUR | jumpseller | 1:64 | Belgian 1:64 shop. |
| Miniaturen De Kimpe | miniaturendekimpe.be | BE | EUR | custom |  | Belgian scale model shop. |
| Modelers Heaven | modelers-heaven.be | BE | EUR | opencart | 1:18, 1:24, 1:43 | Model kits, new and second-hand. |
| AutoMOTIVO Store | automotivostore.com.br | BR | BRL | loja integrada | 1:12, 1:18, 1:24, 1:43, 1:64 | Brazilian miniatures shop, all scales. |
| Automobilli | automobilli.com.br | BR | BRL | tray |  | Brazilian collectible miniatures shop. |
| BR118 Miniaturas | br118.com.br | BR | BRL | custom | 1:18 | Brazilian 1:18 shop. |
| Formula Diecast | formuladiecast.com.br | BR | BRL | custom | 1:18, 1:24, 1:43 | Brazilian collectible miniatures shop. |
| Street Colecionaveis | streetcolecionaveis.com.br | BR | BRL | tray |  | Brazilian collectibles shop. |
| Doramas | doramas.ch | CH | CHF | epages | 1:64 | Swiss 1:64 premium diecast shop (also cosmetics and gifts). |
| Hobby Stop | hobbystop.cl | CL | CLP | woocommerce | 1:24, 1:32 | Chilean scale toy specialists. Store API answered (66 products). |
| Monkey Diecast | monkeydiecast.cl | CL | CLP | jumpseller | 1:64 | Chilean 1:64 shop. |
| RC Import Store | rcimportstore.com | CL | CLP | wix | 1:64 | Santiago 1:64 shop. Round 1 listed it as not fully checked; homepage is live. |
| Tio Wheels | tiowheels.cl | CL | CLP | custom | 1:64 | Chilean 1:64 shop. |
| Tu Coche a Escala | tucocheaescala.com | CO | COP | jumpseller | 1:18, 1:24, 1:32, 1:43, 1:64 | Colombian scale car shop, all scales. |
| Automodels.cz | automodels.cz | CZ | CZK | shoptet | 1:18, 1:43, 1:64 | Czech model car shop, all scales. |
| Foxtoys (automodely.cz) | automodely.cz | CZ | CZK | custom | 1:18, 1:24, 1:43, 1:64 | Czech model car shop. |
| Macmodel | macmodel.cz | CZ | CZK | custom | 1:18, 1:43 | Czech model car shop. |
| Svet Modelu | svet-modelu.cz | CZ | CZK | custom | 1:18, 1:24, 1:43 | Czech model shop. |
| Cartima Modelcars | cartima-modelcars.de | DE | EUR | shopware | 1:18, 1:43 | German 1:43/1:18 shop. Left out in round 1 only because no 1:64 brands were seen; now in scope. |
| Modellautocenter | modellautocenter.de | DE | EUR | custom | 1:18, 1:24, 1:43 | German model car shop. |
| Diecast-shoppen | diecast-shoppen.dk | DK | DKK | opencart |  | Danish model car shop. |
| racingstore.dk | racingstore.dk | DK | DKK | custom | 1:18, 1:43 | Danish motorsport model shop. |
| Playmaniac | playmaniac.es | ES | EUR | prestashop | 1:64 | Spanish miniatures shop. |
| Selegnajuguetes | selegnajuguetes.es | ES | EUR | prestashop | 1:24, 1:43 | Spanish miniature car shop. |
| Hobbylinna | hobbylinna.fi | FI | EUR | ikas | 1:18, 1:24 | Finnish hobby shop with a diecast range. |
| Pienoismallit.fi (Modeltoys) | pienoismallit.fi | FI | EUR | custom | 1:18, 1:24, 1:43, 1:64 | Finnish model shop. |
| MiniatureAuto | miniatureauto.fr | FR | EUR | magento | 1:18, 1:64 | French miniature car shop. |
| Miniatures Autos Motos | miniatures-minichamps.com | FR | EUR | prestashop | 1:18, 1:43 | French Spark/Minichamps shop. |
| RS Automobiles | rs-automobiles.com | FR | EUR | prestashop | 1:18, 1:43 | French miniature car shop. |
| Tacot | tacot.com | FR | EUR | custom | 1:18, 1:24, 1:43 | French diecast miniature shop. |
| Fasma Models | fasmamodels.gr | GR | EUR | opencart | 1:18 | Greek model shop. |
| HobbyDigi | hobbydigi.com | HK | HKD | magento | 1:18 | Hong Kong model car shop. Product feeds returned 403, so directory-only. |
| Automania | automania.modellauto.hu | HU | HUF | custom | 1:18, 1:24, 1:43, 1:64 | Budapest diecast shop. |
| BayerModel | bayermodel.hu | HU | HUF | custom | 1:12, 1:18, 1:24, 1:43, 1:64 | Hungarian model car shop. |
| Diecast Model Garage | diecastgarage.hu | HU | HUF | custom | 1:18, 1:43 | Hungarian diecast shop. |
| Junior Diecast | juniordiecast.hu | HU | HUF | custom |  | Hungarian diecast shop. |
| ModellGarazs | modellgarazs.hu | HU | HUF | custom | 1:12, 1:18, 1:24, 1:43, 1:64 | Hungarian model car webshop and showroom. |
| Modellautopont | modellautopont.hu | HU | HUF | opencart | 1:18, 1:24, 1:43, 1:64 | Hungarian model car webshop. |
| Oris Diecast | oris-diecast.net | ID | IDR | custom | 1:43 | Indonesian diecast shop. |
| Minicar Shop Kojima web | mini-kojima.shop-pro.jp | JP | JPY | shop-pro |  | Japanese minicar shop. |
| Minicar Shop Robinson | minicarshop-robinson.com | JP | JPY | custom | 1:18, 1:43 | Japanese minicar specialist shop. |
| Mini Pasaulis | minipasaulis.lt | LT | EUR | custom | 1:18, 1:43 | Lithuanian toy and collector model shop. |
| Auto Modelu Veikals | automodel.lv | LV | EUR | custom |  | Latvian model car shop. |
| Automodelli | automodelli.com.mx | MX | MXN | custom | 1:18, 1:43 | Mexican collector model shop. |
| Diecast Max | diecast-max.com | MX | MXN | wix | 1:64 | Mexican Hot Wheels store. |
| LaVitrina64 | lavitrina64.com | MX | MXN | custom | 1:18, 1:43, 1:64 | Mexican scale car shop. |
| Pasion Por Motor Autos a Escala | pasionpormotorautosaescala.com | MX | MXN | ecwid | 1:18, 1:24, 1:32 | Mexican scale car shop. |
| My64 | my64.com.my | MY | MYR | custom | 1:64 | Johor model car shop. |
| Toypanic | toypanic.com | MY | MYR | custom | 1:12, 1:18, 1:64 | Malaysian hobby and toy shop with diecast. |
| Modelauto24 | modelauto24.eu | NL | EUR | custom | 1:18, 1:24, 1:43 | Dutch model car shop. |
| Diecast Collectables NZ | diecastcollectables.co.nz | NZ | NZD | wix | 1:64 | NZ Hot Wheels and Kaido House shop. |
| DiecastModels NZ | diecastmodels.co.nz | NZ | NZD | custom | 1:12, 1:18, 1:24, 1:43, 1:64 | NZ diecast shop, all scales. |
| Tiger Modelismo | tigermodelismo.com | PE | PEN | wordpress | 1:18, 1:24, 1:43, 1:64 | Peruvian diecast shop. |
| RoadDiecast.pl | roaddiecast.pl | PL | PLN | shoper |  | Polish diecast shop. |
| modeliki.pl | modeliki.pl | PL | PLN | custom | 1:18, 1:43 | Polish model car shop. |
| HobbyPlanet.ro | hobbyplanet.ro | RO | RON | custom | 1:18, 1:24, 1:43, 1:64 | Romanian model car shop. Its Store API returned 429, so treated as directory-only. |
| Machetemania | machetemania.ro | RO | RON | woocommerce | 1:18, 1:24, 1:43 | Romanian model shop (cars, planes, military). Store API answered but robots... see note. |
| Auto Model Shop Serbia | automodelshop.rs | RS | RSD | custom | 1:18, 1:64 | Serbian collector model shop. |
| Leksaksbilar.se | leksaksbilar.se | SE | SEK | custom | 1:18, 1:24, 1:43, 1:64 | Swedish toy and model car shop. |
| Ticko Modellbilar | tickoracingshop.com | SE | SEK | wix | 1:12, 1:18, 1:43 | Exclusive collector models. |
| Lider Model | lidermodel.com.tr | TR | TRY | ideasoft | 1:12, 1:18, 1:24, 1:43, 1:64 | Large Turkish diecast store, all scales. |
| Penguen Diecast | penguendiecast.com | TR | TRY | ikas | 1:12, 1:18, 1:24, 1:43, 1:64 | Turkish diecast shop. |
| Smarttoys Diecast | smarttoysdiecast.com | TR | TRY | ideasoft | 1:24, 1:64 | Turkish diecast shop. |
| Leo's Model | leosmodel.com | TW | TWD | shopify |  | Taiwan model shop. Shopify, but its certificate is self-signed and /products.json did not parse, so directory-only. |
| Diecast Ukraine | diecast.com.ua | UA | UAH | prestashop | 1:18, 1:24, 1:43 | Ukrainian scale model store, ships worldwide. |
| MagScaleModels | magscalemodels.com.ua | UA | UAH | custom | 1:18, 1:24, 1:43 | Ukrainian scale model shop. |
| Modelinno64 | modelinno64.com | US | USD | woocommerce | 1:64 | Charlotte, NC. Store API answers, but robots.txt disallows /wp-json/ for everyone, so directory-only. |
| Coleccionables.uy | coleccionables.uy | UY | UYU | prestashop | 1:18, 1:24, 1:43 | Uruguayan scale car shop. |
| MoHinhXe.vn | mohinhxe.vn | VN | VND | custom | 1:18, 1:24, 1:32 | Vietnam Diecast Co., Ltd. |
| Saigontoys | saigontoys.com.vn | VN | VND | custom | 1:64 | Ho Chi Minh City 1:64 shop. |
| Sentock Diecast | sentock.vn | VN | VND | wordpress | 1:64 | Vietnamese 1:64 diecast shop. |

## Left out

- curbstone-models.com: same shop as modelauto.shop (Curbstone Models), already in round 1
- metaltoycars.com: Amazon affiliate storefront: says it sells nothing directly, every link goes to Amazon
- diecastvn.com: DiecastSG64, a private collector selling by DM, not a shop
- utoys.ph: Shopify feed has 14 products, all unavailable; mostly apparel
- rocketboxwarehouse.com: wholesale / B2B distributor
- planetauto.ie: mostly number plates and car accessories
- banbatoys.ie: general toy shop (already in round 1)
- miniversos.pt: LEGO and board games
- jakespecial.com: electronics components
- eigrace.eu: general toy shop
- toyspry.com: educational toys
- toyville.co.za: general toy shop
- popstop.co.nz: pop culture figures
- andings.com.ph: general toy shop
- nastars.com: Sri Lankan gaming/electronics store
- kidult-hobby.co.kr: Tamiya mini 4WD / RC store
- roketoyuncak.com.tr: general toy shop
- toolstoy.com.tr: general toy shop
- collect-world.com: agricultural and plant machinery miniatures
- 43quaidejavel.com: emergency vehicle miniatures specialist (miniatures-pompiers.com)
- 1001maquettes.fr: general hobby shop (redirects to 1001hobbies.fr)
- miniracingstudios.com: slot car accessories
- kiderella.gr: children's toy shop
- modellbilar.brommahobby.com: bot verification page
- xemohinhtinh.com: password-protected shop
- robins.vn: now a finance blog
- collection-voiture-miniature.com: HTTP 401
- diecastdepot.ca: WooCommerce Store API returned HTML, not JSON; not confirmed as a diecast specialist

Blocked (403/429, Cloudflare or bot challenge; not retried): modelmania.eu, magazinulcolectionarului.ro, toysishop.com, whizz.ae, autosworld.ro, marksmodels.com, diecastextra.com, hobbytime.com.tr, hobbygallery.gr, hotwheelscolombia.com, automodellszalon.hu, hobbyland.bg, hobbylandbg.com, hobbycity.nz, agtom.eu, racingmodelismo.com, tadatoolgarage.com, hk.rcmart.com, stkmodelcar.com, cazamall.co.kr (cafe24 challenge), minict.com (cafe24 challenge), modelok.com.ua (visitor check).

Did not answer: dan-toys.net, mini911.com, lanaclassic.com, sherwooddiecast.ca, vuamohinh.com, autotoys64.com, garagemescala.com, adsdiecast.ae, minimodel.com.tr, modelmania.fi, zaratren.com (HTTP 202, empty).

## Points for Rodrigo

- Currencies with no ECB reference rate, so prices cannot be converted the usual way: AED (Dturman, plus Grail27 from round 1), VND (MINIGT.VN, Toyzone, Autono1), CLP (Diecast Garage Chile), SAR (Diecast Arab), PEN (Zoladi), TWD (Leo's Model, plus Limited24 from round 1).
- Models118: 22 country storefronts of one operator. Include all of them, or count them as one shop? Their Store API is slow (15-40 s) and sometimes cuts off.
- Haravan shops in Vietnam (Toyzone, Autono1) serve Shopify-shaped JSON only at /collections/all/products.json, 50 per page, so the Shopify reader needs a small change.
- Still open from round 1: Minimodels (CN, many presale listings) and the four previously reviewed shops.

## Files

- verified_new_shops_round2.json
- country_coverage.json
- report_round2.md

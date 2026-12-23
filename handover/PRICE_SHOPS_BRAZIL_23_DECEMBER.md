# Brazilian price shops, 23 December 2026

Rodrigo asked for more Brazilian online die-cast shops in Where to buy, so collectors in Brazil can use the app more reliably.

Rules kept: robots.txt honoured, terms read first, public catalogue only, at least two seconds between requests (ten seconds where the shop's robots.txt asks for it), honest User-Agent, no marketplaces, no trade prices, no doubtful matches, no invented prices, deposits and pre-order reservations skipped, prices read in reais and converted with the ECB rate, country tagged BR. Every scale stays visible. `market_value_shop_basis` was not changed. Nothing was merged or deployed.

## Already in

| Shop | Host | Reader | In stock | Mini GT | Last checked |
|---|---|---|---|---|---|
| O Mundo das Minis | omundodasminis.com.br | Nuvemshop list pages | 85 | 66 | 22 Dec 2026 |
| Artminis | artminis.com.br | Nuvemshop list pages | 93 | 80 | 21 Dec 2026 |

Both were already tagged BR. They were left as they are.

## Earlier candidates, and what happened this time

From `handover/WORLD_SHOPS_15_DECEMBER.md` and the 15 December trial:

| Shop | 15 December | 23 December |
|---|---|---|
| omundodasminis.com.br | needed a page reader | already live |
| artminis.com.br | needed a page reader | already live |
| mgminis.com | WooCommerce, 131 Mini GT, terms page not found, reader not built yet | added. WooCommerce reader now exists. Still no terms page; robots.txt allows the public Store API |
| mactoys.com.br | 0 cars matched | still 0 written. Titles now name Mini GT numbers, but the matcher wrote none |
| tarmacbrasil.com.br | public pages, no robots.txt | now the Mini GT Brasil distributor site for revendedores. Trade prices, left out |
| orangeboxminiaturas.com.br | TLS failed from the box | www answers. Retail list pages show a Pix figure and hide the selling price. Wholesale is a separate site. Not added |
| paulodavenda.com.br | TLS failed from the box | www answers. Added |

Mercado Livre stays out: it is a marketplace.

## Added

Trial read on 23 December 2026. Prices are reais, converted at 7.2131 BRL per GBP (ECB, 23 December 2026). Country tag BR.

| Shop | Host | Reader | Products read | In stock, ours | Mini GT |
|---|---|---|---|---|---|
| MG Minis | mgminis.com | WooCommerce Store API | 289 | 147 | 129 |
| Universo Hot Wheels | universohotwheels.com.br | WooCommerce Store API | 18,474 | 975 | 5 |
| KaidoHouse Brasil | kaidohouse.com.br | Nuvemshop list pages | 97 | 29 | 29 |
| Max's Garagem | maxgaragem.com | Nuvemshop list pages | 356 | 60 | 60 |
| MF Minis | mfminis.com.br | Nuvemshop list pages | 211 | 15 | 5 |
| Paulo da Venda | paulodavenda.com.br | Loja Integrada list pages | 1,294 | 225 | 8 |
| City Diecast | citydiecast.com.br | Loja Integrada list pages | 219 | 24 | 18 |
| Colibri Toys | colibritoys.com | Loja Integrada list pages | 119 | 21 | 0 |

Notes on the new shops:

- KaidoHouse Brasil is a Curitiba shop. It is not the American maker shop already listed as Kaido House. Qube listings are held back, because a Qube number is not the Mini GT car of the same number.
- MF Minis lists pre-sale cars at a R$30 booking. Those listings are marked pre-sale and are not written. The in-stock rows are full prices.
- Paulo da Venda and City Diecast ask for 10 seconds between requests. Pre-sale titles are not written. City Diecast titles that say CHEGANDO are treated as not yet in stock.
- Paulo da Venda's Pix figure is a payment discount. The selling price is the one written. Example: Mini GT #1191 is R$143,90, not the Pix price.
- Universo Hot Wheels is mostly Hot Wheels. The name check left out 269 rows whose listing named another car.
- MG Minis and Universo Hot Wheels publish no terms page. robots.txt allows the public product list, and the pages that do exist do not ban a once-a-day read.
- KaidoHouse Brasil and Max's Garagem publish `/agents.md`, which allows read-only browsing of `/produtos`.
- MF Minis terms of use were read. No scraping ban.
- Paulo da Venda, City Diecast and Colibri Toys publish privacy, pre-sale or returns pages. Those pages were read. No scraping ban.

## Left out

| Candidate | Why |
|---|---|
| Mac Toys (mactoys.com.br) | Shopify, reais, robots allows the product list. 40 products, 0 catalogue rows written |
| MiniMundo Diecast (minimundodiecast.com.br) | WooCommerce, terms read and clean. 42 products, 0 of our cars in stock |
| Formula Minis (formulaminis.com.br) | Terms read and clean. 532 products, but the public list points several products at the wrong address, and no safe catalogue row was written. The shop also has an Atacado section |
| Collection House (collectionhousee.com.br) | 286 products, 0 catalogue rows written. Mini GT titles do not carry a code the matcher can use safely |
| ALB Minis (albminis.com.br) | Terms read and clean. The list is longer than the reader's request cap, and many listings are priced at R$0. Not a complete, trustworthy read |
| GODZ Miniaturas (godzminiaturas.com.br) | Terms forbid abusive scraping. Pre-sales are sold with a sinal from R$5 |
| EVS Minis (evsminis.com) | Reservations with a deposit. robots.txt disallows `/api/` |
| Orangebox Miniaturas | Retail cards show the Pix price and hide the selling price. Not read |
| Minimundi (minimundi.com.br) | Automated requests were answered with HTTP 202 and no catalogue |
| Tarmac Brasil / Mini GT Brasil | Distributor sites for revendedores. Trade prices |
| Mercado Livre, Shopee, Magazine Luiza | Marketplaces |
| shop.mattel.com | Maker shop, not a Brazilian retailer |

Bare domains orangeboxminiaturas.com.br, paulodavenda.com.br, citydiecast.com.br and colibritoys.com failed the TLS handshake. The www hosts answered, and those are the hosts used where a shop was added.

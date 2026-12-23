# Indian shops for Where to buy, 23 December 2026

Rodrigo asked for more Indian online die-cast shops so collectors in India can use the app more reliably. Each candidate was checked once, politely: robots.txt first, then the shop's terms, then a public catalogue read with the honest price-check User-Agent and at least two seconds between requests to one shop. Prices stay in rupees and are converted with the European Central Bank rate, as the existing readers already do. Country is tagged IN. Every scale in the catalogue is kept. `market_value_shop_basis` was not changed. No Supabase schema change was made.

## Already in, before this change

Scale Arts, Hobby Shoppy, Crazy 4 Diecasts, Automania India, Diecast Silk Road, Baebe-Shop, Kollectibles, Torque Tribe, Toy Collectors India, Toycra, Maya Toys, DreamDiecast, 1isto64.

On the 22 December price file, Diecast Silk Road was not checked because a 99 INR booking option sat beside the full price. Baebe-Shop and Maya Toys did not return a complete product list. DreamDiecast hit its page cap. Those shops were already wired; this change does not retune them.

## Added

Trial read on 23 December 2026, after the name check. "In stock" is catalogue cars the shop listed as available at a full price.

| Shop | Reader | In stock | Of which Mini GT / Kaido House |
|---|---|---|---|
| Jaiman Toys | Shopify products.json, INR | 211 | 56 |
| OGMini | public `/api/products` list, INR | 187 | 27 |
| Karz and Dolls | category pages already in the page-only reader, INR | 106 | 104 |
| DiecastYard | Shopify products.json, INR | 52 | 40 |
| Shopveroo | WooCommerce Store API, INR | 46 | 1 |
| Fatcat Collectibles | Shopify products.json, INR | 38 | 2 |
| Notatoy | Shopify products.json, INR | 36 | 36 |
| Kidsinfy | Shopify products.json, INR | 35 | 18 |
| 303 Exclusive Diecasts | Shopify products.json, INR | 29 | 27 |
| Kinder Logs | Shopify products.json, INR | 29 | 0 |
| Hobby Toys | Shopify products.json, INR | 27 | 0 |
| PlayFolio | Shopify products.json, INR | 17 | 17 |
| Tooney Wheels | WooCommerce Store API, INR | 11 | 11 |

303 Exclusive Diecasts lists some Spark pre-orders at 200 INR while the description names the full price and an ETA. The deposit guard now skips a future arrival whose listed price is well under the full price written in the description. Two such Spark rows were skipped on the trial. The other 29 rows are full prices.

PlayFolio and Tooney Wheels are under the 20-car line used for the large 20 December list. Both are Indian die-cast shops whose in-stock rows are Mini GT or Kaido House, so they are included for Mini GT coverage. The wired trial read PlayFolio at 17 in stock.

Karz and Dolls was trialled on 16 December and not approved then. The reader was already in the tree. The 23 December trial found 106 catalogue cars in stock, 104 of them Mini GT or Kaido House, so it is now read.

Hobby Toys was left out on 15 December because no catalogue cars matched. The 23 December trial found 27 in stock, mostly Bburago 1:43, 1:24 and 1:18. Its terms carry the standard Shopify "spider, crawl, or scrape" clause, the same clause already accepted for shops that are live.

## Earlier India candidates, and why they stay out

| Shop | Why it stays out |
|---|---|
| thediecaststore.in | Catalogue page read: 114 listings, none matched a catalogue car (no codes in the titles). |
| minifygram.com | Reader works. 516 listings, 12 in stock, none matched a catalogue car. |
| dreamdiecast.in | Already in. |
| 1isto64.com | Already in. |
| harlahotwheelsdiecast.com | WooCommerce list read: 111 products, 0 catalogue cars in stock. Terms page still not found. |
| cocolandtoys.com | 6 Mini GT cars in stock. Still too few to add. |
| miniaturestore.shop | 622 products, 0 catalogue cars in stock. |
| scalearts.in | Already in. |
| ogmini.com | Added. |
| hobbyshoppy.in | Already in. |
| hobbytoys.co | Added. |
| toykoo.in | 154 products, 0 catalogue cars in stock. |
| karzanddolls.com | Added. |
| thepeppystore.in | 2,921 products, 0 catalogue cars in stock as a normal listing. |
| miniaturetoyshop.com | robots.txt names `myMINI164-price-check` and disallows `/`. Not read. |

## Other candidates rejected

- Terms forbid automated reading or scraping: Mini Bees and Wheels, Mini Diecast, Diecast Depot, HW Zone, Toy Marche, TrippyStore, Diecast Punch.
- Marketplace: Redliner, Snatchfy.
- robots.txt disallows the catalogue path the shop uses: Hutz Diecast (`/api/`), Castly (`/api/`), CopCars product pages are readable but robots.txt disallows `/api/` and the public pages do not carry catalogue codes in a form the readers can match safely. Micro Cars Kolkata disallows `/api/`.
- No public product list the existing readers can use, or the pages are a script shell with no price: Tiny Metal Wheels (Wix), Mini Motors Market, Zingz Kochi, HWScenes, Diecast Circuit, KA Diecast, Toyculture, The Diecast Seller.
- Did not answer: Sarvam Shop, Toyjack (TLS errors).
- Public list, but fewer than 10 catalogue cars in stock after the name check: Cocoland Toys (6), Zoomsters (7), The Super Toys (3), WonderLand Toys (4), Diecast Chennai 396 (1), Its Fun (1), Havoc Hobby (1), Frizbee (3), Krazy Caterpillar (7), Wheels Culture (0), The Fairy Dust (0), Mini Garage (0), Drool Over Diecast (0), Harla (0).
- The ECH Store: Shopify list exists, but no terms page was found.

## Rules kept

robots.txt honoured. Terms read first. Public catalogue only. Two seconds between requests to one shop. Honest User-Agent. No marketplaces. No trade prices. No doubtful matches. Deposits, bookings and pre-order reservations skipped. Prices read in rupees and converted. Country IN. No scale hidden. No bot challenge bypassed.

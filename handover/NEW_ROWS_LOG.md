# New rows log

Rows added by patching the live bundle while the usual developer bot was offline. Carry these into the builder so a rebuild does not drop them.

## 2026-12-12 19:55 (UK)

- Commit: 27469b402c6b34ca860548d631bcc096513a9de8
- Patched on top of: p/app-5a5f988e33c8.js
- New bundle: p/app-d82fcd916703.js
- Catalogue rows: 80,434 to 80,475 (41 added, appended at the end)
- Detail slots: 41 blank slots appended to p/d/321.json (184 to 225), DETAIL_VER 4a7be26efa5f to a8000765ca96
- Photos added: none
- catalogue_publish.txt: 41 lines appended
- Supabase backup: handover/backups/catalogue_releases_2026-12-12_time-micro_ar-box_before.json (the 624 existing Time Micro and AR Box rows, exported before the insert)
- Supabase: 41 rows inserted into public.catalogue_releases (insert only). See the note under the table for the result.
- Record source used: horizon-timemicro for Time Micro (code printed in Horizon Diecast's listing title), krw-arbox for AR Box (code printed in KRW Models' listing title). Same values as the existing rows of each brand.
- Released flag: true only where a shop shows the model in stock or sold out; false where every shop still lists it as a pre-order. Neither maker has a website to confirm against.
- Collabs: rows the shop titles as PSC Design carry cb 'PSC Design x Time Micro' in the same form as the existing PSC rows.

| Code | Maker | Brand shown | Name | Scale | Released | Source URL |
|---|---|---|---|---|---|---|
| TM643014 | Time Micro | Time Micro | Jeep Wrangler Monster Energy | 1:64 | yes | https://horizondiecast.com/products/time-micro-1-64-jeep-wrangler-monster-energy-tm643014 |
| TM643320 | Time Micro | Time Micro | Mercedes-Benz SLS Gulf, Regular Version | 1:64 | yes | https://horizondiecast.com/products/timemicro-1-64-mercedes-benz-sls-gulf-2-versions-tm643320-tm643320-1 |
| TM643320-1 | Time Micro | Time Micro | Mercedes-Benz SLS Gulf, Doll Version | 1:64 | yes | https://horizondiecast.com/products/timemicro-1-64-mercedes-benz-sls-gulf-2-versions-tm643320-tm643320-1 |
| TM648209 | Time Micro with PSC Design | Time Micro | Dodge Charger "Brawler" Daytona '71 | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-brawler-daytona-71-charger-tm648209 |
| TM649001 | Time Micro with PSC Design | Time Micro | Dodge Pro Street Charger (1969) Black | 1:64 | yes | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-beetle-rs-tm647908-copy |
| TM648207 | Time Micro with PSC Design | Time Micro | Dodge Charger "Brawler" Rio | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-charger-brawler-rio-tm648207-1 |
| TM648409 | Time Micro with PSC Design | Time Micro | Nissan R34 "Smilodon" Black Nightingale & Silver, Black | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-r34-smilodon-black-nightingale-silver-2-colours |
| TM648410 | Time Micro with PSC Design | Time Micro | Nissan R34 "Smilodon" Black Nightingale & Silver, Silver | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-r34-smilodon-black-nightingale-silver-2-colours |
| TM648306 | Time Micro with PSC Design | Time Micro | Subaru Impreza "Raider" Red & Black | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-subaru-impreza-raider-red-black-tm648306 |
| TM648903 | Time Micro with PSC Design | Time Micro | Lamborghini Gallardo "Lazer" Marlboro Tribute Edition | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-gallardo-lazer-marlboro-tribute-edition-tm648903 |
| 610321101 | Almost Real | AR Box | Land Rover Defender 110 "Camel Trophy" Workshop Unit Tanzania Burundi | 1:64 | no | https://krwmodels.uk/products/1-64-1991-land-rover-defender-110-camel-trophy-workshop-unit-tanzania-burundi-ar-box-610321101-pre-order |
| TM646753 | Time Micro | Time Micro | Mercedes-Benz Actros Aero Trailer PSC Fighter Jet Gray | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-1-64-mercedes-benz-actros-aero-trailer-psc-fighter-jet-gray-tm646753 |
| TM648210 | Time Micro with PSC Design | Time Micro | Dodge Charger "Brawler" Blue | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-charger-brawler-2-colours-tm648210-tm648211 |
| TM648211 | Time Micro with PSC Design | Time Micro | Dodge Charger "Brawler" Purple | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-charger-brawler-2-colours-tm648210-tm648211 |
| TM648505 | Time Micro | Time Micro | Porsche RWB 964 Red | 1:64 | yes | https://horizondiecast.com/products/preorder-timemicro-1-64-rwb-964-2-colours-tm648505-tm648506 |
| TM648506 | Time Micro | Time Micro | Porsche RWB 964 Purple | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-1-64-rwb-964-2-colours-tm648505-tm648506 |
| TM648803-D | Time Micro with PSC Design | Time Micro | BYD Yangwang U9 "Rage" Fighter Jet Gray | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-x-psc-design-1-64-yangwang-u9-rage-fighter-jet-gray-tm648803-d |
| 630001001 | Almost Real | AR Box | BMW M4 GT3 EVO Presentation Car | 1:64 | no | https://krwmodels.uk/products/1-64-bmw-m4-gt3-evog82-presentation-livery-ar-box-630001001-pre-order |
| 630013001 | Almost Real | AR Box | BMW G81 M3 #81 Nurburgring 24 Hours Schubert Motorsport Livery | 1:64 | no | https://krwmodels.uk/products/1-64-2026-bmw-m3-touring-81-24h-nurburgring-24-hours-schubert-motorsport-nurburgring-ar-box-630013001-pre-order |
| TM647710 | Time Micro with PSC Design | Time Micro | Lamborghini Countach "V" Black #63 | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-lamborghini-countach-v-black-63-tm647710 |
| TM648307 | Time Micro with PSC Design | Time Micro | Subaru Impreza "Raider" MagicAir | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-impreza-raider-magicair-tm648307 |
| TM648510 | Time Micro | Time Micro | Porsche RWB 964 Sanmarino Blue | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-1-64-964-rwb-sanmarino-blue-tm648510 |
| TM648511 | Time Micro | Time Micro | Porsche RWB 964 Santa's Sleigh | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-1-64-964-rwb-santas-sleigh-tm648511 |
| TM647910 | Time Micro with PSC Design | Time Micro | Volkswagen Beetle RS Sanmarino Blue | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-beetle-rs-sanmarino-blue-tm647910 |
| TM647711 | Time Micro with PSC Design | Time Micro | Lamborghini Countach "V" Metallic Purple | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-countachv-metallic-purple-tm647711 |
| 640025001 | Almost Real | AR Box | Porsche 911 GT3 R 2026 China GT Shanghai, Absolute Racing #22 Bobshark | 1:64 | no | https://krwmodels.uk/products/1-64-2026-porsche-911-gt3-r-china-gt-shanghai-absolute-racing-22-bobshark-blue-ar-box-640025001-pre-order |
| 640024001 | Almost Real | AR Box | Porsche 911 GT3 R 2026 GT World Challenge Asia Beijing, Absolute Racing #911 JD × Bobshark | 1:64 | no | https://krwmodels.uk/products/1-64-2026-porsche-911-gt3-r-gt-world-challenge-asia-beijing-absolute-racing-911-jd-bobshark-red-white-ar-box-640024001-pre-order |
| 640021001 | Almost Real | AR Box | Porsche 911 GT3 R 2026 GT World Challenge Asia Shanghai, Absolute Racing #918 White Rabbit | 1:64 | no | https://krwmodels.uk/products/1-64-2026-porsche-911-gt3-r-gt-world-challenge-asia-beijing-white-rabbit-918-ar-box-640021001-pre-order |
| TM648512 | Time Micro | Time Micro | Porsche RWB 964 GLHF | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-1-64-964-rwb-santas-sleigh-tm648511-copy |
| TM648212 | Time Micro with PSC Design | Time Micro | Dodge Charger "Brawler" Hot Pursuit | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-beetle-rs-sanmarino-blue-tm647910-copy |
| TM648411 | Time Micro with PSC Design | Time Micro | Nissan R34 "Smilodon" Sandy | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-charger-brawler-hot-pursuit-tm648212-copy |
| TM648904 | Time Micro with PSC Design | Time Micro | Lamborghini Gallardo "Lazer" Silver & Black | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-nissan-r34-smilodon-sandy-tm648411-copy |
| 610203001 | Almost Real | AR Box | Land Rover Defender 90 Autobiography Edition 2015, Grey/Black | 1:64 | no | https://krwmodels.uk/products/1-64-defender-90-2015-autobiography-edition-ar-box-610203001-pre-order |
| TM648513 | Time Micro with PSC Design | Time Micro | Porsche RWB 964 Copper Brown | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-dodge-charger-brawler-olive-green-tm648213-copy |
| TM647911 | Time Micro with PSC Design | Time Micro | Volkswagen Beetle RS Salzburg | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-dodge-pro-street-charger-1969-road-kill-tm649003-copy |
| TM649003 | Time Micro with PSC Design | Time Micro | Dodge Pro Street Charger (1969) Road Kill | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-lamborghini-gallardo-lazer-silver-black-tm648904-copy |
| TM648213 | Time Micro with PSC Design | Time Micro | Dodge Charger "Brawler" Olive Green | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-volkswagen-beetle-rs-salzburg-tm647911-copy |
| 620701001 | Almost Real | AR Box | Mercedes-AMG GT R 2017 AMG Green Hell Magno | 1:64 | no | https://krwmodels.uk/products/1-64-2017-mercedes-amg-gt-r-amg-green-hell-magno-ar-box-620701001-pre-order |
| 641010001 | Almost Real | AR Box | Porsche 911 GT2 RS (991.2) GT Silver | 1:64 | no | https://krwmodels.uk/products/1-64-porsche-911-gt2-rs991-2-gt-silver-ar-box-641010001-pre-order |
| TM649201 | Time Micro with PSC Design | Time Micro | Mazda Manta FC Black | 1:64 | no | https://horizondiecast.com/products/preorder-timemicro-psc-design-1-64-porsche-964-rwb-copper-brown-tm648513-copy |
| 640008001 | Almost Real | AR Box | Porsche 911 GT3 R 2026 GT World Challenge Asia Fuji #911 | 1:64 | no | https://krwmodels.uk/products/1-64-porsche-911-gt3-r-2026-gt-world-challenge-asia-fuji-911-ar-box-640008001-pre-order |

Results for this push:
- Supabase: 41 rows inserted, none skipped. public.catalogue_releases went from 80,614 to 80,655 rows (Time Micro 596 to 627, AR Box 28 to 38). No existing row updated or deleted.
- Local check (desktop 1280 px and mobile 390 px, bundle loaded directly because the app sits behind sign-in): bundle ran to its completion flag, no page errors, the same five 401/404 console lines as the previous bundle when signed out, overall count 79,482 to 79,523 (+41), Time Micro 602 to 633, new codes found by search.
- Live check at 19:59 (UK): https://mymini164.com serves APP_URL p/app-d82fcd916703.js and DETAIL_VER a8000765ca96; the bundle downloads at 14,846,475 bytes. The signed-in view was not checked, because the bot does not sign in.

Not added, see corrections.csv: 640000301 (RWB 930 Apple, two different codes in shops).

Codeless releases found during research are in needs_code.csv (not on the site).

## 2026-12-12 20:15 (UK)

- Commit: 44dfc196055754ce1dbb515515dcc3057e36b179
- Patched on top of: p/app-d82fcd916703.js
- New bundle: p/app-13549336cbb5.js
- Catalogue rows: 80,475 to 80,517 (42 added, appended at the end)
- Detail slots: p/d/321.json filled to 250 (25 blank slots added); new block p/d/322.json with 17 blank slots, n0 TM643117. DETAIL_BLOCKS in index.html raised from 322 to 323 to match (the bundle does not read it). DETAIL_VER a8000765ca96 to 4d86da50ac0d (sha256 of the last block file, as before).
- Photos added: none
- catalogue_publish.txt: 42 lines appended
- Supabase backup: handover/backups/catalogue_releases_2026-12-12_2015_time-micro_ar-box_before.json (the 665 existing Time Micro and AR Box rows, exported before the insert)
- Supabase: 42 rows inserted into public.catalogue_releases, none skipped; table 80,655 to 80,697. No existing row updated or deleted.
- Record source: rodrigo-list for every row (Rodrigo's instruction of 12 Dec 2026 for codes printed by shops other than Horizon and KRW). No label shown on the site.
- Released flag: true where a shop shows the model in stock or sold out; false where every shop lists it as a pre-order.
- Local check (1280 px and 390 px, bundle loaded directly behind the sign-in gate): completion flag set, no page errors, same five signed-out 401/404 console lines as the previous bundle, overall count 79,523 to 79,565 (+42), Time Micro 633 to 652, new codes found by search, p/d/322.json fetched.

| Code | Maker | Brand shown | Name | Scale | Released | Source URL |
|---|---|---|---|---|---|---|
| 610714001 | Almost Real | AR Box | Land Rover Defender 90 Trophy Edition 2022 | 1:64 | yes | https://horizondiecast.com/products/preorder-ar-box-1-64-land-rover-defender-90-110-2022 |
| 610814001 | Almost Real | AR Box | Land Rover Defender 110 Trophy Edition 2022 | 1:64 | yes | https://horizondiecast.com/products/preorder-ar-box-1-64-land-rover-defender-90-110-2022 |
| 610716001 | Almost Real | AR Box | Land Rover Defender 90 Carpathian Edition 2022 | 1:64 | yes | https://horizondiecast.com/products/preorder-ar-box-1-64-land-rover-defender-90-110-2022 |
| 6K0000101 | Almost Real | AR Box | Porsche RWB 930 Stella Artois | 1:64 | yes | https://horizondiecast.com/products/preorder-ar-kaizo-1-64-porsche-rwb-930-stella-artois-6k0000101 |
| 620804001 | Almost Real | AR Box | Mercedes-AMG G63 (W463A) Cigarette Edition 2020 | 1:64 | yes | https://horizondiecast.com/products/preorder-ar-box-1-64-land-rover-defender-90-110-1985-2-versions-copy |
| 641004001 | Almost Real | AR Box | Porsche 911 Carrera (992.1) GT Silver | 1:64 | yes | https://horizondiecast.com/products/preorder-ar-box-1-64-mercedes-g-class-w463a-amg-g63-2020-copy |
| 650401001 | Almost Real | AR Box | Pagani Zonda F 2005 | 1:64 | yes | https://horizondiecast.com/products/preorder-ar-box-1-64-porsche911-carrera-992-1-gt-silver-641004001-copy |
| 6K0000201 | Almost Real | AR Box | Porsche RWB 993 Army Girl Special Edition, Candy Purple | 1:64 | yes | https://horizondiecast.com/products/preorder-almost-real-1-64-kaizo-rwb-993-army-girl-special-edition-candy-purple-6k0000201 |
| 620412001 | Almost Real | AR Box | Mercedes-Benz S-Class S600 Pullman 2002 Gold | 1:64 | no | https://horizondiecast.com/products/preorder-ar-box-1-64-pagani-zonda-cinque-coupe-2009-bianco-benny-650601001-copy |
| 630402001 | Almost Real | AR Box | BMW 3 Series (E46) Electric Red | 1:64 | no | https://horizondiecast.com/products/preorder-ar-box-1-64-bmw-3-series-electric-red-630402001 |
| 630401001 | Almost Real | AR Box | BMW 3 Series (E46) Grey Green | 1:64 | no | https://horizondiecast.com/products/preorder-ar-box-1-64-bmw-3-series-grat-green-630401001 |
| 640008011 | Almost Real | AR Box | Porsche 911 GT3 R 2026 GT World Challenge Asia Fuji, Absolute Racing #911 | 1:64 | no | https://horizondiecast.com/products/preorder-ar-box-1-64-porsche-911-gt3-r-2026-gt-world-challenge-asia-fuji-absolute-racing-911-1-64-©khara-640008011 |
| 646001001 | Almost Real | AR Box | Porsche Panamera Turbo Sport Turismo (G2), Azzurro Thetys Metallic | 1:64 | no | https://horizondiecast.com/products/preorder-ar-box-1-64-porsche-panamera-turbo-sport-turismo-g2-azzurro-thetys-metallic-646001001 |
| 620801001 | Almost Real | AR Box | Mercedes-AMG G63 (W463A) Designo Platinum Magno | 1:64 | yes | https://mobilegaragehk.com/products/almost-real-620801001-mercedes-amg-g63-w463a-designo-platinum-magno |
| 620411001 | Almost Real | AR Box | Mercedes-Benz S-Class S600 Pullman 2002 Black | 1:64 | no | https://mobilegaragehk.com/products/ar-box-620411001-mercedes-benz-s-class-s600-pullman-2002-black |
| 640001001 | Almost Real | AR Box | Porsche 911 GT3 R Suzuka 1000 km 2025 | 1:64 | yes | https://1-64specialist.com/products/almost-real-porsche-911-gt3-r-suzuka-1000km-2025-scala-1-64 |
| 641002001 | Almost Real | AR Box | Porsche 901 Signal Red, APA XPO 2026 | 1:64 | no | https://hanzdriven.com/products/pre-order-porsche-901-signal-red-apa-xpo-2026-almost-real-1-64 |
| 691205001 | Almost Real | AR Box | Yangwang U9X Goodwood Edition | 1:64 | no | https://hanzdriven.com/products/pre-order-yangwang-u9x-goodwood-edition-almost-real-1-64 |
| 691206001 | Almost Real | AR Box | Yangwang U9X Red, APA XPO 2026 | 1:64 | no | https://hanzdriven.com/products/pre-order-yangwang-u9x-red-apa-xpo-2026-almost-real-1-64 |
| TM643003-1 | Time Micro | Time Micro | Jeep Wrangler Red Bull, with figure | 1:64 | yes | https://scalearts.in/products/jeep-wrangler-redbull-with-figure-1-64-time-micro-diecast-scale-model-car |
| TM643005 | Time Micro | Time Micro | Jeep Wrangler Green | 1:64 | yes | https://scalearts.in/products/jeep-wrangler-green-1-64-time-micro-diecast-scale-model-car |
| TM643103-1 | Time Micro | Time Micro | Mitsubishi Lancer Evolution X Gulf, with figure | 1:64 | yes | https://scalearts.in/products/lancer-evolution-x-gulf-with-figure-1-64-time-micro-diecast-scale-model-collectible |
| TM641615-3 | Time Micro | Time Micro | Honda NSX Red Bull #16, DX | 1:64 | yes | https://scalearts.in/products/honda-nsx-redbull-16-dx-1-64-time-micro-diecast-scale-model-miniature-car |
| TM641616-3 | Time Micro | Time Micro | Honda NSX Red Bull, DX | 1:64 | yes | https://scalearts.in/products/honda-nsx-redbull-dx-1-64-time-micro-diecast-scale-model-miniature-car |
| TM643118 | Time Micro | Time Micro | Mitsubishi Lancer Evolution X Monster | 1:64 | yes | https://scalearts.in/products/mitsubishi-lance-evolution-x-monster-1-64-time-micro-diecast-scale-model-collectible |
| TM643117 | Time Micro | Time Micro | Mitsubishi Lancer Evolution X RB | 1:64 | yes | https://scalearts.in/products/mitsubishi-lance-evolution-x-rb-1-64-time-micro-diecast-scale-model-collectible |
| TM644113-S | Time Micro | Time Micro | Jeep Wrangler, Nissan Skyline GT-R R32 and trailer set | 1:64 | yes | https://scalearts.in/products/jeep-wrangler-nissan-skyline-gt-r-r32-trailer-1-64-time-micro-diecast-scale-model |
| TM645202 | Time Micro | Time Micro | Toyota Land Cruiser FJ40 Green | 1:64 | yes | https://scalearts.in/products/toyota-land-cruiser-fj40-green-1-64-timemicro-diecast-scale-car-collectible |
| TM643920 | Time Micro | Time Micro | Volkswagen T1 Pickup Marlboro | 1:64 | yes | https://scalearts.in/products/volkswagen-t1-pickup-marlboro-1-64-timemicro-diecast-scale-car-collectible |
| TM643919 | Time Micro | Time Micro | Volkswagen T1 Pickup Martini | 1:64 | yes | https://scalearts.in/products/volkswagen-t1-pickup-martini-1-64-timemicro-diecast-scale-car-collectible |
| TM644403-1 | Time Micro | Time Micro | Toyota Supra A80 Fast & Furious, with figure | 1:64 | yes | https://scalearts.in/products/toyota-supra-a80-fast-furious-with-figure-1-64-time-micro-diecast-scale-model-car-collectible-movie-car-collectible-buy-in-india |
| 630140001 | Almost Real | AR Box | BMW M3 (E46) | 1:64 | yes | https://scalearts.in/products/bmw-m3-e46-1-64-ar-box-licensed-diecast-scale-model-car-collectible-buy-in-india |
| TM644113 | Time Micro | Time Micro | Nissan Skyline GT-R R32 Open Bonnet, Gulf Edition | 1:64 | yes | https://bigboystudiouk.co.uk/products/time-micro-1-64-nissan-skyline-gt-r-r32-open-bonnet-engine-hood-gulf-edition |
| TM644119 | Time Micro | Time Micro | Nissan Skyline GT-R R32 Open Bonnet, Falken Edition | 1:64 | yes | https://bigboystudiouk.co.uk/products/time-micro-1-64-nissan-skyline-gt-r-r32-open-bonnet-engine-hood-falken-edition |
| TM644119-1 | Time Micro | Time Micro | Nissan Skyline GT-R R32 Open Bonnet, Falken Edition, with figure | 1:64 | yes | https://bigboystudiouk.co.uk/products/time-micro-1-64-nissan-skyline-gt-r-r32-open-bonnet-engine-hood-falken-edition-with-model-girl-figure |
| TM645723 | Time Micro | Time Micro | Honda Civic Type R FD2 Modified Rose Gold | 1:64 | yes | https://bigboystudiouk.co.uk/products/time-micro-1-64-honda-civic-type-r |
| TM645724 | Time Micro | Time Micro | Honda Civic Type R FD2 Modified Brushed Bronze | 1:64 | yes | https://bigboystudiouk.co.uk/products/time-micro-1-64-honda-civic-type-r-fd2-modified-brushed-bronze |
| TM647210-T | Time Micro | Time Micro | Hino 300 Flatbed Transport Truck Disney Donald Duck Edition, with Mini Cooper and figure, full set | 1:64 | yes | https://bigboystudiouk.co.uk/products/time-micro-1-64-hino-h300-flat-bed-transport-trailer-truck-extendable-flat-bed-donald-duck-edition-mini-cooper-model-girl-figure-full-set |
| 630202001 | Almost Real | AR Box | BMW 7 Series (E38) 750iL White | 1:64 | yes | https://bigboystudiouk.co.uk/products/ar-box-1-64-bmw-7-series-mk3-e38-750il-white-bmw-official-licensed |
| TM647901 | Time Micro | Time Micro | Volkswagen Beetle RS White | 1:64 | yes | https://bigboystudiouk.co.uk/products/time-micro-x-psc-design-1-64-volkswagen-beetle-rs-white |
| 610502001 | Almost Real | AR Box | Jaguar XJ (X350) British Racing Green | 1:64 | yes | https://bigboystudiouk.co.uk/products/ar-box-1-64-jaguar-xj350-british-racing-green-jaguar-official-licensed |
| 630310011 | Almost Real | AR Box | BMW Isetta TBC set (The Boring Concept), Boring White | 1:64 | no | https://www.aliexpress.com/item/1005013212886411.html |

Held from this batch (see corrections.csv): TM643302, TM645024-T, TM641926-2, TM641924-2, TM643701-2, TM643702-2, TM642511-1, TM645611-1, TM641704a, 6K0000301 and 640000301.

## 2026-12-12 20:40 (UK)

- Commit: 3ac5c4f383db5b5a88a69978490f6723efb1343a
- Patched on top of: p/app-13549336cbb5.js
- New bundle: p/app-c8f27100f3ed.js
- Catalogue rows: 80,517 to 80,694 (177 added, appended at the end)
- Detail slots: 177 blank slots appended to p/d/322.json (17 to 194). DETAIL_VER 4d86da50ac0d to 49f9755eb5b9.
- Photos added: none
- catalogue_publish.txt: 177 lines appended
- Supabase backup note: handover/backups/catalogue_releases_2026-12-12_2040_before_modelmatic_batch.json (no existing rows were affected; table held 80,697 rows before)
- Supabase: 177 rows inserted into public.catalogue_releases (121 Cartrix, 39 Jada, 15 ModelModel, 1 Triple9 Collection, 1 COLLAB64), none skipped; table 80,697 to 80,874. No existing row updated or deleted.
- Record source: modelmatic-sku for every row (Rodrigo's instruction of 12 Dec 2026, 20:23). No maker page was found to confirm any of them, so none is marked maker-site.
- Code checks: Jada item numbers are Modelmatic's stock code without its JD-scale prefix; 15 of 16 tried matched 3000toys' item number for the same model (31116 did not and is held). ModelModel: 13 of 16 codes appear unchanged in Horizon Diecast's titles for the same models. Cartrix: AGR Models prints CTLE64045 and CTLE64017 for the same figures, so codes are written CT + series + number with no hyphen (Modelmatic writes CT-LE64045); the CTPL codes follow the same form but no second shop was found for them. Curitiba: CWB64-002-LMW22 also printed by Model Citizen Diecast. Triple9: T9-43081 is stated in Modelmatic's own description only.
- The Curitiba car is stored like the existing CWB64-002-LMTC22: brand COLLAB64, maker Tarmac Works, collab 'Tarmac Works x Curitiba64'.
- Released: all 177 marked released (in stock or sold out at Modelmatic).
- Local check (1280 px and 390 px): completion flag set, no page errors, same five signed-out console lines as before, overall count 79,565 to 79,742 (+177), brand filters Jada 39, Cartrix 121, ModelModel 15, new codes found by search (a bare five-digit Jada number is easier to find by name).

| Code | Brand shown | Name | Scale | Modelmatic stock code | Source URL |
|---|---|---|---|---|---|
| MM64-RX7FDR-002 | ModelModel | Mazda RX7 FD Rocket Bunny (White) | 1:64 | MM64-RX7FDR-002 | https://modelmatic.uk/products/mazda-rx7-fd-rocket-bunny-white |
| MM64-RX7FDR-001 | ModelModel | Mazda RX7 FD Rocket Bunny (Black) | 1:64 | MM64-RX7FDR-001 | https://modelmatic.uk/products/mazda-rx7-fd-rocket-bunny-black |
| MM64-PM-009 | ModelModel | Pandem Mustang Moontech (Blue) | 1:64 | MM64-PM-009 | https://modelmatic.uk/products/pandem-mustang-moontech-blue |
| MM64-PM-004 | ModelModel | Pandem Mustang Moontech (Red) | 1:64 | MM64-PM-004 | https://modelmatic.uk/products/pandem-mustang-moontech-red |
| MM64-Alphard-004 | ModelModel | Toyota Alphard, Customized Version (Liquid Metallic Silver) | 1:64 | MM64-Alphard-004 | https://modelmatic.uk/products/toyota-alphard-customized-version-liquid-metallic-silver |
| MM64-Alphard-003 | ModelModel | Toyota Alphard, Customized Version (Andrea Metallic Purple) | 1:64 | MM64-Alphard-003 | https://modelmatic.uk/products/toyota-alphard-customized-version-andrea-metallic-purple |
| MM64-S15-APA | ModelModel | Vertex Nissan Silvia S15, APAxpo Exclusive Model | 1:64 | MM64-S15-APA | https://modelmatic.uk/products/vertex-nissan-silvia-s15-apaxpo-exclusive-model |
| MM64-180SX-APA26 | ModelModel | Rocket Bunny Nissan 180SX, APAxpo Exclusive Model | 1:64 | MM64-180SX-APA26 | https://modelmatic.uk/products/rocket-bunny-nissan-180sx-apaxpo-exclusive-model |
| CTPL24038 | Cartrix | Griff Tannen Figure with bat, Back to the Future II | 1:24 | CT-PL24038 | https://modelmatic.uk/products/1-24-griff-tannen-figure-with-bat-back-to-the-future-ii |
| CTPL24037 | Cartrix | Old Biff Tannen Figure with walking stick, Back to the Future II | 1:24 | CT-PL24037 | https://modelmatic.uk/products/1-24-old-biff-tannen-figure-with-walking-stick-back-to-the-future-ii |
| CTLE64096 | Cartrix | Rich Tannen Figure, Back to the Future II | 1:64 | CT-LE64096 | https://modelmatic.uk/products/1-64-rich-tannen-figure-back-to-the-future-ii |
| CTLE64095 | Cartrix | Bulford Tannen Figure, Back to the Future III | 1:64 | CT-LE64095 | https://modelmatic.uk/products/1-64-bulford-tannen-figure-back-to-the-future-iii |
| MM64-FD2-001A | ModelModel | Honda Civic Type-R FD2 2009 (White) | 1:64 | MM64-FD2-001A | https://modelmatic.uk/products/honda-civic-type-r-fd2-2009-white |
| MM64-FD2-001 | ModelModel | Honda Civic Type-R FD2 #1 Exciting Cup One Make Race 2009 | 1:64 | MM64-FD2-001 | https://modelmatic.uk/products/honda-civic-type-r-fd2-1-exciting-cup-one-make-race-2009 |
| MM64-RWB930-006 | ModelModel | RWB 930 Tiffany (Blue) | 1:64 | MM64-RWB930-006 | https://modelmatic.uk/products/rwb-930-tiffany-blue |
| CTLE64091 | Cartrix | Detective James Crockett Figure, Miami Vice | 1:64 | CT-LE64091 | https://modelmatic.uk/products/1-64-detective-james-crockett-figure-miami-vice |
| CTLE64092 | Cartrix | Detective Ricardo Tubbs Figure, Miami Vice | 1:64 | CT-LE64092 | https://modelmatic.uk/products/1-64-detective-ricardo-tubbs-figure-miami-vice |
| CTLE64094 | Cartrix | Vincent Vega Figure, Pulp Fiction | 1:64 | CT-LE64094 | https://modelmatic.uk/products/1-64-vincent-vega-figure-pulp-fiction |
| CTLE64093 | Cartrix | Jules Winnfield Figure, Pulp Fiction | 1:64 | CT-LE64093 | https://modelmatic.uk/products/1-64-jules-winnfield-figure-pulp-fiction |
| MM64-RWB930-005 | ModelModel | RWB 930 (Yellow) | 1:64 | MM64-RWB930-005 | https://modelmatic.uk/products/rwb-930-yellow |
| MM64-RWB930-002 | ModelModel | RWB 930, Kamiwaza (White) | 1:64 | MM64-RWB930-002 | https://modelmatic.uk/products/rwb-930-kamiwaza-white |
| CTLE64088 | Cartrix | "Howling Mad" Murdock Figure, The A-Team | 1:64 | CT-LE64088 | https://modelmatic.uk/products/1-64-howling-mad-murdock-figure-the-a-team |
| CTLE64090 | Cartrix | Templeton "Face" Peck Figure, The A-Team | 1:64 | CT-LE64090 | https://modelmatic.uk/products/1-64-templeton-face-peck-figure-the-a-team |
| CTLE64089 | Cartrix | John "Hannibal" Smith Figure, The A-Team | 1:64 | CT-LE64089 | https://modelmatic.uk/products/1-64-john-hannibal-smith-figure-the-a-team-figure |
| CTLE64084 | Cartrix | Old Biff Tannen Figure with walking stick, Back to the Future II | 1:64 | CT-LE64084 | https://modelmatic.uk/products/1-64-old-biff-tannen-figure-with-walking-stick-back-to-the-future-ii |
| CTLE64078 | Cartrix | Alfred Figure, Batman | 1:64 | CT-LE64078 | https://modelmatic.uk/products/1-64-alfred-figure-batman |
| CTPL100 | Cartrix | Old Biff Tannen Figure, Back to the Future | 1:43 | CT-CTPL100 | https://modelmatic.uk/products/1-43-old-biff-tannen-figure-back-to-the-future |
| CTPL101 | Cartrix | Old Biff Tannen Figure with walking stick, Back to the Future II | 1:43 | CT-CTPL101 | https://modelmatic.uk/products/1-43-old-biff-tannen-figure-with-walking-stick-back-to-the-future-ii |
| CTPL24036 | Cartrix | Old Biff Tannen Figure, Back to the Future | 1:24 | CT-PL24036 | https://modelmatic.uk/products/1-24-old-biff-tannen-figure-back-to-the-future |
| CTPL24028 | Cartrix | Arnie Cunningham Figure, Christine | 1:24 | CT-PL24028 | https://modelmatic.uk/products/1-24-arnie-cunningham-figure-christine |
| CTPL18053 | Cartrix | Luke Dukes Figure, The Dukes of Hazzard | 1:18 | CT-PL18053 | https://modelmatic.uk/products/1-18-luke-dukes-figure-the-dukes-of-hazzard |
| CTPL102 | Cartrix | Griff Tannen Figure with bat, Back to the Future II | 1:43 | CT-CTPL102 | https://modelmatic.uk/products/1-43-griff-tannen-figure-with-bat-back-to-the-future-ii |
| CTLE64086 | Cartrix | Griff Tannen Figure with bat, Back to the Future II | 1:64 | CT-LE64086 | https://modelmatic.uk/products/1-64-griff-tannen-figure-back-to-the-future-ii |
| CTPL18051 | Cartrix | Daisy Dukes, The Dukes of Hazzard | 1:18 | CT-PL18051 | https://modelmatic.uk/products/1-18-daisy-dukes-the-dukes-of-hazzard |
| CTPL24032 | Cartrix | Luke Dukes Figure, The Dukes of Hazzard | 1:24 | CT-PL24032 | https://modelmatic.uk/products/1-24-bo-dukes-figure-the-dukes-of-hazzard |
| CTPL24031 | Cartrix | Bo Dukes Figure, The Dukes of Hazzard | 1:24 | CT-PL24031 | https://modelmatic.uk/products/1-24-luke-dukes-figure-the-dukes-of-hazzard |
| CTPL24033 | Cartrix | Daisy Dukes, The Dukes of Hazzard | 1:24 | CT-PL24033 | https://modelmatic.uk/products/1-24-daisy-dukes-the-dukes-of-hazzard |
| CTPL24017 | Cartrix | Marty McFly "Western" Figure, Back to the Future III | 1:24 | CT-PL24017 | https://modelmatic.uk/products/1-24-marty-mcfly-western-figure-back-to-the-future-iii |
| CTPL24016 | Cartrix | Doc Brown "Western" Figure, Back to the Future III | 1:24 | CT-PL24016 | https://modelmatic.uk/products/1-24-doc-brown-western-figure-back-to-the-future-iii |
| CTPL24025 | Cartrix | Jennifer Parker Figure, Back to the Future | 1:24 | CT-PL24025 | https://modelmatic.uk/products/1-24-jennifer-parker-figure-back-to-the-future |
| MM64-RWB964-003 | ModelModel | RWB 964 idlers #17 | 1:64 | MM64-RWB964-003 | https://modelmatic.uk/products/rwb-964-idlers-17 |
| MM64-RWB930-003 | ModelModel | RWB 930 (Purple) | 1:64 | MM64-RWB930-003 | https://modelmatic.uk/products/rwb-930-purple |
| CTPL035 | Cartrix | Martin Riggs (Mel Gibson) Figure, Lethal Weapon | 1:43 | CT-PL035 | https://modelmatic.uk/products/1-43-martin-riggs-mel-gibson-figure-lethal-weapon |
| CTLE64074 | Cartrix | Arnie Cunningham Figure, Christine | 1:64 | CT-LE64074 | https://modelmatic.uk/products/1-64-arnie-cunningham-figure-christine |
| CTLE64077 | Cartrix | Jennifer Parker Figure, Back to the Future | 1:64 | CT-LE64077 | https://modelmatic.uk/products/1-64-jennifer-parker-figure-back-to-the-future |
| CTLE64083 | Cartrix | Biff Tannen Figure, Back to the Future | 1:64 | CT-LE64083 | https://modelmatic.uk/products/1-64-biff-tannen-figure-back-to-the-future-1 |
| CTPL095 | Cartrix | Arnie Cunningham Figure, Christine | 1:43 | CT-CTPL095 | https://modelmatic.uk/products/1-43-arnie-cunningham-figure-christine |
| CTPL092 | Cartrix | Jennifer Parker Figure, Back to the Future | 1:43 | CT-CTPL092 | https://modelmatic.uk/products/1-43-jennifer-parker-figure-back-to-the-future |
| 253253020 | Jada | Nano Hollywood Rides, Clock Tower, Back to the Future |  | JD-NANO-253253020 | https://modelmatic.uk/products/nano-hollywood-rides-clock-tower-back-to-the-future |
| CTPL18052 | Cartrix | Bo Duke Figure, The Dukes of Hazzard | 1:18 | CT-PL18052 | https://modelmatic.uk/products/1-18-bo-duke-figure-the-dukes-of-hazzard |
| CTPL18030 | Cartrix | Dr. Winston Zeddemore, Ghostbusters | 1:18 | CT-PL18030 | https://modelmatic.uk/products/1-18-dr-winston-zeddemore-ghostbusters |
| CTPL18029 | Cartrix | Dr. Egon Spengler, Ghostbusters | 1:18 | CT-PL18029 | https://modelmatic.uk/products/1-18-dr-egon-spengler-ghostbusters |
| CTPL18028 | Cartrix | Dr. Raymond "Ray" Stantz, Ghostbusters | 1:18 | CT-PL18028 | https://modelmatic.uk/products/1-18-dr-raymond-ray-stantz-ghostbusters |
| CTPL18027 | Cartrix | Dr. Peter Venkman, Ghostbusters | 1:18 | CT-PL18027 | https://modelmatic.uk/products/1-18-dr-peter-venkman-ghostbusters |
| CTPL18026 | Cartrix | Marty McFly Figure, Back to the Future | 1:18 | CT-PL18026 | https://modelmatic.uk/products/1-18-marty-mcfly-figure-back-to-the-future |
| CTPL18025 | Cartrix | Doc Brown Figure, Back to the Future | 1:18 | CT-PL18025 | https://modelmatic.uk/products/1-18-doc-brown-figure-back-to-the-future |
| CTLE64070 | Cartrix | Clara Clayton Figure, Back to the Future III | 1:64 | CT-LE64070 | https://modelmatic.uk/products/1-64-clara-clayton-figure-back-to-the-future-iii |
| CTLE64069 | Cartrix | Biff Tannen Figure, Back to the Future | 1:64 | CT-LE64069 | https://modelmatic.uk/products/1-64-biff-tannen-figure-back-to-the-future |
| CTPL086 | Cartrix | Axel F Figure, Beverly Hills Cop | 1:43 | CT-CTPL086 | https://modelmatic.uk/products/1-43-axel-f-figure-beverly-hills-cop |
| CTPL088 | Cartrix | Biff Tannen Figure, Back to the Future | 1:43 | CT-CTPL088 | https://modelmatic.uk/products/1-43-biff-tannen-figure-back-to-the-future |
| CTPL001 | Cartrix | Doc Brown Figure, Back to the Future I | 1:43 | CT-CTPL001 | https://modelmatic.uk/products/1-43-doc-brown-figure-back-to-the-future-i |
| CTLE18013 | Cartrix | Burt Reynolds "The Bandit" Figure, Smokey & the Bandit | 1:18 | CT-LE18013 | https://modelmatic.uk/products/1-18-burt-renolds-the-bandit-figure |
| CTLE18009 | Cartrix | Michael Knight Figure, Knight Rider | 1:18 | CT-LE18009 | https://modelmatic.uk/products/1-18-michael-knight-figure-knight-rider |
| CTPL002 | Cartrix | Marty McFly with video camera figure, Back to the Future | 1:43 | CT-CTPL002 | https://modelmatic.uk/products/1-43-marty-mcfly-with-video-camera-figure-back-to-the-future |
| CTPL087 | Cartrix | Ryan Gosling Figure, Drive | 1:43 | CT-CTPL087 | https://modelmatic.uk/products/1-43-ryan-gosling-figure-drive |
| CTPL030 | Cartrix | Robert Patrick Figure, Terminator 2 | 1:43 | CT-CTPL030 | https://modelmatic.uk/products/1-43-robert-patrick-figure-terminator-2 |
| CTLE64064 | Cartrix | Slimer, Ghostbusters | 1:64 | CT-LE64064 | https://modelmatic.uk/products/1-64-slimer-ghostbusters |
| CTLE64050 | Cartrix | Tom Selleck Figure, Magnum, P.I. | 1:64 | CT-LE64050 | https://modelmatic.uk/products/1-64-tom-selleck-figure-magnum-p-i |
| CTLE64036 | Cartrix | Client Eastwood Figure, Gran Torino | 1:64 | CT-LE64036 | https://modelmatic.uk/products/1-64-client-eastwood-figure-gran-torino |
| CTLE64027 | Cartrix | Doc Brown Figure, Back to the Future I | 1:64 | CT-LE64027 | https://modelmatic.uk/products/1-64-doc-brown-figure-back-to-the-future-i |
| CTLE64053 | Cartrix | Set of 4 figures | 1:64 | CT-LE64053 | https://modelmatic.uk/products/1-64-set-of-4-figures |
| CTLE64056 | Cartrix | Daisy Dukes, The Dukes of Hazzard | 1:64 | CT-LE64056 | https://modelmatic.uk/products/1-64-daisy-dukes-the-dukes-of-hazzard |
| CTLE64043 | Cartrix | B.A. Baracus, The A-Team Figure | 1:64 | CT-LE64043 | https://modelmatic.uk/products/1-64-b-a-baracus-the-a-team-figure |
| CWB64-002-LMW22 | COLLAB64 | Porsche 917 KH 24h Le Mans 1971 Winner #22, Curitiba64 | 1:64 | CWB64-002-LMW22 | https://modelmatic.uk/products/porsche-917-kh-24h-le-mans-1971-winner-22 |
| 31441 | Jada | Nano, Stay-Puft 6" with Ecto-1, Ghostbusters |  | JD-NANO-31441 | https://modelmatic.uk/products/nano-stay-puft-6-with-ecto-1-ghostbusters |
| CTLE64059 | Cartrix | Sarah Connor Figure, Terminator | 1:64 | CT-LE64059 | https://modelmatic.uk/products/1-64-sarah-connor-figure-terminator |
| CTLE64068 | Cartrix | Ryan Gosling Figure, Drive | 1:64 | CT-LE64068 | https://modelmatic.uk/products/1-64-ryan-gosling-figure-drive |
| CTLE64029 | Cartrix | Doc Brown Figure, Back to the Future II | 1:64 | CT-LE64029 | https://modelmatic.uk/products/1-64-doc-brown-figure-back-to-the-future-ii |
| CTLE64061 | Cartrix | Dr. Raymond "Ray" Stantz, Ghostbusters | 1:64 | CT-LE64061 | https://modelmatic.uk/products/1-64-dr-raymond-ray-stantz-ghostbusters |
| CTLE64060 | Cartrix | Dr. Peter Venkman, Ghostbusters | 1:64 | CT-LE64060 | https://modelmatic.uk/products/1-64-dr-peter-venkman-ghostbusters |
| CTLE64062 | Cartrix | Dr. Egon Spengler, Ghostbusters | 1:64 | CT-LE64062 | https://modelmatic.uk/products/1-64-dr-egon-spengler-ghostbusters |
| CTLE64063 | Cartrix | Dr. Winston Zeddemore, Ghostbusters | 1:64 | CT-LE64063 | https://modelmatic.uk/products/1-64-dr-winston-zeddemore-ghostbusters |
| CTPL073 | Cartrix | Sergeant David Michael Starsky Figure, Starsky & Hutch | 1:43 | CT-CTPL073 | https://modelmatic.uk/products/1-43-sergeant-david-michael-starsky-figure-starsky-hutch |
| CTLE18018 | Cartrix | Sergeant David Michael Starsky Figure | 1:18 | CT-LE18018 | https://modelmatic.uk/products/1-18-sergeant-david-michael-starsky-figure |
| CTLE18019 | Cartrix | Sergeant Kenneth Richard "Hutch" Hutchinson Figure | 1:18 | CT-LE18019 | https://modelmatic.uk/products/1-18-sergeant-kenneth-richard-hutch-hutchinson-figure |
| CTLE64057 | Cartrix | Mr Bean Figure | 1:64 | CT-LE64057 | https://modelmatic.uk/products/1-64-mr-bean-figure |
| CTLE64045 | Cartrix | James Bond "007" Figure | 1:64 | CT-LE64045 | https://modelmatic.uk/products/1-64-james-bond-007-figure |
| CTLE64028 | Cartrix | Marty McFly with video camera figure | 1:64 | CT-LE64028 | https://modelmatic.uk/products/1-64-marty-mcfly-with-video-camera-figure |
| CTPL028 | Cartrix | James Bond "007" Figure | 1:43 | CT-CTPL028 | https://modelmatic.uk/products/1-43-james-bond-007-figure |
| CTPL074 | Cartrix | Sergeant Kenneth Richard "Hutch" Hutchinson, Starsky & Hutch | 1:43 | CT-CTPL074 | https://modelmatic.uk/products/1-43-sergeant-kenneth-richard-hutch-hutchinson-starsky-hutch |
| CTPL079 | Cartrix | Slimer, Ghostbusters | 1:43 | CT-CTPL079 | https://modelmatic.uk/products/1-43-slimmer-ghostbusters |
| CTPL056 | Cartrix | Dr. Winston Zeddemore, Ghostbusters | 1:43 | CT-CTPL056 | https://modelmatic.uk/products/1-43-dr-winston-zeddemore-ghostbusters |
| CTPL055 | Cartrix | Dr. Egon Spengler, Ghostbusters | 1:43 | CT-CTPL055 | https://modelmatic.uk/products/1-43-dr-egon-spengler-ghostbusters |
| CTPL054 | Cartrix | Dr. Raymond "Ray" Stantz, Ghostbusters | 1:43 | CT-CTPL054 | https://modelmatic.uk/products/1-43-dr-raymond-ray-stantz-ghostbusters |
| CTPL053 | Cartrix | Dr. Peter Venkman, Ghostbusters | 1:43 | CT-CTPL053 | https://modelmatic.uk/products/1-43-dr-peter-venkman-ghostbusters |
| 253203095 | Jada | Nano Hollywood Rides, Toretto's Café with Mitsubishi Eclipse and Ford F-150 SVT Lightning, Fast & Furious |  | JD-NANO-253203095 | https://modelmatic.uk/products/nano-hollywood-rides-torettos-cafe-with-mitsubishi-eclipse-and-ford-f-150-svt-lightning-fast-furious |
| CTLE64066 | Cartrix | Kato Figure | 1:64 | CT-LE64066 | https://modelmatic.uk/products/1-64-kato-figure |
| CTLE64065 | Cartrix | Green Hornet Figure | 1:64 | CT-LE64065 | https://modelmatic.uk/products/1-64-green-hornet-figure |
| CTLE64067 | Cartrix | Beverly Hills Cop Axel F Figure | 1:64 | CT-LE64067 | https://modelmatic.uk/products/1-64-beverly-hoills-axel-f-figure |
| CTLE64030 | Cartrix | Marty McFly with hoverboard Figure | 1:64 | CT-LE64030 | https://modelmatic.uk/products/1-64-marty-mcfly-with-hoverboard-figure |
| CTLE64048 | Cartrix | Sergeant David Michael Starsky Figure | 1:64 | CT-LE64048 | https://modelmatic.uk/products/1-64-sergeant-david-michael-starsky-figure |
| CTLE64049 | Cartrix | Sergeant Kenneth Richard "Hutch" Hutchinson Figure | 1:64 | CT-LE64049 | https://modelmatic.uk/products/1-64-sergeant-kenneth-richard-hutch-hutchinson-figure |
| CTLE64010 | Cartrix | Carroll Shelby Figure | 1:64 | CT-LE64010 | https://modelmatic.uk/products/1-64-carroll-shelby-figure |
| CTLE64018 | Cartrix | Michael Knight Figure | 1:64 | CT-LE64018 | https://modelmatic.uk/products/1-64-michael-knight-figure |
| CTLE64017 | Cartrix | Dominic Toretto (Vin Diesel) Figure | 1:64 | CT-LE64017 | https://modelmatic.uk/products/1-64-dominic-toretto-vin-diesel-figure |
| CTLE64013 | Cartrix | Rocky Figure with dog | 1:64 | CT-LE64013 | https://modelmatic.uk/products/1-64-rocky-figure-with-dog |
| CTLE64021 | Cartrix | John Wick Figure | 1:64 | CT-LE64021 | https://modelmatic.uk/products/1-64-john-wick-figure |
| CTLE64014 | Cartrix | Vito Corleone Figure, The Godfather Figure | 1:64 | CT-LE64014 | https://modelmatic.uk/products/1-64-vito-corleone-figure-the-godfather-figure |
| CTLE64012 | Cartrix | Ace Ventura Figure, Ace Ventura Pet Detective | 1:64 | CT-LE64012 | https://modelmatic.uk/products/1-64-ace-ventura-figure-ace-ventura-pet-detective |
| CTLE64011 | Cartrix | Ken Block Figure | 1:64 | CT-LE64011 | https://modelmatic.uk/products/1-64-ken-block-figure-1 |
| CTPL038 | Cartrix | Jessie Pickman, Breaking Bad Figure | 1:43 | CT-CTPL038 | https://modelmatic.uk/products/1-43-jessie-pickman-breaking-bad-figure |
| CTPL047 | Cartrix | John Wick Figure | 1:43 | CT-CTPL047 | https://modelmatic.uk/products/1-43-john-wick-figure |
| CTPL046 | Cartrix | Vito Corleone, The Godfather Figure | 1:43 | CT-CTPL046 | https://modelmatic.uk/products/1-43-vito-corleone-the-godfather-figure |
| CTPL045 | Cartrix | Jim Carrey, The Mask Figure | 1:43 | CT-CTPL045 | https://modelmatic.uk/products/1-43-jim-carrey-the-mask-figure |
| CTPL008 | Cartrix | B. A. Baracus, The A-Team Figure | 1:43 | CT-CTPL008 | https://modelmatic.uk/products/1-43-b-a-baracus-the-a-team-figure |
| CTPL037 | Cartrix | Dominic Toretto (Vin Diesel) Figure | 1:43 | CT-CTPL037 | https://modelmatic.uk/products/1-43-vin-diesel-figure |
| CTLE64015 | Cartrix | Jessie Pinkman Figure, Breaking Bad | 1:64 | CT-LE64015 | https://modelmatic.uk/products/1-64-jessie-pinkman-figure-breaking-bad |
| CTLE64002 | Cartrix | Walter White Figure, Breaking Bad | 1:64 | CT-LE64002 | https://modelmatic.uk/products/1-64-walter-white-figure-breaking-bad |
| CTLE64004 | Cartrix | Ken Block Figure | 1:64 | CT-LE64004 | https://modelmatic.uk/products/1-64-ken-block-figure |
| CTLE64003 | Cartrix | T1000 Terminator Figure (Silver) | 1:64 | CT-LE64003 | https://modelmatic.uk/products/1-64-t1000-terminator-figure-silver |
| CTLE64007 | Cartrix | Marilyn Monroe Figure | 1:64 | CT-LE64007 | https://modelmatic.uk/products/1-64-marilyn-monroe-figure |
| CTLE64006 | Cartrix | Burt Renolds "The Bandit" Figure | 1:64 | CT-LE64006 | https://modelmatic.uk/products/1-64-burt-renolds-the-bandit-figure |
| CTLE64008 | Cartrix | T1000 Terminator Figure | 1:64 | CT-CTLE64008 | https://modelmatic.uk/products/1-64-t1000-terminator-figure |
| CTPL043 | Cartrix | Arnie Figure, Terminator | 1:43 | CT-CTPL043 | https://modelmatic.uk/products/1-43-t1000-terminator-figure |
| 34915 | Jada | Nano Hollywood Rides, Final Race Diorama with Toyota Supra and Dodge Charger, Fast & Furious |  | JD-NANO-34915 | https://modelmatic.uk/products/nano-hollywood-rides-final-race-diorama-with-toyota-supra-and-dodge-charger-fast-furious |
| 253211003 | Jada | Nano Hollywood Rides, The Batman (Batmobile, Batcycle & 1963 Chevrolet Corvette) |  | JD-NANO-253211003 | https://modelmatic.uk/products/nano-hollywood-rides-the-batman-batmobile-batcycle-1963-chevrolet-corvette |
| CTPL24006 | Cartrix | James Bond "007" Figure | 1:24 | CT-PL24006 | https://modelmatic.uk/products/1-24-james-bond-007-figure |
| CTPL022 | Cartrix | Burt Renolds "The Bandit" Figure | 1:43 | CT-PL022 | https://modelmatic.uk/products/1-43-burt-renolds-the-bandit-figure |
| CTPL025 | Cartrix | Vilma Figure | 1:43 | CT-PL025 | https://modelmatic.uk/products/1-43-vilma-figure |
| CTPL24005 | Cartrix | Burt Renolds "The Bandit" Figure | 1:24 | CT-PL24005 | https://modelmatic.uk/products/1-24-burt-renolds-the-bandit-figure |
| CTPL027 | Cartrix | Shaggy Figure | 1:43 | CT-PL027 | https://modelmatic.uk/products/1-43-shaggy-figure |
| CTPL026 | Cartrix | Fred Figure | 1:43 | CT-PL026 | https://modelmatic.uk/products/1-43-fred-figure |
| CTPL024 | Cartrix | Daphne Figure | 1:43 | CT-PL024 | https://modelmatic.uk/products/1-43-daphne-figure |
| CTPL023 | Cartrix | Scooby Doo Figure | 1:43 | CT-PL023 | https://modelmatic.uk/products/1-43-scooby-doo-figure |
| CTPL24001 | Cartrix | Doc Brown Figure | 1:24 | CT-PL24001 | https://modelmatic.uk/products/1-24-doc-brown-figure |
| CTPL24002 | Cartrix | Marty McFly Figure | 1:24 | CT-PL24002 | https://modelmatic.uk/products/1-24-marty-mcfly-figure |
| CTPL24003 | Cartrix | Michael Knight Figure | 1:24 | CT-PL24003 | https://modelmatic.uk/products/1-24-michael-knight-figure |
| CTPL021 | Cartrix | Marty Mcfly, Doc Brown & Clock Figures | 1:43 | CT-PL021 | https://modelmatic.uk/products/1-43-marty-mcfly-doc-brown-clock-figures |
| CTPL015 | Cartrix | Bo, Daisy & Luke Figures, Dukes of Hazzard | 1:43 | CT-PL015 | https://modelmatic.uk/products/1-43-bo-daisy-luke-figures-dukes-of-hazzard |
| CTPL007 | Cartrix | Classic Batman Figure | 1:43 | CT-PL007 | https://modelmatic.uk/products/1-43-classic-batman-figure |
| CTPL009 | Cartrix | Michael Knight Figure | 1:43 | CT-PL009 | https://modelmatic.uk/products/1-43-michael-knight-figure |
| CTPL006 | Cartrix | The Pink Panther Figure | 1:43 | CT-PL006 | https://modelmatic.uk/products/1-43-the-pink-panther-figure |
| 97604 | Jada | Suki's Honda S2000, 2 Fast & Furious | 1:24 | JD-124-97604 | https://modelmatic.uk/products/1-24-sukis-honda-s2000-2-fast-furious |
| 253253002 | Jada | The Flintstones, The Flintmobile with Fred Flintstone Figure | 1:32 | JD-132-253253002 | https://modelmatic.uk/products/1-32-the-flintstones-the-flintmobile-with-fred-flintstone-figure |
| 33668 | Jada | Nano Hollywood Rides, Dom Toretto's House Display Diorama, Fast & Furious |  | JD-NANO-33668 | https://modelmatic.uk/products/nano-hollywood-rides-dom-torettos-house-display-diorama-fast-furious |
| 253235000 | Jada | Ghostbusters, Echo 1 | 1:24 | JD-124-253235000 | https://modelmatic.uk/products/1-24-ghostbusters-echo-1 |
| 253213008 | Jada | Batman, The Batman Batmobile with Batman Figure | 1:32 | JD-132-253213008 | https://modelmatic.uk/products/1-32-batman-the-batman-batmobile-with-batman-figure |
| 253252000 | Jada | Knight Rider, 1982 Pontiac Firebird (K.I.T.T.) | 1:32 | JD-132-253252000 | https://modelmatic.uk/products/1-32-knight-rider-1982-pontiac-firebird-k-i-t-t |
| 253255037 | Jada | Supernatural, 1967 Chevy Impala SS Sport Sedan with Dean Winchester Figure | 1:24 | JD-124-253255037 | https://modelmatic.uk/products/1-24-supernatural-1967-chevy-impala-ss-sport-sedan-with-dean-winchester-figure |
| 253255001 | Jada | Smokey and the Bandit, 1977 Pontiac Firebird Trans Am with Replica Buckle | 1:24 | JD-124-253255001 | https://modelmatic.uk/products/1-24-smokey-and-the-bandit-1977-pontiac-firebird-trans-am-with-replica-buckle |
| 253232000 | Jada | Ecto-1, Ghostbusters | 1:32 | JD-132-253232000 | https://modelmatic.uk/products/1-32-ecto-1-ghostbusters |
| 253252017 | Jada | Back to the Future I, Time Machine | 1:32 | JD-132-253252017 | https://modelmatic.uk/products/1-32-back-to-the-future-i-time-machine |
| 253201003 | Jada | Nano Hollywood Rides, Fast & Furious (Hellcat, Gladiator & Supra) |  | JD-NANO-253201003 | https://modelmatic.uk/products/nano-hollywood-rides-fast-furious-hellcat-gladiator-supra |
| 253201004 | Jada | Nano Hollywood Rides, Fast & Furious (Lykan, Ice Charger & Toyota Supra) |  | JD-NANO-253201004 | https://modelmatic.uk/products/nano-hollywood-rides-fast-furious-lykan-ice-charger-toyota-supra |
| 253211001 | Jada | Nano Hollywood Rides, Batman (Classic Batmobile, Batcycle & Jokermobile) |  | JD-NANO-253211001 | https://modelmatic.uk/products/nano-hollywood-rides-batman-classic-batmobile-batcycle-jokermobile |
| 253251012 | Jada | Nano Hollywood Rides, Jurassic World (Helicopter, Jeep Wrangler & Ford Explorer) |  | JD-NANO-253251012 | https://modelmatic.uk/products/nano-hollywood-rides-jurassic-world-helicopter-jeep-wrangler-ford-explorer |
| 253111005 | Jada | Nano Hollywood Rides, Transformers (Starscream, Bumblebee & Optimus Prime) |  | JD-NANO-253111005 | https://modelmatic.uk/products/nano-hollywood-rides-transformers-starscream-bumblebee-optimus-prime |
| 31468 | Jada | Back to the Future Part II, Time Machine | 1:24 | JD-124-31468 | https://modelmatic.uk/products/1-24-back-to-the-future-part-ii-time-machine |
| 31124 | Jada | Nano Hollywood Rides, Fast & Furious (Daytona, Supra & Escort) |  | JD-NANO-31124 | https://modelmatic.uk/products/nano-hollywood-rides-fast-furious-daytona-supra-escort |
| 31123 | Jada | Nano Hollywood Rides, Fast & Furious (Charger, Eclipse & F150) |  | JD-NANO-31123 | https://modelmatic.uk/products/nano-hollywood-rides-fast-furious-charger-eclipse-f150 |
| 31942 | Jada | Dom's 1970 Dodge Charger, Fast & Furious | 1:24 | JD-124-31942 | https://modelmatic.uk/products/1-24-doms-1970-dodge-charger-fast-furious |
| 31114 | Jada | Stranger Things, Hopper's Chevy Blazer | 1:32 | JD-132-31114 | https://modelmatic.uk/products/1-32-stranger-things-hoppers-chevy-blazer |
| T9-43081 | Triple9 Collection | Volvo 165 Estate 1983 Dark Green, with roof rack and driver figure | 1:43 | T9-43081 | https://modelmatic.uk/products/1-43-volvo-165-1983 |
| 31119 | Jada | Nano Hollywood Rides, Harry Potter |  | JD-NANO-31119 | https://modelmatic.uk/products/nano-hollywood-rides-harry-potter |
| 31125 | Jada | Nano Hollywood Rides, Transformers |  | JD-NANO-31125 | https://modelmatic.uk/products/nano-hollywood-rides-transformers |
| 32083 | Jada | Nano Hollywood Rides, G.I. Joe |  | JD-NANO-32083 | https://modelmatic.uk/products/nano-hollywood-rides-g-i-joe |
| 31583 | Jada | Nano Hollywood Rides, Back to the Future |  | JD-NANO-31583 | https://modelmatic.uk/products/nano-hollywood-rides-back-to-the-future |
| 32040 | Jada | Scooby-Doo!, Mystery Machine | 1:32 | JD-132-32040 | https://modelmatic.uk/products/1-32-scooby-doo-mystery-machine |
| 32166 | Jada | Back to the Future III, Time Machine | 1:24 | JD-124-32166 | https://modelmatic.uk/products/1-24-back-to-the-future-iii-time-machine |
| 31127 | Jada | Harry Potter, 1959 Ford Anglia with figure | 1:24 | JD-124-31127 | https://modelmatic.uk/products/1-24-harry-potter-1959-ford-anglia |
| 31720 | Jada | Scooby-Doo!, Mystery Machine with Shaggy & Scooby Doo figures | 1:24 | JD-124-31720 | https://modelmatic.uk/products/1-24-scooby-doo-mystery-machine-with-shaggy-scooby-doo-figures |
| 31115 | Jada | Knight Rider, K.A.R.R. | 1:24 | JD-124-31115 | https://modelmatic.uk/products/1-24-knight-rider-k-a-r-r |
| 31110 | Jada | Stranger Things, Billy's 1979 Chevy Camaro Z28 | 1:24 | JD-124-31110 | https://modelmatic.uk/products/1-24-stranger-things-billys-1979-chevy-camaro-z28 |
| 31111 | Jada | Stranger Things, Hopper's Chevy Blazer with Police Badge | 1:24 | JD-124-31111 | https://modelmatic.uk/products/1-24-stranger-things-hoppers-chevy-blazer-with-police-badge |
| 30540 | Jada | Deadpool, Tacos El Guero Truck with figure | 1:24 | JD-124-30540 | https://modelmatic.uk/products/1-24-deadpool-tacos-el-guero-truck-with-figure |
| 31113 | Jada | Stranger Things, Billy's 1979 Chevy Camaro Z28 | 1:32 | JD-132-31113 | https://modelmatic.uk/products/1-32-stranger-things-billys-1979-chevy-camaro-z28 |
| 97071 | Jada | Peterbilt Model 387 Car Carrier, Furious 7 (2015) |  | JD-97071 | https://modelmatic.uk/products/peterbilt-model-387-car-carrier-furious-7-2015 |

Held from this batch: see needs_code.csv (RMZ City, Donbful, KJ Miniatures, First 43, 13 Cartrix accessories and clashes, ModelModel LI64-A90-APA26) and corrections.csv (J-Collection, Jada 30541 and 31116).

## 2026-12-12 21:50 (UK)

- Commit: 5a9a39052306bc1da14429a4da4564e5233820e5
- Patched on top of: p/app-c8f27100f3ed.js
- New bundle: p/app-337cc6f2a74c.js
- Catalogue rows: 80,694 to 83,167 (2,473 Greenlight 1:64 rows added, appended at the end)
- Detail slots: p/d/322.json filled to 250; new blocks p/d/323.json to p/d/332.json (332 holds 167). DETAIL_BLOCKS 323 to 333. DETAIL_VER 49f9755eb5b9 to 88477190efd9.
- Photos added: none
- catalogue_publish.txt: 2,473 lines appended
- Supabase backup note: handover/backups/catalogue_releases_2026-12-12_2150_before_greenlight_batch.json
- Supabase: 2,473 rows inserted into public.catalogue_releases (two statements, 2,355 and 118), none skipped; table 80,874 to 83,347. A fingerprint of code and marque for the new rows matches the bundle. No existing row updated or deleted.
- Record source: modelmatic-sku. Brand shown and maker: Greenlight. Each row carries b (the five-digit number), like the existing Greenlight rows.
- Code form: Greenlight's item number (five digits, plus the assortment letter where there is one), read from Modelmatic's stock code after its GL- and series prefix, for example GL-RE16-41160-B gives 41160-B. Check: 280 Modelmatic codes read this way were already on the site, and every one of them carries a matching name there.
- Duplicate check, row by row: code (ignoring punctuation and case) against all 80,694 rows, then name against every existing Greenlight row. 76 rows whose name matched an existing row under another code were not added and are in corrections.csv.
- Not added: 348 Modelmatic listings with other stock code forms (Green Machine chase versions, damaged items, multi-option listings, 1:18, 1:24 and 1:43), 195 codes in the 1xxxx and 8xxxx families that Modelmatic does not file under 1:64, and 280 codes already on the site.
- Marque: the make named in Modelmatic's title; 147 rows with no make in the title (tanks, trailers, tractors and similar) carry Other.
- Released: all marked released (in stock or sold out at Modelmatic).
- Local check (1280 px and 390 px): completion flag set, no page errors, same five signed-out console lines as before, overall count 79,742 to 82,215 (+2,473), new codes found by search.

| Code | Name | Marque | Modelmatic stock code | Source URL |
|---|---|---|---|---|
| 39150-D | 1972 Oldsmobile 4-4-2 "The Complete Escape Machine" | Oldsmobile | GL-VA11-39150-D | https://modelmatic.uk/products/1972-oldsmobile-4-4-2-the-complete-escape-machine |
| 39150-B | 1961 Harvester Scout "Meet the Scout!" | Other | GL-VA11-39150-B | https://modelmatic.uk/products/1961-harvester-scout-meet-the-scout |
| 36110-F | Volkswagen Classic Beetle, Corpo de Bombeiros da Polícia Militar | Volkswagen | GL-VD20-36110-F | https://modelmatic.uk/products/volkswagen-classic-beetle-corpo-de-bombeiros-da-policia-militar |
| 36110-B | 1964 Volkswagen Panel Van, Goodyear | Volkswagen | GL-VD20-36110-B | https://modelmatic.uk/products/1964-volkswagen-panel-van-goodyear |
| 13360-F | 2017 Ford Shelby GT350 (Magnetic with Blue Stripes) | Shelby | GL-MU29-13360-F | https://modelmatic.uk/products/2017-ford-shelby-gt350-magnetic-with-blue-stripes |
| 97160-E | 1991 Ford F-150 XLT Lariat with Camper Shell & Spare Tires (Deluxe Two-Tone Deep Shadow Blue & Tan) | Ford | GL-HS16-97160-E | https://modelmatic.uk/products/1991-ford-f-150-xlt-lariat-with-camper-shell-spare-tires-deluxe-two-tone-deep-shadow-blue-tan |
| 68060-F | 1991 Ford LTD Crown Victoria (Light Titanium Metallic) | Ford | GL-SF06-68060-F | https://modelmatic.uk/products/1991-ford-ltd-crown-victoria-light-titanium-metallic |
| 68060-E | 1986 GMC Suburban (Indian Bronze and Doeskin Tan) | GMC | GL-SF06-68060-E | https://modelmatic.uk/products/1986-gmc-suburban-indian-bronze-and-doeskin-tan |
| 68060-C | 1974 Ford Thunderbird (Blue Starfire) | Ford | GL-SF06-68060-C | https://modelmatic.uk/products/1974-ford-thunderbird-blue-starfire |
| 68060-B | 1971 AMC Javelin AMX (Matador Red with White Hood Stripe) | AMC | GL-SF06-68060-B | https://modelmatic.uk/products/1971-amc-javelin-amx-matador-red-with-white-hood-stripe |
| 67060-F | 2020 Ford F-150 XLT, AMR Safety Team | Ford | GL-FR02-67060-F | https://modelmatic.uk/products/2020-ford-f-150-xlt-amr-safety-team |
| 67060-B | 1991 Chevrolet Suburban Ambulance, Glacier County EMS, Cut Bank, Montana | Chevrolet | GL-FR02-67060-B | https://modelmatic.uk/products/1991-chevrolet-suburban-ambulance-glacier-county-ems-cut-bank-montana |
| 63070-C | 1963 Chevrolet Impala SS Convertible Top Up (Bronze Metallic) | Chevrolet | GL-CL06-63070-C | https://modelmatic.uk/products/1963-chevrolet-impala-ss-convertible-top-up-bronze-metallic |
| 62030-F | NCIS: Hawaii, 2018 Dodge Durango GT Blacktop | Dodge | GL-HW42-62030-F | https://modelmatic.uk/products/ncis-hawaii-2018-dodge-durango-gt-blacktop |
| 62030-D | Pawn Stars, 1947 Dodge Power Wagon | Dodge | GL-HW42-62030-D | https://modelmatic.uk/products/pawn-stars-1947-dodge-power-wagon |
| 62030-B | Airplane!, 1970 Ford Club Wagon Ambulance | Ford | GL-HW42-62030-B | https://modelmatic.uk/products/airplane-1970-ford-club-wagon-ambulance |
| 62030-A | Yellowstone, 2013 Ram 1500 - County Sheriff | Dodge | GL-HW42-62030-A | https://modelmatic.uk/products/yellowstone-2013-ram-1500-county-sheriff |
| 46150-F | 2023 Ram 3500 Laramie Dually, Los Angeles Police Department (LAPD) | Dodge | GL-DD15-46150-F | https://modelmatic.uk/products/2023-ram-3500-laramie-dually-los-angeles-police-department-lapd |
| 46150-D | 2018 Chevrolet Silverado 3500 HD Dually High Country (Cajun Red Metallic) | Chevrolet | GL-DD15-46150-D | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-hd-dually-high-country-cajun-red-metallic |
| 46150-B | 1982 Dodge Ram D350 Dually (Construction Yellow) | Dodge | GL-DD15-46150-B | https://modelmatic.uk/products/1982-dodge-ram-d350-dually-construction-yellow |
| 43040-F | 2023 Chevrolet Tahoe Police Pursuit Vehicle (PPV), New Hampshire State Police | Chevrolet | GL-HP46-43040-F | https://modelmatic.uk/products/2023-chevrolet-tahoe-police-pursuit-vehicle-ppv-new-hampshire-state-police |
| 43040-E | 2001 Jeep Cherokee, Michigan State Police | Jeep | GL-HP46-43040-E | https://modelmatic.uk/products/2001-jeep-cherokee-michigan-state-police |
| 43040-C | 1988 Ford LTD Crown Victoria Wagon, Illinois State Police | Ford | GL-HP46-43040-C | https://modelmatic.uk/products/1988-ford-ltd-crown-victoria-wagon-illinois-state-police |
| 41155-D | 1979 Volkswagen Type 2 Panel Van, Shell Oil | Volkswagen | GL-SH02-41155-D | https://modelmatic.uk/products/1979-volkswagen-type-2-panel-van-shell-oil |
| 41155-C | 1968 Harvester Scout, Shell Oil | Other | GL-SH02-41155-C | https://modelmatic.uk/products/1968-harvester-scout-shell-oil |
| 41155-A | 1949 Dodge Power Wagon Wrecker, Shell Oil | Dodge | GL-SH02-41155-A | https://modelmatic.uk/products/1949-dodge-power-wagon-wrecker-shell-oil |
| 39150-E | 1976 Ford Thunderbird "Treat Yourself to One of the World's Great Luxury Car Buys" | Ford | GL-VA11-39150-E | https://modelmatic.uk/products/1976-ford-thunderbird-treat-yourself-to-one-of-the-worlds-great-luxury-car-buys |
| 43014-A | Hot Pursuit 1976-77 Pontiac LeMans Enforcer (White) | Pontiac | GL-HB-43014-A | https://modelmatic.uk/products/hot-pursuit-1976-77-pontiac-lemans-enforcer-white |
| 30502 | 1987 Ford F-350 Mini Pumper Fire Truck - FDNY (The Official Fire Department City of New York) | Ford | GL-HB-30502 | https://modelmatic.uk/products/1987-ford-f-350-mini-pumper-fire-truck-fdny-the-official-fire-department-city-of-new-york |
| 51523 | 1986 Jeep Cherokee Wagoneer, Gulf Oil (Indonesia Exclusive) | Jeep | GL-HB-51523 | https://modelmatic.uk/products/1986-jeep-cherokee-wagoneer-gulf-oil-indonesia-exclusive |
| 67065 | 1992 Ford F-350 Ambulance, Dallas Police Crime Scene, Dallas Texas | Ford | GL-HB-67065 | https://modelmatic.uk/products/1992-ford-f-350-ambulance-dallas-police-crime-scene-dallas-texas |
| 30488 | 1984 Chevrolet Monte Carlo, All-Star Racing (Hendrick Motorsports) #5 First Win Tribute | Chevrolet | GL-HB-30488 | https://modelmatic.uk/products/1984-chevrolet-monte-carlo-all-star-racing-hendrick-motorsports-5-first-win-tribute |
| 42775 | 2019 Dodge Durango, New York City Police Dept (NYPD) with NYPD Squad Number Decal Sheet | Dodge | GL-HB-42775 | https://modelmatic.uk/products/2019-dodge-durango-new-york-city-police-dept-nypd-with-nypd-squad-number-decal-sheet |
| 42773 | 1977 Plymouth Fury, New York City Police Dept (NYPD) with NYPD Squad Number Decal Sheet | Plymouth | GL-HB-42773 | https://modelmatic.uk/products/1977-plymouth-fury-new-york-city-police-dept-nypd-with-nypd-squad-number-decal-sheet |
| 30498 | 1965 Shelby Cobra 427 S/C, Carroll Shelby Centennial (Guardsman Blue with White Stripes) | Shelby | GL-HB-30498 | https://modelmatic.uk/products/1965-shelby-cobra-427-s-c-carroll-shelby-centennial-guardsman-blue-with-white-stripes |
| 30495 | 1969 Chevrolet Camaro, Kyle Larson, Hendrick Motorsports First Win Tribute, March 7, 2021, Las Vegas, NV | Chevrolet | GL-HB-30495 | https://modelmatic.uk/products/1969-chevrolet-camaro-kyle-larson-hendrick-motorsports-first-win-tribute-march-7-2021-las-vegas-nv |
| 35290-D | 1979 Ford F250 Ranger Lifted with Rollbar Mounted Spare Tire (Gold Metallic) | Ford | GL-AT16-35290-D | https://modelmatic.uk/products/1979-ford-f250-ranger-lifted-with-rollbar-mounted-spare-tire-gold-metallic |
| 33250-C | International Durastar 4400 Delivery Truck, Gulf Oil | International | GL-HD25-33250-C | https://modelmatic.uk/products/international-durastar-4400-delivery-truck-gulf-oil |
| 35280-F | 2023 Chevrolet Silverado 1500 Custom With Camper Shell (Sterling Gray Metallic) | Chevrolet | GL-BC13-35280-F | https://modelmatic.uk/products/2023-chevrolet-silverado-1500-custom-with-camper-shell-sterling-gray-metallic |
| 35280-E | 1991 Ford F-250 XL 4X4 with Snow Plow (Deep Shadow Blue Metallic) | Ford | GL-BC13-35280-E | https://modelmatic.uk/products/1991-ford-f-250-xl-4x4-with-snow-plow-deep-shadow-blue-metallic |
| 35280-D | 1987 Chevrolet Suburban K20 Custom Deluxe (Construction Yellow) | Chevrolet | GL-BC13-35280-D | https://modelmatic.uk/products/1987-chevrolet-suburban-k20-custom-deluxe-construction-yellow |
| 35280-C | 1982 Dodge Ram D-250 (DOT Orange) | Dodge | GL-BC13-35280-C | https://modelmatic.uk/products/1982-dodge-ram-d-250-dot-orange |
| 35280-A | 1965 Harvester Scout Half Cab Pickup (Aspen Green) | Other | GL-BC13-35280-A | https://modelmatic.uk/products/1965-harvester-scout-half-cab-pickup-aspen-green |
| 32310-A | Greenlight Hitch & Tow, 1961 Nissan Patrol Hard Top with Utility Trailer (Blue & White) | Nissan | GL-HT31-32310-A | https://modelmatic.uk/products/1961-nissan-patrol-hard-top-with-utility-trailer-blue-white |
| 32310-B | Greenlight Hitch & Tow, 1978 Ford F-150 Ranger Explorer with Canoe Trailer with Canoe Rack, Canoe and Kayak (Maroon with Orange Explorer Stripes) | Ford | GL-HT31-32310-B | https://modelmatic.uk/products/1978-ford-f-150-ranger-explorer-with-canoe-trailer-with-canoe-rack-canoe-and-kayak-maroon-with-orange-explorer-stripes |
| 32310-C | Greenlight Hitch & Tow, 1987 Chevrolet C20, LAPD Search & Rescue Mounted Platoon with Horse Trailer | Chevrolet | GL-HT31-32310-C | https://modelmatic.uk/products/1987-chevrolet-c20-lapd-search-rescue-mounted-platoon-with-horse-trailer |
| 32310-D | Greenlight Hitch & Tow, 1991 Dodge Ram Power Ram 250 with Heavy Duty Car Hauler (Red & White) | Dodge | GL-HT31-32310-D | https://modelmatic.uk/products/1991-dodge-ram-power-ram-250-with-heavy-duty-car-hauler-red-white |
| 31170-A | 1966 Dodge D-100 and 1969 Dodge Charger “Super Charger” - Mr. Norm's with Enclosed Car Hauler | Dodge | GL-RHT05-31170-A | https://modelmatic.uk/products/1966-dodge-d-100-and-1969-dodge-charger-super-charger-mr-norms-with-enclosed-car-hauler |
| 28150-F | 2024 Ram 2500 Laramie | Dodge | GL-BB29-28150-F | https://modelmatic.uk/products/2024-ram-2500-laramie |
| 28150-E | 1990 Ford F-150 XL | Ford | GL-BB29-28150-E | https://modelmatic.uk/products/1990-ford-f-150-xl |
| 28150-D | 1985 Chevrolet Suburban C10 Custom Deluxe | Chevrolet | GL-BB29-28150-D | https://modelmatic.uk/products/1985-chevrolet-suburban-c10-custom-deluxe |
| 28150-C | 1972 Cadillac Eldorado Fleetwood Convertible | Cadillac | GL-BB29-28150-C | https://modelmatic.uk/products/1972-cadillac-eldorado-fleetwood-convertible |
| 28150-B | 1969 Harvester Scout Lifted | Other | GL-BB29-28150-B | https://modelmatic.uk/products/1969-harvester-scout-lifted |
| 28150-A | 1948 Ford Fordor Super Deluxe Lowrider | Ford | GL-BB29-28150-A | https://modelmatic.uk/products/1948-ford-fordor-super-deluxe-lowrider |
| 13350-B | 1970 Plymouth Hemi ‘Cuda (Alpine White) | Plymouth | GL-MU28-13350-B | https://modelmatic.uk/products/1970-plymouth-hemi-cuda-alpine-white |
| 61040-F | 1984 Chevrolet M1009 CUCV, US Air Force Security Police | Chevrolet | GL-BA04-61040-F | https://modelmatic.uk/products/1984-chevrolet-m1009-cucv-us-air-force-security-police |
| 61040-E | 1972 AMC Matador - U.S. Air Force | AMC | GL-BA04-61040-E | https://modelmatic.uk/products/1972-amc-matador-u-s-air-force |
| 61040-C | 1943 M4 Sherman Tank US Army World War II, 13th Armored Regiment, 1st Armored Division, Tunisia, March 1943 | Other | GL-BA04-61040-C | https://modelmatic.uk/products/1943-m4-sherman-tank-us-army-world-war-ii-13th-armored-regiment-1st-armored-division-tunisia-march-1943 |
| 61040-B | 1942 Willys MB Jeep - British Army Command Car | Jeep | GL-BA04-61040-B | https://modelmatic.uk/products/1942-willys-mb-jeep-british-army-command-car |
| 54100-F | 1971 Dodge Challenger Convertible, Joyriding Gina | Dodge | GL-GP06-54100-F | https://modelmatic.uk/products/1971-dodge-challenger-convertible-joyriding-gina |
| 54100-C | 1970 Jeep DJ-5, Mail Munch Mitch | Jeep | GL-GP06-54100-C | https://modelmatic.uk/products/1970-jeep-dj-5-mail-munch-mitch |
| 54100-B | 1970 Chevrolet Chevelle, Dazed David | Chevrolet | GL-GP06-54100-B | https://modelmatic.uk/products/1970-chevrolet-chevelle-dazed-david |
| 54100-A | 1977 Checker Taxicab, Poppy Fiction | Other | GL-GP06-54100-A | https://modelmatic.uk/products/1977-checker-taxicab-poppy-fiction |
| 49150-F | Goliath’s Revenge, 1992 Ford F-250 | Ford | GL-KC15-49150-F | https://modelmatic.uk/products/goliath-s-revenge-1992-ford-f-250 |
| 49150-E | Iron Eagle, 1990 Ford F-350 | Ford | GL-KC15-49150-E | https://modelmatic.uk/products/iron-eagle-1990-ford-f-350 |
| 49150-D | Bigfoot #6, 1987 Ford F-250 | Ford | GL-KC15-49150-D | https://modelmatic.uk/products/bigfoot-6-1987-ford-f-250 |
| 49150-A | Capitol City Monster, 1978 Ford F-250 | Ford | GL-KC15-49150-A | https://modelmatic.uk/products/capitol-city-monster-1978-ford-f-250 |
| 41170-F | 2023 Chevrolet Silverado, Phillips 66 | Chevrolet | GL-RE17-41170-F | https://modelmatic.uk/products/2023-chevrolet-silverado-phillips-66 |
| 41170-D | 1970 Plymouth Hemi ‘Cuda, Ramchargers | Plymouth | GL-RE17-41170-D | https://modelmatic.uk/products/1970-plymouth-hemi-cuda-ramchargers |
| 41170-A | 1945 Dodge Power Wagon Wrecker, Shell Oil | Dodge | GL-RE17-41170-A | https://modelmatic.uk/products/1945-dodge-power-wagon-wrecker-shell-oil |
| 39140-F | 1981 Chevrolet Suburban | Chevrolet | GL-VA10-39140-F | https://modelmatic.uk/products/1981-chevrolet-suburban |
| 39140-E | 1973 Ford Gran Torino | Ford | GL-VA10-39140-E | https://modelmatic.uk/products/1973-ford-gran-torino |
| 39140-C | 1967 Chevrolet Camaro SS/RS | Chevrolet | GL-VA10-39140-C | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-rs |
| 39140-A | 1946 Ford Super Deluxe Convertible - Chevron Supreme | Ford | GL-VA10-39140-A | https://modelmatic.uk/products/1946-ford-super-deluxe-convertible-chevron-supreme |
| 38060-F | 1980 Nissan Patrol with Canoe on Roof "You Have So Many Reasons To Protect Your Forests" | Nissan | GL-SB03-38060-F | https://modelmatic.uk/products/1980-nissan-patrol-with-canoe-on-roof-you-have-so-many-reasons-to-protect-your-forests |
| 38060-E | 1990 Ford F-250 with Fire Equipment, Hose and Tank "Carelessness Kills Tomorrow's Trees, Too! Prevent Forest Fires!" | Ford | GL-SB03-38060-E | https://modelmatic.uk/products/1990-ford-f-250-with-fire-equipment-hose-and-tank-carelessness-kills-tomorrows-trees-too-prevent-forest-fires |
| 38060-D | 1983 GMC Suburban "Please, Only You Can Prevent Forest Fires" | GMC | GL-SB03-38060-D | https://modelmatic.uk/products/1983-gmc-suburban-please-only-you-can-prevent-forest-fires |
| 38060-C | 1974 Volkswagen Type 2 T2 Westfalia Campmobile "Be My Guest, But Please...Only You Can Prevent Forest Fires!" | Volkswagen | GL-SB03-38060-C | https://modelmatic.uk/products/1974-volkswagen-type-2-t2-westfalia-campmobile-be-my-guest-but-please-only-you-can-prevent-forest-fires |
| 38060-B | 1961 Harvester Scout "Remember, Only You Can Prevent Wildfires!" | Other | GL-SB03-38060-B | https://modelmatic.uk/products/1961-harvester-scout-remember-only-you-can-prevent-wildfires |
| 38060-A | 1946 Dodge Power Wagon Fire Truck "What Will It Take?" | Dodge | GL-SB03-38060-A | https://modelmatic.uk/products/1946-dodge-power-wagon-fire-truck-what-will-it-take |
| 37310-E | 1971 Chevrolet C10 Super Cheyenne Custom Pickup - Palm Beach 2023 (Blue) | Chevrolet | GL-BJ14-37310-E | https://modelmatic.uk/products/1971-chevrolet-c10-super-cheyenne-custom-pickup-palm-beach-2023-blue |
| 37310-D | 1970 Plymouth Cuda - Las Vegas 2023 (Moulin Rouge) | Plymouth | GL-BJ14-37310-D | https://modelmatic.uk/products/1970-plymouth-cuda-las-vegas-2023-moulin-rouge |
| 37310-C | 1970 Dodge Challenger T/A - Palm Beach 2023 (Burnt Orange Metallic) | Dodge | GL-BJ14-37310-C | https://modelmatic.uk/products/1970-dodge-challenger-t-a-palm-beach-2023-burnt-orange-metallic |
| 37310-B | 1969 Plymouth HEMI GTX - Palm Beach 2023 (F8 Ivy Green Metallic) | Plymouth | GL-BJ14-37310-B | https://modelmatic.uk/products/1969-plymouth-hemi-gtx-palm-beach-2023-f8-ivy-green-metallic |
| 37310-A | 1967 Ford Mustang Eleanor - Scottsdale 2023 (Raven Black with Red Stripes) | Ford | GL-BJ14-37310-A | https://modelmatic.uk/products/1967-ford-mustang-eleanor-scottsdale-2023-raven-black-with-red-stripes |
| 36100-D | 1977 Volkswagen Type 2 Double Cab Pickup “Doka”, Schnell zur Stelle: VW-Kundendienst | Volkswagen | GL-VD19-36100-D | https://modelmatic.uk/products/1977-volkswagen-type-2-double-cab-pickup-doka-schnell-zur-stelle-vw-kundendienst |
| 36100-C | 1978 Volkswagen Type 2, Einsatzleitung Feuerwehr - Oberursel, Germany | Volkswagen | GL-VD19-36100-C | https://modelmatic.uk/products/1978-volkswagen-type-2-einsatzleitung-feuerwehr-oberursel-germany |
| 36100-A | Volkswagen Split Window Beetle - Texaco | Volkswagen | GL-VD19-36100-A | https://modelmatic.uk/products/volkswagen-split-window-beetle-texaco |
| 35290-E | 1984 Chevrolet K5 Blazer Silverado Lifted (Frost White & Apple Red) | Chevrolet | GL-AT16-35290-E | https://modelmatic.uk/products/1984-chevrolet-k5-blazer-silverado-lifted-frost-white-apple-red |
| 11609 | 2024 NTT IndyCar Series, #8 Linus Lundqvist, Chip Ganassi Racing, The American Legion | Other | GL-INDY-11609 | https://modelmatic.uk/products/2024-ntt-indycar-series-8-linus-lundqvist-chip-ganassi-racing-the-american-legion |
| 11605 | 2024 NTT IndyCar Series, #21 Rinus VeeKay, Ed Carpenter Racing, Risk On International | International | GL-INDY-11605 | https://modelmatic.uk/products/2024-ntt-indycar-series-21-rinus-veekay-ed-carpenter-racing-risk-on-international |
| 11602 | 2024 NTT IndyCar Series, #06 Helio Castroneves, Meyer Shank Racing, Cleveland-Cliffs | Other | GL-INDY-11602 | https://modelmatic.uk/products/2024-ntt-indycar-series-06-helio-castroneves-meyer-shank-racing-cleveland-cliffs |
| 11599 | 2024 NTT IndyCar Series, #78 Agustin Canapino, Juncos Hollinger Racing | Other | GL-INDY-11599 | https://modelmatic.uk/products/2024-ntt-indycar-series-78-agustin-canapino-juncos-hollinger-racing |
| 11598 | 2024 NTT IndyCar Series, #77 Romain Grosjean, Juncos Hollinger Racing | Other | GL-INDY-11598 | https://modelmatic.uk/products/2024-ntt-indycar-series-77-romain-grosjean-juncos-hollinger-racing |
| 11587 | 2023 NTT IndyCar Series Champion, #10 Alex Palou, Chip Ganassi Racing, American Legion | Other | GL-INDY-11587 | https://modelmatic.uk/products/2023-ntt-indycar-series-champion-10-alex-palou-chip-ganassi-racing-american-legion |
| 67066 | 1994 Ford F-350 Ambulance, Boston EMS Cardiac Defibrillation Ambulance, Boston, Massachusetts | Ford | GL-HB-67066 | https://modelmatic.uk/products/1994-ford-f-350-ambulance-boston-ems-cardiac-defibrillation-ambulance-boston-massachusetts |
| 68050-A | 2023 Ram 2500 Bighorn Sport Appearance Package and Off-Road Package (Patriot Blue Pearl) | Dodge | GL-SF05-68050-A | https://modelmatic.uk/products/2023-ram-2500-bighorn-sport-appearance-package-and-off-road-package-patriot-blue-pearl |
| 68050-B | 2023 Jeep Gladiator Freedom (Firecracker Red) | Jeep | GL-SF05-68050-B | https://modelmatic.uk/products/2023-jeep-gladiator-freedom-firecracker-red |
| 68050-C | 2023 Chevrolet Silverado LT Trail Boss Z71 (Sand Dune Metallic) | Chevrolet | GL-SF05-68050-C | https://modelmatic.uk/products/2023-chevrolet-silverado-lt-trail-boss-z71-sand-dune-metallic |
| 68050-D | 2023 Chevrolet Tahoe LS (Radiant Red) | Chevrolet | GL-SF05-68050-D | https://modelmatic.uk/products/2023-chevrolet-tahoe-ls-radiant-red |
| 68050-E | 2023 Ford Bronco 2-Door Outer Banks (Eruption Green Metallic) | Ford | GL-SF05-68050-E | https://modelmatic.uk/products/2023-ford-bronco-2-door-outer-banks-eruption-green-metallic |
| 68050-F | 2023 Ford Mustang Mach-E GT Performance Edition with Mustang Nite Pony Package (Vapor Blue) | Ford | GL-SF05-68050-F | https://modelmatic.uk/products/2023-ford-mustang-mach-e-gt-performance-edition-with-mustang-nite-pony-package-vapor-blue |
| 67050-F | 2021 Chevrolet Tahoe, Mastic Beach Fire-Rescue Chief, Mastic Beach, Long Island, New York | Chevrolet | GL-FR04-67050-F | https://modelmatic.uk/products/2021-chevrolet-tahoe-mastic-beach-fire-rescue-chief-mastic-beach-long-island-new-york |
| 67050-D | 1984 Chevrolet M1009, Alaska State Fire Marshal | Chevrolet | GL-FR04-67050-D | https://modelmatic.uk/products/1984-chevrolet-m1009-alaska-state-fire-marshal |
| 67050-C | 1985 Plymouth Gran Fury, FDNY (The Official Fire Department City of New York) Division Chief 5 | Plymouth | GL-FR04-67050-C | https://modelmatic.uk/products/1985-plymouth-gran-fury-fdny-the-official-fire-department-city-of-new-york-division-chief-5 |
| 67050-B | 1976 Plymouth Fury, Old Bridge Volunteer Fire Dept., East Brunswick Fire District 1 Asst. Chief, East Brunswick, New Jersey | Plymouth | GL-FR04-67050-B | https://modelmatic.uk/products/1976-plymouth-fury-old-bridge-volunteer-fire-dept-east-brunswick-fire-district-1-asst-chief-east-brunswick-new-jersey |
| 63060-F | 1972 Chevrolet Monte Carlo (Silver and Black) | Chevrolet | GL-CL05-63060-F | https://modelmatic.uk/products/1972-chevrolet-monte-carlo-silver-and-black |
| 63060-E | 1971 Cadillac Coupe DeVille (Green and Gold) | Cadillac | GL-CL05-63060-E | https://modelmatic.uk/products/1971-cadillac-coupe-deville-green-and-gold |
| 63060-D | 1964 Chevrolet Impala Convertible (Gold) | Chevrolet | GL-CL05-63060-D | https://modelmatic.uk/products/1964-chevrolet-impala-convertible-gold |
| 63060-C | 1963 Chevrolet Impala (Dark Blue and Gold) | Chevrolet | GL-CL05-63060-C | https://modelmatic.uk/products/1963-chevrolet-impala-dark-blue-and-gold |
| 63060-B | 1955 Chevrolet Bel Air (Red and Silver) | Chevrolet | GL-CL05-63060-B | https://modelmatic.uk/products/1955-chevrolet-bel-air-red-and-silver |
| 63060-A | 1947 Ford Deluxe Convertible (Black and Red) | Ford | GL-CL05-63060-A | https://modelmatic.uk/products/1947-ford-deluxe-convertible-black-and-red |
| 62020-E | The Crow, 1984 Plymouth Gran Fury, Inner City Police Department | Plymouth | GL-HW41-62020-E | https://modelmatic.uk/products/the-crow-1984-plymouth-gran-fury-inner-city-police-department |
| 62020-D | The Crow, T-Bird’s 1973 Ford Thunderbird with Supercharger | Ford | GL-HW41-62020-D | https://modelmatic.uk/products/the-crow-t-bird-s-1973-ford-thunderbird-with-supercharger |
| 62020-C | True Romance, 1986 Chevrolet Caprice, Los Angeles Police Department (LAPD) | Chevrolet | GL-HW41-62020-C | https://modelmatic.uk/products/true-romance-1986-chevrolet-caprice-los-angeles-police-department-lapd |
| 62020-A | The Terminator, 1977 Plymouth Fury Metropolitan Police | Plymouth | GL-HW41-62020-A | https://modelmatic.uk/products/the-terminator-1977-plymouth-fury-metropolitan-police |
| 46140-F | 2023 Ram 3500 Service Bed Dually - Mopar Direct Connection | Dodge | GL-DD14-46140-F | https://modelmatic.uk/products/2023-ram-3500-service-bed-dually-mopar-direct-connection |
| 46140-E | 2020 Ram 3500 Laramie Dually (Bright White and Billet Silver) | Dodge | GL-DD14-46140-E | https://modelmatic.uk/products/2020-ram-3500-laramie-dually-bright-white-and-billet-silver |
| 46140-D | 2019 Ford F-350 Dually - Fort Worth Police Department Mounted Patrol, Fort Worth, Texas | Ford | GL-DD14-46140-D | https://modelmatic.uk/products/2019-ford-f-350-dually-fort-worth-police-department-mounted-patrol-fort-worth-texas |
| 46140-C | 2017 Chevrolet Silverado HD 3500 Dually Wrecker - Shell Oil | Chevrolet | GL-DD14-46140-C | https://modelmatic.uk/products/2017-chevrolet-silverado-hd-3500-dually-wrecker-shell-oil |
| 46140-B | 1989 Dodge Ram D-350 Dually (Twilight Blue Metallic and Ice Blue Metallic) | Dodge | GL-DD14-46140-B | https://modelmatic.uk/products/1989-dodge-ram-d-350-dually-twilight-blue-metallic-and-ice-blue-metallic |
| 46140-A | 1972 Chevrolet C-30 Dually Wrecker - Hurst | Chevrolet | GL-DD14-46140-A | https://modelmatic.uk/products/1972-chevrolet-c-30-dually-wrecker-hurst |
| 43030-F | 2022 Ford Mustang Mach-E GT, New York City Police Dept (NYPD) | Ford | GL-HP45-43030-F | https://modelmatic.uk/products/2022-ford-mustang-mach-e-gt-new-york-city-police-dept-nypd |
| 43030-E | 2022 Chevrolet Tahoe Police Pursuit Vehicle (PPV), City of Orlando Police, Orlando, Florida | Chevrolet | GL-HP45-43030-E | https://modelmatic.uk/products/2022-chevrolet-tahoe-police-pursuit-vehicle-ppv-city-of-orlando-police-orlando-florida |
| 43030-D | 2019 Ford Police Interceptor Utility, City of Chicago Police Department (CPD) | Ford | GL-HP45-43030-D | https://modelmatic.uk/products/2019-ford-police-interceptor-utility-city-of-chicago-police-department-cpd |
| 43030-C | 1993 Ford Mustang SSP, Louisiana State Police State Trooper | Ford | GL-HP45-43030-C | https://modelmatic.uk/products/1993-ford-mustang-ssp-louisiana-state-police-state-trooper |
| 43030-B | 1983 Dodge Diplomat, Florida Highway Patrol State Trooper | Dodge | GL-HP45-43030-B | https://modelmatic.uk/products/1983-dodge-diplomat-florida-highway-patrol-state-trooper |
| 37300-F | 1971 Pontiac GTO, Lot #1030.1 (Starlight Black) | Pontiac | GL-BJ13-37300-F | https://modelmatic.uk/products/1971-pontiac-gto-lot-1030-1-starlight-black |
| 37300-E | 1971 Plymouth 'Cuda Convertible, Lot #1071 (Tawny Gold) | Plymouth | GL-BJ13-37300-E | https://modelmatic.uk/products/1971-plymouth-cuda-convertible-lot-1071-tawny-gold |
| 37300-D | 1979 Ford F-350 Custom, Lot #1470 (Emerald Green) | Ford | GL-BJ13-37300-D | https://modelmatic.uk/products/1979-ford-f-350-custom-lot-1470-emerald-green |
| 37300-C | 1972 Chevrolet C-10 Custom, Lot #798 (Green/White) | Chevrolet | GL-BJ13-37300-C | https://modelmatic.uk/products/1972-chevrolet-c-10-custom-lot-798-green-white |
| 37300-B | 1970 Ford Bronco Custom, Lot #1340.1 (Sea Foam Green) | Ford | GL-BJ13-37300-B | https://modelmatic.uk/products/1970-ford-bronco-custom-lot-1340-1-sea-foam-green |
| 37300-A | 1961 Chevrolet Corvette Convertible, Lot #1041 (Fawn Beige Metallic) | Chevrolet | GL-BJ13-37300-A | https://modelmatic.uk/products/1961-chevrolet-corvette-convertible-lot-1041-fawn-beige-metallic |
| 28140-F | 2023 Chevrolet Tahoe Police Pursuit Vehicle (PPV), Delaware State Police Centennial Anniversary | Chevrolet | GL-AC16-28140-F | https://modelmatic.uk/products/2023-chevrolet-tahoe-police-pursuit-vehicle-ppv-delaware-state-police-centennial-anniversary |
| 28140-D | 2020 Ford F-150, Goodyear Airship Operations, 125 Years Goodyear | Ford | GL-AC16-28140-D | https://modelmatic.uk/products/2020-ford-f-150-goodyear-airship-operations-125-years-goodyear |
| 30475 | 1977 Dodge B-100 Custom Van, Vannin', Mountain Sunrise Decoration | Dodge | GL-HB-30475 | https://modelmatic.uk/products/1977-dodge-b-100-custom-van-vannin-mountain-sunrise-decoration |
| 30474 | 1978 GMC Vandura Custom Van, Vannin', Surf Decoration | GMC | GL-HB-30474 | https://modelmatic.uk/products/1978-gmc-vandura-custom-van-vannin-surf-decoration |
| 30471 | International Durastar 4400 Tow Truck, Gulf Oil "That Good Gulf Gasoline" | International | GL-HB-30471 | https://modelmatic.uk/products/international-durastar-4400-tow-truck-gulf-oil-that-good-gulf-gasoline |
| 30470 | International Durastar 4400 Flatbed Truck, Shell Oil "Shell Roadside Service 24 Hour" | International | GL-HB-30470 | https://modelmatic.uk/products/international-durastar-4400-flatbed-truck-shell-oil-shell-roadside-service-24-hour |
| 30441 | 1945 M4 Sherman Tank, U.S. Army World War II, 12th Armored Division, Germany with T34 Calliope Rocket Launcher | Other | GL-HB-30441 | https://modelmatic.uk/products/1945-m4-sherman-tank-u-s-army-world-war-ii-12th-armored-division-germany-with-t34-calliope-rocket-launcher |
| 11588 | 2024 Indianapolis Motor Speedway Solar Eclipse Special Edition | Other | GL-INDY-11588 | https://modelmatic.uk/products/2024-indianapolis-motor-speedway-solar-eclipse-special-edition |
| 36090-D | 1973 Volkswagen Thing (Type 181) (White with Black Soft Top) | Volkswagen | GL-VD18-36090-D | https://modelmatic.uk/products/1973-volkswagen-thing-type-181-white-with-black-soft-top |
| 36090-C | 1969 Volkswagen Type 2 Double Cab Pick-Up "Doka" (Delta Green) | Volkswagen | GL-VD18-36090-C | https://modelmatic.uk/products/1969-volkswagen-type-2-double-cab-pick-up-doka-delta-green |
| 36090-B | Classic Volkswagen Beetle (Ruby Red) | Volkswagen | GL-VD18-36090-B | https://modelmatic.uk/products/classic-volkswagen-beetle-ruby-red |
| 36090-A | Volkswagen Type 2 Panel Van, Pennzoil | Volkswagen | GL-VD18-36090-A | https://modelmatic.uk/products/volkswagen-type-2-panel-van-pennzoil |
| 48080-E | 2017 Ram 2500 Power Wagon, Red with Mud Spatter | Dodge | GL-DF08-48080-E | https://modelmatic.uk/products/2017-ram-2500-power-wagon-red-with-mud-spatter |
| 48080-D | 1985 Ford 5610, Memphis, Tennessee Fire Department | Ford | GL-DF08-48080-D | https://modelmatic.uk/products/1985-ford-5610-memphis-tennessee-fire-department |
| 48080-C | 1973 Tractor with Enclosed Cab, Orange and White | Other | GL-DF08-48080-C | https://modelmatic.uk/products/1973-tractor-with-enclosed-cab-orange-and-white |
| 48080-B | 1970 Ford F-100 Farm and Ranch Special with Side Cargo Boards, Candy Apple Red | Ford | GL-DF08-48080-B | https://modelmatic.uk/products/1970-ford-f-100-farm-and-ranch-special-with-side-cargo-boards-candy-apple-red |
| 54090-F | 1977 Dodge B-100 Van, Aggravated Angela | Dodge | GL-GP05-54090-F | https://modelmatic.uk/products/1977-dodge-b-100-van-aggravated-angela |
| 54090-E | 1985 Dodge Ram D-250, Rhetta White & Blue | Dodge | GL-GP05-54090-E | https://modelmatic.uk/products/1985-dodge-ram-d-250-rhetta-white-blue |
| 54090-D | Retail Ice Cream Trailer, Ice Cream Sandy | Other | GL-GP05-54090-D | https://modelmatic.uk/products/retail-ice-cream-trailer-ice-cream-sandy |
| 54090-C | 2008 Ford Crown Victoria Police Interceptor, Junior High Security Guard, Hal Pass | Ford | GL-GP05-54090-C | https://modelmatic.uk/products/2008-ford-crown-victoria-police-interceptor-junior-high-security-guard-hal-pass |
| 54090-B | 1968 Volkswagen Type 2 Campmobile with Hurst Bumper, Unidentified Flying Object (UFO) Search Team, Crashed Craig | Volkswagen | GL-GP05-54090-B | https://modelmatic.uk/products/1968-volkswagen-type-2-campmobile-with-hurst-bumper-unidentified-flying-object-ufo-search-team-crashed-craig |
| 54090-A | 1968 Plymouth HEMI GTX, Buoyant Billie | Plymouth | GL-GP05-54090-A | https://modelmatic.uk/products/1968-plymouth-hemi-gtx-buoyant-billie |
| 49140-C | Enforcer, 1987 Chevrolet K20 Scottsdale | Chevrolet | GL-KC14-49140-C | https://modelmatic.uk/products/enforcer-1987-chevrolet-k20-scottsdale |
| 49140-B | Overtime, 1985 GMC K3500 Sierra Classic | GMC | GL-KC14-49140-B | https://modelmatic.uk/products/overtime-1985-gmc-k3500-sierra-classic |
| 49120-F | Liquidator, 1992 Ford F-250 Monster Truck | Ford | GL-KC12-49120-F | https://modelmatic.uk/products/liquidator-1992-ford-f-250-monster-truck |
| 49120-E | Lone Eagle, 1984 Chevrolet K-30 Silverado Monster Truck | Chevrolet | GL-KC12-49120-E | https://modelmatic.uk/products/lone-eagle-1984-chevrolet-k-30-silverado-monster-truck |
| 49120-D | Dream Master, 1969 Chevrolet C-10 Monster Truck | Chevrolet | GL-KC12-49120-D | https://modelmatic.uk/products/dream-master-1969-chevrolet-c-10-monster-truck |
| 49120-C | Bigfoot #11, 1993 Ford F-250 Monster Truck | Ford | GL-KC12-49120-C | https://modelmatic.uk/products/bigfoot-11-1993-ford-f-250-monster-truck |
| 49120-B | Desperado, 1988 Dodge Ram W350 LE | Dodge | GL-KC12-49120-B | https://modelmatic.uk/products/desperado-1988-dodge-ram-w350-le |
| 49120-A | Mopar Magic, 1983 Dodge Ram W350 | Dodge | GL-KC12-49120-A | https://modelmatic.uk/products/mopar-magic-1983-dodge-ram-w350 |
| 43025-F | 2022 Ford Mustang Mach-E GT, FBI Police | Ford | GL-HPSP-43025-F | https://modelmatic.uk/products/2022-ford-mustang-mach-e-gt-fbi-police |
| 43025-E | 2018 Dodge Durango Police Pursuit, FBI Police | Dodge | GL-HPSP-43025-E | https://modelmatic.uk/products/2018-dodge-durango-police-pursuit-fbi-police |
| 43025-D | 2014 Ford Police Interceptor Utility, FBI Police | Ford | GL-HPSP-43025-D | https://modelmatic.uk/products/2014-ford-police-interceptor-utility-fbi-police |
| 43025-C | 2013 Ford Police Interceptor, FBI Police | Ford | GL-HPSP-43025-C | https://modelmatic.uk/products/2013-ford-police-interceptor-fbi-police |
| 43025-B | 2008 Dodge Charger Police Pursuit, FBI Police | Dodge | GL-HPSP-43025-B | https://modelmatic.uk/products/2008-dodge-charger-police-pursuit-fbi-police |
| 43025-A | 1996 Ford Bronco XL, FBI Police | Ford | GL-HPSP-43025-A | https://modelmatic.uk/products/1996-ford-bronco-xl-fbi-police |
| 41145-A | 1947 Dodge Power Wagon Wrecker, Gulf Oil | Dodge | GL-GU02-41145-A | https://modelmatic.uk/products/1947-dodge-power-wagon-wrecker-gulf-oil |
| 41145-B | 1950 Mercury Eight Coupe #60, Gulf Oil | Mercury | GL-GU02-41145-B | https://modelmatic.uk/products/1950-mercury-eight-coupe-60-gulf-oil |
| 41145-C | 1976 Jeep CJ-5 with Baja Parts, Gulf Oil | Jeep | GL-GU02-41145-C | https://modelmatic.uk/products/1976-jeep-cj-5-with-baja-parts-gulf-oil |
| 41145-D | 1983 Volkswagen Thing (Type 181) #271, Gulf Oil | Volkswagen | GL-GU02-41145-D | https://modelmatic.uk/products/1983-volkswagen-thing-type-181-271-gulf-oil |
| 41145-E | 1990 Ford F-150 with Fuel Transfer Tank, Gulf Oil | Ford | GL-GU02-41145-E | https://modelmatic.uk/products/1990-ford-f-150-with-fuel-transfer-tank-gulf-oil |
| 41145-F | 2023 Chevrolet Silverado 1500 Z71 LT Trail Boss, Gulf Oil | Chevrolet | GL-GU02-41145-F | https://modelmatic.uk/products/2023-chevrolet-silverado-1500-z71-lt-trail-boss-gulf-oil |
| 63050-F | 1985 Chevrolet Impala (Bright Green Metallic) | Chevrolet | GL-CL04-63050-F | https://modelmatic.uk/products/1985-chevrolet-impala-bright-green-metallic |
| 63050-E | 1973 Cadillac Sedan deVille (Dark Brown Metallic with Light Brown Pinstripes) | Cadillac | GL-CL04-63050-E | https://modelmatic.uk/products/1973-cadillac-sedan-deville-dark-brown-metallic-with-light-brown-pinstripes |
| 63050-D | 1964 Chevrolet Biscayne (Black with Red Interior) | Chevrolet | GL-CL04-63050-D | https://modelmatic.uk/products/1964-chevrolet-biscayne-black-with-red-interior |
| 63050-C | 1963 Chevrolet Impala SS (Gold Metallic and Red) | Chevrolet | GL-CL04-63050-C | https://modelmatic.uk/products/1963-chevrolet-impala-ss-gold-metallic-and-red |
| 63050-B | 1950 Mercury Eight Chopped Top Convertible (Dark Blue Metallic with Light Blue Pinstripes and White Top) | Mercury | GL-CL04-63050-B | https://modelmatic.uk/products/1950-mercury-eight-chopped-top-convertible-dark-blue-metallic-with-light-blue-pinstripes-and-white-top |
| 63050-A | 1947 Ford Fordor Super Deluxe (Silver Metallic over Red Two-Tone) | Ford | GL-CL04-63050-A | https://modelmatic.uk/products/1947-ford-fordor-super-deluxe-silver-metallic-over-red-two-tone |
| 36090-F | 1983 Volkswagen Golf GTi Mk1 Campaign Edition (Helios Blue Metallic) | Volkswagen | GL-VD18-36090-F | https://modelmatic.uk/products/1983-volkswagen-golf-gti-mk1-campaign-edition-helios-blue-metallic |
| 36090-E | 1976 Volkswagen Rabbit GTI Widebody, Holley Performance | Volkswagen | GL-VD18-36090-E | https://modelmatic.uk/products/1976-volkswagen-rabbit-gti-widebody-holley-performance |
| 30477 | 2016 Nissan GT-R (R35), Gulf Oil | Nissan | GL-HB-30477 | https://modelmatic.uk/products/2016-nissan-gt-r-r35-gulf-oil |
| 30460 | 2020 Ford Shelby GT350, Gulf Oil | Shelby | GL-HB-30460 | https://modelmatic.uk/products/2020-ford-shelby-gt350-gulf-oil |
| 30462 | 1991 Ford F-250, New York City Police Dept (NYPD) Emergency Services | Ford | GL-HB-30462 | https://modelmatic.uk/products/1991-ford-f-250-new-york-city-police-dept-nypd-emergency-services |
| 30428 | 1990 Dodge D-350, 2023 GreenLight Trade Show Exclusive | Dodge | GL-HB-30428 | https://modelmatic.uk/products/1990-dodge-d-350-2023-greenlight-trade-show-exclusive |
| 30468 | 2022 Chevrolet Tahoe Police Pursuit Vehicle (PPV), Alabama State Trooper | Chevrolet | GL-HB-30468 | https://modelmatic.uk/products/2022-chevrolet-tahoe-police-pursuit-vehicle-ppv-alabama-state-trooper |
| 30479 | Volkswagen Type 2 Panel Van, Chinese Zodiac 2024 Year of the Dragon | Volkswagen | GL-HB-30479 | https://modelmatic.uk/products/volkswagen-type-2-panel-van-chinese-zodiac-2024-year-of-the-dragon |
| 11580 | 2023 NTT IndyCar Series, #2 Josef Newgarden, Team Penske, Shell Oil, 2023 Indianapolis 500 Champion | Other | GL-INDY-11580 | https://modelmatic.uk/products/2023-ntt-indycar-series-2-josef-newgarden-team-penske-shell-oil-2023-indianapolis-500-champion |
| 32300-A | Greenlight Hitch & Tow, 1942 Ford Fordor Super Deluxe with Tear Drop Trailer (Florentine Blue) | Ford | GL-HT30-32300-A | https://modelmatic.uk/products/1942-ford-fordor-super-deluxe-with-tear-drop-trailer-florentine-blue |
| 32300-B | Greenlight Hitch & Tow, 1970 Harvester Scout with Utility Trailer (Lime Green Metallic with Alpine White Hardtop) | International | GL-HT30-32300-B | https://modelmatic.uk/products/1970-harvester-scout-with-utility-trailer-lime-green-metallic-with-alpine-white-hardtop |
| 32300-C | Greenlight Hitch & Tow, 1991 Ford F-250 XLT Lariat with Livestock Trailer (Colonial White & Desert Tan Metallic) | Ford | GL-HT30-32300-C | https://modelmatic.uk/products/1991-ford-f-250-xlt-lariat-with-livestock-trailer-colonial-white-desert-tan-metallic |
| 32300-D | Greenlight Hitch & Tow, 2018 Nissan Titan XD Pro-4X with Enclosed Car Hauler - Pennzoil | Nissan | GL-HT30-32300-D | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-with-enclosed-car-hauler-pennzoil |
| 32290-A | Greenlight Hitch & Tow, 1967 Dodge D-100, Mr. Norm's Grand Spaulding Dodge with Tandem Car Trailer | Dodge | GL-HT29-32290-A | https://modelmatic.uk/products/1967-dodge-d-100-mr-norms-grand-spaulding-dodge-with-tandem-car-trailer |
| 32290-B | Greenlight Hitch & Tow, 1987 Chevrolet Suburban K20 Silverado with Boat and Boat Trailer | Chevrolet | GL-HT29-32290-B | https://modelmatic.uk/products/1987-chevrolet-suburban-k20-silverado-with-boat-and-boat-trailer |
| 32290-C | Greenlight Hitch & Tow, 2018 Ford F-150 SuperCrew, Waste Management with Double-Axle Dump Trailer | Ford | GL-HT29-32290-C | https://modelmatic.uk/products/2018-ford-f-150-supercrew-waste-management-with-double-axle-dump-trailer |
| 32290-D | Greenlight Hitch & Tow, 2023 Ram 2500, Gulf Oil with Small Gulflube Motor Oil Cargo Trailer | Dodge | GL-HT29-32290-D | https://modelmatic.uk/products/2023-ram-2500-gulf-oil-with-small-gulflube-motor-oil-cargo-trailer |
| 49130-F | Krimson Krusher, 1989 Ford F-250 Monster Truck | Ford | GL-KC13-49130-F | https://modelmatic.uk/products/krimson-krusher-1989-ford-f-250-monster-truck |
| 49130-E | Deadly Intent, 1986 Dodge Ram D-250 Monster Truck | Dodge | GL-KC13-49130-E | https://modelmatic.uk/products/deadly-intent-1986-dodge-ram-d-250-monster-truck |
| 49130-C | Bear Foot III, 1985 Chevrolet Silverado C-10 Monster Truck | Chevrolet | GL-KC13-49130-C | https://modelmatic.uk/products/bear-foot-iii-1985-chevrolet-silverado-c-10-monster-truck |
| 49130-B | The Boss, 1979 Ford F-250 Ranger Monster Truck | Ford | GL-KC13-49130-B | https://modelmatic.uk/products/the-boss-1979-ford-f-250-ranger-monster-truck |
| 49130-A | Big Daddy, 1969 Chevrolet K20 Monster Truck | Chevrolet | GL-KC13-49130-A | https://modelmatic.uk/products/big-daddy-1969-chevrolet-k20-monster-truck |
| 68040-A | 2023 Chevrolet Silverado High Country (Northsky Blue Metallic) | Chevrolet | GL-SF04-68040-A | https://modelmatic.uk/products/2023-chevrolet-silverado-high-country-northsky-blue-metallic |
| 68040-B | 2023 Chevrolet Tahoe Premier (Iridescent Pearl Tricoat) | Chevrolet | GL-SF04-68040-B | https://modelmatic.uk/products/2023-chevrolet-tahoe-premier-iridescent-pearl-tricoat |
| 68040-C | 2023 Ford Explorer ST (Rapid Red Metallic) | Ford | GL-SF04-68040-C | https://modelmatic.uk/products/2023-ford-explorer-st-rapid-red-metallic |
| 68040-F | 2023 Ram 3500 Limited Longhorn (Billet Silver Metallic and Walnut Brown Metallic) | Dodge | GL-SF04-68040-F | https://modelmatic.uk/products/2023-ram-3500-limited-longhorn-billet-silver-metallic-and-walnut-brown-metallic |
| 46130-F | 2023 Ram 3500 Dually Flatbed, City Of Austin Public Works, Street and Bridge Operations, Austin, Texas | Dodge | GL-DD13-46130-F | https://modelmatic.uk/products/2023-ram-3500-dually-flatbed-city-of-austin-public-works-street-and-bridge-operations-austin-texas |
| 46130-E | 2019 Ford F-350 Lariat Dually, Shell Oil | Ford | GL-DD13-46130-E | https://modelmatic.uk/products/2019-ford-f-350-lariat-dually-shell-oil |
| 46130-D | 2018 Ram 3500 Dually Tire Service Truck, Firestone and Bridgestone Emergency Road Service | Dodge | GL-DD13-46130-D | https://modelmatic.uk/products/2018-ram-3500-dually-tire-service-truck-firestone-and-bridgestone-emergency-road-service |
| 46130-C | 2018 Chevrolet 3500HD Dually Service Truck, Gulf Oil | Chevrolet | GL-DD13-46130-C | https://modelmatic.uk/products/2018-chevrolet-3500hd-dually-service-truck-gulf-oil |
| 46130-B | 1989 Dodge Ram D-350 Dually (Colorado Red and Sterling Silver) | Dodge | GL-DD13-46130-B | https://modelmatic.uk/products/1989-dodge-ram-d-350-dually-colorado-red-and-sterling-silver |
| 46130-A | 1968 Chevrolet C-30 Dually Wrecker, Standard Oil Road Service | Chevrolet | GL-DD13-46130-A | https://modelmatic.uk/products/1968-chevrolet-c-30-dually-wrecker-standard-oil-road-service |
| 39130-F | 1987 Ford F-150 "The New Shape Of Tough" | Ford | GL-VA09-39130-F | https://modelmatic.uk/products/1987-ford-f-150-the-new-shape-of-tough |
| 39130-D | 1971 Cadillac Coupe deVille "Your Second Impression Will Be Even Greater Than Your First" | Cadillac | GL-VA09-39130-D | https://modelmatic.uk/products/1971-cadillac-coupe-deville-your-second-impression-will-be-even-greater-than-your-first |
| 39130-C | 1967 Shelby GT500 "Order Your Mustang As Hot As You Like…Even Shelby Hot!" | Shelby | GL-VA09-39130-C | https://modelmatic.uk/products/1967-shelby-gt500-order-your-mustang-as-hot-as-you-like-even-shelby-hot |
| 39130-B | 1949 Mercury Eight Convertible "It's Got Plenty Of Get-Up-And-Go!" | Mercury | GL-VA09-39130-B | https://modelmatic.uk/products/1949-mercury-eight-convertible-its-got-plenty-of-get-up-and-go |
| 39130-A | 1945 Dodge Power Wagon "A Self-Propelled Power Plant" | Dodge | GL-VA09-39130-A | https://modelmatic.uk/products/1945-dodge-power-wagon-a-self-propelled-power-plant |
| 38050-F | 1996 Ford Bronco XLT, Light Saddle and Oxford White with Modern Rooftop Tent | Ford | GL-GO03-38050-F | https://modelmatic.uk/products/1996-ford-bronco-xlt-light-saddle-and-oxford-white-with-modern-rooftop-tent |
| 38050-E | 1992 Jeep Cherokee Laredo, Hunter Green Metallic with Modern Rooftop Tent | Jeep | GL-GO03-38050-E | https://modelmatic.uk/products/1992-jeep-cherokee-laredo-hunter-green-metallic-with-modern-rooftop-tent |
| 38050-D | 1986 GMC Sierra Classic 1500, Dark Brown Metallic with Modern Truck Bed Tent | GMC | GL-GO03-38050-D | https://modelmatic.uk/products/1986-gmc-sierra-classic-1500-dark-brown-metallic-with-modern-truck-bed-tent |
| 38050-C | 1983 Chevrolet C20 Silverado, Carmine Red and Silver Metallic with Modern Truck Bed Tent | Chevrolet | GL-GO03-38050-C | https://modelmatic.uk/products/1983-chevrolet-c20-silverado-carmine-red-and-silver-metallic-with-modern-truck-bed-tent |
| 38050-B | 1978 Volkswagen Type 2 (T2B), Panama Brown and Dakota Beige with Camp'otel Cartop Sleeper Tent | Volkswagen | GL-GO03-38050-B | https://modelmatic.uk/products/1978-volkswagen-type-2-t2b-panama-brown-and-dakota-beige-with-campotel-cartop-sleeper-tent |
| 37290-F | 2021 Jeep Gladiator "Hellephant", Lot #1450.2 (Gekko Green with Black Interior) | Jeep | GL-BJ12-37290-F | https://modelmatic.uk/products/2021-jeep-gladiator-hellephant-lot-1450-2-gekko-green-with-black-interior |
| 37290-E | 2020 Chevrolet Corvette C8 Stingray 2LT, Lot #1259 (Rapid Blue with Black Interior) | Chevrolet | GL-BJ12-37290-E | https://modelmatic.uk/products/2020-chevrolet-corvette-c8-stingray-2lt-lot-1259-rapid-blue-with-black-interior |
| 37290-D | 1969 Chevrolet Camaro Z/28, Lot #1043 (Daytona Yellow with White Interior) | Chevrolet | GL-BJ12-37290-D | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-lot-1043-daytona-yellow-with-white-interior |
| 37290-C | 1965 Shelby GT350, Lot #1381 (White with Blue Stripes and Black Interior) | Shelby | GL-BJ12-37290-C | https://modelmatic.uk/products/1965-shelby-gt350-lot-1381-white-with-blue-stripes-and-black-interior |
| 37290-B | 1956 Volkswagen 23-Window Microbus, Lot #1438.1 (Red and Black with Tan Interior) | Volkswagen | GL-BJ12-37290-B | https://modelmatic.uk/products/1956-volkswagen-23-window-microbus-lot-1438-1-red-and-black-with-tan-interior |
| 37290-A | 1955 Chevrolet Bel Air Custom Coupe, Lot #1275.1 (Rose Gold and Silver) | Chevrolet | GL-BJ12-37290-A | https://modelmatic.uk/products/1955-chevrolet-bel-air-custom-coupe-lot-1275-1-rose-gold-and-silver |
| 97150-F | 2018 Ford F-150 XLT, U.S. Customs and Border Protection with Customs Officer | Ford | GL-HS15-97150-F | https://modelmatic.uk/products/2018-ford-f-150-xlt-u-s-customs-and-border-protection-with-customs-officer |
| 97150-D | 1993 Dodge Ram Power Ram 250 with Backpacker | Dodge | GL-HS15-97150-D | https://modelmatic.uk/products/1993-dodge-ram-power-ram-250-with-backpacker |
| 97150-C | 1983 Dodge Diplomat with Woman in Dress | Dodge | GL-HS15-97150-C | https://modelmatic.uk/products/1983-dodge-diplomat-with-woman-in-dress |
| 97150-A | 1963 Chevrolet Bel Air with Vintage Gas Pump | Chevrolet | GL-HS15-97150-A | https://modelmatic.uk/products/1963-chevrolet-bel-air-with-vintage-gas-pump |
| 35270-F | 2020 Ford F-150 SuperCrew (Iconic Silver with Mud Spray) | Ford | GL-AT15-35270-F | https://modelmatic.uk/products/2020-ford-f-150-supercrew-iconic-silver-with-mud-spray |
| 35270-D | 1988 Ford F-150 XLT Lariat (Two-Tone Blue and White) | Ford | GL-AT15-35270-D | https://modelmatic.uk/products/1988-ford-f-150-xlt-lariat-two-tone-blue-and-white |
| 35270-B | 1970 Harvester Scout Lifted with Off-Road Parts (White and Gold) | Other | GL-AT15-35270-B | https://modelmatic.uk/products/1970-harvester-scout-lifted-with-off-road-parts-white-and-gold |
| 35270-A | 1946 Dodge Power Wagon (Construction Yellow) | Dodge | GL-AT15-35270-A | https://modelmatic.uk/products/1946-dodge-power-wagon-construction-yellow |
| 28130-F | 2023 Ford Mustang Mach-E GT, Black Bandit Police | Ford | GL-BB28-28130-F | https://modelmatic.uk/products/2023-ford-mustang-mach-e-gt-black-bandit-police |
| 28130-E | 2019 Ford F-150 Lariat Sport | Ford | GL-BB28-28130-E | https://modelmatic.uk/products/2019-ford-f-150-lariat-sport |
| 28130-D | 1993 Dodge Power Ram 250 4x4 Lifted | Dodge | GL-BB28-28130-D | https://modelmatic.uk/products/1993-dodge-power-ram-250-4x4-lifted |
| 28130-C | 1980 Volkswagen Rabbit Widebody, Black Bandit Racing | Volkswagen | GL-BB28-28130-C | https://modelmatic.uk/products/1980-volkswagen-rabbit-widebody-black-bandit-racing |
| 28130-B | 1978 Chevrolet El Camino Super Sport | Chevrolet | GL-BB28-28130-B | https://modelmatic.uk/products/1978-chevrolet-el-camino-super-sport |
| 28130-A | 1971 Cadillac Coupe deVille Lowrider | Cadillac | GL-BB28-28130-A | https://modelmatic.uk/products/1971-cadillac-coupe-deville-lowrider |
| 34140-E | 1973 Airstream Ambassador International Land Yacht | International | GL-HH14-34140-E | https://modelmatic.uk/products/1973-airstream-ambassador-international-land-yacht |
| 34140-D | 1971 Airstream Double-Axle Land Yacht Safari (Custom Painted Grey) | Other | GL-HH14-34140-D | https://modelmatic.uk/products/1971-airstream-double-axle-land-yacht-safari-custom-painted-grey |
| 43008-A | Hot Pursuit 1987-93 Ford Mustang SSP (White) | Ford | GL-HB-43008-A | https://modelmatic.uk/products/hot-pursuit-1987-93-ford-mustang-ssp-white |
| 62010-F | Cold Pursuit, 2013 Ford Police Interceptor Utility, Kehoe Police Department, Kehoe, Colorado | Ford | GL-HW40-62010-F | https://modelmatic.uk/products/cold-pursuit-2013-ford-police-interceptor-utility-kehoe-police-department-kehoe-colorado |
| 62010-E | Cold Pursuit, 2010 Jeep Wrangler Unlimited | Jeep | GL-HW40-62010-E | https://modelmatic.uk/products/cold-pursuit-2010-jeep-wrangler-unlimited |
| 62010-D | Graveyard Carz, 1970 Plymouth AAR 'Cuda | Plymouth | GL-HW40-62010-D | https://modelmatic.uk/products/graveyard-carz-1970-plymouth-aar-cuda |
| 62010-C | Home Improvement, 1946 Ford Super De Luxe Convertible | Ford | GL-HW40-62010-C | https://modelmatic.uk/products/home-improvement-1946-ford-super-de-luxe-convertible |
| 42776 | 2020 Ford Police Interceptor Utility, New York City Police Dept (NYPD) with NYPD Squad Number Decal Sheet | Ford | GL-HB-42776 | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-new-york-city-police-dept-nypd-with-nypd-squad-number-decal-sheet |
| 67064 | 1994 Ford F-350 Ambulance, NYC EMS (City of New York Emergency Medical Service) HAZ TAC Ambulance | Ford | GL-HB-67064 | https://modelmatic.uk/products/1994-ford-f-350-ambulance-nyc-ems-city-of-new-york-emergency-medical-service-haz-tac-ambulance |
| 67063 | 1994 Ford F-350 Ambulance, FDNY (The Official Fire Department City of New York) | Ford | GL-HB-67063 | https://modelmatic.uk/products/1994-ford-f-350-ambulance-fdny-the-official-fire-department-city-of-new-york |
| 67062 | 1993 Ford F-350 Ambulance, Long Beach Search & Rescue, Long Beach, California | Ford | GL-HB-67062 | https://modelmatic.uk/products/1993-ford-f-350-ambulance-long-beach-search-rescue-long-beach-california |
| 67061 | 1992 Ford F-350 Ambulance (White) | Ford | GL-HB-67061 | https://modelmatic.uk/products/1992-ford-f-350-ambulance-white |
| 30459 | 2018 Dodge Charger Pursuit, Carabineros de Chile with Carabineros de Chile Police Figure | Dodge | GL-HB-30459 | https://modelmatic.uk/products/2018-dodge-charger-pursuit-carabineros-de-chile-with-carabineros-de-chile-police-figure |
| 30369 | 2008 Dodge Challenger R/T, Edmonton Police, Edmonton, Alberta, Canada, Blue Line Racing 25 Years | Dodge | GL-HB-30369 | https://modelmatic.uk/products/2008-dodge-challenger-r-t-edmonton-police-edmonton-alberta-canada-blue-line-racing-25-years |
| 11571 | 2023 NTT IndyCar Series, #20 Conor Daly, Ed Carpenter Racing, Bitnile | Other | GL-INDY-11571 | https://modelmatic.uk/products/2023-ntt-indycar-series-20-conor-daly-ed-carpenter-racing-bitnile |
| 11570 | 2023 NTT IndyCar Series, #78 Agustin Canapino, Juncos Hollinger Racing | Other | GL-INDY-11570 | https://modelmatic.uk/products/2023-ntt-indycar-series-78-agustin-canapino-juncos-hollinger-racing |
| 11567 | 2023 NTT IndyCar Series, #18 David Malukas, Dale Coyne Racing with HMD Motorsports, HMD Trucking | Other | GL-INDY-11567 | https://modelmatic.uk/products/2023-ntt-indycar-series-18-david-malukas-dale-coyne-racing-with-hmd-motorsports-hmd-trucking |
| 11564 | 2023 NTT IndyCar Series, #3 Scott McLaughlin, Team Penske, Pennzoil | Other | GL-INDY-11564 | https://modelmatic.uk/products/2023-ntt-indycar-series-3-scott-mclaughlin-team-penske-pennzoil |
| 11560 | 2023 NTT IndyCar Series, #3 Scott McLaughlin, Team Penske, Good Ranchers | Other | GL-INDY-11560 | https://modelmatic.uk/products/2023-ntt-indycar-series-3-scott-mclaughlin-team-penske-good-ranchers |
| 41135-F | 1993 Dodge Ram D-350 with Drop-In Tow Hook, Gulf Oil | Dodge | GL-GU01-41135-F | https://modelmatic.uk/products/1993-dodge-ram-d-350-with-drop-in-tow-hook-gulf-oil |
| 41135-E | 1989 Ford Mustang GT #718, Gulf Oil | Ford | GL-GU01-41135-E | https://modelmatic.uk/products/1989-ford-mustang-gt-718-gulf-oil |
| 41135-D | 1974 Volkswagen Golf GTI Widebody #78, Gulf Oil | Volkswagen | GL-GU01-41135-D | https://modelmatic.uk/products/1974-volkswagen-golf-gti-widebody-78-gulf-oil |
| 41135-C | 1971 Nissan Skyline GT-R, Gulf Oil | Nissan | GL-GU01-41135-C | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-gulf-oil |
| 41135-B | 1969 Chevrolet Corvette #73, Gulf Oil | Chevrolet | GL-GU01-41135-B | https://modelmatic.uk/products/1969-chevrolet-corvette-73-gulf-oil |
| 41135-A | 1965 Shelby Cobra 427 S/C, Gulf Oil | Shelby | GL-GU01-41135-A | https://modelmatic.uk/products/1965-shelby-cobra-427-s-c-gulf-oil |
| 41160-F | Volkswagen Type 2 Panel Van, Phillips 66 Service | Volkswagen | GL-RE16-41160-F | https://modelmatic.uk/products/volkswagen-type-2-panel-van-phillips-66-service |
| 41160-D | 1990 GMC S-15 Sierra, Flowtech Exhaust | GMC | GL-RE16-41160-D | https://modelmatic.uk/products/1990-gmc-s-15-sierra-flowtech-exhaust |
| 41160-C | 1981 Dodge Ram D-150, Mopar Direct Connection | Dodge | GL-RE16-41160-C | https://modelmatic.uk/products/1981-dodge-ram-d-150-mopar-direct-connection |
| 41160-B | 1968 Dodge Charger, Grand Spalding Dodge Mr. Norm's Mini Charger Funny Car Tribute | Dodge | GL-RE16-41160-B | https://modelmatic.uk/products/1968-dodge-charger-grand-spalding-dodge-mr-norms-mini-charger-funny-car-tribute |
| 41160-A | 1967 Chevrolet Camaro SS, Bill Book Chevy Pacesetter Book City, Altoona, Pennsylvania | Chevrolet | GL-RE16-41160-A | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-bill-book-chevy-pacesetter-book-city-altoona-pennsylvania |
| 39120-F | 1972 Chevrolet C-10 Shortbed "The Busted Knuckle Garage Service & Sales" | Chevrolet | GL-BK02-39120-F | https://modelmatic.uk/products/1972-chevrolet-c-10-shortbed-the-busted-knuckle-garage-service-sales |
| 39120-E | 1965 Austin Cooper S "Busted Knuckle Garage Specializing In..." | Other | GL-BK02-39120-E | https://modelmatic.uk/products/1965-austin-cooper-s-busted-knuckle-garage-specializing-in |
| 39120-D | 1964 Volkswagen Samba Bus with Surfboards "The Busted Knuckle Garage Service & Sales" | Volkswagen | GL-BK02-39120-D | https://modelmatic.uk/products/1964-volkswagen-samba-bus-with-surfboards-the-busted-knuckle-garage-service-sales |
| 39120-C | 1955 Chevrolet Bel Air Lowrider "Miracle Used Cars" | Chevrolet | GL-BK02-39120-C | https://modelmatic.uk/products/1955-chevrolet-bel-air-lowrider-miracle-used-cars |
| 39120-B | 1954 Studebaker Commander Starliner "Busted Knuckle Garage Speed Shop" | Other | GL-BK02-39120-B | https://modelmatic.uk/products/1954-studebaker-commander-starliner-busted-knuckle-garage-speed-shop |
| 39120-A | 1949 Buick Roadmaster Rivera Convertible "Busted Knuckle Garage Car Detailing" | Buick | GL-BK02-39120-A | https://modelmatic.uk/products/1949-buick-roadmaster-rivera-convertible-busted-knuckle-garage-car-detailing |
| 54080-F | 1971 Volkswagen Type 2 Panel Van, The Circus | Volkswagen | GL-NR05-54080-F | https://modelmatic.uk/products/1971-volkswagen-type-2-panel-van-the-circus |
| 54080-D | 1968 Chevrolet C-10 Shortbed, Fish & Tackle Shop | Chevrolet | GL-NR05-54080-D | https://modelmatic.uk/products/1968-chevrolet-c-10-shortbed-fish-tackle-shop |
| 54080-C | 1967 Ford F-100, Farm to Table Fresh Picked Lemons | Ford | GL-NR05-54080-C | https://modelmatic.uk/products/1967-ford-f-100-farm-to-table-fresh-picked-lemons |
| 54080-A | 1939 Chevrolet Panel Truck, Grocery & Market Delivery | Chevrolet | GL-NR05-54080-A | https://modelmatic.uk/products/1939-chevrolet-panel-truck-grocery-market-delivery |
| 68030-A | 2022 Ford Mustang Mach-E Premium (Grabber Blue Metallic) | Ford | GL-SF03-68030-A | https://modelmatic.uk/products/2022-ford-mustang-mach-e-premium-grabber-blue-metallic |
| 68030-B | 2022 Ram 2500 Laramie 4x4 (Flame Red Clearcoat) | Dodge | GL-SF03-68030-B | https://modelmatic.uk/products/2022-ram-2500-laramie-4x4-flame-red-clearcoat |
| 68030-C | 2023 Chevrolet Tahoe RST (Silver Sage Metallic) | Chevrolet | GL-SF03-68030-C | https://modelmatic.uk/products/2023-chevrolet-tahoe-rst-silver-sage-metallic |
| 68030-D | 2023 Ford Bronco 2-Door Heritage Edition (Yellowstone Metallic with Oxford White Roof) | Ford | GL-SF03-68030-D | https://modelmatic.uk/products/2023-ford-bronco-2-door-heritage-edition-yellowstone-metallic-with-oxford-white-roof |
| 68030-E | 2023 Ford Bronco Sport Heritage Limited Edition (Robin’s Egg Blue with Oxford White Roof) | Ford | GL-SF03-68030-E | https://modelmatic.uk/products/2023-ford-bronco-sport-heritage-limited-edition-robin-s-egg-blue-with-oxford-white-roof |
| 68030-F | 2023 Jeep Gladiator (High Velocity) | Jeep | GL-SF03-68030-F | https://modelmatic.uk/products/2023-jeep-gladiator-high-velocity |
| 44990-E | NCIS: New Orleans, 2006 Ford Crown Victoria Police Interceptor, New Orleans Police | Ford | GL-HW39-44990-E | https://modelmatic.uk/products/ncis-new-orleans-2006-ford-crown-victoria-police-interceptor-new-orleans-police |
| 44990-C | Coming to America, 1981 Chevrolet Impala Taxi | Chevrolet | GL-HW39-44990-C | https://modelmatic.uk/products/coming-to-america-1981-chevrolet-impala-taxi |
| 44990-B | Beverly Hills Cop, 1981 Chevrolet Impala Beverly Hills Police | Chevrolet | GL-HW39-44990-B | https://modelmatic.uk/products/beverly-hills-cop-1981-chevrolet-impala-beverly-hills-police |
| 44990-A | The Brady Bunch, Carol Brady's 1969 Plymouth Satellite Station Wagon with Rooftop Camping Equipment (Dirt Road Version) | Plymouth | GL-HW39-44990-A | https://modelmatic.uk/products/the-brady-bunch-carol-bradys-1969-plymouth-satellite-station-wagon-with-rooftop-camping-equipment-dirt-road-version |
| 36080-F | 1976 Volkswagen Golf Mk1 GTI Widebody, Goodyear Tyres | Volkswagen | GL-VD17-36080-F | https://modelmatic.uk/products/1976-volkswagen-golf-mk1-gti-widebody-goodyear-tyres |
| 36080-D | 1969 Volkswagen Thing (Type 181), Feuerwehr Fire Brigade | Volkswagen | GL-VD17-36080-D | https://modelmatic.uk/products/1969-volkswagen-thing-type-181-feuerwehr-fire-brigade |
| 36080-E | 1969 Volkswagen Type 2 Panel Van, Hurst Shifters | Volkswagen | GL-VD17-36080-E | https://modelmatic.uk/products/1969-volkswagen-type-2-panel-van-hurst-shifters |
| 36080-B | 1964 Volkswagen Type 2 (T1) Samba Bus, Flower Power | Volkswagen | GL-VD17-36080-B | https://modelmatic.uk/products/1964-volkswagen-type-2-t1-samba-bus-flower-power |
| 36080-A | 1950 Volkswagen Type 1 Split Window Beetle, Hurst Performance | Volkswagen | GL-VD17-36080-A | https://modelmatic.uk/products/1950-volkswagen-type-1-split-window-beetle-hurst-performance |
| 35260-F | 2022 Chevrolet Tahoe Z71, BFGoodrich | Chevrolet | GL-BC12-35260-F | https://modelmatic.uk/products/2022-chevrolet-tahoe-z71-bfgoodrich |
| 35260-E | 2000 Jeep Cherokee Sport with Snow Plow | Jeep | GL-BC12-35260-E | https://modelmatic.uk/products/2000-jeep-cherokee-sport-with-snow-plow |
| 35260-D | 1991 GMC Jimmy SLE, B&M Racing | GMC | GL-BC12-35260-D | https://modelmatic.uk/products/1991-gmc-jimmy-sle-b-m-racing |
| 35260-C | 1983 Dodge Ram D-100 Royal SE with Drop-In Tow Hook, Texaco | Dodge | GL-BC12-35260-C | https://modelmatic.uk/products/1983-dodge-ram-d-100-royal-se-with-drop-in-tow-hook-texaco |
| 35260-B | 1975 Ford F-100 Ranger XLT with Camper Shell (Wind Blue and Wimbledon White) | Ford | GL-BC12-35260-B | https://modelmatic.uk/products/1975-ford-f-100-ranger-xlt-with-camper-shell-wind-blue-and-wimbledon-white |
| 35260-A | 1956 Ford F-100, Indian Motorcycle Service, Parts & Sales | Ford | GL-BC12-35260-A | https://modelmatic.uk/products/1956-ford-f-100-indian-motorcycle-service-parts-sales |
| 32280-A | Greenlight Hitch & Tow, 1964 Dodge D-100 RAMCHARGERS with Tandem Car Trailer, RAMCHARGERS | Dodge | GL-HT28-32280-A | https://modelmatic.uk/products/1964-dodge-d-100-ramchargers-with-tandem-car-trailer-ramchargers |
| 32280-B | Greenlight Hitch & Tow, 1975 Volkswagen T2 Type 2 Double Cab Pick-Up Gulf Oil with Small Cargo Trailer, Gulf Oil | Volkswagen | GL-HT28-32280-B | https://modelmatic.uk/products/1975-volkswagen-t2-type-2-double-cab-pick-up-gulf-oil-with-small-cargo-trailer-gulf-oil |
| 32280-C | Greenlight Hitch & Tow, 1983 Chevrolet Scottsdale K20 with Double-Axle Dump Trailer (Weathered) | Chevrolet | GL-HT28-32280-C | https://modelmatic.uk/products/1983-chevrolet-scottsdale-k20-with-double-axle-dump-trailer-weathered |
| 32280-D | Greenlight Hitch & Tow, 2020 Ford F-150 Lariat 4x4 in Stone Gray with Glass Display Trailer | Ford | GL-HT28-32280-D | https://modelmatic.uk/products/2020-ford-f-150-lariat-4x4-in-stone-gray-with-glass-display-trailer |
| 30414 | 1985 Dodge Ram D-100, California Highway Patrol | Dodge | GL-HB-30414 | https://modelmatic.uk/products/1985-dodge-ram-d-100-california-highway-patrol |
| 63040-F | 1989 Chevrolet Caprice Classic (Custom Red with Yellow Stripes) | Chevrolet | GL-CL03-63040-F | https://modelmatic.uk/products/1989-chevrolet-caprice-classic-custom-red-with-yellow-stripes |
| 63040-E | 1973 Cadillac Coupe deVille (Custom Maroon) | Cadillac | GL-CL03-63040-E | https://modelmatic.uk/products/1973-cadillac-coupe-deville-custom-maroon |
| 63040-D | 1972 Cadillac Sedan deVille (Cotillion White) | Cadillac | GL-CL03-63040-D | https://modelmatic.uk/products/1972-cadillac-sedan-deville-cotillion-white |
| 63040-C | 1971 Chevrolet Monte Carlo (Sunflower Yellow with Black Roof) | Chevrolet | GL-CL03-63040-C | https://modelmatic.uk/products/1971-chevrolet-monte-carlo-sunflower-yellow-with-black-roof |
| 63040-B | 1963 Chevrolet Impala (Teal Patina) | Chevrolet | GL-CL03-63040-B | https://modelmatic.uk/products/1963-chevrolet-impala-teal-patina |
| 63040-A | 1955 Chevrolet Bel Air (Ruby Red and Matte Bronze) | Chevrolet | GL-CL03-63040-A | https://modelmatic.uk/products/1955-chevrolet-bel-air-ruby-red-and-matte-bronze |
| 36080-C | 1968 Volkswagen Type 2 (T2), Gulf Oil | Volkswagen | GL-VD17-36080-C | https://modelmatic.uk/products/club-vee-dub-series-17-1968-volkswagen-type-2-t2-gulf-oil |
| 48070-E | 1989 Ford 7610 Silver Jubilee Tractor (White and Blue) | Ford | GL-DF07-48070-E | https://modelmatic.uk/products/1989-ford-7610-silver-jubilee-tractor-white-and-blue |
| 48070-D | 1983 Ford 6610 Tiger Special Tractor (Yellow) | Ford | GL-DF07-48070-D | https://modelmatic.uk/products/1983-ford-6610-tiger-special-tractor-yellow |
| 48070-C | 1974 2270 Tractor Closed Cab (Red and White) | Other | GL-DF07-48070-C | https://modelmatic.uk/products/1974-2270-tractor-closed-cab-red-and-white |
| 48070-A | 1943 Ford 2N Tractor, U.S. Army | Ford | GL-DF07-48070-A | https://modelmatic.uk/products/1943-ford-2n-tractor-u-s-army |
| 11572 | 2023 NTT IndyCar Series, #21 Rinus VeeKay, Ed Carpenter Racing, Bitnile | Other | GL-INDY-11572 | https://modelmatic.uk/products/2023-ntt-indycar-series-21-rinus-veekay-ed-carpenter-racing-bitnile |
| 11566 | 2023 NTT IndyCar Series, #12 Will Power, Team Penske, Verizon | Other | GL-INDY-11566 | https://modelmatic.uk/products/2023-ntt-indycar-series-12-will-power-team-penske-verizon |
| 11563 | 2023 NTT IndyCar Series, #06 Helio Castroneves, Meyer Shank Racing, AutoNation, SiriusXM | Other | GL-INDY-11563 | https://modelmatic.uk/products/2023-ntt-indycar-series-06-helio-castroneves-meyer-shank-racing-autonation-siriusxm |
| 11561 | 2023 NTT IndyCar Series, #15 Graham Rahal, Rahal Letterman Lanigan Racing, United Rentals | Other | GL-INDY-11561 | https://modelmatic.uk/products/2023-ntt-indycar-series-15-graham-rahal-rahal-letterman-lanigan-racing-united-rentals |
| 11556 | 2023 NTT IndyCar Series, #60 Simon Pagenaud, Meyer Shank Racing, AutoNation, SiriusXM | Other | GL-INDY-11556 | https://modelmatic.uk/products/2023-ntt-indycar-series-60-simon-pagenaud-meyer-shank-racing-autonation-siriusxm |
| 11552 | 2022 NTT IndyCar Series, #12 Will Power (Champion), Team Penske, Verizon 5G | Other | GL-INDY-11552 | https://modelmatic.uk/products/2022-ntt-indycar-series-12-will-power-champion-team-penske-verizon-5g |
| 46120-F | 2021 Ram 3500 Dually Tire Service Truck, Goodyear Commercial Tire & Service Centers | Dodge | GL-DD12-46120-F | https://modelmatic.uk/products/2021-ram-3500-dually-tire-service-truck-goodyear-commercial-tire-service-centers |
| 46120-E | 2018 Ford F-350 Dually, Providence Police Department Mounted Unit, Mounted Command, Providence, Rhode Island | Ford | GL-DD12-46120-E | https://modelmatic.uk/products/2018-ford-f-350-dually-providence-police-department-mounted-unit-mounted-command-providence-rhode-island |
| 46120-D | 2018 Chevrolet Silverado 3500 Dually Service Bed, Florida Department of Transportation (FDOT) Road Ranger | Chevrolet | GL-DD12-46120-D | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-service-bed-florida-department-of-transportation-fdot-road-ranger |
| 46120-C | 2018 Chevrolet Silverado 3500 Dually Tire Service Truck, Michelin "The Tire Professionals" 24 Hour Service | Chevrolet | GL-DD12-46120-C | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-tire-service-truck-michelin-the-tire-professionals-24-hour-service |
| 46120-B | 1985 Dodge Ram W350 Power Ram Dually Flatbed (Silver) | Dodge | GL-DD12-46120-B | https://modelmatic.uk/products/1985-dodge-ram-w350-power-ram-dually-flatbed-silver |
| 46120-A | 1967 Chevrolet C-30 Dually Wrecker, New York City Police Department (NYPD) | Chevrolet | GL-DD12-46120-A | https://modelmatic.uk/products/1967-chevrolet-c-30-dually-wrecker-new-york-city-police-department-nypd |
| 43020-F | 2022 Chevrolet Silverado SSV, General Motors Fleet Police | Chevrolet | GL-HP44-43020-F | https://modelmatic.uk/products/2022-chevrolet-silverado-ssv-general-motors-fleet-police |
| 43020-E | 2021 Ram 2500, New York State Police State Trooper | Dodge | GL-HP44-43020-E | https://modelmatic.uk/products/2021-ram-2500-new-york-state-police-state-trooper |
| 43020-C | 1991 Chevrolet K5 Blazer, North Dakota State Patrol | Chevrolet | GL-HP44-43020-C | https://modelmatic.uk/products/1991-chevrolet-k5-blazer-north-dakota-state-patrol |
| 43020-B | 1990 Chevrolet Caprice, South Carolina Highway Patrol | Chevrolet | GL-HP44-43020-B | https://modelmatic.uk/products/1990-chevrolet-caprice-south-carolina-highway-patrol |
| 43020-A | 1982 Ford Mustang GT, Georgia State Patrol State Trooper Test Car | Ford | GL-HP44-43020-A | https://modelmatic.uk/products/1982-ford-mustang-gt-georgia-state-patrol-state-trooper-test-car |
| 43015-F | 2021 Ford Police Interceptor Utility, United States Secret Service Police | Ford | GL-HPSP-43015-F | https://modelmatic.uk/products/2021-ford-police-interceptor-utility-united-states-secret-service-police |
| 43015-E | 2018 Dodge Durango Pursuit, United States Secret Service Police | Dodge | GL-HPSP-43015-E | https://modelmatic.uk/products/2018-dodge-durango-pursuit-united-states-secret-service-police |
| 43015-D | 2015 Ford Police Interceptor, United States Secret Service Police | Ford | GL-HPSP-43015-D | https://modelmatic.uk/products/2015-ford-police-interceptor-united-states-secret-service-police |
| 43015-C | 2010 Dodge Charger Pursuit, United States Secret Service Police | Dodge | GL-HPSP-43015-C | https://modelmatic.uk/products/2010-dodge-charger-pursuit-united-states-secret-service-police |
| 43015-B | 1998 Ford Crown Victoria Police Interceptor, United States Secret Service Police | Ford | GL-HPSP-43015-B | https://modelmatic.uk/products/1998-ford-crown-victoria-police-interceptor-united-states-secret-service-police |
| 43015-A | 2000 Jeep Cherokee, United States Secret Service Police | Jeep | GL-HPSP-43015-A | https://modelmatic.uk/products/2000-jeep-cherokee-united-states-secret-service-police |
| 38040-F | 2021 Jeep Gladiator with Canoe on Roof "Prevent Forest Fires!" | Jeep | GL-SB02-38040-F | https://modelmatic.uk/products/2021-jeep-gladiator-with-canoe-on-roof-prevent-forest-fires |
| 38040-E | 1996 Ford Bronco "Please! Only You Can Prevent Forest Fires" | Ford | GL-SB02-38040-E | https://modelmatic.uk/products/1996-ford-bronco-please-only-you-can-prevent-forest-fires |
| 38040-D | 1989 Dodge Ram D-150 "Smokey's Friends Don't Play With Matches" | Dodge | GL-SB02-38040-D | https://modelmatic.uk/products/1989-dodge-ram-d-150-smokeys-friends-dont-play-with-matches |
| 38040-C | 1982 Chevrolet C20 Custom Deluxe with Fire Equipment, Hose and Tank "Only You Can Prevent Forest Fires" | Chevrolet | GL-SB02-38040-C | https://modelmatic.uk/products/1982-chevrolet-c20-custom-deluxe-with-fire-equipment-hose-and-tank-only-you-can-prevent-forest-fires |
| 38040-A | 1945 Willys MB Jeep "Cooperative Forest Fire Prevention Campaign" | Jeep | GL-SB02-38040-A | https://modelmatic.uk/products/1945-willys-mb-jeep-cooperative-forest-fire-prevention-campaign |
| 37280-F | 1967 Shelby GT500, 25th Annual Woodward Dream Cruise Featured Heritage Vehicle | Shelby | GL-WD01-37280-F | https://modelmatic.uk/products/1967-shelby-gt500-25th-annual-woodward-dream-cruise-featured-heritage-vehicle |
| 37280-E | 1968 Ford Mustang GT Fastback, 24th Annual Woodward Dream Cruise Featured Heritage Vehicle | Ford | GL-WD01-37280-E | https://modelmatic.uk/products/1968-ford-mustang-gt-fastback-24th-annual-woodward-dream-cruise-featured-heritage-vehicle |
| 37280-D | 1969 Chevrolet Camaro Z/28, 22nd Annual Woodward Dream Cruise Featured Heritage Vehicle | Chevrolet | GL-WD01-37280-D | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-22nd-annual-woodward-dream-cruise-featured-heritage-vehicle |
| 37280-C | 1969 Chevrolet Chevelle SS, 18th Annual Woodward Dream Cruise Featured Heritage Vehicle | Chevrolet | GL-WD01-37280-C | https://modelmatic.uk/products/1969-chevrolet-chevelle-ss-18th-annual-woodward-dream-cruise-featured-heritage-vehicle |
| 37280-A | 1967 Pontiac GTO Convertible, 16th Annual Woodward Dream Cruise Featured Heritage Vehicle | Pontiac | GL-WD01-37280-A | https://modelmatic.uk/products/1967-pontiac-gto-convertible-16th-annual-woodward-dream-cruise-featured-heritage-vehicle |
| 36070-F | Classic Volkswagen Beetle Taxi, Lima, Peru (Yellow with Roof Rack) | Volkswagen | GL-VD16-36070-F | https://modelmatic.uk/products/classic-volkswagen-beetle-taxi-lima-peru-yellow-with-roof-rack |
| 36070-E | Classic Volkswagen Beetle, Pennzoil Racing | Volkswagen | GL-VD16-36070-E | https://modelmatic.uk/products/classic-volkswagen-beetle-pennzoil-racing |
| 36070-D | 1979 Volkswagen Golf GTI (Inari Silver Metallic) | Volkswagen | GL-VD16-36070-D | https://modelmatic.uk/products/1979-volkswagen-golf-gti-inari-silver-metallic |
| 36070-C | 1972 Volkswagen Safari (Type 181), Mexico City, Mexico (Yellow with Black Hood) | Volkswagen | GL-VD16-36070-C | https://modelmatic.uk/products/1972-volkswagen-safari-type-181-mexico-city-mexico-yellow-with-black-hood |
| 36070-B | 1964 Volkswagen Samba Bus, Gulf Oil Racing #4 | Volkswagen | GL-VD16-36070-B | https://modelmatic.uk/products/1964-volkswagen-samba-bus-gulf-oil-racing-4 |
| 36070-A | 1963 Volkswagen Type 3 Panel Van Woody with Roof Rack and Surfboard | Volkswagen | GL-VD16-36070-A | https://modelmatic.uk/products/1963-volkswagen-type-3-panel-van-woody-with-roof-rack-and-surfboard |
| 31160-B | Gone in Sixty Seconds, 2020 Ford F-150 XL with STX Package with 1967 Custom Ford Mustang “Eleanor” (Damaged) in Enclosed Car Hauler | Ford | GL-HWHT12-31160-B | https://modelmatic.uk/products/gone-in-sixty-seconds-2020-ford-f-150-xl-with-stx-package-with-1967-custom-ford-mustang-eleanor-damaged-in-enclosed-car-hauler |
| 31160-C | Counting Cars /2020 Chevrolet Silverado High Country with 1969 Chevrolet Nova Yenko SC 427 on Flatbed Trailer | Chevrolet | GL-HWHT12-31160-C | https://modelmatic.uk/products/counting-cars-2020-chevrolet-silverado-high-country-with-1969-chevrolet-nova-yenko-sc-427-on-flatbed-trailer |
| 28120-E | 2021 Ford Police Interceptor Utility, Maine State Police 100th Anniversary Livery | Ford | GL-AC15-28120-E | https://modelmatic.uk/products/2021-ford-police-interceptor-utility-maine-state-police-100th-anniversary-livery |
| 28120-D | 1986 Ford Taurus LX, Detroit Metro West Police, Weathered, RoboCop 35th Anniversary | Ford | GL-AC15-28120-D | https://modelmatic.uk/products/1986-ford-taurus-lx-detroit-metro-west-police-weathered-robocop-35th-anniversary |
| 28120-C | 1972 Chevrolet C-10, Union 76 Oil & Gasoline, Union 76 Celebrating 90 Years | Chevrolet | GL-AC15-28120-C | https://modelmatic.uk/products/1972-chevrolet-c-10-union-76-oil-gasoline-union-76-celebrating-90-years |
| 28120-B | 1965 Ford Thunderbird Special Landau, Ember-Glo Metallic with Parchment Top and Interior, 10th Anniversary Limited Edition | Ford | GL-AC15-28120-B | https://modelmatic.uk/products/1965-ford-thunderbird-special-landau-ember-glo-metallic-with-parchment-top-and-interior-10th-anniversary-limited-edition |
| 28120-A | 1954 Ford F-100, Red and Green, Texaco Celebrating 120 Years | Ford | GL-AC15-28120-A | https://modelmatic.uk/products/1954-ford-f-100-red-and-green-texaco-celebrating-120-years |
| 30419 | 1963 Chevy Impala SS, 50 Millionth Chevrolet (Special Gold Paint) | Chevrolet | GL-HB-30419 | https://modelmatic.uk/products/1963-chevy-impala-ss-50-millionth-chevrolet-special-gold-paint |
| 30398 | 1971 Ford F-250 with Fire Equipment, Hose and Tank, 1971 Schaefer 500 at Pocono Official Truck | Ford | GL-HB-30398 | https://modelmatic.uk/products/1971-ford-f-250-with-fire-equipment-hose-and-tank-1971-schaefer-500-at-pocono-official-truck |
| 34130-C | 1971 Airstream Double-Axle Land Yacht Safari, Custom Firestone Racing #1 | Other | GL-HH13-34130-C | https://modelmatic.uk/products/1971-airstream-double-axle-land-yacht-safari-custom-firestone-racing-1 |
| 30418 | 1967 Chevrolet Camaro, Bill Jenkins "Grumpy's Toy" #777 Hooker Headers | Chevrolet | GL-HB-30418 | https://modelmatic.uk/products/1967-chevrolet-camaro-bill-jenkins-grumpys-toy-777-hooker-headers |
| 34130-D | 1971 Airstream Double-Axle Land Yacht Safari, Custom White and Seafoam | Other | GL-HH13-34130-D | https://modelmatic.uk/products/1971-airstream-double-axle-land-yacht-safari-custom-white-and-seafoam |
| 68020-A | 2020 Ford F-150 XL with STX Package (Velocity Blue) | Ford | GL-SF02-68020-A | https://modelmatic.uk/products/2020-ford-f-150-xl-with-stx-package-velocity-blue |
| 68020-C | 2022 Chevrolet Silverado LTD High Country with Camper Shell (Cherry Red Tintcoat) | Chevrolet | GL-SF02-68020-C | https://modelmatic.uk/products/2022-chevrolet-silverado-ltd-high-country-with-camper-shell-cherry-red-tintcoat |
| 68020-D | 2022 Chevrolet Tahoe Premier (Evergeen Gray Metallic) | Chevrolet | GL-SF02-68020-D | https://modelmatic.uk/products/2022-chevrolet-tahoe-premier-evergeen-gray-metallic |
| 68020-E | 2022 Ford Mustang Mach 1 (Shadow Black) | Ford | GL-SF02-68020-E | https://modelmatic.uk/products/2022-ford-mustang-mach-1-shadow-black |
| 61030-A | 1939 Chevrolet Panel Truck, U.S. Army Ambulance | Chevrolet | GL-BA03-61030-A | https://modelmatic.uk/products/1939-chevrolet-panel-truck-u-s-army-ambulance |
| 61030-B | 1944 M4 Sherman Tank “Hurricane”, U.S. Army World War II, 66th Armor Regiment, 2nd U.S. Armored Division, Normandy | Other | GL-BA03-61030-B | https://modelmatic.uk/products/1944-m4-sherman-tank-hurricane-u-s-army-world-war-ii-66th-armor-regiment-2nd-u-s-armored-division-normandy |
| 61030-C | 1949 Willys Jeep MB, 545th Military Police Company, Camp Drake, Japan Training Camp | Jeep | GL-BA03-61030-C | https://modelmatic.uk/products/1949-willys-jeep-mb-545th-military-police-company-camp-drake-japan-training-camp |
| 61030-E | 1984 Chevrolet M1009 CUCV in Camouflage with Mounted Machine Guns | Chevrolet | GL-BA03-61030-E | https://modelmatic.uk/products/1984-chevrolet-m1009-cucv-in-camouflage-with-mounted-machine-guns |
| 46110-F | 2022 Ram 3500 Dually Wrecker (Flame Red) | Dodge | GL-DD11-46110-F | https://modelmatic.uk/products/2022-ram-3500-dually-wrecker-flame-red |
| 46110-E | 2019 Ram 3500 Big Horn (National Safety Yellow) | Dodge | GL-DD11-46110-E | https://modelmatic.uk/products/2019-ram-3500-big-horn-national-safety-yellow |
| 46110-D | 2019 Ford F-350 Dually, Houston Fire Department Public Affairs, Houston, Texas | Ford | GL-DD11-46110-D | https://modelmatic.uk/products/2019-ford-f-350-dually-houston-fire-department-public-affairs-houston-texas |
| 46110-C | 2018 Chevrolet Silverado 3500 Dually Service Bed, Union Pacific Railroad Maintenance Truck | Chevrolet | GL-DD11-46110-C | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-service-bed-union-pacific-railroad-maintenance-truck |
| 46110-B | 1971 Chevrolet C-30 Dually Wrecker, STP Oil Treatment | Chevrolet | GL-DD11-46110-B | https://modelmatic.uk/products/1971-chevrolet-c-30-dually-wrecker-stp-oil-treatment |
| 46110-A | 1967 Chevrolet C-30 Dually Wrecker, Michelin Service Center | Chevrolet | GL-DD11-46110-A | https://modelmatic.uk/products/1967-chevrolet-c-30-dually-wrecker-michelin-service-center |
| 45170-A | 1981 Chevrolet C-70 Grain Truck, Brown Cab with Brown Bed | Chevrolet | GL-SD17-45170-A | https://modelmatic.uk/products/1981-chevrolet-c-70-grain-truck-brown-cab-with-brown-bed |
| 45170-B | 2019 Mack Granite Dump Truck with Snow Plow and Salt Spreader, Chicago Department of Streets & Sanitation | Mack | GL-SD17-45170-B | https://modelmatic.uk/products/2019-mack-granite-dump-truck-with-snow-plow-and-salt-spreader-chicago-department-of-streets-sanitation |
| 45170-C | 2021 Mack LR Electric Rear Loader Refuse Truck, New York City Department of Sanitation (DSNY) "Fully Electric" | Mack | GL-SD17-45170-C | https://modelmatic.uk/products/2021-mack-lr-electric-rear-loader-refuse-truck-new-york-city-department-of-sanitation-dsny-fully-electric |
| 41150-F | 2022 Chevrolet Corvette C8 Stingray Coupe, Adam's Polishes | Chevrolet | GL-RE15-41150-F | https://modelmatic.uk/products/2022-chevrolet-corvette-c8-stingray-coupe-adams-polishes |
| 41150-D | 2002 Nissan Skyline GT-R (R34), STP | Nissan | GL-RE15-41150-D | https://modelmatic.uk/products/2002-nissan-skyline-gt-r-r34-stp |
| 41150-C | 1982 Ford Mustang GT, Texaco #1 | Ford | GL-RE15-41150-C | https://modelmatic.uk/products/1982-ford-mustang-gt-texaco-1 |
| 41125-F | 2022 Ford Mustang Mach 1, #22 Shell Racing | Ford | GL-SH01-41125-F | https://modelmatic.uk/products/2022-ford-mustang-mach-1-22-shell-racing |
| 41125-D | 2001 Nissan Skyline GT-R (R34), #1 Shell Racing | Nissan | GL-SH01-41125-D | https://modelmatic.uk/products/2001-nissan-skyline-gt-r-r34-1-shell-racing |
| 41125-B | 1978 Volkswagen Rabbit, #11 Pro Rally | Volkswagen | GL-SH01-41125-B | https://modelmatic.uk/products/1978-volkswagen-rabbit-11-pro-rally |
| 41125-A | 1967 Chevrolet C-30 Wrecker, "Shell Roadside Service 24 Hour" | Chevrolet | GL-SH01-41125-A | https://modelmatic.uk/products/1967-chevrolet-c-30-wrecker-shell-roadside-service-24-hour |
| 37270-D | 1984 Chevrolet K5 Blazer Custom, Lot #534 (Blue and White) | Chevrolet | GL-BJ11-37270-D | https://modelmatic.uk/products/1984-chevrolet-k5-blazer-custom-lot-534-blue-and-white |
| 37270-C | 1969 Ford Mustang Custom Fastback, Lot #765.1 (Race Red with Black Hood) | Ford | GL-BJ11-37270-C | https://modelmatic.uk/products/1969-ford-mustang-custom-fastback-lot-765-1-race-red-with-black-hood |
| 37270-B | 1969 Dodge Charger, Lot #465.1 (B5 Blue with Black Vinyl Roof) | Dodge | GL-BJ11-37270-B | https://modelmatic.uk/products/1969-dodge-charger-lot-465-1-b5-blue-with-black-vinyl-roof |
| 37270-A | 1965 Shelby Cobra 427, Lot #3002 (Black with Red Stripes) | Shelby | GL-BJ11-37270-A | https://modelmatic.uk/products/1965-shelby-cobra-427-lot-3002-black-with-red-stripes |
| 32270-D | Greenlight Hitch & Tow, 2019 Ford F-150 XLT with Livestock Trailer | Ford | GL-HT27-32270-D | https://modelmatic.uk/products/2019-ford-f-150-xlt-with-livestock-trailer |
| 32270-C | Greenlight Hitch & Tow, 2018 Ram 2500 VP Racing Fuels "Makin' Power!" and VP Racing Fuels Merchandise Trailer | Dodge | GL-HT27-32270-C | https://modelmatic.uk/products/2018-ram-2500-vp-racing-fuels-makin-power-and-vp-racing-fuels-merchandise-trailer |
| 32270-B | Greenlight Hitch & Tow, 1981 Chevrolet C-20 Trailering Special with Flatbed Trailer | Chevrolet | GL-HT27-32270-B | https://modelmatic.uk/products/1981-chevrolet-c-20-trailering-special-with-flatbed-trailer |
| 43010-F | 2021 Chevrolet Tahoe Police Pursuit Vehicle (PPV), California Highway Patrol | Chevrolet | GL-HP43-43010-F | https://modelmatic.uk/products/2021-chevrolet-tahoe-police-pursuit-vehicle-ppv-california-highway-patrol |
| 43010-E | 2015 Ford Police Interceptor Utility, San Diego Police K9 Unit, San Diego, California | Ford | GL-HP43-43010-E | https://modelmatic.uk/products/2015-ford-police-interceptor-utility-san-diego-police-k9-unit-san-diego-california |
| 43010-D | 1995 Jeep Cherokee, North Carolina Highway Patrol State Trooper | Jeep | GL-HP43-43010-D | https://modelmatic.uk/products/1995-jeep-cherokee-north-carolina-highway-patrol-state-trooper |
| 43010-C | 1990 Ford Mustang SSP, Wyoming Highway Patrol | Ford | GL-HP43-43010-C | https://modelmatic.uk/products/1990-ford-mustang-ssp-wyoming-highway-patrol |
| 43010-B | 1987 Chevrolet Caprice, Iowa State Patrol | Chevrolet | GL-HP43-43010-B | https://modelmatic.uk/products/1987-chevrolet-caprice-iowa-state-patrol |
| 43010-A | 1963 Chevrolet Biscayne, Ohio State Highway Patrol | Chevrolet | GL-HP43-43010-A | https://modelmatic.uk/products/1963-chevrolet-biscayne-ohio-state-highway-patrol |
| 43007-A | Hot Pursuit 1980-91 Ford LTD Crown Victoria (White) | Ford | GL-HB-43007-A | https://modelmatic.uk/products/hot-pursuit-1980-91-ford-ltd-crown-victoria-white |
| 30405 | 1945 M4 Sherman Tank, U.S. Army World War II, 40th Tank Battalion, 14th Armored Division with T34 Calliope Rocket Launcher | Other | GL-HB-30405 | https://modelmatic.uk/products/1945-m4-sherman-tank-u-s-army-world-war-ii-40th-tank-battalion-14th-armored-division-with-t34-calliope-rocket-launcher |
| 30386 | 2015 Ford Police Interceptor Utility, Union Pacific Railroad Police | Ford | GL-HB-30386 | https://modelmatic.uk/products/2015-ford-police-interceptor-utility-union-pacific-railroad-police |
| 30384 | 2018 Chevrolet Silverado Z71 Police, Carabineros de Chile, Grupo de Operaciones Policiales Especiales (GOPE) | Chevrolet | GL-HB-30384 | https://modelmatic.uk/products/2018-chevrolet-silverado-z71-police-carabineros-de-chile-grupo-de-operaciones-policiales-especiales-gope |
| 44980-E | Yellowstone, 1978 Ford F-250 | Ford | GL-HW38-44980-E | https://modelmatic.uk/products/yellowstone-1978-ford-f-250 |
| 44980-D | Yellowstone, 2011 Dodge Charger Pursuit, County Sheriff Deputy #18 | Dodge | GL-HW38-44980-D | https://modelmatic.uk/products/yellowstone-2011-dodge-charger-pursuit-county-sheriff-deputy-18 |
| 44980-C | Lost, 1971 Chevrolet Camaro Z28 (Dirty Version) | Chevrolet | GL-HW38-44980-C | https://modelmatic.uk/products/lost-1971-chevrolet-camaro-z28-dirty-version |
| 44980-B | Reno 911!, Lieutenant Jim Dangle's 1998 Ford Crown Victoria Police Interceptor, Reno Sheriff's Department | Ford | GL-HW38-44980-B | https://modelmatic.uk/products/reno-911-lieutenant-jim-dangles-1998-ford-crown-victoria-police-interceptor-reno-sheriffs-department |
| 44980-A | Tommy Boy, 1986 Ford Taurus, Zalinsky Auto Parts Crash Test Vehicle | Ford | GL-HW38-44980-A | https://modelmatic.uk/products/tommy-boy-1986-ford-taurus-zalinsky-auto-parts-crash-test-vehicle |
| 30326 | 1978 Dodge Monaco, Hazzard County Camouflage Sheriff | Dodge | GL-HB-30326 | https://modelmatic.uk/products/1978-dodge-monaco-hazzard-county-camouflage-sheriff |
| 41150-A | 1964 Chevrolet Impala SS, Gulf Oil | Chevrolet | GL-RE15-41150-A | https://modelmatic.uk/products/1964-chevrolet-impala-ss-gulf-oil |
| 32270-A | Greenlight Hitch & Tow, 1968 Chevrolet C-10 Shortbed Gulf Oil and Gulf Oil Tandem Car Trailer | Chevrolet | GL-HT27-32270-A | https://modelmatic.uk/products/1968-chevrolet-c-10-shortbed-gulf-oil-and-gulf-oil-tandem-car-trailer |
| 31150-A | RoboCop 2, 1979 Ford F-150 with 1986 Ford Taurus Detroit Metro West Police in Enclosed Car Hauler | Ford | GL-HWHT11-31150-A | https://modelmatic.uk/products/robocop-2-1979-ford-f-150-with-1986-ford-taurus-detroit-metro-west-police-in-enclosed-car-hauler |
| 30344 | 2022 Ford GT ’64 Prototype Heritage Edition, 1964 Prototype Car #GT101 | Ford | GL-HB-30344 | https://modelmatic.uk/products/2022-ford-gt-64-prototype-heritage-edition-1964-prototype-car-gt101 |
| 11548 | 2022 NTT IndyCar Series, #11 J.R. Hildebrand, A. J. Foyt Enterprises, ABC Supply | Other | GL-INDY-11548 | https://modelmatic.uk/products/2022-ntt-indycar-series-11-j-r-hildebrand-a-j-foyt-enterprises-abc-supply |
| 67040-F | 2021 Chevrolet Tahoe, Blooming Grove Volunteer Ambulance Corps Paramedic, Washingtonville, New York | Chevrolet | GL-FR01-67040-F | https://modelmatic.uk/products/2021-chevrolet-tahoe-blooming-grove-volunteer-ambulance-corps-paramedic-washingtonville-new-york |
| 67040-E | 2020 Chevrolet Silverado, Narberth Ambulance Special Operations, Narberth, Pennsylvania | Chevrolet | GL-FR01-67040-E | https://modelmatic.uk/products/2020-chevrolet-silverado-narberth-ambulance-special-operations-narberth-pennsylvania |
| 67040-D | 2019 Dodge Durango, West Deer Township Volunteer Fire Company Paramedic 290 Command, Gibsonia, Pennsylvania | Dodge | GL-FR01-67040-D | https://modelmatic.uk/products/2019-dodge-durango-west-deer-township-volunteer-fire-company-paramedic-290-command-gibsonia-pennsylvania |
| 67040-A | 1969 Ford Econoline Ambulance, Ontario Hospital Services Commission, Ontario, Canada | Ford | GL-FR01-67040-A | https://modelmatic.uk/products/1969-ford-econoline-ambulance-ontario-hospital-services-commission-ontario-canada |
| 54070-F | 1993 Jeep Cherokee, Tangled Tim | Jeep | GL-GP04-54070-F | https://modelmatic.uk/products/1993-jeep-cherokee-tangled-tim |
| 54070-D | 2021 Ram 2500, Tow Mitch | Dodge | GL-GP04-54070-D | https://modelmatic.uk/products/2021-ram-2500-tow-mitch |
| 54070-C | 1968 Chevrolet C-10 'Lifeguard on Duty', Leather Heather | Chevrolet | GL-GP04-54070-C | https://modelmatic.uk/products/1968-chevrolet-c-10-lifeguard-on-duty-leather-heather |
| 54070-B | 1975 Jeep DJ-5, Warren Out | Jeep | GL-GP04-54070-B | https://modelmatic.uk/products/1975-jeep-dj-5-warren-out |
| 54070-A | 1955 Cadillac Fleetwood Series 60, Hound Doug | Cadillac | GL-GP04-54070-A | https://modelmatic.uk/products/1955-cadillac-fleetwood-series-60-hound-doug |
| 97140-E | 2021 Ford Bronco Wildtrak with Spare Tyres | Ford | GL-HS14-97140-E | https://modelmatic.uk/products/2021-ford-bronco-wildtrak-with-spare-tyres |
| 97140-D | 1990 Ford LTD Crown Victoria, Florida Marine Patrol with Police Officer | Ford | GL-HS14-97140-D | https://modelmatic.uk/products/1990-ford-ltd-crown-victoria-florida-marine-patrol-with-police-officer |
| 97140-C | 1971 Volkswagen Thing (Type 181) "The Thing" with Surfboards | Volkswagen | GL-HS14-97140-C | https://modelmatic.uk/products/1971-volkswagen-thing-type-181-the-thing-with-surfboards |
| 97140-A | 1949 Buick Roadmaster Convertible (Top Up) with Vintage Gas Pump | Buick | GL-HS14-97140-A | https://modelmatic.uk/products/1949-buick-roadmaster-convertible-top-up-with-vintage-gas-pump |
| 53050-A | 2017 Ford Transit LWB High Roof (Dark Blue) | Ford | GL-RR05-53050-A | https://modelmatic.uk/products/2017-ford-transit-lwb-high-roof-dark-blue |
| 53050-B | 2019 Ford Transit LWB High Roof, Chicago Police "We Serve & Protect" | Ford | GL-RR05-53050-B | https://modelmatic.uk/products/2019-ford-transit-lwb-high-roof-chicago-police-we-serve-protect |
| 53050-C | 2019 Ford Transit LWB High Roof, Pennzoil Express Oil Change | Ford | GL-RR05-53050-C | https://modelmatic.uk/products/2019-ford-transit-lwb-high-roof-pennzoil-express-oil-change |
| 53050-F | 2021 Ram ProMaster 2500 Cargo High Roof, Correos de Mexico | Dodge | GL-RR05-53050-F | https://modelmatic.uk/products/2021-ram-promaster-2500-cargo-high-roof-correos-de-mexico |
| 44970-F | Counting Cars, 1967 Chevrolet Camaro RS | Chevrolet | GL-HW37-44970-F | https://modelmatic.uk/products/counting-cars-1967-chevrolet-camaro-rs |
| 44970-E | Drive, 2001 Ford Crown Victoria Police Interceptor, Los Angeles Police Department (LAPD) | Ford | GL-HW37-44970-E | https://modelmatic.uk/products/drive-2001-ford-crown-victoria-police-interceptor-los-angeles-police-department-lapd |
| 44970-D | American Pickers, 1949 Buick Roadmaster Convertible | Buick | GL-HW37-44970-D | https://modelmatic.uk/products/american-pickers-1949-buick-roadmaster-convertible |
| 44970-B | Beverly Hills, 90210, 1994 Jeep Wrangler | Jeep | GL-HW37-44970-B | https://modelmatic.uk/products/beverly-hills-90210-1994-jeep-wrangler |
| 44970-A | Charlie's Angels, 1974 Ford Gran Torino Brougham | Ford | GL-HW37-44970-A | https://modelmatic.uk/products/charlies-angels-1974-ford-gran-torino-brougham |
| 39110-F | 1991 GMC Sonoma "It's Not Just A Truck Anymore" | GMC | GL-VA08-39110-F | https://modelmatic.uk/products/1991-gmc-sonoma-its-not-just-a-truck-anymore |
| 39110-E | 1989 Ford Taurus "Some Of Our Best Advertising Isn’t Advertising" | Ford | GL-VA08-39110-E | https://modelmatic.uk/products/1989-ford-taurus-some-of-our-best-advertising-isn-t-advertising |
| 39110-D | 1982 Dodge Ram D-150 Prospector "Get In On The Dodge Dealers' Great Gold Rush" | Dodge | GL-VA08-39110-D | https://modelmatic.uk/products/1982-dodge-ram-d-150-prospector-get-in-on-the-dodge-dealers-great-gold-rush |
| 39110-B | 1973 Ford F-100 Explorer Special "Explorer Special Sale!" | Ford | GL-VA08-39110-B | https://modelmatic.uk/products/1973-ford-f-100-explorer-special-explorer-special-sale |
| 39110-A | 1949 Buick Roadmaster "Jewel Box Just For You!" | Buick | GL-VA08-39110-A | https://modelmatic.uk/products/1949-buick-roadmaster-jewel-box-just-for-you |
| 63030-F | 1990 Chevrolet Caprice Classic with Continental Kit (Custom Kandy Orange) | Chevrolet | GL-CL02-63030-F | https://modelmatic.uk/products/1990-chevrolet-caprice-classic-with-continental-kit-custom-kandy-orange |
| 63030-E | 1972 Cadillac Coupe deVille (Custom Light Blue) | Cadillac | GL-CL02-63030-E | https://modelmatic.uk/products/1972-cadillac-coupe-deville-custom-light-blue |
| 63030-D | 1970 Chevrolet Monte Carlo (Green) | Chevrolet | GL-CL02-63030-D | https://modelmatic.uk/products/1970-chevrolet-monte-carlo-green |
| 63030-A | 1955 Chevrolet Bel Air (Custom Light Gray Metallic and Gold) | Chevrolet | GL-CL02-63030-A | https://modelmatic.uk/products/1955-chevrolet-bel-air-custom-light-gray-metallic-and-gold |
| 13320-E | 2019 Dodge Durango SRT (White with Blue Stripes) | Dodge | GL-MU27-13320-E | https://modelmatic.uk/products/2019-dodge-durango-srt-white-with-blue-stripes |
| 45160-A | 1985 Chevrolet C-65 Propane Truck, LP Gas | Chevrolet | GL-SD16-45160-A | https://modelmatic.uk/products/1985-chevrolet-c-65-propane-truck-lp-gas |
| 45160-B | 2019 Mack Granite Dump Truck, New York City Police Dept (NYPD) | Mack | GL-SD16-45160-B | https://modelmatic.uk/products/2019-mack-granite-dump-truck-new-york-city-police-dept-nypd |
| 45160-C | 2020 Mack LR Rear Loader Refuse Truck, Boston Public Works, Boston, Massachusetts | Mack | GL-SD16-45160-C | https://modelmatic.uk/products/2020-mack-lr-rear-loader-refuse-truck-boston-public-works-boston-massachusetts |
| 33240-A | 1969 Ford F-350 Ramp Truck with 1969 Ford Mustang Ford Drag Team ‘The Going Thing’, Hubert Platt’s 'Georgia Shaker' | Ford | GL-HD24-33240-A | https://modelmatic.uk/products/1969-ford-f-350-ramp-truck-with-1969-ford-mustang-ford-drag-team-the-going-thing-hubert-platt-s-georgia-shaker |
| 33240-B | 2013 International Durastar Box Van, United Parcel Service (UPS) 'Worldwide Delivery Service' | International | GL-HD24-33240-B | https://modelmatic.uk/products/2013-international-durastar-box-van-united-parcel-service-ups-worldwide-delivery-service |
| 43005-A | Hot Pursuit 1980-90 Chevrolet Caprice (White) | Chevrolet | GL-HB-43005-A | https://modelmatic.uk/products/hot-pursuit-1980-90-chevrolet-caprice-white |
| 43004-B | Hot Pursuit 2022 Ford Police Interceptor Utility with light and push bar (White) | Ford | GL-HB-43004-B | https://modelmatic.uk/products/hot-pursuit-2022-ford-police-interceptor-utility-with-light-and-push-bar-white |
| 43003-B | Hot Pursuit 2022 Dodge Durango Pursuit with light (White) | Dodge | GL-HB-43003-B | https://modelmatic.uk/products/hot-pursuit-2022-dodge-durango-pursuit-with-light-white |
| 43002-B | Hot Pursuit 2022 Dodge Charger Pursuit with light and push bar (White) | Dodge | GL-HB-43002-B | https://modelmatic.uk/products/hot-pursuit-2022-dodge-charger-pursuit-with-light-and-push-bar-white |
| 30379 | 1995 Ford Escort RS Cosworth (Diamond White) | Ford | GL-HB-30379 | https://modelmatic.uk/products/1995-ford-escort-rs-cosworth-diamond-white |
| 30365 | 1984 Chevrolet K-10 Scottsdale 4x4, Sno Chaser | Chevrolet | GL-HB-30365 | https://modelmatic.uk/products/1984-chevrolet-k-10-scottsdale-4x4-sno-chaser |
| 51466 | 1973 Cadillac Coupe Deville Lowrider (Pink) | Cadillac | GL-MJ-51466 | https://modelmatic.uk/products/1973-cadillac-coupe-deville-lowrider-pink |
| 51465 | 1963 Chevrolet Impala SS Lowrider (Light Grey) | Chevrolet | GL-MJ-51465 | https://modelmatic.uk/products/1963-chevrolet-impala-ss-lowrider-light-grey |
| 51464 | 1963 Chevrolet Impala SS Lowrider (Purple) | Chevrolet | GL-MJ-51464 | https://modelmatic.uk/products/1963-chevrolet-impala-ss-lowrider-purple |
| 51463 | 1964 Chevrolet Impala SS Lowrider (Blue) | Chevrolet | GL-MJ-51463 | https://modelmatic.uk/products/1964-chevrolet-impala-ss-lowrider-blue |
| 51462 | 1964 Chevrolet Impala SS Lowrider (Black) | Chevrolet | GL-MJ-51462 | https://modelmatic.uk/products/1964-chevrolet-impala-ss-lowrider-black |
| 51432 | 1972 Gulf Chevrolet K-10 Monster Truck with Gooseneck Trailer and Tyres | Chevrolet | GL-MJ-51432 | https://modelmatic.uk/products/1972-gulf-chevrolet-k-10-monster-truck-with-gooseneck-trailer-and-tyres |
| 51497 | 1967 Morris Mini Cooper S, Advan Yokohama | MINI | GL-MJ-51497 | https://modelmatic.uk/products/1967-morris-mini-cooper-s-advan-yokohama |
| 11538 | 2022 NTT IndyCar Series, #30 Christian Lundgaard, Rahal Letterman Lanigan Racing, Shield Cleansers | Other | GL-INDY-11538 | https://modelmatic.uk/products/2022-ntt-indycar-series-30-christian-lundgaard-rahal-letterman-lanigan-racing-shield-cleansers |
| 37260-E | 1970 Dodge Charger HEMI R/T, Tony Pizzi Automotive, Philadelphia, Pennsylvania, Lot #777 (Sublime Green with White Roof and White Trunk Stripe) | Dodge | GL-BJ10-37260-E | https://modelmatic.uk/products/1970-dodge-charger-hemi-r-t-tony-pizzi-automotive-philadelphia-pennsylvania-lot-777-sublime-green-with-white-roof-and-white-trunk-stripe |
| 37260-F | 2020 Chevrolet Corvette C8 Stingray Convertible, Lot #1275 (Arctic White with Natural Interior) | Chevrolet | GL-BJ10-37260-F | https://modelmatic.uk/products/2020-chevrolet-corvette-c8-stingray-convertible-lot-1275-arctic-white-with-natural-interior |
| 37260-D | 1969 Chevrolet Camaro Z/28, Lot #1309.1 (Rally Green with White Stripes) | Chevrolet | GL-BJ10-37260-D | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-lot-1309-1-rally-green-with-white-stripes |
| 37260-C | 1967 Ford Bronco Custom, Lot #1267 (Custom Orange with Black Top) | Ford | GL-BJ10-37260-C | https://modelmatic.uk/products/1967-ford-bronco-custom-lot-1267-custom-orange-with-black-top |
| 37260-B | 1963 Chevrolet Impala SS 409 Convertible, Lot #1119 (Azure Aqua Poly) | Chevrolet | GL-BJ10-37260-B | https://modelmatic.uk/products/1963-chevrolet-impala-ss-409-convertible-lot-1119-azure-aqua-poly |
| 37260-A | 1955 Chevrolet Handyman Custom Wagon, Lot #1285 (Custom Metallic Orange with White Roof) | Chevrolet | GL-BJ10-37260-A | https://modelmatic.uk/products/1955-chevrolet-handyman-custom-wagon-lot-1285-custom-metallic-orange-with-white-roof |
| 63020-A | 1964 Morris Mini Cooper S, 1964 Monte Carlo Rally #37 | MINI | GL-HA02-63020-A | https://modelmatic.uk/products/1964-morris-mini-cooper-s-1964-monte-carlo-rally-37 |
| 63020-B | 1975 Volkswagen Rabbit Mk1, GMP Performance #39 | Volkswagen | GL-HA02-63020-B | https://modelmatic.uk/products/1975-volkswagen-rabbit-mk1-gmp-performance-39 |
| 63020-C | 1979 Ford Mustang Cobra (White and Medium Blue Glow) | Ford | GL-HA02-63020-C | https://modelmatic.uk/products/1979-ford-mustang-cobra-white-and-medium-blue-glow |
| 63020-E | 1994 Ford Escort RS Cosworth, Michelin Pilot #1 | Ford | GL-HA02-63020-E | https://modelmatic.uk/products/1994-ford-escort-rs-cosworth-michelin-pilot-1 |
| 39100-F | 1992 Ford F-150 Nite Edition "The Nite Is Young" | Ford | GL-VA07-39100-F | https://modelmatic.uk/products/1992-ford-f-150-nite-edition-the-nite-is-young |
| 39100-E | 1973 Chevrolet Chevelle Laguna Colonnade Hardtop Coupe "New Laguna. Chevelle At Its Very Best" | Chevrolet | GL-VA07-39100-E | https://modelmatic.uk/products/1973-chevrolet-chevelle-laguna-colonnade-hardtop-coupe-new-laguna-chevelle-at-its-very-best |
| 39100-D | 1972 Cadillac Sedan deVille "Cadillac for 1972. One Great Car After Another" | Cadillac | GL-VA07-39100-D | https://modelmatic.uk/products/1972-cadillac-sedan-deville-cadillac-for-1972-one-great-car-after-another |
| 39100-C | 1970 Datsun 510 with Ski Roof Rack "The Datsun Snow Job" | Datsun | GL-VA07-39100-C | https://modelmatic.uk/products/1970-datsun-510-with-ski-roof-rack-the-datsun-snow-job |
| 39100-B | 1964 Ford Thunderbird Hardtop "All Roads Are New When You Thunderbird" | Ford | GL-VA07-39100-B | https://modelmatic.uk/products/1964-ford-thunderbird-hardtop-all-roads-are-new-when-you-thunderbird |
| 39100-A | 1963 Chevrolet Impala Sport Coupe "There's No Smoother, More Comfortable Way To Get There On The Ground!" | Chevrolet | GL-VA07-39100-A | https://modelmatic.uk/products/1963-chevrolet-impala-sport-coupe-theres-no-smoother-more-comfortable-way-to-get-there-on-the-ground |
| 68010-A | 2022 Chevrolet Corvette C8 Convertible (Accelerate Yellow Metallic) | Chevrolet | GL-SF01-68010-A | https://modelmatic.uk/products/2022-chevrolet-corvette-c8-convertible-accelerate-yellow-metallic |
| 68010-B | 2022 Chevrolet Tahoe RST (Auburn Metallic) | Chevrolet | GL-SF01-68010-B | https://modelmatic.uk/products/2022-chevrolet-tahoe-rst-auburn-metallic |
| 68010-C | 2022 Ford Bronco Sport Badlands (Velocity Blue Metallic) | Ford | GL-SF01-68010-C | https://modelmatic.uk/products/2022-ford-bronco-sport-badlands-velocity-blue-metallic |
| 68010-D | 2022 Ford Explorer ST (Star White) | Ford | GL-SF01-68010-D | https://modelmatic.uk/products/2022-ford-explorer-st-star-white |
| 68010-E | 2022 Jeep Gladiator Mojave (Sting-Gray) | Jeep | GL-SF01-68010-E | https://modelmatic.uk/products/2022-jeep-gladiator-mojave-sting-gray |
| 68010-F | 2022 Ram 3500 Limited Longhorn (Delmonico Red) | Dodge | GL-SF01-68010-F | https://modelmatic.uk/products/2022-ram-3500-limited-longhorn-delmonico-red |
| 38030-F | 2022 Ford Explorer Limited with Modern Rooftop Tent | Ford | GL-GO02-38030-F | https://modelmatic.uk/products/2022-ford-explorer-limited-with-modern-rooftop-tent |
| 38030-E | 2021 Jeep Gladiator High Altitude with Modern Truck Bed Tent | Jeep | GL-GO02-38030-E | https://modelmatic.uk/products/2021-jeep-gladiator-high-altitude-with-modern-truck-bed-tent |
| 38030-D | 1982 Chevrolet C-10 Silverado with Modern Truck Bed Tent | Chevrolet | GL-GO02-38030-D | https://modelmatic.uk/products/1982-chevrolet-c-10-silverado-with-modern-truck-bed-tent |
| 38030-C | 1979 Ford LTD Country Squire with Camp'otel Cartop Sleeper Tent | Ford | GL-GO02-38030-C | https://modelmatic.uk/products/1979-ford-ltd-country-squire-with-campotel-cartop-sleeper-tent |
| 38030-B | 1977 Dodge Ramcharger SE with Modern Rooftop Tent | Dodge | GL-GO02-38030-B | https://modelmatic.uk/products/1977-dodge-ramcharger-se-with-modern-rooftop-tent |
| 38030-A | 1968 Volkswagen Type 2 ‘Peace and Love’ with Camp'otel Cartop Sleeper Tent | Volkswagen | GL-GO02-38030-A | https://modelmatic.uk/products/1968-volkswagen-type-2-peace-and-love-with-campotel-cartop-sleeper-tent |
| 61020-A | Theodore Roosevelt, Jr’s 1942 Willys MB Jeep #20362162-S, U.S. Army World War II, Rough Rider, Utah Beach, Normandy | Jeep | GL-BA02-61020-A | https://modelmatic.uk/products/theodore-roosevelt-jr-s-1942-willys-mb-jeep-20362162-s-u-s-army-world-war-ii-rough-rider-utah-beach-normandy |
| 61020-B | 1944 M4 Sherman Tank with Deep Wading Gear, U.S. Army World War II, Cannon Ball, Utah Beach, Normandy | Other | GL-BA02-61020-B | https://modelmatic.uk/products/1944-m4-sherman-tank-with-deep-wading-gear-u-s-army-world-war-ii-cannon-ball-utah-beach-normandy |
| 61020-C | 1944 M4 Sherman Dozer Tank with Bulldozer Pusher Blade, U.S. Army World War II, Utah Beach, Normandy | Other | GL-BA02-61020-C | https://modelmatic.uk/products/1944-m4-sherman-dozer-tank-with-bulldozer-pusher-blade-u-s-army-world-war-ii-utah-beach-normandy |
| 61020-D | 1985 Chevrolet M1008 CUCV, U.S. Army Military Police (Camouflage) | Chevrolet | GL-BA02-61020-D | https://modelmatic.uk/products/1985-chevrolet-m1008-cucv-u-s-army-military-police-camouflage |
| 61020-E | 1985 Chevrolet M1009 CUCV, U.S. Army (Camouflage) | Chevrolet | GL-BA02-61020-E | https://modelmatic.uk/products/1985-chevrolet-m1009-cucv-u-s-army-camouflage |
| 61020-F | 2021 Jeep Gladiator Willys, Snazzberry | Jeep | GL-BA02-61020-F | https://modelmatic.uk/products/2021-jeep-gladiator-willys-snazzberry |
| 49110-F | Wildfoot, 1993 Ford F-250 Monster Truck | Ford | GL-KC11-49110-F | https://modelmatic.uk/products/wildfoot-1993-ford-f-250-monster-truck |
| 49110-E | Black Stallion, 1992 Ford F-250 Monster Truck | Ford | GL-KC11-49110-E | https://modelmatic.uk/products/black-stallion-1992-ford-f-250-monster-truck |
| 49110-D | Buffalo Tremor, 1985 GMC High Sierra 2500 Monster Truck | GMC | GL-KC11-49110-D | https://modelmatic.uk/products/buffalo-tremor-1985-gmc-high-sierra-2500-monster-truck |
| 49110-B | Thunder Beast, 1976 Ford F-250 Monster Truck | Ford | GL-KC11-49110-B | https://modelmatic.uk/products/thunder-beast-1976-ford-f-250-monster-truck |
| 49110-A | Titan, 1972 Chevrolet C-10 Monster Truck | Chevrolet | GL-KC11-49110-A | https://modelmatic.uk/products/titan-1972-chevrolet-c-10-monster-truck |
| 36050-F | Volkswagen Beetle Taxi, Taxco, Mexico (White) | Volkswagen | GL-VD14-36050-F | https://modelmatic.uk/products/volkswagen-beetle-taxi-taxco-mexico-white |
| 36050-E | Classic Volkswagen Beetle with Roof Rack, Michelin Tyres | Volkswagen | GL-VD14-36050-E | https://modelmatic.uk/products/classic-volkswagen-beetle-with-roof-rack-michelin-tyres |
| 36050-D | 1975 Volkswagen Rabbit, Pastel White with Custom Stripes | Volkswagen | GL-VD14-36050-D | https://modelmatic.uk/products/1975-volkswagen-rabbit-pastel-white-with-custom-stripes |
| 36050-C | 1973 Volkswagen Type 2 Westfalia Campmobile, Flower Power | Volkswagen | GL-VD14-36050-C | https://modelmatic.uk/products/1973-volkswagen-type-2-westfalia-campmobile-flower-power |
| 36050-B | 1975 Volkswagen Type 2 (T2B), Rijkspolitie Dutch National Police | Volkswagen | GL-VD14-36050-B | https://modelmatic.uk/products/1975-volkswagen-type-2-t2b-rijkspolitie-dutch-national-police |
| 36050-A | 1969 Volkswagen Type 2 Double Cab Pickup with Roof Rack and Canopy, Red Crown Gasoline | Volkswagen | GL-VD14-36050-A | https://modelmatic.uk/products/1969-volkswagen-type-2-double-cab-pickup-with-roof-rack-and-canopy-red-crown-gasoline |
| 36060-F | Classic Volkswagen Beetle, Bardahl "Protect What Moves You" | Volkswagen | GL-VD15-36060-F | https://modelmatic.uk/products/classic-volkswagen-beetle-bardahl-protect-what-moves-you |
| 36060-E | 1980 Volkswagen Golf GTI, Kamei Auto Extras | Volkswagen | GL-VD15-36060-E | https://modelmatic.uk/products/1980-volkswagen-golf-gti-kamei-auto-extras |
| 36060-C | 1974 Volkswagen Thing (Type 181) #74 BAJA | Volkswagen | GL-VD15-36060-C | https://modelmatic.uk/products/1974-volkswagen-thing-type-181-74-baja |
| 36060-B | 1969 Volkswagen Double Cab Pickup With Drop in Tow Hook, Union 76 Minute Man Service | Volkswagen | GL-VD15-36060-B | https://modelmatic.uk/products/1969-volkswagen-double-cab-pickup-with-drop-in-tow-hook-union-76-minute-man-service |
| 36060-A | 1964 Volkswagen Type 2 Panel Van, American Flag | Volkswagen | GL-VD15-36060-A | https://modelmatic.uk/products/1964-volkswagen-type-2-panel-van-american-flag |
| 35240-F | 2022 Chevrolet Silverado W/T with Camper Shell (Summit White) | Chevrolet | GL-BC11-35240-F | https://modelmatic.uk/products/2022-chevrolet-silverado-w-t-with-camper-shell-summit-white |
| 35240-E | 2021 Ram 3500 Tradesman (School Bus Yellow) | Dodge | GL-BC11-35240-E | https://modelmatic.uk/products/2021-ram-3500-tradesman-school-bus-yellow |
| 35240-D | 1996 Ford Bronco XL, Michelin Tyres | Ford | GL-BC11-35240-D | https://modelmatic.uk/products/1996-ford-bronco-xl-michelin-tires |
| 35240-C | 1983 Chevrolet S-10 Durango with Bed Cover | Chevrolet | GL-BC11-35240-C | https://modelmatic.uk/products/1983-chevrolet-s-10-durango-with-bed-cover |
| 35240-A | 1964 Dodge D-100 with Toolbox, Pennzoil | Dodge | GL-BC11-35240-A | https://modelmatic.uk/products/1964-dodge-d-100-with-toolbox-pennzoil |
| 28110-E | Bigfoot #1, 1974 Ford F-250 Monster Truck with 66-Inch Tires, Black Bandit Edition | Ford | GL-BB27-28110-E | https://modelmatic.uk/products/bigfoot-1-1974-ford-f-250-monster-truck-with-66-inch-tires-black-bandit-edition |
| 28110-D | 1971 Datsun 510 with Ski Roof Rack | Datsun | GL-BB27-28110-D | https://modelmatic.uk/products/1971-datsun-510-with-ski-roof-rack |
| 28110-B | 1965 Ford Thunderbird Convertible | Ford | GL-BB27-28110-B | https://modelmatic.uk/products/1965-ford-thunderbird-convertible |
| 28100-F | 2022 Ford Police Interceptor Utility, Illinois State Police 100th Anniversary | Ford | GL-AC14-28100-F | https://modelmatic.uk/products/2022-ford-police-interceptor-utility-illinois-state-police-100th-anniversary |
| 28100-E | 2021 Ram 2500, 10 Years of Ram Trucks | Dodge | GL-AC14-28100-E | https://modelmatic.uk/products/2021-ram-2500-10-years-of-ram-trucks |
| 28100-D | 1991 Jeep Cherokee, Jeep 80th Anniversary Edition | Jeep | GL-AC14-28100-D | https://modelmatic.uk/products/1991-jeep-cherokee-jeep-80th-anniversary-edition |
| 28100-C | 1976 Ford F-150 Ranger XLT Trailer Special, Ford Trucks 100 Years | Ford | GL-AC14-28100-C | https://modelmatic.uk/products/1976-ford-f-150-ranger-xlt-trailer-special-ford-trucks-100-years |
| 28100-B | 1975 Chevrolet Chevelle Laguna, Shell Oil 100th Anniversary | Chevrolet | GL-AC14-28100-B | https://modelmatic.uk/products/1975-chevrolet-chevelle-laguna-shell-oil-100th-anniversary |
| 28100-A | 1972 Cadillac Coupe deVille, Cadillac 70 Years | Cadillac | GL-AC14-28100-A | https://modelmatic.uk/products/1972-cadillac-coupe-deville-cadillac-70-years |
| 35230-F | 2021 Ram 3500 Big Horn Sport 4x4 (Hydro Blue Pearl Coat) | Dodge | GL-AT13-35230-F | https://modelmatic.uk/products/2021-ram-3500-big-horn-sport-4x4-hydro-blue-pearl-coat |
| 35230-E | 2020 Chevrolet Silverado RST Rally Edition (Summit White with Black Stripes) | Chevrolet | GL-AT13-35230-E | https://modelmatic.uk/products/2020-chevrolet-silverado-rst-rally-edition-summit-white-with-black-stripes |
| 35230-D | 1990 Chevrolet K5 Blazer Lifted (Gray Metallic & Fire Red) | Chevrolet | GL-AT13-35230-D | https://modelmatic.uk/products/1990-chevrolet-k5-blazer-lifted-gray-metallic-fire-red |
| 35230-C | 1981 Jeep CJ-7 Golden Eagle (Russet Metallic) | Jeep | GL-AT13-35230-C | https://modelmatic.uk/products/1981-jeep-cj-7-golden-eagle-russet-metallic |
| 35230-B | 1973 Datsun 510 4-Door Sedan, #166 Brock Racing Enterprises (BRE) Peter Brock and John Morton “Sugar Daddy” Mexican 1000 Rally | Datsun | GL-AT13-35230-B | https://modelmatic.uk/products/1973-datsun-510-4-door-sedan-166-brock-racing-enterprises-bre-peter-brock-and-john-morton-sugar-daddy-mexican-1000-rally |
| 35230-A | 1969 Ford Bronco Baja, BFGoodrich | Ford | GL-AT13-35230-A | https://modelmatic.uk/products/1969-ford-bronco-baja-bfgoodrich |
| 35250-F | 2022 Ram 2500 Laramie 4x4 (Patriot Blue and Billet Silver) | Dodge | GL-AT14-35250-F | https://modelmatic.uk/products/2022-ram-2500-laramie-4x4-patriot-blue-and-billet-silver |
| 35250-E | 2018 Nissan Titan XD Pro-4X (Solar Flare with Black Trim) | Nissan | GL-AT14-35250-E | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-solar-flare-with-black-trim |
| 35250-D | 2018 Ford F-150 Lariat FX4 Special Edition Package (Oxford White) | Ford | GL-AT14-35250-D | https://modelmatic.uk/products/2018-ford-f-150-lariat-fx4-special-edition-package-oxford-white |
| 35250-C | 1996 Ford Bronco, Lifted (Custom Matte Black and Camouflage) | Ford | GL-AT14-35250-C | https://modelmatic.uk/products/1996-ford-bronco-lifted-custom-matte-black-and-camouflage |
| 35250-B | 1984 GMC S-15 Sierra Classic 4x4 (Apple Red and Frost White) | GMC | GL-AT14-35250-B | https://modelmatic.uk/products/1984-gmc-s-15-sierra-classic-4x4-apple-red-and-frost-white |
| 35250-A | 1973 Volkswagen Thing (Type 181) "The Thing" (Yellow with Blue and Green Strobe Stripes) | Volkswagen | GL-AT14-35250-A | https://modelmatic.uk/products/1973-volkswagen-thing-type-181-the-thing-yellow-with-blue-and-green-strobe-stripes |
| 32260-A | Greenlight Hitch & Tow, 1949 Buick Roadmaster Hardtop with Airstream 16’ Bambi | Buick | GL-HT26-32260-A | https://modelmatic.uk/products/1949-buick-roadmaster-hardtop-with-airstream-16-bambi |
| 32260-B | Greenlight Hitch & Tow, 1968 Chevrolet C-10 STP with Bed Cover and STP Tandem Car Trailer | Chevrolet | GL-HT26-32260-B | https://modelmatic.uk/products/1968-chevrolet-c-10-stp-with-bed-cover-and-stp-tandem-car-trailer |
| 32260-C | Greenlight Hitch & Tow, 1973 Volkswagen Thing (Type 181) and Utility Trailer with 1920 Indian Scout | Volkswagen | GL-HT26-32260-C | https://modelmatic.uk/products/1973-volkswagen-thing-type-181-and-utility-trailer-with-1920-indian-scout |
| 32260-D | Greenlight Hitch & Tow, 2022 Ram 2500 Limited Longhorn Bright White & Walnut Brown with Canoe Trailer with Canoe Rack, Canoe and Kayak | Dodge | GL-HT26-32260-D | https://modelmatic.uk/products/2022-ram-2500-limited-longhorn-bright-white-walnut-brown-with-canoe-trailer-with-canoe-rack-canoe-and-kayak |
| 31140-A | 1968 Chevrolet C-10 and 1967 Chevrolet Trans Am Camaro, Dana Chevrolet #56 on Tandem Car Trailer | Chevrolet | GL-RHT04-31140-A | https://modelmatic.uk/products/1968-chevrolet-c-10-and-1967-chevrolet-trans-am-camaro-dana-chevrolet-56-on-tandem-car-trailer |
| 31140-B | 1969 Ford F-100 and 1969 Ford Mustang Boss 429, Nelson Ekdahl Ford #133 on Tandem Car Trailer | Ford | GL-RHT04-31140-B | https://modelmatic.uk/products/1969-ford-f-100-and-1969-ford-mustang-boss-429-nelson-ekdahl-ford-133-on-tandem-car-trailer |
| 31140-C | 2021 Chevrolet Silverado and 1969 Chevrolet Camaro RS, Texaco #18, 2021 OPTIMA Ultimate Street Car National Champion, GTV Class with Enclosed Car Hauler | Chevrolet | GL-RHT04-31140-C | https://modelmatic.uk/products/2021-chevrolet-silverado-and-1969-chevrolet-camaro-rs-texaco-18-2021-optima-ultimate-street-car-national-champion-gtv-class-with-enclosed-car-hauler |
| 44960-F | Station 19, 2018 Ford F-150 SuperCrew, Seattle Fire Dept | Ford | GL-HW36-44960-F | https://modelmatic.uk/products/station-19-2018-ford-f-150-supercrew-seattle-fire-dept |
| 44960-D | Rain Man, 1983 Ford LTD Crown Victoria, Kentucky State Police | Ford | GL-HW36-44960-D | https://modelmatic.uk/products/rain-man-1983-ford-ltd-crown-victoria-kentucky-state-police |
| 44960-B | Hunter, Sergeant Rick Hunter's 1977 Plymouth Fury | Plymouth | GL-HW36-44960-B | https://modelmatic.uk/products/hunter-sergeant-rick-hunters-1977-plymouth-fury |
| 44955-F | Starsky and Hutch, 1976 Ford Gran Torino (Crashed Version) | Ford | GL-HWSP-44955-F | https://modelmatic.uk/products/starsky-and-hutch-1976-ford-gran-torino-crashed-version |
| 44955-E | Starsky and Hutch, 1972 Ford Club Wagon | Ford | GL-HWSP-44955-E | https://modelmatic.uk/products/starsky-and-hutch-1972-ford-club-wagon |
| 44955-D | Starsky and Hutch, 1972 AMC Matador, Bay City Police Department | AMC | GL-HWSP-44955-D | https://modelmatic.uk/products/starsky-and-hutch-1972-amc-matador-bay-city-police-department |
| 44955-B | Starsky and Hutch, 1969 Chevrolet C-30 Dually Wrecker, Roscoe Tow Service | Chevrolet | GL-HWSP-44955-B | https://modelmatic.uk/products/starsky-and-hutch-1969-chevrolet-c-30-dually-wrecker-roscoe-tow-service |
| 44955-A | Starsky and Hutch, 1963 Chevrolet Impala | Chevrolet | GL-HWSP-44955-A | https://modelmatic.uk/products/starsky-and-hutch-1963-chevrolet-impala |
| 44965-E | Fall Guy Stuntman Association, 1981 Jeep CJ-7, Camouflage | Jeep | GL-HWSP-44965-E | https://modelmatic.uk/products/fall-guy-stuntman-association-1981-jeep-cj-7-camouflage |
| 44965-D | Fall Guy Stuntman Association, 1977 Dodge Monaco, County Sheriff’s Department | Dodge | GL-HWSP-44965-D | https://modelmatic.uk/products/fall-guy-stuntman-association-1977-dodge-monaco-county-sheriff-s-department |
| 44965-C | Fall Guy Stuntman Association, 1972 Ford F-250 Camper Special | Ford | GL-HWSP-44965-C | https://modelmatic.uk/products/fall-guy-stuntman-association-1972-ford-f-250-camper-special |
| 44965-B | Fall Guy Stuntman Association, 1969 Chevrolet C-30 Dually Wrecker, Jerry’s Towing | Chevrolet | GL-HWSP-44965-B | https://modelmatic.uk/products/fall-guy-stuntman-association-1969-chevrolet-c-30-dually-wrecker-jerry-s-towing |
| 44965-A | Fall Guy Stuntman Association, 1966 Ford Mustang Fastback 2+2, Now Showing "Fireball 500" Collision Car | Ford | GL-HWSP-44965-A | https://modelmatic.uk/products/fall-guy-stuntman-association-1966-ford-mustang-fastback-2-2-now-showing-fireball-500-collision-car |
| 44960-C | Rain Man, Charlie Babbitt's 1949 Buick Roadmaster Convertible | Buick | GL-HW36-44960-C | https://modelmatic.uk/products/rain-man-charlie-babbitts-1949-buick-roadmaster-convertible |
| 44960-A | The Mod Squad, 1967 Ford Mustang Fastback #55, Thrill Circus By Karnes | Ford | GL-HW36-44960-A | https://modelmatic.uk/products/the-mod-squad-1967-ford-mustang-fastback-55-thrill-circus-by-karnes |
| 30324 | 1969 Chevrolet C-30 Dually Wrecker, Hazzard County Garage | Chevrolet | GL-HB-30324 | https://modelmatic.uk/products/1969-chevrolet-c-30-dually-wrecker-hazzard-county-garage |
| 30381 | 2021 Chevrolet Tahoe Police Pursuit Vehicle (PPV), Escambia County Sheriff, Pensacola, Florida | Chevrolet | GL-HB-30381 | https://modelmatic.uk/products/2021-chevrolet-tahoe-police-pursuit-vehicle-ppv-escambia-county-sheriff-pensacola-florida |
| 30359 | 1967 Chevrolet Impala Sport Sedan, Joie Chitwood’s "Legion of Worlds Greatest Daredevils" | Chevrolet | GL-HB-30359 | https://modelmatic.uk/products/1967-chevrolet-impala-sport-sedan-joie-chitwood-s-legion-of-worlds-greatest-daredevils |
| 30354 | 1968 Ford Mustang Coupe "He Country Special", Bill Goodro Ford, Denver, Colorado (Stealth Black) | Ford | GL-HB-30354 | https://modelmatic.uk/products/1968-ford-mustang-coupe-he-country-special-bill-goodro-ford-denver-colorado-stealth-black |
| 30336 | 2019 Mack Granite Dump Truck with Snow Plow & Salt Spreader, Arlington Heights, Illinois Public Works | Mack | GL-HB-30336 | https://modelmatic.uk/products/2019-mack-granite-dump-truck-with-snow-plow-salt-spreader-arlington-heights-illinois-public-works |
| 48060-E | 1989 Ford 6610 with Canopy (Orange and White) | Ford | GL-DF06-48060-E | https://modelmatic.uk/products/1989-ford-6610-with-canopy-orange-and-white |
| 48060-F | Bale Throw Wagon (Green with Yellow Wheels) | Other | GL-DF06-48060-F | https://modelmatic.uk/products/bale-throw-wagon-green-with-yellow-wheels |
| 48060-D | 1983 Tractor, U.S. Air Force | Other | GL-DF06-48060-D | https://modelmatic.uk/products/1983-tractor-u-s-air-force |
| 48060-C | 1981 Row Crop Tractor 4-Wheel Drive (Red and Black) | Other | GL-DF06-48060-C | https://modelmatic.uk/products/1981-row-crop-tractor-4-wheel-drive-red-and-black |
| 48060-B | 1972 Tractor with Front Loader (Yellow and White) | Other | GL-DF06-48060-B | https://modelmatic.uk/products/1972-tractor-with-front-loader-yellow-and-white |
| 11543 | 2022 NTT IndyCar Series, #3 Scott McLaughlin, Team Penske, Pennzoil | Other | GL-INDY-11543 | https://modelmatic.uk/products/2022-ntt-indycar-series-3-scott-mclaughlin-team-penske-pennzoil |
| 11542 | 2022 NTT IndyCar Series, #20 Conor Daly, Ed Carpenter Racing, BitNile | Other | GL-INDY-11542 | https://modelmatic.uk/products/2022-ntt-indycar-series-20-conor-daly-ed-carpenter-racing-bitnile |
| 51440 | 1986 Chevrolet Silverado, USA Squarebody, Childrens Toy Closet Exclusive | Chevrolet | GL-HB-51440 | https://modelmatic.uk/products/1986-chevrolet-silverado-usa-squarebody-childrens-toy-closet-exclusive |
| 11541 | 2022 NTT IndyCar Series, #06 Helio Castroneves, Meyer Shank Racing, AutoNation & SiriusXM | Other | GL-INDY-11541 | https://modelmatic.uk/products/2022-ntt-indycar-series-06-helio-castroneves-meyer-shank-racing-autonation-siriusxm |
| 11537 | 2022 NTT IndyCar Series, #15 Graham Rahal, Rahal Letterman Lanigan Racing, United Rentals | Other | GL-INDY-11537 | https://modelmatic.uk/products/2022-ntt-indycar-series-15-graham-rahal-rahal-letterman-lanigan-racing-united-rentals |
| 67030-E | 1996 Ford Bronco, FDNY (The Official Fire Department City of New York) | Ford | GL-FR03-67030-E | https://modelmatic.uk/products/1996-ford-bronco-fdny-the-official-fire-department-city-of-new-york |
| 67030-D | 1985 Chevrolet K5 Blazer, New Haven Fire Department, New Haven, Connecticut | Chevrolet | GL-FR03-67030-D | https://modelmatic.uk/products/1985-chevrolet-k5-blazer-new-haven-fire-department-new-haven-connecticut |
| 67030-C | 1978 Ford F-250 Brush Truck, Fallston Community Volunteer Fire Department Unit 226, Fallston, North Carolina | Ford | GL-FR03-67030-C | https://modelmatic.uk/products/1978-ford-f-250-brush-truck-fallston-community-volunteer-fire-department-unit-226-fallston-north-carolina |
| 67030-B | 1977 AMC Matador, Dallas Fire Department, Dallas, Texas | AMC | GL-FR03-67030-B | https://modelmatic.uk/products/1977-amc-matador-dallas-fire-department-dallas-texas |
| 54060-F | 1984 Chevrolet M1008 with Cargo Cover | Chevrolet | GL-NR04-54060-F | https://modelmatic.uk/products/1984-chevrolet-m1008-with-cargo-cover |
| 54060-E | 1981 Chevrolet K20 Scottsdale, Stockbridge Fire Department with Fire Equipment, Hose and Tank | Chevrolet | GL-NR04-54060-E | https://modelmatic.uk/products/1981-chevrolet-k20-scottsdale-stockbridge-fire-department-with-fire-equipment-hose-and-tank |
| 54060-C | 1962 Dodge D-200 | Dodge | GL-NR04-54060-C | https://modelmatic.uk/products/1962-dodge-d-200 |
| 54060-A | 1945 Willys MB Jeep, Royal Netherlands Army | Jeep | GL-NR04-54060-A | https://modelmatic.uk/products/1945-willys-mb-jeep-royal-netherlands-army |
| 38020-F | 1995 Ford F-250 "Our Family Depends On Your Family" | Ford | GL-SB01-38020-F | https://modelmatic.uk/products/1995-ford-f-250-our-family-depends-on-your-family |
| 38020-E | 1984 Chevrolet C20 Custom Deluxe with Fire Equipment, Hose and Tank "Please! Help Prevent Forest Fires!" | Chevrolet | GL-SB01-38020-E | https://modelmatic.uk/products/1984-chevrolet-c20-custom-deluxe-with-fire-equipment-hose-and-tank-please-help-prevent-forest-fires |
| 38020-D | 1969 Ford Club Wagon with Canoe on Roof "Care Will Prevent 9 Out Of 10 Forest Fires!" | Ford | GL-SB01-38020-D | https://modelmatic.uk/products/1969-ford-club-wagon-with-canoe-on-roof-care-will-prevent-9-out-of-10-forest-fires |
| 38020-C | 1967 Ford Bronco (Doors Removed) "Only You Can Prevent Forest Fires" | Ford | GL-SB01-38020-C | https://modelmatic.uk/products/1967-ford-bronco-doors-removed-only-you-can-prevent-forest-fires |
| 38020-B | 1965 Dodge D-100 "PLEASE! Only You Can Prevent Forest Fires" | Dodge | GL-SB01-38020-B | https://modelmatic.uk/products/1965-dodge-d-100-please-only-you-can-prevent-forest-fires |
| 38020-A | 1942 Willys MB Jeep "Help Smokey Prevent Forest Fires" | Jeep | GL-SB01-38020-A | https://modelmatic.uk/products/1942-willys-mb-jeep-help-smokey-prevent-forest-fires |
| 97130-E | 1999 Nissan Skyline (R34) with Race Car Driver, STP | Nissan | GL-HS13-97130-E | https://modelmatic.uk/products/1999-nissan-skyline-r34-with-race-car-driver-pennzoil |
| 97130-B | 1976 Chevrolet Chevelle Laguna S3 with Spare Tires | Chevrolet | GL-HS13-97130-B | https://modelmatic.uk/products/1976-chevrolet-chevelle-laguna-s3-with-spare-tires |
| 97130-A | 1972 Cadillac Coupe deVille with Vintage Gas Pump | Cadillac | GL-HS13-97130-A | https://modelmatic.uk/products/1972-cadillac-coupe-deville-with-vintage-gas-pump |
| 32250-D | Greenlight Hitch & Tow, 2020 Ram 2500 Laramie with Tandem Car Trailer, MOPAR | Dodge | GL-HT25-32250-D | https://modelmatic.uk/products/2020-ram-2500-laramie-with-tandem-car-trailer-mopar |
| 32250-C | Greenlight Hitch & Tow, 1988 GMC S-15 Sierra with Canoe Trailer with Canoe Rack, Canoe and Kayak | GMC | GL-HT25-32250-C | https://modelmatic.uk/products/1988-gmc-s-15-sierra-with-canoe-trailer-with-canoe-rack-canoe-and-kayak |
| 32250-B | Greenlight Hitch & Tow, 1982 GMC K-2500 Sierra Grande Wideside with Tandem Car Trailer, Busted Knuckle Garage | GMC | GL-HT25-32250-B | https://modelmatic.uk/products/1982-gmc-k-2500-sierra-grande-wideside-with-tandem-car-trailer-busted-knuckle-garage |
| 32250-A | Greenlight Hitch & Tow, 1972 Nissan Patrol and 1/4 Ton Cargo Trailer | Nissan | GL-HT25-32250-A | https://modelmatic.uk/products/1972-nissan-patrol-and-1-4-ton-cargo-trailer |
| 33230-C | 2019 Step Van, City of Chicago Police Department (CPD) | Other | GL-HD23-33230-C | https://modelmatic.uk/products/2019-step-van-city-of-chicago-police-department-cpd |
| 45150-A | 1980 Chevrolet C-70 Grain Truck (Weathered Red Cab with Red Bed) | Chevrolet | GL-SD15-45150-A | https://modelmatic.uk/products/1980-chevrolet-c-70-grain-truck-weathered-red-cab-with-red-bed |
| 45150-B | 2018 International WorkStar Tanker Truck, Conoco Phillips 66 Union 76 Kendall Motor Oil "Trusted People, Trusted Products" | International | GL-SD15-45150-B | https://modelmatic.uk/products/2018-international-workstar-tanker-truck-conoco-phillips-66-union-76-kendall-motor-oil-trusted-people-trusted-products |
| 45150-C | 2019 Mack Granite Cement Mixer (Red, White and Blue) | Mack | GL-SD15-45150-C | https://modelmatic.uk/products/2019-mack-granite-cement-mixer-red-white-and-blue |
| 37250-F | 1977 Ford Bronco, Lot #1001.1, (Jade Glow with Houndstooth Interior) | Ford | GL-BJ09-37250-F | https://modelmatic.uk/products/1977-ford-bronco-lot-1001-1-jade-glow-with-houndstooth-interior |
| 37250-E | 1972 Chevrolet K10 4X4 Pickup, Lot #1027 (Gray and White with Black Interior) | Chevrolet | GL-BJ09-37250-E | https://modelmatic.uk/products/1972-chevrolet-k10-4x4-pickup-lot-1027-gray-and-white-with-black-interior |
| 37250-D | 1969 Plymouth GTX Convertible, Lot #1370.1 (Black with White Interior) | Plymouth | GL-BJ09-37250-D | https://modelmatic.uk/products/1969-plymouth-gtx-convertible-lot-1370-1-black-with-white-interior |
| 37250-C | 1969 Chevrolet Camaro Z/28, Lot #687.3 (Dusk Blue with White Stripes) | Chevrolet | GL-BJ09-37250-C | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-lot-687-3-dusk-blue-with-white-stripes |
| 37250-B | 1965 Shelby Cobra CSX 4000 Roadster #31, Lot #1353 (Guardsman Blue with Black Interior) | Shelby | GL-BJ09-37250-B | https://modelmatic.uk/products/1965-shelby-cobra-csx-4000-roadster-31-lot-1353-guardsman-blue-with-black-interior |
| 37250-A | 1962 Volkswagen Type 2 (T1) Custom Bus, Lot #1426 (Black and Silver with Black Interior) | Volkswagen | GL-BJ09-37250-A | https://modelmatic.uk/products/1962-volkswagen-type-2-t1-custom-bus-lot-1426-black-and-silver-with-black-interior |
| 46090-F | 2021 Ram 3500 Dually, Limited Night Edition (Billet Silver) | Dodge | GL-DD09-46090-F | https://modelmatic.uk/products/2021-ram-3500-dually-limited-night-edition-billet-silver |
| 46090-E | 2021 Ram 3500 Dually, Limited Longhorn Edition (Flame Red Clear-Coat) | Dodge | GL-DD09-46090-E | https://modelmatic.uk/products/2021-ram-3500-dually-limited-longhorn-edition-flame-red-clear-coat |
| 46090-D | 2019 Ford F-350 Dually, School Bus Yellow | Ford | GL-DD09-46090-D | https://modelmatic.uk/products/2019-ford-f-350-dually-school-bus-yellow |
| 46090-C | 2018 Chevrolet Silverado 3500 Dually, Durham Regional Police, Durham, Ontario, Canada | Chevrolet | GL-DD09-46090-C | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-durham-regional-police-durham-ontario-canada |
| 46100-F | 2020 Ram 3500 Tradesman Dually Flatbed, Construction Yellow | Dodge | GL-DD10-46100-F | https://modelmatic.uk/products/2020-ram-3500-tradesman-dually-flatbed-construction-yellow |
| 46100-E | 2018 Ram 3500 Dually Service Bed, San Diego County Fire Department, U.S. Fish & Wildlife Fire Management | Dodge | GL-DD10-46100-E | https://modelmatic.uk/products/2018-ram-3500-dually-service-bed-san-diego-county-fire-department-u-s-fish-wildlife-fire-management |
| 46100-D | 2018 Ram 3500 Dually Crane Truck, FDNY (The Official Fire Department City of New York) Plant Ops | Dodge | GL-DD10-46100-D | https://modelmatic.uk/products/2018-ram-3500-dually-crane-truck-fdny-the-official-fire-department-city-of-new-york-plant-ops |
| 46100-C | 2018 Chevrolet Silverado 3500 Dually Service Bed, Waste Management | Chevrolet | GL-DD10-46100-C | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-service-bed-waste-management |
| 46100-B | 1972 Chevrolet C-30 Dually Wrecker, Goodyear Tire Testing Division | Chevrolet | GL-DD10-46100-B | https://modelmatic.uk/products/1972-chevrolet-c-30-dually-wrecker-goodyear-tire-testing-division |
| 46100-A | 1969 Chevrolet C-30 Dually Wrecker, Standard Oil Company Roadside Service 24 Hour | Chevrolet | GL-DD10-46100-A | https://modelmatic.uk/products/1969-chevrolet-c-30-dually-wrecker-standard-oil-company-roadside-service-24-hour |
| 30260 | 2019 Ford Transit LWB High Roof, Gulf Oil | Ford | GL-HB-30260 | https://modelmatic.uk/products/2019-ford-transit-lwb-high-roof-gulf-oil |
| 30278 | 1981 Chevrolet C-10 Custom Deluxe, Conrail (Consolidated Rail Corporation) Police | Chevrolet | GL-HB-30278 | https://modelmatic.uk/products/1981-chevrolet-c-10-custom-deluxe-conrail-consolidated-rail-corporation-police |
| 30331 | 1966 Dodge D-100, World’s Fair Hell Drivers by JK Productions | Dodge | GL-HB-30331 | https://modelmatic.uk/products/1966-dodge-d-100-world-s-fair-hell-drivers-by-jk-productions |
| 30341 | 1972 Datsun 510 #85 Brock Racing Enterprises (BRE), Happy 85th Birthday Peter Brock | Datsun | GL-HB-30341 | https://modelmatic.uk/products/1972-datsun-510-85-brock-racing-enterprises-bre-happy-85th-birthday-peter-brock |
| 43000-F | 2021 Chevrolet Tahoe Police Pursuit Vehicle (PPV), Houston, Texas METRO Police | Chevrolet | GL-HP42-43000-F | https://modelmatic.uk/products/2021-chevrolet-tahoe-police-pursuit-vehicle-ppv-houston-texas-metro-police |
| 43000-E | 2021 Chevrolet Silverado, Massachusetts State Police | Chevrolet | GL-HP42-43000-E | https://modelmatic.uk/products/2021-chevrolet-silverado-massachusetts-state-police |
| 43000-D | 2020 Dodge Charger, Mississippi Highway Safety Patrol State Trooper | Dodge | GL-HP42-43000-D | https://modelmatic.uk/products/2020-dodge-charger-mississippi-highway-safety-patrol-state-trooper |
| 43000-C | 2017 Ford Police Interceptor Utility, City of North Pole, Alaska Police | Ford | GL-HP42-43000-C | https://modelmatic.uk/products/2017-ford-police-interceptor-utility-city-of-north-pole-alaska-police |
| 43000-B | 1992 Ford Crown Victoria Police Interceptor, South Dakota Highway Patrol | Ford | GL-HP42-43000-B | https://modelmatic.uk/products/1992-ford-crown-victoria-police-interceptor-south-dakota-highway-patrol |
| 43000-A | 1985 Dodge Diplomat, New York State Police State Trooper | Dodge | GL-HP42-43000-A | https://modelmatic.uk/products/1985-dodge-diplomat-new-york-state-police-state-trooper |
| 42990-F | 2021 Ford Police Interceptor Utility, Florida Highway Patrol State Trooper | Ford | GL-HP41-42990-F | https://modelmatic.uk/products/2021-ford-police-interceptor-utility-florida-highway-patrol-state-trooper |
| 42990-E | 2019 Dodge Durango, Philadelphia, Pennsylvania Police | Dodge | GL-HP41-42990-E | https://modelmatic.uk/products/2019-dodge-durango-philadelphia-pennsylvania-police |
| 42990-D | 2019 Dodge Charger, Nevada Highway Patrol State Trooper | Dodge | GL-HP41-42990-D | https://modelmatic.uk/products/2019-dodge-charger-nevada-highway-patrol-state-trooper |
| 42990-C | 2018 Ram 1500, Indiana State Police State Trooper | Dodge | GL-HP41-42990-C | https://modelmatic.uk/products/2018-ram-1500-indiana-state-police-state-trooper |
| 42990-B | 1993 Ford Mustang SSP, Oregon State Police | Ford | GL-HP41-42990-B | https://modelmatic.uk/products/1993-ford-mustang-ssp-oregon-state-police |
| 41140-F | 2021 Jeep Gladiator, MOPAR Parts & Service | Jeep | GL-RE14-41140-F | https://modelmatic.uk/products/2021-jeep-gladiator-mopar-parts-service |
| 41140-D | 1980 Volkswagen Golf GTI #2, STP | Volkswagen | GL-RE14-41140-D | https://modelmatic.uk/products/1980-volkswagen-golf-gti-2-stp |
| 41140-B | 1969 Chevrolet Camaro RS, Texaco | Chevrolet | GL-RE14-41140-B | https://modelmatic.uk/products/1969-chevrolet-camaro-rs-texaco |
| 41140-A | 1939 Chevrolet Panel Truck, Shell Gasoline | Chevrolet | GL-RE14-41140-A | https://modelmatic.uk/products/1939-chevrolet-panel-truck-shell-gasoline |
| 51423 | 1969 Chevrolet C-30 Dually Wrecker with police figure, California Highway Patrol | Chevrolet | GL-MJ-51423 | https://modelmatic.uk/products/1969-chevrolet-c-30-dually-wrecker-california-highway-patrol |
| 30294 | 1987 Chevrolet C-10, California Highway Patrol | Chevrolet | GL-HB-30294 | https://modelmatic.uk/products/1987-chevrolet-c-10-california-highway-patrol |
| 34120-B | 1971 Airstream Double-Axle Land Yacht Safari, Custom Gulf Oil | Other | GL-HH12-34120-B | https://modelmatic.uk/products/1971-airstream-double-axle-land-yacht-safari-custom-gulf-oil |
| 30323 | Mack Anthem 18 Wheeler Tractor-Trailer, Smokey Bear "Only You Can Prevent Wildfires" | Mack | GL-HB-30323 | https://modelmatic.uk/products/mack-anthem-18-wheeler-tractor-trailer-smokey-bear-only-you-can-prevent-wildfires |
| 30194 | 2019 Mack Anthem 18 Wheeler Tractor-Trailer, Norman Rockwell | Mack | GL-HB-30194 | https://modelmatic.uk/products/2019-mack-anthem-18-wheeler-tractor-trailer-norman-rockwell |
| 51388 | 1982 Chevrolet Monte Carlo Lowrider | Chevrolet | GL-MJ-51388 | https://modelmatic.uk/products/1982-chevrolet-monte-carlo-lowrider |
| 51389 | 1986 Chevrolet Caprice Lowrider | Chevrolet | GL-MJ-51389 | https://modelmatic.uk/products/1986-chevrolet-caprice-lowrider |
| 63010-F | 1973 Cadillac Sedan deVille (Teal with White Roof) | Cadillac | GL-CL01-63010-F | https://modelmatic.uk/products/1973-cadillac-sedan-deville-teal-with-white-roof |
| 63010-E | 1973 Cadillac Coupe deVille (Black with Gold Wheels) | Cadillac | GL-CL01-63010-E | https://modelmatic.uk/products/1973-cadillac-coupe-deville-black-with-gold-wheels |
| 63010-D | 1987 Chevrolet Caprice Lowrider (Custom Black) | Chevrolet | GL-CL01-63010-D | https://modelmatic.uk/products/1987-chevrolet-caprice-lowrider-custom-black |
| 63010-C | 1985 Chevrolet Caprice Lowrider (Custom Gold) | Chevrolet | GL-CL01-63010-C | https://modelmatic.uk/products/1985-chevrolet-caprice-lowrider-custom-gold |
| 63010-B | 1963 Chevrolet Impala Lowrider (Custom Light Green) | Chevrolet | GL-CL01-63010-B | https://modelmatic.uk/products/1963-chevrolet-impala-lowrider-custom-light-green |
| 49100-F | Krimson Krusher II, 1993 Ford F-250 Monster Truck | Ford | GL-KC10-49100-F | https://modelmatic.uk/products/krimson-krusher-ii-1993-ford-f-250-monster-truck |
| 49100-E | Kodiak, 1987 GMC Sierra Classic Monster Truck | GMC | GL-KC10-49100-E | https://modelmatic.uk/products/kodiak-1987-gmc-sierra-classic-monster-truck |
| 49100-D | Wasted Wages, 1987 Chevy Silverado Monster Truck | Chevrolet | GL-KC10-49100-D | https://modelmatic.uk/products/wasted-wages-1987-chevy-silverado-monster-truck |
| 49100-C | Mad Crusher, 1987 Chevy Silverado Monster Truck | Chevrolet | GL-KC10-49100-C | https://modelmatic.uk/products/mad-crusher-1987-chevy-silverado-monster-truck |
| 49100-B | War Master, 1979 Ford F-250 Monster Truck | Ford | GL-KC10-49100-B | https://modelmatic.uk/products/war-master-1979-ford-f-250-monster-truck |
| 49100-A | Pa. Mountain Monster, 1979 Ford F-250 Monster Truck | Ford | GL-KC10-49100-A | https://modelmatic.uk/products/pa-mountain-monster-1979-ford-f-250-monster-truck |
| 61010-A | 1941 M4 Sherman Tank, U.S. Army World War II | Other | GL-BA01-61010-A | https://modelmatic.uk/products/1941-m4-sherman-tank-u-s-army-world-war-ii |
| 61010-B | 1952 M4 Sherman Tank, U.S. Army Korean War | Other | GL-BA01-61010-B | https://modelmatic.uk/products/1952-m4-sherman-tank-u-s-army-korean-war |
| 61010-C | 1970 Jeep DJ-5, U.S. Army | Jeep | GL-BA01-61010-C | https://modelmatic.uk/products/1970-jeep-dj-5-u-s-army |
| 61010-D | 1943 Willys MB Jeep, U.S. Army Follow Me Jeep | Jeep | GL-BA01-61010-D | https://modelmatic.uk/products/1943-willys-mb-jeep-u-s-army-follow-me-jeep |
| 61010-F | 1987 Chevrolet M1008 CUCV, Desert Camouflage with Troop Seats in Truck Bed | Chevrolet | GL-BA01-61010-F | https://modelmatic.uk/products/1987-chevrolet-m1008-cucv-desert-camouflage-with-troop-seats-in-truck-bed |
| 53040-A | 2014 Ram ProMaster, MOPAR Performance | Dodge | GL-RR04-53040-A | https://modelmatic.uk/products/2014-ram-promaster-mopar-performance |
| 53040-C | 2018 Ram ProMaster, Instituto Mexicano Del Seguro Social Ambulancia, Ensenada, Mexico | Dodge | GL-RR04-53040-C | https://modelmatic.uk/products/2018-ram-promaster-instituto-mexicano-del-seguro-social-ambulancia-ensenada-mexico |
| 53040-E | 2019 Ford Transit LWB High Roof, Las Vegas Metropolitan Police Digital Investigations | Ford | GL-RR04-53040-E | https://modelmatic.uk/products/2019-ford-transit-lwb-high-roof-las-vegas-metropolitan-police-digital-investigations |
| 53040-F | 2021 Ram ProMaster 2500 Cargo High Roof, School Bus Yellow | Dodge | GL-RR04-53040-F | https://modelmatic.uk/products/2021-ram-promaster-2500-cargo-high-roof-school-bus-yellow |
| 39090-F | 1982 GMC Caballero "New Styling For '82...Quality Built For Value" | GMC | GL-VA06-39090-F | https://modelmatic.uk/products/1982-gmc-caballero-new-styling-for-82-quality-built-for-value |
| 39090-E | 1977 Volkswagen Rabbit "Rabbit. The #1 Selling Import In Japan" | Volkswagen | GL-VA06-39090-E | https://modelmatic.uk/products/1977-volkswagen-rabbit-rabbit-the-1-selling-import-in-japan |
| 39090-D | 1970 Jeepster Commando "Throw Away Your Road Map" | Other | GL-VA06-39090-D | https://modelmatic.uk/products/1970-jeepster-commando-throw-away-your-road-map |
| 39090-C | 1970 Chevrolet Nova "Hit The Jackpot. The Hurst Jackpot!" | Chevrolet | GL-VA06-39090-C | https://modelmatic.uk/products/1970-chevrolet-nova-hit-the-jackpot-the-hurst-jackpot |
| 39090-B | 1970 Chevrolet Camaro "Run And Win With Mr. Gasket" | Chevrolet | GL-VA06-39090-B | https://modelmatic.uk/products/1970-chevrolet-camaro-run-and-win-with-mr-gasket |
| 28090-F | 2021 RAM 2500 Crew Cab | Dodge | GL-BB26-28090-F | https://modelmatic.uk/products/2021-ram-2500-crew-cab |
| 28090-E | 2021 Jeep Gladiator | Jeep | GL-BB26-28090-E | https://modelmatic.uk/products/2021-jeep-gladiator |
| 28090-B | 1964 Chevrolet Impala Lowrider | Chevrolet | GL-BB26-28090-B | https://modelmatic.uk/products/1964-chevrolet-impala-lowrider |
| 28090-A | 1944 M4 Sherman Tank | Other | GL-BB26-28090-A | https://modelmatic.uk/products/1944-m4-sherman-tank |
| 13310-F | 2021 Chevrolet Corvette Stingray Convertible (Sebring Orange) | Chevrolet | GL-MU26-13310-F | https://modelmatic.uk/products/2021-chevrolet-corvette-stingray-convertible-sebring-orange |
| 13310-E | 2017 Dodge Charger R/T Scat Pack (Octane Red) | Dodge | GL-MU26-13310-E | https://modelmatic.uk/products/2017-dodge-charger-r-t-scat-pack-octane-red |
| 35220-F | 2021 Jeep Gladiator with Off-Road Bumpers & Tonneau Cover, MOPAR | Jeep | GL-BC10-35220-F | https://modelmatic.uk/products/2021-jeep-gladiator-with-off-road-bumpers-tonneau-cover-mopar |
| 35220-E | 2019 Ram 2500 Tradesman with Snow Plow | Dodge | GL-BC10-35220-E | https://modelmatic.uk/products/2019-ram-2500-tradesman-with-snow-plow |
| 35220-D | 1992 Ford F-250 (Two-Tone Silver and Gray) | Ford | GL-BC10-35220-D | https://modelmatic.uk/products/1992-ford-f-250-two-tone-silver-and-gray |
| 35220-C | 1978 GMC Caballero Laredo with Camper Shell | GMC | GL-BC10-35220-C | https://modelmatic.uk/products/1978-gmc-caballero-laredo-with-camper-shell |
| 35220-B | 1969 Volkswagen Double Cab Pickup With Drop in Tow Hook, Gulf Oil Sales & Service | Volkswagen | GL-BC10-35220-B | https://modelmatic.uk/products/1969-volkswagen-double-cab-pickup-with-drop-in-tow-hook-gulf-oil-sales-service |
| 35220-A | 1954 Ford F-100, Indian Motorcycle Sales & Service | Ford | GL-BC10-35220-A | https://modelmatic.uk/products/1954-ford-f-100-indian-motorcycle-sales-service |
| 32240-D | Greenlight Hitch & Tow, 2021 Ram 3500 Laramie Crew Cab in Maximum Steel Metallic Clear with Aerovault MKII Trailer in White and Bare Aluminum | Dodge | GL-HT24-32240-D | https://modelmatic.uk/products/2021-ram-3500-laramie-crew-cab-in-maximum-steel-metallic-clear-with-aerovault-mkii-trailer-in-white-and-bare-aluminum |
| 32240-C | Greenlight Hitch & Tow, 2021 Jeep Gladiator Texas Trail Limited Edition in Hydro Blue Pearl Coat with Canoe Trailer with Canoe Rack, Canoe and Kayak | Jeep | GL-HT24-32240-C | https://modelmatic.uk/products/2021-jeep-gladiator-texas-trail-limited-edition-in-hydro-blue-pearl-coat-with-canoe-trailer-with-canoe-rack-canoe-and-kayak |
| 32240-B | Greenlight Hitch & Tow, 1984 Chevrolet El Camino Conquista in Maroon Metallic and Beige with Utility Trailer | Chevrolet | GL-HT24-32240-B | https://modelmatic.uk/products/1984-chevrolet-el-camino-conquista-in-maroon-metallic-and-beige-with-utility-trailer |
| 32240-A | Greenlight Hitch & Tow, 1972 Cadillac Sedan deVille in Brewster Green Metallic with Airstream 16’ Bambi | Cadillac | GL-HT24-32240-A | https://modelmatic.uk/products/1972-cadillac-sedan-deville-in-brewster-green-metallic-with-airstream-16-bambi |
| 31130-C | The Rookie, 2020 Nissan Titan Pro-4X with 2013 Ford Police Interceptor Utility, Los Angeles Police Department (LAPD) in Enclosed Car H | Nissan | GL-HWHT10-31130-C | https://modelmatic.uk/products/the-rookie-2020-nissan-titan-pro-4x-with-2013-ford-police-interceptor-utility-los-angeles-police-department-lapd-in-enclosed-car-h |
| 31130-B | Pawn Stars , 2015 Ford F-150 with Unrestored 1968 Ford Mustang GT Fastback on Flatbed Trailer | Ford | GL-HWHT10-31130-B | https://modelmatic.uk/products/pawn-stars-2015-ford-f-150-with-unrestored-1968-ford-mustang-gt-fastback-on-flatbed-trailer |
| 31130-A | Rocky, 1972 Chevrolet C-10 with Rocky's 1973 Cadillac Sedan deVille on Flatbed Trailer | Chevrolet | GL-HWHT10-31130-A | https://modelmatic.uk/products/rocky-1972-chevrolet-c-10-with-rockys-1973-cadillac-sedan-deville-on-flatbed-trailer |
| 30281 | 1982 Jeep CJ-7, Santini Air | Jeep | GL-HB-30281 | https://modelmatic.uk/products/1982-jeep-cj-7-santini-air |
| 30325 | 1975 Plymouth Fury, Capitol City Police | Plymouth | GL-HB-30325 | https://modelmatic.uk/products/1975-plymouth-fury-capitol-city-police |
| 30229 | 1986 Chevrolet S-10 Extended Cab Monster Truck #22, 2022 GreenLight Trade Show Exclusive | Chevrolet | GL-HB-30229 | https://modelmatic.uk/products/1986-chevrolet-s-10-extended-cab-monster-truck-22-2022-greenlight-trade-show-exclusive |
| 44945-F | Thelma & Louise, 1984 Dodge Diplomat, Taxi | Dodge | GL-HWSP-44945-F | https://modelmatic.uk/products/thelma-louise-1984-dodge-diplomat-taxi |
| 44945-E | Thelma & Louise, 1984 Dodge Diplomat, New Mexico State Police | Dodge | GL-HWSP-44945-E | https://modelmatic.uk/products/thelma-louise-1984-dodge-diplomat-new-mexico-state-police |
| 44945-D | Thelma & Louise, 1983 Ford LTD Crown Victoria, Arizona Highway Patrol | Ford | GL-HWSP-44945-D | https://modelmatic.uk/products/thelma-louise-1983-ford-ltd-crown-victoria-arizona-highway-patrol |
| 44945-C | Thelma & Louise, 1982 Plymouth Gran Fury, Arizona Highway Patrol | Plymouth | GL-HWSP-44945-C | https://modelmatic.uk/products/thelma-louise-1982-plymouth-gran-fury-arizona-highway-patrol |
| 44945-B | Thelma & Louise, 1981 Chevrolet Caprice Classic, Navajo County, Arizona Sheriff | Chevrolet | GL-HWSP-44945-B | https://modelmatic.uk/products/thelma-louise-1981-chevrolet-caprice-classic-navajo-county-arizona-sheriff |
| 44945-A | Thelma & Louise, 1966 Ford Thunderbird Convertible, with top up | Ford | GL-HWSP-44945-A | https://modelmatic.uk/products/thelma-louise-1966-ford-thunderbird-convertible-with-top-up |
| 44950-E | Fargo, 1978 Ford F-150 Ranger XLT | Ford | GL-HW35-44950-E | https://modelmatic.uk/products/fargo-1978-ford-f-150-ranger-xlt |
| 44950-D | Counting Cars, 1972 Chevrolet Monte Carlo | Chevrolet | GL-HW35-44950-D | https://modelmatic.uk/products/counting-cars-1972-chevrolet-monte-carlo |
| 44950-C | Pawn Stars, 1969 Chevrolet Camaro Z/28 | Chevrolet | GL-HW35-44950-C | https://modelmatic.uk/products/pawn-stars-1969-chevrolet-camaro-z-28 |
| 44950-B | Fargo, 1986 Ford LTD Crown Victoria, Brainerd, Minnesota Police | Ford | GL-HW35-44950-B | https://modelmatic.uk/products/fargo-1986-ford-ltd-crown-victoria-brainerd-minnesota-police |
| 44940-F | Drive, 2011 Ford Mustang GT 5.0 | Ford | GL-HW34-44940-F | https://modelmatic.uk/products/drive-2011-ford-mustang-gt-5-0 |
| 44940-D | RoboCop, 1986 Ford Taurus LX, Detroit Metro West Police | Ford | GL-HW34-44940-D | https://modelmatic.uk/products/robocop-1986-ford-taurus-lx-detroit-metro-west-police |
| 44940-C | MacGyver, 1986 Jeep Cherokee Wagoneer | Jeep | GL-HW34-44940-C | https://modelmatic.uk/products/macgyver-1986-jeep-cherokee-wagoneer |
| 44940-B | Riptide, 1960 Chevrolet Corvette C1 | Chevrolet | GL-HW34-44940-B | https://modelmatic.uk/products/riptide-1960-chevrolet-corvette-c1 |
| 44940-A | The Mod Squad, 1971 Dodge Challenger 340 Convertible (Gold) | Dodge | GL-HW34-44940-A | https://modelmatic.uk/products/the-mod-squad-1971-dodge-challenger-340-convertible-gold |
| 30316 | 1977 Plymouth Fury, Riverton Sheriff #34 | Plymouth | GL-HB-30316 | https://modelmatic.uk/products/1977-plymouth-fury-riverton-sheriff-34 |
| 30282 | 2013 Chevrolet Cruze, Santiago, Chile Taxi | Chevrolet | GL-HB-30282 | https://modelmatic.uk/products/2013-chevrolet-cruze-santiago-chile-taxi |
| 30241 | 1986 Chevrolet M1008, Philadelphia, Pennsylvania Police | Chevrolet | GL-HB-30241 | https://modelmatic.uk/products/1986-chevrolet-m1008-philadelphia-pennsylvania-police |
| 30240 | 1986 Chevrolet M1008 4x4, FDNY (The Official Fire Department City of New York) with Fire Equipment, Hose and Tank | Chevrolet | GL-HB-30240 | https://modelmatic.uk/products/1986-chevrolet-m1008-4x4-fdny-the-official-fire-department-city-of-new-york-with-fire-equipment-hose-and-tank |
| 30219 | 1972 AMC Matador, Colonial City Police | AMC | GL-HB-30219 | https://modelmatic.uk/products/1972-amc-matador-colonial-city-police |
| 30218 | 1972 AMC Matador, United States Marshall | AMC | GL-HB-30218 | https://modelmatic.uk/products/1972-amc-matador-united-states-marshall |
| 30248 | 1969 Chevrolet Corvette, Wide Boots “Wide Boots GT” Goodyear Vintage Ad Cars | Chevrolet | GL-HB-30248 | https://modelmatic.uk/products/1969-chevrolet-corvette-wide-boots-wide-boots-gt-goodyear-vintage-ad-cars |
| 11522 | 2021 Indianapolis 500 Champion, #06 Helio Castroneves, Meyer Shank Racing, AutoNation, SiriusXM | Other | GL-INDY-11522 | https://modelmatic.uk/products/2021-indianapolis-500-champion-06-helio-castroneves-meyer-shank-racing-autonation-siriusxm |
| 38010-F | 2021 Ford Bronco Sport with Modern Rooftop Tent | Ford | GL-GO01-38010-F | https://modelmatic.uk/products/2021-ford-bronco-sport-with-modern-rooftop-tent |
| 38010-E | 2021 Chevrolet Tahoe Z71 with Modern Rooftop Tent | Chevrolet | GL-GO01-38010-E | https://modelmatic.uk/products/2021-chevrolet-tahoe-z71-with-modern-rooftop-tent |
| 38010-D | 2020 Jeep Gladiator with Modern Truck Bed Tent | Jeep | GL-GO01-38010-D | https://modelmatic.uk/products/2020-jeep-gladiator-with-modern-truck-bed-tent |
| 38010-C | 1984 GMC Sierra Classic with Modern Truck Bed Tent | GMC | GL-GO01-38010-C | https://modelmatic.uk/products/1984-gmc-sierra-classic-with-modern-truck-bed-tent |
| 38010-B | 1969 Plymouth Satellite Station Wagon with Camp'otel Cartop Sleeper Tent | Plymouth | GL-GO01-38010-B | https://modelmatic.uk/products/1969-plymouth-satellite-station-wagon-with-campotel-cartop-sleeper-tent |
| 38010-A | 1964 Volkswagen Samba Bus with Camp'otel Cartop Sleeper Tent | Volkswagen | GL-GO01-38010-A | https://modelmatic.uk/products/1964-volkswagen-samba-bus-with-campotel-cartop-sleeper-tent |
| 97120-F | 2020 Jeep Gladiator Rubicon with 2020 Indian Scout | Jeep | GL-HS12-97120-F | https://modelmatic.uk/products/2020-jeep-gladiator-rubicon-with-2020-indian-scout |
| 97120-E | 2001 Jeep Cherokee Sport MOPAR Off-Road with Race Car Driver | Jeep | GL-HS12-97120-E | https://modelmatic.uk/products/2001-jeep-cherokee-sport-mopar-off-road-with-race-car-driver |
| 97120-D | 1991 GMC Sonoma ST with Vintage Pennzoil Gas Pump | GMC | GL-HS12-97120-D | https://modelmatic.uk/products/1991-gmc-sonoma-st-with-vintage-pennzoil-gas-pump |
| 97120-A | 1975 Nissan Patrol with Backpacker | Nissan | GL-HS12-97120-A | https://modelmatic.uk/products/1975-nissan-patrol-with-backpacker |
| 45140-C | 2020 Mack LR Rear Loader Refuse Truck, Waste Management | Mack | GL-SD14-45140-C | https://modelmatic.uk/products/2020-mack-lr-rear-loader-refuse-truck-waste-management |
| 33220-C | 2019 Step Van, New York City Police Dept (NYPD) Auxiliary Patrol Suppor | Other | GL-HD22-33220-C | https://modelmatic.uk/products/2019-step-van-new-york-city-police-dept-nypd-auxiliary-patrol-suppor |
| 33220-B | 2013 International Durastar Flatbed, Waste Management with Commercial Dumpsters | International | GL-HD22-33220-B | https://modelmatic.uk/products/2013-international-durastar-flatbed-waste-management-with-commercial-dumpsters |
| 33220-A | 1973 Winnebago Chieftain, Joliet, Illinois Fire Department Command Unit | Other | GL-HD22-33220-A | https://modelmatic.uk/products/1973-winnebago-chieftain-joliet-illinois-fire-department-command-unit |
| 39080-F | 1984 Jeep Cherokee Chief “Only In A Jeep Cherokee” | Jeep | GL-VA05-39080-F | https://modelmatic.uk/products/1984-jeep-cherokee-chief-only-in-a-jeep-cherokee |
| 39080-E | 1983 Chevrolet S-10 Maxi-Cab “More Than Twice The Towing Power Of Any Import Pickup” | Chevrolet | GL-VA05-39080-E | https://modelmatic.uk/products/1983-chevrolet-s-10-maxi-cab-more-than-twice-the-towing-power-of-any-import-pickup |
| 39080-D | 1980 Chevrolet El Camino Royal Knight “No Six-Cylinder Truck With Standard Transmission Gets Better Mileage” | Chevrolet | GL-VA05-39080-D | https://modelmatic.uk/products/1980-chevrolet-el-camino-royal-knight-no-six-cylinder-truck-with-standard-transmission-gets-better-mileage |
| 39080-C | 1972 Datsun 510 “Under Our Sedan Body Lurks A Secret Sports Car” | Datsun | GL-VA05-39080-C | https://modelmatic.uk/products/1972-datsun-510-under-our-sedan-body-lurks-a-secret-sports-car |
| 39080-B | 1967 Morris Mini Cooper S #53 “There Goes Mrs. Armstrong To Deliver A Baby” | MINI | GL-VA05-39080-B | https://modelmatic.uk/products/1967-morris-mini-cooper-s-53-there-goes-mrs-armstrong-to-deliver-a-baby |
| 39080-A | 1945 Willys MB Jeep “The Universal Jeep” | Jeep | GL-VA05-39080-A | https://modelmatic.uk/products/1945-willys-mb-jeep-the-universal-jeep |
| 37240-F | 2021 Ford Mustang Mach 1 VIN #001, Lot #3 | Ford | GL-BJ08-37240-F | https://modelmatic.uk/products/2021-ford-mustang-mach-1-vin-001-lot-3 |
| 37240-E | 2021 Ford Bronco 2-Door VIN #001, Lot #3008, (Lightning Blue with Navy Pier Interior) | Ford | GL-BJ08-37240-E | https://modelmatic.uk/products/2021-ford-bronco-2-door-vin-001-lot-3008-lightning-blue-with-navy-pier-interior |
| 37240-C | 1970 Plymouth Road Runner, Lot #970.1 (Gloss Black with Matte Black Stripes) | Plymouth | GL-BJ08-37240-C | https://modelmatic.uk/products/1970-plymouth-road-runner-lot-970-1-gloss-black-with-matte-black-stripes |
| 37240-B | 1969 Dodge Charger Daytona, Lot #1399 (Spring Green) | Dodge | GL-BJ08-37240-B | https://modelmatic.uk/products/1969-dodge-charger-daytona-lot-1399-spring-green |
| 37240-A | 1967 Chevrolet Corvette Convertible, Lot #1367 (Black with Red Interior) | Chevrolet | GL-BJ08-37240-A | https://modelmatic.uk/products/1967-chevrolet-corvette-convertible-lot-1367-black-with-red-interior |
| 36040-F | 1984 Ford LTD Crown Victoria Wagon, Indianapolis Metropolitan Police Department | Ford | GL-EW07-36040-F | https://modelmatic.uk/products/1984-ford-ltd-crown-victoria-wagon-indianapolis-metropolitan-police-department |
| 36040-E | 1976 Pontiac Grand LeMans Safari (Sandstone and Woodgrain) | Pontiac | GL-EW07-36040-E | https://modelmatic.uk/products/1976-pontiac-grand-lemans-safari-sandstone-and-woodgrain |
| 36040-D | 1972 Oldsmobile Vista Cruiser, 442 Tribute | Oldsmobile | GL-EW07-36040-D | https://modelmatic.uk/products/1972-oldsmobile-vista-cruiser-442-tribute |
| 36040-C | 1970 Plymouth Satellite (Custom Lime Green) | Plymouth | GL-EW07-36040-C | https://modelmatic.uk/products/1970-plymouth-satellite-custom-lime-green |
| 36040-B | 1968 Plymouth Satellite, GTX Tribute | Plymouth | GL-EW07-36040-B | https://modelmatic.uk/products/1968-plymouth-satellite-gtx-tribute |
| 36040-A | 1955 Chevrolet Nomad, Holley Speed Shop | Chevrolet | GL-EW07-36040-A | https://modelmatic.uk/products/1955-chevrolet-nomad-holley-speed-shop |
| 67020-F | 2020 Chevrolet Silverado Z71 with Battalion Truck Cap, Philadelphia Fire Department Battalion Chief | Chevrolet | GL-FR02-67020-F | https://modelmatic.uk/products/2020-chevrolet-silverado-z71-with-battalion-truck-cap-philadelphia-fire-department-battalion-chief |
| 67020-E | 2001 Ford Crown Victoria Interceptor, Baltimore City, Maryland Fire Department | Ford | GL-FR02-67020-E | https://modelmatic.uk/products/2001-ford-crown-victoria-interceptor-baltimore-city-maryland-fire-department |
| 67020-C | 1982 Plymouth Gran Fury, Detroit, Michigan Fire Department Battalion Chief #1 | Plymouth | GL-FR02-67020-C | https://modelmatic.uk/products/1982-plymouth-gran-fury-detroit-michigan-fire-department-battalion-chief-1 |
| 67020-B | 1981 Chevrolet K20 Scottsdale, Lisbon Volunteer Fire Department, 4th District Howard County, Maryland with Fire Equipment, Hose and Tank | Chevrolet | GL-FR02-67020-B | https://modelmatic.uk/products/1981-chevrolet-k20-scottsdale-lisbon-volunteer-fire-department-4th-district-howard-county-maryland-with-fire-equipment-hose-and-tank |
| 67020-A | 1970 Ford Econoline, Paterson Fire Dept., Paterson, New Jersey | Ford | GL-FR02-67020-A | https://modelmatic.uk/products/1970-ford-econoline-paterson-fire-dept-paterson-new-jersey |
| 44930-F | John Wick: Chapter 3, Parabellum, 1974 Checker Motors Marathon A11 N.Y.C. Taxi #5L89 | Other | GL-HW33-44930-F | https://modelmatic.uk/products/john-wick-chapter-3-parabellum-1974-checker-motors-marathon-a11-n-y-c-taxi-5l89 |
| 44930-E | John Wick, 1968 Dodge Charger R/T | Dodge | GL-HW33-44930-E | https://modelmatic.uk/products/john-wick-1968-dodge-charger-r-t |
| 44930-D | Drive, 1992 Ford Crown Victoria Police Interceptor, Los Angeles Police Department (LAPD) | Ford | GL-HW33-44930-D | https://modelmatic.uk/products/drive-1992-ford-crown-victoria-police-interceptor-los-angeles-police-department-lapd |
| 44930-C | Drive, 1973 Chevrolet Chevelle Malibu | Chevrolet | GL-HW33-44930-C | https://modelmatic.uk/products/drive-1973-chevrolet-chevelle-malibu |
| 44930-B | Ace Ventura: Pet Detective, 1983 Ford LTD Crown Victoria Miami Police Department | Ford | GL-HW33-44930-B | https://modelmatic.uk/products/ace-ventura-pet-detective-1983-ford-ltd-crown-victoria-miami-police-department |
| 44930-A | Beverly Hills, 90210, 1988 Jeep Cherokee Limited | Jeep | GL-HW33-44930-A | https://modelmatic.uk/products/beverly-hills-90210-1988-jeep-cherokee-limited |
| 42980-F | 2019 Dodge Durango, New York City Police Dept (NYPD) | Dodge | GL-HP40-42980-F | https://modelmatic.uk/products/2019-dodge-durango-new-york-city-police-dept-nypd |
| 42980-E | 2017 Ram 1500 SSV, Milford, Michigan Police 'Serving Since 1943' | Dodge | GL-HP40-42980-E | https://modelmatic.uk/products/2017-ram-1500-ssv-milford-michigan-police-serving-since-1943 |
| 42980-C | 1995 Ford F-250, Boston Police Department, Boston, Massachusetts | Ford | GL-HP40-42980-C | https://modelmatic.uk/products/1995-ford-f-250-boston-police-department-boston-massachusetts |
| 42980-B | 1989 Chevrolet Caprice, San Diego County Volunteer Sheriff, San Diego, California | Chevrolet | GL-HP40-42980-B | https://modelmatic.uk/products/1989-chevrolet-caprice-san-diego-county-volunteer-sheriff-san-diego-california |
| 42980-A | 1974 Jeep DJ-5, Indianapolis Metropolitan Police Department | Jeep | GL-HP40-42980-A | https://modelmatic.uk/products/1974-jeep-dj-5-indianapolis-metropolitan-police-department |
| 42970-E | 2018 Nissan Titan XD Pro-4X, City of Oceanside, California Police | Nissan | GL-HP39-42970-E | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-city-of-oceanside-california-police |
| 42970-D | 2001 Ford Crown Victoria Police Interceptor Police Prep Package, Test & Evaluation Vehicle | Ford | GL-HP39-42970-D | https://modelmatic.uk/products/2001-ford-crown-victoria-police-interceptor-police-prep-package-test-evaluation-vehicle |
| 42970-C | 1988 Dodge Diplomat, California Highway Patrol, Vehicle Pollution Enforcement Program | Dodge | GL-HP39-42970-C | https://modelmatic.uk/products/1988-dodge-diplomat-california-highway-patrol-vehicle-pollution-enforcement-program |
| 42970-B | 1987 Chevrolet Caprice, Ontario Police College, Ontario, Canada, Skid Training Car | Chevrolet | GL-HP39-42970-B | https://modelmatic.uk/products/1987-chevrolet-caprice-ontario-police-college-ontario-canada-skid-training-car |
| 51410 | 1985 GMC C1500 Sierra Classic (Squarebody USA Exclusive) | GMC | GL-HB-51410 | https://modelmatic.uk/products/1985-gmc-c1500-sierra-classic-squarebody-usa-exclusive |
| 30280 | 2019 Mack Anthem 18 Wheeler Tractor-Trailer, BFGoodrich Tires | Mack | GL-HB-30280 | https://modelmatic.uk/products/2019-mack-anthem-18-wheeler-tractor-trailer-bfgoodrich-tires |
| 30244 | 2021 Ford GT #98, Ford GT Heritage Edition, Ken Miles and Lloyd Ruby 1966 24 Hours of Daytona MKII Tribute | Ford | GL-HB-30244 | https://modelmatic.uk/products/2021-ford-gt-98-ford-gt-heritage-edition-ken-miles-and-lloyd-ruby-1966-24-hours-of-daytona-mkii-tribute |
| 11520 | 2021 NTT IndyCar Series, #48 Tony Kanaan, Chip Ganassi Racing, American Legion | Other | GL-INDY-11520 | https://modelmatic.uk/products/2021-ntt-indycar-series-48-tony-kanaan-chip-ganassi-racing-american-legion |
| 30314 | 2021 Dodge Charger, Colorado Springs, Colorado Police Department | Dodge | GL-HB-30314 | https://modelmatic.uk/products/2021-dodge-charger-colorado-springs-colorado-police-department |
| 30307 | 1967 Chevrolet C-10 Short Bed, Holley Speed Shop | Chevrolet | GL-HB-30307 | https://modelmatic.uk/products/1967-chevrolet-c-10-short-bed-holley-speed-shop |
| 30303 | 1981 Dodge Diplomat, Texas Department of Public Safety | Dodge | GL-HB-30303 | https://modelmatic.uk/products/1981-dodge-diplomat-texas-department-of-public-safety |
| 30299 | 2018 Dodge Durango Police, Carabineros de Chile, Public Order Control | Dodge | GL-HB-30299 | https://modelmatic.uk/products/2018-dodge-durango-police-carabineros-de-chile-public-order-control |
| 30298 | 2021 Jeep Gladiator with Off-Road Parts, Falken Tires | Jeep | GL-HB-30298 | https://modelmatic.uk/products/2021-jeep-gladiator-with-off-road-parts-falken-tires |
| 30296 | 2020 Ford Police Interceptor Utility, Tennessee State Trooper | Ford | GL-HB-30296 | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-tennessee-state-trooper |
| 30295 | 2020 Ford Police Interceptor Utility, Rhode Island State Police | Ford | GL-HB-30295 | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-rhode-island-state-police |
| 30293 | 2021 Chevrolet Tahoe Police Pursuit Vehicle (PPV), General Motors Fleet (Black) | Chevrolet | GL-HB-30293 | https://modelmatic.uk/products/2021-chevrolet-tahoe-police-pursuit-vehicle-ppv-general-motors-fleet-black |
| 30292 | 1978 Dodge Monaco, New York City Police Dept (NYPD) | Dodge | GL-HB-30292 | https://modelmatic.uk/products/1978-dodge-monaco-new-york-city-police-dept-nypd |
| 30290 | 1991 Ford LTD Crown Victoria, NYC Taxi | Ford | GL-HB-30290 | https://modelmatic.uk/products/1991-ford-ltd-crown-victoria-nyc-taxi |
| 30267 | 2018 Dodge Durango, New Jersey State Forest Fire Service | Dodge | GL-HB-30267 | https://modelmatic.uk/products/2018-dodge-durango-new-jersey-state-forest-fire-service |
| 30256 | 2020 Ford Police Interceptor Utility, Las Vegas Metropolitan Police | Ford | GL-HB-30256 | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-las-vegas-metropolitan-police |
| 30243 | 1990 Chevrolet Caprice, Chicago Fire Department | Chevrolet | GL-HB-30243 | https://modelmatic.uk/products/1990-chevrolet-caprice-chicago-fire-department |
| 46080-F | 2018 Ram 3500 Dually Wrecker, Los Angeles County Metro Freeway Service Patrol | Dodge | GL-DD08-46080-F | https://modelmatic.uk/products/2018-ram-3500-dually-wrecker-los-angeles-county-metro-freeway-service-patrol |
| 46080-E | 2018 Ram 3500 Dually Landscaper Dump Truck (Bright Silver Metallic) | Dodge | GL-DD08-46080-E | https://modelmatic.uk/products/2018-ram-3500-dually-landscaper-dump-truck-bright-silver-metallic |
| 46080-D | 2017 Ford F-350 Dually, Detroit, Michigan Mounted Police | Ford | GL-DD08-46080-D | https://modelmatic.uk/products/2017-ford-f-350-dually-detroit-michigan-mounted-police |
| 46080-C | 2016 Chevrolet Silverado 3500HD Dually (Red with Black Flatbed) | Chevrolet | GL-DD08-46080-C | https://modelmatic.uk/products/2016-chevrolet-silverado-3500hd-dually-red-with-black-flatbed |
| 46080-B | 1972 Chevrolet C-30 Dually Wrecker, Downtown Shell Service “Service is Our Business” | Chevrolet | GL-DD08-46080-B | https://modelmatic.uk/products/1972-chevrolet-c-30-dually-wrecker-downtown-shell-service-service-is-our-business |
| 46080-A | 1969 Chevrolet C-30 Dually Wrecker (Blue and Black with Flames) | Chevrolet | GL-DD08-46080-A | https://modelmatic.uk/products/1969-chevrolet-c-30-dually-wrecker-blue-and-black-with-flames |
| 45130-C | 2019 Mack Granite Dump Truck with Snow Plow and Salt Spreader, Indianapolis Department of Public Works | Mack | GL-SD13-45130-C | https://modelmatic.uk/products/2019-mack-granite-dump-truck-with-snow-plow-and-salt-spreader-indianapolis-department-of-public-works |
| 45130-B | 2020 Mack LR Rear Loader Refuse Truck (White) | Mack | GL-SD13-45130-B | https://modelmatic.uk/products/2020-mack-lr-rear-loader-refuse-truck-white |
| 45130-A | 1980 Chevrolet C-70 Grain Truck (Blue Poly Cab with White Bed) | Chevrolet | GL-SD13-45130-A | https://modelmatic.uk/products/1980-chevrolet-c-70-grain-truck-blue-poly-cab-with-white-bed |
| 35210-F | 2021 Ford Bronco 4-Door Badlands | Ford | GL-AT12-35210-F | https://modelmatic.uk/products/2021-ford-bronco-4-door-badlands |
| 35210-E | 2021 Chevrolet Tahoe Z71 | Chevrolet | GL-AT12-35210-E | https://modelmatic.uk/products/2021-chevrolet-tahoe-z71 |
| 35210-D | 2020 Jeep Gladiator with Off-Road Parts | Jeep | GL-AT12-35210-D | https://modelmatic.uk/products/2020-jeep-gladiator-with-off-road-parts |
| 35210-C | 2018 Nissan Titan XD Pro-4X | Nissan | GL-AT12-35210-C | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-2 |
| 35210-B | 1991 Chevrolet S-10 Baja Extended Cab | Chevrolet | GL-AT12-35210-B | https://modelmatic.uk/products/1991-chevrolet-s-10-baja-extended-cab |
| 35200-D | 1983 Chevrolet C20 Scottsdale with Drop-In Tow Hook, Chevron | Chevrolet | GL-BC09-35200-D | https://modelmatic.uk/products/1983-chevrolet-c20-scottsdale-with-drop-in-tow-hook-chevron |
| 35200-C | 1976 Dodge B-100, MOPAR | Dodge | GL-BC09-35200-C | https://modelmatic.uk/products/1976-dodge-b-100-mopar |
| 35200-A | 1968 Ford F-250 with Snow Plow, Texaco Service | Ford | GL-BC09-35200-A | https://modelmatic.uk/products/1968-ford-f-250-with-snow-plow-texaco-service |
| 28080-F | 2021 Jeep Gladiator, Jeep 80th Anniversary Edition | Jeep | GL-AC13-28080-F | https://modelmatic.uk/products/2021-jeep-gladiator-jeep-80th-anniversary-edition |
| 28080-D | 2016 Nissan GT-R (R35), GT-R 50th Anniversary (Pearl White with Red Stripe) | Nissan | GL-AC13-28080-D | https://modelmatic.uk/products/2016-nissan-gt-r-r35-gt-r-50th-anniversary-pearl-white-with-red-stripe |
| 28080-C | 1991 GMC Sonoma Extended Cab with 1920 Indian Scout on Hitch Carrier, Indian Motorcycle 100 Years of Indian Scouts | GMC | GL-AC13-28080-C | https://modelmatic.uk/products/1991-gmc-sonoma-extended-cab-with-1920-indian-scout-on-hitch-carrier-indian-motorcycle-100-years-of-indian-scouts |
| 28080-B | 1988 Chevrolet S-10 Extended Cab, 100th Anniversary of Chevy Trucks | Chevrolet | GL-AC13-28080-B | https://modelmatic.uk/products/1988-chevrolet-s-10-extended-cab-100th-anniversary-of-chevy-trucks |
| 28080-A | 1967 Ford Custom, Maryland State Police, Maryland State Police 100th Anniversary | Ford | GL-AC13-28080-A | https://modelmatic.uk/products/1967-ford-custom-maryland-state-police-maryland-state-police-100th-anniversary |
| 13300-C | 1981 Ford Mustang Cobra (Bright Red) | Ford | GL-MU25-13300-C | https://modelmatic.uk/products/1981-ford-mustang-cobra-bright-red |
| 32230-D | Greenlight Hitch & Tow, 2021 Ford Bronco Wildtrak in Rapid Red Metallic with Boat Trailer | Ford | GL-HT23-32230-D | https://modelmatic.uk/products/2021-ford-bronco-wildtrak-in-rapid-red-metallic-with-boat-trailer |
| 32230-C | Greenlight Hitch & Tow, 2021 Chevrolet Tahoe in Cherry Red Tintcoat with Horse Trailer | Chevrolet | GL-HT23-32230-C | https://modelmatic.uk/products/2021-chevrolet-tahoe-in-cherry-red-tintcoat-with-horse-trailer |
| 32230-B | Greenlight Hitch & Tow, 2020 Jeep Gladiator in Granite Crystal Metallic with Airstream Double-Axle Land Yacht Safari | Jeep | GL-HT23-32230-B | https://modelmatic.uk/products/2020-jeep-gladiator-in-granite-crystal-metallic-with-airstream-double-axle-land-yacht-safari |
| 32230-A | Greenlight Hitch & Tow, 2019 Nissan Titan XD Pro-4X “Whitewater Canoe Rental” with Canoe Trailer with Canoe Rack, Canoe and Kayak | Nissan | GL-HT23-32230-A | https://modelmatic.uk/products/2019-nissan-titan-xd-pro-4x-whitewater-canoe-rental-with-canoe-trailer-with-canoe-rack-canoe-and-kayak |
| 31120-A | Rocky II, 1981 Chevrolet C-10 Custom Deluxe with Rocky's 1979 Pontiac Firebird Trans Am in Enclosed Car Hauler | Chevrolet | GL-HWHT09-31120-A | https://modelmatic.uk/products/rocky-ii-1981-chevrolet-c-10-custom-deluxe-with-rockys-1979-pontiac-firebird-trans-am-in-enclosed-car-hauler |
| 31120-B | Christine, 2018 Ram 2500 with Scorched 1958 Plymouth Fury on Flatbed Trailer | Dodge | GL-HWHT09-31120-B | https://modelmatic.uk/products/christine-2018-ram-2500-with-scorched-1958-plymouth-fury-on-flatbed-trailer |
| 31120-C | The Cars That Made America, 1967 Ford F-100 with 1965 Ford Mustang Fastback in Enclosed Car Hauler | Ford | GL-HWHT09-31120-C | https://modelmatic.uk/products/the-cars-that-made-america-1967-ford-f-100-with-1965-ford-mustang-fastback-in-enclosed-car-hauler |
| 41130-E | 2021 Chevrolet Corvette C8 Stingray Coupe, Shell Oil | Chevrolet | GL-RE13-41130-E | https://modelmatic.uk/products/2021-chevrolet-corvette-c8-stingray-coupe-shell-oil |
| 41130-C | 1987 Chevrolet Silverado with Blown Engine, STP | Chevrolet | GL-RE13-41130-C | https://modelmatic.uk/products/1987-chevrolet-silverado-with-blown-engine-stp |
| 41130-B | 1967 Mercury Cougar XR7 Trans Am Racer, Gulf Racing | Mercury | GL-RE13-41130-B | https://modelmatic.uk/products/1967-mercury-cougar-xr7-trans-am-racer-gulf-racing |
| 41130-A | 1954 Ford F-100 with Drop-in Tow Hook, Standard Oil Company Roadside Service 24 Hour | Ford | GL-RE13-41130-A | https://modelmatic.uk/products/1954-ford-f-100-with-drop-in-tow-hook-standard-oil-company-roadside-service-24-hour |
| 67010-F | 2020 Ford Police Interceptor Utility, Chicago, Illinois Fire Department Battalion Chief | Ford | GL-FR01-67010-F | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-chicago-illinois-fire-department-battalion-chief |
| 67010-E | 2017 Ram 3500 Dually, Los Angeles County Fire Department | Dodge | GL-FR01-67010-E | https://modelmatic.uk/products/2017-ram-3500-dually-los-angeles-county-fire-department |
| 67010-C | 1987 Chevrolet M1008 4x4, Sturgeon Lake, Minnesota Fire Department | Chevrolet | GL-FR01-67010-C | https://modelmatic.uk/products/1987-chevrolet-m1008-4x4-sturgeon-lake-minnesota-fire-department |
| 67010-A | 1986 Chevrolet C20 Custom Deluxe, Lawrenceburg, Indiana Fire Department First Attack Unit with Fire Equipment, Hose and Tank | Chevrolet | GL-FR01-67010-A | https://modelmatic.uk/products/1986-chevrolet-c20-custom-deluxe-lawrenceburg-indiana-fire-department-first-attack-unit-with-fire-equipment-hose-and-tank |
| 30159 | 1990 Chevrolet Caprice, New York City Housing Authority Police Department Supervisor | Chevrolet | GL-HB-30159 | https://modelmatic.uk/products/1990-chevrolet-caprice-new-york-city-housing-authority-police-department-supervisor |
| 30139 | 2009 Ford Mustang GT, BFGoodrich Vintage Ad Cars "0-178 MPH In 7.9 Seconds. On Street Tires" | Ford | GL-HB-30139 | https://modelmatic.uk/products/2009-ford-mustang-gt-bfgoodrich-vintage-ad-cars-0-178-mph-in-7-9-seconds-on-street-tires |
| 49095-E | AM/PM Boss, 1972 Chevrolet K-10 | Chevrolet | GL-KCGH-49095-E | https://modelmatic.uk/products/am-pm-boss-1972-chevrolet-k-10 |
| 49095-B | USA-1 (Legacy), 1970 Chevrolet K-10 | Chevrolet | GL-KCGH-49095-B | https://modelmatic.uk/products/usa-1-legacy-1970-chevrolet-k-10 |
| 49095-F | Bigfoot #5, 1996 Ford F-250 | Ford | GL-KCGH-49095-F | https://modelmatic.uk/products/bigfoot-5-1996-ford-f-250 |
| 49095-D | Krimson Krusher, 1973 Ford F-250 | Ford | GL-KCGH-49095-D | https://modelmatic.uk/products/krimson-krusher-1973-ford-f-250 |
| 49095-C | Jeff Dane's King Kong, 1975 Ford F-250 | Ford | GL-KCGH-49095-C | https://modelmatic.uk/products/jeff-danes-king-kong-1975-ford-f-250 |
| 49095-A | Bigfoot #1, 1974 Ford F-250 | Ford | GL-KCGH-49095-A | https://modelmatic.uk/products/bigfoot-1-1974-ford-f-250 |
| 48050-F | 1992 Ford 5610 with Enclosed Cab, Green and Gray | Ford | GL-DF05-48050-F | https://modelmatic.uk/products/1992-ford-5610-with-enclosed-cab-green-and-gray |
| 48050-D | 1987 Ford 5610 4-Wheel Drive, Weathered | Ford | GL-DF05-48050-D | https://modelmatic.uk/products/1987-ford-5610-4-wheel-drive-weathered |
| 48050-C | 1984 Tractor with ROPS and Front Loader | Other | GL-DF05-48050-C | https://modelmatic.uk/products/1984-tractor-with-rops-and-front-loader |
| 48050-B | 1974 Tractor Open Cab, Green | Other | GL-DF05-48050-B | https://modelmatic.uk/products/1974-tractor-open-cab-green |
| 48050-A | 1952 Ford 8N with Front Loader, Blue and Gray | Ford | GL-DF05-48050-A | https://modelmatic.uk/products/1952-ford-8n-with-front-loader-blue-and-gray |
| 30271 | 2018 Ram 3500 Dually Flatbed, Carabineros de Chile | Dodge | GL-HB-30271 | https://modelmatic.uk/products/2018-ram-3500-dually-flatbed-carabineros-de-chile |
| 11516 | 2021 NTT IndyCar Series, #30 Takuma Sato, Rahal Letterman Lanigan Racing, Shield Cleansers | Other | GL-INDY-11516 | https://modelmatic.uk/products/2021-ntt-indycar-series-30-takuma-sato-rahal-letterman-lanigan-racing-shield-cleansers |
| 53030-A | 2015 Ford Transit LWB High Roof, New York City Police Department (NYPD) | Ford | GL-RR03-53030-A | https://modelmatic.uk/products/2015-ford-transit-lwb-high-roof-new-york-city-police-department-nypd |
| 53030-C | 2019 Ford Transit LWB High Roof, Shadow Black | Ford | GL-RR03-53030-C | https://modelmatic.uk/products/2019-ford-transit-lwb-high-roof-shadow-black |
| 53030-D | 2018 Ram ProMaster 2500 Cargo High Roof, Anaheim, California Fire & Rescue Services Division | Dodge | GL-RR03-53030-D | https://modelmatic.uk/products/2018-ram-promaster-2500-cargo-high-roof-anaheim-california-fire-rescue-services-division |
| 53030-E | 2019 Ram ProMaster 2500 Cargo High Roof, Goodyear 'Tire Installation That Comes To You' | Dodge | GL-RR03-53030-E | https://modelmatic.uk/products/2019-ram-promaster-2500-cargo-high-roof-goodyear-tire-installation-that-comes-to-you |
| 53030-F | 2019 Ford Transit LWB High Roof, American Medical Response (AMR) Ambulance | Ford | GL-RR03-53030-F | https://modelmatic.uk/products/2019-ford-transit-lwb-high-roof-american-medical-response-amr-ambulance |
| 46070-F | 2019 Ford F-350 Dually, Ruby Red and Stone Gray | Ford | GL-DD07-46070-F | https://modelmatic.uk/products/2019-ford-f-350-dually-ruby-red-and-stone-gray |
| 46070-E | 2018 Ram 3500 Dually Stake Truck, Waste Management | Dodge | GL-DD07-46070-E | https://modelmatic.uk/products/2018-ram-3500-dually-stake-truck-waste-management |
| 46070-D | 2018 Chevrolet Silverado 3500 Dually Service Bed, Illinois Tollway | Chevrolet | GL-DD07-46070-D | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-service-bed-illinois-tollway |
| 46070-C | 2015 Ram 3500 Crane Truck, Port of Miami Tunnel | Dodge | GL-DD07-46070-C | https://modelmatic.uk/products/2015-ram-3500-crane-truck-port-of-miami-tunnel |
| 46070-B | 1970 Chevrolet C-30 Dually Wrecker, Texaco 24 Hour Road Service | Chevrolet | GL-DD07-46070-B | https://modelmatic.uk/products/1970-chevrolet-c-30-dually-wrecker-texaco-24-hour-road-service |
| 46070-A | 1968 Chevrolet C-30 Dually Wrecker, White | Chevrolet | GL-DD07-46070-A | https://modelmatic.uk/products/1968-chevrolet-c-30-dually-wrecker-white |
| 39070-F | 2012 Chevrolet Camaro Test Car ‘White Monster’ | Chevrolet | GL-DM02-39070-F | https://modelmatic.uk/products/2012-chevrolet-camaro-test-car-white-monster |
| 39070-E | 1983 Chevrolet Silverado C-10 | Chevrolet | GL-DM02-39070-E | https://modelmatic.uk/products/1983-chevrolet-silverado-c-10 |
| 39070-D | Mo’s 1970 Chevrolet Chevelle | Chevrolet | GL-DM02-39070-D | https://modelmatic.uk/products/mo-s-1970-chevrolet-chevelle |
| 39070-C | Gary Mills’ 1970 Chevrolet Camaro | Chevrolet | GL-DM02-39070-C | https://modelmatic.uk/products/gary-mills-1970-chevrolet-camaro |
| 39070-B | Dave Tucker's 1969 Chevrolet Yenko Camaro | Chevrolet | GL-DM02-39070-B | https://modelmatic.uk/products/dave-tuckers-1969-chevrolet-yenko-camar |
| 39070-A | Angelo Vespi's 1969 Chevrolet Camaro | Chevrolet | GL-DM02-39070-A | https://modelmatic.uk/products/angelo-vespis-1969-chevrolet-camaro |
| 37230-E | 2017 Ford GT (Lot #1417), Verde Mantis | Ford | GL-BJ07-37230-E | https://modelmatic.uk/products/2017-ford-gt-lot-1417-verde-mantis |
| 37230-D | 1977 Ford Bronco Custom (Lot #847), Red and White | Ford | GL-BJ07-37230-D | https://modelmatic.uk/products/1977-ford-bronco-custom-lot-847-red-and-white |
| 37230-C | 1970 Plymouth Barracuda Custom Hardtop (Lot #720), Blue with Modern HEMI Lettering | Plymouth | GL-BJ07-37230-C | https://modelmatic.uk/products/1970-plymouth-barracuda-custom-hardtop-lot-720-blue-with-modern-hemi-lettering |
| 37230-B | 1964 Shelby Cobra #3 FIA Bondurant Tribute (Lot #1321.1), Viking Blue with Black Interior | Shelby | GL-BJ07-37230-B | https://modelmatic.uk/products/1964-shelby-cobra-3-fia-bondurant-tribute-lot-1321-1-viking-blue-with-black-interior |
| 37230-A | 1961 Chevrolet Corvette Convertible (Lot #681), Sateen Silver with Black Interior | Chevrolet | GL-BJ07-37230-A | https://modelmatic.uk/products/1961-chevrolet-corvette-convertible-lot-681-sateen-silver-with-black-interior |
| 36030-F | Volkswagen Type 2 Panel Van, Brumos Racing | Volkswagen | GL-VD13-36030-F | https://modelmatic.uk/products/volkswagen-type-2-panel-van-brumos-racing |
| 36030-E | Volkswagen Beetle, Veracruz, Mexico Police | Volkswagen | GL-VD13-36030-E | https://modelmatic.uk/products/volkswagen-beetle-veracruz-mexico-police |
| 36030-D | Volkswagen Beetle, Copenhagen, Denmark Airport Police | Volkswagen | GL-VD13-36030-D | https://modelmatic.uk/products/volkswagen-beetle-copenhagen-denmark-airport-police |
| 36030-C | 1979 Volkswagen Rabbit, Tarpon Blue | Volkswagen | GL-VD13-36030-C | https://modelmatic.uk/products/1979-volkswagen-rabbit-tarpon-blue |
| 36030-B | 1976 Volkswagen Type 2, Armor All | Volkswagen | GL-VD13-36030-B | https://modelmatic.uk/products/1976-volkswagen-type-2-armor-all |
| 36030-A | 1968 Volkswagen Type 2 Double Cab Pickup Indian Motorcycle Sales & Service with 1920 Indian Scout Motorcycle | Volkswagen | GL-VD13-36030-A | https://modelmatic.uk/products/1968-volkswagen-type-2-double-cab-pickup-indian-motorcycle-sales-service-with-1920-indian-scout-motorcycle |
| 28070-F | 2021 Ford Bronco Wildtrak | Ford | GL-BB25-28070-F | https://modelmatic.uk/products/2021-ford-bronco-wildtrak |
| 28070-E | 2021 Chevrolet Tahoe, Black Bandit Police | Chevrolet | GL-BB25-28070-E | https://modelmatic.uk/products/2021-chevrolet-tahoe-black-bandit-police |
| 28070-D | 1990 Jeep Cherokee | Jeep | GL-BB25-28070-D | https://modelmatic.uk/products/1990-jeep-cherokee |
| 28070-C | 1988 Chevrolet S-10 Extended Cab | Chevrolet | GL-BB25-28070-C | https://modelmatic.uk/products/1988-chevrolet-s-10-extended-cab |
| 28070-B | 1970 Nissan Patrol | Nissan | GL-BB25-28070-B | https://modelmatic.uk/products/1970-nissan-patrol |
| 28070-A | 1942 Willys MB Jeep | Jeep | GL-BB25-28070-A | https://modelmatic.uk/products/1942-willys-mb-jeep |
| 33210-B | 2019 Package Car, United Parcel Service (UPS) Worldwide Services with Flames | Other | GL-HD21-33210-B | https://modelmatic.uk/products/2019-package-car-united-parcel-service-ups-worldwide-services-with-flames |
| 33210-A | 2013 International Durastar Box Van, Waste Management | International | GL-HD21-33210-A | https://modelmatic.uk/products/2013-international-durastar-box-van-waste-management |
| 32220-D | Greenlight Hitch & Tow, 1990 Chevrolet K5 Blazer Utica, New York Police Department with Small Cargo Trailer | Chevrolet | GL-HT22-32220-D | https://modelmatic.uk/products/1990-chevrolet-k5-blazer-utica-new-york-police-department-with-small-cargo-trailer |
| 32220-C | Greenlight Hitch & Tow, 1987 Chevrolet M1008 New York State Emergency Management Office (SEMO) Communications with Communications Trailer | Chevrolet | GL-HT22-32220-C | https://modelmatic.uk/products/1987-chevrolet-m1008-new-york-state-emergency-management-office-semo-communications-with-communications-trailer |
| 32220-A | Greenlight Hitch & Tow, 1943 Willys MB Jeep with M5 Liquid Vesicant Detector Invasion Star and 1/4 Ton Cargo Trailer | Jeep | GL-HT22-32220-A | https://modelmatic.uk/products/1943-willys-mb-jeep-with-m5-liquid-vesicant-detector-invasion-star-and-1-4-ton-cargo-trailer |
| 44920-F | The Rookie, Officer John Nolan's 1971 Chevrolet Chevelle | Chevrolet | GL-HW32-44920-F | https://modelmatic.uk/products/the-rookie-officer-john-nolans-1971-chevrolet-chevelle |
| 44920-E | Ace Ventura: When Nature Calls, 1989 Chevrolet S-10 Extended Cab Monster Truck | Chevrolet | GL-HW32-44920-E | https://modelmatic.uk/products/ace-ventura-when-nature-calls-1989-chevrolet-s-10-extended-cab-monster-truck |
| 44920-D | Terminator 2: Judgment Day, 1983 Ford LTD Crown Victoria Police | Ford | GL-HW32-44920-D | https://modelmatic.uk/products/terminator-2-judgment-day-1983-ford-ltd-crown-victoria-police |
| 44920-C | Terminator 2: Judgment Day, 1979 Ford LTD Country Squire | Ford | GL-HW32-44920-C | https://modelmatic.uk/products/terminator-2-judgment-day-1979-ford-ltd-country-squire |
| 44920-B | Dexter, 2001 Ford Crown Victoria Police Interceptor, Miami Metro Police Department | Ford | GL-HW32-44920-B | https://modelmatic.uk/products/dexter-2001-ford-crown-victoria-police-interceptor-miami-metro-police-department |
| 44920-A | The Greatest American Hero, Bill Maxwell's 1981 Dodge Diplomat | Dodge | GL-HW32-44920-A | https://modelmatic.uk/products/the-greatest-american-hero-bill-maxwells-1981-dodge-diplomat |
| 42960-F | 2021 Chevrolet Tahoe Police Pursuit Vehicle (PPV), General Motors Fleet, Satin Steel Metallic | Chevrolet | GL-HP38-42960-F | https://modelmatic.uk/products/2021-chevrolet-tahoe-police-pursuit-vehicle-ppv-general-motors-fleet-satin-steel-metallic |
| 42960-E | 2020 Ford Police Interceptor Utility, Sterling Heights, Michigan | Ford | GL-HP38-42960-E | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-sterling-heights-michigan |
| 42960-B | 1993 Jeep Cherokee, California Highway Patrol | Jeep | GL-HP38-42960-B | https://modelmatic.uk/products/1993-jeep-cherokee-california-highway-patrol |
| 42960-A | 1974 Dodge Monaco, Las Vegas Metropolitan Police Department | Dodge | GL-HP38-42960-A | https://modelmatic.uk/products/1974-dodge-monaco-las-vegas-metropolitan-police-department |
| 97110-E | 2021 Chevrolet Tahoe with Spare Tires, Satin Steel Metallic | Chevrolet | GL-HS11-97110-E | https://modelmatic.uk/products/2021-chevrolet-tahoe-with-spare-tires-satin-steel-metallic |
| 97110-D | 1986 Plymouth Grand Fury Unmarked Police Car with Man in Suit, Navy Blue | Plymouth | GL-HS11-97110-D | https://modelmatic.uk/products/1986-plymouth-grand-fury-unmarked-police-car-with-man-in-suit-navy-blue |
| 97110-C | 1976 Volkswagen Golf MkI GTI with Race Car Driver, Silver | Volkswagen | GL-HS11-97110-C | https://modelmatic.uk/products/1976-volkswagen-golf-mki-gti-with-race-car-driver-silver |
| 97110-B | 1965 Lincoln Continental Convertible with Woman in a Dress, Spanish Moss | Lincoln | GL-HS11-97110-B | https://modelmatic.uk/products/1965-lincoln-continental-convertible-with-woman-in-a-dress-spanish-moss |
| 97110-A | 1942 Willys MB Jeep, United Nations with United Nations Security Officer | Jeep | GL-HS11-97110-A | https://modelmatic.uk/products/1942-willys-mb-jeep-united-nations-with-united-nations-security-officer |
| 30270 | 2006 Dodge Charger Police, Carabineros de Chile (White and Green) | Dodge | GL-HB-30270 | https://modelmatic.uk/products/2006-dodge-charger-police-carabineros-de-chile-white-and-green |
| 30262 | 2019 Mack Anthem 18 Wheeler Tractor-Trailer, Garbage Pail Kids Express Delivery | Mack | GL-HB-30262 | https://modelmatic.uk/products/2019-mack-anthem-18-wheeler-tractor-trailer-garbage-pail-kids-express-delivery |
| 30266 | 2018 Mack Anthem 18 Wheeler Tractor-Trailer, #4 The Mack Performance Tour 2018 | Mack | GL-HB-30266 | https://modelmatic.uk/products/2018-mack-anthem-18-wheeler-tractor-trailer-4-the-mack-performance-tour-2018 |
| 30236 | 1987 GMC Sierra K2500 with Drop in Tow Hook, New York City Police Dept (NYPD) | GMC | GL-HB-30236 | https://modelmatic.uk/products/1987-gmc-sierra-k2500-with-drop-in-tow-hook-new-york-city-police-dept-nypd |
| 30277 | 1989 GMC Vandura, FDNY (The Official Fire Department City of New York) Field Communications Unit | GMC | GL-HB-30277 | https://modelmatic.uk/products/1989-gmc-vandura-fdny-the-official-fire-department-city-of-new-york-field-communications-unit |
| 30257 | 2020 Ford Police Interceptor Utility, Detroit Fire Department | Ford | GL-HB-30257 | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-detroit-fire-department |
| 30245 | 1985 Chevrolet K-5 Blazer, New York City Police Dept (NYPD) | Chevrolet | GL-HB-30245 | https://modelmatic.uk/products/1985-chevrolet-k-5-blazer-new-york-city-police-dept-nypd |
| 30242 | 1969 Ford Club Wagon Ambulance, Chicago Fire Department | Ford | GL-HB-30242 | https://modelmatic.uk/products/1969-ford-club-wagon-ambulance-chicago-fire-department |
| 30231 | 1955 Chevrolet Bel Air, The 50 Millionth General Motors Car (Gold-Plated) | Chevrolet | GL-HB-30231 | https://modelmatic.uk/products/1955-chevrolet-bel-air-the-50-millionth-general-motors-car-gold-plated |
| 30225 | 1991 Ford LTD Crown Victoria Wagon, Rosarito, Baja California, Mexico Taxi (Teal with White Stripes) | Ford | GL-HB-30225 | https://modelmatic.uk/products/1991-ford-ltd-crown-victoria-wagon-rosarito-baja-california-mexico-taxi-teal-with-white-stripes |
| 11512 | 2021 NTT IndyCar Series, #12 Will Power, Team Penske, Verizon 5G | Other | GL-INDY-11512 | https://modelmatic.uk/products/2021-ntt-indycar-series-12-will-power-team-penske-verizon-5g |
| 11511 | 2021 NTT IndyCar Series, #15 Graham Rahal, Rahal Letterman Lanigan Racing, United Rentals | Other | GL-INDY-11511 | https://modelmatic.uk/products/2021-ntt-indycar-series-15-graham-rahal-rahal-letterman-lanigan-racing-united-rentals |
| 11505 | 2021 NTT IndyCar Series, #22 Simon Pagenaud, Team Penske, Menards | Other | GL-INDY-11505 | https://modelmatic.uk/products/2021-ntt-indycar-series-22-simon-pagenaud-team-penske-menards |
| 30253 | Volkswagen Type 2 Panel Van, Easter 2021 | Volkswagen | GL-HB-30253 | https://modelmatic.uk/products/volkswagen-type-2-panel-van-easter-2021 |
| 54050-F | 1962 Austin Mini Cooper MkI, Traffic Lady Katie | MINI | GL-GP03-54050-F | https://modelmatic.uk/products/1962-austin-mini-cooper-mki-traffic-lady-katie |
| 54050-E | 2015 Ram 1500 with Snow Plow and Salt Spreader, Ig Lou | Dodge | GL-GP03-54050-E | https://modelmatic.uk/products/2015-ram-1500-with-snow-plow-and-salt-spreader-ig-lou |
| 54050-D | 1966 Shelby GT350, Shattered Shelby | Shelby | GL-GP03-54050-D | https://modelmatic.uk/products/1966-shelby-gt350-shattered-shelby |
| 54050-C | 1965 Volkswagen Panel Van Ambulance, Mauled Paul | Volkswagen | GL-GP03-54050-C | https://modelmatic.uk/products/1965-volkswagen-panel-van-ambulance-mauled-paul |
| 54050-B | 1964 Volkswagen Samba Bus with Surfboards, Surf's Up Chuck | Volkswagen | GL-GP03-54050-B | https://modelmatic.uk/products/1964-volkswagen-samba-bus-with-surfboards-surfs-up-chuck |
| 54050-A | 1955 Chevrolet Nomad, Bruce Moose | Chevrolet | GL-GP03-54050-A | https://modelmatic.uk/products/1955-chevrolet-nomad-bruce-moose |
| 51378 | 1967 Austin Mini Cooper S 1275 MkI with Racing Driver (Gulf Oil) | MINI | GL-MJ-51378 | https://modelmatic.uk/products/1967-auston-mini-cooper-s-1275-mki-with-racing-driver-gulf-oil |
| 51377 | 2021 Ford Mustang Mach 1 with Racing Driver (Gulf Oil) | Ford | GL-MJ-51377 | https://modelmatic.uk/products/2021-ford-mustang-mach-1-with-racing-driver-gulf-oil |
| 30209 | 1969 Ford Club Wagon, City Police Emergency | Ford | GL-HB-30209 | https://modelmatic.uk/products/1969-ford-club-wagon-city-police-emergency |
| 47070-F | 2019 Nissan 370Z, Heritage Edition (Pearl White) | Nissan | GL-TT09-47070-F | https://modelmatic.uk/products/2019-nissan-370z-heritage-edition-pearl-white |
| 47070-E | 2019 Nissan Titan XD Pro-4X with Mud Spatter | Nissan | GL-TT09-47070-E | https://modelmatic.uk/products/2019-nissan-titan-xd-pro-4x-with-mud-spatter |
| 47070-D | 1973 Nissan Patrol 60, Tan with Green Roof | Nissan | GL-TT09-47070-D | https://modelmatic.uk/products/1973-nissan-patrol-60-tan-with-green-roof |
| 47070-C | 1971 Datsun 510, Custom Rich Blue with White Stripes | Datsun | GL-TT09-47070-C | https://modelmatic.uk/products/1971-datsun-510-custom-rich-blue-with-white-stripes |
| 47070-B | 1970 Datsun 510 4-Door Sedan, A&A Cab Co. (Green with Rust) | Datsun | GL-TT09-47070-B | https://modelmatic.uk/products/1970-datsun-510-4-door-sedan-a-a-cab-co-green-with-rust |
| 47070-A | 1972 Datsun 510, #510 Begley Motorsports Tire Rack Champ Car Endurance Series | Datsun | GL-TT09-47070-A | https://modelmatic.uk/products/1972-datsun-510-510-begley-motorsports-tire-rack-champ-car-endurance-series |
| 30183 | 1967 Mercury Cougar, Race Car #44 | Mercury | GL-HB-30183 | https://modelmatic.uk/products/1967-mercury-cougar-race-car-44 |
| 30237 | 2008 Dodge Charger Police, Carabineros de Chile | Dodge | GL-HB-30237 | https://modelmatic.uk/products/2008-dodge-charger-police-carabineros-de-chile |
| 45120-C | 2020 Mack LR Refuse Truck, Waste Management | Mack | GL-SD12-45120-C | https://modelmatic.uk/products/2020-mack-lr-refuse-truck-waste-management |
| 45120-B | 2020 Mack Granite Dump Truck, Waste Management | Mack | GL-SD12-45120-B | https://modelmatic.uk/products/2020-mack-granite-dump-truck-waste-management |
| 45120-A | 2018 International WorkStar Tanker Truck, Pennsylvania Department of Transportation (PennDOT) | International | GL-SD12-45120-A | https://modelmatic.uk/products/2018-international-workstar-tanker-truck-pennsylvania-department-of-transportation-penndot |
| 35190-F | 2020 Chevrolet Silverado RST with Off-Road Steps and Sport Bar (Satin Steel Metallic) | Chevrolet | GL-AT11-35190-F | https://modelmatic.uk/products/2020-chevrolet-silverado-rst-with-off-road-steps-and-sport-bar-satin-steel-metallic |
| 35190-E | 2008 Jeep Wrangler Unlimited Rubicon (Detonator Yellow) | Jeep | GL-AT11-35190-E | https://modelmatic.uk/products/2008-jeep-wrangler-unlimited-rubicon-detonator-yellow |
| 35190-D | 1995 Ford Bronco Sport with Off-Road Parts (Orange) | Ford | GL-AT11-35190-D | https://modelmatic.uk/products/1995-ford-bronco-sport-with-off-road-parts-orange |
| 35190-C | 1987 GMC Jimmy Sierra Classic Lifted (Dark Blue and White) | GMC | GL-AT11-35190-C | https://modelmatic.uk/products/1987-gmc-jimmy-sierra-classic-lifted-dark-blue-and-white |
| 35190-B | 1976 Ford F-250 with Off-Road Parts (Black and White) | Ford | GL-AT11-35190-B | https://modelmatic.uk/products/1976-ford-f-250-with-off-road-parts-black-and-white |
| 35190-A | 1968 Jeep Jeepster Commando with Soft Top and Off-Road Parts (Dark Green) | Jeep | GL-AT11-35190-A | https://modelmatic.uk/products/1968-jeep-jeepster-commando-with-soft-top-and-off-road-parts-dark-green |
| 36010-F | 1989 Ford LTD Crown Victoria Wagon (Currant Red) | Ford | GL-EW06-36010-F | https://modelmatic.uk/products/1989-ford-ltd-crown-victoria-wagon-currant-red |
| 36010-E | 1981 Mercury Grand Marque Colony Park (Dove Gray with Woodgrain) | Mercury | GL-EW06-36010-E | https://modelmatic.uk/products/1981-mercury-grand-marque-colony-park-dove-gray-with-woodgrain |
| 36010-D | 1976 Pontiac Grand LeMans Safari (Bavarian Cream with Woodgrain) | Pontiac | GL-EW06-36010-D | https://modelmatic.uk/products/1976-pontiac-grand-lemans-safari-bavarian-cream-with-woodgrain |
| 36010-C | 1972 Oldsmobile Vista Cruiser (Saddle Bronze with Woodgrain) | Oldsmobile | GL-EW06-36010-C | https://modelmatic.uk/products/1972-oldsmobile-vista-cruiser-saddle-bronze-with-woodgrain |
| 36010-B | 1968 Plymouth Satellite Station Wagon (Sea Mist Green) | Plymouth | GL-EW06-36010-B | https://modelmatic.uk/products/1968-plymouth-satellite-station-wagon-sea-mist-green |
| 36010-A | 1955 Chevrolet Two-Ten Townsman (Flat Black and India Ivory) | Chevrolet | GL-EW06-36010-A | https://modelmatic.uk/products/1955-chevrolet-two-ten-townsman-flat-black-and-india-ivory |
| 44910-F | Bad Boys II, 1968 Chevrolet Nova | Chevrolet | GL-HW31-44910-F | https://modelmatic.uk/products/bad-boys-ii-1968-chevrolet-nova |
| 44910-E | The X-Files, 1993 Ford Crown Victoria, Washington D.C. Unmarked Agent | Ford | GL-HW31-44910-E | https://modelmatic.uk/products/the-x-files-1993-ford-crown-victoria-washington-d-c-unmarked-agent |
| 44910-D | Pawn Stars, 1969 Plymouth Road Runner | Plymouth | GL-HW31-44910-D | https://modelmatic.uk/products/pawn-stars-1969-plymouth-road-runner |
| 44910-B | Beverly Hills Cop II, 1982 Dodge Diplomat | Dodge | GL-HW31-44910-B | https://modelmatic.uk/products/beverly-hills-cop-ii-1982-dodge-diplomat |
| 44910-A | Gone in Sixty Seconds, 1973 AMC Matador, Los Angeles County Sheriff, California | AMC | GL-HW31-44910-A | https://modelmatic.uk/products/gone-in-sixty-seconds-1973-amc-matador-los-angeles-county-sheriff-california |
| 51307 | 2019 Ford F-350 Lariat with Gooseneck Trailer | Ford | GL-MJ-51307 | https://modelmatic.uk/products/2019-ford-f-350-lariat-with-gooseneck-trailer |
| 51290 | 2018 International Workstar Grain Bed | International | GL-HB-51290 | https://modelmatic.uk/products/2018-international-workstar-grain-bed |
| 49090-F | USA-1 (Heritage, Dirty Version), 1970 Chevrolet K-10 Monster Truck | Chevrolet | GL-KC09-49090-F | https://modelmatic.uk/products/usa-1-heritage-dirty-version-1970-chevrolet-k-10-monster-truck |
| 49090-E | West Virginia Mountaineer, 1979 Ford F-250 Monster Truck | Ford | GL-KC09-49090-E | https://modelmatic.uk/products/west-virginia-mountaineer-1979-ford-f-250-monster-truck |
| 49090-D | Super Monster, 1979 Ford F-250 Monster Truck | Ford | GL-KC09-49090-D | https://modelmatic.uk/products/super-monster-1979-ford-f-250-monster-truck |
| 49090-C | Thunder Chicken, 1989 Chevrolet S-10 Extended Cab Monster Truck | Chevrolet | GL-KC09-49090-C | https://modelmatic.uk/products/thunder-chicken-1989-chevrolet-s-10-extended-cab-monster-truck |
| 49090-B | Push N Stomp, 1986 Chevrolet S-10 Extended Cab Monster Truck | Chevrolet | GL-KC09-49090-B | https://modelmatic.uk/products/push-n-stomp-1986-chevrolet-s-10-extended-cab-monster-truck |
| 49090-A | Bigfoot #7, 1996 Ford F-250 Monster Truck 'Bigfoot at Race Rock' | Ford | GL-KC09-49090-A | https://modelmatic.uk/products/bigfoot-7-1996-ford-f-250-monster-truck-bigfoot-at-race-rock |
| 46060-F | 2019 Ford F-350 Dually, Blue Jeans | Ford | GL-DD06-46060-F | https://modelmatic.uk/products/2019-ford-f-350-dually-blue-jeans |
| 46060-E | 2018 Ram 3500 Dually Stake Truck, Granite Crystal Metallic Clearcoat | Dodge | GL-DD06-46060-E | https://modelmatic.uk/products/2018-ram-3500-dually-stake-truck-granite-crystal-metallic-clearcoat |
| 46060-D | 2018 Ram 3500 Dually Landscaper Dump Truck, Bright White | Dodge | GL-DD06-46060-D | https://modelmatic.uk/products/2018-ram-3500-dually-landscaper-dump-truck-bright-white |
| 46060-C | 2018 Ford F-350 Dually, Broward County, Florida Sheriff’s Office, Marine Unit | Ford | GL-DD06-46060-C | https://modelmatic.uk/products/2018-ford-f-350-dually-broward-county-florida-sheriff-s-office-marine-unit |
| 46060-B | 2018 Chevrolet Silverado 3500 Dually Service Bed, Tangier Orange with Snow Plow | Chevrolet | GL-DD06-46060-B | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-service-bed-tangier-orange-with-snow-plow |
| 46060-A | 2017 Chevrolet Silverado 3500 Dually, 101 Running Indy 500 Presented by PennGrade Motor Oil Official Truck | Chevrolet | GL-DD06-46060-A | https://modelmatic.uk/products/2017-chevrolet-silverado-3500-dually-101-running-indy-500-presented-by-penngrade-motor-oil-official-truck |
| 37220-F | 2020 Chevrolet Corvette C8 Stingray VIN #001 (Lot #3007) | Chevrolet | GL-BJ06-37220-F | https://modelmatic.uk/products/2020-chevrolet-corvette-c8-stingray-vin-001-lot-3007 |
| 37220-E | 2017 Ford GT, Liquid Red with White Stripes (Lot #1392) | Ford | GL-BJ06-37220-E | https://modelmatic.uk/products/2017-ford-gt-liquid-red-with-white-stripes-lot-1392 |
| 37220-D | 1972 Chevrolet K10 4X4 Pickup, Turquoise (Lot# 764.1) | Chevrolet | GL-BJ06-37220-D | https://modelmatic.uk/products/1972-chevrolet-k10-4x4-pickup-turquoise-lot-764-1 |
| 37220-C | 1970 Oldsmobile 442 Convertible, Sebring Yellow with Black Stripes (Lot #743) | Oldsmobile | GL-BJ06-37220-C | https://modelmatic.uk/products/1970-oldsmobile-442-convertible-sebring-yellow-with-black-stripes-lot-743 |
| 37220-B | 1969 Chevrolet COPO Camaro ZL1, Fathom Green (Lot #1402) | Chevrolet | GL-BJ06-37220-B | https://modelmatic.uk/products/1969-chevrolet-copo-camaro-zl1-fathom-green-lot-1402 |
| 37220-A | 1968 Plymouth GTX Custom, Silver and Black (Lot #3000) | Plymouth | GL-BJ06-37220-A | https://modelmatic.uk/products/1968-plymouth-gtx-custom-silver-and-black-lot-3000 |
| 39060-F | 1984 GMC Sierra 2500 "Why GMC Diesels Are Growing On More And More Farms" | GMC | GL-VA04-39060-F | https://modelmatic.uk/products/1984-gmc-sierra-2500-why-gmc-diesels-are-growing-on-more-and-more-farms |
| 39060-E | 1981 Chevrolet K5 Blazer "The Big Shift For '81" | Chevrolet | GL-VA04-39060-E | https://modelmatic.uk/products/1981-chevrolet-k5-blazer-the-big-shift-for-81 |
| 39060-D | 1980 Ford Mustang "Introducing A Sports Car For The 80’s. Ford Mustang" | Ford | GL-VA04-39060-D | https://modelmatic.uk/products/1980-ford-mustang-introducing-a-sports-car-for-the-80-s-ford-mustang |
| 39060-C | 1979 Ford LTD Sedan "Introducing A New American Road Car" | Ford | GL-VA04-39060-C | https://modelmatic.uk/products/1979-ford-ltd-sedan-introducing-a-new-american-road-car |
| 39060-B | 1977 Ford F-150 "Ford Introduces The Trickest Trucks In Town" | Ford | GL-VA04-39060-B | https://modelmatic.uk/products/1977-ford-f-150-ford-introduces-the-trickest-trucks-in-town |
| 39060-A | 1971 Dodge Charger Super Bee "The Run Of The Mills Is Anything But Run Of The Mill" | Dodge | GL-VA04-39060-A | https://modelmatic.uk/products/1971-dodge-charger-super-bee-the-run-of-the-mills-is-anything-but-run-of-the-mill |
| 30251 | Volkswagen Type 2 Panel Van, Valentine's Day 2021 | Volkswagen | GL-HB-30251 | https://modelmatic.uk/products/volkswagen-type-2-panel-van-valentines-day-2021 |
| 97100-F | 1996 Ford Bronco Eddie Bauer with Backpacker, Oxford White and Light Saddle | Ford | GL-HS10-97100-F | https://modelmatic.uk/products/1996-ford-bronco-eddie-bauer-with-backpacker-oxford-white-and-light-saddle |
| 97100-E | 1987 Ford LTD Crown Victoria, Black with Man in Black Suit | Ford | GL-HS10-97100-E | https://modelmatic.uk/products/1987-ford-ltd-crown-victoria-black-with-man-in-black-suit |
| 97100-C | 1978 AMC Matador Barcelona with Spare Tires, Sand Tan and Golden Ginger | AMC | GL-HS10-97100-C | https://modelmatic.uk/products/1978-amc-matador-barcelona-with-spare-tires-sand-tan-and-golden-ginger |
| 97100-B | 1971 Jeep CJ-5 Renegade II with Surfboards, Big Bad Green | Jeep | GL-HS10-97100-B | https://modelmatic.uk/products/1971-jeep-cj-5-renegade-ii-with-surfboards-big-bad-green |
| 97100-A | 1967 Nissan Patrol, Texaco with Vintage Texaco Gas Pump | Nissan | GL-HS10-97100-A | https://modelmatic.uk/products/1967-nissan-patrol-texaco-with-vintage-texaco-gas-pump |
| 36020-F | Classic Volkswagen Beetle, Acapulco, Mexico Taxi | Volkswagen | GL-VD12-36020-F | https://modelmatic.uk/products/classic-volkswagen-beetle-acapulco-mexico-taxi |
| 36020-E | 1977 Volkswagen Rabbit, Miami Blue | Volkswagen | GL-VD12-36020-E | https://modelmatic.uk/products/1977-volkswagen-rabbit-miami-blue |
| 36020-D | 1976 Volkswagen T2 Type 2 Double Cab Pick-Up, Texaco Service | Volkswagen | GL-VD12-36020-D | https://modelmatic.uk/products/1976-volkswagen-t2-type-2-double-cab-pick-up-texaco-service |
| 36020-C | 1975 Volkswagen Golf Mk1 Group 2 #101, 1975 Hockenheimring, Germany Grand Prix Circuit First Place Winner | Volkswagen | GL-VD12-36020-C | https://modelmatic.uk/products/1975-volkswagen-golf-mk1-group-2-101-1975-hockenheimring-germany-grand-prix-circuit-first-place-winner |
| 36020-B | 1972 Volkswagen Type 2 Panel Van, Indian Motorcycle Authentic Parts & Lubricants | Volkswagen | GL-VD12-36020-B | https://modelmatic.uk/products/1972-volkswagen-type-2-panel-van-indian-motorcycle-authentic-parts-lubricants |
| 36020-A | 1964 Volkswagen Samba Bus, Pan Am Airways | Volkswagen | GL-VD12-36020-A | https://modelmatic.uk/products/1964-volkswagen-samba-bus-pan-am-airways |
| 31110-C | 2021 Chevrolet Silverado and 2021 Chevrolet Corvette C8 Stingray Gulf Oil with Enclosed Gulf Oil Car Hauler | Chevrolet | GL-RHT03-31110-C | https://modelmatic.uk/products/2021-chevrolet-silverado-and-2021-chevrolet-corvette-c8-stingray-gulf-oil-with-enclosed-gulf-oil-car-hauler |
| 31110-B | 2019 Ford F-350 Lariat and 2021 Ford Mustang Mach 1 Shell Oil #21 with Enclosed Shell Oil Car Hauler | Ford | GL-RHT03-31110-B | https://modelmatic.uk/products/2019-ford-f-350-lariat-and-2021-ford-mustang-mach-1-shell-oil-21-with-enclosed-shell-oil-car-hauler |
| 31110-A | 1992 Ford F-150 and 1992 Ford Bronco BFGoodrich Rough Riders on Flatbed Trailer | Ford | GL-RHT03-31110-A | https://modelmatic.uk/products/1992-ford-f-150-and-1992-ford-bronco-bfgoodrich-rough-riders-on-flatbed-trailer |
| 30171 | 1967 Ford Mustang Coupe "Ski Country Special", Vail Blue | Ford | GL-HB-30171 | https://modelmatic.uk/products/1967-ford-mustang-coupe-ski-country-special-vail-blue |
| 30252 | Volkswagen Type 2 Panel Van, St. Patrick's Day 2021 | Volkswagen | GL-HB-30252 | https://modelmatic.uk/products/volkswagen-type-2-panel-van-st-patricks-day-2021 |
| 33200-B | 1972 Condor II RV, Beige and Brown | Other | GL-HD20-33200-B | https://modelmatic.uk/products/1972-condor-ii-rv-beige-and-brown |
| 33200-A | 1967 Chevrolet C-30 Ramp Truck Shell Oil with 1969 Chevrolet Camaro Shell Oil Trans Am | Chevrolet | GL-HD20-33200-A | https://modelmatic.uk/products/1967-chevrolet-c-30-ramp-truck-shell-oil-with-1969-chevrolet-camaro-shell-oil-trans-am |
| 42950-F | 2020 Ford Police Interceptor Utility, Philadelphia, Pennsylvania Police | Ford | GL-HP37-42950-F | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-philadelphia-pennsylvania-police |
| 42950-E | 2017 Chevrolet Silverado 1500, Washington State Department of Fish & Wildlife Police | Chevrolet | GL-HP37-42950-E | https://modelmatic.uk/products/2017-chevrolet-silverado-1500-washington-state-department-of-fish-wildlife-police |
| 42950-D | 2013 Ford Escape, New York City Department of Parks & Recreation 'NYC Parks' | Ford | GL-HP37-42950-D | https://modelmatic.uk/products/2013-ford-escape-new-york-city-department-of-parks-recreation-nyc-parks |
| 42950-C | 1985 Dodge Diplomat, Oklahoma Highway Patrol | Dodge | GL-HP37-42950-C | https://modelmatic.uk/products/1985-dodge-diplomat-oklahoma-highway-patrol |
| 42950-B | 1982 Plymouth Gran Fury, New York City Police Dept (NYPD) | Plymouth | GL-HP37-42950-B | https://modelmatic.uk/products/1982-plymouth-gran-fury-new-york-city-police-dept-nypd |
| 28060-F | 2021 Ford Police Interceptor Utility, New Jersey State Police 100th Anniversary | Ford | GL-AC12-28060-F | https://modelmatic.uk/products/2021-ford-police-interceptor-utility-new-jersey-state-police-100th-anniversary |
| 28060-E | 1968 Dodge HEMI Charger R/T, 426 HEMI 50 Years | Dodge | GL-AC12-28060-E | https://modelmatic.uk/products/1968-dodge-hemi-charger-r-t-426-hemi-50-years |
| 28060-D | 2011 Ford Crown Victoria Police Interceptor, Kansas Highway Patrol 75th Anniversary Unit | Ford | GL-AC12-28060-D | https://modelmatic.uk/products/2011-ford-crown-victoria-police-interceptor-kansas-highway-patrol-75th-anniversary-unit |
| 28060-C | 1960 Checker Marathon A11, Checker 60 Years | Other | GL-AC12-28060-C | https://modelmatic.uk/products/1960-checker-marathon-a11-checker-60-years |
| 28060-B | 1970 Chevrolet Monte Carlo, 50th Anniversary of Monte Carlo | Chevrolet | GL-AC12-28060-B | https://modelmatic.uk/products/1970-chevrolet-monte-carlo-50th-anniversary-of-monte-carlo |
| 28060-A | 1940 Willys MB Jeep, Jeep 80th Anniversary | Jeep | GL-AC12-28060-A | https://modelmatic.uk/products/1940-willys-mb-jeep-jeep-80th-anniversary |
| 28050-E | 2016 Ford Mustang Shelby GT350 | Shelby | GL-BB24-28050-E | https://modelmatic.uk/products/2016-ford-mustang-shelby-gt350 |
| 28050-C | 1987 Plymouth Gran Fury | Plymouth | GL-BB24-28050-C | https://modelmatic.uk/products/1987-plymouth-gran-fury |
| 28050-B | 1982 Ford Mustang SSP, Black Bandit Police | Ford | GL-BB24-28050-B | https://modelmatic.uk/products/1982-ford-mustang-ssp-black-bandit-police |
| 28050-A | 1970 Plymouth Satellite Station Wagon | Plymouth | GL-BB24-28050-A | https://modelmatic.uk/products/1970-plymouth-satellite-station-wagon |
| 28050-D | 1994 Ford Escort RS Cosworth (Black Bandit Rally Racing Team) | Ford | GL-BB24-28050-D | https://modelmatic.uk/products/black-bandit-series-24-1994-ford-escort-rs-cosworth-black-bandit-rally-racing-team |
| 51282 | Bigfoot #1 The Original Monster Truck, 1974 Ford F-250 (Blue & Red Edition) | Ford | GL-MJ-51282 | https://modelmatic.uk/products/bigfoot-1-the-original-monster-truck-1974-ford-f-250-blue-red-edition |
| 30182 | 1971 Checker Taxicab, Tisdale Cab Co. | Other | GL-HB-30182 | https://modelmatic.uk/products/1971-checker-taxicab-tisdale-cab-co |
| 30127 | Volkswagen Type 2 Panel Van, Carnaval do Brasil 2020 (Carnival of Brazil) | Volkswagen | GL-HB-30127 | https://modelmatic.uk/products/volkswagen-type-2-panel-van-carnaval-do-brasil-2020-carnival-of-brazil |
| 30126 | Volkswagen Type 2 Panel Van (Mardi Gras 2020) | Volkswagen | GL-HB-30126 | https://modelmatic.uk/products/volkswagen-type-2-panel-van-mardi-gras-2020 |
| 30044 | Volkswagen Type 2 Panel Van (Independence Day 2019) | Volkswagen | GL-HB-30044 | https://modelmatic.uk/products/volkswagen-type-2-panel-van-independence-day-2019 |
| 30234 | 2020 Ford Police Interceptor Utility, Texas Highway Patrol | Ford | GL-HB-30234 | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-texas-highway-patrol |
| 30216 | 2019 Ford F-350 Dually, New York City Police Dept (NYPD) Class 3 Hazmat with Snow Plow | Ford | GL-HB-30216 | https://modelmatic.uk/products/2019-ford-f-350-dually-new-york-city-police-dept-nypd-class-3-hazmat-with-snow-plow |
| 53020-F | 2019 Ram ProMaster 2500 Cargo High Roof (Bright White) | Dodge | GL-RR02-53020-F | https://modelmatic.uk/products/2019-ram-promaster-2500-cargo-high-roof-bright-white |
| 53020-E | 2019 Ford Transit LWB High Roof (FDNY EMS Division 3) | Ford | GL-RR02-53020-E | https://modelmatic.uk/products/2019-ford-transit-lwb-high-roof-fdny-ems-division-3 |
| 53020-D | 2018 Ram ProMaster 2500 Cargo High Roof (UPS) | Dodge | GL-RR02-53020-D | https://modelmatic.uk/products/2018-ram-promaster-2500-cargo-high-roof-ups |
| 53020-C | 2017 Ram ProMaster 2500 Cargo High Roof (Washington D.C. Metropolitan Police) | Dodge | GL-RR02-53020-C | https://modelmatic.uk/products/2017-ram-promaster-2500-cargo-high-roof-washington-d-c-metropolitan-police |
| 53020-B | 2015 Ford Transit "FBI Academy Quantico" | Ford | GL-RR02-53020-B | https://modelmatic.uk/products/2015-ford-transit-fbi-academy-quantico |
| 53020-A | 2019 Ford Transit LWB High Roof (Michelin Tyres) | Ford | GL-RR02-53020-A | https://modelmatic.uk/products/2019-ford-transit-lwb-high-roof-michelin-tyres |
| 32210-D | Greenlight Hitch & Tow, 2020 Chevrolet Silverado and Utility Trailer with 2020 Indian Scout Bobber Motorcycle | Chevrolet | GL-HT21-32210-D | https://modelmatic.uk/products/2020-chevrolet-silverado-and-utility-trailer-with-2020-indian-scout-bobber-motorcycle |
| 32210-C | Greenlight Hitch & Tow, 2019 Ram ProMaster 2500 Cargo High Roof and Utility Trailer | Dodge | GL-HT21-32210-C | https://modelmatic.uk/products/2019-ram-promaster-2500-cargo-high-roof-and-utility-trailer |
| 32210-B | Greenlight Hitch & Tow, 1994 Ford F-150 XLT with FRAM Oil Filters Enclosed Car Hauler | Ford | GL-HT21-32210-B | https://modelmatic.uk/products/1994-ford-f-150-xlt-with-fram-oil-filters-enclosed-car-hauler |
| 32210-A | Greenlight Hitch & Tow, 1983 GMC Jimmy Sierra Classic and Heavy Duty Car Hauler | GMC | GL-HT21-32210-A | https://modelmatic.uk/products/1983-gmc-jimmy-sierra-classic-and-heavy-duty-car-hauler |
| 44900-F | The Rookie, 2008 Ford Crown Victoria Police Interceptor, Los Angeles Police Department (LAPD) | Ford | GL-HW30-44900-F | https://modelmatic.uk/products/the-rookie-2008-ford-crown-victoria-police-interceptor-los-angeles-police-department-lapd |
| 44900-E | Once Upon A Time, 1970 Chevrolet Chevelle SS | Chevrolet | GL-HW30-44900-E | https://modelmatic.uk/products/once-upon-a-time-1970-chevrolet-chevelle-ss |
| 44900-D | Castle, 2006 Dodge Charger LX, New York City Police Department (NYPD) | Dodge | GL-HW30-44900-D | https://modelmatic.uk/products/castle-2006-dodge-charger-lx-new-york-city-police-department-nypd |
| 44900-C | The X-Files, 1983 Ford LTD Crown Victoria, Ardis MD Police | Ford | GL-HW30-44900-C | https://modelmatic.uk/products/the-x-files-1983-ford-ltd-crown-victoria-ardis-md-police |
| 44900-B | Christine, Detective Rudolph Junkins' 1977 Plymouth Fury | Plymouth | GL-HW30-44900-B | https://modelmatic.uk/products/christine-detective-rudolph-junkins-1977-plymouth-fury |
| 44900-A | M*A*S*H, 1942 Willys MB Jeep | Jeep | GL-HW30-44900-A | https://modelmatic.uk/products/m-a-s-h-1942-willys-mb-jeep |
| 41120-F | Topo Fuel Altered, Kendall Motor Oil | Other | GL-RE12-41120-F | https://modelmatic.uk/products/topo-fuel-altered-kendall-motor-oil |
| 41120-D | 1968 Chevrolet C-10 with Toolbox, Pennzoil | Chevrolet | GL-RE12-41120-D | https://modelmatic.uk/products/1968-chevrolet-c-10-with-toolbox-pennzoil |
| 41120-C | 1965 Dodge D-100, Conoco Roadside Service | Dodge | GL-RE12-41120-C | https://modelmatic.uk/products/1965-dodge-d-100-conoco-roadside-service |
| 41120-B | 1956 Ford F-100 Tow Truck, Texaco Filling Station | Ford | GL-RE12-41120-B | https://modelmatic.uk/products/1956-ford-f-100-tow-truck-texaco-filling-station |
| 41120-A | 1955 Chevrolet Sedan Delivery, Armor All | Chevrolet | GL-RE12-41120-A | https://modelmatic.uk/products/1955-chevrolet-sedan-delivery-armor-all |
| 35180-F | 1992 Ford Bronco XLT, Bright Regatta Blue and White | Ford | GL-BC08-35180-F | https://modelmatic.uk/products/1992-ford-bronco-xlt-bright-regatta-blue-and-white |
| 35180-E | 1987 GMC Vandura 2500, Union 76 Minute Man Service | GMC | GL-BC08-35180-E | https://modelmatic.uk/products/1987-gmc-vandura-2500-union-76-minute-man-service |
| 35180-D | 1981 Chevrolet Custom Deluxe 20 with Bed Cover, Light Blue Poly | Chevrolet | GL-BC08-35180-D | https://modelmatic.uk/products/1981-chevrolet-custom-deluxe-20-with-bed-cover-light-blue-poly |
| 35180-C | 1979 Ford F-150 with Camper Shell, Dark Brown Metallic and Creme | Ford | GL-BC08-35180-C | https://modelmatic.uk/products/1979-ford-f-150-with-camper-shell-dark-brown-metallic-and-creme |
| 35180-B | 1970 Jeepster Commando Pickup, Light Blue Metallic with White Roof | Other | GL-BC08-35180-B | https://modelmatic.uk/products/1970-jeepster-commando-pickup-light-blue-metallic-with-white-roof |
| 35180-A | 1968 Volkswagen Doka with Canopy, Pennzoil Oil Shop | Volkswagen | GL-BC08-35180-A | https://modelmatic.uk/products/1968-volkswagen-doka-with-canopy-pennzoil-oil-shop |
| 49080-F | Crimson Giant, 1987 Chevrolet Silverado Monster Truck | Chevrolet | GL-KC08-49080-F | https://modelmatic.uk/products/crimson-giant-1987-chevrolet-silverado-monster-truck |
| 49080-E | Samson I, 1984 Chevrolet Silverado Monster Truck | Chevrolet | GL-KC08-49080-E | https://modelmatic.uk/products/samson-i-1984-chevrolet-silverado-monster-truck |
| 49080-D | Texas Armadillo, 1979 Ford F-250 Monster Truck | Ford | GL-KC08-49080-D | https://modelmatic.uk/products/texas-armadillo-1979-ford-f-250-monster-truck |
| 49080-C | First Blood, 1978 Ford F-250 Monster Truck | Ford | GL-KC08-49080-C | https://modelmatic.uk/products/first-blood-1978-ford-f-250-monster-truck |
| 49080-B | Arizona Sidewinder, 1975 Ford F-250 Monster Truck | Ford | GL-KC08-49080-B | https://modelmatic.uk/products/arizona-sidewinder-1975-ford-f-250-monster-truck |
| 49080-A | Superwrecker, 1968 Chevrolet K-10 Monster Truck | Chevrolet | GL-KC08-49080-A | https://modelmatic.uk/products/superwrecker-1968-chevrolet-k-10-monster-truck |
| 46050-E | 2019 Ford F-350 Dually, Baltimore, Maryland Police Department Mounted Unit | Ford | GL-DD05-46050-E | https://modelmatic.uk/products/2019-ford-f-350-dually-baltimore-maryland-police-department-mounted-unit |
| 46050-D | 2018 Chevrolet Silverado 3500 Dually Wrecker, Blue | Chevrolet | GL-DD05-46050-D | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-wrecker-blue |
| 46050-B | 2018 Ram 3500 Dually Crane Truck, Brilliant Black | Dodge | GL-DD05-46050-B | https://modelmatic.uk/products/2018-ram-3500-dually-crane-truck-brilliant-black |
| 46050-A | 2015 Chevrolet Silverado 3500 Dually Flat Bed, Silver Ice Metallic | Chevrolet | GL-DD05-46050-A | https://modelmatic.uk/products/2015-chevrolet-silverado-3500-dually-flat-bed-silver-ice-metallic |
| 45110-C | 2019 Mack Granite Dump Truck, Red, White and Blue | Mack | GL-SD11-45110-C | https://modelmatic.uk/products/2019-mack-granite-dump-truck-red-white-and-blue |
| 45110-B | 2019 Mack Anthem Truck Cab, #5 The Mack Performance Tour 2018 | Mack | GL-SD11-45110-B | https://modelmatic.uk/products/2019-mack-anthem-truck-cab-5-the-mack-performance-tour-2018 |
| 45110-A | 2018 International WorkStar Tanker Truck, FDNY (The Official Fire Department City of New York) Ultra Low Sulphur Diesel | International | GL-SD11-45110-A | https://modelmatic.uk/products/2018-international-workstar-tanker-truck-fdny-the-official-fire-department-city-of-new-york-ultra-low-sulphur-diesel |
| 39050-F | 1985 Chevrolet Truck “Nothing hauls like a Chevy truck” | Chevrolet | GL-VA03-39050-F | https://modelmatic.uk/products/1985-chevrolet-truck-nothing-hauls-like-a-chevy-truck |
| 39050-E | 1982 Ford Mustang GT “The Boss is Back” | Ford | GL-VA03-39050-E | https://modelmatic.uk/products/1982-ford-mustang-gt-the-boss-is-back |
| 39050-D | 1975 Dodge Coronet State Police “Dodge 1975. The Complete Fleet for all your law enforcement needs” | Dodge | GL-VA03-39050-D | https://modelmatic.uk/products/1975-dodge-coronet-state-police-dodge-1975-the-complete-fleet-for-all-your-law-enforcement-needs |
| 39050-C | 1973 AMC Matador “Test drive a Matador with five of your biggest friends” | AMC | GL-VA03-39050-C | https://modelmatic.uk/products/1973-amc-matador-test-drive-a-matador-with-five-of-your-biggest-friends |
| 39050-B | 1970 Dodge Challenger R/T Convertible "Our Plum Crazy Challenger R/T Is No Shrinking Violet” | Dodge | GL-VA03-39050-B | https://modelmatic.uk/products/1970-dodge-challenger-r-t-convertible-our-plum-crazy-challenger-r-t-is-no-shrinking-violet |
| 39050-A | 1968 Chevrolet Nova SS ”Chevy II much” | Chevrolet | GL-VA03-39050-A | https://modelmatic.uk/products/1968-chevrolet-nova-ss-chevy-ii-much |
| 13280-F | #285 Classic Volkswagen Beetle (La Carrera Panamericana 2017) | Volkswagen | GL-CP03-13280-F | https://modelmatic.uk/products/285-classic-volkswagen-beetle-la-carrera-panamericana-2017 |
| 13280-E | #252 Classic Volkswagen Beetle (La Carrera Panamericana 2009) | Volkswagen | GL-CP03-13280-E | https://modelmatic.uk/products/252-classic-volkswagen-beetle-la-carrera-panamericana-2009 |
| 13280-D | #326 1974 Datsun 260Z (La Carrera Panamericana 2010) | Datsun | GL-CP03-13280-D | https://modelmatic.uk/products/326-1974-datsun-260z-la-carrera-panamericana-2010 |
| 13280-B | #108 1954 Studebaker Champion (La Carrera Panamericana 2008) | Other | GL-CP03-13280-B | https://modelmatic.uk/products/108-1954-studebaker-champion-la-carrera-panamericana-2008 |
| 13280-A | #113 1953 Studebaker Champion (La Carrera Panamericana 2017) | Other | GL-CP03-13280-A | https://modelmatic.uk/products/113-1953-studebaker-champion-la-carrera-panamericana-2017 |
| 42930-F | 2020 Ford Police Interceptor Utility, Massachusetts State Police | Ford | GL-HP36-42930-F | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-massachusetts-state-police |
| 42930-E | 2018 Dodge Charger, New Hampshire State Police | Dodge | GL-HP36-42930-E | https://modelmatic.uk/products/2018-dodge-charger-new-hampshire-state-police |
| 42930-D | 1995 Ford Crown Victoria Police Interceptor, City of Chicago Police Department | Ford | GL-HP36-42930-D | https://modelmatic.uk/products/1995-ford-crown-victoria-police-interceptor-city-of-chicago-police-department |
| 42930-B | 1974 Volkswagen Golf Mk1, Germany Polizei | Volkswagen | GL-HP36-42930-B | https://modelmatic.uk/products/1974-volkswagen-golf-mk1-germany-polizei |
| 42930-A | 1974 AMC Matador, Milwaukee, Wisconsin Police Department | AMC | GL-HP36-42930-A | https://modelmatic.uk/products/1974-amc-matador-milwaukee-wisconsin-police-department |
| 44865-E | The A-Team, 1983 GMC Jimmy | GMC | GL-HWSP-44865-E | https://modelmatic.uk/products/the-a-team-1983-gmc-jimmy |
| 44865-D | The A-Team, 1981 Dodge Diplomat | Dodge | GL-HWSP-44865-D | https://modelmatic.uk/products/the-a-team-1981-dodge-diplomat |
| 44865-B | The A-Team, 1978 Dodge Monaco Taxi | Dodge | GL-HWSP-44865-B | https://modelmatic.uk/products/the-a-team-1978-dodge-monaco-taxi |
| 34090-C | 1972 Airstream Double-Axle Land Yacht Safari with American Flag Awning | Other | GL-HH09-34090-C | https://modelmatic.uk/products/1972-airstream-double-axle-land-yacht-safari-with-american-flag-awning |
| 31100-C | Counting Cars, 2014 Ram 1500 with 1968 Dodge Charger R/T in Enclosed Car Hauler | Dodge | GL-HWHT08-31100-C | https://modelmatic.uk/products/counting-cars-2014-ram-1500-with-1968-dodge-charger-r-t-in-enclosed-car-hauler |
| 31100-B | American Pickers, 2015 Ford Transit LWB High Roof with Unrestored 1970 Chevrolet Chevelle Malibu on Flatbed Trailer | Chevrolet | GL-HWHT08-31100-B | https://modelmatic.uk/products/american-pickers-2015-ford-transit-lwb-high-roof-with-unrestored-1970-chevrolet-chevelle-malibu-on-flatbed-trailer |
| 31100-A | Beverly Hills Cop, 1983 GMC Vandura with 1970 Chevrolet Nova in Enclosed Car Hauler | Chevrolet | GL-HWHT08-31100-A | https://modelmatic.uk/products/beverly-hills-cop-1983-gmc-vandura-with-1970-chevrolet-nova-in-enclosed-car-hauler |
| 30212 | 2020 Ford Transit LWB High Roof, Terre Haute, Indiana Police Prisoner Transport | Ford | GL-HB-30212 | https://modelmatic.uk/products/2020-ford-transit-lwb-high-roof-terre-haute-indiana-police-prisoner-transport |
| 30211 | 2019 Ford Shelby GT350R, Falken Tires | Shelby | GL-HB-30211 | https://modelmatic.uk/products/2019-ford-shelby-gt350r-falken-tires |
| 30208 | 1982 Checker Motors Marathon A11, Chicago Checker Taxi Affl, Inc. | Other | GL-HB-30208 | https://modelmatic.uk/products/1982-checker-motors-marathon-a11-chicago-checker-taxi-affl-inc |
| 30207 | 1963 Checker Motors Marathon A11, Dallas, Texas | Other | GL-HB-30207 | https://modelmatic.uk/products/1963-checker-motors-marathon-a11-dallas-texas |
| 30206 | 1994 Ford Crown Victoria, NYC Taxi | Ford | GL-HB-30206 | https://modelmatic.uk/products/1994-ford-crown-victoria-nyc-taxi |
| 30205 | 1979 Ford Cobra T5, Blue Glow | Ford | GL-HB-30205 | https://modelmatic.uk/products/1979-ford-cobra-t5-blue-glow |
| 30199 | 1984 Dodge Diplomat, NYC Taxi | Dodge | GL-HB-30199 | https://modelmatic.uk/products/1984-dodge-diplomat-nyc-taxi |
| 30172 | 2017 Ram 3500 Sport, Bully Dog | Dodge | GL-HB-30172 | https://modelmatic.uk/products/2017-ram-3500-sport-bully-dog |
| 30162 | 2018 Dodge Charger Pursuit, Carabineros de Chile | Dodge | GL-HB-30162 | https://modelmatic.uk/products/2018-dodge-charger-pursuit-carabineros-de-chile |
| 51333 | 1982 GMC K-2500 (BFGoodrich) | GMC | GL-MJ-51333 | https://modelmatic.uk/products/1982-gmc-k-2500-bfgoodrich |
| 51334 | 1982 GMC K-2500 (Gulf) | GMC | GL-MJ-51334 | https://modelmatic.uk/products/1982-gmc-k-2500-gulf |
| 30215 | 1967 Ford Mustang Convertible Sports Sprint, Lime Gold | Ford | GL-HB-30215 | https://modelmatic.uk/products/1967-ford-mustang-convertible-sports-sprint-lime-gold |
| 30214 | 1967 Ford Mustang Convertible High Country Special, Aspen Gold | Ford | GL-HB-30214 | https://modelmatic.uk/products/1967-ford-mustang-convertible-high-country-special-aspen-gold |
| 30193 | 2018 Mack Anthem 18 Wheeler Tractor-Trailer, #1 The Mack Performance Tour 2018 | Mack | GL-HB-30193 | https://modelmatic.uk/products/2018-mack-anthem-18-wheeler-tractor-trailer-1-the-mack-performance-tour-2018 |
| 41120-E | 1995 Ford Escort RS Cosworth (STP) | Ford | GL-RE12-41120-E | https://modelmatic.uk/products/running-on-empty-series-12-1995-ford-escort-rs-cosworth-stp |
| 44890-F | Terminator 2: Judgment Day, 1987 Chevrolet Caprice Metropolitan Police | Chevrolet | GL-HW29-44890-F | https://modelmatic.uk/products/terminator-2-judgment-day-1987-chevrolet-caprice-metropolitan-police |
| 44890-E | Charlie's Angels, 1979 Ford LTD Country Squire | Ford | GL-HW29-44890-E | https://modelmatic.uk/products/charlies-angels-1979-ford-ltd-country-squire |
| 44890-D | Cheers, Cliff Clavin's U.S. Mail Long-Life Postal Delivery Vehicle (LLV) | Other | GL-HW29-44890-D | https://modelmatic.uk/products/cheers-cliff-clavins-u-s-mail-long-life-postal-delivery-vehicle-llv |
| 44890-C | Taxi, 1974 Checker Taxi Sunshine Cab Company #804 | Other | GL-HW29-44890-C | https://modelmatic.uk/products/taxi-1974-checker-taxi-sunshine-cab-company-804 |
| 44890-B | The Brady Bunch, Carol Brady's 1969 Plymouth Satellite Station Wagon | Plymouth | GL-HW29-44890-B | https://modelmatic.uk/products/the-brady-bunch-carol-bradys-1969-plymouth-satellite-station-wagon |
| 44890-A | The Mod Squad, 1970 Plymouth GTX | Plymouth | GL-HW29-44890-A | https://modelmatic.uk/products/the-mod-squad-1970-plymouth-gtx |
| 54040-F | 1972 Volkswagen Type 2 Double Cab Pickup Ladder Truck | Volkswagen | GL-NR03-54040-F | https://modelmatic.uk/products/1972-volkswagen-type-2-double-cab-pickup-ladder-truck-1 |
| 54040-E | 1971 Chevrolet Corvette | Chevrolet | GL-NR03-54040-E | https://modelmatic.uk/products/1971-chevrolet-corvette |
| 54040-D | 1968 Ford Club Wagon | Ford | GL-NR03-54040-D | https://modelmatic.uk/products/1968-ford-club-wagon |
| 54040-B | 1955 Chevrolet Nomad | Chevrolet | GL-NR03-54040-B | https://modelmatic.uk/products/1955-chevrolet-nomad-2 |
| 54040-A | 1939 Chevrolet Panel Truck | Chevrolet | GL-NR03-54040-A | https://modelmatic.uk/products/1939-chevrolet-panel-truck-3 |
| 35170-F | 2020 Chevrolet Silverado High Country, North Sky Blue Metallic | Chevrolet | GL-AT10-35170-F | https://modelmatic.uk/products/2020-chevrolet-silverado-high-country-north-sky-blue-metallic |
| 35170-E | 1992 Ford Bronco with Off-Road Parts, BFGoodrich Tires | Ford | GL-AT10-35170-E | https://modelmatic.uk/products/1992-ford-bronco-with-off-road-parts-bfgoodrich-tires |
| 35170-D | 1984 GMC Jimmy (Lifted) | GMC | GL-AT10-35170-D | https://modelmatic.uk/products/1984-gmc-jimmy-lifted |
| 35170-C | 1978 Ford F-250 with Off-Road Parts | Ford | GL-AT10-35170-C | https://modelmatic.uk/products/1978-ford-f-250-with-off-road-parts |
| 35170-B | 1977 Dodge Macho Ramcharger 4x4 with Four By Four Stripe Kit | Dodge | GL-AT10-35170-B | https://modelmatic.uk/products/1977-dodge-macho-ramcharger-4x4-with-four-by-four-stripe-kit |
| 35170-A | 1971 Jeep Jeepster Commando SC-1 | Jeep | GL-AT10-35170-A | https://modelmatic.uk/products/1971-jeep-jeepster-commando-sc-1 |
| 29990-B | 1969 Plymouth Satellite Station Wagon (Alpine White) | Plymouth | GL-EW05-29990-B | https://modelmatic.uk/products/1969-plymouth-satellite-station-wagon-alpine-white |
| 29990-F | 1983 Mercury Grand Marquis Colony Park (Light Cadet Blue Iridescent with Woodgrain) | Mercury | GL-EW05-29990-F | https://modelmatic.uk/products/1983-mercury-grand-marquis-colony-park-light-cadet-blue-iridescent-with-woodgrain |
| 29990-E | 1977 Pontiac Grand LeMans Safari (Goldenrod Yellow with Woodgrain) | Pontiac | GL-EW05-29990-E | https://modelmatic.uk/products/1977-pontiac-grand-lemans-safari-goldenrod-yellow-with-woodgrain |
| 29990-D | 1971 Oldsmobile Vista Cruiser (Matador Red with Woodgrain) | Oldsmobile | GL-EW05-29990-D | https://modelmatic.uk/products/1971-oldsmobile-vista-cruiser-matador-red-with-woodgrain |
| 29990-C | 1970 Plymouth Belvedere Emergency Wagon (Police Pursuit) | Plymouth | GL-EW05-29990-C | https://modelmatic.uk/products/1970-plymouth-belvedere-emergency-wagon-police-pursuit |
| 29990-A | 1955 Chevrolet Two-Ten Handyman (Navajo Tan and India Ivory) | Chevrolet | GL-EW05-29990-A | https://modelmatic.uk/products/1955-chevrolet-two-ten-handyman-navajo-tan-and-india-ivory |
| 33190-C | 2019 Step Van, FBI Bomb Technicians | Other | GL-HD19-33190-C | https://modelmatic.uk/products/2019-step-van-fbi-bomb-technicians |
| 33190-B | 2013 International Durastar, New York City Police Department (NYPD) Emergency Service | International | GL-HD19-33190-B | https://modelmatic.uk/products/2013-international-durastar-new-york-city-police-department-nypd-emergency-service |
| 33190-A | 2013 International Durastar, American Medical Response (AMR) Ambulance | International | GL-HD19-33190-A | https://modelmatic.uk/products/2013-international-durastar-american-medical-response-amr-ambulance |
| 30185 | 2019 Mack Anthem 18 Wheeler Tractor-Trailer, Michelin Tires | Mack | GL-HB-30185 | https://modelmatic.uk/products/2019-mack-anthem-18-wheeler-tractor-trailer-michelin-tires |
| 30213 | 1987 GMC High Sierra, Arlington Heights, Illinois Public Works | GMC | GL-HB-30213 | https://modelmatic.uk/products/1987-gmc-high-sierra-arlington-heights-illinois-public-works |
| 30204 | 1976 Ford T5, Bright Red (Vermilion) | Ford | GL-HB-30204 | https://modelmatic.uk/products/1976-ford-t5-bright-red-vermilion |
| 30203 | 1977 Dodge Monaco, Finchburg County Sheriff | Dodge | GL-HB-30203 | https://modelmatic.uk/products/1977-dodge-monaco-finchburg-county-sheriff |
| 30201 | 2013 Chevrolet Cruze, Carabineros de Chile | Chevrolet | GL-HB-30201 | https://modelmatic.uk/products/2013-chevrolet-cruze-carabineros-de-chile |
| 30197 | 2018 Dodge Durango Policia, Municipal de San Juan, Puerto Rico | Dodge | GL-HB-30197 | https://modelmatic.uk/products/2018-dodge-durango-policia-municipal-de-san-juan-puerto-rico |
| 30196 | 1969 Dodge Charger, Wide Boots GT "The low, wide look of action from Goodyear" | Dodge | GL-HB-30196 | https://modelmatic.uk/products/goodyear-vintage-ad-cars-1969-dodge-charger-wide-boots-gt-the-low-wide-look-of-action-from-goodyear |
| 30180 | 1990 Chevrolet Caprice, New York State Police | Chevrolet | GL-HB-30180 | https://modelmatic.uk/products/1990-chevrolet-caprice-new-york-state-police |
| 30177 | 1974 AMC Matador, Hazzard County Sheriff | AMC | GL-HB-30177 | https://modelmatic.uk/products/1974-amc-matador-hazzard-county-sheriff |
| 30176 | 2013 Corvette C6, Falken Tires | Other | GL-HB-30176 | https://modelmatic.uk/products/2013-corvette-c6-falken-tires |
| 30153 | 1971 AMC Matador, Tri-Counties Bonding Company | AMC | GL-HB-30153 | https://modelmatic.uk/products/1971-amc-matador-tri-counties-bonding-company |
| 30169 | 1971 Datsun 510 4-Door Sedan, Caltex with Techron | Datsun | GL-HB-30169 | https://modelmatic.uk/products/1971-datsun-510-4-door-sedan-caltex-with-techron |
| 51336 | 1969 Chevrolet K10 (Gold & White) | Chevrolet | GL-MJ-51336 | https://modelmatic.uk/products/1969-chevrolet-k10-gold-white |
| 51337 | 1969 Chevrolet K10 (Black & Silver) | Chevrolet | GL-MJ-51337 | https://modelmatic.uk/products/1969-chevrolet-k10-black-silver |
| 53010-F | 2019 Ram ProMaster 2500 Cargo High Roof (USPS) | Dodge | GL-RR01-53010-F | https://modelmatic.uk/products/2019-ram-promaster-2500-cargo-high-roof-usps |
| 53010-E | 2019 Ford Transit LWB High Roof (United Parcel Service (UPS) Worldwide Services) | Ford | GL-RR01-53010-E | https://modelmatic.uk/products/2019-ford-transit-lwb-high-roof-united-parcel-service-ups-worldwide-services |
| 53010-D | 2019 Ford Transit LWB High Roof (Ford Police Prisoner Transport Vehicle) | Ford | GL-RR01-53010-D | https://modelmatic.uk/products/2019-ford-transit-lwb-high-roof-ford-police-prisoner-transport-vehicle |
| 53010-C | 2018 Ram ProMaster 2500 Cargo High Roof (MOPAR Custom Shop) | Dodge | GL-RR01-53010-C | https://modelmatic.uk/products/2018-ram-promaster-2500-cargo-high-roof-mopar-custom-shop |
| 53010-B | 2017 Ram ProMaster 2500 Cargo High Roof (Granite Crystal Metallic Clearcoat) | Dodge | GL-RR01-53010-B | https://modelmatic.uk/products/2017-ram-promaster-2500-cargo-high-roof-granite-crystal-metallic-clearcoat |
| 49070-E | Terminator III, 1993 Ford F-250 Monster Truck | Ford | GL-KC07-49070-E | https://modelmatic.uk/products/terminator-iii-1993-ford-f-250-monster-truck |
| 49070-D | Nitemare II, 1986 Chevrolet Silverado Monster Truck | Chevrolet | GL-KC07-49070-D | https://modelmatic.uk/products/nitemare-ii-1986-chevrolet-silverado-monster-truck |
| 49070-C | Stomper Bully, 1984 Chevrolet C-20 Monster Truck | Chevrolet | GL-KC07-49070-C | https://modelmatic.uk/products/stomper-bully-1984-chevrolet-c-20-monster-truck |
| 49070-B | Texas Tumbleweed, 1972 Chevrolet C-10 Monster Truck | Chevrolet | GL-KC07-49070-B | https://modelmatic.uk/products/texas-tumbleweed-1972-chevrolet-c-10-monster-truck |
| 49070-A | Maiden America, 1977 Chevrolet K-10 Monster Truck | Chevrolet | GL-KC07-49070-A | https://modelmatic.uk/products/maiden-america-1977-chevrolet-k-10-monster-truck |
| 10883 | 2020 NTT IndyCar Series iRacing, #3 Dale Earnhardt, Jr., JR Motorsports, Nationwide | Other | GL-INDY-10883 | https://modelmatic.uk/products/2020-ntt-indycar-series-iracing-3-dale-earnhardt-jr-jr-motorsports-nationwide |
| 41110-F | 2020 Nissan 370Z, Gulf Oil | Nissan | GL-RE11-41110-F | https://modelmatic.uk/products/2020-nissan-370z-gulf-oil |
| 41110-E | 1994 Ford Bronco, Ford Motorcraft | Ford | GL-RE11-41110-E | https://modelmatic.uk/products/1994-ford-bronco-ford-motorcraft |
| 41110-D | 1972 Chevrolet Nova, Bardahl | Chevrolet | GL-RE11-41110-D | https://modelmatic.uk/products/1972-chevrolet-nova-bardahl |
| 41110-C | 1971 Ford Club Wagon, BFGoodrich 150th Anniversary | Ford | GL-RE11-41110-C | https://modelmatic.uk/products/1971-ford-club-wagon-bfgoodrich-150th-anniversary |
| 41110-B | 1967 Jeep Jeepster Commando Off-Road, Goodyear Racing | Jeep | GL-RE11-41110-B | https://modelmatic.uk/products/1967-jeep-jeepster-commando-off-road-goodyear-racing |
| 41110-A | 1959 Austin Seven, Shell Oil | Other | GL-RE11-41110-A | https://modelmatic.uk/products/1959-austin-seven-shell-oil |
| 37210-F | 1978 Ford F-250 Custom (Davenport 2019 Lot #K18) | Ford | GL-MA05-37210-F | https://modelmatic.uk/products/1978-ford-f-250-custom-davenport-2019-lot-k18 |
| 37210-E | 1972 Chevrolet Nova (Chicago 2019 Lot #F152.1) | Chevrolet | GL-MA05-37210-E | https://modelmatic.uk/products/1972-chevrolet-nova-chicago-2019-lot-f152-1 |
| 37210-D | 1971 Dodge Charger R/T (Dallas 2019 Lot #F137) | Dodge | GL-MA05-37210-D | https://modelmatic.uk/products/1971-dodge-charger-r-t-dallas-2019-lot-f137 |
| 37210-C | 1970 Plymouth HEMI Cuda Convertible (Kissimmee 2016 Lot #F109) | Plymouth | GL-MA05-37210-C | https://modelmatic.uk/products/1970-plymouth-hemi-cuda-convertible-kissimmee-2016-lot-f109 |
| 37210-B | 1969 Dodge Charger Daytona (Kissimmee 2020 Lot #S184) | Dodge | GL-MA05-37210-B | https://modelmatic.uk/products/1969-dodge-charger-daytona-kissimmee-2020-lot-s184 |
| 37210-A | 1968 Ford Mustang GT 'Bullitt' (Kissimmee 2020 Lot #F150) | Ford | GL-MA05-37210-A | https://modelmatic.uk/products/1968-ford-mustang-gt-bullitt-kissimmee-2020-lot-f150 |
| 42920-F | 2020 Ford Police Interceptor Utility, New York City Police Dept (NYPD) | Ford | GL-HP35-42920-F | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-new-york-city-police-dept-nypd |
| 42920-E | 1995 Ford Bronco, California Highway Patrol | Ford | GL-HP35-42920-E | https://modelmatic.uk/products/1995-ford-bronco-california-highway-patrol |
| 42920-D | 1993 Ford Bronco, U.S. Customs and Border Protection Border Patrol | Ford | GL-HP35-42920-D | https://modelmatic.uk/products/1993-ford-bronco-u-s-customs-and-border-protection-border-patrol |
| 42920-C | 1974 AMC Matador, Dallas, Texas Police | AMC | GL-HP35-42920-C | https://modelmatic.uk/products/1974-amc-matador-dallas-texas-police |
| 42920-B | 1971 AMC Matador, Yonkers, New York Police | AMC | GL-HP35-42920-B | https://modelmatic.uk/products/1971-amc-matador-yonkers-new-york-police |
| 42920-A | 1969 Kaiser Jeep Jeepster, City of Toledo, Ohio Police | Jeep | GL-HP35-42920-A | https://modelmatic.uk/products/1969-kaiser-jeep-jeepster-city-of-toledo-ohio-police |
| 97090-F | 2020 Ford Explorer ST with Spare Tyres | Ford | GL-HS09-97090-F | https://modelmatic.uk/products/2020-ford-explorer-st-with-spare-tyres |
| 97090-E | 1992 Ford Crown Victoria LX with Man in Suit | Ford | GL-HS09-97090-E | https://modelmatic.uk/products/1992-ford-crown-victoria-lx-with-man-in-suit |
| 97090-D | 1981 Chevrolet Caprice Classic with Woman in Dress | Chevrolet | GL-HS09-97090-D | https://modelmatic.uk/products/1981-chevrolet-caprice-classic-with-woman-in-dress |
| 97090-C | 1972 Chevrolet Rally Nova with Race Car Driver | Chevrolet | GL-HS09-97090-C | https://modelmatic.uk/products/1972-chevrolet-rally-nova-with-race-car-driver |
| 97090-B | 1968 Kaiser Jeep Jeepster with Surfboards | Jeep | GL-HS09-97090-B | https://modelmatic.uk/products/1968-kaiser-jeep-jeepster-with-surfboards |
| 97090-A | 1953 Studebaker Commander with Vintage Gas Pump | Other | GL-HS09-97090-A | https://modelmatic.uk/products/1953-studebaker-commander-with-vintage-gas-pump |
| 30000-F | 1980 Volkswagen Golf GTI, Alpine White | Volkswagen | GL-VD11-30000-F | https://modelmatic.uk/products/1980-volkswagen-golf-gti-alpine-white |
| 30000-E | 1977 Volkswagen Rabbit with Woody Graphics | Volkswagen | GL-VD11-30000-E | https://modelmatic.uk/products/1977-volkswagen-rabbit-with-woody-graphics |
| 30000-D | 1973 Volkswagen Type 2 Double Cab Pickup Ladder Truck | Volkswagen | GL-VD11-30000-D | https://modelmatic.uk/products/1973-volkswagen-type-2-double-cab-pickup-ladder-truck |
| 30000-B | 1964 Volkswagen Samba Bus, Shell Oil | Volkswagen | GL-VD11-30000-B | https://modelmatic.uk/products/1964-volkswagen-samba-bus-shell-oil |
| 30000-A | 1964 Volkswagen Beetle, Scottsboro, Alabama Police Department | Volkswagen | GL-VD11-30000-A | https://modelmatic.uk/products/1964-volkswagen-beetle-scottsboro-alabama-police-department |
| 28030-F | 1994 Ford Bronco | Ford | GL-BB23-28030-F | https://modelmatic.uk/products/1994-ford-bronco |
| 28030-E | 1992 Ford Crown Victoria Police Interceptor, Black Bandit Police | Ford | GL-BB23-28030-E | https://modelmatic.uk/products/1992-ford-crown-victoria-police-interceptor-black-bandit-police |
| 28030-D | 1972 AMC Matador, Black Bandit Police | AMC | GL-BB23-28030-D | https://modelmatic.uk/products/1972-amc-matador-black-bandit-police |
| 28030-C | 1970 Dodge Challenger Convertible | Dodge | GL-BB23-28030-C | https://modelmatic.uk/products/1970-dodge-challenger-convertible |
| 28030-B | 1968 Chevrolet Nova | Chevrolet | GL-BB23-28030-B | https://modelmatic.uk/products/1968-chevrolet-nova |
| 28030-A | 1960 Austin Mini Cooper MkI | MINI | GL-BB23-28030-A | https://modelmatic.uk/products/1960-austin-mini-cooper-mki |
| 28040-F | 2020 Ford Shelby GT350 Heritage Edition, Mustang GT350 55th Anniversary | Shelby | GL-AC11-28040-F | https://modelmatic.uk/products/2020-ford-shelby-gt350-heritage-edition-mustang-gt350-55th-anniversary |
| 28040-E | 2020 Ford Police Interceptor Utility, Boone County Sheriff’s Department, Missouri, 200th Anniversary | Ford | GL-AC11-28040-E | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-boone-county-sheriff-s-department-missouri-200th-anniversary |
| 28040-D | 2016 Nissan GT-R (R35), Bayside Blue with White Stripe, GT-R 50th Anniversary | Nissan | GL-AC11-28040-D | https://modelmatic.uk/products/2016-nissan-gt-r-r35-bayside-blue-with-white-stripe-gt-r-50th-anniversary |
| 28040-C | 2015 Jeep Wrangler Unlimited, BFGoodrich 150th Anniversary | Jeep | GL-AC11-28040-C | https://modelmatic.uk/products/2015-jeep-wrangler-unlimited-bfgoodrich-150th-anniversary |
| 28040-B | 1970 Dodge Challenger T/A, Dodge Challenger 50th Anniversary 'Challenger 50' | Dodge | GL-AC11-28040-B | https://modelmatic.uk/products/1970-dodge-challenger-t-a-dodge-challenger-50th-anniversary-challenger-50 |
| 28040-A | 1965 Shelby GT350R #45, Mustang GT350 55th Anniversary | Shelby | GL-AC11-28040-A | https://modelmatic.uk/products/1965-shelby-gt350r-45-mustang-gt350-55th-anniversary |
| 30187 | 1975 Dodge Coronet, Hazzard County Sheriff | Dodge | GL-HB-30187 | https://modelmatic.uk/products/1975-dodge-coronet-hazzard-county-sheriff |
| 30181 | 1972 AMC Matador, Matador Cab 'Fare-Master' | AMC | GL-HB-30181 | https://modelmatic.uk/products/1972-amc-matador-matador-cab-fare-master |
| 30174 | 1975 Plymouth Fury, Atlanta, Georgia Police | Plymouth | GL-HB-30174 | https://modelmatic.uk/products/1975-plymouth-fury-atlanta-georgia-police |
| 30158 | 1957 Plymouth Belvedere, Desert Gold and Sand Dune White, Tulsa, Oklahoma "Tulsarama" 2007 Underground Vault Unearthing | Plymouth | GL-HB-30158 | https://modelmatic.uk/products/1957-plymouth-belvedere-desert-gold-and-sand-dune-white-tulsa-oklahoma-tulsarama-2007-underground-vault-unearthing |
| 30157 | 1957 Plymouth Belvedere, Desert Gold and Sand Dune White, Tulsa, Oklahoma "Tulsarama" 1957 Underground Vault | Plymouth | GL-HB-30157 | https://modelmatic.uk/products/1957-plymouth-belvedere-desert-gold-and-sand-dune-white-tulsa-oklahoma-tulsarama-1957-underground-vault |
| 30152 | 1977 Dodge Monaco, Hatchapee County Sheriff | Dodge | GL-HB-30152 | https://modelmatic.uk/products/1977-dodge-monaco-hatchapee-county-sheriff |
| 47080-D | 2020 Nissan 370Z (Brilliant Silver Metallic) | Nissan | GL-HA01-47080-D | https://modelmatic.uk/products/2020-nissan-370z-brilliant-silver-metallic |
| 47080-C | 1988 Ford Mustang GT (Medium Scarlet and Silver) | Ford | GL-HA01-47080-C | https://modelmatic.uk/products/1988-ford-mustang-gt-medium-scarlet-and-silver |
| 47080-B | 1982 Volkswagen Golf GTI (Red) | Volkswagen | GL-HA01-47080-B | https://modelmatic.uk/products/1982-volkswagen-golf-gti-red |
| 47080-A | 1965 Austin Mini Cooper S with Roof Rack | MINI | GL-HA01-47080-A | https://modelmatic.uk/products/1965-austin-mini-cooper-s-with-roof-rack |
| 44620-D | NCIS, 1970 Dodge Challenger R/T | Dodge | GL-HW02-44620-D | https://modelmatic.uk/products/ncis-1970-dodge-challenger-r-t |
| 48040-F | Bale Throw Wagon, Weathered | Other | GL-DF04-48040-F | https://modelmatic.uk/products/bale-throw-wagon-weathered |
| 48040-E | 1987 Ford 5610, Kansas Department of Transportation (DOT) | Ford | GL-DF04-48040-E | https://modelmatic.uk/products/1987-ford-5610-kansas-department-of-transportation-dot |
| 48040-D | 1982 Tractor, Red and Black with Front Loader and Dual Rear Wheels | Other | GL-DF04-48040-D | https://modelmatic.uk/products/1982-tractor-red-and-black-with-front-loader-and-dual-rear-wheels |
| 48040-C | 1982 Ford 5610 Tractor with Front Loader, Blue and Black | Ford | GL-DF04-48040-C | https://modelmatic.uk/products/1982-ford-5610-tractor-with-front-loader-blue-and-black |
| 48040-B | 1974 Tractor with Open Cab, Yellow and White | Other | GL-DF04-48040-B | https://modelmatic.uk/products/1974-tractor-with-open-cab-yellow-and-white |
| 48040-A | 1973 Tractor with Closed Cab, Red and White | Other | GL-DF04-48040-A | https://modelmatic.uk/products/1973-tractor-with-closed-cab-red-and-white |
| 46040-F | 2019 Ford F-350 Dually, Fort Lauderdale, Florida Police Department Dive Team | Ford | GL-DD04-46040-F | https://modelmatic.uk/products/2019-ford-f-350-dually-fort-lauderdale-florida-police-department-dive-team |
| 46040-E | 2018 Ram 3500 Dually, Harvest Edition, Brilliant Black and Bright Silver | Dodge | GL-DD04-46040-E | https://modelmatic.uk/products/2018-ram-3500-dually-harvest-edition-brilliant-black-and-bright-silver |
| 46040-D | 2018 Chevrolet Silverado 3500 Dually Wrecker | Chevrolet | GL-DD04-46040-D | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-wrecker |
| 46040-C | 2017 Ram 3500 Dually, MOPAR Off-Road Edition | Dodge | GL-DD04-46040-C | https://modelmatic.uk/products/2017-ram-3500-dually-mopar-off-road-edition |
| 46040-B | 2017 Chevrolet Silverado 3500 Dually Dump Truck, Orange and Black | Chevrolet | GL-DD04-46040-B | https://modelmatic.uk/products/2017-chevrolet-silverado-3500-dually-dump-truck-orange-and-black |
| 46040-A | 2016 Chevrolet Silverado 3500 Dually Crane Truck, White | Chevrolet | GL-DD04-46040-A | https://modelmatic.uk/products/2016-chevrolet-silverado-3500-dually-crane-truck-white |
| 45100-C | 2019 Mack LR Refuse Truck, White and Red | Mack | GL-SD10-45100-C | https://modelmatic.uk/products/2019-mack-lr-refuse-truck-white-and-red |
| 45100-B | 2019 Mack Anthem Truck Cab, Cobalt Blue | Mack | GL-SD10-45100-B | https://modelmatic.uk/products/2019-mack-anthem-truck-cab-cobalt-blue |
| 45100-A | 2018 International WorkStar Tanker Truck, Union 76 | International | GL-SD10-45100-A | https://modelmatic.uk/products/2018-international-workstar-tanker-truck-union-76 |
| 37200-E | 1970 Dodge Challenger R/T Convertible (Lot #1015.00) | Dodge | GL-BJ05-37200-E | https://modelmatic.uk/products/1970-dodge-challenger-r-t-convertible-lot-1015-00 |
| 37200-D | 1970 Chevrolet Chevelle LS6 (Lot #1075) | Chevrolet | GL-BJ05-37200-D | https://modelmatic.uk/products/1970-chevrolet-chevelle-ls6-lot-1075 |
| 37200-C | 1968 Chevrolet COPO Nova SS (Lot #1268) | Chevrolet | GL-BJ05-37200-C | https://modelmatic.uk/products/1968-chevrolet-copo-nova-ss-lot-1268 |
| 37200-B | 1958 Plymouth Fury ‘Christine’ (Lot #2006) | Plymouth | GL-BJ05-37200-B | https://modelmatic.uk/products/1958-plymouth-fury-christine-lot-2006 |
| 37200-A | 1955 Chevrolet Nomad (Lot #935.1) | Chevrolet | GL-BJ05-37200-A | https://modelmatic.uk/products/1955-chevrolet-nomad-lot-935-1 |
| 35160-F | 2019 Nissan Titan XD Pro-4X, Pearl White | Nissan | GL-BC07-35160-F | https://modelmatic.uk/products/2019-nissan-titan-xd-pro-4x-pearl-white |
| 35160-E | 1994 Ford F-150 XLT with Camper Shell, Red and White | Ford | GL-BC07-35160-E | https://modelmatic.uk/products/1994-ford-f-150-xlt-with-camper-shell-red-and-white |
| 35160-D | 1990 GMC Jimmy, STP | GMC | GL-BC07-35160-D | https://modelmatic.uk/products/1990-gmc-jimmy-stp |
| 35160-C | 1979 Volkswagen Type 2 Crew Cab Pick-Up "Doka", Turtle Wax | Volkswagen | GL-BC07-35160-C | https://modelmatic.uk/products/1979-volkswagen-type-2-crew-cab-pick-up-doka-turtle-wax |
| 35160-B | 1973 Ford F100 with Drop in Tow Hook | Ford | GL-BC07-35160-B | https://modelmatic.uk/products/1973-ford-f100-with-drop-in-tow-hook |
| 35160-A | 1970 Ford Club Wagon, Chevron Service & Repair Courtesy Shuttle | Ford | GL-BC07-35160-A | https://modelmatic.uk/products/1970-ford-club-wagon-chevron-service-repair-courtesy-shuttle |
| 39040-F | 1972 Chevrolet Corvette, BFGoodrich Red, White and Blue | Chevrolet | GL-DM01-39040-F | https://modelmatic.uk/products/1972-chevrolet-corvette-bfgoodrich-red-white-and-blue |
| 39040-E | 1970 Chevrolet Camaro Test Car | Chevrolet | GL-DM01-39040-E | https://modelmatic.uk/products/1970-chevrolet-camaro-test-car |
| 39040-D | Stuart Adams' 1969 Chevrolet Camaro 'TUX' | Chevrolet | GL-DM01-39040-D | https://modelmatic.uk/products/stuart-adams-1969-chevrolet-camaro-tux |
| 39040-C | Mo’s 1969 Dodge Charger 'MAY/HEM' | Dodge | GL-DM01-39040-C | https://modelmatic.uk/products/mo-s-1969-dodge-charger-may-hem |
| 39040-B | 1984 Chevrolet Monte SS Test Car | Chevrolet | GL-DM01-39040-B | https://modelmatic.uk/products/1984-chevrolet-monte-ss-test-car |
| 39040-A | 1966 Ford Mustang Fastback | Ford | GL-DM01-39040-A | https://modelmatic.uk/products/1966-ford-mustang-fastback |
| 32200-D | Greenlight Hitch & Tow, 2019 Chevrolet Silverado Shell Oil and Small Shell Oil Cargo Trailer | Chevrolet | GL-HT20-32200-D | https://modelmatic.uk/products/2019-chevrolet-silverado-shell-oil-and-small-shell-oil-cargo-trailer |
| 32200-C | Greenlight Hitch & Tow, 1986 GMC Sierra Classic 2500 with Flatbed Trailer | GMC | GL-HT20-32200-C | https://modelmatic.uk/products/1986-gmc-sierra-classic-2500-with-flatbed-trailer |
| 32200-B | Greenlight Hitch & Tow, 1972 Ford Club Wagon Gulf Oil with Enclosed Car Hauler | Ford | GL-HT20-32200-B | https://modelmatic.uk/products/1972-ford-club-wagon-gulf-oil-with-enclosed-car-hauler |
| 32200-A | Greenlight Hitch & Tow, 1972 Ford F-100 and Utility Trailer with 1920 Indian Scout Motorcycle | Ford | GL-HT20-32200-A | https://modelmatic.uk/products/1972-ford-f-100-and-utility-trailer-with-1920-indian-scout-motorcycle |
| 30170 | 1970 Ford Club Wagon, Board of Education | Ford | GL-HB-30170 | https://modelmatic.uk/products/1970-ford-club-wagon-board-of-education |
| 30168 | 2017 Ford GT '66 Heritage Edition #2 (Barrett-Jackson) | Ford | GL-HB-30168 | https://modelmatic.uk/products/2017-ford-gt-66-heritage-edition-2-barrett-jackson |
| 30150 | 1978 Pontiac Firebird "Macho Trans Am" #87 of 204 by Mecham Design (White and Blue) | Pontiac | GL-HB-30150 | https://modelmatic.uk/products/1978-pontiac-firebird-macho-trans-am-87-of-204-by-mecham-design-white-and-blue |
| 30149 | 1978 Pontiac Firebird "Macho Trans Am" #104 of 204 by Mecham Design (Black and Red) | Pontiac | GL-HB-30149 | https://modelmatic.uk/products/1978-pontiac-firebird-macho-trans-am-104-of-204-by-mecham-design-black-and-red |
| 30188 | 1975 Dodge Coronet, Choctaw County Sheriff | Dodge | GL-HB-30188 | https://modelmatic.uk/products/1975-dodge-coronet-choctaw-county-sheriff |
| 51243 | 2017 Chevrolet Silverado with Aerovault Trailer (Gulf Oil) | Chevrolet | GL-MJ-51243 | https://modelmatic.uk/products/2017-chevrolet-silverado-with-aerovault-trailer |
| 51288 | 1974 Ford F-250 Monster Truck (Gulf Oil) | Ford | GL-MJ-51288 | https://modelmatic.uk/products/1974-ford-f-250-monster-truck-gulf-oil |
| 47080-E | 1996 Ford Escort RS Cosworth 1998 WRC #7 Rally Car | Ford | GL-HA01-47080-E | https://modelmatic.uk/products/hot-hatches-series-1-1996-ford-escort-rs-cosworth-1998-wrc-7-rally-car |
| 54030-F | 1970 Checker Motors Marathon A11 GPK Taxi Co, Unaware Aaron | Other | GL-GP02-54030-F | https://modelmatic.uk/products/1970-checker-motors-marathon-a11-gpk-taxi-co-unaware-aaron |
| 54030-E | 1977 Dodge Royal Monaco, Travellin’ Travis | Dodge | GL-GP02-54030-E | https://modelmatic.uk/products/1977-dodge-royal-monaco-travellin-travis |
| 54030-D | 1970 Jeep CJ-5, Frye Day | Jeep | GL-GP02-54030-D | https://modelmatic.uk/products/1970-jeep-cj-5-frye-day |
| 54030-C | 1965 Nissan Patrol, Hitchhike Mike | Nissan | GL-GP02-54030-C | https://modelmatic.uk/products/1965-nissan-patrol-hitchhike-mike |
| 54030-B | 1964 Volkswagen Samba Bus, Hippie Skippy | Volkswagen | GL-GP02-54030-B | https://modelmatic.uk/products/1964-volkswagen-samba-bus-hippie-skippy |
| 54030-A | 1955 Chevrolet Bel Air with Flames, Greaser Greg | Chevrolet | GL-GP02-54030-A | https://modelmatic.uk/products/1955-chevrolet-bel-air-with-flames-greaser-greg |
| 44855-F | Starsky and Hutch, 1976 Ford Gran Torino (Dirty Version) | Ford | GL-HWSP-44855-F | https://modelmatic.uk/products/starsky-and-hutch-1976-ford-gran-torino-dirty-version |
| 44855-E | Starsky and Hutch, 1974 Ford Ranchero | Ford | GL-HWSP-44855-E | https://modelmatic.uk/products/starsky-and-hutch-1974-ford-ranchero |
| 44855-D | Starsky and Hutch, 1968 Chevrolet C-10 | Chevrolet | GL-HWSP-44855-D | https://modelmatic.uk/products/starsky-and-hutch-1968-chevrolet-c-10 |
| 44855-C | Starsky and Hutch, 1968 Checker Taxi, Metro Cab Co. | Other | GL-HWSP-44855-C | https://modelmatic.uk/products/starsky-and-hutch-1968-checker-taxi-metro-cab-co |
| 44855-B | Starsky and Hutch, 1966 Ford Mustang Fastback | Ford | GL-HWSP-44855-B | https://modelmatic.uk/products/starsky-and-hutch-1966-ford-mustang-fastback |
| 44855-A | Starsky and Hutch, 1955 Chevrolet Nomad | Chevrolet | GL-HWSP-44855-A | https://modelmatic.uk/products/starsky-and-hutch-1955-chevrolet-nomad |
| 48030-F | 1985 Ford 5610 Tractor City of Houston, Texas, White and Black | Ford | GL-DF03-48030-F | https://modelmatic.uk/products/1985-ford-5610-tractor-city-of-houston-texas-white-and-black |
| 48030-E | 1982 Tractor with 4-Post ROPS, Red and Black | Other | GL-DF03-48030-E | https://modelmatic.uk/products/1982-tractor-with-4-post-rops-red-and-black |
| 48030-D | 1974 Tractor with Cab, Yellow and White | Other | GL-DF03-48030-D | https://modelmatic.uk/products/1974-tractor-with-cab-yellow-and-white |
| 48030-C | 1973 Tractor, Red | Other | GL-DF03-48030-C | https://modelmatic.uk/products/1973-tractor-red |
| 48030-B | 1972 Tractor with Dual Rear Wheels, White and Green | Other | GL-DF03-48030-B | https://modelmatic.uk/products/1972-tractor-with-dual-rear-wheels-white-and-green |
| 48030-A | 1947 Ford 8N Tractor with Canopy, White and Red | Ford | GL-DF03-48030-A | https://modelmatic.uk/products/1947-ford-8n-tractor-with-canopy-white-and-red |
| 48020-F | Bale Throw Wagon, Blue | Other | GL-DF02-48020-F | https://modelmatic.uk/products/bale-throw-wagon-blue |
| 48020-E | 1982 Tractor, Red and Black with Dual Rear Wheels | Other | GL-DF02-48020-E | https://modelmatic.uk/products/1982-tractor-red-and-black-with-dual-rear-wheels |
| 48020-D | 986 Ford 5610 Tractor, Yellow and Blue Ohio Department of Transportation (DOT) | Ford | GL-DF02-48020-D | https://modelmatic.uk/products/986-ford-5610-tractor-yellow-and-blue-ohio-department-of-transportation-dot |
| 48020-C | 1984 Ford 5610 Tractor, Blue and Black with Enclosed Cab | Ford | GL-DF02-48020-C | https://modelmatic.uk/products/1984-ford-5610-tractor-blue-and-black-with-enclosed-cab |
| 48020-B | 1949 Ford 8N Tractor, Grey with Cab | Ford | GL-DF02-48020-B | https://modelmatic.uk/products/1949-ford-8n-tractor-grey-with-cab |
| 48020-A | 1948 Ford 8N Tractor, White and Red "Weathered" | Ford | GL-DF02-48020-A | https://modelmatic.uk/products/1948-ford-8n-tractor-white-and-red-weathered |
| 30156 | 1976 Plymouth Fury, Hazzard County Road Rally #86 | Plymouth | GL-HB-30156 | https://modelmatic.uk/products/1976-plymouth-fury-hazzard-county-road-rally-86 |
| 31090-C | 2019 Nissan Titan XD Pro-4X and 2019 Nissan 370Z BRE #46 (Brock Racing Enterprises) with Aerovault MKII Trailer | Nissan | GL-RHT02-31090-C | https://modelmatic.uk/products/2019-nissan-titan-xd-pro-4x-and-2019-nissan-370z-bre-46-brock-racing-enterprises-with-aerovault-mkii-trailer |
| 31090-B | 2019 Ford F-350 Dually and 2019 Ford Shelby GT350R Gulf Oil with Enclosed Gulf Oil Car Hauler | Shelby | GL-RHT02-31090-B | https://modelmatic.uk/products/2019-ford-f-350-dually-and-2019-ford-shelby-gt350r-gulf-oil-with-enclosed-gulf-oil-car-hauler |
| 31090-A | 1967 Ford F-100 and 1967 Mercury Cougar Dan Gurney #98 on Flatbed Trailer | Mercury | GL-RHT02-31090-A | https://modelmatic.uk/products/1967-ford-f-100-and-1967-mercury-cougar-dan-gurney-98-on-flatbed-trailer |
| 47060-F | 2020 Nissan 370Z Coupe 50th Anniversary, White and Red | Nissan | GL-TT08-47060-F | https://modelmatic.uk/products/2020-nissan-370z-coupe-50th-anniversary-white-and-red |
| 47060-E | 2020 Nissan 370Z Coupe, Deep Blue Pearl | Nissan | GL-TT08-47060-E | https://modelmatic.uk/products/2020-nissan-370z-coupe-deep-blue-pearl |
| 47060-D | 2019 Nissan Titan XD Pro-4X, Midnight Pine Metallic | Nissan | GL-TT08-47060-D | https://modelmatic.uk/products/2019-nissan-titan-xd-pro-4x-midnight-pine-metallic |
| 47060-C | 2001 Nissan Skyline GT-R (BNR34), Gulf Oil | Nissan | GL-TT08-47060-C | https://modelmatic.uk/products/2001-nissan-skyline-gt-r-bnr34-gulf-oil |
| 47060-B | 1972 Datsun 510 4-Door Sedan, White | Datsun | GL-TT08-47060-B | https://modelmatic.uk/products/1972-datsun-510-4-door-sedan-white |
| 47060-A | 1966 Nissan Patrol, Gulf Oil | Nissan | GL-TT08-47060-A | https://modelmatic.uk/products/1966-nissan-patrol-gulf-oil |
| 30141 | 1975 Plymouth Fury, Chickasaw County Sheriff | Plymouth | GL-HB-30141 | https://modelmatic.uk/products/1975-plymouth-fury-chickasaw-county-sheriff |
| 30155 | 1968 Ford Club Wagon School Bus | Ford | GL-HB-30155 | https://modelmatic.uk/products/1968-ford-club-wagon-school-bus |
| 30151 | 1975 Plymouth Fury, Osage County Sheriff | Plymouth | GL-HB-30151 | https://modelmatic.uk/products/1975-plymouth-fury-osage-county-sheriff |
| 30147 | 1979 Pontiac Firebird "Fire Am" by Very Special Equipment (VSE), Red with Hood Bird | Pontiac | GL-HB-30147 | https://modelmatic.uk/products/1979-pontiac-firebird-fire-am-by-very-special-equipment-vse-red-with-hood-bird |
| 30120 | 1965 Ford T5, White | Ford | GL-HB-30120 | https://modelmatic.uk/products/1965-ford-t5-white |
| 33180-C | 2019 Highway Patrol Step Van, New York City Police Dept (NYPD) | Other | GL-HD18-33180-C | https://modelmatic.uk/products/2019-highway-patrol-step-van-new-york-city-police-dept-nypd |
| 33180-B | 2013 International Durastar Box Van, Yellow with Silver Trim | International | GL-HD18-33180-B | https://modelmatic.uk/products/2013-international-durastar-box-van-yellow-with-silver-trim |
| 33180-A | 1967 Chevrolet C-30 Ramp Truck Gulf Oil with 1967 Chevrolet Camaro Gulf Oil #6 | Chevrolet | GL-HD18-33180-A | https://modelmatic.uk/products/1967-chevrolet-c-30-ramp-truck-gulf-oil-with-1967-chevrolet-camaro-gulf-oil-6 |
| 44880-F | Ace Ventura: When Nature Calls, 1967 Jeep Jeepster Convertible | Jeep | GL-HW28-44880-F | https://modelmatic.uk/products/ace-ventura-when-nature-calls-1967-jeep-jeepster-convertible |
| 44880-E | Ace Ventura: Pet Detective, 1989 Chevrolet Blazer | Chevrolet | GL-HW28-44880-E | https://modelmatic.uk/products/ace-ventura-pet-detective-1989-chevrolet-blazer |
| 44880-D | Hunter, 1969 Chevrolet Nova Police | Chevrolet | GL-HW28-44880-D | https://modelmatic.uk/products/hunter-1969-chevrolet-nova-police |
| 46030-F | 2019 Ford F-350 Dually, Stone Gray | Ford | GL-DD03-46030-F | https://modelmatic.uk/products/2019-ford-f-350-dually-stone-gray |
| 46030-E | 2019 Ford F-350 Dually, Florida Highway Patrol State Trooper | Ford | GL-DD03-46030-E | https://modelmatic.uk/products/2019-ford-f-350-dually-florida-highway-patrol-state-trooper |
| 46030-D | 2018 Ram Harvest Edition Dually, New Holland Blue | Dodge | GL-DD03-46030-D | https://modelmatic.uk/products/2018-ram-harvest-edition-dually-new-holland-blue |
| 46030-C | 2018 Ram 3500 Dually Service Bed with Ladder Rack, Aluminum Service Body | Dodge | GL-DD03-46030-C | https://modelmatic.uk/products/2018-ram-3500-dually-service-bed-with-ladder-rack-aluminum-service-body |
| 46030-B | 2018 Chevrolet Silverado 3500 Dually, U.S. Customs and Border Protection Border Patrol | Chevrolet | GL-DD03-46030-B | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-u-s-customs-and-border-protection-border-patrol |
| 46030-A | 2018 Chevrolet Silverado 3500 Dually Service Bed with Snow Plow | Chevrolet | GL-DD03-46030-A | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-service-bed-with-snow-plow |
| 45090-C | 2019 Mack Granite Dump Truck, Bronze and Black | Mack | GL-SD09-45090-C | https://modelmatic.uk/products/2019-mack-granite-dump-truck-bronze-and-black |
| 45090-B | 2019 Mack Granite Concrete Mixer, Mack Fleet Management Services Show | Mack | GL-SD09-45090-B | https://modelmatic.uk/products/2019-mack-granite-concrete-mixer-mack-fleet-management-services-show |
| 45090-A | 2018 International WorkStar Tanker Truck, New York City Police Dept (NYPD) Aviation Unit | International | GL-SD09-45090-A | https://modelmatic.uk/products/2018-international-workstar-tanker-truck-new-york-city-police-dept-nypd-aviation-unit |
| 97080-F | 2015 Jeep Wrangler Unlimited Rubicon Hard Rock with Backpacker | Jeep | GL-HS08-97080-F | https://modelmatic.uk/products/2015-jeep-wrangler-unlimited-rubicon-hard-rock-with-backpacker |
| 97080-E | 1986 Chevrolet K5 Blazer with Spare Tyres | Chevrolet | GL-HS08-97080-E | https://modelmatic.uk/products/1986-chevrolet-k5-blazer-with-spare-tires |
| 97080-D | 1984 GMC 2500 High Sierra with Vintage Gas Pump | GMC | GL-HS08-97080-D | https://modelmatic.uk/products/1984-gmc-2500-high-sierra-with-vintage-gas-pump |
| 97080-C | 1976 Dodge Coronet with Woman in Dress | Dodge | GL-HS08-97080-C | https://modelmatic.uk/products/1976-dodge-coronet-with-woman-in-dress |
| 97080-B | 1975 Volkswagen Rabbit Widebody with Race Car Driver | Volkswagen | GL-HS08-97080-B | https://modelmatic.uk/products/1975-volkswagen-rabbit-widebody-with-race-car-driver |
| 97080-A | 1973 Ford Ranchero Squire with Surfboards | Ford | GL-HS08-97080-A | https://modelmatic.uk/products/1973-ford-ranchero-squire-with-surfboards |
| 29980-F | Classic Volkswagen Beetle, Trollveggen, Norway Polis | Volkswagen | GL-VD10-29980-F | https://modelmatic.uk/products/classic-volkswagen-beetle-trollveggen-norway-polis |
| 29980-E | 1976 Volkswagen T2 Type 2 Double Cab Pick-Up with Canopy, Volkswagen Road Service | Volkswagen | GL-VD10-29980-E | https://modelmatic.uk/products/1976-volkswagen-t2-type-2-double-cab-pick-up-with-canopy-volkswagen-road-service |
| 29980-D | 1975 Volkswagen Rabbit, Rallye Green | Volkswagen | GL-VD10-29980-D | https://modelmatic.uk/products/1975-volkswagen-rabbit-rallye-green |
| 29980-C | 1974 Volkswagen Golf, #9 Gulf Oil | Volkswagen | GL-VD10-29980-C | https://modelmatic.uk/products/1974-volkswagen-golf-9-gulf-oil |
| 29980-B | 1973 Volkswagen Type 2 Westfalia Campmobile, Union 76 | Volkswagen | GL-VD10-29980-B | https://modelmatic.uk/products/1973-volkswagen-type-2-westfalia-campmobile-union-76 |
| 29980-A | 1971 Volkswagen Type 2 Panel Van, VW Technical Support Vehicle | Volkswagen | GL-VD10-29980-A | https://modelmatic.uk/products/1971-volkswagen-type-2-panel-van-vw-technical-support-vehicle |
| 49060-E | Godzilla, 1974 Ford F-250 Monster Truck | Ford | GL-KC06-49060-E | https://modelmatic.uk/products/godzilla-1974-ford-f-250-monster-truck |
| 49060-D | Taurus, 1986 Chevrolet K20 Monster Truck | Chevrolet | GL-KC06-49060-D | https://modelmatic.uk/products/taurus-1986-chevrolet-k20-monster-truck |
| 49060-C | Bear Foot, 1985 GMC High Sierra 2500 Monster Truck | GMC | GL-KC06-49060-C | https://modelmatic.uk/products/bear-foot-1985-gmc-high-sierra-2500-monster-truck |
| 49060-B | King Kong, 1975 Ford F-250 (Original Blue) Monster Truck | Ford | GL-KC06-49060-B | https://modelmatic.uk/products/king-kong-1975-ford-f-250-original-blue-monster-truck |
| 49060-A | Rocket, 1972 Chevrolet K-10 Monster Truck | Chevrolet | GL-KC06-49060-A | https://modelmatic.uk/products/rocket-1972-chevrolet-k-10-monster-truck |
| 39030-F | 1986 Chevrolet Caprice Brougham “The Uncompromised American Classic” | Chevrolet | GL-VA02-39030-F | https://modelmatic.uk/products/1986-chevrolet-caprice-brougham-the-uncompromised-american-classic |
| 39030-E | 1977 Jeep CJ-5 Golden Eagle “The Golden Eagle Comes to Jeep Country” | Jeep | GL-VA02-39030-E | https://modelmatic.uk/products/1977-jeep-cj-5-golden-eagle-the-golden-eagle-comes-to-jeep-country |
| 39030-D | 1970 Chevrolet Monte Carlo “A Group Picture of all the Cars in Monte Carlo’s Field” | Chevrolet | GL-VA02-39030-D | https://modelmatic.uk/products/1970-chevrolet-monte-carlo-a-group-picture-of-all-the-cars-in-monte-carlo-s-field |
| 39030-C | 1968 Ford Club Wagon “Maybe Your Second Car Should Be More Than Just Another First Car” | Ford | GL-VA02-39030-C | https://modelmatic.uk/products/1968-ford-club-wagon-maybe-your-second-car-should-be-more-than-just-another-first-car |
| 39030-B | 1967 Mercury Cougar "Mercury Cougar Dan Gurney Special" | Mercury | GL-VA02-39030-B | https://modelmatic.uk/products/1967-mercury-cougar-mercury-cougar-dan-gurney-special |
| 39030-A | 1953 Studebaker Commander “Exciting New 1953 Studebaker Receives Fashion Academy Award!” | Other | GL-VA02-39030-A | https://modelmatic.uk/products/1953-studebaker-commander-exciting-new-1953-studebaker-receives-fashion-academy-award |
| 34070-C | 1971 Airstream Double-Axle Land Yacht Safari with Awning | Other | GL-HH07-34070-C | https://modelmatic.uk/products/1971-airstream-double-axle-land-yacht-safari-with-awning |
| 41100-F | 2018 Ram 2500, Goodyear Commercial Tire & Service Centers | Dodge | GL-RE10-41100-F | https://modelmatic.uk/products/2018-ram-2500-goodyear-commercial-tire-service-centers |
| 41100-E | 2014 Jeep Wrangler Unlimited, Falken Tires | Jeep | GL-RE10-41100-E | https://modelmatic.uk/products/2014-jeep-wrangler-unlimited-falken-tires |
| 41100-D | 1976 Volkswagen T2 Type 2 Double Cab Pick-Up, STP "The Racer's Edge" | Volkswagen | GL-RE10-41100-D | https://modelmatic.uk/products/1976-volkswagen-t2-type-2-double-cab-pick-up-stp-the-racers-edge |
| 41100-C | 1968 Ford F-100, Union 76 Auto Service | Ford | GL-RE10-41100-C | https://modelmatic.uk/products/1968-ford-f-100-union-76-auto-service |
| 41100-B | 1968 Ford Club Wagon, Gulf Oil | Ford | GL-RE10-41100-B | https://modelmatic.uk/products/1968-ford-club-wagon-gulf-oil |
| 41100-A | 1939 Chevrolet Panel Truck, Phillips 66 Phillips Petroleum Co. Geological Dept. | Chevrolet | GL-RE10-41100-A | https://modelmatic.uk/products/1939-chevrolet-panel-truck-phillips-66-phillips-petroleum-co-geological-dept |
| 28020-F | 2020 Nissan 370Z Coupe 50th Anniversary, Silver and Black | Nissan | GL-AC10-28020-F | https://modelmatic.uk/products/2020-nissan-370z-coupe-50th-anniversary-silver-and-black |
| 28020-E | 1966 Kaiser Jeep Jeepster Commando, Moab Utah 2017 50th Anniversary | Jeep | GL-AC10-28020-E | https://modelmatic.uk/products/1966-kaiser-jeep-jeepster-commando-moab-utah-2017-50th-anniversary |
| 28020-D | 1992 Ford F-150, 75th Anniversary of Ford Trucks | Ford | GL-AC10-28020-D | https://modelmatic.uk/products/1992-ford-f-150-75th-anniversary-of-ford-trucks |
| 28020-C | 1989 Chevrolet Caprice Police, California Highway Patrol 90th Anniversary | Chevrolet | GL-AC10-28020-C | https://modelmatic.uk/products/1989-chevrolet-caprice-police-california-highway-patrol-90th-anniversary |
| 28020-B | 1985 GMC K-2500, BFGoodrich 150th Anniversary | GMC | GL-AC10-28020-B | https://modelmatic.uk/products/1985-gmc-k-2500-bfgoodrich-150th-anniversary |
| 28020-A | 1949 Volkswagen Type 1 Split Window Beetle, First Beetle Landing in USA 70th Anniversary | Volkswagen | GL-AC10-28020-A | https://modelmatic.uk/products/1949-volkswagen-type-1-split-window-beetle-first-beetle-landing-in-usa-70th-anniversary |
| 28010-F | 2020 Ford Police Interceptor Utility Black Bandit Police | Ford | GL-BB22-28010-F | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-black-bandit-police |
| 28010-E | 2017 Jeep Wrangler Unlimited | Jeep | GL-BB22-28010-E | https://modelmatic.uk/products/2017-jeep-wrangler-unlimited |
| 28010-D | 1980 Chevrolet Caprice Black Bandit Police | Chevrolet | GL-BB22-28010-D | https://modelmatic.uk/products/1980-chevrolet-caprice-black-bandit-police |
| 28010-C | 1976 Volkswagen Golf Mk1 | Volkswagen | GL-BB22-28010-C | https://modelmatic.uk/products/1976-volkswagen-golf-mk1 |
| 28010-B | 1972 Ford Ranchero | Ford | GL-BB22-28010-B | https://modelmatic.uk/products/1972-ford-ranchero |
| 28010-A | 1970 Datsun 510 4-Door Sedan | Datsun | GL-BB22-28010-A | https://modelmatic.uk/products/1970-datsun-510-4-door-sedan |
| 30136 | Mecum Auctions Collector Cars, Unrestored Bullitt 1968 Ford Mustang GT Fastback, Kissimmee 2020 | Ford | GL-HB-30136 | https://modelmatic.uk/products/mecum-auctions-collector-cars-unrestored-bullitt-1968-ford-mustang-gt-fastback-kissimmee-2020 |
| 30132 | 1975 Volkswagen Golf Mk1, Caltex with Techron | Volkswagen | GL-HB-30132 | https://modelmatic.uk/products/1975-volkswagen-golf-mk1-caltex-with-techron |
| 30131 | 2018 Dodge Durango SRT, Limited Edition MOPAR '18, Octane Red | Dodge | GL-HB-30131 | https://modelmatic.uk/products/2018-dodge-durango-srt-limited-edition-mopar-18-octane-red |
| 30130 | 2018 Dodge Durango SRT, Limited Edition MOPAR '18, Blue Pearl Coat | Dodge | GL-HB-30130 | https://modelmatic.uk/products/2018-dodge-durango-srt-limited-edition-mopar-18-blue-pearl-coat |
| 30129 | 1969 Ford Club Wagon, Global Airlines | Ford | GL-HB-30129 | https://modelmatic.uk/products/1969-ford-club-wagon-global-airlines |
| 30123 | 1966 Shelby Mustang GT350H #92 BP, Black with Gold Stripes | Shelby | GL-HB-30123 | https://modelmatic.uk/products/1966-shelby-mustang-gt350h-92-bp-black-with-gold-stripes |
| 30122 | 1988 Ford LTD Crown Victoria Wagon, Yellow Cab of Coronado, California | Ford | GL-HB-30122 | https://modelmatic.uk/products/1988-ford-ltd-crown-victoria-wagon-yellow-cab-of-coronado-california |
| 30099 | 1977 Volkswagen Rabbit, The Champagne Edition | Volkswagen | GL-HB-30099 | https://modelmatic.uk/products/1977-volkswagen-rabbit-the-champagne-edition |
| 30113 | 1967 Ford Mustang Coupe "Ski Country Special", Loveland Green | Ford | GL-HB-30113 | https://modelmatic.uk/products/1967-ford-mustang-coupe-ski-country-special-loveland-green |
| 30100 | 1989 Chevrolet Caprice, New York City Transit Police Department | Chevrolet | GL-HB-30100 | https://modelmatic.uk/products/1989-chevrolet-caprice-new-york-city-transit-police-department |
| 30092 | 2006 Ford Crown Victoria New York City Taxi and Limousine Commission | Ford | GL-HB-30092 | https://modelmatic.uk/products/2006-ford-crown-victoria-new-york-city-taxi-and-limousine-commission |
| 35150-F | 2019 Chevrolet Silverado LT Trail Boss, Red Hot | Chevrolet | GL-AT09-35150-F | https://modelmatic.uk/products/2019-chevrolet-silverado-lt-trail-boss-red-hot |
| 35150-E | 2010 Jeep Wrangler Unlimited Mountain Edition, Rescue Green | Jeep | GL-AT09-35150-E | https://modelmatic.uk/products/2010-jeep-wrangler-unlimited-mountain-edition-rescue-green |
| 35150-D | 1992 Ford F-150 4x4, Raven Black with Silver Stripes | Ford | GL-AT09-35150-D | https://modelmatic.uk/products/1992-ford-f-150-4x4-raven-black-with-silver-stripes |
| 35150-C | 1987 GMC High Sierra, Colonial Yellow and Black | GMC | GL-AT09-35150-C | https://modelmatic.uk/products/1987-gmc-high-sierra-colonial-yellow-and-black |
| 35150-B | 1981 Chevrolet K5 Blazer, Burnt Orange Metallic and Frost White | Chevrolet | GL-AT09-35150-B | https://modelmatic.uk/products/1981-chevrolet-k5-blazer-burnt-orange-metallic-and-frost-white |
| 35150-A | 1968 Nissan Patrol, Mt. Fuji Blue | Nissan | GL-AT09-35150-A | https://modelmatic.uk/products/1968-nissan-patrol-mt-fuji-blue |
| 13260-F | #282 Classic Volkswagen Beetle (La Carrera Panamericana 1996) | Volkswagen | GL-CP02-13260-F | https://modelmatic.uk/products/282-classic-volkswagen-beetle-la-carrera-panamericana-1996 |
| 13260-E | #267 1972 Datsun 510 (La Carrera Panamericana 2010) | Datsun | GL-CP02-13260-E | https://modelmatic.uk/products/267-1972-datsun-510-la-carrera-panamericana-2010 |
| 32190-D | Greenlight Hitch & Tow, 2019 Chevrolet Silverado and Phillips 66 Bayway Refinery Emergency Response Unit Trailer | Chevrolet | GL-HT19-32190-D | https://modelmatic.uk/products/2019-chevrolet-silverado-and-phillips-66-bayway-refinery-emergency-response-unit-trailer |
| 32190-C | Greenlight Hitch & Tow, 2018 Nissan Titan XD Pro-4X and Gooseneck Trailer | Nissan | GL-HT19-32190-C | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-and-gooseneck-trailer |
| 32190-B | Greenlight Hitch & Tow, 2012 Jeep Wrangler Unlimited MOPAR Off-Road Edition and Utility Trailer | Jeep | GL-HT19-32190-B | https://modelmatic.uk/products/2012-jeep-wrangler-unlimited-mopar-off-road-edition-and-utility-trailer |
| 32190-A | Greenlight Hitch & Tow, 1986 Chevrolet M1008 CUCV FDNY (The Official Fire Department City of New York) Haz-Mat Operations and Small Cargo Trailer | Chevrolet | GL-HT19-32190-A | https://modelmatic.uk/products/1986-chevrolet-m1008-cucv-fdny-the-official-fire-department-city-of-new-york-haz-mat-operations-and-small-cargo-trailer |
| 42910-F | 2020 Ford Police Interceptor Utility Show Vehicle | Ford | GL-HP34-42910-F | https://modelmatic.uk/products/2020-ford-police-interceptor-utility-show-vehicle |
| 42910-E | 1995 Ford Crown Victoria Police Interceptor, Ohio Highway Patrol | Ford | GL-HP34-42910-E | https://modelmatic.uk/products/1995-ford-crown-victoria-police-interceptor-ohio-highway-patrol |
| 42910-D | 1980 Volkswagen Rabbit, Greensboro, North Carolina Patrol | Volkswagen | GL-HP34-42910-D | https://modelmatic.uk/products/1980-volkswagen-rabbit-greensboro-north-carolina-patrol |
| 42910-C | 1972 Ford Ranchero, Animal Protection Division of Police County of Henrico, Virginia | Ford | GL-HP34-42910-C | https://modelmatic.uk/products/1972-ford-ranchero-animal-protection-division-of-police-county-of-henrico-virginia |
| 42910-B | 1961 Checker Marathon, City of Chicago Police Department | Other | GL-HP34-42910-B | https://modelmatic.uk/products/1961-checker-marathon-city-of-chicago-police-department |
| 42910-A | 1953 Studebaker Commander Coupe, Indiana State Police | Other | GL-HP34-42910-A | https://modelmatic.uk/products/1953-studebaker-commander-coupe-indiana-state-police |
| 42900-F | 2018 Dodge Durango, Veterans Affairs Police | Dodge | GL-HP33-42900-F | https://modelmatic.uk/products/2018-dodge-durango-veterans-affairs-police |
| 42900-E | 2017 Dodge Charger, Georgia State Patrol | Dodge | GL-HP33-42900-E | https://modelmatic.uk/products/2017-dodge-charger-georgia-state-patrol |
| 42900-D | 1993 Ford Crown Victoria Police Interceptor, New York City Police Dept (NYPD) | Ford | GL-HP33-42900-D | https://modelmatic.uk/products/1993-ford-crown-victoria-police-interceptor-new-york-city-police-dept-nypd |
| 42900-C | 1993 Ford Crown Victoria Police Interceptor, Ford Police Vehicles Show Car | Ford | GL-HP33-42900-C | https://modelmatic.uk/products/1993-ford-crown-victoria-police-interceptor-ford-police-vehicles-show-car |
| 42900-B | 1986 Chevrolet Caprice, Indiana State Police | Chevrolet | GL-HP33-42900-B | https://modelmatic.uk/products/1986-chevrolet-caprice-indiana-state-police |
| 42900-A | 1983 Ford LTD Station Wagon, Massachusetts Capitol Police | Ford | GL-HP33-42900-A | https://modelmatic.uk/products/1983-ford-ltd-station-wagon-massachusetts-capitol-police |
| 44870-F | Graveyard Carz, 1971 Plymouth 'Cuda 340 (Season 2, Phantasm 'Cuda) | Plymouth | GL-HW27-44870-F | https://modelmatic.uk/products/graveyard-carz-1971-plymouth-cuda-340-season-2-phantasm-cuda |
| 44870-E | Gone in Sixty Seconds, 1992 Ford Crown Victoria Police Interceptor, California Highway Patrol | Ford | GL-HW27-44870-E | https://modelmatic.uk/products/gone-in-sixty-seconds-1992-ford-crown-victoria-police-interceptor-california-highway-patrol |
| 44870-C | Christine, Buddy Repperton's 1967 Chevrolet Camaro | Chevrolet | GL-HW27-44870-C | https://modelmatic.uk/products/christine-buddy-reppertons-1967-chevrolet-camaro |
| 44870-B | Starsky and Hutch, 1969 Ford F-100 | Ford | GL-HW27-44870-B | https://modelmatic.uk/products/starsky-and-hutch-1969-ford-f-100 |
| 44870-A | The Texas Chain Saw Massacre, 1972 Ford Club Wagon | Ford | GL-HW27-44870-A | https://modelmatic.uk/products/the-texas-chain-saw-massacre-1972-ford-club-wagon |
| 44880-C | The Italian Job, 1967 Austin Mini Cooper S 1275 MkI (White with Black Leather Straps) | MINI | GL-HW28-44880-C | https://modelmatic.uk/products/the-italian-job-1967-austin-mini-cooper-s-1275-mki-white-with-black-leather-straps |
| 44880-B | The Italian Job, 1967 Austin Mini Cooper S 1275 MkI (Red with Black Leather Straps) | MINI | GL-HW28-44880-B | https://modelmatic.uk/products/the-italian-job-1967-austin-mini-cooper-s-1275-mki-red-with-black-leather-straps |
| 44880-A | The Italian Job, 1967 Austin Mini Cooper S 1275 MkI (Blue with Black Leather Straps) | MINI | GL-HW28-44880-A | https://modelmatic.uk/products/the-italian-job-1967-austin-mini-cooper-s-1275-mki-blue-with-black-leather-straps |
| 39020-F | 1978 Ford Mustang II Cobra II “Cobra Bites Man. Both Live.” | Ford | GL-VA01-39020-F | https://modelmatic.uk/products/1978-ford-mustang-ii-cobra-ii-cobra-bites-man-both-live |
| 39020-E | 1972 Ford Ranchero “New Ford Ranchero…The Pickup Car!” | Ford | GL-VA01-39020-E | https://modelmatic.uk/products/1972-ford-ranchero-new-ford-ranchero-the-pickup-car |
| 39020-D | 1972 AMC Javelin AMX “The Closest You Can Come To Owning The Trans-Am Champion” | AMC | GL-VA01-39020-D | https://modelmatic.uk/products/1972-amc-javelin-amx-the-closest-you-can-come-to-owning-the-trans-am-champion |
| 39020-C | 1970 Plymouth HEMI 'Cuda “Hello, New People. We Have A New Car For You” | Plymouth | GL-VA01-39020-C | https://modelmatic.uk/products/1970-plymouth-hemi-cuda-hello-new-people-we-have-a-new-car-for-you |
| 39020-B | 1969 Datsun 510 4-Door Sedan #90 1969 Mexican 1000 “Datsun Rallys To The Cause” | Datsun | GL-VA01-39020-B | https://modelmatic.uk/products/1969-datsun-510-4-door-sedan-90-1969-mexican-1000-datsun-rallys-to-the-cause |
| 39020-A | 1969 Chevrolet Camaro SS “A Word Or Two To The Competition: You Lose.” | Chevrolet | GL-VA01-39020-A | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-a-word-or-two-to-the-competition-you-lose |
| 47050-F | 2018 Nissan Titan XD Pro-4X, Matte Blue | Nissan | GL-TT07-47050-F | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-matte-blue |
| 47050-E | 2016 Nissan GT-R (R35), Fluorescent Neon Yellow | Nissan | GL-TT07-47050-E | https://modelmatic.uk/products/2016-nissan-gt-r-r35-fluorescent-neon-yellow |
| 47050-D | 1971 Nissan Skyline 2000 GT-R #23 | Nissan | GL-TT07-47050-D | https://modelmatic.uk/products/1971-nissan-skyline-2000-gt-r-23 |
| 47050-C | 1971 Nissan Patrol (60) | Nissan | GL-TT07-47050-C | https://modelmatic.uk/products/1971-nissan-patrol-60 |
| 47050-B | 1970 Datsun 510 4-Door Sedan, Custom Taxi | Datsun | GL-TT07-47050-B | https://modelmatic.uk/products/1970-datsun-510-4-door-sedan-custom-taxi |
| 47050-A | 1969 Datsun 510 4-Door Sedan, #89 Brock Racing Enterprises (BRE) Peter Brock Mexican 1000 Rally | Datsun | GL-TT07-47050-A | https://modelmatic.uk/products/1969-datsun-510-4-door-sedan-89-brock-racing-enterprises-bre-peter-brock-mexican-1000-rally |
| 54020-F | 1977 Dodge B-100 Van | Dodge | GL-NR02-54020-F | https://modelmatic.uk/products/1977-dodge-b-100-van-1 |
| 54020-E | 1972 Volkswagen Type 2 Double Cab Pickup | Volkswagen | GL-NR02-54020-E | https://modelmatic.uk/products/1972-volkswagen-type-2-double-cab-pickup |
| 54020-D | 1957 Plymouth Belvedere with Wreath Accessory | Plymouth | GL-NR02-54020-D | https://modelmatic.uk/products/1957-plymouth-belvedere-with-wreath-accessory |
| 54020-C | 1956 Ford F-100 with Snow Plow | Ford | GL-NR02-54020-C | https://modelmatic.uk/products/1956-ford-f-100-with-snow-plow |
| 54020-B | 1955 Chevrolet Two-Ten Townsman with Christmas Tree Accessory | Chevrolet | GL-NR02-54020-B | https://modelmatic.uk/products/1955-chevrolet-two-ten-townsman-with-christmas-tree-accessory |
| 54020-A | 1939 Chevrolet Panel Truck | Chevrolet | GL-NR02-54020-A | https://modelmatic.uk/products/1939-chevrolet-panel-truck-2 |
| 37190-F | 1972 Checker Marathon 50th Anniversary 1 of 45 Produced (Chicago 2018) | Other | GL-MA04-37190-F | https://modelmatic.uk/products/1972-checker-marathon-50th-anniversary-1-of-45-produced-chicago-2018 |
| 37190-E | 1991 Chevrolet K5 Blazer (Houston 2019) | Chevrolet | GL-MA04-37190-E | https://modelmatic.uk/products/1991-chevrolet-k5-blazer-houston-2019 |
| 37190-D | 1972 Ford Ranchero GT (Las Vegas 2018) | Ford | GL-MA04-37190-D | https://modelmatic.uk/products/1972-ford-ranchero-gt-las-vegas-2018 |
| 37190-C | 1969 Plymouth HEMI GTX (Louisville 2018) | Plymouth | GL-MA04-37190-C | https://modelmatic.uk/products/1969-plymouth-hemi-gtx-louisville-2018 |
| 37190-B | 1968 Ford Icon Bronco (Houston 2019) | Ford | GL-MA04-37190-B | https://modelmatic.uk/products/1968-ford-icon-bronco-houston-2019 |
| 37190-A | 1967 Shelby 427 S/C Cobra Roadster (Indianapolis 2019) | Shelby | GL-MA04-37190-A | https://modelmatic.uk/products/1967-shelby-427-s-c-cobra-roadster-indianapolis-2019 |
| 45080-C | 2019 Mack LR Refuse Truck, New York City Department Of Sanitation (DSNY) | Mack | GL-SD08-45080-C | https://modelmatic.uk/products/2019-mack-lr-refuse-truck-new-york-city-department-of-sanitation-dsny |
| 45080-B | 2019 Mack Granite Cement Mixer, White | Mack | GL-SD08-45080-B | https://modelmatic.uk/products/2019-mack-granite-cement-mixer-white |
| 45080-A | 2018 International WorkStar Tanker Truck, Texaco | International | GL-SD08-45080-A | https://modelmatic.uk/products/2018-international-workstar-tanker-truck-texaco |
| 41090-F | 1983 GMC Jimmy Sierra Classic, BFGoodrich | GMC | GL-RE09-41090-F | https://modelmatic.uk/products/1983-gmc-jimmy-sierra-classic-bfgoodrich |
| 41090-E | 1976 Ford F-100 with Bed Cover, Gulf Oil | Ford | GL-RE09-41090-E | https://modelmatic.uk/products/1976-ford-f-100-with-bed-cover-gulf-oil |
| 41090-D | 1972 Volkswagen Type 2 Panel Van, Turtle Wax | Volkswagen | GL-RE09-41090-D | https://modelmatic.uk/products/1972-volkswagen-type-2-panel-van-turtle-wax |
| 41090-C | 1967 Mercury Cougar, STP "Cougar Country" | Mercury | GL-RE09-41090-C | https://modelmatic.uk/products/1967-mercury-cougar-stp-cougar-country |
| 41090-A | 1957 Plymouth Savoy, Red Crown | Plymouth | GL-RE09-41090-A | https://modelmatic.uk/products/1957-plymouth-savoy-red-crown |
| 46020-F | 2019 Ford F-350 Dually (New York City Police Dept, NYPD) | Ford | GL-DD02-46020-F | https://modelmatic.uk/products/2019-ford-f-350-dually-new-york-city-police-dept-nypd |
| 46020-E | 2019 Ford F-350 Dually (Bigfoot #1 The Original Monster Truck) | Ford | GL-DD02-46020-E | https://modelmatic.uk/products/2019-ford-f-350-dually-bigfoot-1-the-original-monster-truck |
| 46020-D | 2018 Ram 3500 Dually (Harvest Edition) | Dodge | GL-DD02-46020-D | https://modelmatic.uk/products/2018-ram-3500-dually-harvest-edition |
| 46020-C | 2018 Ram 3500 Dually Service Bed with Ladder Rack | Dodge | GL-DD02-46020-C | https://modelmatic.uk/products/2018-ram-3500-dually-service-bed-with-ladder-rack |
| 46020-B | 2018 Chevrolet Silverado 3500 Dually Flatbed (USA-1) | Chevrolet | GL-DD02-46020-B | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-flatbed-usa-1 |
| 46020-A | 2018 Chevrolet Silverado 3500 Dually (FDNY) | Chevrolet | GL-DD02-46020-A | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-fdny |
| 49050-D | Southern Sunshine, 1981 Chevrolet K20 Silverado Monster Truck | Chevrolet | GL-KC05-49050-D | https://modelmatic.uk/products/southern-sunshine-1981-chevrolet-k20-silverado-monster-truck |
| 49050-C | Mudhog, 1979 Ford F-250 Monster Truck | Ford | GL-KC05-49050-C | https://modelmatic.uk/products/mudhog-1979-ford-f-250-monster-truck |
| 49050-B | Truk, 1977 Ford F-250 Monster Truck | Ford | GL-KC05-49050-B | https://modelmatic.uk/products/truk-1977-ford-f-250-monster-truck |
| 49050-A | BFT, 1978 Ford F-350 Monster Truck | Ford | GL-KC05-49050-A | https://modelmatic.uk/products/bft-1978-ford-f-350-monster-truck |
| 31080-C | Home Improvement, 2019 Chevrolet Silverado with 1969 Chevrolet Camaro SS in Enclosed Car Hauler | Chevrolet | GL-HWHT07-31080-C | https://modelmatic.uk/products/home-improvement-2019-chevrolet-silverado-with-1969-chevrolet-camaro-ss-in-enclosed-car-hauler |
| 31080-B | Smokey and the Bandit, 1977 Pontiac LeMans Safari with Sheriff Buford T. Justice's 1977 Pontiac LeMans in Enclosed Car Hauler | Pontiac | GL-HWHT07-31080-B | https://modelmatic.uk/products/smokey-and-the-bandit-1977-pontiac-lemans-safari-with-sheriff-buford-t-justices-1977-pontiac-lemans-in-enclosed-car-hauler |
| 31080-A | Starsky and Hutch, 1976 Ford Ranchero with 1976 Ford Gran Torino on Flatbed Trailer | Ford | GL-HWHT07-31080-A | https://modelmatic.uk/products/starsky-and-hutch-1976-ford-ranchero-with-1976-ford-gran-torino-on-flatbed-trailer |
| 33170-A | 2013 International Durastar Box Van, Indian Motorcycle | International | GL-HD17-33170-A | https://modelmatic.uk/products/2013-international-durastar-box-van-indian-motorcycle |
| 30125 | Volkswagen Type 2 Panel Van, New Year 2020 | Volkswagen | GL-HB-30125 | https://modelmatic.uk/products/volkswagen-type-2-panel-van-new-year-2020 |
| 51230 | 1971 BRE Datsun 510 #35 & #46 (Chrome Edition) | Datsun | GL-MJ-51230 | https://modelmatic.uk/products/1971-bre-datsun-510-35-46-chrome-edition |
| 51259 | Heavy Duty Car Hauler, Brock Racing Enterprises (BRE) | Other | GL-MJ-51259 | https://modelmatic.uk/products/heavy-duty-car-hauler-bre-racing |
| 29970-F | 1980 Mercury Grand Marquis Colony Park (Dark Chamois Metallic with Woodgrain) | Mercury | GL-EW04-29970-F | https://modelmatic.uk/products/1980-mercury-grand-marquis-colony-park-dark-chamois-metallic-with-woodgrain |
| 29970-E | 1976 Pontiac Grand LeMans Safari Wagon (Red) | Pontiac | GL-EW04-29970-E | https://modelmatic.uk/products/1976-pontiac-grand-lemans-safari-wagon-red |
| 29970-D | 1977 Pontiac LeMans Safari Wagon (Glacier Blue Metallic with Woodgrain) | Pontiac | GL-EW04-29970-D | https://modelmatic.uk/products/1977-pontiac-lemans-safari-wagon-glacier-blue-metallic-with-woodgrain |
| 29970-C | 1971 Oldsmobile Vista Cruiser (Palm Green Metallic with Woodgrain) | Oldsmobile | GL-EW04-29970-C | https://modelmatic.uk/products/1971-oldsmobile-vista-cruiser-palm-green-metallic-with-woodgrain |
| 29970-B | 1969 Volkswagen Type 3 Squareback (Dark Green) | Volkswagen | GL-EW04-29970-B | https://modelmatic.uk/products/1969-volkswagen-type-3-squareback-dark-green |
| 29970-A | 1955 Chevrolet Two-Ten Townsman (Sea Mist Green) | Chevrolet | GL-EW04-29970-A | https://modelmatic.uk/products/1955-chevrolet-two-ten-townsman-sea-mist-green |
| 30096 | 2019 Mack Anthem 18 Wheeler Tractor-Trailer, Indian Motorcycle "America's First Motorcycle Company" | Mack | GL-HB-30096 | https://modelmatic.uk/products/2019-mack-anthem-18-wheeler-tractor-trailer-indian-motorcycle-americas-first-motorcycle-company |
| 30090 | 2019 Mack Anthem 18 Wheeler Tractor-Trailer, United States Postal Service (USPS) "We Deliver For You" | Mack | GL-HB-30090 | https://modelmatic.uk/products/2019-mack-anthem-18-wheeler-tractor-trailer-united-states-postal-service-usps-we-deliver-for-you |
| 30089 | 2019 Mack Anthem 18 Wheeler Tractor-Trailer, United Parcel Service (UPS) Freight | Mack | GL-HB-30089 | https://modelmatic.uk/products/2019-mack-anthem-18-wheeler-tractor-trailer-united-parcel-service-ups-freight |
| 44860-E | Speed, Jack Traven's 1970 Ford Bronco | Ford | GL-HW26-44860-E | https://modelmatic.uk/products/speed-jack-travens-1970-ford-bronco |
| 44860-D | Home Improvement, Wilson's 1953 Studebaker Commander Starliner | Other | GL-HW26-44860-D | https://modelmatic.uk/products/home-improvement-wilsons-1953-studebaker-commander-starliner |
| 44860-C | Groundhog Day, 1980 Chevrolet Caprice Police | Chevrolet | GL-HW26-44860-C | https://modelmatic.uk/products/groundhog-day-1980-chevrolet-caprice-police |
| 44860-A | Sanford and Son, 1971 Chevrolet C-10 | Chevrolet | GL-HW26-44860-A | https://modelmatic.uk/products/sanford-and-son-1971-chevrolet-c-10 |
| 30102 | 1981 GMC K-2500, #20 GreenLight Stuntman Association, 2020 GreenLight Trade Show Exclusive | GMC | GL-HB-30102 | https://modelmatic.uk/products/1981-gmc-k-2500-20-greenlight-stuntman-association-2020-greenlight-trade-show-exclusive |
| 30101 | USA-1, 1970 Chevrolet K-10 Monster Truck on Gooseneck Trailer with Regular and Replacement 66" Tires | Chevrolet | GL-HB-30101 | https://modelmatic.uk/products/usa-1-1970-chevrolet-k-10-monster-truck-on-gooseneck-trailer-with-regular-and-replacement-66-tires |
| 30076 | 1981 Checker Motors Marathon A11 N.Y.C. Taxi | Other | GL-HB-30076 | https://modelmatic.uk/products/1981-checker-motors-marathon-a11-n-y-c-taxi |
| 28000-F | 2016 Jeep Wrangler Unlimited | Jeep | GL-AC09-28000-F | https://modelmatic.uk/products/2016-jeep-wrangler-unlimited |
| 28000-E | 1971 Plymouth HEMI 'Cuda | Plymouth | GL-AC09-28000-E | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-16 |
| 28000-D | 1989 Chevrolet Caprice, Wisconsin State Patrol | Chevrolet | GL-AC09-28000-D | https://modelmatic.uk/products/1989-chevrolet-caprice-wisconsin-state-patrol |
| 28000-C | 1974 Volkswagen Golf Mk1 | Volkswagen | GL-AC09-28000-C | https://modelmatic.uk/products/1974-volkswagen-golf-mk1 |
| 28000-B | 1970 Dodge HEMI Challenger R/T, 426 HEMI | Dodge | GL-AC09-28000-B | https://modelmatic.uk/products/1970-dodge-hemi-challenger-r-t-426-hemi |
| 28000-A | 1968 Mercury Cougar XR-7 GT-E 428 Cobra Jet | Mercury | GL-AC09-28000-A | https://modelmatic.uk/products/1968-mercury-cougar-xr-7-gt-e-428-cobra-jet |
| 44860-B | Taxi Driver, Travis Bickle's 1975 Checker Taxicab | Other | GL-HW26-44860-B | https://modelmatic.uk/products/hollywood-series-26-taxi-driver-travis-bickles-1975-checker-taxicab |
| 97070-F | 2012 Jeep Wrangler Unlimited MOPAR Off-Road Edition with Backpacker | Jeep | GL-HS07-97070-F | https://modelmatic.uk/products/2012-jeep-wrangler-unlimited-mopar-off-road-edition-with-backpacker |
| 97070-E | 1978 Checker Motors Marathon A11 Taxi with Vintage Gas Pump | Other | GL-HS07-97070-E | https://modelmatic.uk/products/1978-checker-motors-marathon-a11-taxi-with-vintage-gas-pump |
| 97070-D | 1970 Datsun 510 4-Door Sedan with Race Car Driver | Datsun | GL-HS07-97070-D | https://modelmatic.uk/products/1970-datsun-510-4-door-sedan-with-race-car-driver |
| 97070-C | 1969 Nissan Patrol (60) with Surfboards | Nissan | GL-HS07-97070-C | https://modelmatic.uk/products/1969-nissan-patrol-60-with-surfboards |
| 97070-B | 1970 Mercury Cougar with Woman in Dress | Mercury | GL-HS07-97070-B | https://modelmatic.uk/products/1970-mercury-cougar-with-woman-in-dress |
| 97070-A | 1955 Chevrolet Two-Ten Townsman with Vintage Gas Pump | Chevrolet | GL-HS07-97070-A | https://modelmatic.uk/products/1955-chevrolet-two-ten-townsman-with-vintage-gas-pump |
| 35140-F | 2019 Chevrolet Silverado 1500 WT | Chevrolet | GL-BC06-35140-F | https://modelmatic.uk/products/2019-chevrolet-silverado-1500-wt |
| 35140-E | 1996 Ford F-150 XLT with Camper Shell | Ford | GL-BC06-35140-E | https://modelmatic.uk/products/1996-ford-f-150-xlt-with-camper-shell |
| 35140-D | 1988 Chevrolet K5 Blazer M1009 Commercial Utility Cargo Vehicle (CUCV) | Chevrolet | GL-BC06-35140-D | https://modelmatic.uk/products/1988-chevrolet-k5-blazer-m1009-commercial-utility-cargo-vehicle-cucv |
| 35140-C | 1977 Dodge Ramcharger with Snow Plow | Dodge | GL-BC06-35140-C | https://modelmatic.uk/products/1977-dodge-ramcharger-with-snow-plow |
| 35140-B | 1973 Ford F-100 with Bed Cover | Ford | GL-BC06-35140-B | https://modelmatic.uk/products/1973-ford-f-100-with-bed-cover |
| 35140-A | 1968 Volkswagen Type 2 Crew Cab Pick-Up "Doka" with Drop in Tow Hook, “Volkswagen Specialists” | Volkswagen | GL-BC06-35140-A | https://modelmatic.uk/products/1968-volkswagen-type-2-crew-cab-pick-up-doka-with-drop-in-tow-hook-volkswagen-specialists |
| 37180-F | 2015 Ford Shelby GT350R VIN #001 (Lot #3008) | Shelby | GL-BJ04-37180-F | https://modelmatic.uk/products/2015-ford-shelby-gt350r-vin-001-lot-3008 |
| 37180-E | 1981 Jeep CJ-7 Custom (Lot #3005) | Jeep | GL-BJ04-37180-E | https://modelmatic.uk/products/1981-jeep-cj-7-custom-lot-3005 |
| 37180-D | 1965 Lincoln Continental Custom Convertible (Lot #1585) | Lincoln | GL-BJ04-37180-D | https://modelmatic.uk/products/1965-lincoln-continental-custom-convertible-lot-1585 |
| 37180-C | 1969 Chevrolet K10 4X4 Pickup (Lot# 1584) | Chevrolet | GL-BJ04-37180-C | https://modelmatic.uk/products/1969-chevrolet-k10-4x4-pickup-lot-1584 |
| 37180-B | 1965 Volkswagen Type II 21-Window Deluxe Bus (Lot #1315) | Volkswagen | GL-BJ04-37180-B | https://modelmatic.uk/products/1965-volkswagen-type-ii-21-window-deluxe-bus-lot-1315 |
| 37180-A | 1970 Mercury Cougar Eliminator 428 CJ (Lot #2048) | Mercury | GL-BJ04-37180-A | https://modelmatic.uk/products/1970-mercury-cougar-eliminator-428-cj-lot-2048 |
| 13250-D | 1971 Chevrolet Monte Carlo SS 454 | Chevrolet | GL-MU22-13250-D | https://modelmatic.uk/products/1971-chevrolet-monte-carlo-ss-454 |
| 32180-D | Greenlight Hitch & Tow, 2019 Chevrolet Silverado 1500 LT Trail Boss and Gooseneck Trailer | Chevrolet | GL-HT18-32180-D | https://modelmatic.uk/products/2019-chevrolet-silverado-1500-lt-trail-boss-and-gooseneck-trailer |
| 32180-C | Greenlight Hitch & Tow, 2017 Ford F-150 Indian Motorcycle and Indian Motorcycle Enclosed Car Hauler | Ford | GL-HT18-32180-C | https://modelmatic.uk/products/2017-ford-f-150-indian-motorcycle-and-indian-motorcycle-enclosed-car-hauler |
| 32180-B | Greenlight Hitch & Tow, 2015 Jeep Wrangler Unlimited and STP Small Cargo Trailer | Jeep | GL-HT18-32180-B | https://modelmatic.uk/products/2015-jeep-wrangler-unlimited-and-stp-small-cargo-trailer |
| 32180-A | Greenlight Hitch & Tow, 1977 Pontiac LeMans Safari and Utility Trailer | Pontiac | GL-HT18-32180-A | https://modelmatic.uk/products/1977-pontiac-lemans-safari-and-utility-trailer |
| 44850-F | Ace Ventura: Pet Detective, 1972 Chevrolet Monte Carlo | Chevrolet | GL-HW25-44850-F | https://modelmatic.uk/products/ace-ventura-pet-detective-1972-chevrolet-monte-carlo |
| 44850-E | Home Alone, 1986 Chevrolet Caprice Wilmette, Illinois Police | Chevrolet | GL-HW25-44850-E | https://modelmatic.uk/products/home-alone-1986-chevrolet-caprice-wilmette-illinois-police |
| 44850-D | The X-Files, 1981 Chevrolet K-5 Blazer Sheriff | Chevrolet | GL-HW25-44850-D | https://modelmatic.uk/products/the-x-files-1981-chevrolet-k-5-blazer-sheriff |
| 44850-C | The A-Team, 1977 Pontiac LeMans | Pontiac | GL-HW25-44850-C | https://modelmatic.uk/products/the-a-team-1977-pontiac-lemans |
| 44850-B | Vanishing Point, 1970 Chevrolet Chevelle | Chevrolet | GL-HW25-44850-B | https://modelmatic.uk/products/vanishing-point-1970-chevrolet-chevelle |
| 44850-A | Ace Ventura: When Nature Calls, 1976 Jeep CJ-7 | Jeep | GL-HW25-44850-A | https://modelmatic.uk/products/ace-ventura-when-nature-calls-1976-jeep-cj-7 |
| 42890-F | 2019 Chevrolet Silverado SSV, General Motors Fleet Police | Chevrolet | GL-HP32-42890-F | https://modelmatic.uk/products/2019-chevrolet-silverado-ssv-general-motors-fleet-police |
| 42890-E | 2010 Ford Crown Victoria Police Interceptor, Laredo, Texas Police | Ford | GL-HP32-42890-E | https://modelmatic.uk/products/2010-ford-crown-victoria-police-interceptor-laredo-texas-police |
| 42890-D | 1994 Jeep Wrangler (YJ), San Francisco Police Department | Jeep | GL-HP32-42890-D | https://modelmatic.uk/products/1994-jeep-wrangler-yj-san-francisco-police-department |
| 42890-C | 1990 Chevrolet Caprice, New York City Police Dept (NYPD) | Chevrolet | GL-HP32-42890-C | https://modelmatic.uk/products/1990-chevrolet-caprice-new-york-city-police-dept-nypd |
| 42890-B | 1987 Ford LTD Crown Victoria Wagon, Louisiana State Police Crime Scene Investigation Crime Lab | Ford | GL-HP32-42890-B | https://modelmatic.uk/products/1987-ford-ltd-crown-victoria-wagon-louisiana-state-police-crime-scene-investigation-crime-lab |
| 42890-A | 1974 Dodge Monaco, Montreal, Canada Police | Dodge | GL-HP32-42890-A | https://modelmatic.uk/products/1974-dodge-monaco-montreal-canada-police |
| 30094 | 1983 GMC Vandura Custom, White with Custom Graphics | GMC | GL-HB-30094 | https://modelmatic.uk/products/1983-gmc-vandura-custom-white-with-custom-graphics |
| 30105 | 1955 Cadillac Fleetwood Series 60 Special, Black with Flames | Cadillac | GL-HB-30105 | https://modelmatic.uk/products/1955-cadillac-fleetwood-series-60-special-black-with-flames |
| 30085 | 1975 Ford F-100, California Highway Patrol | Ford | GL-HB-30085 | https://modelmatic.uk/products/1975-ford-f-100-california-highway-patrol |
| 30077 | 1987 Chevrolet Caprice New York City Taxi Cab | Chevrolet | GL-HB-30077 | https://modelmatic.uk/products/1987-chevrolet-caprice-new-york-city-taxi-cab |
| 30073 | NASA Apollo XII Astronaut's 1969 Chevrolet Corvette "AstroVette" | Chevrolet | GL-HB-30073 | https://modelmatic.uk/products/nasa-apollo-xii-astronauts-1969-chevrolet-corvette-astrovette |
| 30071 | 1955 Chevrolet Sedan Delivery, Channelview, Texas Fire Department Volunteer Emergency Car | Chevrolet | GL-HB-30071 | https://modelmatic.uk/products/1955-chevrolet-sedan-delivery-channelview-texas-fire-department-volunteer-emergency-car |
| 30068 | 1969 Dodge Charger Daytona, United States Postal Service (USPS) America on the Move: Muscle Cars | Dodge | GL-HB-30068 | https://modelmatic.uk/products/1969-dodge-charger-daytona-united-states-postal-service-usps-america-on-the-move-muscle-cars |
| 30059 | 1977 Pontiac Firebird "Fire Am" by Very Special Equipment (VSE), Black with Hood Bird | Pontiac | GL-HB-30059 | https://modelmatic.uk/products/1977-pontiac-firebird-fire-am-by-very-special-equipment-vse-black-with-hood-bird |
| 30058 | 1975 Ford Torino, NYC Taxi | Ford | GL-HB-30058 | https://modelmatic.uk/products/1975-ford-torino-nyc-taxi |
| 30057 | 1977 Plymouth Fury, Binghamton, New York City (NYC) Taxi, 7 Original Miles on Odometer | Plymouth | GL-HB-30057 | https://modelmatic.uk/products/1977-plymouth-fury-binghamton-new-york-city-taxi-7-original-miles-on-odometer |
| 30046 | 1957 Plymouth Fury, Daytona Beach Speed Weeks February 3-17, 1957 | Plymouth | GL-HB-30046 | https://modelmatic.uk/products/1957-plymouth-fury-daytona-beach-speed-weeks-february-3-17-1957 |
| 51223 | Smokey & the Bandit, 1977 Pontiac Trans Am (Chrome Edition) | Pontiac | GL-MJ-51223 | https://modelmatic.uk/products/smokey-the-bandit-1977-pontiac-trans-am-chrome-edition |
| 29960-F | Classic Volkswagen Beetle Chiapas, Mexico Traffic Police | Volkswagen | GL-VD09-29960-F | https://modelmatic.uk/products/classic-volkswagen-beetle-chiapas-mexico-traffic-police |
| 29960-E | 1976 Volkswagen T2 Type 2 Double Cab Pick-Up, STP | Volkswagen | GL-VD09-29960-E | https://modelmatic.uk/products/1976-volkswagen-t2-type-2-double-cab-pick-up-stp |
| 29960-D | 1972 Volkswagen Type 2 Double Cab Pickup Ladder Truck | Volkswagen | GL-VD09-29960-D | https://modelmatic.uk/products/1972-volkswagen-type-2-double-cab-pickup-ladder-truck |
| 29960-C | 1965 Volkswagen Type 3 Squareback with Roof Rack, Gulf Oil | Volkswagen | GL-VD09-29960-C | https://modelmatic.uk/products/1965-volkswagen-type-3-squareback-with-roof-rack-gulf-oil |
| 29960-B | 1964 Volkswagen Samba Bus with Surfboard | Volkswagen | GL-VD09-29960-B | https://modelmatic.uk/products/1964-volkswagen-samba-bus-with-surfboard |
| 29960-A | 1964 Volkswagen Panel Van Ambulance | Volkswagen | GL-VD09-29960-A | https://modelmatic.uk/products/1964-volkswagen-panel-van-ambulance |
| 49040-F | Big Bear, 1972 Chevy C20 Cheyenne Monster Truck | Chevrolet | GL-KC04-49040-F | https://modelmatic.uk/products/big-bear-1972-chevy-c20-cheyenne-monster-truck |
| 49040-D | USA-1, 1970 Chevrolet K-10 Monster Truck (Dirty Version) | Chevrolet | GL-KC04-49040-D | https://modelmatic.uk/products/usa-1-1970-chevrolet-k-10-monster-truck-dirty-version |
| 49040-C | Above N Beyond, 1978 Ford F-250 Monster Truck | Ford | GL-KC04-49040-C | https://modelmatic.uk/products/above-n-beyond-1978-ford-f-250-monster-truck |
| 49040-B | Earthquake, 1975 Ford F-250 Monster Truck | Ford | GL-KC04-49040-B | https://modelmatic.uk/products/earthquake-1975-ford-f-250-monster-truck |
| 45070-C | 2019 Mack LR Refuse Truck | Mack | GL-SD07-45070-C | https://modelmatic.uk/products/2019-mack-lr-refuse-truck-1 |
| 45070-B | 2019 Mack Granite Cement Mixer | Mack | GL-SD07-45070-B | https://modelmatic.uk/products/2019-mack-granite-cement-mixer |
| 45070-A | 2019 Mack Anthem Truck Cab, United Parcel Service (UPS) | Mack | GL-SD07-45070-A | https://modelmatic.uk/products/2019-mack-anthem-truck-cab-united-parcel-service-ups |
| 33160-C | 2013 International Durastar Flatbed, Goodyear Roadside Service with Serviceman Figure | International | GL-HD16-33160-C | https://modelmatic.uk/products/2013-international-durastar-flatbed-goodyear-roadside-service-with-serviceman-figure |
| 33160-B | 2013 International Durastar Box Van, FRAM Oil Filters | International | GL-HD16-33160-B | https://modelmatic.uk/products/2013-international-durastar-box-van-fram-oil-filters |
| 33160-A | 1969 Ford F-350 Ramp Truck with Unrestored 1985 Ford 5610 Tractor | Ford | GL-HD16-33160-A | https://modelmatic.uk/products/1969-ford-f-350-ramp-truck-with-unrestored-1985-ford-5610-tractor |
| 39010-F | Classic Volkswagen Beetle with Roof Rack “Flat Four Specialists” | Volkswagen | GL-BK01-39010-F | https://modelmatic.uk/products/classic-volkswagen-beetle-with-roof-rack-flat-four-specialists |
| 39010-E | 2012 Jeep Wrangler “Off Road Adventures” | Jeep | GL-BK01-39010-E | https://modelmatic.uk/products/2012-jeep-wrangler-off-road-adventures |
| 39010-D | 1969 Ford Mustang Boss 429 “Stock Car Racing, Sponsored by Busted Knuckle Garage” | Ford | GL-BK01-39010-D | https://modelmatic.uk/products/1969-ford-mustang-boss-429-stock-car-racing-sponsored-by-busted-knuckle-garage |
| 39010-C | 1957 Plymouth Belvedere “Busted Knuckle Garage Gas & Oils” | Plymouth | GL-BK01-39010-C | https://modelmatic.uk/products/1957-plymouth-belvedere-busted-knuckle-garage-gas-oils |
| 39010-B | 1956 Ford F-100 Tow Truck “Busted Knuckle Garage Parts & Service” | Ford | GL-BK01-39010-B | https://modelmatic.uk/products/1956-ford-f-100-tow-truck-busted-knuckle-garage-parts-service |
| 39010-A | 1955 Cadillac Fleetwood Series 60 Special “Motor Medic” | Cadillac | GL-BK01-39010-A | https://modelmatic.uk/products/1955-cadillac-fleetwood-series-60-special-motor-medic |
| 54010-F | 2012 Dodge Challenger, Clutch Clint | Dodge | GL-GP01-54010-F | https://modelmatic.uk/products/2012-dodge-challenger-clutch-clint |
| 54010-E | Mail Truck, Post Al | Other | GL-GP01-54010-E | https://modelmatic.uk/products/mail-truck-post-al |
| 54010-D | Classic Volkswagen Beetle, Redwood Ralph | Volkswagen | GL-GP01-54010-D | https://modelmatic.uk/products/classic-volkswagen-beetle-redwood-ralph |
| 54010-C | 1995 Modified Monster Truck, Buck Truck | Other | GL-GP01-54010-C | https://modelmatic.uk/products/1995-modified-monster-truck-buck-truck |
| 54010-B | 1983 Chevrolet Monte Carlo, Pile Up Kyle | Chevrolet | GL-GP01-54010-B | https://modelmatic.uk/products/1983-chevrolet-monte-carlo-pile-up-kyle |
| 54010-A | 1957 Plymouth Belvedere, Quinn Quake | Plymouth | GL-GP01-54010-A | https://modelmatic.uk/products/1957-plymouth-belvedere-quinn-quake |
| 27990-F | 2019 Chevrolet Silverado | Chevrolet | GL-BB21-27990-F | https://modelmatic.uk/products/2019-chevrolet-silverado |
| 27990-E | 2018 Nissan Titan XD Pro-4X | Nissan | GL-BB21-27990-E | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-1 |
| 27990-D | 1975 Ford F-100 | Ford | GL-BB21-27990-D | https://modelmatic.uk/products/1975-ford-f-100 |
| 27990-C | 1970 Oldsmobile Vista Cruiser | Oldsmobile | GL-BB21-27990-C | https://modelmatic.uk/products/1970-oldsmobile-vista-cruiser |
| 27990-B | 1969 Ford Bronco (Doors Removed) | Ford | GL-BB21-27990-B | https://modelmatic.uk/products/1969-ford-bronco-doors-removed |
| 46010-F | 2018 Ram 3500 Dually Flatbed (White) | Dodge | GL-DD01-46010-F | https://modelmatic.uk/products/2018-ram-3500-dually-flatbed-white |
| 46010-E | 2018 Ram 3500 Dually (Bully Dog) | Dodge | GL-DD01-46010-E | https://modelmatic.uk/products/2018-ram-3500-dually-bully-dog |
| 46010-D | 2019 Ford F-350 Lariat (Ruby Red) | Ford | GL-DD01-46010-D | https://modelmatic.uk/products/2019-ford-f-350-lariat-ruby-red |
| 46010-C | 2018 Ford F-350 Lariat (Oxford White) | Ford | GL-DD01-46010-C | https://modelmatic.uk/products/2018-ford-f-350-lariat-oxford-white |
| 46010-B | 2018 Chevrolet Silverado 3500 Dually Service Bed (Deep Ocean Blue Metallic) | Chevrolet | GL-DD01-46010-B | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-service-bed-deep-ocean-blue-metallic |
| 46010-A | 2018 Chevrolet Silverado 3500 Dually Flatbed (Black) | Chevrolet | GL-DD01-46010-A | https://modelmatic.uk/products/2018-chevrolet-silverado-3500-dually-flatbed-black |
| 30084 | 2018 Chevrolet Silverado, Bully Dog "Make Your Ride a Bully Dog" | Chevrolet | GL-HB-30084 | https://modelmatic.uk/products/2018-chevrolet-silverado-bully-dog-make-your-ride-a-bully-dog |
| 30066 | 1970 Oldsmobile Vista Cruiser, Waco, Texas A-1 Ambulance | Oldsmobile | GL-HB-30066 | https://modelmatic.uk/products/1970-oldsmobile-vista-cruiser-waco-texas-a-1-ambulance |
| 30047 | 2018 Ram 2500 Big Horn, Harvest Edition, Brilliant Black and Bright Silver | Dodge | GL-HB-30047 | https://modelmatic.uk/products/2018-ram-2500-big-horn-harvest-edition-brilliant-black-and-bright-silver |
| 30048 | 2018 Ram 2500 Big Horn, Harvest Edition, Bright White and Bright Silver | Dodge | GL-HB-30048 | https://modelmatic.uk/products/2018-ram-2500-big-horn-harvest-edition-bright-white-and-bright-silver |
| 47040-F | 2018 Nissan Titan XD Pro-4X Warrior Concept Truck Tribute | Nissan | GL-TT06-47040-F | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-warrior-concept-truck-tribute |
| 47040-E | 2018 Nissan Titan XD Pro-4X BFGoodrich Nissan Baja Desert Tribute | Nissan | GL-TT06-47040-E | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-bfgoodrich-nissan-baja-desert-tribute |
| 47040-D | 1973 Datsun 510 #95 Paul Newman | Datsun | GL-TT06-47040-D | https://modelmatic.uk/products/1973-datsun-510-95-paul-newman |
| 47040-C | 1972 Datsun 240Z #12 Super Samuri ‘Big Sam’ | Datsun | GL-TT06-47040-C | https://modelmatic.uk/products/1972-datsun-240z-12-super-samuri-big-sam |
| 47040-B | 1971 Nissan Skyline 2000 GT-R #6 | Nissan | GL-TT06-47040-B | https://modelmatic.uk/products/1971-nissan-skyline-2000-gt-r-6 |
| 47040-A | 1970 Datsun 510 #281 Turn Right Racing | Datsun | GL-TT06-47040-A | https://modelmatic.uk/products/1970-datsun-510-281-turn-right-racing |
| 27980-E | 2019 Ford GT, Ford GT Heritage Edition, Gulf Oil Colour Scheme | Ford | GL-AC08-27980-E | https://modelmatic.uk/products/2019-ford-gt-ford-gt-heritage-edition-gulf-oil-colour-scheme |
| 27980-D | 2012 Chevrolet COPO Camaro (COPO Turns 50) | Chevrolet | GL-AC08-27980-D | https://modelmatic.uk/products/2012-chevrolet-copo-camaro-copo-turns-50 |
| 27980-C | 1968 Plymouth HEMI Road Runner (426 HEMI 50 Years) | Plymouth | GL-AC08-27980-C | https://modelmatic.uk/products/1968-plymouth-hemi-road-runner-426-hemi-50-years |
| 27980-B | 1969 Ford Mustang Boss 429 (50th Anniversary) | Ford | GL-AC08-27980-B | https://modelmatic.uk/products/1969-ford-mustang-boss-429-50th-anniversary |
| 27980-A | 1969 Chevrolet COPO Camaro (COPO Turns 50) | Chevrolet | GL-AC08-27980-A | https://modelmatic.uk/products/1969-chevrolet-copo-camaro-copo-turns-50 |
| 41080-F | 2017 Ford F-150, Bardahl | Ford | GL-RE08-41080-F | https://modelmatic.uk/products/2017-ford-f-150-bardahl |
| 41080-E | 2001 Nissan Skyline GT-R (BNR34), Bridgestone Racing | Nissan | GL-RE08-41080-E | https://modelmatic.uk/products/2001-nissan-skyline-gt-r-bnr34-bridgestone-racing |
| 41080-D | 1969 Volkswagen Type 2 Panel Van, Firestone Tyre Service | Volkswagen | GL-RE08-41080-D | https://modelmatic.uk/products/1969-volkswagen-type-2-panel-van-firestone-tyre-service |
| 41080-C | 1955 Chevrolet One Fifty Sedan Delivery, FRAM Oil Filters | Chevrolet | GL-RE08-41080-C | https://modelmatic.uk/products/1955-chevrolet-one-fifty-sedan-delivery-fram-oil-filters |
| 41080-B | 1941 Military 1/2 Ton 4x4, Texaco | Other | GL-RE08-41080-B | https://modelmatic.uk/products/1941-military-1-2-ton-4x4-texaco |
| 41080-A | 1939 Chevrolet Panel Truck, Autolite Spark Plugs | Chevrolet | GL-RE08-41080-A | https://modelmatic.uk/products/1939-chevrolet-panel-truck-autolite-spark-plugs |
| 29950-F | 1985 Mercury Grand Marquis Colony Park (Burgundy) | Mercury | GL-EW03-29950-F | https://modelmatic.uk/products/1985-mercury-grand-marquis-colony-park-burgundy |
| 29950-E | 1984 Ford LTD Crown Victoria Wagon (Pastel Desert Tan) | Ford | GL-EW03-29950-E | https://modelmatic.uk/products/1984-ford-ltd-crown-victoria-wagon-pastel-desert-tan |
| 29950-D | 1972 Oldsmobile Vista Cruiser (Viking Blue and Wood Grain) | Oldsmobile | GL-EW03-29950-D | https://modelmatic.uk/products/1972-oldsmobile-vista-cruiser-viking-blue-and-wood-grain |
| 29950-C | 1970 Oldsmobile Vista Cruiser (Nugget Gold Poly and Wood) | Oldsmobile | GL-EW03-29950-C | https://modelmatic.uk/products/1970-oldsmobile-vista-cruiser-nugget-gold-poly-and-wood |
| 29950-B | 1955 Chevrolet Two-Ten Handyman (Onyx Black) | Chevrolet | GL-EW03-29950-B | https://modelmatic.uk/products/1955-chevrolet-two-ten-handyman-onyx-black |
| 29950-A | 1955 Chevrolet Nomad (Regal Turquoise and India Ivory) | Chevrolet | GL-EW03-29950-A | https://modelmatic.uk/products/1955-chevrolet-nomad-regal-turquoise-and-india-ivory |
| 35120-F | 2018 Nissan Titan XD Pro-4X | Nissan | GL-BC05-35120-F | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x |
| 35120-E | 1983 GMC Vandura, Turtle Wax | GMC | GL-BC05-35120-E | https://modelmatic.uk/products/1983-gmc-vandura-turtle-wax |
| 35120-D | 1977 Ford F-100 with Camper Shell | Ford | GL-BC05-35120-D | https://modelmatic.uk/products/1977-ford-f-100-with-camper-shell |
| 35120-C | 1966 Volkswagen Type 3 Panel Van, Volkswagen Sales and Service | Volkswagen | GL-BC05-35120-C | https://modelmatic.uk/products/1966-volkswagen-type-3-panel-van-volkswagen-sales-and-service |
| 35120-B | 1963 Dodge D-100 with Ladder Rack | Dodge | GL-BC05-35120-B | https://modelmatic.uk/products/1963-dodge-d-100-with-ladder-rack |
| 35120-A | 1955 Chevrolet Sedan Delivery, Marvel Mystery Oil | Chevrolet | GL-BC05-35120-A | https://modelmatic.uk/products/1955-chevrolet-sedan-delivery-marvel-mystery-oil |
| 97060-F | 2013 Dodge Charger Super Bee with Woman in Dress | Dodge | GL-HS06-97060-F | https://modelmatic.uk/products/2013-dodge-charger-super-bee-with-woman-in-dress |
| 97060-E | 1975 Ford F-100 Explorer with Spare Tyres | Ford | GL-HS06-97060-E | https://modelmatic.uk/products/1975-ford-f-100-explorer-with-spare-tyres |
| 97060-D | 1971 Dodge Challenger “Shakedown” (SEMA Concept) with Race Car Driver | Dodge | GL-HS06-97060-D | https://modelmatic.uk/products/1971-dodge-challenger-shakedown-sema-concept-with-race-car-driver |
| 97060-C | 1968 Chevrolet Camaro RS/SS with Race Car Driver | Chevrolet | GL-HS06-97060-C | https://modelmatic.uk/products/1968-chevrolet-camaro-rs-ss-with-race-car-driver |
| 97060-B | 1967 Ford Bronco (Doors Removed) with Backpacker | Ford | GL-HS06-97060-B | https://modelmatic.uk/products/1967-ford-bronco-doors-removed-with-backpacker |
| 97060-A | 1964 Volkswagen Samba Bus “Firestone” with Firestone Gas Pump | Volkswagen | GL-HS06-97060-A | https://modelmatic.uk/products/1964-volkswagen-samba-bus-firestone-with-firestone-gas-pump |
| 37170-F | 1977 Ford F-100, Red (Kissimmee 2018) | Ford | GL-MA03-37170-F | https://modelmatic.uk/products/1977-ford-f-100-red-kissimmee-2018 |
| 37170-E | 1977 Ford Bronco Ranger, Cinnamon and White (Indianapolis 2018) | Ford | GL-MA03-37170-E | https://modelmatic.uk/products/1977-ford-bronco-ranger-cinnamon-and-white-indianapolis-2018 |
| 37170-D | 1971 Dodge HEMI Challenger R/T, Plum Crazy (Houston 2018) | Dodge | GL-MA03-37170-D | https://modelmatic.uk/products/1971-dodge-hemi-challenger-r-t-plum-crazy-houston-2018 |
| 37170-C | 1969 Chevrolet Yenko Camaro, Daytona Yellow (Chicago 2018) | Chevrolet | GL-MA03-37170-C | https://modelmatic.uk/products/1969-chevrolet-yenko-camaro-daytona-yellow-chicago-2018 |
| 37170-B | 1958 Plymouth Fury Golden Commando, Sand Dune White on Beige (Kissimmee 2012) | Plymouth | GL-MA03-37170-B | https://modelmatic.uk/products/1958-plymouth-fury-golden-commando-sand-dune-white-on-beige-kissimmee-2012 |
| 37170-A | 1955 Chevrolet Nomad, Shadow Gray and Coral (Las Vegas 2018) | Chevrolet | GL-MA03-37170-A | https://modelmatic.uk/products/1955-chevrolet-nomad-shadow-gray-and-coral-las-vegas-2018 |
| 32170-D | Greenlight Hitch & Tow, 2018 Nissan Titan XD Pro-4X and Aerovault MKII Trailer | Nissan | GL-HT17-32170-D | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-and-aerovault-mkii-trailer |
| 32170-C | Greenlight Hitch & Tow, 2017 Ram 2500 Big Horn and Bridgestone Service Center Enclosed Car Hauler | Dodge | GL-HT17-32170-C | https://modelmatic.uk/products/2017-ram-2500-big-horn-and-bridgestone-service-center-enclosed-car-hauler |
| 32170-B | Greenlight Hitch & Tow, 1977 Ford F-100 and Free Wheeling Stripes & Flatbed Trailer | Ford | GL-HT17-32170-B | https://modelmatic.uk/products/1977-ford-f-100-and-free-wheeling-stripes-flatbed-trailer |
| 32170-A | Greenlight Hitch & Tow, 1971 Oldsmobile Vista Cruiser and Teardrop Trailer | Oldsmobile | GL-HT17-32170-A | https://modelmatic.uk/products/1971-oldsmobile-vista-cruiser-and-teardrop-trailer |
| 49030-F | Gentle Ben 1, 1972 Chevrolet C20 Monster Truck | Chevrolet | GL-KC03-49030-F | https://modelmatic.uk/products/gentle-ben-1-1972-chevrolet-c20-monster-truck |
| 49030-E | God of Thunder, 1979 Ford F-250 Monster Truck | Ford | GL-KC03-49030-E | https://modelmatic.uk/products/god-of-thunder-1979-ford-f-250-monster-truck |
| 49030-D | High Roller, 1979 Ford F-350 Monster Truck | Ford | GL-KC03-49030-D | https://modelmatic.uk/products/high-roller-1979-ford-f-350-monster-truck |
| 49030-C | 1972 Chevrolet K-10 Monster Truck (White) | Chevrolet | GL-KC03-49030-C | https://modelmatic.uk/products/1972-chevrolet-k-10-monster-truck-white |
| 49030-B | AM/PM Boss, 1972 Chevrolet K-10 Monster Truck | Chevrolet | GL-KC03-49030-B | https://modelmatic.uk/products/am-pm-boss-1972-chevrolet-k-10-monster-truck |
| 49030-A | Midwest Four Wheel Drive & Performance Center, 1974 Ford F-250 Monster Truck | Ford | GL-KC03-49030-A | https://modelmatic.uk/products/midwest-four-wheel-drive-performance-center-1974-ford-f-250-monster-truck |
| 44840-F | MacGyver, 1967 Pontiac GTO Convertible | Pontiac | GL-HW24-44840-F | https://modelmatic.uk/products/macgyver-1967-pontiac-gto-convertible |
| 44840-E | National Lampoon's Vacation, 1970 Oldsmobile Vista Cruiser | Oldsmobile | GL-HW24-44840-E | https://modelmatic.uk/products/national-lampoons-vacation-1970-oldsmobile-vista-cruiser |
| 44840-D | Independence Day, 1971 Chevrolet C-10 | Chevrolet | GL-HW24-44840-D | https://modelmatic.uk/products/independence-day-1971-chevrolet-c-10 |
| 44840-C | The A-Team, Jeep CJ-7 | Jeep | GL-HW24-44840-C | https://modelmatic.uk/products/the-a-team-jeep-cj-7 |
| 44840-A | Vanishing Point, 1955 Chevrolet Two-Ten Townsman "Just Married" | Chevrolet | GL-HW24-44840-A | https://modelmatic.uk/products/vanishing-point-1955-chevrolet-two-ten-townsman-just-married |
| 30042 | 1973 Ford Falcon XB Custom, Polar White with Black Stripes | Ford | GL-HB-30042 | https://modelmatic.uk/products/1973-ford-falcon-xb-custom-polar-white-with-black-stripes |
| 30055 | 2011 Ford Crown Victoria Checker Cab Co. Taxi City of Los Angeles, California | Ford | GL-HB-30055 | https://modelmatic.uk/products/2011-ford-crown-victoria-checker-cab-co-taxi-city-of-los-angeles-california |
| 42880-F | Classic Volkswagen Beetle, Sioux Falls, South Dakota Police | Volkswagen | GL-HP31-42880-F | https://modelmatic.uk/products/classic-volkswagen-beetle-sioux-falls-south-dakota-police |
| 42880-E | 2011 Dodge Charger, Memphis, Tennessee Police | Dodge | GL-HP31-42880-E | https://modelmatic.uk/products/2011-dodge-charger-memphis-tennessee-police |
| 42880-D | 2010 Ford Crown Victoria Police Interceptor, Seattle, Washington | Ford | GL-HP31-42880-D | https://modelmatic.uk/products/2010-ford-crown-victoria-police-interceptor-seattle-washington |
| 42880-C | 1978 Dodge Monaco, Idaho State Police | Dodge | GL-HP31-42880-C | https://modelmatic.uk/products/1978-dodge-monaco-idaho-state-police |
| 42880-B | 1977 Pontiac LeMans, LeMans Enforcer Police | Pontiac | GL-HP31-42880-B | https://modelmatic.uk/products/1977-pontiac-lemans-lemans-enforcer-police |
| 42880-A | 1965 Ford Custom, Ohio State Highway Patrol | Ford | GL-HP31-42880-A | https://modelmatic.uk/products/1965-ford-custom-ohio-state-highway-patrol |
| 42870-F | 2017 Ram 2500, Mexico City, Mexico Policia | Dodge | GL-HP30-42870-F | https://modelmatic.uk/products/2017-ram-2500-mexico-city-mexico-policia |
| 42870-E | 2016 Ford Police Interceptor Utility, New Orleans, Louisiana Police | Ford | GL-HP30-42870-E | https://modelmatic.uk/products/2016-ford-police-interceptor-utility-new-orleans-louisiana-police |
| 42870-D | 2008 Ford Crown Victoria Police Interceptor, Oakland, California | Ford | GL-HP30-42870-D | https://modelmatic.uk/products/2008-ford-crown-victoria-police-interceptor-oakland-california |
| 42870-C | 1988 Ford LTD Crown Victoria Wagon, New York City Police Dept (NYPD) | Ford | GL-HP30-42870-C | https://modelmatic.uk/products/1988-ford-ltd-crown-victoria-wagon-new-york-city-police-dept-nypd |
| 42870-B | 1977 Dodge Monaco, Texas Highway Patrol | Dodge | GL-HP30-42870-B | https://modelmatic.uk/products/1977-dodge-monaco-texas-highway-patrol |
| 42870-A | 1967 Chevrolet Camaro Custom, Barnegat Township Police Department, New Jersey | Chevrolet | GL-HP30-42870-A | https://modelmatic.uk/products/1967-chevrolet-camaro-custom-barnegat-township-police-department-new-jersey |
| 44830-F | Quantico, 2003 Ford Crown Victoria Police Interceptor (NYPD) | Ford | GL-HW23-44830-F | https://modelmatic.uk/products/quantico-2003-ford-crown-victoria-police-interceptor-nypd |
| 44830-E | Home Improvement, 1955 Chevrolet Bel Air Nomad | Chevrolet | GL-HW23-44830-E | https://modelmatic.uk/products/home-improvement-1955-chevrolet-bel-air-nomad |
| 44830-A | Mork & Mindy, 1972 Jeep CJ-5 | Jeep | GL-HW23-44830-A | https://modelmatic.uk/products/mork-mindy-1972-jeep-cj-5 |
| 51178 | 2017 Dodge Charger, New York State Trooper Foundation Patrol Car | Dodge | GL-HB-51178 | https://modelmatic.uk/products/2017-dodge-charger-new-york-state-trooper-foundation-patrol-car |
| 30026 | 1988 Ford LTD Crown Victoria Wagon, Tijuana Centro, Mexico Taxi | Ford | GL-HB-30026 | https://modelmatic.uk/products/1988-ford-ltd-crown-victoria-wagon-tijuana-centro-mexico-taxi |
| 30024 | 1985 Ford LTD Crown Victoria Wagon, Paterson, New Jersey Fire Department | Ford | GL-HB-30024 | https://modelmatic.uk/products/1985-ford-ltd-crown-victoria-wagon-paterson-new-jersey-fire-department |
| 30021 | 2018 Nissan Titan XD Pro-4X with Snow Plow and Salt Spreader | Nissan | GL-HB-30021 | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-with-snow-plow-and-salt-spreader |
| 30017 | 2000 Nissan Skyline GT-R (R34), Two-Tone Green (Turtle Wax) | Nissan | GL-HB-30017 | https://modelmatic.uk/products/2000-nissan-skyline-gt-r-r34-two-tone-green-turtle-wax |
| 30016 | 2018 Ram 2500 Power Wagon, Maximum Steel | Dodge | GL-HB-30016 | https://modelmatic.uk/products/2018-ram-2500-power-wagon-maximum-steel |
| 30014 | 2018 Ram 2500 Power Wagon, Bright Silver | Dodge | GL-HB-30014 | https://modelmatic.uk/products/2018-ram-2500-power-wagon-bright-silver |
| 51225 | The A Team, B.A.'s 1983 GMC Vandura (Chrome Edition) | GMC | GL-MJ-51225 | https://modelmatic.uk/products/the-a-team-b-a-s-1983-gmc-vandura-chrome-edition |
| 51226 | Bullitt, 1968 Ford Mustang GT (Chrome Edition) | Ford | GL-MJ-51226 | https://modelmatic.uk/products/bullitt-1968-ford-mustang-gt-chrome-edition |
| 51224 | Starsky & Hutch, 1976 Ford Gran Torino (Chrome Edition) | Ford | GL-MJ-51224 | https://modelmatic.uk/products/starsky-hutch-1976-ford-gran-torino-chrome-edition |
| 51208 | Last of the V8 Interceptors, 1973 Ford Falcon XB with Mad Max figure | Ford | GL-MJ-51208 | https://modelmatic.uk/products/last-of-the-v8-interceptors-1973-ford-falcon-xb-with-mad-max-figure |
| 51211 | The Terminator, 1983 Jeep CJ-7 Renegade with Sarah Connor figure | Jeep | GL-MJ-51211 | https://modelmatic.uk/products/the-terminator-1983-jeep-cj-7-renegade-with-sarah-connor-figure |
| 51210 | Elvis Presley, 1955 Cadillac Fleetwood Series 60 with Elvis figure | Cadillac | GL-MJ-51210 | https://modelmatic.uk/products/elvis-presley-1955-cadillac-fleetwood-series-60-with-elvis-figure |
| 29977 | 1970 Plymouth HEMI 'Cuda "Amazing What You Can Do With A Tire Iron" (BFGoodrich Vintage Ad Cars) | Plymouth | GL-HB-29977 | https://modelmatic.uk/products/1970-plymouth-hemi-cuda-amazing-what-you-can-do-with-a-tire-iron-bfgoodrich-vintage-ad-cars |
| 29976 | 1969 Chevy Camaro "Bowtie Pastya" (BFGoodrich Vintage Ad Cars) | Chevrolet | GL-HB-29976 | https://modelmatic.uk/products/1969-chevy-camaro-bowtie-pastya-bfgoodrich-vintage-ad-cars |
| 29975 | 1966 Shelby GT350 "The Best Dreams Are Partly Black & White" (BFGoodrich Vintage Ad Cars) | Shelby | GL-HB-29975 | https://modelmatic.uk/products/1966-shelby-gt350-the-best-dreams-are-partly-black-white-bfgoodrich-vintage-ad-cars |
| 29974 | 1967 Chevrolet C-10 Chevrolet Performance Centennial Edition | Chevrolet | GL-HB-29974 | https://modelmatic.uk/products/1967-chevrolet-c-10-chevrolet-performance-centennial-edition |
| 29943 | 1970 Dodge Challenger T/A "The Only Name Tattooed On More Muscles is Mom" (BFGoodrich Vintage Ad Cars) | Dodge | GL-HB-29943 | https://modelmatic.uk/products/1970-dodge-challenger-t-a-the-only-name-tattooed-on-more-muscles-is-mom-bfgoodrich-vintage-ad-cars |
| 29942 | 1971 Ford Bronco "Take Control" (BFGoodrich Vintage Ad Cars) | Ford | GL-HB-29942 | https://modelmatic.uk/products/1971-ford-bronco-take-control-bfgoodrich-vintage-ad-cars |
| 47030-F | 2015 Nissan GT-R (R35) (Matte Green) | Nissan | GL-TT05-47030-F | https://modelmatic.uk/products/2015-nissan-gt-r-r35-matte-green |
| 47030-E | 2001 Nissan Skyline GT-R (BNR34) V-Spec II (White with Z-Tune Hood) | Nissan | GL-TT05-47030-E | https://modelmatic.uk/products/2001-nissan-skyline-gt-r-bnr34-v-spec-ii-white-with-z-tune-hood |
| 47030-D | 1973 Datsun 240Z, #33 Bob Sharp Racing | Datsun | GL-TT05-47030-D | https://modelmatic.uk/products/1973-datsun-240z-33-bob-sharp-racing |
| 47030-C | 1972 Nissan Skyline 2000 GT-R, #15 K. Takahashi 1972 Fuji 300km Speed Race | Nissan | GL-TT05-47030-C | https://modelmatic.uk/products/1972-nissan-skyline-2000-gt-r-15-k-takahashi-1972-fuji-300km-speed-race |
| 47030-B | 1970 Datsun 510 Custom (Red with White Stripes) | Datsun | GL-TT05-47030-B | https://modelmatic.uk/products/1970-datsun-510-custom-red-with-white-stripes |
| 47030-A | 1972 Datsun 510, #93 Valley Datsun | Datsun | GL-TT05-47030-A | https://modelmatic.uk/products/1972-datsun-510-93-valley-datsun |
| 49020-F | 1972 Chevrolet K-10 Monster Truck (Black) | Chevrolet | GL-KC02-49020-F | https://modelmatic.uk/products/1972-chevrolet-k-10-monster-truck-black |
| 49020-E | Walking Tall, 1979 Ford F-250 Monster Truck | Ford | GL-KC02-49020-E | https://modelmatic.uk/products/walking-tall-1979-ford-f-250-monster-truck |
| 49020-D | ExTerminator, 1972 Chevrolet K-10 Monster Truck | Chevrolet | GL-KC02-49020-D | https://modelmatic.uk/products/exterminator-1972-chevrolet-k-10-monster-truck |
| 49020-B | USA-1 (Heritage) , 1970 Chevrolet K-10 Monster Truck | Chevrolet | GL-KC02-49020-B | https://modelmatic.uk/products/usa-1-heritage-1970-chevrolet-k-10-monster-truck |
| 49020-A | Krimson Krusher, 1973 Ford F-250 Monster Truck | Ford | GL-KC02-49020-A | https://modelmatic.uk/products/krimson-krusher-1973-ford-f-250-monster-truck |
| 41070-F | Topo Fuel Altered, Marvel Mystery Oil | Other | GL-RE07-41070-F | https://modelmatic.uk/products/topo-fuel-altered-marvel-mystery-oil |
| 41070-E | 1977 Dodge B-100 Van, Michelin Tyres | Dodge | GL-RE07-41070-E | https://modelmatic.uk/products/1977-dodge-b-100-van-michelin-tires |
| 41070-D | 1971 Ford F-100, Gulf Oil | Ford | GL-RE07-41070-D | https://modelmatic.uk/products/1971-ford-f-100-gulf-oil |
| 41070-C | 1968 Chevrolet C-10, Chevron | Chevrolet | GL-RE07-41070-C | https://modelmatic.uk/products/1968-chevrolet-c-10-chevron |
| 41070-B | 1962 Dodge D-100, Turtle Wax | Dodge | GL-RE07-41070-B | https://modelmatic.uk/products/1962-dodge-d-100-turtle-wax |
| 41070-A | 1955 Chevrolet One Fifty Sedan Delivery, Pure Oil | Chevrolet | GL-RE07-41070-A | https://modelmatic.uk/products/1955-chevrolet-one-fifty-sedan-delivery-pure-oil |
| 29940-F | Classic Volkswagen Beetle, Saint John, New Brunswick, Canada Police | Volkswagen | GL-VD08-29940-F | https://modelmatic.uk/products/classic-volkswagen-beetle-saint-john-new-brunswick-canada-police |
| 29940-E | 1975 Volkswagen Type 2 Panel Van #5 Gulf Oil | Volkswagen | GL-VD08-29940-E | https://modelmatic.uk/products/1975-volkswagen-type-2-panel-van-5-gulf-oil |
| 29940-D | 1974 Volkswagen Type 2 Double Cab Pickup Ladder Truck | Volkswagen | GL-VD08-29940-D | https://modelmatic.uk/products/1974-volkswagen-type-2-double-cab-pickup-ladder-truck |
| 29940-C | 1973 Volkswagen Type 2 Westfalia Campmobile, Hippie Van | Volkswagen | GL-VD08-29940-C | https://modelmatic.uk/products/1973-volkswagen-type-2-westfalia-campmobile-hippie-van |
| 29940-B | 1965 Volkswagen Type 3 Squareback, Surf Wagon with Roof Rack and Surfboard | Volkswagen | GL-VD08-29940-B | https://modelmatic.uk/products/1965-volkswagen-type-3-squareback-surf-wagon-with-roof-rack-and-surfboard |
| 29940-A | 1964 Volkswagen Samba Bus Army Ambulance | Volkswagen | GL-VD08-29940-A | https://modelmatic.uk/products/1964-volkswagen-samba-bus-army-ambulance |
| 32151 | 2017 Ford F-150 in Red and Gooseneck Trailer in Silver | Ford | GL-HB-32151 | https://modelmatic.uk/products/2017-ford-f-150-in-red-and-gooseneck-trailer-in-silver |
| 30011 | 2013 Ford Fusion NYC Taxi | Ford | GL-HB-30011 | https://modelmatic.uk/products/2013-ford-fusion-nyc-taxi |
| 29983 | 2016 Ram 2500 Power Wagon, Blue Streak Pearlcoat | Dodge | GL-HB-29983 | https://modelmatic.uk/products/2016-ram-2500-power-wagon-blue-streak-pearlcoat |
| 29909 | 2019 Ford GT, Ford GT Heritage Edition, #9 Gulf Racing | Ford | GL-HB-29909 | https://modelmatic.uk/products/2019-ford-gt-ford-gt-heritage-edition-9-gulf-racing |
| 32160-D | Greenlight Hitch & Tow, 2018 Nissan Titan XD Pro-4X and Double-Axle Dump Trailer | Nissan | GL-HT16-32160-D | https://modelmatic.uk/products/2018-nissan-titan-xd-pro-4x-and-double-axle-dump-trailer |
| 32160-C | Greenlight Hitch & Tow, 1981 Ford LTD Country Squire and Pop-Up Camper Trailer | Ford | GL-HT16-32160-C | https://modelmatic.uk/products/1981-ford-ltd-country-squire-and-pop-up-camper-trailer |
| 32160-B | Greenlight Hitch & Tow, 1972 Jeep CJ-5 Half-Cab and Teardrop Trailer | Jeep | GL-HT16-32160-B | https://modelmatic.uk/products/1972-jeep-cj-5-half-cab-and-teardrop-trailer |
| 32160-A | Greenlight Hitch & Tow, 1955 Chevrolet Nomad and Shasta Airflyte with Awning | Chevrolet | GL-HT16-32160-A | https://modelmatic.uk/products/1955-chevrolet-nomad-and-shasta-airflyte-with-awning |
| 13230-E | 2017 Chevrolet Camaro SS | Chevrolet | GL-MU21-13230-E | https://modelmatic.uk/products/2017-chevrolet-camaro-ss-1 |
| 45060-C | 2019 Mack LR Refuse Truck | Mack | GL-SD06-45060-C | https://modelmatic.uk/products/2019-mack-lr-refuse-truck |
| 45060-B | 2019 Mack Granite Dump Truck | Mack | GL-SD06-45060-B | https://modelmatic.uk/products/2019-mack-granite-dump-truck |
| 45060-A | 2019 Mack Anthem Truck Cab | Mack | GL-SD06-45060-A | https://modelmatic.uk/products/2019-mack-anthem-truck-cab |
| 37160-F | 1970 Pontiac GTO Judge Ram Air IV Convertible (Lot #1412) | Dodge | GL-BJ03-37160-F | https://modelmatic.uk/products/1970-pontiac-gto-judge-ram-air-iv-convertible-lot-1412 |
| 37160-E | 1970 Dodge HEMI Challenger R/T (Lot #1330) | Dodge | GL-BJ03-37160-E | https://modelmatic.uk/products/1970-dodge-hemi-challenger-r-t-lot-1330 |
| 37160-D | 1969 Chevrolet Camaro ZL1 (Lot #1409) | Chevrolet | GL-BJ03-37160-D | https://modelmatic.uk/products/1969-chevrolet-camaro-zl1-lot-1409 |
| 37160-C | 1968 Dodge HEMI Charger R/T (Lot #1310.1) | Dodge | GL-BJ03-37160-C | https://modelmatic.uk/products/1968-dodge-hemi-charger-r-t-lot-1310-1 |
| 37160-B | 1968 Chevrolet Corvette L88 (Lot #1418) | Chevrolet | GL-BJ03-37160-B | https://modelmatic.uk/products/1968-chevrolet-corvette-l88-lot-1418 |
| 37160-A | 1966 Shelby GT350 Prototype #001 (Lot #1406) | Shelby | GL-BJ03-37160-A | https://modelmatic.uk/products/1966-shelby-gt350-prototype-001-lot-1406 |
| 27970-F | 2019 Ford F-350 Lariat (Ford Trucks 100 Years) | Ford | GL-AC07-27970-F | https://modelmatic.uk/products/2019-ford-f-350-lariat-ford-trucks-100-years |
| 27970-E | 1989 Ford Mustang 5.0 (25 Years) | Ford | GL-AC07-27970-E | https://modelmatic.uk/products/1989-ford-mustang-5-0-25-years |
| 27970-D | 1982 Jeep CJ-7 (30th Anniversary Jamboree) | Jeep | GL-AC07-27970-D | https://modelmatic.uk/products/1982-jeep-cj-7-30th-anniversary-jamboree |
| 27970-C | 1972 Chevrolet C-10 (100th Anniversary of Chevy Trucks) | Chevrolet | GL-AC07-27970-C | https://modelmatic.uk/products/1972-chevrolet-c-10-100th-anniversary-of-chevy-trucks |
| 27970-B | 1969 Dodge Charger Daytona Mod Top (50th Anniversary) | Dodge | GL-AC07-27970-B | https://modelmatic.uk/products/1969-dodge-charger-daytona-mod-top-50th-anniversary |
| 27970-A | 1968 Datsun 510 (Datsun 510 50 Years) | Datsun | GL-AC07-27970-A | https://modelmatic.uk/products/1968-datsun-510-datsun-510-50-years |
| 33150-C | 2013 International Durastar Flatbed, Michelin Service Center with Michelin Man Figure | International | GL-HD15-33150-C | https://modelmatic.uk/products/2013-international-durastar-flatbed-michelin-service-center-with-michelin-man-figure |
| 33150-B | 2013 International Durastar Box Van, United Parcel Service (UPS) | International | GL-HD15-33150-B | https://modelmatic.uk/products/2013-international-durastar-box-van-united-parcel-service-ups |
| 33150-A | 1969 Ford F-350 Ramp Truck Ford Performance with 1969 Ford Mustang Boss 302 #1 Mustang Clubs Racing Team | Ford | GL-HD15-33150-A | https://modelmatic.uk/products/1969-ford-f-350-ramp-truck-ford-performance-with-1969-ford-mustang-boss-302-1-mustang-clubs-racing-team |
| 42860-F | 2017 Ford F-150, Indiana Department of Natural Resources Conservation Officer | Ford | GL-HP29-42860-F | https://modelmatic.uk/products/2017-ford-f-150-indiana-department-of-natural-resources-conservation-officer |
| 42860-E | 2017 Dodge Durango, Utah Highway Patrol | Dodge | GL-HP29-42860-E | https://modelmatic.uk/products/2017-dodge-durango-utah-highway-patrol |
| 42860-D | 2001 Ford Crown Victoria Police Interceptor, Montana Highway Patrol | Ford | GL-HP29-42860-D | https://modelmatic.uk/products/2001-ford-crown-victoria-police-interceptor-montana-highway-patrol |
| 42860-C | 1977 Pontiac LeMans, Nevada Highway Patrol | Pontiac | GL-HP29-42860-C | https://modelmatic.uk/products/1977-pontiac-lemans-nevada-highway-patrol |
| 42860-B | 1977 Jeep DJ-5, Dallas, Texas | Jeep | GL-HP29-42860-B | https://modelmatic.uk/products/1977-jeep-dj-5-dallas-texas |
| 42860-A | 1972 Chevrolet C-10, Delaware State Police | Chevrolet | GL-HP29-42860-A | https://modelmatic.uk/products/1972-chevrolet-c-10-delaware-state-police |
| 32150-D | Greenlight Hitch & Tow, 2018 Dodge Durango with Glass Display Trailer | Dodge | GL-HT15-32150-D | https://modelmatic.uk/products/2018-dodge-durango-with-glass-display-trailer |
| 32150-C | Greenlight Hitch & Tow, 2018 Chevrolet Silverado 1500 with Flatbed Trailer | Chevrolet | GL-HT15-32150-C | https://modelmatic.uk/products/2018-chevrolet-silverado-1500-with-flatbed-trailer |
| 32150-B | Greenlight Hitch & Tow, 2017 Ram 2500 with Aerovault MKII Trailer | Dodge | GL-HT15-32150-B | https://modelmatic.uk/products/2017-ram-2500-with-aerovault-mkii-trailer |
| 32150-A | Greenlight Hitch & Tow, 1969 Ford F-100 Farm & Ranch Special (Long Bed) with Bale Throw Wagon | Ford | GL-HT15-32150-A | https://modelmatic.uk/products/1969-ford-f-100-farm-ranch-special-long-bed-with-bale-throw-wagon |
| 31070-C | Dallas, 1979 Ford LTD Country Squire, 1978 Chevrolet Corvette C3, Enclosed Car Hauler | Chevrolet | GL-HWHT06-31070-C | https://modelmatic.uk/products/dallas-1979-ford-ltd-country-squire-1978-chevrolet-corvette-c3-enclosed-car-hauler |
| 31070-B | Vanishing Point, 2018 Ram 2500, 1970 Dodge Challenger R/T, Enclosed Car Hauler | Dodge | GL-HWHT06-31070-B | https://modelmatic.uk/products/vanishing-point-2018-ram-2500-1970-dodge-challenger-r-t-enclosed-car-hauler |
| 31070-A | Charlie's Angels, 1972 Ford F-100, 1976 Ford Mustang II Cobra II, Enclosed Car Hauler | Ford | GL-HWHT06-31070-A | https://modelmatic.uk/products/charlies-angels-1972-ford-f-100-1976-ford-mustang-ii-cobra-ii-enclosed-car-hauler |
| 30006 | 1974 Ford F-250 Monster Truck, #19 GreenLight Racing Team | Ford | GL-HB-30006 | https://modelmatic.uk/products/1974-ford-f-250-monster-truck-19-greenlight-racing-team |
| 30010 | 2003 Ford Crown Victoria Police Port Authority of New York & New Jersey Police | Ford | GL-HB-30010 | https://modelmatic.uk/products/2003-ford-crown-victoria-police-port-authority-of-new-york-new-jersey-police |
| 30002 | 1988 Ford LTD Crown Victoria Wagon, Rosarito Beach, Baja California, Mexico Taxi | Ford | GL-HB-30002 | https://modelmatic.uk/products/1988-ford-ltd-crown-victoria-wagon-rosarito-beach-baja-california-mexico-taxi |
| 29989 | Bardahl, 1970 Chevrolet Camaro Mr. Bardahl | Chevrolet | GL-HB-29989 | https://modelmatic.uk/products/bardahl-1970-chevrolet-camaro-mr-bardahl |
| 29972 | 2013 Ford Mustang, Falken Tires | Ford | GL-HB-29972 | https://modelmatic.uk/products/2013-ford-mustang-falken-tires |
| 97050-F | 1984 Chevrolet Monte Carlo SS with Vintage Gas Pump | Chevrolet | GL-HS05-97050-F | https://modelmatic.uk/products/1984-chevrolet-monte-carlo-ss-with-vintage-gas-pump |
| 97050-E | 1978 Ford Mustang II Cobra II, White with Green Billboard Stripes and Spare Tyres | Ford | GL-HS05-97050-E | https://modelmatic.uk/products/1978-ford-mustang-ii-cobra-ii-white-with-green-billboard-stripes-and-spare-tires |
| 97050-D | 1974 Jeep CJ-5, Copper Metallic with Vintage Gas Pump | Jeep | GL-HS05-97050-D | https://modelmatic.uk/products/1974-jeep-cj-5-copper-metallic-with-vintage-gas-pump |
| 97050-C | 1970 Datsun 510 with Race Car Driver | Datsun | GL-HS05-97050-C | https://modelmatic.uk/products/1970-datsun-510-with-race-car-driver |
| 97050-B | 1968 Chevrolet Camaro SS with Vintage Gas Pump | Chevrolet | GL-HS05-97050-B | https://modelmatic.uk/products/1968-chevrolet-camaro-ss-with-vintage-gas-pump |
| 97050-A | 1962 Volkswagen Type 3 Squareback with Roof Rack and Surfboards | Volkswagen | GL-HS05-97050-A | https://modelmatic.uk/products/1962-volkswagen-type-3-squareback-with-roof-rack-and-surfboards |
| 44820-F | Graveyard Carz, 1970 Dodge Challenger R/T | Dodge | GL-HW22-44820-F | https://modelmatic.uk/products/graveyard-carz-1970-dodge-challenger-r-t |
| 44820-D | Entourage, 1965 Lincoln Continental Convertible | Lincoln | GL-HW22-44820-D | https://modelmatic.uk/products/entourage-1965-lincoln-continental-convertible |
| 44820-C | Little Miss Sunshine, 1978 Volkswagen Type 2 Bus | Volkswagen | GL-HW22-44820-C | https://modelmatic.uk/products/little-miss-sunshine-1978-volkswagen-type-2-bus |
| 44820-B | The Texas Chain Saw Massacre, 1971 Chevrolet C-10 | Chevrolet | GL-HW22-44820-B | https://modelmatic.uk/products/the-texas-chain-saw-massacre-1971-chevrolet-c-10 |
| 51157 | Peter Brock's Street Bre Datsun 240Z | Datsun | GL-MJ-51157 | https://modelmatic.uk/products/peter-brocks-street-bre-datsun-240z |
| 51206 | Supernatural, 1967 Chevrolet Impala Sport Sedan with Sam & Dean Figures | Chevrolet | GL-MJ-51206 | https://modelmatic.uk/products/supernatural-1967-chevrolet-impala-sport-sedan-with-sam-dean-figures |
| 51207 | Steve McQueen Bullitt, 1968 Ford Mustang GT with Steve McQueen Figure | Ford | GL-MJ-51207 | https://modelmatic.uk/products/steve-mcqueen-bullitt-1968-ford-mustang-gt-with-steve-mcqueen-figure |
| 29930-F | 1989 Mercury Grand Marquis Colony Park (White) | Mercury | GL-EW02-29930-F | https://modelmatic.uk/products/1989-mercury-grand-marquis-colony-park-white |
| 29930-E | 1986 Ford LTD Crown Victoria Wagon (Dark Gray Metallic) | Ford | GL-EW02-29930-E | https://modelmatic.uk/products/1986-ford-ltd-crown-victoria-wagon-dark-gray-metallic |
| 29930-D | 1968 Volkswagen Type 3 Panel Van (Velour Red) | Volkswagen | GL-EW02-29930-D | https://modelmatic.uk/products/1968-volkswagen-type-3-panel-van-velour-red |
| 29930-C | 1965 Volkswagen Type 3 Squareback (Birch Green with Roof Rack) | Volkswagen | GL-EW02-29930-C | https://modelmatic.uk/products/1965-volkswagen-type-3-squareback-birch-green-with-roof-rack |
| 29930-B | 1955 Chevrolet Nomad (Neptune Green/Sea Mist Green with Surfboard Rack) | Chevrolet | GL-EW02-29930-B | https://modelmatic.uk/products/1955-chevrolet-nomad-neptune-green-sea-mist-green-with-surfboard-rack |
| 29930-A | 1955 Chevrolet Two-Ten Handyman (Harvest Gold/India Ivory) | Chevrolet | GL-EW02-29930-A | https://modelmatic.uk/products/1955-chevrolet-two-ten-handyman-harvest-gold-india-ivory |
| 33140-C | 2016 Fleetwood Bounder, Caramel Kiss | Other | GL-HD14-33140-C | https://modelmatic.uk/products/2016-fleetwood-bounder-caramel-kiss |
| 33140-B | 2013 International Durastar Ambulance, Fire Department Emergency Medical Services ALS Unit | International | GL-HD14-33140-B | https://modelmatic.uk/products/2013-international-durastar-ambulance-fire-department-emergency-medical-services-als-unit |
| 33140-A | 1971 Chevy C-30 Ramp Truck Chevrolet Super Service 24 Hour Towing with 1968 Chevy C-10 | Chevrolet | GL-HD14-33140-A | https://modelmatic.uk/products/1971-chevy-c-30-ramp-truck-chevrolet-super-service-24-hour-towing-with-1968-chevy-c-10 |
| 27960-F | 1976 Jeep CJ-7 | Jeep | GL-BB20-27960-F | https://modelmatic.uk/products/1976-jeep-cj-7 |
| 27960-E | 1976 Ford Mustang II Cobra II | Ford | GL-BB20-27960-E | https://modelmatic.uk/products/1976-ford-mustang-ii-cobra-ii |
| 27960-D | 1975 Plymouth Fury Black Bandit Police | Plymouth | GL-BB20-27960-D | https://modelmatic.uk/products/1975-plymouth-fury-black-bandit-police |
| 27960-C | 1971 Datsun 240Z | Datsun | GL-BB20-27960-C | https://modelmatic.uk/products/1971-datsun-240z |
| 27960-B | 1969 Chevrolet Camaro Z/28 Black Bandit Trans Am Racing Team | Chevrolet | GL-BB20-27960-B | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-black-bandit-trans-am-racing-team |
| 27960-A | 1965 Volkswagen Type 3 Panel Van | Volkswagen | GL-BB20-27960-A | https://modelmatic.uk/products/1965-volkswagen-type-3-panel-van |
| 37150-F | 1978 Volkswagen Double Cab Pickup with Canopy | Volkswagen | GL-NR01-37150-F | https://modelmatic.uk/products/1978-volkswagen-double-cab-pickup-with-canopy |
| 37150-E | 1977 Dodge B-100 Van | Dodge | GL-NR01-37150-E | https://modelmatic.uk/products/1977-dodge-b-100-van |
| 37150-D | 1969 Volkswagen Type 2 Panel Van | Volkswagen | GL-NR01-37150-D | https://modelmatic.uk/products/1969-volkswagen-type-2-panel-van |
| 37150-C | 1971 Jeep DJ-5 | Jeep | GL-NR01-37150-C | https://modelmatic.uk/products/1971-jeep-dj-5 |
| 37150-A | 1939 Chevrolet Panel Truck | Chevrolet | GL-NR01-37150-A | https://modelmatic.uk/products/1939-chevrolet-panel-truck-1 |
| 29999 | 1990 Ford LTD Crown Victoria Wagon, Washington D.C. Fire Dept. | Ford | GL-HB-29999 | https://modelmatic.uk/products/1990-ford-ltd-crown-victoria-wagon-washington-d-c-fire-dept |
| 44830-D | The A-Team, 1967 Chevrolet Impala Sedan | Chevrolet | GL-HW23-44830-D | https://modelmatic.uk/products/the-a-team-1967-chevrolet-impala-sedan |
| 44830-B | Smokey and The Bandit II, 1977 Pontiac LeMans “Wedding Car” | Pontiac | GL-HW23-44830-B | https://modelmatic.uk/products/smokey-and-the-bandit-ii-1977-pontiac-lemans-wedding-car |
| 44820-E | Christine, Dennis Guilder's 1968 Dodge Charger | Dodge | GL-HW22-44820-E | https://modelmatic.uk/products/christine-dennis-guilders-1968-dodge-charger |
| 44820-A | Vanishing Point, 1970 Dodge Challenger R/T | Dodge | GL-HW22-44820-A | https://modelmatic.uk/products/vanishing-point-1970-dodge-challenger-r-t |
| 44810-F | Lost, 1977 Jeep CJ-7 "Dharma" Jeep | Jeep | GL-HW21-44810-F | https://modelmatic.uk/products/lost-1977-jeep-cj-7-dharma-jeep |
| 44810-E | Bad Boys II, 1968 Chevrolet Chevelle SS | Chevrolet | GL-HW21-44810-E | https://modelmatic.uk/products/bad-boys-ii-1968-chevrolet-chevelle-ss |
| 44810-D | Bad Boys, 1968 Chevrolet Camaro | Chevrolet | GL-HW21-44810-D | https://modelmatic.uk/products/bad-boys-1968-chevrolet-camaro |
| 44810-C | Groundhog Day, 1971 Chevrolet C-10 | Chevrolet | GL-HW21-44810-C | https://modelmatic.uk/products/groundhog-day-1971-chevrolet-c-10 |
| 44810-B | The Terminator, Sarah Connor’s 1983 Jeep CJ-7 Renegade | Jeep | GL-HW21-44810-B | https://modelmatic.uk/products/the-terminator-sarah-connor-s-1983-jeep-cj-7-renegade |
| 44810-A | The Greatest American Hero, 1978 Dodge Monaco | Dodge | GL-HW21-44810-A | https://modelmatic.uk/products/the-greatest-american-hero-1978-dodge-monaco |
| 47020-F | 2001 Nissan Skyline GT-R (BNR34) | Nissan | GL-TT04-47020-F | https://modelmatic.uk/products/2001-nissan-skyline-gt-r-bnr34 |
| 47020-E | 1972 Nissan Skyline 2000 GT-R (Red) | Nissan | GL-TT04-47020-E | https://modelmatic.uk/products/1972-nissan-skyline-2000-gt-r-red |
| 47020-D | 1972 Datsun 240Z, #5 Monte Carlo Rally Nissan Motor Co. Ltd. | Datsun | GL-TT04-47020-D | https://modelmatic.uk/products/1972-datsun-240z-5-monte-carlo-rally-nissan-motor-co-ltd |
| 47020-B | 1971 Nissan Skyline 2000 GT-R (White) | Nissan | GL-TT04-47020-B | https://modelmatic.uk/products/1971-nissan-skyline-2000-gt-r-white |
| 47020-A | 1969 Datsun 510 #95 Bob Leitzinger | Datsun | GL-TT04-47020-A | https://modelmatic.uk/products/1969-datsun-510-95-bob-leitzinger |
| 29910-F | 1985 Ford LTD Country Squire (Light Wheat with Wood Paneling) | Ford | GL-EW01-29910-F | https://modelmatic.uk/products/1985-ford-ltd-country-squire-light-wheat-with-wood-paneling |
| 29910-E | 1979 Ford LTD Country Squire (Midnight Blue) | Ford | GL-EW01-29910-E | https://modelmatic.uk/products/1979-ford-ltd-country-squire-midnight-blue |
| 29910-D | 1968 Volkswagen Type 3 Squareback (Lotus White with Roof Rack) | Volkswagen | GL-EW01-29910-D | https://modelmatic.uk/products/1968-volkswagen-type-3-squareback-lotus-white-with-roof-rack |
| 29910-C | 1965 Volkswagen Type 3 Panel Van (Light Grey) | Volkswagen | GL-EW01-29910-C | https://modelmatic.uk/products/1965-volkswagen-type-3-panel-van-light-grey |
| 29910-B | 1955 Chevrolet Two-Ten Handyman (Gypsy Red) | Chevrolet | GL-EW01-29910-B | https://modelmatic.uk/products/1955-chevrolet-two-ten-handyman-gypsy-red |
| 29910-A | 1955 Chevrolet Nomad (Glacier Blue and Shoreline) | Chevrolet | GL-EW01-29910-A | https://modelmatic.uk/products/1955-chevrolet-nomad-glacier-blue-and-shoreline |
| 29920-F | 1972 Volkswagen Type 2 Campmobile | Volkswagen | GL-VD07-29920-F | https://modelmatic.uk/products/1972-volkswagen-type-2-campmobile |
| 29920-E | 1969 Volkswagen Type 2 Double Cab Pickup with Roof Rack and Canopy | Volkswagen | GL-VD07-29920-E | https://modelmatic.uk/products/1969-volkswagen-type-2-double-cab-pickup-with-roof-rack-and-canopy |
| 29920-D | 1966 Volkswagen Type 3 Squareback | Volkswagen | GL-VD07-29920-D | https://modelmatic.uk/products/1966-volkswagen-type-3-squareback |
| 29920-C | 1964 Volkswagen Samba Bus, Hippie Peace & Love | Volkswagen | GL-VD07-29920-C | https://modelmatic.uk/products/1964-volkswagen-samba-bus-hippie-peace-love |
| 29920-B | 1963 Volkswagen Type 3 Panel Van with Roof Rack | Volkswagen | GL-VD07-29920-B | https://modelmatic.uk/products/1963-volkswagen-type-3-panel-van-with-roof-rack |
| 29920-A | 1953 Volkswagen Split Window Beetle #53 Nurburgring Racer | Volkswagen | GL-VD07-29920-A | https://modelmatic.uk/products/1953-volkswagen-split-window-beetle-53-nurburgring-racer |
| 29969 | 1969 Dodge Charger Daytona, Spirit of 76 Bristol 500 Limited | Dodge | GL-HB-29969 | https://modelmatic.uk/products/1969-dodge-charger-daytona-spirit-of-76-bristol-500-limited |
| 34050-D | 1971 Airstream Double-Axle Land Yacht Safari (Unrestored) | Other | GL-HH05-34050-D | https://modelmatic.uk/products/1971-airstream-double-axle-land-yacht-safari-unrestored |
| 49010-F | Yellow, Orange, Red and Brown, 1972 Chevrolet K-10 Monster Truck | Chevrolet | GL-KC01-49010-F | https://modelmatic.uk/products/yellow-orange-red-and-brown-1972-chevrolet-k-10-monster-truck |
| 49010-E | Maroon with White Stripes , 1979 Ford F-250 Monster Truck | Ford | GL-KC01-49010-E | https://modelmatic.uk/products/maroon-with-white-stripes-1979-ford-f-250-monster-truck |
| 49010-C | King Kong, 1975 Ford F-250 Monster Truck | Ford | GL-KC01-49010-C | https://modelmatic.uk/products/king-kong-1975-ford-f-250-monster-truck |
| 49010-B | USA-1, 1970 Chevrolet K-10 Monster Truck | Chevrolet | GL-KC01-49010-B | https://modelmatic.uk/products/usa-1-1970-chevrolet-k-10-monster-truck |
| 41060-F | 2016 Ford F-150, Goodyear Tire & Service | Ford | GL-RE06-41060-F | https://modelmatic.uk/products/2016-ford-f-150-goodyear-tire-service |
| 41060-E | 1939 Chevrolet Panel Truck, Red Crown Gasoline | Chevrolet | GL-RE06-41060-E | https://modelmatic.uk/products/1939-chevrolet-panel-truck-red-crown-gasoline |
| 41060-D | 1972 Ford F-100, Pennzoil | Ford | GL-RE06-41060-D | https://modelmatic.uk/products/1972-ford-f-100-pennzoil |
| 41060-C | 1968 Volkswagen Type 2 Double Cab, Standard Oil Change & Service | Volkswagen | GL-RE06-41060-C | https://modelmatic.uk/products/1968-volkswagen-type-2-double-cab-standard-oil-change-service |
| 41060-B | 1965 Dodge D-100, Gulf Auto Repair & Tune Up | Dodge | GL-RE06-41060-B | https://modelmatic.uk/products/1965-dodge-d-100-gulf-auto-repair-tune-up |
| 41060-A | 1956 Ford F-100 with Drop-in Tow Hook, Caltex | Ford | GL-RE06-41060-A | https://modelmatic.uk/products/1956-ford-f-100-with-drop-in-tow-hook-caltex |
| 47010-E | 1971 Datsun 510, #85 Raydaddy Auto | Datsun | GL-TT03-47010-E | https://modelmatic.uk/products/1971-datsun-510-85-raydaddy-auto |
| 47010-D | 1972 Datsun 510, #85 Brock Racing Enterprises (BRE), Bobby Allison | Datsun | GL-TT03-47010-D | https://modelmatic.uk/products/1972-datsun-510-85-brock-racing-enterprises-bre-bobby-allison |
| 47010-C | 1972 Nissan Skyline 2000 GT-R | Nissan | GL-TT03-47010-C | https://modelmatic.uk/products/1972-nissan-skyline-2000-gt-r |
| 47010-B | 1970 Datsun 240Z, #301 La Carrera Panamericana Rally 2015 Mexico | Datsun | GL-TT03-47010-B | https://modelmatic.uk/products/1970-datsun-240z-301-la-carrera-panamericana-rally-2015-mexico |
| 47010-A | 1971 Nissan Skyline 2000 GT-R | Nissan | GL-TT03-47010-A | https://modelmatic.uk/products/1971-nissan-skyline-2000-gt-r |
| 51156 | 1971 Datsun 240Z, Koban Police | Datsun | GL-MJ-51156 | https://modelmatic.uk/products/1971-datsun-240z-koban-police |
| 32140-D | Greenlight Hitch & Tow, 2017 Ram 2500 and Double-Axle Dump Trailer | Dodge | GL-HT14-32140-D | https://modelmatic.uk/products/2017-ram-2500-and-double-axle-dump-trailer |
| 32140-C | Greenlight Hitch & Tow, 2016 Ford F-150 with Blue Livestock Trailer | Ford | GL-HT14-32140-C | https://modelmatic.uk/products/2016-ford-f-150-with-blue-livestock-trailer |
| 32140-B | Greenlight Hitch & Tow, 2015 Chevy Silverado and Heavy Duty Car Hauler | Chevrolet | GL-HT14-32140-B | https://modelmatic.uk/products/2015-chevy-silverado-and-heavy-duty-car-hauler |
| 32140-A | Greenlight Hitch & Tow, 1961 Volkswagen Type 3 Squareback with Teardrop Trailer | Volkswagen | GL-HT14-32140-A | https://modelmatic.uk/products/1961-volkswagen-type-3-squareback-with-teardrop-trailer |
| 29968 | 1971 F-100 Explorer Special (Long Bed), Lime Gold Metallic | Other | GL-HB-29968 | https://modelmatic.uk/products/1971-f-100-explorer-special-long-bed-lime-gold-metallic |
| 29967 | 1970 F-100 Explorer Special (Long Bed), Grabber Blue | Other | GL-HB-29967 | https://modelmatic.uk/products/1970-f-100-explorer-special-long-bed-grabber-blue |
| 29957 | 1971 Ford F-100 with Bed Cover | Ford | GL-HB-29957 | https://modelmatic.uk/products/1971-ford-f-100-with-bed-cover |
| 29956 | 1973 Volkswagen Type 2 (T2B) Van‏ with Surf Boards | Volkswagen | GL-HB-29956 | https://modelmatic.uk/products/1973-volkswagen-type-2-t2b-van-with-surf-boards |
| 29949 | 1965 Shelby GT-350, Reynolds Ford "Super Horse" driven by Mike Gray | Shelby | GL-HB-29949 | https://modelmatic.uk/products/1965-shelby-gt-350-reynolds-ford-super-horse-driven-by-mike-gray |
| 29944 | BFGoodrich Vintage Ad Cars, 2001 Nissan Skyline GT-R (R34) "Track Meat" | Nissan | GL-HB-29944 | https://modelmatic.uk/products/bfgoodrich-vintage-ad-cars-2001-nissan-skyline-gt-r-r34-track-meat |
| 29941 | 2018 Chevrolet Silverado 1500 Z71 Crew Cab Midnight Edition | Chevrolet | GL-HB-29941 | https://modelmatic.uk/products/2018-chevrolet-silverado-1500-z71-crew-cab-midnight-edition |
| 45050-C | 2018 International WorkStar Tanker Truck, Chevron | International | GL-SD05-45050-C | https://modelmatic.uk/products/2018-international-workstar-tanker-truck-chevron |
| 45050-B | 2018 International WorkStar Platform Stake Truck | International | GL-SD05-45050-B | https://modelmatic.uk/products/2018-international-workstar-platform-stake-truck |
| 45050-A | 2018 International WorkStar Construction Dump Truck | International | GL-SD05-45050-A | https://modelmatic.uk/products/2018-international-workstar-construction-dump-truck-1 |
| 97040-F | Classic Volkswagen Beetle with Backpacker | Volkswagen | GL-HS04-97040-F | https://modelmatic.uk/products/classic-volkswagen-beetle-with-backpacker |
| 97040-E | 2002 Nissan Skyline GT-R (R34) with Spare Tyres | Nissan | GL-HS04-97040-E | https://modelmatic.uk/products/2002-nissan-skyline-gt-r-r34-with-spare-tyres |
| 97040-D | 1978 GMC Vandura Custom with Gas Pump | GMC | GL-HS04-97040-D | https://modelmatic.uk/products/1978-gmc-vandura-custom-with-gas-pump |
| 97040-C | 1971 Volkswagen Type 2 Panel Van with Surfboards | Volkswagen | GL-HS04-97040-C | https://modelmatic.uk/products/1971-volkswagen-type-2-panel-van-with-surfboards |
| 97040-B | 1969 Chevrolet Camaro Convertible with Woman in Dress | Chevrolet | GL-HS04-97040-B | https://modelmatic.uk/products/1969-chevrolet-camaro-convertible-with-woman-in-dress |
| 97040-A | 1965 Shelby Cobra with Race Car Driver | Shelby | GL-HS04-97040-A | https://modelmatic.uk/products/1965-shelby-cobra-with-race-car-driver |
| 42850-F | 2016 Ford Police Interceptor Utility, Georgia State Patrol | Ford | GL-HP28-42850-F | https://modelmatic.uk/products/2016-ford-police-interceptor-utility-georgia-state-patrol |
| 42850-E | 2010 Ford Crown Victoria Police Interceptor, City of Orlando, Florida | Ford | GL-HP28-42850-E | https://modelmatic.uk/products/2010-ford-crown-victoria-police-interceptor-city-of-orlando-florida |
| 42850-D | 2008 Dodge Charger, Policia de Puerto Rico Autopistas Highway Patrol | Dodge | GL-HP28-42850-D | https://modelmatic.uk/products/2008-dodge-charger-policia-de-puerto-rico-autopistas-highway-patrol |
| 42850-C | 1987 GMC Vandura, New York City Police Dept (NYPD) | GMC | GL-HP28-42850-C | https://modelmatic.uk/products/1987-gmc-vandura-new-york-city-police-dept-nypd |
| 42850-B | 1977 Pontiac LeMans, Denton, Texas | Pontiac | GL-HP28-42850-B | https://modelmatic.uk/products/1977-pontiac-lemans-denton-texas |
| 42850-A | 1977 Plymouth Fury, Tennessee State Police | Plymouth | GL-HP28-42850-A | https://modelmatic.uk/products/1977-plymouth-fury-tennessee-state-police |
| 31060-C | The Terminator, 1977 Dodge Ramcharger, 1977 Dodge Monaco Metropolitan Police, Flatbed Trailer | Dodge | GL-HWHT05-31060-C | https://modelmatic.uk/products/the-terminator-1977-dodge-ramcharger-1977-dodge-monaco-metropolitan-police-flatbed-trailer |
| 31060-B | The A-Team, 2015 Chevy Silverado, 1983 GMC Vandura with Bullet Holes, Enclosed Car Hauler | Chevrolet | GL-HWHT05-31060-B | https://modelmatic.uk/products/the-a-team-2015-chevy-silverado-1983-gmc-vandura-with-bullet-holes-enclosed-car-hauler |
| 31060-A | Starsky and Hutch, 1972 Ford F-100, 1976 Ford Gran Torino, Enclosed Car Hauler | Ford | GL-HWHT05-31060-A | https://modelmatic.uk/products/starsky-and-hutch-1972-ford-f-100-1976-ford-gran-torino-enclosed-car-hauler |
| 37140-F | 1979 Pontiac Trans Am, Black (Kissimmee 2017) | Pontiac | GL-MA02-37140-F | https://modelmatic.uk/products/1979-pontiac-trans-am-black-kissimmee-2017 |
| 37140-E | 1978 Ford Mustang II King Cobra, Red (Kansas City 2012) | Ford | GL-MA02-37140-E | https://modelmatic.uk/products/1978-ford-mustang-ii-king-cobra-red-kansas-city-2012 |
| 37140-D | 1974 Jeep CJ-5, Green (Dallas 2017) | Jeep | GL-MA02-37140-D | https://modelmatic.uk/products/1974-jeep-cj-5-green-dallas-2017 |
| 37140-C | 1971 Volkswagen Double Cab Pickup, Burgundy and Silver (Houston 2015) | Volkswagen | GL-MA02-37140-C | https://modelmatic.uk/products/1971-volkswagen-double-cab-pickup-burgundy-and-silver-houston-2015 |
| 37140-B | 1970 Datsun 240Z, Blue (Seattle 2014) | Datsun | GL-MA02-37140-B | https://modelmatic.uk/products/1970-datsun-240z-blue-seattle-2014 |
| 37140-A | 1965 Lincoln Continental Convertible, Black (Indianapolis 2016) | Lincoln | GL-MA02-37140-A | https://modelmatic.uk/products/1965-lincoln-continental-convertible-black-indianapolis-2016 |
| 33130-C | 2013 International Durastar Box Van BFGoodrich Tires “Take Control” | International | GL-HD13-33130-C | https://modelmatic.uk/products/2013-international-durastar-box-van-bfgoodrich-tires-take-control |
| 33130-B | 1972 Condor II RV, White with Orange, Red and Maroon Stripes | Other | GL-HD13-33130-B | https://modelmatic.uk/products/1972-condor-ii-rv-white-with-orange-red-and-maroon-stripes |
| 33130-A | 1968 Ford F-350 Ramp Truck with 1966 Shelby Mustang GT350H | Shelby | GL-HD13-33130-A | https://modelmatic.uk/products/1968-ford-f-350-ramp-truck-with-1966-shelby-mustang-gt350h |
| 42840-F | 2016 Ford Police Interceptor Utility, Maine State Police | Ford | GL-HP27-42840-F | https://modelmatic.uk/products/2016-ford-police-interceptor-utility-maine-state-police |
| 42840-E | 2011 Dodge Charger Pursuit, Texas Highway Patrol | Dodge | GL-HP27-42840-E | https://modelmatic.uk/products/2011-dodge-charger-pursuit-texas-highway-patrol |
| 42840-D | 2008 Ford Crown Victoria Police Interceptor, Baltimore, Maryland Police Department | Ford | GL-HP27-42840-D | https://modelmatic.uk/products/2008-ford-crown-victoria-police-interceptor-baltimore-maryland-police-department |
| 42840-C | 1978 Plymouth Fury, Minnesota State Patrol | Plymouth | GL-HP27-42840-C | https://modelmatic.uk/products/1978-plymouth-fury-minnesota-state-patrol |
| 42840-B | 1978 Dodge Monaco, California Highway Patrol | Dodge | GL-HP27-42840-B | https://modelmatic.uk/products/1978-dodge-monaco-california-highway-patrol |
| 42840-A | 1975 Gran Ford Torino, San Diego, California Police | Ford | GL-HP27-42840-A | https://modelmatic.uk/products/1975-gran-ford-torino-san-diego-california-police |
| 35100-F | 2018 Chevrolet Silverado W/T | Chevrolet | GL-BC04-35100-F | https://modelmatic.uk/products/2018-chevrolet-silverado-w-t |
| 35100-E | 2016 Ford F-150, New York City Department of Parks & Recreation | Ford | GL-BC04-35100-E | https://modelmatic.uk/products/2016-ford-f-150-new-york-city-department-of-parks-recreation |
| 35100-D | 1972 Ford F-100, Pure Oil Co. Firebird Racing Gasoline | Ford | GL-BC04-35100-D | https://modelmatic.uk/products/1972-ford-f-100-pure-oil-co-firebird-racing-gasoline |
| 35100-C | 1972 GMC Vandura | GMC | GL-BC04-35100-C | https://modelmatic.uk/products/1972-gmc-vandura |
| 35100-B | 1970 Chevy C-10 with Ladder Rack | Chevrolet | GL-BC04-35100-B | https://modelmatic.uk/products/1970-chevy-c-10-with-ladder-rack |
| 35100-A | 1956 Ford F-100 Tow Truck, Mel’s Garage Gulf Oil | Ford | GL-BC04-35100-A | https://modelmatic.uk/products/1956-ford-f-100-tow-truck-mel-s-garage-gulf-oil |
| 41050-F | 2014 Ram 1500 with Camper Shell, Pennzoil "Not just oil, Pennzoil" | Dodge | GL-RE05-41050-F | https://modelmatic.uk/products/2014-ram-1500-with-camper-shell-pennzoil-not-just-oil-pennzoil |
| 41050-E | 1970 Datsun 240Z, Caltex | Datsun | GL-RE05-41050-E | https://modelmatic.uk/products/1970-datsun-240z-caltex |
| 41050-D | 1969 Ford F-100, Quaker State | Ford | GL-RE05-41050-D | https://modelmatic.uk/products/1969-ford-f-100-quaker-state |
| 41050-C | 1966 Ford Baja Bronco, BFGoodrich | Ford | GL-RE05-41050-C | https://modelmatic.uk/products/1966-ford-baja-bronco-bfgoodrich |
| 41050-B | 1939 Chevrolet Panel Truck, Michelin | Chevrolet | GL-RE05-41050-B | https://modelmatic.uk/products/1939-chevrolet-panel-truck-michelin |
| 41050-A | 1956 Ford F-100 with Drop-in Tow Hook, Pure Oil 'Be Sure With Pure' | Ford | GL-RE05-41050-A | https://modelmatic.uk/products/1956-ford-f-100-with-drop-in-tow-hook-pure-oil-be-sure-with-pure |
| 29900-E | 2001 Nissan Skyline GT-R (R34) | Nissan | GL-TT02-29900-E | https://modelmatic.uk/products/2001-nissan-skyline-gt-r-r34 |
| 29900-D | 1971 Datsun Safari Z, #11 East African Safari Rally, Edgar Hermann and Hans Schuller | Datsun | GL-TT02-29900-D | https://modelmatic.uk/products/1971-datsun-safari-z-11-east-african-safari-rally-edgar-hermann-and-hans-schuller |
| 29900-C | 1971 Datsun 510, #46 Brock Racing Enterprises (BRE), John Morton | Datsun | GL-TT02-29900-C | https://modelmatic.uk/products/1970-datsun-510-bre |
| 29900-B | 1970 Datsun 510 | Datsun | GL-TT02-29900-B | https://modelmatic.uk/products/1970-datsun-510 |
| 29900-A | 1968 Datsun 510 Street Racer | Datsun | GL-TT02-29900-A | https://modelmatic.uk/products/1968-datsun-510-street-racer |
| 51147 | 2016 Nissan GT-R (R35), Tuner Crate | Nissan | GL-HTMJ-51147 | https://modelmatic.uk/products/2016-nissan-gt-r-r35 |
| 33120-C | 2013 International Durastar Box Van Michelin Tyres "Michelin Man" | International | GL-HD12-33120-C | https://modelmatic.uk/products/2013-international-durastar-box-van-michelin-tyres-michelin-man |
| 33120-B | 2013 International Durastar Flatbed BFGoodrich 24-Hour Tyre Service with Repair Man Figure | International | GL-HD12-33120-B | https://modelmatic.uk/products/2013-international-durastar-flatbed-bfgoodrich-24-hour-tyre-service-with-repair-man-figure |
| 33120-A | 1972 Chevy C-30 Ramp Truck with 1968 Chevrolet Impala SS | Chevrolet | GL-HD12-33120-A | https://modelmatic.uk/products/1972-chevy-c-30-ramp-truck-with-1968-chevrolet-impala-ss |
| 31050-C | 2015 Ford F-150, 2012 Shelby GT500 Pennzoil, Enclosed Car Hauler | Shelby | GL-RHT01-31050-C | https://modelmatic.uk/products/2015-ford-f-150-2012-shelby-gt500-pennzoil-enclosed-car-hauler |
| 31050-B | 2017 Ram 2500, 2017 Dodge Charger Hellcat Michelin Tyres, Enclosed Car Hauler | Dodge | GL-RHT01-31050-B | https://modelmatic.uk/products/2017-ram-2500-2017-dodge-charger-hellcat-michelin-tyres-enclosed-car-hauler |
| 31050-A | 1954 Ford F-100, Coventry Motors 289 Cobra Walnut Creek, Flatbed Trailer | Ford | GL-RHT01-31050-A | https://modelmatic.uk/products/1954-ford-f-100-coventry-motors-289-cobra-walnut-creek-flatbed-trailer |
| 45040-C | 2018 International WorkStar Tanker Truck, Gulf Oil | International | GL-SD04-45040-C | https://modelmatic.uk/products/2018-international-workstar-tanker-truck-gulf-oil |
| 45040-B | 2018 International WorkStar Platform Stake Truck with Wood Effect | International | GL-SD04-45040-B | https://modelmatic.uk/products/2018-international-workstar-platform-stake-truck-with-wood-effect |
| 45040-A | 2018 International WorkStar Construction Dump Truck | International | GL-SD04-45040-A | https://modelmatic.uk/products/2018-international-workstar-construction-dump-truck |
| 27940-F | 2018 Chevrolet Silverado (100th Anniversary of Chevy Trucks) | Chevrolet | GL-AC06-27940-F | https://modelmatic.uk/products/2018-chevrolet-silverado-100th-anniversary-of-chevy-trucks |
| 27940-E | 2016 Dodge Charger Police Michigan State Police (100th Anniversary Patrol Car) | Dodge | GL-AC06-27940-E | https://modelmatic.uk/products/2016-dodge-charger-police-michigan-state-police-100th-anniversary-patrol-car |
| 27940-D | 1979 Pontiac Trans Am (10th Anniversary Edition) | Pontiac | GL-AC06-27940-D | https://modelmatic.uk/products/1979-pontiac-trans-am-10th-anniversary-edition |
| 27940-C | 1979 Jeep CJ-5 (Silver Anniversary Edition) | Jeep | GL-AC06-27940-C | https://modelmatic.uk/products/1979-jeep-cj-5-silver-anniversary-edition |
| 27940-B | 1968 Chevrolet C-10 (100th Anniversary of Chevy Trucks) | Chevrolet | GL-AC06-27940-B | https://modelmatic.uk/products/1968-chevrolet-c-10-100th-anniversary-of-chevy-trucks |
| 27940-A | 1954 Ford F-100 Truck (STP 65th Anniversary) | Ford | GL-AC06-27940-A | https://modelmatic.uk/products/1954-ford-f-100-truck-stp-65th-anniversary |
| 29946 | 1973 Ford Falcon XB Custom, Red Pepper with Black Stripes | Ford | GL-HB-29946 | https://modelmatic.uk/products/1973-ford-falcon-xb-custom-red-pepper-with-black-stripes |
| 29939 | 1983 GMC Vandura Custom, White | GMC | GL-HB-29939 | https://modelmatic.uk/products/1983-gmc-vandura-custom-white |
| 29938 | 2018 Chevrolet Silverado 1500 Crew Cab High Country Special Edition | Chevrolet | GL-HB-29938 | https://modelmatic.uk/products/2018-chevrolet-silverado-1500-crew-cab-high-country-special-edition |
| 27950-F | 2017 Ford GT | Ford | GL-BB19-27950-F | https://modelmatic.uk/products/2017-ford-gt |
| 27950-E | 1978 Ford Mustang II King Cobra | Ford | GL-BB19-27950-E | https://modelmatic.uk/products/1978-ford-mustang-ii-king-cobra |
| 27950-D | 1970 Jeep CJ-5 | Jeep | GL-BB19-27950-D | https://modelmatic.uk/products/1970-jeep-cj-5 |
| 27950-C | 1980 GMC Vandura | GMC | GL-BB19-27950-C | https://modelmatic.uk/products/1980-gmc-vandura |
| 27950-B | 1969 Ford Mustang Black Bandit Trans Am Racing Team | Ford | GL-BB19-27950-B | https://modelmatic.uk/products/1969-ford-mustang-black-bandit-trans-am-racing-team |
| 27950-A | 1968 Datsun 510 | Datsun | GL-BB19-27950-A | https://modelmatic.uk/products/1968-datsun-510 |
| 44800-F | Supernatural, 1969 Ford F-100 | Ford | GL-HW20-44800-F | https://modelmatic.uk/products/supernatural-1969-ford-f-100 |
| 44800-E | Graveyard Carz, 1971 Plymouth 'Cuda | Plymouth | GL-HW20-44800-E | https://modelmatic.uk/products/graveyard-carz-1971-plymouth-cuda |
| 44800-D | Graveyard Carz, 1970 Plymouth Road Runner | Plymouth | GL-HW20-44800-D | https://modelmatic.uk/products/graveyard-carz-1970-plymouth-road-runner |
| 44800-C | Charlie's Angels, Jeep CJ-5 | Jeep | GL-HW20-44800-C | https://modelmatic.uk/products/charlies-angels-jeep-cj-5 |
| 44800-B | Elvis Presley, 1954 Ford F-100 Truck Crown Electric Company | Ford | GL-HW20-44800-B | https://modelmatic.uk/products/elvis-presley-1954-ford-f-100-truck-crown-electric-company |
| 44800-A | Hawaii Five-0, 1967 Ford Custom Honolulu Hawaii Police | Ford | GL-HW20-44800-A | https://modelmatic.uk/products/hawaii-five-0-1967-ford-custom-honolulu-hawaii-police |
| 32130-D | Greenlight Hitch & Tow, 2016 Ram 2500 and Glass Display Trailer, Graveyard Carz | Dodge | GL-HT13-32130-D | https://modelmatic.uk/products/2016-ram-2500-and-glass-display-trailer-graveyard-carz |
| 32130-C | Greenlight Hitch & Tow, 2016 Ford F-150 Michelin Tyres and Michelin Tyres Racing Trailer | Ford | GL-HT13-32130-C | https://modelmatic.uk/products/2016-ford-f-150-michelin-tyres-and-michelin-tyres-racing-trailer |
| 32130-B | Greenlight Hitch & Tow, 2015 Chevy Silverado and Gooseneck Trailer | Chevrolet | GL-HT13-32130-B | https://modelmatic.uk/products/2015-chevy-silverado-and-gooseneck-trailer |
| 32130-A | Greenlight Hitch & Tow, 1954 Ford F-100 and Utility Trailer | Ford | GL-HT13-32130-A | https://modelmatic.uk/products/1954-ford-f-100-and-utility-trailer |
| 51150 | 2002 Nissan GT-R (R34), Falken Tires | Nissan | GL-MJ-51150 | https://modelmatic.uk/products/2002-nissan-gt-r-r34-falken-tires |
| 51146 | 2016 Nissan GT-R (R35), STP | Nissan | GL-MJ-51146 | https://modelmatic.uk/products/2016-nissan-gt-r-r35-stp |
| 51148-A | Volkswagen Type 2 Crew Cab Pick-up, Gas Monkey Garage | Volkswagen | GL-HTMJ-51148-A | https://modelmatic.uk/products/volkswagen-type-2-crew-cab-pick-up-gas-monkey-garage |
| 51148-B | Volkswagen Type 2 Panel Van, Gas Monkey Garage | Volkswagen | GL-HTMJ-51148-B | https://modelmatic.uk/products/volkswagen-type-2-panel-van-gas-monkey-garage |
| 29922 | 1968 Chevy C10 Cheyenne with Silver Streak Camper | Chevrolet | GL-HB-29922 | https://modelmatic.uk/products/1968-chevy-c10-cheyenne-with-silver-streak-camper-1 |
| 29935 | 1970 Chevy C-30 Ramp Truck with 1971 Chevrolet Camaro Z/28 | Chevrolet | GL-HB-29935 | https://modelmatic.uk/products/1970-chevy-c-30-ramp-truck-with-1971-chevrolet-camaro-z-28 |
| 29937 | 1978 Ford Mustang II King Cobra, Black & Gold | Ford | GL-HB-29937 | https://modelmatic.uk/products/1978-ford-mustang-ii-king-cobra-black-gold |
| 29932 | 1965 Lincoln Continental Convertible Top-Up, Huron Blue with White Soft Top | Lincoln | GL-HB-29932 | https://modelmatic.uk/products/1965-lincoln-continental-convertible-top-up-huron-blue-with-white-soft-top |
| 29891 | 2010 Ford Crown Victoria Police Interceptor United States Postal Service (USPS) | Ford | GL-HB-29891 | https://modelmatic.uk/products/2010-ford-crown-victoria-police-interceptor-united-states-postal-service-usps |
| 29919 | 2008 Ford Mustang Terlingua Racing Team #07 | Ford | GL-HB-29919 | https://modelmatic.uk/products/2008-ford-mustang-terlingua-racing-team-07 |
| 29918 | 1965 Shelby GT350 Terlingua Team Car #98BP | Shelby | GL-HB-29918 | https://modelmatic.uk/products/1965-shelby-gt350-terlingua-team-car-98bp |
| 29929 | 2017 Kenworth T2000 Gulf Oil Racing Transporter | Kenworth | GL-HB-29929 | https://modelmatic.uk/products/2017-kenworth-t2000-gulf-oil-racing-transporter |
| 42823 | 2016 Ford Interceptor Utility Official Fire Department City of New York (FDNY) with FDNY Squad Number Decal Sheet | Ford | GL-HB-42823 | https://modelmatic.uk/products/2016-ford-interceptor-utility-official-fire-department-city-of-new-york-fdny-with-fdny-squad-number-decal-sheet |
| 45030-C | 2017 International WorkStar Tanker Truck, Pennzoil Quaker State | International | GL-SD03-45030-C | https://modelmatic.uk/products/2017-international-workstar-tanker-truck-pennzoil-quaker-state |
| 45030-B | 2017 International WorkStar Platform Stake Truck, New York City Police Department (NYPD) with Public Safety Accessories | International | GL-SD03-45030-B | https://modelmatic.uk/products/2017-international-workstar-platform-stake-truck-new-york-city-police-department-nypd-with-public-safety-accessories |
| 45030-A | 2017 International WorkStar Construction Dump Truck | International | GL-SD03-45030-A | https://modelmatic.uk/products/2017-international-workstar-construction-dump-truck-1 |
| 97030-F | Volkswagen Type 2 Crew Cab Pick-Up "Doka" with Surfboard | Volkswagen | GL-HS03-97030-F | https://modelmatic.uk/products/volkswagen-type-2-crew-cab-pick-up-doka-with-surfboard |
| 97030-E | 2011 Nissan GT-R (R35) with Race Car Driver | Nissan | GL-HS03-97030-E | https://modelmatic.uk/products/2011-nissan-gt-r-r35-with-race-car-driver |
| 97030-D | 1991 Jeep YJ with Mud Spray and Spare Tyres | Jeep | GL-HS03-97030-D | https://modelmatic.uk/products/1991-jeep-yj-with-mud-spray-and-spare-tyres |
| 97030-C | 1981 GMC Vandura Custom with Backpacker | GMC | GL-HS03-97030-C | https://modelmatic.uk/products/1981-gmc-vandura-custom-with-backpacker |
| 97030-B | 1955 Chevy Bel Air with Woman in Dress | Chevrolet | GL-HS03-97030-B | https://modelmatic.uk/products/1955-chevy-bel-air-with-woman-in-dress |
| 97030-A | 1954 Ford F-100 with Vintage Ford Motor Company Gas Pump | Ford | GL-HS03-97030-A | https://modelmatic.uk/products/1954-ford-f-100-with-vintage-ford-motor-company-gas-pump |
| 42830-F | 2017 Dodge Charger Pursuit, Windsor, Ontario, Canada (150th Anniversary Edition) | Dodge | GL-HP26-42830-F | https://modelmatic.uk/products/2017-dodge-charger-pursuit-windsor-ontario-canada-150th-anniversary-edition |
| 42830-E | 2016 Ford Interceptor Utility, Tombstone, Arizona Marshal | Ford | GL-HP26-42830-E | https://modelmatic.uk/products/2016-ford-interceptor-utility-tombstone-arizona-marshal |
| 42830-D | 2011 Ford Crown Victoria Police Interceptor, Homeland Security Federal Protective Service Police | Ford | GL-HP26-42830-D | https://modelmatic.uk/products/2011-ford-crown-victoria-police-interceptor-homeland-security-federal-protective-service-police |
| 42830-C | 1978 Plymouth Fury, Virginia State Police | Plymouth | GL-HP26-42830-C | https://modelmatic.uk/products/1978-plymouth-fury-virginia-state-police |
| 42830-B | 1976 Pontiac LeMans, Missouri State Highway Patrol | Pontiac | GL-HP26-42830-B | https://modelmatic.uk/products/1976-pontiac-lemans-missouri-state-highway-patrol |
| 42830-A | 1976 Ford Torino, Boston Massachusetts Police | Ford | GL-HP26-42830-A | https://modelmatic.uk/products/1976-ford-torino-boston-massachusetts-police |
| 41040-F | 2017 Ram 2500 Power Wagon, STP Air Filter | Dodge | GL-RE04-41040-F | https://modelmatic.uk/products/2017-ram-2500-power-wagon-stp-air-filter |
| 41040-E | 1971 Datsun 240Z, Shell Oil | Datsun | GL-RE04-41040-E | https://modelmatic.uk/products/1971-datsun-240z-shell-oil |
| 41040-D | 1970 Ford F-100, Texaco Filling Station | Ford | GL-RE04-41040-D | https://modelmatic.uk/products/1970-ford-f-100-texaco-filling-station |
| 41040-C | 1956 Ford F-100 with Drop-in Tow Hook, Gulf Oil | Ford | GL-RE04-41040-C | https://modelmatic.uk/products/1956-ford-f-100-with-drop-in-tow-hook-gulf-oil |
| 41040-B | 1939 Chevrolet Panel Truck, Goodyear Tires | Chevrolet | GL-RE04-41040-B | https://modelmatic.uk/products/1939-chevrolet-panel-truck-goodyear-tires |
| 41040-A | 1939 Chevrolet Panel Truck, Shell Oil | Chevrolet | GL-RE04-41040-A | https://modelmatic.uk/products/1939-chevrolet-panel-truck-shell-oil |
| 44790-F | John Wick: Chapter 2 (2017), 2008 Ford Crown Victoria Taxi | Ford | GL-HW19-44790-F | https://modelmatic.uk/products/john-wick-chapter-2-2017-2008-ford-crown-victoria-taxi |
| 44790-E | John Wick (2014), 2011 Dodge Charger SXT | Dodge | GL-HW19-44790-E | https://modelmatic.uk/products/john-wick-2014-2011-dodge-charger-sxt |
| 29890-E | 1977 Volkswagen T2 Type 2 Double Cab Rotterdam, Netherlands Police | Volkswagen | GL-VD06-29890-E | https://modelmatic.uk/products/1977-volkswagen-t2-type-2-double-cab-rotterdam-netherlands-police |
| 29890-D | 1975 Volkswagen T2 Type 2 Double Cab 'Volkswagen Body Repairs' | Volkswagen | GL-VD06-29890-D | https://modelmatic.uk/products/1975-volkswagen-t2-type-2-double-cab-volkswagen-body-repairs |
| 29890-C | 1971 Volkswagen Type 2 Panel Van with Roof Rack | Volkswagen | GL-VD06-29890-C | https://modelmatic.uk/products/1971-volkswagen-type-2-panel-van-with-roof-rack |
| 29890-B | 1964 Volkswagen Samba Bus "School Bus" | Volkswagen | GL-VD06-29890-B | https://modelmatic.uk/products/1964-volkswagen-samba-bus-school-bus |
| 29890-F | Volkswagen Beetle Taxi Mexico City, Mexico, Red and Gold | Volkswagen | GL-VD06-29890-F | https://modelmatic.uk/products/volkswagen-beetle-taxi-mexico-city-mexico-red-and-gold |
| 29890-A | 1950 Volkswagen Split Window Beetle | Volkswagen | GL-VD06-29890-A | https://modelmatic.uk/products/1950-volkswagen-split-window-beetle |
| 42820-F | 2016 Dodge Charger, California Highway Patrol | Dodge | GL-HP25-42820-F | https://modelmatic.uk/products/2016-dodge-charger-california-highway-patrol |
| 42820-E | 2008 Ford Crown Victoria Police Interceptor, Detroit, Michigan Police | Ford | GL-HP25-42820-E | https://modelmatic.uk/products/2008-ford-crown-victoria-police-interceptor-detroit-michigan-police |
| 42820-D | 1978 Dodge Monaco, Illinois State Police | Dodge | GL-HP25-42820-D | https://modelmatic.uk/products/1978-dodge-monaco-illinois-state-police |
| 42820-C | 1977 Plymouth Fury, New York City Police Dept (NYPD) Auxiliary | Plymouth | GL-HP25-42820-C | https://modelmatic.uk/products/1977-plymouth-fury-new-york-city-police-dept-nypd-auxiliary |
| 42820-B | 1976 Pontiac LeMans, New York City Police Dept (NYPD) | Pontiac | GL-HP25-42820-B | https://modelmatic.uk/products/1976-pontiac-lemans-new-york-city-police-dept-nypd |
| 42820-A | 1974 Ford Torino, San Francisco, California Police | Ford | GL-HP25-42820-A | https://modelmatic.uk/products/1974-ford-torino-san-francisco-california-police |
| 33110-C | 2013 International Durastar Box Van Pure Oil Co. Firebird Racing Gasoline | International | GL-HD11-33110-C | https://modelmatic.uk/products/2013-international-durastar-box-van-pure-oil-co-firebird-racing-gasoline |
| 33110-B | 2013 International Durastar Flatbed United States Postal Service (USPS) with USPS Mailman Figure | International | GL-HD11-33110-B | https://modelmatic.uk/products/2013-international-durastar-flatbed-united-states-postal-service-usps-with-usps-mailman-figure |
| 33110-A | 1967 Ford F-350 Ramp Truck with Shelby Cobra Terlingua Racing Team | Shelby | GL-HD11-33110-A | https://modelmatic.uk/products/1967-ford-f-350-ramp-truck-with-shelby-cobra-terlingua-racing-team |
| 32120-C | Greenlight Hitch & Tow, 2016 Ford F-150, Double-Axle Dump Trailer | Ford | GL-HT12-32120-C | https://modelmatic.uk/products/2016-ford-f-150-double-axle-dump-trailer |
| 32120-B | Greenlight Hitch & Tow, 2016 Chevrolet Silverado, Glass Display Trailer | Chevrolet | GL-HT12-32120-B | https://modelmatic.uk/products/2016-chevrolet-silverado-glass-display-trailer |
| 32120-A | Greenlight Hitch & Tow, 1970 Ford F-100 STP, STP Racing Trailer | Ford | GL-HT12-32120-A | https://modelmatic.uk/products/1970-ford-f-100-stp-stp-racing-trailer |
| 29926 | 1970 Datsun 240Z, #18 GreenLight Racing Team (2018 GreenLight Trade Show Exclusive) | Datsun | GL-HB-29926 | https://modelmatic.uk/products/1970-datsun-240z-18-greenlight-racing-team-2018-greenlight-trade-show-exclusive |
| 29917 | 2018 Chevrolet Silverado Centennial Edition | Chevrolet | GL-HB-29917 | https://modelmatic.uk/products/2018-chevrolet-silverado-centennial-edition |
| 42821 | 2017 Dodge Charger New York City Police Dept (NYPD) with NYPD Squad Number Decal Sheet | Dodge | GL-HB-42821 | https://modelmatic.uk/products/2017-dodge-charger-new-york-city-police-dept-nypd-with-nypd-squad-number-decal-sheet |
| 42822 | 2011 Ford Crown Victoria Police New York City Police Dept (NYPD) Auxiliary with NYPD Squad Number Decal Sheet | Ford | GL-HB-42822 | https://modelmatic.uk/products/2011-ford-crown-victoria-police-new-york-city-police-dept-nypd-auxiliary-with-nypd-squad-number-decal-sheet |
| 37130-F | 1972 Oldsmobile 442 'Bada Bing' | Oldsmobile | GL-BJ02-37130-F | https://modelmatic.uk/products/1972-oldsmobile-442-bada-bing |
| 37130-E | 1970 Chevrolet Chevelle LS6 | Chevrolet | GL-BJ02-37130-E | https://modelmatic.uk/products/1970-chevrolet-chevelle-ls6 |
| 37130-D | 1970 Chevy Camaro Z/28 | Chevrolet | GL-BJ02-37130-D | https://modelmatic.uk/products/1970-chevy-camaro-z-29 |
| 37130-C | 1969 Ford Mustang Boss 429 | Ford | GL-BJ02-37130-C | https://modelmatic.uk/products/1969-ford-mustang-boss-432 |
| 37130-B | 1968 Dodge HEMI Charger R/T | Dodge | GL-BJ02-37130-B | https://modelmatic.uk/products/1968-dodge-hemi-charger-r-t |
| 37130-A | 1965 Shelby GT350 Fastback | Shelby | GL-BJ02-37130-A | https://modelmatic.uk/products/1965-shelby-gt350-fastback |
| 97020-F | Volkswagen Type 2 Crew Cab Pick-Up "Doka" with Backpacker | Volkswagen | GL-HS02-97020-F | https://modelmatic.uk/products/volkswagen-type-2-crew-cab-pick-up-doka-with-backpacker |
| 97020-E | 2016 Jeep Wrangler, U.S. Customs and Border Protection with Customs Officer | Jeep | GL-HS02-97020-E | https://modelmatic.uk/products/2016-jeep-wrangler-u-s-customs-and-border-protection-with-customs-officer |
| 97020-D | 2015 Nissan GT-R (R35) Falken Tires with Race Car Driver | Nissan | GL-HS02-97020-D | https://modelmatic.uk/products/2015-nissan-gt-r-r35-falken-tires-with-race-car-driver |
| 97020-C | 1987 Jeep Wrangler YJ with Surfboard | Jeep | GL-HS02-97020-C | https://modelmatic.uk/products/1987-jeep-wrangler-yj-with-surfboard |
| 97020-B | 1976 Volkswagen Type 2 Panel Van with Woman in Dress | Volkswagen | GL-HS02-97020-B | https://modelmatic.uk/products/1976-volkswagen-type-2-panel-van-with-woman-in-dress |
| 97020-A | 1956 Ford F-100 with Drop-in Tow Hook | Ford | GL-HS02-97020-A | https://modelmatic.uk/products/1956-ford-f-100-with-drop-in-tow-hook-1 |
| 44790-D | Gas Monkey Garage, 1968 Shelby GT500KR Convertible | Shelby | GL-HW19-44790-D | https://modelmatic.uk/products/gas-monkey-garage-1968-shelby-gt500kr-convertible |
| 44790-A | Charlie's Angels, 1976 Ford Mustang II Cobra II | Ford | GL-HW19-44790-A | https://modelmatic.uk/products/charlies-angels-1976-ford-mustang-ii-cobra-ii |
| 51138 | 1970 Ford F-350 Ramp Truck & 1965 Shelby Cobra, Gas Monkey Garage | Shelby | GL-HTMJ-51138 | https://modelmatic.uk/products/1970-ford-f-350-ramp-truck-1965-shelby-cobra-gas-monkey-garage |
| 45020-C | 2017 International WorkStar Tanker Truck, Shell Oil | International | GL-SD02-45020-C | https://modelmatic.uk/products/2017-international-workstar-tanker-truck-shell-oil |
| 45020-B | 2017 International WorkStar Platform Stake Truck, Orange | International | GL-SD02-45020-B | https://modelmatic.uk/products/2017-international-workstar-platform-stake-truck-orange |
| 45020-A | 2017 International WorkStar Dump Truck, New York City DOT | International | GL-SD02-45020-A | https://modelmatic.uk/products/2017-international-workstar-dump-truck-new-york-city-dot |
| 45010-C | 2017 International WorkStar Tanker Truck | International | GL-SD01-45010-C | https://modelmatic.uk/products/2017-international-workstar-tanker-truck |
| 45010-B | 2017 International WorkStar Platform Stake Truck | International | GL-SD01-45010-B | https://modelmatic.uk/products/2017-international-workstar-platform-stake-truck |
| 45010-A | 2017 International WorkStar Construction Dump Truck | International | GL-SD01-45010-A | https://modelmatic.uk/products/2017-international-workstar-construction-dump-truck |
| 44780-D | The Big Lebowski (1998), The Dude's 1973 Ford Gran Torino | Ford | GL-HW18-44780-D | https://modelmatic.uk/products/the-big-lebowski-1998-the-dudes-1973-ford-gran-torino |
| 44780-C | Hunter (1984-91 TV Series), 1978 Dodge Monaco | Dodge | GL-HW18-44780-C | https://modelmatic.uk/products/hunter-1984-91-tv-series-1978-dodge-monaco |
| 31040-C | NCIS (2003-Current TV Series), 2015 Ram 1500, 1970 Dodge Challenger R/T, Enclosed Car Hauler | Dodge | GL-HWHT04-31040-C | https://modelmatic.uk/products/ncis-2003-current-tv-series-2015-ram-1500-1970-dodge-challenger-r-t-enclosed-car-hauler |
| 31040-B | The Matrix (1999), 2015 Ford F-150, 1965 Lincoln Continental, Enclosed Car Hauler | Lincoln | GL-HWHT04-31040-B | https://modelmatic.uk/products/the-matrix-1999-2015-ford-f-150-1965-lincoln-continental-enclosed-car-hauler |
| 31040-A | National Lampoon's Vacation (1983), 1972 Ford F-100, 1979 Family Truckster "Wagon Queen", Flatbed Trailer | Ford | GL-HWHT04-31040-A | https://modelmatic.uk/products/national-lampoons-vacation-1983-1972-ford-f-100-1979-family-truckster-wagon-queen-flatbed-trailer |
| 29924 | 1969 Ford F-100 with Bed Cover | Ford | GL-HB-29924 | https://modelmatic.uk/products/1969-ford-f-100-with-bed-cover |
| 33100-C | 1968 Ford F-350 Ramp Truck with Topo Fuel Altered STP | Ford | GL-HD10-33100-C | https://modelmatic.uk/products/1968-ford-f-350-ramp-truck-with-topo-fuel-altered-stp |
| 33100-B | The Walking Dead, Dale's 1973 Winnebago Chieftain with Umbrella and Camping Chairs | Other | GL-HD10-33100-B | https://modelmatic.uk/products/the-walking-dead-dales-1973-winnebago-chieftain-with-umbrella-and-camping-chairs |
| 33100-A | Christmas Vacation (1989), 1972 Condor II | Other | GL-HD10-33100-A | https://modelmatic.uk/products/christmas-vacation-1989-1972-condor-ii |
| 42810-F | 2016 Ford F-150, New Mexico State Police | Ford | GL-HP24-42810-F | https://modelmatic.uk/products/2016-ford-f-150-new-mexico-state-police |
| 42810-E | 2016 Dodge Charger Pursuit, Ohio Highway Patrol | Dodge | GL-HP24-42810-E | https://modelmatic.uk/products/2016-dodge-charger-pursuit-ohio-highway-patrol |
| 42810-D | 2008 Ford Crown Victoria Police Interceptor, U.S. Marshal Service | Ford | GL-HP24-42810-D | https://modelmatic.uk/products/2008-ford-crown-victoria-police-interceptor-u-s-marshal-service |
| 42810-C | 1985 Chevy G20 Van, City of Sylvania, Ohio | Chevrolet | GL-HP24-42810-C | https://modelmatic.uk/products/1985-chevy-g20-van-city-of-sylvania-ohio |
| 42810-B | 1977 Plymouth Fury, New York City Police Dept (NYPD) | Plymouth | GL-HP24-42810-B | https://modelmatic.uk/products/1977-plymouth-fury-new-york-city-police-dept-nypd |
| 42810-A | 1975 Dodge Coronet, California Highway Patrol | Dodge | GL-HP24-42810-A | https://modelmatic.uk/products/1975-dodge-coronet-california-highway-patrol |
| 35080-F | 2017 Ram 2500 | Dodge | GL-BC03-35080-F | https://modelmatic.uk/products/2017-ram-2501 |
| 35080-E | 2015 Ford F-150 with Ladder Rack | Ford | GL-BC03-35080-E | https://modelmatic.uk/products/2015-ford-f-150-with-ladder-rack |
| 35080-D | 1971 Ford F-100 "Motorcraft Quality Parts" | Ford | GL-BC03-35080-D | https://modelmatic.uk/products/1971-ford-f-100-motorcraft-quality-parts |
| 35080-C | 1968 Volkswagen Type 2 Panel "North Shore Surfboard Repair Co." | Volkswagen | GL-BC03-35080-C | https://modelmatic.uk/products/1968-volkswagen-type-2-panel-north-shore-surfboard-repair-co |
| 35080-B | 1939 Chevrolet Panel Truck "Krispy Kreme Doughnuts" | Chevrolet | GL-BC03-35080-B | https://modelmatic.uk/products/1939-chevrolet-panel-truck-krispy-kreme-doughnuts |
| 35080-A | 1939 Chevrolet Panel Truck "Genuine Chevrolet Parts" | Chevrolet | GL-BC03-35080-A | https://modelmatic.uk/products/1939-chevrolet-panel-truck-genuine-chevrolet-parts |
| 27930-F | 1939 Chevrolet Panel Truck | Chevrolet | GL-BB18-27930-F | https://modelmatic.uk/products/1939-chevrolet-panel-truck |
| 27930-E | 2016 Chevrolet Silverado | Chevrolet | GL-BB18-27930-E | https://modelmatic.uk/products/2016-chevrolet-silverado |
| 27930-C | 1976 Dodge Coronet Black Bandit Police | Dodge | GL-BB18-27930-C | https://modelmatic.uk/products/1976-dodge-coronet-black-bandit-police |
| 27930-B | 1974 Volkswagen Type 2 Panel Van | Volkswagen | GL-BB18-27930-B | https://modelmatic.uk/products/1974-volkswagen-type-2-panel-van |
| 27930-A | 1973 Ford Falcon XB (Flat Black) | Ford | GL-BB18-27930-A | https://modelmatic.uk/products/1973-ford-falcon-xb-flat-black |
| 51114-C | 1968 Volkswagen Type 2 Crew Cab, 2016 Winnebago Drop Trailer | Volkswagen | GL-HTVW-51114-C | https://modelmatic.uk/products/1968-volkswagen-type-2-crew-cab-2016-winnebago-drop-trailer |
| 51114-B | Volkswagen Samba Bus, 1964 Winnebago 216 Travel Trailer | Volkswagen | GL-HTVW-51114-B | https://modelmatic.uk/products/volkswagen-samba-bus-1964-winnebago-216-travel-trailer |
| 51120-B | 1968 Chevrolet C-10, Gas Monkey Garage | Chevrolet | GL-HTMJ-51120-B | https://modelmatic.uk/products/1968-chevrolet-c-10-gas-monkey-garage |
| 51120-A | 1967 Chevrolet Impala SS, Gas Monkey Garage | Chevrolet | GL-HTMJ-51120-A | https://modelmatic.uk/products/1967-chevrolet-impala-ss-gas-monkey-garage |
| 51119-B | 1965 Ford Mustang Fastback, Gas Monkey Garage | Ford | GL-HTMJ-51119-B | https://modelmatic.uk/products/1965-ford-mustang-fastback-gas-monkey-garage |
| 51119-A | 1956 Ford F-100, Gas Monkey Garage | Ford | GL-HTMJ-51119-A | https://modelmatic.uk/products/1956-ford-f-100-gas-monkey-garage |
| 32120-D | Greenlight Hitch & Tow, 2017 Ram 2500, Gooseneck Trailer | Dodge | GL-HT12-32120-D | https://modelmatic.uk/products/2017-ram-2500-and-gooseneck-trailer |
| 32110-D | Greenlight Hitch & Tow, 2017 Ram 2500 and Chicago Police Department Horse Trailer | Dodge | GL-HT11-32110-D | https://modelmatic.uk/products/2017-ram-2500-and-chicago-police-department-horse-trailer |
| 32110-C | Greenlight Hitch & Tow, 2015 Ford F-150 and Heavy Duty Car Hauler | Ford | GL-HT11-32110-C | https://modelmatic.uk/products/2015-ford-f-150-and-heavy-duty-car-hauler |
| 32110-B | Greenlight Hitch & Tow, 2015 Chevy Silverado Falken Tire and Falken Tire Racing Trailer | Chevrolet | GL-HT11-32110-B | https://modelmatic.uk/products/2015-chevy-silverado-falken-tire-and-falken-tire-racing-trailer |
| 32110-A | Greenlight Hitch & Tow, 1978 Volkswagen Double Cab with Canopy and Utility Trailer | Volkswagen | GL-HT11-32110-A | https://modelmatic.uk/products/1978-volkswagen-double-cab-with-canopy-and-utility-trailer |
| 37110-F | 1975 Ford Bronco | Ford | GL-MA01-37110-F | https://modelmatic.uk/products/1975-ford-bronco |
| 37110-E | 1970 Chevy COPO Chevelle | Chevrolet | GL-MA01-37110-E | https://modelmatic.uk/products/1970-chevy-copo-chevelle |
| 37110-D | 1970 Plymouth HEMI Cuda | Plymouth | GL-MA01-37110-D | https://modelmatic.uk/products/1970-plymouth-hemi-cuda-3 |
| 37110-C | 1970 Dodge HEMI Charger R/T | Dodge | GL-MA01-37110-C | https://modelmatic.uk/products/1970-dodge-hemi-charger-r-t-1 |
| 37110-B | 1970 Dodge HEMI Challenger R/T | Dodge | GL-MA01-37110-B | https://modelmatic.uk/products/1970-dodge-hemi-challenger-r-t |
| 37110-A | 1969 Ford Mustang Resto Mod | Ford | GL-MA01-37110-A | https://modelmatic.uk/products/1969-ford-mustang-resto-mod |
| 97010-F | Classic Volkswagen Beetle with Roof Rack and Woman in Dress | Volkswagen | GL-HS01-97010-F | https://modelmatic.uk/products/classic-volkswagen-beetle-with-roof-rack-and-woman-in-dress |
| 97010-E | 2015 Nissan GT-R with Race Car Driver | Nissan | GL-HS01-97010-E | https://modelmatic.uk/products/2015-nissan-gt-r-with-race-car-driver |
| 97010-D | 1991 Jeep Wrangler YJ "Mail Carrier" with Mail Carrier | Jeep | GL-HS01-97010-D | https://modelmatic.uk/products/1991-jeep-wrangler-yj-mail-carrier-with-mail-carrier |
| 97010-C | 1975 Volkswagen Type 2 Bus with Backpacker | Volkswagen | GL-HS01-97010-C | https://modelmatic.uk/products/1975-volkswagen-type-2-bus-with-backpacker |
| 97010-B | 1969 Chevy Camaro Convertible with Vintage Gas Pump | Chevrolet | GL-HS01-97010-B | https://modelmatic.uk/products/1969-chevy-camaro-convertible-with-vintage-gas-pump |
| 97010-A | 1956 Ford F-100 with Drop-in Tow Hook | Ford | GL-HS01-97010-A | https://modelmatic.uk/products/1956-ford-f-100-with-drop-in-tow-hook |
| 29914 | 2017 Chevy Camaro, Falken Tire | Chevrolet | GL-HB-29914 | https://modelmatic.uk/products/2017-chevy-camaro-falken-tire |
| 29896 | 2015 Chevy Silverado in Black with Safety Equipment in Truck Bed | Chevrolet | GL-HB-29896 | https://modelmatic.uk/products/2015-chevy-silverado-in-black-with-safety-equipment-in-truck-bed |
| 29895 | 1965 Lincoln Continental | Lincoln | GL-HB-29895 | https://modelmatic.uk/products/1965-lincoln-continental-madison-gray-metallic |
| 41030-F | Grand-Am Daytona Prototype, Gulf Oil | Other | GL-RE03-41030-F | https://modelmatic.uk/products/grand-am-daytona-prototype-gulf-oil |
| 41030-E | 2016 Ford F-150 with Camper Shell, Shell Oil | Ford | GL-RE03-41030-E | https://modelmatic.uk/products/2016-ford-f-150-with-camper-shell-shell-oil |
| 41030-D | 1979 Volkswagen Type 2 Panel Van, Texaco | Volkswagen | GL-RE03-41030-D | https://modelmatic.uk/products/1979-volkswagen-type-2-panel-van-texaco |
| 41030-C | 1976 Dodge B-100 Van, STP | Dodge | GL-RE03-41030-C | https://modelmatic.uk/products/1976-dodge-b-100-van-stp |
| 41030-B | 1968 Ford F-100, Standard Oil | Ford | GL-RE03-41030-B | https://modelmatic.uk/products/1968-ford-f-100-standard-oil |
| 41030-A | 1965 Dodge D-100, Chevron | Dodge | GL-RE03-41030-A | https://modelmatic.uk/products/1965-dodge-d-100-chevron |
| 29880-F | 2014 Nissan GT-R R35, White | Nissan | GL-TT01-29880-F | https://modelmatic.uk/products/2014-nissan-gt-r-r35-white |
| 29880-E | 2002 Nissan Skyline GT-R R34, Bayside Blue | Nissan | GL-TT01-29880-E | https://modelmatic.uk/products/2002-nissan-skyline-gt-r-r34-bayside-blue |
| 29880-D | 2001 Nissan Skyline GT-R R34 M-Spec, Silica Breath | Nissan | GL-TT01-29880-D | https://modelmatic.uk/products/2001-nissan-skyline-gt-r-r34-m-spec-silica-breath |
| 29880-C | 1973 Datsun Baja Z, #300 Brock Racing Enterprises (BRE), Peter Brock | Datsun | GL-TT01-29880-C | https://modelmatic.uk/products/1973-datsun-baja-z-300-brock-racing-enterprises-bre-peter-brock |
| 29880-B | 1971 Datsun 240Z, 918 Orange | Datsun | GL-TT01-29880-B | https://modelmatic.uk/products/1971-datsun-240z-918-orange |
| 29880-A | 1970 Datsun 240Z, #46 Brock Racing Enterprises (BRE), John Morton | Datsun | GL-TT01-29880-A | https://modelmatic.uk/products/1970-datsun-240z-46-brock-racing-enterprises-bre-john-morton |
| 51109-B | Chevrolet Silverado (with towbar) | Chevrolet | GL-MJ-51109-B | https://modelmatic.uk/products/chevrolet-silverado-with-towbar-1 |
| 51109-A | Chevrolet Silverado (with towbar) | Chevrolet | GL-MJ-51109-A | https://modelmatic.uk/products/chevrolet-silverado-with-towbar |
| 33090-C | 2013 International Durastar, Las Vegas Fire & Rescue Paramedics | International | GL-HD09-33090-C | https://modelmatic.uk/products/2013-international-durastar-las-vegas-fire-rescue-paramedics |
| 33090-B | 2013 International Durastar Box Van, United States Postal Service (USPS) | International | GL-HD09-33090-B | https://modelmatic.uk/products/2013-international-durastar-box-van-united-states-postal-service-usps |
| 33090-A | 1972 Condor II RV (Red, White and Blue) | Other | GL-HD09-33090-A | https://modelmatic.uk/products/1972-condor-ii-rv-red-white-and-blue |
| 31030-C | Gone in Sixty Seconds (2000), 2015 Ford F-150, 1967 Custom Ford Mustang “Eleanor”, Flatbed Trailer | Ford | GL-HWHT03-31030-C | https://modelmatic.uk/products/gone-in-sixty-seconds-2000-2015-ford-f-150-1967-custom-ford-mustang-eleanor-flatbed-trailer |
| 31030-B | The Godfather (1972), 1972 Chevy C-10, 1955 Cadillac Fleetwood Series 60 Special, Enclosed Car Hauler | Chevrolet | GL-HWHT03-31030-B | https://modelmatic.uk/products/the-godfather-1972-1972-chevy-c-10-1955-cadillac-fleetwood-series-60-special-enclosed-car-hauler |
| 31030-A | Gremlins (1984), 1972 Volkswagen T2 Type 2 Double Cab Pick-Up, 1967 Volkswagen Beetle, Enclosed Car Hauler | Volkswagen | GL-HWHT03-31030-A | https://modelmatic.uk/products/gremlins-1984-1972-volkswagen-t2-type-2-double-cab-pick-up-1967-volkswagen-beetle-enclosed-car-hauler |
| 29908 | 2017 Chevy Camaro Gulf Oil | Chevrolet | GL-HB-29908 | https://modelmatic.uk/products/2017-chevy-camaro-gulf-oil |
| 29901 | 2016 Ram 2500 Power Wagon, Matte Black | Dodge | GL-HB-29901 | https://modelmatic.uk/products/2016-ram-2500-power-wagon-matte-black |
| 29899 | 2016 Ford F-150 with Lifeguard Accessories | Ford | GL-HB-29899 | https://modelmatic.uk/products/2016-ford-f-150-with-lifeguard-accessories |
| 29893 | 1971 Volkswagen Type 2 (T2B) Van‏ with Surf Boards | Volkswagen | GL-HB-29893 | https://modelmatic.uk/products/1971-volkswagen-type-2-t2b-van-with-surf-boards |
| 29894 | Volkswagen Type 2 Double Cab Pick-Up "Doka", Hawaii Surf Shop | Volkswagen | GL-HB-29894 | https://modelmatic.uk/products/volkswagen-type-2-double-cab-pick-up-doka-hawaii-surf-shop |
| 29892 | 1967-72 Ford F-350 Ramp Truck with Truck Driver Figure | Ford | GL-HB-29892 | https://modelmatic.uk/products/1967-72-ford-f-350-ramp-truck-with-truck-driver-figure |
| 29866 | 1967 Dodge D-100 with Winnebago Slide-In Camper | Dodge | GL-HB-29866 | https://modelmatic.uk/products/1967-dodge-d-100-with-winnebago-slide-in-camper |
| 29865 | 1968 Chevy C10 Cheyenne with Silver Streak Camper | Chevrolet | GL-HB-29865 | https://modelmatic.uk/products/1968-chevy-c10-cheyenne-with-silver-streak-camper |
| 27920-F | 2017 Dodge Charger (MOPAR 80th) | Dodge | GL-AC05-27920-F | https://modelmatic.uk/products/2017-dodge-charger-mopar-80th |
| 27920-E | 2016 Ford F-150 (Ford Trucks 100 Years) | Ford | GL-AC05-27920-E | https://modelmatic.uk/products/2016-ford-f-150-ford-trucks-100-years |
| 27920-D | 2015 Jeep Wrangler (MOPAR 80th) | Jeep | GL-AC05-27920-D | https://modelmatic.uk/products/2015-jeep-wrangler-mopar-80th |
| 27920-C | 2013 Chevy Corvette Z06 (60th Anniversary Edition) | Chevrolet | GL-AC05-27920-C | https://modelmatic.uk/products/2013-chevy-corvette-z06-60th-anniversary-edition |
| 27920-B | 1967 Ford F-100 (Ford Trucks 100 Years) | Ford | GL-AC05-27920-B | https://modelmatic.uk/products/1967-ford-f-100-ford-trucks-100-years |
| 27920-A | 1967 Shelby GT500 (50th Anniversary of the Shelby GT500) | Shelby | GL-AC05-27920-A | https://modelmatic.uk/products/1967-shelby-gt500-50th-anniversary-of-the-shelby-gt500 |
| 42800-F | 2016 Ford Police Interceptor Utility, Denver, Colorado | Ford | GL-HP23-42800-F | https://modelmatic.uk/products/2016-ford-police-interceptor-utility-denver-colorado |
| 42800-E | 2016 Dodge Charger Pursuit, New York State | Dodge | GL-HP23-42800-E | https://modelmatic.uk/products/2016-dodge-charger-pursuit-new-york-state |
| 42800-D | 2009 Jeep Wrangler, Burlington, Wisconsin | Jeep | GL-HP23-42800-D | https://modelmatic.uk/products/2009-jeep-wrangler-burlington-wisconsin |
| 42800-C | 1991 Ford Mustang SSP, Kentucky State Police | Ford | GL-HP23-42800-C | https://modelmatic.uk/products/1991-ford-mustang-ssp-kentucky-state-police |
| 42800-B | 1967 Ford Custom 500, State Police New Jersey | Ford | GL-HP23-42800-B | https://modelmatic.uk/products/1967-ford-custom-500-state-police-new-jersey |
| 42800-A | 1967 Chevy Impala, Indiana State Police | Chevrolet | GL-HP23-42800-A | https://modelmatic.uk/products/1967-chevy-impala-indiana-state-police |
| 27930-D | 2000 Nissan Skyline GT-R | Nissan | GL-BB18-27930-D | https://modelmatic.uk/products/black-bandit-series-18-2000-nissan-skyline-gt-r |
| 29870-E | 1976 Volkswagen Type 2 Double Cab Pickup Ladder | Volkswagen | GL-VD05-29870-E | https://modelmatic.uk/products/1976-volkswagen-type-2-double-cab-pickup-ladder |
| 29870-D | 1975 Volkswagen Type 2 Panel Van Texaco | Volkswagen | GL-VD05-29870-D | https://modelmatic.uk/products/1975-volkswagen-type-2-panel-van-texaco |
| 29870-C | 1971 Volkswagen Type 2 Double Cab Pickup with Roof Rack and Canopy | Volkswagen | GL-VD05-29870-C | https://modelmatic.uk/products/1971-volkswagen-type-2-double-cab-pickup-with-roof-rack-and-canopy |
| 29870-B | 1968 Volkswagen Type 2 Campmobile with Hurst Bumper | Volkswagen | GL-VD05-29870-B | https://modelmatic.uk/products/1968-volkswagen-type-2-campmobile-with-hurst-bumper |
| 29870-F | Volkswagen Beetle Taxi | Volkswagen | GL-VD05-29870-F | https://modelmatic.uk/products/volkswagen-beetle-taxi |
| 29870-A | 1948 Volkswagen Split Window Beetle with Roof Rack | Volkswagen | GL-VD05-29870-A | https://modelmatic.uk/products/1948-volkswagen-split-window-beetle-with-roof-rack |
| 44770-F | 2010 Chevrolet Camaro, Hawaii Five-0 | Chevrolet | GL-HW17-44770-F | https://modelmatic.uk/products/2010-chevrolet-camaro-hawaii-five-0 |
| 44770-E | Goober's 1956 Ford F-100, The Andy Griffith Show | Ford | GL-HW17-44770-E | https://modelmatic.uk/products/goobers-1956-ford-f-100-the-andy-griffith-show |
| 44770-D | 1987 Pontiac Firebird, MacGyver | Pontiac | GL-HW17-44770-D | https://modelmatic.uk/products/1987-pontiac-firebird-macgyver |
| 44770-B | Sam's 1967 Chevy Corvette Sting Ray, Cheers | Chevrolet | GL-HW17-44770-B | https://modelmatic.uk/products/sams-1967-chevy-corvette-sting-ray-cheers |
| 51070 | 2015 Nissan GT-R (R35), BRE Edition | Nissan | GL-MJ-51070 | https://modelmatic.uk/products/2015-nissan-gt-r-r35-bre-edition |
| 51085 | 2015 Nissan GT-R (R35), Shell Tarmac Works | Nissan | GL-MJ-51085 | https://modelmatic.uk/products/2015-nissan-gt-r-r35-shell-tarmac-works |
| 32100-D | Greenlight Hitch & Tow, 2016 Ford Explorer Official Fire Department City of New York (FDNY) with FDNY Special Operations Command Trailer | Ford | GL-HT10-32100-D | https://modelmatic.uk/products/2016-ford-explorer-official-fire-department-city-of-new-york-fdny-with-fdny-special-operations-command-trailer |
| 32100-C | Greenlight Hitch & Tow, 2015 Ford F-150 with Homeland Security Marine Enforcement Police Boat with Boat Trailer | Ford | GL-HT10-32100-C | https://modelmatic.uk/products/2015-ford-f-150-with-homeland-security-marine-enforcement-police-boat-with-boat-trailer |
| 32100-B | Greenlight Hitch & Tow, 1970 Ford F-100 with Pop-Up Camper Trailer | Ford | GL-HT10-32100-B | https://modelmatic.uk/products/1970-ford-f-100-with-pop-up-camper-trailer |
| 32100-A | Greenlight Hitch & Tow, 1968 Volkswagen T2 Type 2 Double Cab Pick-Up with Tear Drop Trailer | Volkswagen | GL-HT10-32100-A | https://modelmatic.uk/products/1968-volkswagen-t2-type-2-double-cab-pick-up-with-tear-drop-trailer |
| 34010-F | Airstream 16’ Bambi with Blue and White Awning | Other | GL-HH01-34010-F | https://modelmatic.uk/products/airstream-16-bambi-with-blue-and-white-awning |
| 34010-E | Shasta 15' Airflyte (White and Purple) | Other | GL-HH01-34010-E | https://modelmatic.uk/products/shasta-15-airflyte-white-and-purple |
| 34010-D | 2016 Winnebago Winnie Drop (Yellow and White) | Other | GL-HH01-34010-D | https://modelmatic.uk/products/2016-winnebago-winnie-drop-blue-and-white |
| 34010-C | 1964 Winnebago Travel Trailer 216 (White and Gold) | Other | GL-HH01-34010-C | https://modelmatic.uk/products/1964-winnebago-travel-trailer-216-white-and-gold |
| 34010-B | 1959 Siesta Travel Trailer (Silver and Red) | Other | GL-HH01-34010-B | https://modelmatic.uk/products/1959-siesta-travel-trailer-silver-and-red |
| 34010-A | 1958 Catolac DeVille Travel Trailer (White and Teal) | Other | GL-HH01-34010-A | https://modelmatic.uk/products/1958-catolac-deville-travel-trailer |
| 27910-F | 2017 Ram 2500 | Dodge | GL-BB17-27910-F | https://modelmatic.uk/products/2017-ram-2500 |
| 27910-E | 2016 Dodge Charger Hellcat | Dodge | GL-BB17-27910-E | https://modelmatic.uk/products/2016-dodge-charger-hellcat-1 |
| 27910-D | 1989 Jeep Wrangler Soft Top | Jeep | GL-BB17-27910-D | https://modelmatic.uk/products/1989-jeep-wrangler-soft-top |
| 27910-C | 1976 Volkswagen Type 2 Double Cab | Volkswagen | GL-BB17-27910-C | https://modelmatic.uk/products/1976-volkswagen-type-2-double-cab |
| 27910-B | 1971 Chevrolet Chevelle SS454 | Chevrolet | GL-BB17-27910-B | https://modelmatic.uk/products/1971-chevrolet-chevelle-ss454 |
| 27910-A | 1968 Ford F-100 with Bed Rail | Ford | GL-BB17-27910-A | https://modelmatic.uk/products/1968-ford-f-100-with-bed-rail |
| 32091 | 2015 Ford F-150 and White Car Hauler | Ford | GL-HB-32091 | https://modelmatic.uk/products/2015-ford-f-150-and-white-car-hauler |
| 29886 | 2010 Jeep Wrangler MOPAR Edition | Jeep | GL-HB-29886 | https://modelmatic.uk/products/2010-jeep-wrangler-mopar-edition |
| 29862 | 1967 Ford F-100 with Bed Cover | Ford | GL-HB-29862 | https://modelmatic.uk/products/1967-ford-f-100-with-bed-cover |
| 35060-F | Volkswagen T2 Doka Double Cab with Canopy | Volkswagen | GL-BC02-35060-F | https://modelmatic.uk/products/volkswagen-t2-doka-double-cab-with-canopy |
| 35060-E | 2016 Ram 2500 with Salt Spreader and Snow Plow | Dodge | GL-BC02-35060-E | https://modelmatic.uk/products/2016-ram-2500-with-salt-spreader-and-snow-plow |
| 35060-D | 2014 Ford Explorer United States Postal Service (USPS) Postal Police | Ford | GL-BC02-35060-D | https://modelmatic.uk/products/2014-ford-explorer-united-states-postal-service-usps-postal-police |
| 35060-C | 1976 Chevy G-20 Yenko Parts | Chevrolet | GL-BC02-35060-C | https://modelmatic.uk/products/1976-chevy-g-20-yenko-parts |
| 35060-B | 1968 Ford F-100 Tupelo Grease | Ford | GL-BC02-35060-B | https://modelmatic.uk/products/1968-ford-f-100-tupelo-grease |
| 35060-A | 1967 Dodge D200 Grump's Garage | Dodge | GL-BC02-35060-A | https://modelmatic.uk/products/1967-dodge-d200-grumps-garage |
| 41020-F | 2012 Shelby GT500, Gulf Oil | Shelby | GL-RE02-41020-F | https://modelmatic.uk/products/2012-shelby-gt500-gulf-oil |
| 41020-E | 1974 Volkswagen Double Cab Pickup with Canopy, Chevron | Volkswagen | GL-RE02-41020-E | https://modelmatic.uk/products/1974-volkswagen-double-cab-pickup-with-canopy-chevron |
| 41020-D | 1972 Chevrolet C-10 with Tool Box, Texaco | Chevrolet | GL-RE02-41020-D | https://modelmatic.uk/products/1972-chevrolet-c-10-with-tool-box-texaco |
| 41020-C | 1969 Ford F-100 with Bed Cover, STP | Ford | GL-RE02-41020-C | https://modelmatic.uk/products/1969-ford-f-100-with-bed-cover-stp |
| 41020-B | 1967 Ford Bronco, Shell Oil | Ford | GL-RE02-41020-B | https://modelmatic.uk/products/1967-ford-bronco-shell-oil |
| 41020-A | 1962 Dodge D-100 Long Bed with Tool Box, Red Crown Gasoline | Dodge | GL-RE02-41020-A | https://modelmatic.uk/products/1962-dodge-d-100-long-bed-with-tool-box-red-crown-gasoline |
| 27875-F | 2017 Chevrolet Camaro SS Convertible | Chevrolet | GL-GM02-27875-F | https://modelmatic.uk/products/2017-chevrolet-camaro-ss-convertible-1 |
| 27875-E | 2017 Chevrolet Camaro SS | Chevrolet | GL-GM02-27875-E | https://modelmatic.uk/products/2017-chevrolet-camaro-ss |
| 27875-D | 2017 Chevrolet Bolt | Chevrolet | GL-GM02-27875-D | https://modelmatic.uk/products/2017-chevrolet-bolt |
| 27875-C | 2015 Chevrolet Silverado Rally Edition | Chevrolet | GL-GM02-27875-C | https://modelmatic.uk/products/2015-chevrolet-silverado-rally-edition |
| 27875-B | 2013 Chevrolet Corvette Convertible | Chevrolet | GL-GM02-27875-B | https://modelmatic.uk/products/2013-chevrolet-corvette-convertible |
| 27875-A | 2012 Chevrolet Corvette Z06 | Chevrolet | GL-GM02-27875-A | https://modelmatic.uk/products/2012-chevrolet-corvette-z06 |
| 44780-B | Smokey & the Bandit, Sheriff Buford T. Justice's Pontiac LeMans | Pontiac | GL-HW18-44780-B | https://modelmatic.uk/products/smokey-and-the-bandit-sheriff-buford-t-justices-1977-pontiac-lemans |
| 51061-C | 2014 Nissan GT-R R35, 2015 Ford F-150 Pickup Truck, Car Hauler | Nissan | GL-HTRE-51061-C | https://modelmatic.uk/products/2014-nissan-gt-r-r35-2015-ford-f-150-pickup-truck-car-hauler |
| 29876 | Ford Terlingua Continuation Mustang #67 Jerry Titus & Ken Miles, Racing Tribute Edition | Ford | GL-HB-29876 | https://modelmatic.uk/products/ford-terlingua-continuation-mustang-67-jerry-titus-ken-miles-racing-tribute-edition |
| 29885 | 2009 Chevy Corvette C6.R Gulf Oil | Chevrolet | GL-HB-29885 | https://modelmatic.uk/products/2009-chevy-corvette-c6-r-gulf-oil |
| 29879 | 2008 Ford Crown Victoria Police Interceptor Forest Service (USFS) Police | Ford | GL-HB-29879 | https://modelmatic.uk/products/2008-ford-crown-victoria-police-interceptor-forest-service-usfs-police |
| 42772 | 2016 Ford Interceptor Utility New York City Police Dept (NYPD) with NYPD Squad Number Decal Sheet | Ford | GL-HB-42772 | https://modelmatic.uk/products/2016-ford-interceptor-utility-new-york-city-police-dept-nypd-with-nypd-squad-number-decal-sheet |
| 13180-F | 2017 Chevrolet Camaro SS Convertible | Chevrolet | GL-MU18-13180-F | https://modelmatic.uk/products/2017-chevrolet-camaro-ss-convertible |
| 44770-C | 1965 Lincoln Continental, The Matrix | Lincoln | GL-HW17-44770-C | https://modelmatic.uk/products/1965-lincoln-continental-the-matrix |
| 42790-F | Volkswagen Beetle, Tennessee State Trooper | Volkswagen | GL-HP22-42790-F | https://modelmatic.uk/products/volkswagen-beetle-tennessee-state-trooper |
| 42790-E | 2016 Ford Police Interceptor Utility, Franklin County, Washington Sheriff | Ford | GL-HP22-42790-E | https://modelmatic.uk/products/2016-ford-police-interceptor-utility-franklin-county-washington-sheriff |
| 42790-D | 2008 Dodge Charger, California Highway Patrol | Dodge | GL-HP22-42790-D | https://modelmatic.uk/products/2008-dodge-charger-california-highway-patrol |
| 42790-C | 2015 Chevy Silverado, Santa Monica, California Police | Chevrolet | GL-HP22-42790-C | https://modelmatic.uk/products/2015-chevy-silverado-santa-monica-california-police |
| 42790-B | 2014 Ford Police Interceptor, Daytona Beach Shores, Florida | Ford | GL-HP22-42790-B | https://modelmatic.uk/products/2014-ford-police-interceptor-daytona-beach-shores-florida |
| 42790-A | 2011 Ford Crown Victoria Police Interceptor, Capitol Police | Ford | GL-HP22-42790-A | https://modelmatic.uk/products/2011-ford-crown-victoria-police-interceptor-capitol-police |
| 44760-F | Baywatch, 2016 Ford F-150 Emerald Bay Beach Patrol | Ford | GL-HW16-44760-F | https://modelmatic.uk/products/baywatch-2016-ford-f-150-emerald-bay-beach-patrol |
| 44760-E | Hawaii Five-0, 2014 Chevrolet Silverado | Chevrolet | GL-HW16-44760-E | https://modelmatic.uk/products/hawaii-five-0-2014-chevrolet-silverado |
| 44760-D | Blue Bloods, 2001 Ford Crown Victoria Police Interceptor (NYPD) | Ford | GL-HW16-44760-D | https://modelmatic.uk/products/blue-bloods-2001-ford-crown-victoria-police-interceptor-nypd |
| 44760-C | MacGyver, 1987 Jeep Wrangler YJ | Jeep | GL-HW16-44760-C | https://modelmatic.uk/products/macgyver-1987-jeep-wrangler-yj |
| 44760-B | The Andy Griffith Show, 1967 Ford Custom Police | Ford | GL-HW16-44760-B | https://modelmatic.uk/products/the-andy-griffith-show-1967-ford-custom-police |
| 51036 | National Lampoon Vacation Movie Trailer | Other | GL-MJ-51036 | https://modelmatic.uk/products/national-lampoon-vacation-movie-trailer |
| 51088 | 2016 Galpin Ford Gulf F-150 | Ford | GL-MJ-51088 | https://modelmatic.uk/products/2016-galpin-ford-gulf-f-150 |
| 33080-C | 2016 Fleetwood Bounder, Autumn Breeze | Other | GL-HD08-33080-C | https://modelmatic.uk/products/2016-fleetwood-bounder-autumn-breeze |
| 33080-B | 1970 Ford F-350 Ramp Truck with Shelby Cobra | Shelby | GL-HD08-33080-B | https://modelmatic.uk/products/1970-ford-f-350-ramp-truck-with-shelby-cobra-1 |
| 32090-D | Greenlight Hitch & Tow, 2016 Ram 2500 Tradesman and Heavy Duty Car Hauler | Dodge | GL-HT09-32090-D | https://modelmatic.uk/products/2016-ram-2500-tradesman-and-heavy-duty-car-hauler |
| 32090-C | Greenlight Hitch & Tow, 2015 Ford F-150 and Terlingua Racing Trailer | Ford | GL-HT09-32090-C | https://modelmatic.uk/products/2015-ford-f-150-and-terlingua-racing-trailer |
| 32090-B | Greenlight Hitch & Tow, 1972 Ford F-100 and Horse Trailer | Ford | GL-HT09-32090-B | https://modelmatic.uk/products/1972-ford-f-100-and-horse-trailer |
| 32090-A | Greenlight Hitch & Tow, 1955 Cadillac Fleetwood Series 60 Special and Shasta 15' Airflyte | Cadillac | GL-HT09-32090-A | https://modelmatic.uk/products/1955-cadillac-fleetwood-series-60-special-and-shasta-15-airflyte |
| 31020-C | Supernatural (TV Series 2005-Current) 2015 Chevy Silverado with 1967 Chevrolet Impala Sport Sedan on Flatbed Trailer | Chevrolet | GL-HWHT-31020-C | https://modelmatic.uk/products/supernatural-tv-series-2005-current-2015-chevy-silverado-with-1967-chevrolet-impala-sport-sedan-on-flatbed-trailer |
| 31020-B | Bullitt (1968) 2017 Ram 2500 Power Wagon with 1968 Dodge Charger R/T in Enclosed Car Hauler | Dodge | GL-HWHT-31020-B | https://modelmatic.uk/products/bullitt-1968-2017-ram-2500-power-wagon-with-1968-dodge-charger-r-t-in-enclosed-car-hauler |
| 31020-A | Elvis Presley (1935-77) 2015 Chevy Silverado with 1955 Cadillac Fleetwood Series 60 "Pink Cadillac" in Enclosed Car Hauler | Chevrolet | GL-HWHT-31020-A | https://modelmatic.uk/products/elvis-presley-1935-77-2015-chevy-silverado-with-1955-cadillac-fleetwood-series-60-pink-cadillac-in-enclosed-car-hauler |
| 29877 | Shasta 15' Airflyte, Pink | Other | GL-HB-29877 | https://modelmatic.uk/products/shasta-15-airflyte-pink |
| 29875 | 2015 Ford F-150 with Emergency Light Bar and Snow Plow | Ford | GL-HB-29875 | https://modelmatic.uk/products/2015-ford-f-150-with-emergency-light-bar-and-snow-plow |
| 42780-F | 2015 Ford Police Interceptor Utility, U.S. Army | Ford | GL-HP21-42780-F | https://modelmatic.uk/products/2015-ford-police-interceptor-utility-u-s-army |
| 42780-E | 2014 Ram 1500, Auburn Hills, Michigan | Dodge | GL-HP21-42780-E | https://modelmatic.uk/products/2014-ram-1500-auburn-hills-michigan |
| 42780-D | 2014 Ford Police Interceptor, New York City Police Department (NYPD) Vintage Show Vehicle | Ford | GL-HP21-42780-D | https://modelmatic.uk/products/2014-ford-police-interceptor-new-york-city-police-department-nypd-vintage-show-vehicle |
| 42780-C | 2008 Ford Crown Victoria Police Interceptor, Atlanta, Georgia | Ford | GL-HP21-42780-C | https://modelmatic.uk/products/2008-ford-crown-victoria-police-interceptor-atlanta-georgia |
| 42780-B | 1990 Ford Mustang SSP, California Highway Patrol | Ford | GL-HP21-42780-B | https://modelmatic.uk/products/1990-ford-mustang-ssp-california-highway-patrol |
| 42780-A | 1974 Dodge Monaco, California Highway Patrol | Dodge | GL-HP21-42780-A | https://modelmatic.uk/products/1974-dodge-monaco-california-highway-patrol |
| 41010-F | 1972 Ford F-100, Chevron | Ford | GL-RE01-41010-F | https://modelmatic.uk/products/1972-ford-f-100-chevron |
| 41010-E | 1971 Dodge Charger, STP | Dodge | GL-RE01-41010-E | https://modelmatic.uk/products/1971-dodge-charger-stp |
| 41010-D | 1968 Chevrolet C-10, Standard Oil | Chevrolet | GL-RE01-41010-D | https://modelmatic.uk/products/1968-chevrolet-c-10-standard-oil |
| 41010-C | 1967 Dodge D-100 Sweptside, Texaco | Dodge | GL-RE01-41010-C | https://modelmatic.uk/products/1967-dodge-d-100-sweptside-texaco |
| 41010-B | 1963 Dodge D-100 Stepside, Gulf Oil | Dodge | GL-RE01-41010-B | https://modelmatic.uk/products/1963-dodge-d-100-stepside-gulf-oil |
| 41010-A | 1956 Ford F-100, Red Crown Gasoline | Ford | GL-RE01-41010-A | https://modelmatic.uk/products/1956-ford-f-100-red-crown-gasoline |
| 29860-F | 1976 Volkswagen Type 2 Double Cab Pick-Up, Shell Oil | Volkswagen | GL-VD04-29860-F | https://modelmatic.uk/products/1976-volkswagen-t2-type-2-double-cab-pick-up-shell-oil |
| 29860-E | 1969 Volkswagen Type 2 with Roof Rack | Volkswagen | GL-VD04-29860-E | https://modelmatic.uk/products/1969-volkswagen-t2-type-2-with-roof-rack |
| 29860-D | 1968 Volkswagen Type 2 Campmobile, Hippie Dippy Weather Van | Volkswagen | GL-VD04-29860-D | https://modelmatic.uk/products/1968-volkswagen-type-2-campmobile-hippie-dippy-weather-van |
| 29860-C | 1968 Volkswagen Type 2 Double Cab Pick-Up | Volkswagen | GL-VD04-29860-C | https://modelmatic.uk/products/1968-volkswagen-t2-type-2-double-cab-pick-up |
| 29860-B | Classic Volkswagen Beetle, Gulf Oil Racer | Volkswagen | GL-VD04-29860-B | https://modelmatic.uk/products/classic-volkswagen-beetle-gulf-oil-racer |
| 29860-A | 1946 Volkswagen Beetle with Roof Rack and Surfboards | Volkswagen | GL-VD04-29860-A | https://modelmatic.uk/products/1946-volkswagen-beetle-with-roof-rack-and-surfboards |
| 27870-F | 2016 Chevy Camaro Convertible | Chevrolet | GL-GM01-27870-F | https://modelmatic.uk/products/2016-chevy-camaro-convertible |
| 27870-E | 2016 Chevy Camaro SS | Chevrolet | GL-GM01-27870-E | https://modelmatic.uk/products/2016-chevy-camaro-ss-2 |
| 27870-D | 2012 Chevy Camaro SS | Chevrolet | GL-GM01-27870-D | https://modelmatic.uk/products/2012-chevy-camaro-ss |
| 27870-C | 2012 Chevy Corvette Convertible | Chevrolet | GL-GM01-27870-C | https://modelmatic.uk/products/2012-chevy-corvette-convertible |
| 27870-B | 2012 Chevy Corvette C6 | Chevrolet | GL-GM01-27870-B | https://modelmatic.uk/products/2012-chevy-corvette-c6 |
| 27870-A | 2012 Chevy Corvette Z06 | Chevrolet | GL-GM01-27870-A | https://modelmatic.uk/products/2012-chevy-corvette-z06 |
| 33080-A | 1973 Winnebago Chieftain | Other | GL-HD08-33080-A | https://modelmatic.uk/products/1973-winnebago-chieftain |
| 51061-D | 2016 Dodge Charger, 2014 Ram 1500 Sport, Enclosed Hauler | Dodge | GL-HTRE-51061-D | https://modelmatic.uk/products/2016-dodge-charger-2014-ram-1500-sport-enclosed-hauler |
| 51061-B | 2016 Chevrolet Camaro SS, 2015 Chevrolet Silverado, Enclosed Hauler (Shell) | Chevrolet | GL-HTRE-51061-B | https://modelmatic.uk/products/2016-chevrolet-camaro-ss-2015-chevrolet-silverado-enclosed-hauler |
| 51061-A | 1966 Ford Bronco, 2015 Ford F-150, Flatbed Trailer | Ford | GL-HTRE-51061-A | https://modelmatic.uk/products/1966-ford-bronco-2015-ford-f-150-flatbed-trailer |
| 27890-E | 2013 Jeep Wrangler Rubicon 10th Anniversary Edition | Jeep | GL-AC04-27890-E | https://modelmatic.uk/products/2013-jeep-wrangler-rubicon-10th-anniversary-edition |
| 27890-F | 2017 Chevy Camaro Convertible 50th Anniversary | Chevrolet | GL-AC04-27890-F | https://modelmatic.uk/products/2017-chevy-camaro-convertible-50th-anniversary |
| 27890-D | 2012 Chevy Corvette 100th Anniversary | Chevrolet | GL-AC04-27890-D | https://modelmatic.uk/products/2012-chevy-corvette-100th-anniversary |
| 27890-C | 1978 Chevy Corvette 25th Anniversary Edition | Chevrolet | GL-AC04-27890-C | https://modelmatic.uk/products/1978-chevy-corvette-25th-anniversary-edition |
| 27890-B | 1966 Ford Bronco 50 Years | Ford | GL-AC04-27890-B | https://modelmatic.uk/products/1966-ford-bronco-50-years |
| 27890-A | 1956 Ford F-100 Shell Oil 100th Anniversary | Ford | GL-AC04-27890-A | https://modelmatic.uk/products/1956-ford-f-100-shell-oil-100th-anniversary |
| 27880-F | 2017 Chevrolet Camaro Convertible | Chevrolet | GL-BB16-27880-F | https://modelmatic.uk/products/2017-chevrolet-camaro-convertible |
| 27880-E | 2017 Ram 2500 Power Wagon | Dodge | GL-BB16-27880-E | https://modelmatic.uk/products/2017-ram-2500-power-wago |
| 27880-D | 2015 Ford F-150 Black Bandit Rescue Team with Snow Plow and Salt Spreader | Ford | GL-BB16-27880-D | https://modelmatic.uk/products/2015-ford-f-150-black-bandit-rescue-team-with-snow-plow-and-salt-spreader |
| 27880-C | 1986 Chevrolet G20 | Chevrolet | GL-BB16-27880-C | https://modelmatic.uk/products/1986-chevrolet-g20 |
| 27880-B | 1972 Chevrolet Chevelle SS 396 | Chevrolet | GL-BB16-27880-B | https://modelmatic.uk/products/1972-chevrolet-chevelle-ss-396 |
| 27880-A | 1967 Ford F-100 | Ford | GL-BB16-27880-A | https://modelmatic.uk/products/1967-ford-f-100 |
| 27850-E | 2016 Jeep Wrangler (Jeep 75th Anniversary Edition) | Jeep | GL-AC03-27850-E | https://modelmatic.uk/products/2016-jeep-wrangler-sarge-green-jeep-75th-anniversary-edition |
| 27850-D | 2016 Jeep Wrangler (Jeep 75th Anniversary Edition) | Jeep | GL-AC03-27850-D | https://modelmatic.uk/products/2016-jeep-wrangler-mojave-sand-jeep-75th-anniversary-edition |
| 27850-C | 2017 Chevrolet Camaro (Camaro 50th Anniversary Edition) | Chevrolet | GL-AC03-27850-C | https://modelmatic.uk/products/2017-chevrolet-camaro-nightfall-gray-metallic-camaro-50th-anniversary-edition |
| 27850-B | 2009 Ford Mustang (Mustang 45th Anniversary Edition) | Ford | GL-AC03-27850-B | https://modelmatic.uk/products/2009-ford-mustang-grabber-orange-mustang-45th-anniversary-edition |
| 29857 | Airstream 16' Bambi Sport | Other | GL-HB-29857 | https://modelmatic.uk/products/airstream-16-bambi-sport |
| 29850-F | 2016 Jeep Wrangler Black Bear, Firecracker Red | Jeep | GL-CR15-29850-F | https://modelmatic.uk/products/2016-jeep-wrangler-black-bear-firecracker-red |
| 29850-E | 2016 Ford Interceptor Utility, Orange County, Florida Sheriff | Ford | GL-CR15-29850-E | https://modelmatic.uk/products/2016-ford-interceptor-utility-orange-county-florida-sheriff |
| 29850-D | 2015 Ford F-150 with Camper Shell, Green Gem | Ford | GL-CR15-29850-D | https://modelmatic.uk/products/2015-ford-f-150-with-camper-shell-green-gem |
| 29850-C | 1986 Chevrolet G20 Van, Black and Red | Chevrolet | GL-CR15-29850-C | https://modelmatic.uk/products/1986-chevrolet-g20-van-black-and-red |
| 29850-B | 1967 Ford Galaxie 500, Acapulco Blue | Ford | GL-CR15-29850-B | https://modelmatic.uk/products/1967-ford-galaxie-500-acapulco-blue |
| 29850-A | 1962 Dodge D-100, Sunset Yellow | Dodge | GL-CR15-29850-A | https://modelmatic.uk/products/1962-dodge-d-100-sunset-yellow |
| 13170-F | 2014 Nissan GT-R (R35), Blue | Nissan | GL-MU17-13170-F | https://modelmatic.uk/products/2014-nissan-gt-r-r35-blue |
| 13170-A | 1967 Ford Mustang, Green with White Stripes | Ford | GL-MU17-13170-A | https://modelmatic.uk/products/1967-ford-mustang-green-with-white-stripes |
| 44750-F | Once Upon A Time (2011-Current TV Series), Sheriff Graham's 2005 Ford Crown Victoria Police Interceptor "Storybrooke" | Ford | GL-HW15-44750-F | https://modelmatic.uk/products/once-upon-a-time-2011-current-tv-series-sheriff-grahams-2005-ford-crown-victoria-police-interceptor-storybrooke |
| 44750-E | The Walking Dead (2010-Current TV Series), 1967 Ford Mustang Coupe "Sophia Message Car" with Accessories | Ford | GL-HW15-44750-E | https://modelmatic.uk/products/the-walking-dead-2010-current-tv-series-1967-ford-mustang-coupe-sophia-message-car-with-accessories |
| 44750-D | Stacey David's Gearz (2007-Current TV Series), 1941 Military 1/2 Ton 4x4 Pickup Truck "Sgt. Rock" | Other | GL-HW15-44750-D | https://modelmatic.uk/products/stacey-davids-gearz-2007-current-tv-series-1941-military-1-2-ton-4x4-pickup-truck-sgt-rock |
| 44750-C | Talladega Nights: The Ballad of Ricky Bobby (2006), 1969 Chevy Chevelle with Cougar Figure | Chevrolet | GL-HW15-44750-C | https://modelmatic.uk/products/talladega-nights-the-ballad-of-ricky-bobby-2006-1969-chevy-chevelle-with-cougar-figure |
| 44750-B | The Big Lebowski (1998), 1985 Chevy G-20 Sobchak "Security" Van | Chevrolet | GL-HW15-44750-B | https://modelmatic.uk/products/the-big-lebowski-1998-1985-chevy-g-20-sobchak-security-van |
| 44750-A | National Lampoon's Vacation, 1979 Family Truckster "Wagon Queen" with Aunt Edna | Other | GL-HW15-44750-A | https://modelmatic.uk/products/national-lampoons-vacation-1979-family-truckster-wagon-queen-with-aunt-edna |
| 27860-F | Black Bandit Wagon King | Other | GL-BB15-27860-F | https://modelmatic.uk/products/black-bandit-wagon-king |
| 27860-E | 2016 Ford Interceptor Utility Black Bandit Police | Ford | GL-BB15-27860-E | https://modelmatic.uk/products/2016-ford-interceptor-utility-black-bandit-police |
| 27860-D | 2016 Dodge Charger Pursuit Black Bandit Police | Dodge | GL-BB15-27860-D | https://modelmatic.uk/products/2016-dodge-charger-pursuit-black-bandit-police |
| 27860-C | 2016 Chevy Camaro SS | Chevrolet | GL-BB15-27860-C | https://modelmatic.uk/products/2016-chevy-camaro-ss-1 |
| 27860-B | 1970 Chevy Chevelle SS | Chevrolet | GL-BB15-27860-B | https://modelmatic.uk/products/1970-chevy-chevelle-ss |
| 27860-A | 1955 Cadillac Fleetwood Series 60 Special | Cadillac | GL-BB15-27860-A | https://modelmatic.uk/products/1955-cadillac-fleetwood-series-60-special |
| 42770-F | 2016 Ford Police Interceptor Utility, Fishers, Indiana Police | Ford | GL-HP20-42770-F | https://modelmatic.uk/products/2016-ford-police-interceptor-utility-fishers-indiana-police |
| 42770-E | 2016 Chevy Volt, New York City Police Dept (NYPD) | Chevrolet | GL-HP20-42770-E | https://modelmatic.uk/products/2016-chevy-volt-new-york-city-police-dept-nypd |
| 42770-D | 2015 Dodge Charger Pursuit, Detroit, Michigan Police | Dodge | GL-HP20-42770-D | https://modelmatic.uk/products/2015-dodge-charger-pursuit-detroit-michigan-police |
| 42770-C | 1974 Dodge Monaco, Chicago, Illinois | Dodge | GL-HP20-42770-C | https://modelmatic.uk/products/1974-dodge-monaco-chicago-illinois |
| 42770-B | 1967 Ford Custom 500, New Hampton, New Hampshire Police | Ford | GL-HP20-42770-B | https://modelmatic.uk/products/1967-ford-custom-500-new-hampton-new-hampshire-police |
| 42770-A | 1967 Chevrolet Biscayne, Clark County, Nevada Sheriff | Chevrolet | GL-HP20-42770-A | https://modelmatic.uk/products/1967-chevrolet-biscayne-clark-county-nevada-sheriff |
| 29849 | The Walking Dead, Kenworth T2000 Hauler | Kenworth | GL-HB-29849 | https://modelmatic.uk/products/the-walking-dead-kenworth-t2000-hauler |
| 32080-D | Greenlight Hitch & Tow, 2015 Ford F-150 and Pop-Up Camper Trailer | Ford | GL-HT08-32080-D | https://modelmatic.uk/products/hitch-tow-series-8-2015-ford-f-150-and-pop-up-camper-trailer |
| 32080-C | Greenlight Hitch & Tow, 1972 Volkswagen Type 2 and Teardrop Trailer | Volkswagen | GL-HT08-32080-C | https://modelmatic.uk/products/hitch-tow-series-8-1972-volkswagen-type-2-and-teardrop-trailer |
| 51080-A | Volkswagen Beetle, Gas Monkey Garage | Volkswagen | GL-HTMJ-51080-A | https://modelmatic.uk/products/volkswagen-beetle-gas-monkey-garage |
| 51080-B | Volkswagen Panel Van, Gas Monkey Garage | Volkswagen | GL-HTMJ-51080-B | https://modelmatic.uk/products/volkswagen-panel-van-gas-monkey-garage |
| 32080-B | Greenlight Hitch & Tow, The Walking Dead, Michonne’s Jeep Wrangler YJ and Utility Trailer | Jeep | GL-HT08-32080-B | https://modelmatic.uk/products/hitch-tow-series-8-the-walking-dead-michonne-s-jeep-wrangler-yj-and-utility-trailer |
| 32080-A | Greenlight Hitch & Tow, Gas Monkey Garage, 2016 Ram 2500 and Heavy Duty Car Hauler | Dodge | GL-HT08-32080-A | https://modelmatic.uk/products/hitch-tow-series-8-gas-monkey-garage-2016-ram-2500-and-heavy-duty-car-hauler |
| 29855 | 1972 Volkswagen Type 2 (T2B) Van‏ with Surf Boards | Volkswagen | GL-HB-29855 | https://modelmatic.uk/products/1972-volkswagen-type-2-t2b-van-with-surf-boards |
| 27850-A | 1968 Chevrolet C-10 (Chevy Trucks 50th Anniversary Edition) | Chevrolet | GL-AC03-27850-A | https://modelmatic.uk/products/1968-chevrolet-c-10-anniversary-gold-chevy-trucks-50th-anniversary-edition |
| 31010-C | Blues Brothers (1980) 2015 Ram 1500 with 1974 Dodge Monaco "Bluesmobile" on Flatbed Trailer | Dodge | GL-HWHT-31010-C | https://modelmatic.uk/products/blues-brothers-1980-2015-ram-1500-with-1974-dodge-monaco-bluesmobile-on-flatbed-trailer |
| 31010-B | Smokey & The Bandit II (1980) 2015 Chevy Silverado with 1980 Pontiac Trans Am in Enclosed Car Hauler | Chevrolet | GL-HWHT-31010-B | https://modelmatic.uk/products/smokey-the-bandit-ii-1980-2015-chevy-silverado-with-1980-pontiac-trans-am-in-enclosed-car-hauler |
| 31010-A | Gas Monkey Garage (2012-Current TV Series) 2015 Ford F-150 with 1968 Shelby GT500KR Convertible in Enclosed Car Hauler | Shelby | GL-HWHT-31010-A | https://modelmatic.uk/products/gas-monkey-garage-2012-current-tv-series-2015-ford-f-150-with-1968-shelby-gt500kr-convertible-in-enclosed-car-hauler |
| 27850-F | 2016 Nissan GT-R (GT-R 45th Anniversary Edition) | Nissan | GL-AC03-27850-F | https://modelmatic.uk/products/2016-nissan-gt-r-gt-r-45th-anniversary-edition |
| 71710 | Hollywood 10-Car Collector Case | Other | GL-CC-71710 | https://modelmatic.uk/products/hollywood-10-car-collector-case |
| 33070-C | 2013 International Durastar FDNY Ambulance | International | GL-HD07-33070-C | https://modelmatic.uk/products/2013-international-durastar-fdny-the-official-fire-department-city-of-new-york-ambulance |
| 33070-B | 2013 Gulf Oil International Durastar 4400 Box Van | International | GL-HD07-33070-B | https://modelmatic.uk/products/2013-gulf-oil-international-durastar-4400-box-van |
| 33070-A | The Walking Dead, Dale's 1973 Winnebago Chieftain | Other | GL-HD07-33070-A | https://modelmatic.uk/products/the-walking-dead-2010-current-tv-series-dales-1973-winnebago-chieftain |
| 96160-C | Series 16, 1976 Volkswagen Type 2 Custom | Volkswagen | GL-MW16-96160-C | https://modelmatic.uk/products/1976-volkswagen-type-2-custom |
| 29861 | 2016 Chevy Camaro "All-New Camaro Unveiling" Edition | Chevrolet | GL-HB-29861 | https://modelmatic.uk/products/2016-chevy-camaro-all-new-camaro-unveiling-edition |
| 29863 | 2015 Ram 1500 with Snow Plow and Salt Spreader | Dodge | GL-HB-29863 | https://modelmatic.uk/products/2015-ram-1500-with-snow-plow-and-salt-spreader |
| 29848 | Topo Fuel Altered | Other | GL-FC-29848 | https://modelmatic.uk/products/topo-fuel-altered |
| 96160-E | Series 16, 2011 Nissan GT-R (R35) | Nissan | GL-MW16-96160-E | https://modelmatic.uk/products/2011-nissan-gt-r-r35 |
| 51052 | 2015 Nissan GT-R | Nissan | GL-HTMJ-51052 | https://modelmatic.uk/products/2015-nissan-gt-r |
| 44740-F | Once Upon A Time (2011-Current TV Series), Emma's Volkswagen Beetle | Volkswagen | GL-HW14-44740-F | https://modelmatic.uk/products/once-upon-a-time-2011-current-tv-series-emmas-volkswagen-beetle |
| 44740-E | The Walking Dead (2010-Current TV Series), The Governor's 2001 Ford Crown Victoria (Dusty) | Ford | GL-HW14-44740-E | https://modelmatic.uk/products/the-walking-dead-2010-current-tv-series-the-governors-2001-ford-crown-victoria-dusty |
| 44740-D | Field of Dreams (1989), 1987 Jeep Wrangler YJ | Jeep | GL-HW14-44740-D | https://modelmatic.uk/products/field-of-dreams-1989-1987-jeep-wrangler-yj |
| 44740-A | Supernatural (2005-Current TV Series) - Bobby’s 1971 Chevy Chevelle | Chevrolet | GL-HW14-44740-A | https://modelmatic.uk/products/supernatural-2005-current-tv-series-bobby-s-1971-chevy-chevelle |
| 29840-F | 1977 Volkswagen Type 2 Bus, Sumatra Green with Roof Rack & Stripes | Volkswagen | GL-VD03-29840-F | https://modelmatic.uk/products/1977-volkswagen-type-2-bus-sumatra-green-with-roof-rack-stripes |
| 29840-E | 1975 Volkswagen Type 2 Bus, Ambulance with Roof Light & Siren | Volkswagen | GL-VD03-29840-E | https://modelmatic.uk/products/1975-volkswagen-type-2-bus-ambulance-with-roof-light-siren |
| 29840-D | 1974 Volkswagen Type 2 Campmobile, Yosemite Yellow | Volkswagen | GL-VD03-29840-D | https://modelmatic.uk/products/1974-volkswagen-type-2-campmobile-yosemite-yellow |
| 29840-C | 1951 Volkswagen Type 1 Split Window Beetle, Azure Blue with Sunroof | Volkswagen | GL-VD03-29840-C | https://modelmatic.uk/products/1951-volkswagen-type-1-split-window-beetle-azure-blue-with-sunroof |
| 29840-B | 1949 Volkswagen Type 1 Split Window Beetle, Black with Flames | Volkswagen | GL-VD03-29840-B | https://modelmatic.uk/products/1949-volkswagen-type-1-split-window-beetle-black-with-flames |
| 29840-A | 1949 Volkswagen Type 1 Split Window Beetle, Primer Gray with Roof Rack and Patina | Volkswagen | GL-VD03-29840-A | https://modelmatic.uk/products/1949-volkswagen-type-1-split-window-beetle-primer-gray-with-roof-rack-and-patina |
| 32070-D | Greenlight Hitch & Tow, 2015 Ford Explorer New York City Department of Parks & Recreation and Small Cargo Trailer | Ford | GL-HT07-32070-D | https://modelmatic.uk/products/2015-ford-explorer-new-york-city-department-of-parks-recreation-and-small-cargo-trailer |
| 32070-C | Greenlight Hitch & Tow, 2015 Ram 1500 MOPAR Edition and Flatbed Trailer | Dodge | GL-HT07-32070-C | https://modelmatic.uk/products/2015-ram-1500-mopar-edition-and-flatbed-trailer |
| 32070-A | Greenlight Hitch & Tow, 2015 Chevy Silverado and State Fair Concession Trailer | Chevrolet | GL-HT07-32070-A | https://modelmatic.uk/products/2015-chevy-silverado-and-state-fair-concession-trailer |
| 42760-F | 2015 Dodge Charger, Florida Highway Patrol | Dodge | GL-HP19-42760-F | https://modelmatic.uk/products/2015-dodge-charger-florida-highway-patrol |
| 42760-E | 2015 Chevy Silverado, Tempe, Arizona Bike Patrol | Chevrolet | GL-HP19-42760-E | https://modelmatic.uk/products/2015-chevy-silverado-tempe-arizona-bike-patrol |
| 42760-D | 2014 Ford Police Utility Interceptor, New York City Police Department (NYPD) | Ford | GL-HP19-42760-D | https://modelmatic.uk/products/2014-ford-police-utility-interceptor-new-york-city-police-department-nypd |
| 42760-C | 2008 Ford Crown Victoria Police Interceptor, California Highway Patrol | Ford | GL-HP19-42760-C | https://modelmatic.uk/products/2008-ford-crown-victoria-police-interceptor-california-highway-patrol |
| 42760-B | 1977 Dodge Royal Monaco, Montana Highway Patrol | Dodge | GL-HP19-42760-B | https://modelmatic.uk/products/1977-dodge-royal-monaco-montana-highway-patrol |
| 42760-A | 1967 Chevy Biscayne, Fargo, North Dakota | Chevrolet | GL-HP19-42760-A | https://modelmatic.uk/products/1967-chevy-biscayne-fargo-north-dakota |
| 35040-F | 2015 Ford F-150 - Comfort Systems | Ford | GL-BC01-35040-F | https://modelmatic.uk/products/2015-ford-f-150-comfort-systems |
| 35040-E | 2015 Ford F-150 - New York City DOT | Ford | GL-BC01-35040-E | https://modelmatic.uk/products/2015-ford-f-150-new-york-city-dot |
| 35040-D | 2014 Ram 1500 Tradesman | Dodge | GL-BC01-35040-D | https://modelmatic.uk/products/2014-ram-1500-tradesmen |
| 35040-B | 1968 Chevy C-10 | Chevrolet | GL-BC01-35040-B | https://modelmatic.uk/products/1968-chevy-c-10 |
| 29864 | Breaking Bad (2008-13 TV Series), 2013 International Durastar "Los Pollos Hermanos" Box Van | International | GL-HB-29864 | https://modelmatic.uk/products/breaking-bad-2008-13-tv-series-2013-international-durastar-los-pollos-hermanos-box-van |
| 33060-C | 2016 Fleetwood Bounder, Glistening Slate | Other | GL-HD06-33060-C | https://modelmatic.uk/products/2016-fleetwood-bounder-glistening-slate |
| 33060-B | 2013 Shell Oil International Durastar 4400 Box Van | International | GL-HD06-33060-B | https://modelmatic.uk/products/2013-shell-oil-international-durastar-4400-box-van |
| 33060-A | 2013 Gulf Oil International Durastar Flatbed with Gulf Gas Pump and Gas Station | International | GL-HD06-33060-A | https://modelmatic.uk/products/2013-gulf-oil-international-durastar-flatbed-with-gulf-gas-pump-and-gas-station |
| 35040-C | 1976 Dodge Van - Red/White/Blue Mopar Delivery | Dodge | GL-BC01-35040-C | https://modelmatic.uk/products/1976-dodge-van-red-white-blue-mopar-delivery |
| 35040-A | Volkswagen Type 2 Panel Van - Shell Oil | Volkswagen | GL-BC01-35040-A | https://modelmatic.uk/products/volkswagen-type-2-panel-van-shell-oil |
| 51059 | 2016 Chevy Camaro Gulf Oil | Chevrolet | GL-HB-51059 | https://modelmatic.uk/products/2016-chevy-camaro-gulf-oil |
| 51006 | 1967 Chevrolet Impala Sport Sedan, 1968 Chevrolet C-10, Enclosed Car Hauler (Supernatural) | Chevrolet | GL-HTMJ-51006 | https://modelmatic.uk/products/1967-chevrolet-impala-sport-sedan-1968-chevrolet-c-10-enclosed-car-hauler |
| 51008 | Custom Ford Mustang "Eleanor", 2015 Ford F-150, Enclosed Car Hauler (Gone in 60 seconds) | Ford | GL-HTMJ-51008 | https://modelmatic.uk/products/custom-ford-mustang-eleanor-2015-ford-f-150-enclosed-car-hauler |
| 51007 | 1968 Ford Mustang GT, 2015 Ford F-150, Enclosed Car Hauler (Bullitt) | Ford | GL-HTMJ-51007 | https://modelmatic.uk/products/1968-ford-mustang-gt-2015-ford-f-150-enclosed-car-hauler |
| 51035-D | Volkswagen Samba Bus, Shasta Airflyte | Volkswagen | GL-HTVW-51035-D | https://modelmatic.uk/products/volkswagen-samba-bus-shasta-airflyte |
| 51035-C | 1974 Volkswagen Type 2 Bus, Airstream Bambi | Volkswagen | GL-HTVW-51035-C | https://modelmatic.uk/products/1974-volkswagen-type-2-bus-airstream-bambi |
| 51035-B | 1972 Volkswagen Type 2 Camper, Teardrop Trailer | Volkswagen | GL-HTVW-51035-B | https://modelmatic.uk/products/1972-volkswagen-type-2-camper-teardrop-trailer |
| 51035-A | 1948 Volkswagen Beetle, Teardrop Trailer | Volkswagen | GL-HTVW-51035-A | https://modelmatic.uk/products/vw-beetle-teardrop-trailer |
| 29750 | 2011 Chevrolet Bondurant Camaro SS | Chevrolet | GL-HB-29750 | https://modelmatic.uk/products/2011-chevrolet-bondurant-camaro-ss |
| 51047 | 1965 Shelby GT350 Fastback, Mecum Exclusive | Shelby | GL-HB-51047 | https://modelmatic.uk/products/1965-shelby-gt350-fastback-mecum-exclusive |
| 50848 | 2013 Ford Police Interceptor, Pasco, Washington Police | Ford | GL-HB-50848 | https://modelmatic.uk/products/2013-ford-police-interceptor-pasco-washington-police |
| 29859 | 2015 Ford F-150 with Snow Plow and Salt Spreader | Ford | GL-HB-29859 | https://modelmatic.uk/products/2015-ford-f-150-with-snow-plow-and-salt-spreader |
| 29841 | 2015 Chevy Silverado with Snow Plow | Chevrolet | GL-HB-29841 | https://modelmatic.uk/products/2015-chevy-silverado-with-snow-plow |
| 44730-F | The Walking Dead (2010-Current TV Series), Rick and Shane’s 2001 Ford Crown Victoria Police Interceptor Linden County, Georgia Sheriff | Ford | GL-HW13-44730-F | https://modelmatic.uk/products/the-walking-dead-2010-current-tv-series-rick-and-shane-s-2001-ford-crown-victoria-police-interceptor-linden-county-georgia-sheriff |
| 44730-E | The Walking Dead (2010-Current TV Series), 1971 Pontiac GTO (Ep. 1.01) | Pontiac | GL-HW13-44730-E | https://modelmatic.uk/products/the-walking-dead-2010-current-tv-series-1971-pontiac-gto-ep-1-01 |
| 44730-D | Breaking Bad (2008-13 TV Series), Jesse’s 1982 Chevrolet Monte Carlo | Chevrolet | GL-HW13-44730-D | https://modelmatic.uk/products/breaking-bad-2008-13-tv-series-jesse-s-1982-chevrolet-monte-carlo |
| 44730-C | Supernatural (2005-Current TV Series) - 1964 Volkswagen Samba Bus “Rainbow Motors” | Volkswagen | GL-HW13-44730-C | https://modelmatic.uk/products/supernatural-2005-current-tv-series-1964-volkswagen-samba-bus-rainbow-motors |
| 44730-B | Patriot Games (1992), 1987 Jeep Wrangler YJ | Jeep | GL-HW13-44730-B | https://modelmatic.uk/products/patriot-games-1992-1987-jeep-wrangler-yj |
| 44730-A | National Lampoon's Vacation (1983), 1979 Family Truckster "Wagon Queen" (Honky Lips Version) | Other | GL-HW13-44730-A | https://modelmatic.uk/products/national-lampoons-vacation-1983-1979-family-truckster-wagon-queen-honky-lips-version |
| 32070-B | Greenlight Hitch & Tow, 2015 Ford F-150 Gulf Oil #68 and Gulf Oil Enclosed Car Hauler | Ford | GL-HT07-32070-B | https://modelmatic.uk/products/2015-ford-f-150-gulf-oil-68-and-gulf-oil-enclosed-car-hauler |
| 29830-D | 1990 Jeep Wrangler | Jeep | GL-CR14-29830-D | https://modelmatic.uk/products/1990-jeep-wrangler |
| 33050-C | 2013 International Durastar Flatbed Gas Monkey Garage with Shop Tool Accessories | International | GL-HD05-33050-C | https://modelmatic.uk/products/2013-international-durastar-flatbed-gas-monkey-garage-2012-current-tv-series-with-shop-tool-accessories |
| 33050-B | 2013 International Durastar 4400 Goodyear Delivery Truck | International | GL-HD05-33050-B | https://modelmatic.uk/products/2013-international-durastar-4400-goodyear-delivery-truck |
| 33050-A | 2013 International Durastar Ambulance Memphis, Tennessee | International | GL-HD05-33050-A | https://modelmatic.uk/products/2013-international-durastar-ambulance-memphis-tennessee |
| 29830-F | 2015 Ford F-150 LT with Ladder Rack and Ladder | Ford | GL-CR14-29830-F | https://modelmatic.uk/products/2015-ford-f-150-lt-with-ladder-rack-and-ladder |
| 29830-E | 2014 Ram 1500 Tradesman, City of Guthrie, Oklahoma Fire Dept. | Dodge | GL-CR14-29830-E | https://modelmatic.uk/products/2014-ram-1500-tradesman-city-of-guthrie-oklahoma-fire-dept |
| 29830-C | 1976 Ford Bronco Explorer | Ford | GL-CR14-29830-C | https://modelmatic.uk/products/1976-ford-bronco-explorer |
| 29830-B | 1976 Chevrolet G-20 Van | Chevrolet | GL-CR14-29830-B | https://modelmatic.uk/products/1976-chevrolet-g-20-van |
| 29830-A | 1963 Dodge D-100 with Toolbox | Dodge | GL-CR14-29830-A | https://modelmatic.uk/products/1963-dodge-d-100-with-toolbox |
| 27840-F | Topo Fuel Altered Dragster | Other | GL-BB14-27840-F | https://modelmatic.uk/products/topo-fuel-altered-dragster |
| 27840-E | 2015 Ford F-150 XL | Ford | GL-BB14-27840-E | https://modelmatic.uk/products/2015-ford-f-150-lt |
| 27840-D | 1994 Jeep Wrangler | Jeep | GL-BB14-27840-D | https://modelmatic.uk/products/1994-jeep-wrangler |
| 27840-C | 1978 Volkswagen Type 2 Bus | Volkswagen | GL-BB14-27840-C | https://modelmatic.uk/products/1978-volkswagen-type-2-bus |
| 27840-B | 1973 AMC Javelin | AMC | GL-BB14-27840-B | https://modelmatic.uk/products/1973-amc-javelin |
| 27840-A | 1941 Military 1/2 Ton 4x4 | Other | GL-BB14-27840-A | https://modelmatic.uk/products/1941-military-1-2-ton-4x4 |
| 27790-F | 2015 Chevrolet Silverado 1500 | Chevrolet | GL-BB13-27790-F | https://modelmatic.uk/products/2015-chevrolet-silverado-1500 |
| 27790-D | 1984 Chevrolet Monte Carlo SS | Chevrolet | GL-BB13-27790-D | https://modelmatic.uk/products/1984-chevrolet-monte-carlo-ss |
| 27790-C | 1973 Volkswagen Type 2 Westfalia Campmobile | Volkswagen | GL-BB13-27790-C | https://modelmatic.uk/products/1973-volkswagen-type-2-westfalia-campmobile |
| 27790-B | 1972 Chevrolet C-10 with Small Camper | Chevrolet | GL-BB13-27790-B | https://modelmatic.uk/products/1972-chevrolet-c-10-with-small-camper |
| 27790-A | 1963 Dodge D-100 | Dodge | GL-BB13-27790-A | https://modelmatic.uk/products/1963-dodge-d-100 |
| 32060-D | Greenlight Hitch & Tow, 2015 Ford F-150 Lariat and Boat with Boat Trailer | Ford | GL-HT06-32060-D | https://modelmatic.uk/products/2015-ford-f-150-lariat-and-boat-with-boat-trailer |
| 32060-C | Greenlight Hitch & Tow, 2015 Chevrolet Silverado and Indianapolis Motor Speedway Gift Shop Trailer | Chevrolet | GL-HT06-32060-C | https://modelmatic.uk/products/2015-chevrolet-silverado-and-indianapolis-motor-speedway-gift-shop-trailer |
| 32060-B | Greenlight Hitch & Tow, 1968 Chevy C-10 and Airstream 16’ Bambi Sport with Curtains Drawn | Chevrolet | GL-HT06-32060-B | https://modelmatic.uk/products/1968-chevy-c-10-and-airstream-16-bambi-sport-with-curtains-drawn |
| 32060-A | Greenlight Hitch & Tow, 1963 Dodge D-100 and Shasta 15' Airflyte | Dodge | GL-HT06-32060-A | https://modelmatic.uk/products/1963-dodge-d-100-and-shasta-15-airflyte |
| 44720-F | Forrest Gump (1994), 1961 Volkswagen Beetle | Volkswagen | GL-HW12-44720-F | https://modelmatic.uk/products/forrest-gump-1994-1961-volkswagen-beetle |
| 44720-E | Lost (2004-10 TV Series), 1971 Volkswagen Type 2 (T2B) Darma Van | Volkswagen | GL-HW12-44720-E | https://modelmatic.uk/products/lost-2004-10-tv-series-1971-volkswagen-type-2-t2b-darma-van |
| 44720-D | Gas Monkey Garage (2012-Current TV Series), 1969 Ford Mustang BOSS 429 | Ford | GL-HW12-44720-D | https://modelmatic.uk/products/gas-monkey-garage-2012-current-tv-series-1969-ford-mustang-boss-429 |
| 44720-C | Gas Monkey Garage (2012-Current TV Series), 1969 Chevy Corvette | Chevrolet | GL-HW12-44720-C | https://modelmatic.uk/products/gas-monkey-garage-2012-current-tv-series-1969-chevy-corvette |
| 44720-B | Clueless (1995), 1994 Jeep Wrangler | Jeep | GL-HW12-44720-B | https://modelmatic.uk/products/clueless-1995-1994-jeep-wrangler |
| 42750-F | 2015 Chevy Silverado Manhattan Beach, California | Chevrolet | GL-HP18-42750-F | https://modelmatic.uk/products/2015-chevy-silverado-manhattan-beach-california |
| 42750-E | 2012 Dodge Charger Colorado State Patrol | Dodge | GL-HP18-42750-E | https://modelmatic.uk/products/2012-dodge-charger-colorado-state-patrol |
| 42750-D | 2008 Ford Crown Victoria East St. Louis, Illinois | Ford | GL-HP18-42750-D | https://modelmatic.uk/products/2008-ford-crown-victoria-east-st-louis-illinois |
| 42750-C | 2007 Jeep Wrangler Hermosa Beach, California | Jeep | GL-HP18-42750-C | https://modelmatic.uk/products/2007-jeep-wrangler-hermosa-beach-california |
| 42750-B | 1967 Ford Custom Phoenix, Arizona Police | Ford | GL-HP18-42750-B | https://modelmatic.uk/products/1967-ford-custom-phoenix-arizona-police |
| 42750-A | 1967 Chevy Biscayne Glendale, Wisconsin Police | Chevrolet | GL-HP18-42750-A | https://modelmatic.uk/products/1967-chevy-biscayne-glendale-wisconsin-police |
| 29839 | 2015 Ford F-150 Fire & Rescue Special Service Vehicle | Ford | GL-HB-29839 | https://modelmatic.uk/products/2015-ford-f-150-fire-rescue-special-service-vehicle |
| 44720-A | National Lampoon's Vacation (1983), 1979 Family Truckster "Wagon Queen" | Other | GL-HW12-44720-A | https://modelmatic.uk/products/national-lampoons-vacation-1983-1979-family-truckster-wagon-queen |
| 33040-C | 2016 Fleetwood Bounder | Other | GL-HD04-33040-C | https://modelmatic.uk/products/2016-fleetwood-bounder |
| 33040-B | 2013 International Durastar Box Van, Krispy Kreme Delivery | International | GL-HD04-33040-B | https://modelmatic.uk/products/2013-international-durastar-box-van-krispy-kreme-delivery |
| 33040-A | 2013 International Durastar Ambulance, Central Park Medical Unit, Manhattan, New York City | International | GL-HD04-33040-A | https://modelmatic.uk/products/2013-international-durastar-ambulance-central-park-medical-unit-manhattan-new-york-city |
| 29837 | 1973 AMC Javelin Trans Am Victory Edition | AMC | GL-HB-29837 | https://modelmatic.uk/products/1973-amc-javelin-trans-am-victory-edition |
| 29836 | 1965 Dodge D-100 "U.S. Forest Service" | Dodge | GL-HB-29836 | https://modelmatic.uk/products/1965-dodge-d-100-u-s-forest-service |
| 29834 | 2015 Chevy Silverado U.S. Army Light Service Support Vehicle | Chevrolet | GL-HB-29834 | https://modelmatic.uk/products/2015-chevy-silverado-u-s-army-light-service-support-vehicle |
| 27830-F | 1971 Plymouth HEMI 'Cuda | Plymouth | GL-BJ01-27830-F | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-5 |
| 27830-E | 1970 Oldsmobile 442 Convertible | Oldsmobile | GL-BJ01-27830-E | https://modelmatic.uk/products/1970-oldsmobile-442-convertible |
| 27830-D | 1970 Dodge HEMI Charger R/T | Dodge | GL-BJ01-27830-D | https://modelmatic.uk/products/1970-dodge-hemi-charger-r-t |
| 27830-C | 1969 Ford Mustang BOSS 302 | Ford | GL-BJ01-27830-C | https://modelmatic.uk/products/1969-ford-mustang-boss-302 |
| 27830-B | 1967 Shelby GT-500 Fastback | Shelby | GL-BJ01-27830-B | https://modelmatic.uk/products/1967-shelby-gt-500-fastback |
| 27830-A | 1969 Chevy Yenko Chevelle SS | Chevrolet | GL-BJ01-27830-A | https://modelmatic.uk/products/1969-chevy-yenko-chevelle-ss |
| 29822 | 1987-95 Jeep Wrangler YJ | Jeep | GL-FC-29822 | https://modelmatic.uk/products/1987-95-jeep-wrangler-yj |
| 29831 | 2007-14 Nissan Skyline GT-R (R35) | Nissan | GL-FC-29831 | https://modelmatic.uk/products/2007-14-nissan-skyline-gt-r-r35 |
| 29829 | 1981-84 Chevrolet Monte Carlo | Chevrolet | GL-FC-29829 | https://modelmatic.uk/products/1981-84-chevrolet-monte-carlo |
| 29828 | 2015 Ford F-150 | Ford | GL-FC-29828 | https://modelmatic.uk/products/2015-ford-f-150 |
| 29827 | 2014+ Chevy Silverado | Chevrolet | GL-FC-29827 | https://modelmatic.uk/products/2014-chevy-silverado |
| 29843 | 1950 General Motors Futurliner "Parade of Progress" (Futurliner #11 March of Tools), 2015 Barrett-Jackson Sold $4,000,000 | Other | GL-HB-29843 | https://modelmatic.uk/products/1950-general-motors-futurliner-parade-of-progress-futurliner-11-march-of-tools-2015-barrett-jackson-sold-4-000-000 |
| 29832 | 1940 General Motors Futurliner "Parade of Progress" | Other | GL-HB-29832 | https://modelmatic.uk/products/1950-general-motors-futurliner-parade-of-progress |
| 44710-F | Joe Dirt (2001), 1979 Firebird Pontiac Trans Am | Pontiac | GL-HW11-44710-F | https://modelmatic.uk/products/joe-dirt-2001-1979-firebird-pontiac-trans-am |
| 44710-E | Joe Dirt (2001), 1969 Dodge Charger Daytona | Dodge | GL-HW11-44710-E | https://modelmatic.uk/products/1969-dodge-charger-daytona-2 |
| 44710-B | Smokey and the Bandit II (1980), 1980 Pontiac Trans Am | Pontiac | GL-HW11-44710-B | https://modelmatic.uk/products/smokey-and-the-bandit-ii-1980-1980-pontiac-trans-am |
| 44710-A | Smokey and the Bandit (1977), 1977 Pontiac Trans Am | Pontiac | GL-HW11-44710-A | https://modelmatic.uk/products/smokey-and-the-bandit-1977-1977-pontiac-trans-am |
| 42740-F | 2015 Ford F-150 United States Forest Service (USFS) Law Enforcement | Ford | GL-HP17-42740-F | https://modelmatic.uk/products/2015-ford-f-150-united-states-forest-service-usfs-law-enforcement |
| 42740-E | 2015 Chevy Silverado Chevrolet Police | Chevrolet | GL-HP17-42740-E | https://modelmatic.uk/products/2015-chevy-silverado-chevrolet-police |
| 42740-D | 2014 Ford Police Interceptor City of North Pole, Alaska Police | Ford | GL-HP17-42740-D | https://modelmatic.uk/products/2014-ford-police-interceptor-city-of-north-pole-alaska-police |
| 42740-C | 2013 Ford Police Interceptor Utility Navy Pier Chicago | Ford | GL-HP17-42740-C | https://modelmatic.uk/products/2013-ford-police-interceptor-utility-navy-pier-chicago |
| 42740-B | 2008 Ford Crown Victoria Maui, Hawaii Police | Ford | GL-HP17-42740-B | https://modelmatic.uk/products/2008-ford-crown-victoria-maui-hawaii-police |
| 42740-A | 1967 Ford Custom Georgia State Patrol | Ford | GL-HP17-42740-A | https://modelmatic.uk/products/1967-ford-custom-georgia-state-patrol |
| 29820-F | 1978 VW Type 2 Champagne Edition II | Volkswagen | GL-VD02-29820-F | https://modelmatic.uk/products/1978-vw-type-2-champagne-edition-ii |
| 29820-E | 1974 VW Type 2 with Roof Rack | Volkswagen | GL-VD02-29820-E | https://modelmatic.uk/products/1974-vw-type-2-with-roof-rack |
| 29820-D | 1970 VW Type 2 Campmobile | Volkswagen | GL-VD02-29820-D | https://modelmatic.uk/products/1970-vw-type-2-campmobile |
| 29820-C | 1951 VW Beetle Split Window | Volkswagen | GL-VD02-29820-C | https://modelmatic.uk/products/1951-vw-beetle-split-window |
| 29820-B | 1946 VW Beetle Split Window with Open "Convertible” Top | Volkswagen | GL-VD02-29820-B | https://modelmatic.uk/products/1946-vw-beetle-split-window-with-open-convertible-top |
| 29820-A | 1940 VW Beetle Split Window | Volkswagen | GL-VD02-29820-A | https://modelmatic.uk/products/1940-vw-beetle-split-window |
| 32040-C | Greenlight Hitch & Tow, 2013 Ford Explorer and Boat with Boat Trailer | Ford | GL-HT04-32040-C | https://modelmatic.uk/products/2013-ford-explorer-and-boat-with-boat-trailer |
| 32040-A | Greenlight Hitch & Tow, 1962 Dodge D-100 and Shasta 15' Airflyte | Dodge | GL-HT04-32040-A | https://modelmatic.uk/products/1962-dodge-d-100-and-shasta-15-airflyte |
| 32050-D | Greenlight Hitch & Tow, 2015 Ford F-150 and Flatbed Trailer | Ford | GL-HT05-32050-D | https://modelmatic.uk/products/2015-ford-f-150-and-flatbed-trailer |
| 32050-C | Greenlight Hitch & Tow, 1967 Ford Custom and Shasta 15' Airflyte | Ford | GL-HT05-32050-C | https://modelmatic.uk/products/1967-ford-custom-and-shasta-15-airflyte |
| 32050-B | Greenlight Hitch & Tow, 2015 Chevrolet Silverado and Unmarked Horse Trailer | Chevrolet | GL-HT05-32050-B | https://modelmatic.uk/products/2015-chevrolet-silverado-and-unmarked-horse-trailer |
| 32050-A | Greenlight Hitch & Tow, 2014 Ram 1500 and Enclosed Car Hauler, Gas Monkey Garage (2012-Current TV Series) | Dodge | GL-HT05-32050-A | https://modelmatic.uk/products/2014-ram-1500-and-enclosed-car-hauler-gas-monkey-garage-2012-current-tv-series |
| 32040-D | Greenlight Hitch & Tow, 2014 Ram 1500 NYPD and NYPD Horse Trailer | Dodge | GL-HT04-32040-D | https://modelmatic.uk/products/2014-ram-1500-nypd-and-nypd-horse-trailer |
| 32040-B | Greenlight Hitch & Tow, 1968 Chevy C-10 and Krispy Kreme Food Truck Trailer | Chevrolet | GL-HT04-32040-B | https://modelmatic.uk/products/1968-chevy-c-10-and-krispy-kreme-food-truck-trailer |
| 44710-D | Blues Brothers (1980), 1975 Dodge Monaco Chicago Police | Dodge | GL-HW11-44710-D | https://modelmatic.uk/products/blues-brothers-1980-1975-dodge-monaco-chicago-police |
| 44710-C | Blues Brothers (1980), 1974 Dodge Monaco "Bluesmobile" | Dodge | GL-HW11-44710-C | https://modelmatic.uk/products/blues-brothers-1980-1974-dodge-monaco-bluesmobile |
| 42730-F | 2014 Ram 1500, Corning, New York | Dodge | GL-HP16-42730-F | https://modelmatic.uk/products/2014-ram-1500-corning-new-york |
| 42730-E | 2012 Dodge Charger, Albuquerque, New Mexico | Dodge | GL-HP16-42730-E | https://modelmatic.uk/products/2012-dodge-charger-albuquerque-new-mexico |
| 42730-D | 2012 Ford Police Interceptor, Philadelphia, Pennsylvania | Ford | GL-HP16-42730-D | https://modelmatic.uk/products/2012-ford-police-interceptor-philadelphia-pennsylvania |
| 42730-C | 1992 Ford Mustang, Michigan State Police | Ford | GL-HP16-42730-C | https://modelmatic.uk/products/1992-ford-mustang-michigan-state-police |
| 42730-B | 1967 Ford Bronco, Glen Alpine, North Carolina Police | Ford | GL-HP16-42730-B | https://modelmatic.uk/products/1967-ford-bronco-glen-alpine-north-carolina-police |
| 42730-A | 1967 Ford Custom, City of Chicago Police Department (CPD) | Ford | GL-HP16-42730-A | https://modelmatic.uk/products/1967-ford-custom-city-of-chicago-police-department-cpd |
| 44700-F | Gas Monkey Garage (2012-Current TV Series), 2013 COPO Camaro | Other | GL-HW10-44700-F | https://modelmatic.uk/products/gas-monkey-garage-2012-current-tv-series-2013-copo-camaro |
| 44700-E | Gas Monkey Garage (2012-Current TV Series), 1964 Dodge D-100 Sweptline | Dodge | GL-HW10-44700-E | https://modelmatic.uk/products/gas-monkey-garage-2012-current-tv-series-1964-dodge-d-100-sweptline |
| 44700-D | Gas Monkey Garage (2012-Current TV Series), 1976 Ford Bronco “Twin Peaks” | Ford | GL-HW10-44700-D | https://modelmatic.uk/products/gas-monkey-garage-2012-current-tv-series-1976-ford-bronco-twin-peaks |
| 44700-C | Kill Bill: Vol. 2 (2004), 1979 Pontiac Firebird Trans Am | Pontiac | GL-HW10-44700-C | https://modelmatic.uk/products/kill-bill-vol-2-2004-1979-pontiac-firebird-trans-am |
| 44700-B | Kill Bill: Vol. 2 (2004), 1971 Dodge Charger | Dodge | GL-HW10-44700-B | https://modelmatic.uk/products/kill-bill-vol-2-2004-1971-dodge-charger |
| 44700-A | Dallas (TV Series, 1978-91), 1978 Chevrolet Corvette C3 | Chevrolet | GL-HW10-44700-A | https://modelmatic.uk/products/dallas-tv-series-1978-91-1978-chevrolet-corvette-c3 |
| 33030-C | 2013 International Durastar Ambulance, Hillsborough County Fire Rescue | International | GL-HD03-33030-C | https://modelmatic.uk/products/2013-international-durastar-ambulance-hillsborough-county-fire-rescue |
| 33030-B | 2013 International Durastar Box Van, U.S. Army | International | GL-HD03-33030-B | https://modelmatic.uk/products/2013-international-durastar-box-van-u-s-army |
| 33030-A | 2013 International Durastar Box Van, New York City Police Dept. (NYPD) | International | GL-HD03-33030-A | https://modelmatic.uk/products/2013-international-durastar-box-van-new-york-city-police-dept-nypd |
| 29810-D | 1976 Dodge B-100 Street Van | Dodge | GL-CR13-29810-D | https://modelmatic.uk/products/1976-dodge-van |
| 29810-C | 1974 Ford Bronco | Ford | GL-CR13-29810-C | https://modelmatic.uk/products/1974-ford-bronco |
| 29810-F | 2010 Ford Crown Victoria Police Interceptor Blount County, Tennessee Sheriff | Ford | GL-CR13-29810-F | https://modelmatic.uk/products/2010-ford-crown-victoria-police-interceptor-blount-county-tennessee-sheriff |
| 29810-A | 1967 Ford Custom | Ford | GL-CR13-29810-A | https://modelmatic.uk/products/1967-ford-custom |
| 29810-E | 1977 Dodge Royal Monaco | Dodge | GL-CR13-29810-E | https://modelmatic.uk/products/1977-dodge-royal-monaco |
| 29810-B | 1972 Chevy C-10 “Eagle” Mod Bod with Small Camper | Chevrolet | GL-CR13-29810-B | https://modelmatic.uk/products/1972-chevy-c-10-eagle-mod-bod-with-small-camper |
| 33020-A | 1986 Fleetwood Bounder RV | Other | GL-HD02-33020-A | https://modelmatic.uk/products/1986-fleetwood-bounder-rv |
| 33020-C | 2013 International Durastar 4400 Flatbed Truck with Tow Truck Driver and Police Officer | International | GL-HD02-33020-C | https://modelmatic.uk/products/2013-international-durastar-4400-flatbed-truck-with-tow-truck-driver-and-police-officer |
| 33020-B | 2013 International Durastar 4400 Pennzoil Delivery Truck | International | GL-HD02-33020-B | https://modelmatic.uk/products/2013-international-durastar-4400-pennzoil-delivery-truck |
| 33010-B | 2013 International Durastar 4400 Flatbed Truck, Chicago Police Department | International | GL-HD01-33010-B | https://modelmatic.uk/products/2013-international-durastar-4400-flatbed-truck-chicago-police-department |
| 33010-A | 2013 International Durastar 4400 Beverage Truck | International | GL-HD01-33010-A | https://modelmatic.uk/products/2013-international-durastar-4400-beverage-truck |
| 42720-D | 2012 Jeep Wrangler - Geneva, Illinois Police | Jeep | GL-HP15-42720-D | https://modelmatic.uk/products/2012-jeep-wrangler-geneva-illinois-police |
| 42720-A | 1967 Ford Bronco, New York City Police Department (NYPD) | Ford | GL-HP15-42720-A | https://modelmatic.uk/products/1967-ford-bronco-new-york-city-police-department-nypd |
| 42720-F | 2014 Ram 1500 - Wilmington, Ohio Police | Dodge | GL-HP15-42720-F | https://modelmatic.uk/products/2014-ram-1500-wilmington-ohio-police |
| 42720-E | 2014 Ford Explorer, Official Fire Department City of New York (FDNY) | Ford | GL-HP15-42720-E | https://modelmatic.uk/products/2014-ford-explorer-official-fire-department-city-of-new-york-fdny |
| 42720-C | 1989 Pontiac Firebird, United States Border Patrol | Pontiac | GL-HP15-42720-C | https://modelmatic.uk/products/1989-pontiac-firebird-united-states-border-patrol |
| 29790-F | 1977 Volkswagen Type 2 Champagne Edition Bus - Agate Brown/Atlas White | Volkswagen | GL-VD01-29790-F | https://modelmatic.uk/products/1977-volkswagen-type-2-champagne-edition-bus-agate-brown-atlas-white |
| 29790-E | 1973 Volkswagen Type 2 Westfalia Campmobile - Bright Orange | Volkswagen | GL-VD01-29790-E | https://modelmatic.uk/products/1973-volkswagen-type-2-westfalia-campmobile-bright-orange |
| 29790-D | 1968 Volkswagen Type 2 Bus - Titan Red/Cloud White | Volkswagen | GL-VD01-29790-D | https://modelmatic.uk/products/1968-volkswagen-type-2-bus-titan-red-cloud-white |
| 29790-C | 1952 Volkswagen Type 1 Split Window Beetle - Reseda Green | Volkswagen | GL-VD01-29790-C | https://modelmatic.uk/products/1952-volkswagen-type-1-split-window-beetle-reseda-green |
| 29790-B | 1949 Volkswagen Type 1 Split Window Beetle - Coral Red | Volkswagen | GL-VD01-29790-B | https://modelmatic.uk/products/1949-volkswagen-type-1-split-window-beetle-coral-red |
| 29790-A | 1938 Volkswagen Type 1 Split Window Beetle - Gloss Black Solid Pack | Volkswagen | GL-VD01-29790-A | https://modelmatic.uk/products/1938-volkswagen-type-1-split-window-beetle-gloss-black-solid-pack |
| 42720-B | 1975 Dodge Monaco, Kansas State Police | Dodge | GL-HP15-42720-B | https://modelmatic.uk/products/1975-dodge-monaco-kansas-state-police |
| 44690-B | Breaking Bad (2008-13 TV Series), 2012 Chrysler 300 SRT-8 | Chrysler | GL-HW09-44690-B | https://modelmatic.uk/products/breaking-bad-2008-13-tv-series-2012-chrysler-300-srt-8 |
| 44690-F | Supernatural (2005-Current TV Series), 1967 Custom Ford Mustang | Ford | GL-HW09-44690-F | https://modelmatic.uk/products/supernatural-2005-current-tv-series-1967-custom-ford-mustang |
| 44690-E | Field of Dreams (1989), 1973 Volkswagen Type 2 (T2B) Bus | Volkswagen | GL-HW09-44690-E | https://modelmatic.uk/products/field-of-dreams-1989-1973-volkswagen-type-2-t2b-bus |
| 44690-D | Friday the 13th Part III (1982), 1963 Volkswagen Beetle | Volkswagen | GL-HW09-44690-D | https://modelmatic.uk/products/friday-the-13th-part-iii-1982-1963-volkswagen-beetle |
| 44690-C | Bullitt (1968), 1967 Ford Custom “Sunshine Cabs” Taxi | Ford | GL-HW09-44690-C | https://modelmatic.uk/products/bullitt-1968-1967-ford-custom-sunshine-cabs-taxi |
| 44690-A | Breaking Bad (2008-13 TV Series), 2012 Dodge Challenger SRT-8 | Dodge | GL-HW09-44690-A | https://modelmatic.uk/products/breaking-bad-2008-13-tv-series-2012-dodge-challenger-srt-8 |
| 32030-C | Greenlight Hitch & Tow, 2012 Ford Police Interceptor Utility Boone County, Missouri and DWI Enforcement Unit Trailer | Ford | GL-HT03-32030-C | https://modelmatic.uk/products/2012-ford-police-interceptor-utility-boone-county-missouri-and-dwi-enforcement-unit-trailer |
| 32030-B | Greenlight Hitch & Tow, 1977 Chevy G-20 Van and Flatbed Trailer | Chevrolet | GL-HT03-32030-B | https://modelmatic.uk/products/1977-chevy-g-20-van-and-flatbed-trailer |
| 32030-A | Greenlight Hitch & Tow, 1966 Dodge D-100 with Gold Anodized Airstream 16’ Bambi Sport | Dodge | GL-HT03-32030-A | https://modelmatic.uk/products/1966-dodge-d-100-with-gold-anodized-airstream-16-bambi-sport |
| 32030-D | Greenlight Hitch & Tow, 2014 Ram 1500 and Enclosed Car Hauler | Dodge | GL-HT03-32030-D | https://modelmatic.uk/products/2014-ram-1500-and-enclosed-car-hauler-1 |
| 42710-F | 1967 Chevy Biscayne Wisconsin State Patrol | Chevrolet | GL-HP14-42710-F | https://modelmatic.uk/products/1967-chevy-biscayne-wisconsin-state-patrol |
| 42710-E | 1980 Pontiac Firebird Florida Highway Patrol | Pontiac | GL-HP14-42710-E | https://modelmatic.uk/products/1980-pontiac-firebird-florida-highway-patrol |
| 42710-D | 1987 Ford Mustang New York City Police Dept. (NYPD) | Ford | GL-HP14-42710-D | https://modelmatic.uk/products/1987-ford-mustang-new-york-city-police-dept-nypd |
| 42710-C | 2014 Ram 1500 "Ram Law" Show Truck | Dodge | GL-HP14-42710-C | https://modelmatic.uk/products/2014-ram-1500-ram-law-show-truck |
| 42710-B | 2014 Ford Police Interceptor Utility Arlington Heights, IL | Ford | GL-HP14-42710-B | https://modelmatic.uk/products/2014-ford-police-interceptor-utility-arlington-heights-il |
| 42710-A | 2014 Ford Police Interceptor Utility Raleigh, NC Police Dept. | Ford | GL-HP14-42710-A | https://modelmatic.uk/products/2014-ford-police-interceptor-utility-raleigh-nc-police-dept |
| 32020-D | Greenlight Hitch & Tow, 2014 Ram 1500 and Enclosed Car Hauler | Dodge | GL-HT02-32020-D | https://modelmatic.uk/products/2014-ram-1500-and-enclosed-car-hauler |
| 32020-C | Greenlight Hitch & Tow, 1969 Chevrolet C-10 and Flatbed Trailer | Chevrolet | GL-HT02-32020-C | https://modelmatic.uk/products/1969-chevrolet-c-10-and-flatbed-trailer |
| 32020-B | Greenlight Hitch & Tow, 1967 Ford Bronco and Small Cargo Trailer | Ford | GL-HT02-32020-B | https://modelmatic.uk/products/1967-ford-bronco-and-small-cargo-trailer |
| 32020-A | Greenlight Hitch & Tow, 1974 Dodge Monaco and Airstream 16’ Bambi | Dodge | GL-HT02-32020-A | https://modelmatic.uk/products/1974-dodge-monaco-and-airstream-16-bambi |
| 44680-F | Talladega Nights: The Ballad of Ricky Bobby (2006), 1969 Chevrolet Chevelle Malibu | Chevrolet | GL-HW08-44680-F | https://modelmatic.uk/products/talladega-nights-the-ballad-of-ricky-bobby-2006-1969-chevrolet-chevelle-malibu |
| 44680-E | Supernatural (2005-14 TV Series), Ford Crown Victoria Police Interceptor Sioux Falls Sheriff | Ford | GL-HW08-44680-E | https://modelmatic.uk/products/supernatural-2005-14-tv-series-ford-crown-victoria-police-interceptor-sioux-falls-sheriff |
| 44680-D | Supernatural (2005-14 TV Series), 1970 Dodge Challenger (Ep. 7.07) | Dodge | GL-HW08-44680-D | https://modelmatic.uk/products/supernatural-2005-14-tv-series-1970-dodge-challenger-ep-7-07 |
| 44680-C | Anchorman: The Legend of Ron Burgundy (2004), 1979 Dodge Van “Channel 9 News” | Dodge | GL-HW08-44680-C | https://modelmatic.uk/products/anchorman-the-legend-of-ron-burgundy-2004-1979-dodge-van-channel-9-news |
| 44680-B | Catch Me If You Can (2002), 1964 Chevrolet Chevelle Malibu | Chevrolet | GL-HW08-44680-B | https://modelmatic.uk/products/catch-me-if-you-can-2002-1964-chevrolet-chevelle-malibu |
| 44680-A | The Hunter (1980), 1979 Pontiac Firebird T/A | Pontiac | GL-HW08-44680-A | https://modelmatic.uk/products/the-hunter-1980-1979-pontiac-firebird-t-a |
| 32010-D | Greenlight Hitch & Tow, 1971 Chevrolet Cheyenne Truck and Flatbed Trailer | Chevrolet | GL-HT01-32010-D | https://modelmatic.uk/products/1971-chevrolet-cheyenne-truck-and-flatbed-trailer |
| 32010-C | Greenlight Hitch & Tow, 2014 Jeep Wrangler Rubicon X and Small Cargo Trailer | Jeep | GL-HT01-32010-C | https://modelmatic.uk/products/2014-jeep-wrangler-rubicon-x-and-small-cargo-trailer |
| 32010-B | Greenlight Hitch & Tow, 2014 Ram 1500 Sport and Enclosed Car Hauler | Dodge | GL-HT01-32010-B | https://modelmatic.uk/products/2014-ram-1500-sport-and-enclosed-car-hauler |
| 32010-A | Greenlight Hitch & Tow, 1967 Chevy Impala Sport Sedan, Airstream 16’ Bambi | Chevrolet | GL-HT01-32010-A | https://modelmatic.uk/products/1967-chevrolet-impala-sport-sedan-and-airstream-16-bambi |
| 44670-F | Gone in Sixty Seconds (2000) - “Shannon” 1971 Plymouth HEMI ‘Cuda | Plymouth | GL-HW07-44670-F | https://modelmatic.uk/products/gone-in-sixty-seconds-2000-shannon-1971-plymouth-hemi-cuda |
| 44670-D | The Hangover (2009), Ford Crown Victoria Police | Ford | GL-HW07-44670-D | https://modelmatic.uk/products/the-hangover-2009-ford-crown-victoria-police |
| 44670-C | Supernatural (TV Series 2005-Current) - 1970 Dodge Charger (Episode 7.17) | Dodge | GL-HW07-44670-C | https://modelmatic.uk/products/supernatural-tv-series-2005-current-1970-dodge-charger-episode-7-17 |
| 44670-B | Gremlins (1984), 1967 Volkswagen Beetle | Volkswagen | GL-HW07-44670-B | https://modelmatic.uk/products/gremlins-1984-1967-volkswagen-beetle |
| 44670-A | Friday the 13th (1980), 1977 Dodge Royal Monaco w/Mrs.Voorhees figure | Dodge | GL-HW07-44670-A | https://modelmatic.uk/products/friday-the-13th-1980-1977-dodge-royal-monaco-w-mrs-voorhees-figure |
| 42700-F | 2013 Ford Explorer, Ford Fire Department | Ford | GL-HP13-42700-F | https://modelmatic.uk/products/2013-ford-explorer-ford-fire-department |
| 42700-E | 2012 Dodge Charger Pursuit, Speedway, Indiana Police | Dodge | GL-HP13-42700-E | https://modelmatic.uk/products/2012-dodge-charger-pursuit-speedway-indiana-police |
| 42700-D | 2010 Ford Crown Victoria, NYPD Auxiliary | Ford | GL-HP13-42700-D | https://modelmatic.uk/products/2010-ford-crown-victoria-nypd-auxiliary |
| 42700-C | 2010 Ford Crown Victoria, Chicago Fire Department | Ford | GL-HP13-42700-C | https://modelmatic.uk/products/2010-ford-crown-victoria-chicago-fire-department |
| 42700-B | 2009 Dodge Charger Pursuit, NYPD | Dodge | GL-HP13-42700-B | https://modelmatic.uk/products/2009-dodge-charger-pursuit-nypd |
| 42700-A | 1974 Dodge Monaco, Chicago Fire Department | Dodge | GL-HP13-42700-A | https://modelmatic.uk/products/1974-dodge-monaco-chicago-fire-department |
| 13080-F | 1967 Shelby GT500 | Shelby | GL-MU08-13080-F | https://modelmatic.uk/products/1967-shelby-gt500-greenlight-10th-anniversary-car |
| 13080-E | 2011 Chevrolet Camaro SS | Chevrolet | GL-MU08-13080-E | https://modelmatic.uk/products/2011-chevrolet-camaro-ss1 |
| 13080-D | 2008 Ford Mustang GT | Ford | GL-MU08-13080-D | https://modelmatic.uk/products/2008-ford-mustang-gt |
| 13080-A | 1968 Chevrolet Chevelle SS 396 | Chevrolet | GL-MU08-13080-A | https://modelmatic.uk/products/1968-chevrolet-chevelle-ss-396 |
| 42690-F | 2008 Ford Crown Victoria Police Interceptor, Policia de Puerto Rico | Ford | GL-HP12-42690-F | https://modelmatic.uk/products/2008-ford-crown-victoria-police-interceptor-policia-de-puerto-rico |
| 42690-E | 2008 Ford Crown Victoria Police Interceptor, U.S. Coast Guard | Ford | GL-HP12-42690-E | https://modelmatic.uk/products/2008-ford-crown-victoria-police-interceptor-u-s-coast-guard |
| 42690-D | 2010 Dodge Charger, New York City Police Dept (NYPD) | Dodge | GL-HP12-42690-D | https://modelmatic.uk/products/2010-dodge-charger-new-york-city-police-dept-nypd |
| 42690-C | 2008 Ford Crown Victoria Police, New York City Police Dept (NYPD) | Ford | GL-HP12-42690-C | https://modelmatic.uk/products/2008-ford-crown-victoria-police-new-york-city-police-dept-nypd |
| 42690-B | 1993 Ford Mustang, San Francisco Police Dept | Ford | GL-HP12-42690-B | https://modelmatic.uk/products/1993-ford-mustang-san-francisco-police-dept |
| 42690-A | 1967 Chevrolet Biscayne, Louisiana State Police | Chevrolet | GL-HP12-42690-A | https://modelmatic.uk/products/1967-chevrolet-biscayne-louisiana-state-police |
| 42660-F | 2011 Ford Explorer, Westfield Indiana Police | Ford | GL-HP09-42660-F | https://modelmatic.uk/products/2011-ford-explorer-westfield-indiana-police |
| 42660-E | 2009 Dodge Charger, Wilmington, Ohio Police | Dodge | GL-HP09-42660-E | https://modelmatic.uk/products/2009-dodge-charger-wilmington-ohio-police |
| 42660-D | 2008 Ford Crown Victoria, Cincinnati Ohio Police | Ford | GL-HP09-42660-D | https://modelmatic.uk/products/2008-ford-crown-victoria-cincinnati-ohio-police |
| 42660-C | 2008 Ford Crown Victoria, Raleigh North Carolina Police | Ford | GL-HP09-42660-C | https://modelmatic.uk/products/2008-ford-crown-victoria-raleigh-north-carolina-police |
| 42660-B | 2008 Ford Crown Victoria, Oregon Highway Patrol | Ford | GL-HP09-42660-B | https://modelmatic.uk/products/2008-ford-crown-victoria-oregon-highway-patrol |
| 42660-A | 1993 Ford Mustang, Nebraska Highway Partol | Ford | GL-HP09-42660-A | https://modelmatic.uk/products/1993-ford-mustang-nebraska-highway-partol |
| 44630-F | Animal House (1978), 1959 Chevrolet Corvette Convertible | Chevrolet | GL-HW03-44630-F | https://modelmatic.uk/products/animal-house-1978-1959-chevrolet-corvette-convertible |
| 44630-E | Apollo 13 (1995), 1970 Chevrolet Corvette Stingray | Chevrolet | GL-HW03-44630-E | https://modelmatic.uk/products/apollo-13-1995-1970-chevrolet-corvette-stingray |
| 44620-E | Slap Shot (1977), 1970 Pontiac GTO | Pontiac | GL-HW02-44620-E | https://modelmatic.uk/products/slap-shot-1977-1970-pontiac-gto |
| 44620-C | Dazed and Confused (1993), 1972 Chevrolet Cheyenne | Chevrolet | GL-HW02-44620-C | https://modelmatic.uk/products/dazed-and-confused-1993-1972-chevrolet-cheyenne |
| 44620-A | Fast Five (2011), 2010 Dodge Charger | Dodge | GL-HW02-44620-A | https://modelmatic.uk/products/fast-five-2011-2010-dodge-charger |
| 42680-F | 2012 Ford Police Interceptor Utility, Fort Meade Military Police (U.S. Army) | Ford | GL-HP11-42680-F | https://modelmatic.uk/products/2012-ford-explorer-u-s-army-fort-meade-maryland-military-police |
| 42680-E | 2010 Dodge Charger Pursuit, Scottsdale Arizona Police | Dodge | GL-HP11-42680-E | https://modelmatic.uk/products/2010-dodge-charger-scottsdale-arizona-police |
| 42680-D | 2008 Ford Crown Victoria Police Interceptor, Westwood, Massachusetts Police | Ford | GL-HP11-42680-D | https://modelmatic.uk/products/2008-ford-crown-victoria-ndash-westwood-massachusetts-police |
| 42680-C | 2008 Ford Crown Victoria, Indiana State Police | Ford | GL-HP11-42680-C | https://modelmatic.uk/products/2008-ford-crown-victoria-ndash-indiana-state-police-special-gl-10th-anniversary-release |
| 42680-B | 1977 Dodge Royal Monaco Indiana State Police | Dodge | GL-HP11-42680-B | https://modelmatic.uk/products/1977-dodge-monaco-indiana-state-police |
| 42680-A | 1977 Chevy G20 Van, San Francisco Police Department | Chevrolet | GL-HP11-42680-A | https://modelmatic.uk/products/1977-chevy-g20-van-san-francisco-police-department |
| 44650-F | Old School (2003), 1977 Pontiac Firebird Trans AM | Pontiac | GL-HW05-44650-F | https://modelmatic.uk/products/old-school-2003-1977-pontiac-firebird-trans-am |
| 44650-D | Ghost (1990), 1987 Ford Mustang | Ford | GL-HW05-44650-D | https://modelmatic.uk/products/ghost-1990-1987-ford-mustang |
| 44650-E | CSI, 2008 Ford Crown Victoria Police New York | Ford | GL-HW05-44650-E | https://modelmatic.uk/products/2008-ford-crown-victoria-police-new-york |
| 44650-A | Anchorman: Legend of Ron Burgundy (2004), Ch. 4 San Diego Dodge Van | Dodge | GL-HW05-44650-A | https://modelmatic.uk/products/anchorman-legend-of-ron-burgundy-2004-ch-4-san-diego-dodge-van |
| 44660-F | Turbo (2013), 2013 'Adrenalode' Dallara IndyCar | Dallara | GL-HW06-44660-F | https://modelmatic.uk/products/turbo-2013-2013-adrenalode-dallara-indycar |
| 44660-E | Supernatural (2005-Current TV Series), 1967 Chevrolet Impala Sedan | Chevrolet | GL-HW06-44660-E | https://modelmatic.uk/products/supernatural-2005current-tv-series-1967-chevrolet-impala-sedan |
| 44660-D | CSI, 2011 Dodge Charger | Dodge | GL-HW06-44660-D | https://modelmatic.uk/products/2011-dodge-charger-in-silver |
| 44660-C | Zoolander (2001), 1967 Ford Bronco | Ford | GL-HW06-44660-C | https://modelmatic.uk/products/zoolander-2001-1967-ford-bronco |
| 44660-B | Dallas (TV Series, 1978-91), 1970 Chevrolet C-10 Truck | Chevrolet | GL-HW06-44660-B | https://modelmatic.uk/products/dallas-tv-series-197891-1970-chevrolet-c10-truck |
| 44660-A | Bewitched (TV Series, 1964-72), 1964 Chevrolet Chevelle Malibu | Chevrolet | GL-HW06-44660-A | https://modelmatic.uk/products/bewitched-tv-series-196472-1964-chevrolet-chevelle-malibu |

J Collection: tarmacworks.com was searched on 12 Dec 2026 for JC64-008-RD, JC64-005-RD and JC64-004-RD and shows none of them (it does show JC64-003-BL), so they stay in corrections.csv.
Inroad Toys and MiJo at Modelmatic: PlayTape road tape (2 products) and a 12-car display case. Not models, not added.

## 2026-12-12 21:55 (UK)

### Mini GT completeness against Modelmatic

- Modelmatic lists 941 Mini GT products. Every numbered one (877 listings, read by number so that stock codes with an extra zero such as MGT000356-R-UK count as 356) is already on the site, and the 40 other codes (sets, accessories) are on the site too. Nothing to add.
- 64 Modelmatic listings are a hand (LHD or RHD) or blister version that the matching site entry does not record. They are in corrections.csv, not added as cards.
- The site has no row for 89 Mini GT numbers between 1 and 1458. Modelmatic does not list them either, so they need checking against Mini GT's own site: 731, 1183, 1184, 1189, 1253, 1254, 1255, 1257, 1258, 1259, 1260, 1261, 1262, 1263, 1264, 1265, 1266, 1267, 1268, 1269, 1270, 1271, 1272, 1273, 1274, 1275, 1276, 1277, 1278, 1279, 1280, 1281, 1282, 1283, 1284, 1285, 1286, 1287, 1288, 1289, 1290, 1291, 1292, 1293, 1294, 1295, 1296, 1297, 1298, 1299, 1300, 1323, 1332, 1347, 1351, 1357, 1358, 1378, 1389, 1397, 1398, 1399, 1400, 1401, 1402, 1403, 1404, 1405, 1406, 1407, 1408, 1409, 1410, 1411, 1425, 1426, 1427, 1428, 1431, 1432, 1433, 1434, 1437, 1438, 1448, 1449, 1450, 1451, 1452.

### Matchbox

- Held in full. All Modelmatic Matchbox listings are in needs_code.csv; a row is added only when the Mattel code is confirmed on mattel.com or creations.mattel.com.

### M2 Machines push

- Commit: 394db39c0af20763678e99bad9db9c93fc988d32
- Patched on top of: p/app-337cc6f2a74c.js
- New bundle: p/app-0b3d5910cb73.js
- Catalogue rows: 83,167 to 85,282 (2,115 M2 Machines rows added: 2,066 at 1:64, 49 at 1:24)
- Detail slots: p/d/332.json filled to 250; new blocks p/d/333.json to p/d/341.json. DETAIL_BLOCKS 333 to 342. DETAIL_VER 88477190efd9 to d54c859da98d.
- Photos added: none
- catalogue_publish.txt: 2,115 lines appended
- Supabase backup note: handover/backups/catalogue_releases_2026-12-12_2148_before_m2_batch.json
- Supabase: 2,115 rows inserted into public.catalogue_releases, none skipped; table 83,347 to 85,462. Fingerprint of code and marque for the new rows matches the bundle (98532f3b56d917b7cc5489f8cad2a79d). No existing row updated or deleted by this job.
- Observation: at 21:39 (UK) something other than this job set updated_at on 83,169 rows of public.catalogue_releases in one go, a few minutes after the Greenlight push. It looks like an automatic sync from the repo. Row counts were unchanged by it.
- Record source: modelmatic-sku. Brand shown and maker: M2 Machines.
- Code form: Modelmatic's stock code without its M2- prefix (and without the 124- tag on 1:24 items), for example M2-32600-93-D gives 32600-93-D and M2-124-40300-140B gives 40300-140B. Check: the forms match the M2 codes already on the site, and the 16 Modelmatic codes that were already there carry matching names.
- Duplicate check, row by row: code against all 83,167 rows, then name against every existing M2 Machines row. No name matched.
- Not added: 269 listings with other stock code forms (chase pieces, damaged items, release-position codes such as 32500-86-01, multi-option listings); they are in needs_code.csv. 16 codes already on the site.
- Marque: the first make named in the title; 75 rows with none carry Other. Released: all marked released.
- Local check (1280 px and 390 px): completion flag set, no page errors, same five signed-out console lines as before, overall count 82,215 to 84,330 (+2,115), new codes found by search.

| Code | Name | Marque | Scale | Modelmatic stock code | Source URL |
|---|---|---|---|---|---|
| 32600-93-D | 1969 Datsun Bluebird 1600SSS | Datsun | 1:64 | M2-32600-93-D | https://modelmatic.uk/products/m2-detroit-muscle-93-1969-datsun-bluebird-1600sss |
| 32600-93-C | 1968 Chevrolet Camaro Z28 RS | Chevrolet | 1:64 | M2-32600-93-C | https://modelmatic.uk/products/m2-detroit-muscle-93-1968-chevrolet-camaro-z28-rs |
| 32600-93-B | 1967 Dodge A100 Panel Van | Dodge | 1:64 | M2-32600-93-B | https://modelmatic.uk/products/m2-detroit-muscle-93-1967-dodge-a100-panel-van |
| 32600-93-A | 1958 Chevrolet LCF Spartan 60 | Chevrolet | 1:64 | M2-32600-93-A | https://modelmatic.uk/products/m2-detroit-muscle-93-1958-chevrolet-lcf-spartan-60 |
| 32600-92-F | 1970 Nissan Fairlady Z432 | Nissan | 1:64 | M2-32600-92-F | https://modelmatic.uk/products/m2-detroit-muscle-92-1970-nissan-fairlady-z432 |
| 32600-92-E | 1969 Plymouth Road Runner HEMI | Plymouth | 1:64 | M2-32600-92-E | https://modelmatic.uk/products/m2-detroit-muscle-92-1969-plymouth-road-runner-hemi |
| 32600-92-D | 1967 VW Beetle Deluxe USA Model | Volkswagen | 1:64 | M2-32600-92-D | https://modelmatic.uk/products/m2-detroit-muscle-92-1967-vw-beetle-deluxe-usa-model |
| 32600-92-C | 1964 Ford Econoline Truck | Ford | 1:64 | M2-32600-92-C | https://modelmatic.uk/products/m2-detroit-muscle-92-1964-ford-econoline-truck |
| 32600-92-B | 1964 Dodge A100 Panel Van | Dodge | 1:64 | M2-32600-92-B | https://modelmatic.uk/products/m2-detroit-muscle-92-1964-dodge-a100-panel-van |
| 32600-92-A | 1950 Oldsmobile 88 | Oldsmobile | 1:64 | M2-32600-92-A | https://modelmatic.uk/products/m2-detroit-muscle-92-1950-oldsmobile-88 |
| 67500-19-D | 1966 Ford Mustang Gasser | Ford | 1:64 | M2-67500-19-D | https://modelmatic.uk/products/m2-dioramas-19-1966-ford-mustang-gasser |
| 67500-19-C | 1976 GMC Sierra Grande, "SS02" | GMC | 1:64 | M2-67500-19-C | https://modelmatic.uk/products/m2-dioramas-19-1976-gmc-sierra-grande-ss02 |
| 67500-19-B | 1967 Ford F-100 Tow Truck | Ford | 1:64 | M2-67500-19-B | https://modelmatic.uk/products/m2-dioramas-19-1967-ford-f-100-tow-truck |
| 67500-19-A | 1978 Dodge Warlock | Dodge | 1:64 | M2-67500-19-A | https://modelmatic.uk/products/m2-dioramas-19-1978-dodge-warlock |
| 67500-17-D | 1964 Dodge A100 Panel Van, Area 51 Theme | Dodge | 1:64 | M2-67500-17-D | https://modelmatic.uk/products/m2-dioramas-17-1964-dodge-a100-panel-van-area-51-theme |
| 67500-17-C | 1965 Shelby Cobra 427 | Shelby | 1:64 | M2-67500-17-C | https://modelmatic.uk/products/m2-dioramas-17-1965-shelby-cobra-427 |
| 67500-17-B | 1964 Ford Econoline Truck, Sunny Sea Beach Club | Ford | 1:64 | M2-67500-17-B | https://modelmatic.uk/products/m2-dioramas-17-1964-ford-econoline-truck-sunny-sea-beach-club |
| 67500-17-A | 1966 Ford GT40 MK II, Victory Speed Garage | Ford | 1:64 | M2-67500-17-A | https://modelmatic.uk/products/m2-dioramas-17-1966-ford-gt40-mk-ii-victory-speed-garage |
| 82161-32-F | 1970 Dodge Challenger RT 400 | Dodge | 1:64 | 82161-32-F | https://modelmatic.uk/products/m2-ground-pounders-32-1970-dodge-challenger-rt-400 |
| 82161-32-E | 1970 Chevrolet El Camino SS 454 | Chevrolet | 1:64 | 82161-32-E | https://modelmatic.uk/products/m2-ground-pounders-32-1970-chevrolet-el-camino-ss-454 |
| 82161-32-D | 1970 Buick GS stage 2 | Buick | 1:64 | 82161-32-D | https://modelmatic.uk/products/m2-ground-pounders-32-1970-buick-gs-stage-2 |
| 82161-32-C | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | 82161-32-C | https://modelmatic.uk/products/m2-ground-pounders-32-1969-dodge-charger-daytona-hemi |
| 82161-32-B | 1967 Shelby GT 500 | Shelby | 1:64 | 82161-32-B | https://modelmatic.uk/products/m2-ground-pounders-32-1967-shelby-gt-500 |
| 82161-32-A | 1956 Ford F-100 Truck | Ford | 1:64 | 82161-32-A | https://modelmatic.uk/products/m2-ground-pounders-32-1956-ford-f-100-truck |
| 37000-83-C | 1976 Datsun Truck | Datsun | 1:64 | 37000-83-C | https://modelmatic.uk/products/m2-model-kit-83-1976-datsun-truck |
| 37000-83-B | 1972 Dodge Adventurer 100 - Custom | Dodge | 1:64 | 37000-83-B | https://modelmatic.uk/products/m2-model-kit-83-1972-dodge-adventurer-100-custom |
| 37000-83-A | 1969 Chevrolet Camaro RS/SS 396 | Chevrolet | 1:64 | 37000-83-A | https://modelmatic.uk/products/m2-model-kit-83-1969-chevrolet-camaro-rs-ss-396 |
| 36000-96-C | M2 Auto-Haulers 96, 1970 Chevrolet C60 Truck & 1974 Chevrolet Cheyenne Super 30 | Chevrolet | 1:64 | M2-36000-96-C | https://modelmatic.uk/products/m2-auto-haulers-96-1970-chevrolet-c60-truck-1974-chevrolet-cheyenne-super-30 |
| 36000-96-B | M2 Auto-Haulers 96, 1969 Ford F-350 & 1995 Ford Ranger XLT | Ford | 1:64 | M2-36000-96-B | https://modelmatic.uk/products/m2-auto-haulers-96-1969-ford-f-350-1995-ford-ranger-xlt |
| 36000-96-A | M2 Auto-Haulers 96, 1977 GMC Sierra 3500, Custom & 1977 Pontiac Firebird Trans Am | GMC | 1:64 | M2-36000-96-A | https://modelmatic.uk/products/m2-auto-haulers-96-1977-gmc-sierra-3500-custom-1977-pontiac-firebird-trans-am |
| 36000-95-C | M2 Auto-Haulers 95, 1995 Chevrolet S10 Custom & 1993 Chevrolet C1500 SS454 | Chevrolet | 1:64 | M2-36000-95-C | https://modelmatic.uk/products/m2-auto-haulers-95-1995-chevrolet-s10-custom-1993-chevrolet-c1500-ss454 |
| 36000-95-B | M2 Auto-Haulers 95, 1977 GMC Sierra Classic 3500 4X4 & 1977 GMC Sierra Grande 15 "Desert Fox" | GMC | 1:64 | M2-36000-95-B | https://modelmatic.uk/products/m2-auto-haulers-95-1977-gmc-sierra-classic-3500-4x4-1977-gmc-sierra-grande-15-desert-fox |
| 36000-95-A | M2 Auto-Haulers 95, 1974 Dodge Truck & 1969 Dodge Dart Swinger 340 | Dodge | 1:64 | M2-36000-95-A | https://modelmatic.uk/products/m2-auto-haulers-95-1974-dodge-truck-1969-dodge-dart-swinger-340 |
| 36000-93-C | M2 Auto-Haulers 93, 1992 Chevrolet C1500 SS454 & 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-36000-93-C | https://modelmatic.uk/products/m2-auto-haulers-93-1992-chevrolet-c1500-ss454-1985-chevrolet-camaro-iroc-z |
| 36000-93-B | M2 Auto-Haulers 93, 1974 Dodge Truck & 1968 Dodge Dart GTS | Dodge | 1:64 | M2-36000-93-B | https://modelmatic.uk/products/m2-auto-haulers-93-1974-dodge-truck-1968-dodge-dart-gts |
| 36000-93-A | M2 Auto-Haulers 93, 1948 Ford Parcel Truck & 1932 Ford Roadster | Ford | 1:64 | M2-36000-93-A | https://modelmatic.uk/products/m2-auto-haulers-93-1948-ford-parcel-truck-1932-ford-roadster |
| 36000-92-C | M2 Auto-Haulers 92, 1973 GMC Sierra 3500 & 1973 Chevrolet Cheyenne Super 10 | GMC | 1:64 | M2-36000-92-C | https://modelmatic.uk/products/m2-auto-haulers-92-1973-gmc-sierra-3500-1973-chevrolet-cheyenne-super-10 |
| 36000-92-B | M2 Auto-Haulers 92, 1975 Chevrolet Silverado 30 4X4 & 1976 GMC Sierra 3500 | Chevrolet | 1:64 | M2-36000-92-B | https://modelmatic.uk/products/m2-auto-haulers-92-1975-chevrolet-silverado-30-4x4-1976-gmc-sierra-3500 |
| 36000-92-A | M2 Auto-Haulers 92, 1972 Ford F-250 Ranger 4X4 & 1969 Ford Mustang GT 390 | Ford | 1:64 | M2-36000-92-A | https://modelmatic.uk/products/m2-auto-haulers-92-1972-ford-f-250-ranger-4x4-1969-ford-mustang-gt-390 |
| 36000-91-C | M2 Auto-Haulers 91, 1968 Chevrolet C60 Truck & 1958 Chevrolet Apache Stepside | Chevrolet | 1:64 | M2-36000-91-C | https://modelmatic.uk/products/m2-auto-haulers-91-1968-chevrolet-c60-truck-1958-chevrolet-apache-stepside |
| 36000-91-B | M2 Auto-Haulers 91, 1969 Ford F-100 Ranger Truck & 1971 Ford Bronco | Ford | 1:64 | M2-36000-91-B | https://modelmatic.uk/products/m2-auto-haulers-91-1969-ford-f-100-ranger-truck-1971-ford-bronco |
| 36000-91-A | M2 Auto-Haulers 91, 1970 Dodge L600 COE & 1966 Dodge Charger Gasser | Dodge | 1:64 | M2-36000-91-A | https://modelmatic.uk/products/m2-auto-haulers-91-1970-dodge-l600-coe-1966-dodge-charger-gasser |
| 40300-138B | 1976 GMC Sierra Grande 15 | GMC | 1:24 | M2-124-40300-138B | https://modelmatic.uk/products/1-24-1976-gmc-sierra-grande-15 |
| 11228-132-D | 1949 Mercury Custom, Shell Oil | Mercury | 1:64 | M2-11228-132-D | https://modelmatic.uk/products/m2-drivers-132-1949-mercury-custom-shell-oil |
| 11228-132-C | 1966 Shelby GT 350, Michellin | Shelby | 1:64 | M2-11228-132-C | https://modelmatic.uk/products/m2-drivers-132-1966-shelby-gt-350-michellin |
| 11228-132-B | 1966 Dodge Charger HEMI, Speed Dawg | Dodge | 1:64 | M2-11228-132-B | https://modelmatic.uk/products/m2-drivers-132-1966-dodge-charger-hemi-speed-dawg |
| 11228-132-A | 1959 GMC Fleetside Truck, Turtle Wax | GMC | 1:64 | M2-11228-132-A | https://modelmatic.uk/products/m2-drivers-132-1959-gmc-fleetside-truck-turtle-wax |
| 11228-130-D | 1968 Pontiac Firebird 400 H.O. | Pontiac | 1:64 | M2-11228-130-D | https://modelmatic.uk/products/m2-drivers-130-1968-pontiac-firebird-400-h-o |
| 11228-130-C | 1958 Chevrolet Apache Stepside (Orange) | Chevrolet | 1:64 | M2-11228-130-C | https://modelmatic.uk/products/m2-drivers-130-1958-chevrolet-apache-stepside-orange |
| 11228-130-B | 1957 Ford Fairlane 500 | Ford | 1:64 | M2-11228-130-B | https://modelmatic.uk/products/m2-drivers-130-1957-ford-fairlane-500 |
| 11228-130-A | 1957 Chrysler 300C (Grey) | Chrysler | 1:64 | M2-11228-130-A | https://modelmatic.uk/products/m2-drivers-130-1957-chrysler-300c-grey |
| 11228-129-D | 1971 Dodge Charger R/T HEMI, Direct Connection | Dodge | 1:64 | M2-11228-129-D | https://modelmatic.uk/products/m2-drivers-129-1971-dodge-charger-r-t-hemi-direct-connection |
| 11228-129-C | 1969 Dodge Charger Dayton HEMI | Dodge | 1:64 | M2-11228-129-C | https://modelmatic.uk/products/m2-drivers-129-1969-dodge-charger-dayton-hemi |
| 11228-129-B | 1958 Chevrolet Impala (Pink) | Chevrolet | 1:64 | M2-11228-129-B | https://modelmatic.uk/products/m2-drivers-129-1958-chevrolet-impala-pink |
| 11228-129-A | 1956 Ford F-100 Truck, Holman Moody | Ford | 1:64 | M2-11228-129-A | https://modelmatic.uk/products/m2-drivers-129-1956-ford-f-100-truck-holman-moody |
| 32500-S142-F | M2 Auto-Thentics S142, 1989 GMC Sierra 1500, Custom | GMC | 1:64 | M2-32500-S142-F | https://modelmatic.uk/products/m2-auto-thentics-s142-1989-gmc-sierra-1500-custom |
| 32500-S142-E | M2 Auto-Thentics S142, 1978 Dodge Adventurer 150 - Diesel | Dodge | 1:64 | M2-32500-S142-E | https://modelmatic.uk/products/m2-auto-thentics-s142-1978-dodge-adventurer-150-diesel |
| 32500-S142-D | M2 Auto-Thentics S142, 1973 Chevrolet K5 Blazer | Chevrolet | 1:64 | M2-32500-S142-D | https://modelmatic.uk/products/m2-auto-thentics-s142-1973-chevrolet-k5-blazer |
| 32500-S142-C | M2 Auto-Thentics S142, 1971 Plymouth Cuda 440 | Plymouth | 1:64 | M2-32500-S142-C | https://modelmatic.uk/products/m2-auto-thentics-s142-1971-plymouth-cuda-440 |
| 32500-S142-B | M2 Auto-Thentics S142, 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-32500-S142-B | https://modelmatic.uk/products/m2-auto-thentics-s142-1971-nissan-skyline-gt-r |
| 32500-S142-A | M2 Auto-Thentics S142, 1969 Chevrolet Camaro SS/RS 396 | Chevrolet | 1:64 | M2-32500-S142-A | https://modelmatic.uk/products/m2-auto-thentics-s142-1969-chevrolet-camaro-ss-rs-396 |
| 32500-108-F | M2 Auto-Thentics 108, 1959 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-108-F | https://modelmatic.uk/products/m2-auto-thentics-108-1959-vw-double-cab-truck-usa-model |
| 32500-108-E | M2 Auto-Thentics 108, 1995 Chevrolet S10 | Chevrolet | 1:64 | M2-32500-108-E | https://modelmatic.uk/products/m2-auto-thentics-108-1995-chevrolet-s10 |
| 32500-108-D | M2 Auto-Thentics 108, 1979 Chevrolet Silverado Stepside | Chevrolet | 1:64 | M2-32500-108-D | https://modelmatic.uk/products/m2-auto-thentics-108-1979-chevrolet-silverado-stepside |
| 32500-108-C | M2 Auto-Thentics 108, 1978 Dodge Adventurer 150 | Dodge | 1:64 | M2-32500-108-C | https://modelmatic.uk/products/m2-auto-thentics-108-1978-dodge-adventurer-150 |
| 32500-108-B | M2 Auto-Thentics 108, 1977 Datsun Pickup | Datsun | 1:64 | M2-32500-108-B | https://modelmatic.uk/products/m2-auto-thentics-108-1977-datsun-pickup |
| 32500-108-A | M2 Auto-Thentics 108, 1973 Chevrolet Cheyenne Super 10 | Chevrolet | 1:64 | M2-32500-108-A | https://modelmatic.uk/products/m2-auto-thentics-108-1973-chevrolet-cheyenne-super-10 |
| 32500-107-F | M2 Auto-Thentics 107, 1973 Chevrolet Cheyenne Super 10 | Chevrolet | 1:64 | M2-32500-107-F | https://modelmatic.uk/products/m2-auto-thentics-107-1973-chevrolet-cheyenne-super-10 |
| 32500-107-E | M2 Auto-Thentics 107, 1970 Dodge Challenger TA | Dodge | 1:64 | M2-32500-107-E | https://modelmatic.uk/products/m2-auto-thentics-107-1970-dodge-challenger-ta |
| 32500-107-D | M2 Auto-Thentics 107, 1968 Plymouth Barracuda HEMI "Mooneyes" | Plymouth | 1:64 | M2-32500-107-D | https://modelmatic.uk/products/m2-auto-thentics-107-1968-plymouth-barracuda-hemi |
| 32500-107-C | M2 Auto-Thentics 107, 1964 Chevrolet Impala | Chevrolet | 1:64 | M2-32500-107-C | https://modelmatic.uk/products/m2-auto-thentics-107-1964-chevrolet-impala |
| 32500-107-B | M2 Auto-Thentics 107, 1990 GMC Sierra ST | GMC | 1:64 | M2-32500-107-B | https://modelmatic.uk/products/m2-auto-thentics-107-1990-gmc-sierra-st |
| 32500-107-A | M2 Auto-Thentics 107, 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32500-107-A | https://modelmatic.uk/products/m2-auto-thentics-107-1959-cadillac-series-62 |
| 32500-106-F | M2 Auto-Thentics 106, 1978 Dodge 150 Power Wagon | Dodge | 1:64 | M2-32500-106-F | https://modelmatic.uk/products/m2-auto-thentics-106-1978-dodge-150-power-wagon |
| 32500-106-E | M2 Auto-Thentics 106, 1976 Ford Bronco | Ford | 1:64 | M2-32500-106-E | https://modelmatic.uk/products/m2-auto-thentics-106-1976-ford-bronco |
| 32500-106-D | M2 Auto-Thentics 106, 1970 Datsun 510 | Datsun | 1:64 | M2-32500-106-D | https://modelmatic.uk/products/m2-auto-thentics-106-1970-datsun-510 |
| 32500-106-C | M2 Auto-Thentics 106, 1958 Plymouth Belvedere | Plymouth | 1:64 | M2-32500-106-C | https://modelmatic.uk/products/m2-auto-thentics-106-1958-plymouth-belvedere |
| 32500-106-B | M2 Auto-Thentics 106, 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-32500-106-B | https://modelmatic.uk/products/m2-auto-thentics-106-1985-chevrolet-camaro-iroc-z |
| 32500-106-A | M2 Auto-Thentics 106, 1976 GMC Sierra Grande 15 | GMC | 1:64 | M2-32500-106-A | https://modelmatic.uk/products/m2-auto-thentics-106-1976-gmc-sierra-grande-15 |
| 32600-S60-F | 1980 Chevrolet Silverado | Chevrolet | 1:64 | M2-32600-S60-F | https://modelmatic.uk/products/m2-detroit-muscle-s60-1980-chevrolet-silverado |
| 32600-S60-E | 1995 GMC Sonoma | GMC | 1:64 | M2-32600-S60-E | https://modelmatic.uk/products/m2-detroit-muscle-s60-1995-gmc-sonoma |
| 32600-S60-D | 1979 Dodge 150 Macho Power Wagon | Dodge | 1:64 | M2-32600-S60-D | https://modelmatic.uk/products/m2-detroit-muscle-s60-1979-dodge-150-macho-power-wagon |
| 32600-S60-C | 1972 Ford F-250 Explorer 4X4 | Ford | 1:64 | M2-32600-S60-C | https://modelmatic.uk/products/m2-detroit-muscle-s60-1972-ford-f-250-explorer-4x4 |
| 32600-S60-B | 1968 Shelby GT500 KR | Shelby | 1:64 | M2-32600-S60-B | https://modelmatic.uk/products/m2-detroit-muscle-s60-1968-shelby-gt500-kr |
| 32600-S60-A | 1960 Volkswagen Type 2 Pickup | Volkswagen | 1:64 | M2-32600-S60-A | https://modelmatic.uk/products/m2-detroit-muscle-s60-1960-volkswagen-type-2-pickup |
| 32600-94-F | 1970 Datsun 510 | Datsun | 1:64 | M2-32600-94-F | https://modelmatic.uk/products/m2-detroit-muscle-94-1970-datsun-510 |
| 32600-94-E | 1966 Ford Mustang 2+2 Custom | Ford | 1:64 | M2-32600-94-E | https://modelmatic.uk/products/m2-detroit-muscle-94-1966-ford-mustang-2-2-custom |
| 32600-94-D | 1966 Dodge Charger Gasser | Dodge | 1:64 | M2-32600-94-D | https://modelmatic.uk/products/m2-detroit-muscle-94-1966-dodge-charger-gasser |
| 32600-94-C | 1960 Volkswagen Single Cab Truck | Volkswagen | 1:64 | M2-32600-94-C | https://modelmatic.uk/products/m2-detroit-muscle-94-1960-volkswagen-single-cab-truck |
| 32600-94-B | 1957 Chevrolet Bel Air Gasser | Chevrolet | 1:64 | M2-32600-94-B | https://modelmatic.uk/products/m2-detroit-muscle-94-1957-chevrolet-bel-air-gasser |
| 32600-94-A | 1956 Ford F-100 | Ford | 1:64 | M2-32600-94-A | https://modelmatic.uk/products/m2-detroit-muscle-94-1956-ford-f-100 |
| 32600-93-F | 1969 Plymouth Cuda 440 | Plymouth | 1:64 | M2-32600-93-F | https://modelmatic.uk/products/m2-detroit-muscle-93-1969-plymouth-cuda-440 |
| 32600-93-E | 1969 Ford F-100 Ranger 4X4 | Ford | 1:64 | M2-32600-93-E | https://modelmatic.uk/products/m2-detroit-muscle-93-1969-ford-f-100-ranger-4x4 |
| 40300-S43-C | 1960 VW Delivery Van (White & Pink) | Volkswagen | 1:24 | M2-124-40300-S43-C | https://modelmatic.uk/products/1960-vw-delivery-van-white-pink |
| 40300-133B | Chevrolet Cheyenne 10, Quaker State | Chevrolet | 1:24 | M2-124-40300-133B | https://modelmatic.uk/products/1-24-chevrolet-cheyenne-10-quaker-state |
| 40300-133A | Ford Mustang, Shell | Ford | 1:24 | M2-124-40300-133A | https://modelmatic.uk/products/1-24-ford-mustang-shell |
| 40300-130A | 1958 Chevrolet Apache Stepside | Chevrolet | 1:24 | M2-124-40300-130A | https://modelmatic.uk/products/1-24-1958-chevrolet-apache-stepside |
| 40300-128A | 1957 Chevrolet 150 Sedan | Chevrolet | 1:24 | M2-124-40300-128A | https://modelmatic.uk/products/1-24-1957-chevrolet-150-sedan |
| 32500-101-D | M2 Auto-Thentics 101, 1970 Dodge Challenger RT HEMI | Dodge | 1:64 | M2-32500-101-D | https://modelmatic.uk/products/m2-auto-thentics-101-1970-dodge-challenger-rt-hemi |
| 32500-101-C | M2 Auto-Thentics 101, 1969 Ford Mustang Funny Car | Ford | 1:64 | M2-32500-101-C | https://modelmatic.uk/products/m2-auto-thentics-101-1969-ford-mustang-funny-car |
| 32500-101-B | M2 Auto-Thentics 101, 1968 Pontiac Firedbird 400 H.O. | Pontiac | 1:64 | M2-32500-101-B | https://modelmatic.uk/products/m2-auto-thentics-101-1968-pontiac-firedbird-400-h-o |
| 32500-101-A | M2 Auto-Thentics 101, 1960 VW double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-101-A | https://modelmatic.uk/products/m2-auto-thentics-101-1960-vw-double-cab-truck-usa-model |
| 32500-100-F | M2 Auto-Thentics 100, 1992 Chevrolet C1500 SS454 | Chevrolet | 1:64 | M2-32500-100-F | https://modelmatic.uk/products/m2-auto-thentics-100-1992-chevrolet-c1500-ss454 |
| 32500-100-E | M2 Auto-Thentics 100, 1978 Dodge 150 Power Wagon TOP HAND | Dodge | 1:64 | M2-32500-100-E | https://modelmatic.uk/products/m2-auto-thentics-100-1978-dodge-150-power-wagon-top-hand |
| 32500-100-D | M2 Auto-Thentics 100, 1973 Chevrolet Cheyenne Super 10 | Chevrolet | 1:64 | M2-32500-100-D | https://modelmatic.uk/products/m2-auto-thentics-100-1973-chevrolet-cheyenne-super-10 |
| 32500-100-C | M2 Auto-Thentics 100, 1956 Ford F-100 Truck - Custom | Ford | 1:64 | M2-32500-100-C | https://modelmatic.uk/products/m2-auto-thentics-100-1956-ford-f-100-truck-custom |
| 32500-100-B | M2 Auto-Thentics 100, 1949 Studebaker 2R Truck | Other | 1:64 | M2-32500-100-B | https://modelmatic.uk/products/m2-auto-thentics-100-1949-studebaker-2r-truck |
| 32500-100-A | M2 Auto-Thentics 100, 1976 Dodge Adventurer 150 - Custom | Dodge | 1:64 | M2-32500-100-A | https://modelmatic.uk/products/m2-auto-thentics-100-1976-dodge-adventurer-150-custom |
| 32500-99-F | M2 Auto-Thentics 99, 1977 Datsun pickup Truck | Datsun | 1:64 | M2-32500-99-F | https://modelmatic.uk/products/m2-auto-thentics-99-1977-datsun-pickup-truck |
| 32500-99-E | M2 Auto-Thentics 99, 1974 Chevrolet K5 Blazer 4X4 | Chevrolet | 1:64 | M2-32500-99-E | https://modelmatic.uk/products/m2-auto-thentics-99-1974-chevrolet-k5-blazer-4x4 |
| 32500-99-D | M2 Auto-Thentics 99, 1965 Ford Econoline Delivery Van | Ford | 1:64 | M2-32500-99-D | https://modelmatic.uk/products/m2-auto-thentics-99-1965-ford-econoline-delivery-van |
| 32500-99-C | M2 Auto-Thentics 99, 1959 VW Double Cab Truck | Volkswagen | 1:64 | M2-32500-99-C | https://modelmatic.uk/products/m2-auto-thentics-99-1959-vw-double-cab-truck |
| 32500-99-B | M2 Auto-Thentics 99, 1958 Plymouth Belvedere | Plymouth | 1:64 | M2-32500-99-B | https://modelmatic.uk/products/m2-auto-thentics-99-1958-plymouth-belvedere |
| 32500-99-A | M2 Auto-Thentics 99, 1955 Chevrolet Bel Air Hardtop Custom | Chevrolet | 1:64 | M2-32500-99-A | https://modelmatic.uk/products/m2-auto-thentics-99-1955-chevrolet-bel-air-hardtop-custom |
| 82161-31-F | 1971 Plymouth Cuda 440 | Plymouth | 1:64 | 82161-31-F | https://modelmatic.uk/products/m2-ground-pounders-31-1971-plymouth-cuda-440 |
| 82161-31-E | 1970 Dodge Challenger R/T | Dodge | 1:64 | 82161-31-E | https://modelmatic.uk/products/m2-ground-pounders-31-1970-dodge-challenger-r-t |
| 82161-31-D | 1970 Chevrolet Chevelle SS | Chevrolet | 1:64 | 82161-31-D | https://modelmatic.uk/products/m2-ground-pounders-31-1970-chevrolet-chevelle-ss |
| 82161-31-C | 1969 Pontiac GTO Judge | Pontiac | 1:64 | 82161-31-C | https://modelmatic.uk/products/m2-ground-pounders-31-1969-pontiac-gto-judge |
| 82161-31-B | 1969 Ford Mustang GT | Ford | 1:64 | 82161-31-B | https://modelmatic.uk/products/m2-ground-pounders-31-1969-ford-mustang-gt |
| 82161-31-A | 1957 Chevrolet Nomad | Chevrolet | 1:64 | 82161-31-A | https://modelmatic.uk/products/m2-ground-pounders-31-1957-chevrolet-nomad |
| 82161-30-F | 1971 Plymouth Cuda 440 | Plymouth | 1:64 | 82161-30-F | https://modelmatic.uk/products/m2-ground-pounders-30-1971-plymouth-cuda-440 |
| 82161-30-E | 1970 Mercury Cougar Eliminator | Mercury | 1:64 | 82161-30-E | https://modelmatic.uk/products/m2-ground-pounders-30-1970-mercury-cougar-eliminator |
| 82161-30-D | 1970 Chevrolet El Camino SS454 | Chevrolet | 1:64 | 82161-30-D | https://modelmatic.uk/products/m2-ground-pounders-30-1970-chevrolet-el-camino-ss454 |
| 82161-30-C | 1969 Ford Mustang Boss 429 | Ford | 1:64 | 82161-30-C | https://modelmatic.uk/products/m2-ground-pounders-30-1969-ford-mustang-boss-429 |
| 82161-30-B | 1957 Chevrolet Nomad | Chevrolet | 1:64 | 82161-30-B | https://modelmatic.uk/products/m2-ground-pounders-30-1957-chevrolet-nomad |
| 82161-30-A | 1949 Mercury | Mercury | 1:64 | 82161-30-A | https://modelmatic.uk/products/m2-ground-pounders-30-1949-mercury |
| 31500-HS62 | 1973 Chevrolet Cheyenne Super 10 "PFC. HYDE" | Chevrolet | 1:64 | M2-31500-HS62 | https://modelmatic.uk/products/m2-hobby-specials-1973-chevrolet-cheyenne-super-10-pfc-hyde |
| 67500-16-D | 1960 Chrysler 300F | Chrysler | 1:64 | M2-67500-16-D | https://modelmatic.uk/products/m2-dioramas-16-1960-chrysler-300f |
| 67500-16-C | 1957 Ford Fairlane 500 | Ford | 1:64 | M2-67500-16-C | https://modelmatic.uk/products/m2-dioramas-16-1957-ford-fairlane-500 |
| 67500-16-B | 1957 Chevy 150 Handyman Wagon | Chevrolet | 1:64 | M2-67500-16-B | https://modelmatic.uk/products/m2-dioramas-16-1957-chevy-150-handyman-wagon |
| 67500-16-A | 1957 DeSoto Fireflite | Other | 1:64 | M2-67500-16-A | https://modelmatic.uk/products/m2-dioramas-16-1957-desoto-fireflite |
| 67500-15-D | 1965 Ford Falcon Club Wagon "The Daily Grind" | Ford | 1:64 | M2-67500-15-D | https://modelmatic.uk/products/m2-dioramas-15-1965-ford-falcon-club-wagon-the-daily-grind |
| 67500-15-C | 1979 Dodge Lil’ Red Express "Power Wagon Adventure" | Dodge | 1:64 | M2-67500-15-C | https://modelmatic.uk/products/1979-dodge-lil-red-express-power-wagon-adventure |
| 67500-15-B | 1973 Chevrolet Cheyenne Super 30 "Freedom" | Chevrolet | 1:64 | M2-67500-15-B | https://modelmatic.uk/products/m2-dioramas-15-1973-chevrolet-cheyenne-super-30-freedom |
| 67500-15-A | 1960 VW Single Cab Truck "Plumbing Service" | Volkswagen | 1:64 | M2-67500-15-A | https://modelmatic.uk/products/m2-dioramas-15-1960-vw-single-cab-truck-plumbing-service |
| 34001-13-C | M2 Auto-Wheels 13, 1970 Ford Torino Cobra | Ford | 1:64 | M2-34001-13-C | https://modelmatic.uk/products/m2-auto-wheels-13-1970-ford-torino-cobra |
| 34001-13-B | M2 Auto-Wheels 13, 1969 Pontiac GTO | Pontiac | 1:64 | M2-34001-13-B | https://modelmatic.uk/products/m2-auto-wheels-13-1969-pontiac-gto |
| 34001-13-A | M2 Auto-Wheels 13, 1957 Chrysler 300C | Chrysler | 1:64 | M2-34001-13-A | https://modelmatic.uk/products/m2-auto-wheels-13-1957-chrysler-300c |
| 32600-89-A | 1941 Willys Coupe | Other | 1:64 | M2-32600-89-A | https://modelmatic.uk/products/m2-detroit-muscle-89-1941-willys-coupe |
| 32600-91-F | 1971 Chevrolet Van G10 | Chevrolet | 1:64 | M2-32600-91-F | https://modelmatic.uk/products/m2-detroit-muscle-91-1971-chevrolet-van-g10 |
| 32600-91-E | 1970 Oldsmobile Cutlass 442 W-30 | Oldsmobile | 1:64 | M2-32600-91-E | https://modelmatic.uk/products/m2-detroit-muscle-91-1970-oldsmobile-cutlass-442-w-30 |
| 32600-91-D | 1969 Plymouth Road Runner HEMI | Plymouth | 1:64 | M2-32600-91-D | https://modelmatic.uk/products/m2-detroit-muscle-91-1969-plymouth-road-runner-hemi |
| 32600-91-C | 1964 Ford Econoline | Ford | 1:64 | M2-32600-91-C | https://modelmatic.uk/products/m2-detroit-muscle-91-1964-ford-econoline |
| 32600-91-B | 1959 VW Double Cab Truck (USA Model) | Volkswagen | 1:64 | M2-32600-91-B | https://modelmatic.uk/products/m2-detroit-muscle-91-1959-vw-double-cab-truck-usa-model |
| 32600-91-A | 1932 Ford Roadster | Ford | 1:64 | M2-32600-91-A | https://modelmatic.uk/products/m2-detroit-muscle-91-1932-ford-roadster |
| 32600-90-F | 1993 Chevrolet Silverado 1500 4X4 | Chevrolet | 1:64 | M2-32600-90-F | https://modelmatic.uk/products/m2-detroit-muscle-90-1993-chevrolet-silverado-1500-4x4 |
| 32600-90-E | 1987 Buick REGAL Limted | Buick | 1:64 | M2-32600-90-E | https://modelmatic.uk/products/m2-detroit-muscle-90-1987-buick-regal-limted |
| 32600-90-D | 1970 Oldsmobile Cutlass 442 | Oldsmobile | 1:64 | M2-32600-90-D | https://modelmatic.uk/products/m2-detroit-muscle-90-1970-oldsmobile-cutlass-442 |
| 32600-90-C | 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-32600-90-C | https://modelmatic.uk/products/m2-detroit-muscle-90-1970-ford-mustang-boss-302 |
| 32600-90-B | 1970 Dodge Coronet Super Bee HEMI | Dodge | 1:64 | M2-32600-90-B | https://modelmatic.uk/products/m2-detroit-muscle-90-1970-dodge-coronet-super-bee-hemi |
| 32600-90-A | 1953 VW Beetle Deluxe USA Model | Volkswagen | 1:64 | M2-32600-90-A | https://modelmatic.uk/products/m2-detroit-muscle-90-1953-vw-beetle-deluxe-usa-model |
| 32600-89-F | 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-32600-89-F | https://modelmatic.uk/products/m2-detroit-muscle-89-1985-chevrolet-camaro-iroc-z |
| 32600-89-E | 1976 GMC Sierra Grande 15 4X4 | GMC | 1:64 | M2-32600-89-E | https://modelmatic.uk/products/m2-detroit-muscle-89-1976-gmc-sierra-grande-15-4x4 |
| 32600-89-D | 1974 Chevrolet K5 Blazer | Chevrolet | 1:64 | M2-32600-89-D | https://modelmatic.uk/products/m2-detroit-muscle-89-1974-chevrolet-k5-blazer |
| 32600-89-C | 1965 Ford Falcon Club Wagon | Ford | 1:64 | M2-32600-89-C | https://modelmatic.uk/products/m2-detroit-muscle-89-1965-ford-falcon-club-wagon |
| 32600-89-B | 1958 Plymouth Belvedere | Plymouth | 1:64 | M2-32600-89-B | https://modelmatic.uk/products/m2-detroit-muscle-89-1958-plymouth-belvedere |
| 32600-88-F | 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-32600-88-F | https://modelmatic.uk/products/m2-detroit-muscle-88-1957-chevrolet-bel-air |
| 32600-88-E | 1956 Mercury M-100 Truck Custom | Mercury | 1:64 | M2-32600-88-E | https://modelmatic.uk/products/m2-detroit-muscle-88-1956-mercury-m-100-truck-custom |
| 32600-88-D | 1953 Oldsmobile 98 | Oldsmobile | 1:64 | M2-32600-88-D | https://modelmatic.uk/products/m2-detroit-muscle-88-1953-oldsmobile-98 |
| 32600-88-C | 1953 Ford Crestline Victoria | Ford | 1:64 | M2-32600-88-C | https://modelmatic.uk/products/m2-detroit-muscle-88-1953-ford-crestline-victoria |
| 32600-88-B | 1949 Mercury Custom | Mercury | 1:64 | M2-32600-88-B | https://modelmatic.uk/products/m2-detroit-muscle-88-1949-mercury-custom |
| 32600-88-A | 1932 Ford Roadster | Ford | 1:64 | M2-32600-88-A | https://modelmatic.uk/products/m2-detroit-muscle-88-1932-ford-roadster |
| 32600-87-F | 1988 Ford Mustang | Ford | 1:64 | M2-32600-87-F | https://modelmatic.uk/products/m2-detroit-muscle-87-1988-ford-mustang |
| 32600-87-E | 1976 GMC Sierra Grande 15 4X4 | GMC | 1:64 | M2-32600-87-E | https://modelmatic.uk/products/m2-detroit-muscle-87-1976-gmc-sierra-grande-15-4x4 |
| 32600-87-D | 1971 Dodge Charger Super Bee | Dodge | 1:64 | M2-32600-87-D | https://modelmatic.uk/products/m2-detroit-muscle-87-1971-dodge-charger-super-bee |
| 32600-87-C | 1968 Mercury Cougar 390, | Mercury | 1:64 | M2-32600-87-C | https://modelmatic.uk/products/m2-detroit-muscle-87-1968-mercury-cougar-390 |
| 32600-87-B | 1967 Chevrolet Nova Gasser | Chevrolet | 1:64 | M2-32600-87-B | https://modelmatic.uk/products/m2-detroit-muscle-87-1967-chevrolet-nova-gasser |
| 32600-87-A | 1964 Ford Econoline Truck | Ford | 1:64 | M2-32600-87-A | https://modelmatic.uk/products/m2-detroit-muscle-87-1964-ford-econoline-truck |
| 32600-86-F | 1987 Buick Regal Limited | Buick | 1:64 | M2-32600-86-F | https://modelmatic.uk/products/m2-detroit-muscle-86-1987-buick-regal-limited |
| 32600-86-E | 1971 Dodge Challenger Funny car | Dodge | 1:64 | M2-32600-86-E | https://modelmatic.uk/products/m2-detroit-muscle-86-1971-dodge-challenger-funny-car |
| 32600-86-D | 1968 Ford Mustang GT 302 | Ford | 1:64 | M2-32600-86-D | https://modelmatic.uk/products/m2-detroit-muscle-86-1968-ford-mustang-gt-302 |
| 32600-86-C | 1957 Dodge Coronet Police Car D500 | Dodge | 1:64 | M2-32600-86-C | https://modelmatic.uk/products/m2-detroit-muscle-86-1957-dodge-coronet-police-car-d500 |
| 32600-86-B | 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-32600-86-B | https://modelmatic.uk/products/m2-detroit-muscle-86-1957-chevrolet-bel-air |
| 32600-86-A | 1956 Ford F-100 Truck | Ford | 1:64 | M2-32600-86-A | https://modelmatic.uk/products/m2-detroit-muscle-86-1956-ford-f-100-truck |
| 32500-102-A | M2 Auto-Thentics 102, 1944 Jeep MB | Jeep | 1:64 | M2-32500-102-A | https://modelmatic.uk/products/m2-auto-thentics-102-1944-jeep-mb |
| 32500-104-F | M2 Auto-Thentics 104, 1979 Chevrolet Scottsdale | Chevrolet | 1:64 | M2-32500-104-F | https://modelmatic.uk/products/m2-auto-thentics-104-1979-chevrolet-scottsdale |
| 32500-104-E | M2 Auto-Thentics 104, 1978 Dodge True Spirit | Dodge | 1:64 | M2-32500-104-E | https://modelmatic.uk/products/m2-auto-thentics-104-1978-dodge-true-spirit |
| 32500-104-D | M2 Auto-Thentics 104, 1971 Chevrolet Van | Chevrolet | 1:64 | M2-32500-104-D | https://modelmatic.uk/products/m2-auto-thentics-104-1971-chevrolet-van |
| 32500-104-C | M2 Auto-Thentics 104, 1959 GMC Fleet Option | GMC | 1:64 | M2-32500-104-C | https://modelmatic.uk/products/m2-auto-thentics-104-1959-gmc-fleet-option |
| 32500-104-B | M2 Auto-Thentics 104, 1956 Ford F-100 Truck, Custom | Ford | 1:64 | M2-32500-104-B | https://modelmatic.uk/products/m2-auto-thentics-104-1956-ford-f-100-truck-custom |
| 32500-104-A | M2 Auto-Thentics 104, 1978 Dodge D150 Jean Machine | Dodge | 1:64 | M2-32500-104-A | https://modelmatic.uk/products/m2-auto-thentics-104-1978-dodge-d150-jean-machine |
| 32500-102-F | M2 Auto-Thentics 102, 1973 Chevrolet Cheyenne Super 30 | Chevrolet | 1:64 | M2-32500-102-F | https://modelmatic.uk/products/m2-auto-thentics-102-1973-chevrolet-cheyenne-super-30 |
| 32500-102-E | M2 Auto-Thentics 102, 1972 Ford F-250 Custom 4X4 | Ford | 1:64 | M2-32500-102-E | https://modelmatic.uk/products/m2-auto-thentics-102-1972-ford-f-250-custom-4x4 |
| 32500-102-D | M2 Auto-Thentics 102, 1969 Plymouth Road Runner HEMI | Plymouth | 1:64 | M2-32500-102-D | https://modelmatic.uk/products/m2-auto-thentics-102-1969-plymouth-road-runner-hemi |
| 32500-102-C | M2 Auto-Thentics 102, 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32500-102-C | https://modelmatic.uk/products/m2-auto-thentics-102-1959-cadillac-series-62 |
| 32500-102-B | M2 Auto-Thentics 102, 1949 Studebaker 2R Truck | Other | 1:64 | M2-32500-102-B | https://modelmatic.uk/products/m2-auto-thentics-102-1949-studebaker-2r-truck |
| 32500-101-F | M2 Auto-Thentics 101, 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-32500-101-F | https://modelmatic.uk/products/m2-auto-thentics-101-1971-plymouth-hemi-cuda |
| 32500-101-E | M2 Auto-Thentics 101, 1971 Chevrolet Camaro SS 396 | Chevrolet | 1:64 | M2-32500-101-E | https://modelmatic.uk/products/m2-auto-thentics-101-1971-chevrolet-camaro-ss-396 |
| 36000-90-C | M2 Auto-Haulers 90, 1960 VW Delivery Van & 1953 VW Beetle Deluxe USA Model | Volkswagen | 1:64 | M2-36000-90-C | https://modelmatic.uk/products/m2-auto-haulers-90-1960-vw-delivery-van-1953-vw-beetle-deluxe-usa-model |
| 36000-90-B | M2 Auto-Haulers 90, 1973 Chevrolet Cheyenne Super 30 & 1975 Chevrolet Silverado 30 4X4 | Chevrolet | 1:64 | M2-36000-90-B | https://modelmatic.uk/products/m2-auto-haulers-90-1973-chevrolet-cheyenne-super-30-1975-chevrolet-silverado-30-4x4 |
| 36000-90-A | M2 Auto-Haulers 90, 1976 Ford Bronco & 1965 Shelby 427 Cobra | Ford | 1:64 | M2-36000-90-A | https://modelmatic.uk/products/m2-auto-haulers-90-1976-ford-bronco-1965-shelby-427-cobra |
| 36000-89-C | M2 Auto-Haulers 89, 1973 GMC Sierra 3500 & 1969 Chevrolet Camaro RS | GMC | 1:64 | M2-36000-89-C | https://modelmatic.uk/products/m2-auto-haulers-89-1973-gmc-sierra-3500-1969-chevrolet-camaro-rs |
| 36000-89-B | M2 Auto-Haulers 89, 1969 Ford F-350 & 1966 Ford GT40 MK2 | Ford | 1:64 | M2-36000-89-B | https://modelmatic.uk/products/m2-auto-haulers-89-1969-ford-f-350-1966-ford-gt40-mk2 |
| 36000-89-A | M2 Auto-Haulers 89, 1978 Dodge True Spirit & 1957 Dodge Coronet Police Car D500 | Dodge | 1:64 | M2-36000-89-A | https://modelmatic.uk/products/m2-auto-haulers-89-1978-dodge-true-spirit-1957-dodge-coronet-police-car-d500 |
| 36000-87-C | M2 Auto-Haulers 87, 1975 Chevrolet Silverado 30 4X4 & 1973 Chevrolet Silverado 30 | Chevrolet | 1:64 | M2-36000-87-C | https://modelmatic.uk/products/m2-auto-haulers-87-1975-chevrolet-silverado-30-4x4-1973-chevrolet-silverado-30 |
| 36000-87-A | M2 Auto-Haulers 87, 1967 Dodge A100 Panel Van & 1966 Dodge Charger Gasser | Dodge | 1:64 | M2-36000-87-A | https://modelmatic.uk/products/m2-auto-haulers-87-1967-dodge-a100-panel-van-1966-dodge-charger-gasser |
| 36000-86-C | M2 Auto-Haulers 86, 1998 GMC Sierra 1500 4X4 & 1973 GMC Jimmy Sierra 4X4 | GMC | 1:64 | M2-36000-86-C | https://modelmatic.uk/products/m2-auto-haulers-86-1998-gmc-sierra-1500-4x4-1973-gmc-jimmy-sierra-4x4 |
| 36000-86-B | M2 Auto-Haulers 86, 1966 Ford C-950 & 1968 Shelby GT 500 KR | Ford | 1:64 | M2-36000-86-B | https://modelmatic.uk/products/m2-auto-haulers-86-1966-ford-c-950-1968-shelby-gt-500-kr |
| 36000-85-C | M2 Auto-Haulers 85, 1959 VW Double Cab Truck USA Model & 1960 VW Delivery Van & Trailer | Volkswagen | 1:64 | M2-36000-85-C | https://modelmatic.uk/products/m2-auto-haulers-85-1959-vw-double-cab-truck-usa-model-1960-vw-delivery-van-trailer |
| 36000-85-B | M2 Auto-Haulers 85, 1969 Ford F-100 Ranger Truck & 1971 Ford Bronco | Ford | 1:64 | M2-36000-85-B | https://modelmatic.uk/products/m2-auto-haulers-85-1969-ford-f-100-ranger-truck-1971-ford-bronco |
| 36000-85-A | M2 Auto-Haulers 85, 1974 Dodge W200 Power Wagon & 1971 Plymouth HEMI Cuda | Dodge | 1:64 | M2-36000-85-A | https://modelmatic.uk/products/m2-auto-haulers-85-1974-dodge-w200-power-wagon-1971-plymouth-hemi-cuda |
| 36000-84-B | M2 Auto-Haulers 84, 1964 Ford Econoline Truck & 1970 Ford Mustang Custom | Ford | 1:64 | M2-36000-84-B | https://modelmatic.uk/products/m2-auto-haulers-84-1964-ford-econoline-truck-1970-ford-mustang-custom |
| 36000-84-A | M2 Auto-Haulers 84, 1979 Dodge 150 Power Wagon PICK-M-UP & 1969 Plymouth Road Runner 440 6-Pack | Dodge | 1:64 | M2-36000-84-A | https://modelmatic.uk/products/m2-auto-haulers-84-1979-dodge-150-power-wagon-pick-m-up-1969-plymouth-road-runner-440-6-pack |
| 11228-131-D | Belly Tanker | Other | 1:64 | M2-11228-131-D | https://modelmatic.uk/products/m2-drivers-131-belly-tanker |
| 11228-131-C | 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-11228-131-C | https://modelmatic.uk/products/m2-drivers-131-1970-ford-mustang-boss-302 |
| 11228-131-B | 1969 Dodge Dart Swinger 340 | Dodge | 1:64 | M2-11228-131-B | https://modelmatic.uk/products/m2-drivers-131-1969-dodge-dart-swinger-340 |
| 11228-131-A | 1969 Chevrolet Camaro SS/RS | Chevrolet | 1:64 | M2-11228-131-A | https://modelmatic.uk/products/m2-drivers-131-1969-chevrolet-camaro-ss-rs |
| 11228-127-D | 1969 Pontiac GTO Judge | Pontiac | 1:64 | M2-11228-127-D | https://modelmatic.uk/products/m2-drivers-127-1969-pontiac-gto-judge |
| 11228-127-C | 1968 Mercury Cougar R-Code | Mercury | 1:64 | M2-11228-127-C | https://modelmatic.uk/products/m2-drivers-127-1968-mercury-cougar-r-code |
| 11228-127-B | 1959 GMC Fleetside Truck | GMC | 1:64 | M2-11228-127-B | https://modelmatic.uk/products/m2-drivers-127-1959-gmc-fleetside-truck |
| 11228-127-A | 1950 Studebaker 2R Truck | Other | 1:64 | M2-11228-127-A | https://modelmatic.uk/products/m2-drivers-127-1950-studebaker-2r-truck |
| 11228-125-D | 1971 Plymouth Cuda 383 | Plymouth | 1:64 | M2-11228-125-D | https://modelmatic.uk/products/m2-drivers-125-1971-plymouth-cuda-383 |
| 11228-125-C | 1970 Ford Mustang 428 SCJ | Ford | 1:64 | M2-11228-125-C | https://modelmatic.uk/products/m2-drivers-125-1970-ford-mustang-428-scj |
| 11228-125-B | 1970 Dodge Super Bee HEMI | Dodge | 1:64 | M2-11228-125-B | https://modelmatic.uk/products/m2-drivers-125-1970-dodge-super-bee-hemi |
| 11228-125-A | 1969 Chevrolet Camaro ZL-1 | Chevrolet | 1:64 | M2-11228-125-A | https://modelmatic.uk/products/m2-drivers-125-1969-chevrolet-camaro-zl-1 |
| 11228-124-D | 1966 Shelby GT 350 | Shelby | 1:64 | M2-11228-124-D | https://modelmatic.uk/products/m2-drivers-124-1966-shelby-gt-350 |
| 11228-124-C | 1966 Dodge Charger HEMI | Dodge | 1:64 | M2-11228-124-C | https://modelmatic.uk/products/m2-drivers-124-1966-dodge-charger-hemi |
| 11228-124-B | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-11228-124-B | https://modelmatic.uk/products/m2-drivers-124-1966-chevrolet-corvette-427 |
| 11228-124-A | 1959 GMC Fleetside Truck | GMC | 1:64 | M2-11228-124-A | https://modelmatic.uk/products/m2-drivers-124-1959-gmc-fleetside-truck |
| 11228-123-D | 1971 Plymouth Cuda 440 | Plymouth | 1:64 | M2-11228-123-D | https://modelmatic.uk/products/m2-drivers-123-1971-plymouth-cuda-440 |
| 11228-123-C | 1969 Pontiac GTO | Pontiac | 1:64 | M2-11228-123-C | https://modelmatic.uk/products/m2-drivers-123-1969-pontiac-gto |
| 11228-123-B | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-11228-123-B | https://modelmatic.uk/products/m2-drivers-123-1966-chevrolet-corvette-427 |
| 11228-123-A | 1950 Studebaker 2R Truck | Other | 1:64 | M2-11228-123-A | https://modelmatic.uk/products/m2-drivers-123-1950-studebaker-2r-truck |
| 37000-78-C | 1992 Chevrolet C1500 SS 454 | Chevrolet | 1:64 | 37000-78-C | https://modelmatic.uk/products/m2-model-kit-78-1992-chevrolet-c1500-ss-454 |
| 37000-78-B | 1968 Shelby G.T. 500KR | Shelby | 1:64 | 37000-78-B | https://modelmatic.uk/products/m2-model-kit-78-1968-shelby-g-t-500kr |
| 37000-78-A | 1941 Willys Coupe | Other | 1:64 | 37000-78-A | https://modelmatic.uk/products/m2-model-kit-78-1941-willys-coupe |
| 37000-77-C | 1978 Dodge Adventurer | Dodge | 1:64 | 37000-77-C | https://modelmatic.uk/products/m2-model-kit-77-1978-dodge-adventurer |
| 37000-77-B | 1967 Shelby GT 500 | Shelby | 1:64 | 37000-77-B | https://modelmatic.uk/products/m2-model-kit-77-1967-shelby-gt-500 |
| 37000-77-A | 1955 Chevrolet Bel Air Hardtop Custom | Chevrolet | 1:64 | 37000-77-A | https://modelmatic.uk/products/m2-model-kit-77-1955-chevrolet-bel-air-hardtop-custom |
| 37000-76-C | 1969 Chevrolet Camaro RS/SS 396 | Chevrolet | 1:64 | 37000-76-C | https://modelmatic.uk/products/m2-model-kit-76-1969-chevrolet-camaro-rs-ss-396 |
| 37000-76-B | 1965 Ford Econoline Van | Ford | 1:64 | 37000-76-B | https://modelmatic.uk/products/m2-model-kit-76-1965-ford-econoline-van |
| 37000-76-A | 1958 VW Microbus 15 Window USA Model | Volkswagen | 1:64 | 37000-76-A | https://modelmatic.uk/products/m2-model-kit-76-1958-vw-microbus-15-window-usa-model |
| 31500-MJS86 | 1978 Chevrolet Silverado 30 Custom "Gulf" (Blue) | Chevrolet | 1:64 | M2-31500-MJS86 | https://modelmatic.uk/products/1978-chevrolet-silverado-30-custom-gulf-blue |
| 31500-MJS83 | 1979 GMC Sierra Classic 15 Custom "Gulf" (Blue & Orange) | GMC | 1:64 | M2-31500-MJS83 | https://modelmatic.uk/products/1979-gmc-sierra-classic-15-custom-gulf-blue-orange |
| 39200-MJS07 | 1973 Chevrolet C30 Wedge Truck & 1978 Chevrolet Silverado 10 Bedless, Gulf Livery | Chevrolet | 1:64 | M2-39200-MJS07 | https://modelmatic.uk/products/1973-chevrolet-c30-wedge-truck-1978-chevrolet-silverado-10-bedless-gulf-livery |
| 32500-93-F | M2 Auto-Thentics 93, 1977 Datsun Pickup | Datsun | 1:64 | M2-32500-93-F | https://modelmatic.uk/products/auto-thentics-93-1977-datsun-pickup |
| 32500-93-E | M2 Auto-Thentics 93, 1959 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-93-E | https://modelmatic.uk/products/auto-thentics-93-1959-vw-double-cab-truck-usa-model |
| 32500-93-D | M2 Auto-Thentics 93, 1976 GMC Sierra Grande 15 4X4 | GMC | 1:64 | M2-32500-93-D | https://modelmatic.uk/products/auto-thentics-93-1976-gmc-sierra-grande-15-4x4 |
| 32500-93-C | M2 Auto-Thentics 93, 1972 Ford F-250 Custom 4X4 | Ford | 1:64 | M2-32500-93-C | https://modelmatic.uk/products/auto-thentics-93-1972-ford-f-250-custom-4x4 |
| 32500-93-B | M2 Auto-Thentics 93, 1964 Ford Econoline Van Gasser "Crane Cams" | Ford | 1:64 | M2-32500-93-B | https://modelmatic.uk/products/auto-thentics-93-1964-ford-econoline-van-gasser-crane-cams |
| 32500-93-A | M2 Auto-Thentics 93, 1992 Chevrolet C1500 SS 454 | Chevrolet | 1:64 | M2-32500-93-A | https://modelmatic.uk/products/auto-thentics-93-1992-chevrolet-c1500-ss-454 |
| 32500-92-F | M2 Auto-Thentics 92, 1987 Ford Mustang GT | Ford | 1:64 | M2-32500-92-F | https://modelmatic.uk/products/auto-thentics-92-1987-ford-mustang-gt |
| 32500-92-E | M2 Auto-Thentics 92, 1974 Dodge W200 Power Wagon | Dodge | 1:64 | M2-32500-92-E | https://modelmatic.uk/products/auto-thentics-92-1974-dodge-w200-power-wagon |
| 32500-92-D | M2 Auto-Thentics 92, 1971 Chevrolet Van G10 "Maui & Sons" | Chevrolet | 1:64 | M2-32500-92-D | https://modelmatic.uk/products/auto-thentics-92-1971-chevrolet-van-g10-maui-sons |
| 32500-92-C | M2 Auto-Thentics 92, 1955 Chevrolet Bel Air | Chevrolet | 1:64 | M2-32500-92-C | https://modelmatic.uk/products/auto-thentics-92-1955-chevrolet-bel-air |
| 32500-92-B | M2 Auto-Thentics 92, 1950 Studebaker 2R Truck | Other | 1:64 | M2-32500-92-B | https://modelmatic.uk/products/auto-thentics-92-1950-studebaker-2r-truck |
| 32500-92-A | M2 Auto-Thentics 92, 1932 Ford Tudor Sedan | Ford | 1:64 | M2-32500-92-A | https://modelmatic.uk/products/auto-thentics-92-1932-ford-tudor-sedan |
| 31500-HS55 | 1987 Buick Grand National Custom "Shark Mouth" | Buick | 1:64 | M2-31500-HS55 | https://modelmatic.uk/products/m2-hobby-specials-1987-buick-grand-national-custom-shark-mouth |
| 31500-HS54 | 1960 VW Delivery Van USA Model "Mooneyes" | Volkswagen | 1:64 | M2-31500-HS54 | https://modelmatic.uk/products/m2-hobby-specials-1960-vw-delivery-van-usa-model-mooneyes |
| 31500-HS53 | 1973 Chevrolet Cheyenne Super 10 "Shark Mouth" | Chevrolet | 1:64 | M2-31500-HS53 | https://modelmatic.uk/products/m2-hobby-specials-1973-chevrolet-cheyenne-super-10-shark-mouth |
| 82161-29-F | 1967 Shelby G.T. 500 | Shelby | 1:64 | M2-82161-29-F | https://modelmatic.uk/products/m2-ground-pounders-29-1967-shelby-g-t-500 |
| 82161-29-E | 1971 Plymouth Cude 440 | Plymouth | 1:64 | M2-82161-29-E | https://modelmatic.uk/products/m2-ground-pounders-29-1971-plymouth-cude-440 |
| 82161-29-D | 1970 Mercury Cougar ELIMINATOR | Mercury | 1:64 | M2-82161-29-D | https://modelmatic.uk/products/m2-ground-pounders-29-1970-mercury-cougar-eliminator |
| 82161-29-C | 1970 Chevrolet El Camino SS 454 "Mooneyes" | Chevrolet | 1:64 | M2-82161-29-C | https://modelmatic.uk/products/m2-ground-pounders-29-1970-chevrolet-el-camino-ss-454-mooneyes |
| 82161-29-B | 1970 Buick GSX | Buick | 1:64 | M2-82161-29-B | https://modelmatic.uk/products/m2-ground-pounders-29-1970-buick-gsx |
| 82161-29-A | 1953 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-82161-29-A | https://modelmatic.uk/products/m2-ground-pounders-29-1953-chevrolet-3100-truck |
| 82161-28-F | 1969 Ford Mustang BOSS 429 | Ford | 1:64 | M2-82161-28-F | https://modelmatic.uk/products/m2-ground-pounders-28-1969-ford-mustang-boss-429 |
| 82161-28-E | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-82161-28-E | https://modelmatic.uk/products/m2-ground-pounders-28-1969-dodge-charger-daytona-hemi |
| 82161-28-D | 1957 Chevrolet Nomad | Chevrolet | 1:64 | M2-82161-28-D | https://modelmatic.uk/products/m2-ground-pounders-28-1957-chevrolet-nomad |
| 82161-28-C | 1956 Ford F-100 Truck | Ford | 1:64 | M2-82161-28-C | https://modelmatic.uk/products/m2-ground-pounders-28-1956-ford-f-100-truck |
| 82161-28-B | 1953 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-82161-28-B | https://modelmatic.uk/products/m2-ground-pounders-28-1953-chevrolet-3100-truck |
| 82161-28-A | 1949 Mercury | Mercury | 1:64 | M2-82161-28-A | https://modelmatic.uk/products/m2-ground-pounders-28-1949-mercury |
| 32600-85-F | 1975 Chevrolet Cheyenne Super 10 Custom SS "Edelbrock" | Chevrolet | 1:64 | M2-32600-85-F | https://modelmatic.uk/products/detroit-muscle-85-1975-chevrolet-cheyenne-super-10-custom-ss-edelbrock |
| 32600-85-E | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-32600-85-E | https://modelmatic.uk/products/detroit-muscle-85-1971-nissan-skyline-gt-r |
| 32600-85-D | 1969 Plymouth Road Runner HEMI | Plymouth | 1:64 | M2-32600-85-D | https://modelmatic.uk/products/detroit-muscle-85-1969-plymouth-road-runner-hemi |
| 32600-85-C | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-32600-85-C | https://modelmatic.uk/products/detroit-muscle-85-1967-chevrolet-nova-ss |
| 32600-85-B | 1965 Ford Falcon Club Wagon | Ford | 1:64 | M2-32600-85-B | https://modelmatic.uk/products/detroit-muscle-85-1965-ford-falcon-club-wagon |
| 32600-85-A | 1959 VW Double Cab Truck USA Model "Spam" | Volkswagen | 1:64 | M2-32600-85-A | https://modelmatic.uk/products/detroit-muscle-85-1959-vw-double-cab-truck-usa-model-spam |
| 32600-84-F | 1971 Dodge Challenger Funny Car "MOPAR" | Dodge | 1:64 | M2-32600-84-F | https://modelmatic.uk/products/detroit-muscle-84-1971-dodge-challenger-funny-car-mopar |
| 32600-84-E | 1990 Chevrolet Camaro IROC-Z "Shell Oil" | Chevrolet | 1:64 | M2-32600-84-E | https://modelmatic.uk/products/detroit-muscle-84-1990-chevrolet-camaro-iroc-z-shell-oil |
| 32600-84-D | 1964 Dodge A100 Panel Van "PEZ" | Dodge | 1:64 | M2-32600-84-D | https://modelmatic.uk/products/detroit-muscle-84-1964-dodge-a100-panel-van-pez |
| 32600-84-C | 1957 Chevrolet Bel Air Gasser | Chevrolet | 1:64 | M2-32600-84-C | https://modelmatic.uk/products/detroit-muscle-84-1957-chevrolet-bel-air-gasser |
| 32600-84-B | 1956 Ford F-100 Truck "Weiand" | Ford | 1:64 | M2-32600-84-B | https://modelmatic.uk/products/detroit-muscle-84-1956-ford-f-100-truck-weiand |
| 32600-84-A | 1932 Ford Three Window Coupe "Edelbrock" | Ford | 1:64 | M2-32600-84-A | https://modelmatic.uk/products/detroit-muscle-84-1932-ford-three-window-coupe-edelbrock |
| 32600-82-F | 1993 Chevrolet Silverado 1500 4x4 | Chevrolet | 1:64 | M2-32600-82-F | https://modelmatic.uk/products/detroit-muscle-82-1993-chevrolet-silverado-1500-4x4 |
| 32600-82-E | 1970 Dodge Super Bee HEMI | Dodge | 1:64 | M2-32600-82-E | https://modelmatic.uk/products/detroit-muscle-82-1970-dodge-super-bee-hemi |
| 32600-82-D | 1960 VW Single Cab Truck "Planters" | Volkswagen | 1:64 | M2-32600-82-D | https://modelmatic.uk/products/detroit-muscle-82-1960-vw-single-cab-truck-planters |
| 32600-82-C | 1957 Chevrolet 150 Handyman Station Wagon | Chevrolet | 1:64 | M2-32600-82-C | https://modelmatic.uk/products/detroit-muscle-82-1957-chevrolet-150-handyman-station-wagon |
| 32600-82-B | 1944 Willys MB Jeep | Jeep | 1:64 | M2-32600-82-B | https://modelmatic.uk/products/detroit-muscle-82-1944-willys-mb-jeep |
| 32600-82-A | 1932 Ford Roadster | Ford | 1:64 | M2-32600-82-A | https://modelmatic.uk/products/detroit-muscle-82-1932-ford-roadster |
| 32500-98-F | M2 Auto-Thentics 98, 1976 GMC Sierra Grande 15 "SS02" | GMC | 1:64 | M2-32500-98-F | https://modelmatic.uk/products/auto-thentics-98-1976-gmc-sierra-grande-15-ss02 |
| 32500-98-E | M2 Auto-Thentics 98, 1976 Ford Bronco | Ford | 1:64 | M2-32500-98-E | https://modelmatic.uk/products/auto-thentics-98-1976-ford-bronco |
| 32500-98-D | M2 Auto-Thentics 98, 1964 Ford Econoline Van Gasser "Crane Cams" | Ford | 1:64 | M2-32500-98-D | https://modelmatic.uk/products/auto-thentics-98-1964-ford-econoline-van-gasser-crane-cams |
| 32500-98-C | M2 Auto-Thentics 98, 1957 VW Beetle Deluxe U.S.A. "Shell Oil" | Volkswagen | 1:64 | M2-32500-98-C | https://modelmatic.uk/products/auto-thentics-98-1957-vw-beetle-deluxe-u-s-a-shell-oil |
| 32500-98-B | M2 Auto-Thentics 98, 1955 Dodge Royal Lancer | Dodge | 1:64 | M2-32500-98-B | https://modelmatic.uk/products/auto-thentics-98-1955-dodge-royal-lancer |
| 32500-98-A | M2 Auto-Thentics 98, 1988 GMC Sierra Grande 1500 4X4 | GMC | 1:64 | M2-32500-98-A | https://modelmatic.uk/products/auto-thentics-98-1988-gmc-sierra-grande-1500-4x4 |
| 32500-97-F | M2 Auto-Thentics 97, 1970 Dodge Challenger T/A "Paul Rossi" | Dodge | 1:64 | M2-32500-97-F | https://modelmatic.uk/products/auto-thentics-97-1970-dodge-challenger-t-a-paul-rossi |
| 32500-97-E | M2 Auto-Thentics 97, 1985 Chevrolet Camaro IROC-Z "Pennzoil" | Chevrolet | 1:64 | M2-32500-97-E | https://modelmatic.uk/products/auto-thentics-97-1985-chevrolet-camaro-iroc-z-pennzoil |
| 32500-97-D | M2 Auto-Thentics 97, 1975 Chevrolet Van G10 | Chevrolet | 1:64 | M2-32500-97-D | https://modelmatic.uk/products/auto-thentics-97-1975-chevrolet-van-g10 |
| 32500-97-C | M2 Auto-Thentics 97, 1966 Ford Mustang Gasser "B&M" | Ford | 1:64 | M2-32500-97-C | https://modelmatic.uk/products/auto-thentics-97-1966-ford-mustang-gasser-b-m |
| 32500-97-B | M2 Auto-Thentics 97, 1960 VW Delivery Van "SPAM" | Volkswagen | 1:64 | M2-32500-97-B | https://modelmatic.uk/products/auto-thentics-97-1960-vw-delivery-van-spam |
| 32500-97-A | M2 Auto-Thentics 97, 1932 Ford Roadster "Edelbrock" | Ford | 1:64 | M2-32500-97-A | https://modelmatic.uk/products/auto-thentics-97-1932-ford-roadster-edelbrock |
| 32500-96-F | M2 Auto-Thentics 96, 1970 Dodge Challenger R/T HEMI | Dodge | 1:64 | M2-32500-96-F | https://modelmatic.uk/products/auto-thentics-96-1970-dodge-challenger-r-t-hemi |
| 32500-96-E | M2 Auto-Thentics 96, 1987 Buick REGAL Limited | Buick | 1:64 | M2-32500-96-E | https://modelmatic.uk/products/auto-thentics-96-1987-buick-regal-limited |
| 32500-96-D | M2 Auto-Thentics 96, 1976 GMC Sierra Grande 15 Custom | GMC | 1:64 | M2-32500-96-D | https://modelmatic.uk/products/auto-thentics-96-1976-gmc-sierra-grande-15-custom |
| 32500-96-C | M2 Auto-Thentics 96, 1970 Ford Torino Cobra | Ford | 1:64 | M2-32500-96-C | https://modelmatic.uk/products/auto-thentics-96-1970-ford-torino-cobra |
| 32500-96-B | M2 Auto-Thentics 96, 1960 VW Single Cab Truck | Volkswagen | 1:64 | M2-32500-96-B | https://modelmatic.uk/products/auto-thentics-96-1960-vw-single-cab-truck |
| 32500-96-A | M2 Auto-Thentics 96, 1941 Willys Coupe Gasser | Other | 1:64 | M2-32500-96-A | https://modelmatic.uk/products/auto-thentics-96-1941-willys-coupe-gasser |
| 32500-95-F | M2 Auto-Thentics 95, 1967 Mercury M-100 Custom 4X4 | Mercury | 1:64 | M2-32500-95-F | https://modelmatic.uk/products/auto-thentics-95-1967-mercury-m-100-custom-4x4 |
| 32500-95-E | M2 Auto-Thentics 95, 1990 Chevrolet C1500 Silverado "Maui & Sons" | Chevrolet | 1:64 | M2-32500-95-E | https://modelmatic.uk/products/auto-thentics-95-1990-chevrolet-c1500-silverado-maui-sons |
| 32500-95-D | M2 Auto-Thentics 95, 1976 Dodge Adventurer 150 Custom | Dodge | 1:64 | M2-32500-95-D | https://modelmatic.uk/products/auto-thentics-95-1976-dodge-adventurer-150-custom |
| 32500-95-C | M2 Auto-Thentics 95, 1973 GMC Jimmy Sierra 4X4 | GMC | 1:64 | M2-32500-95-C | https://modelmatic.uk/products/auto-thentics-95-1973-gmc-jimmy-sierra-4x4 |
| 32500-95-B | M2 Auto-Thentics 95, 1956 Ford F-100 Stakebed Truck | Ford | 1:64 | M2-32500-95-B | https://modelmatic.uk/products/auto-thentics-95-1956-ford-f-100-stakebed-truck |
| 32500-95-A | M2 Auto-Thentics 95, 1949 Studebaker 2R Truck "Quaker State" | Other | 1:64 | M2-32500-95-A | https://modelmatic.uk/products/auto-thentics-95-1949-studebaker-2r-truck-quaker-state |
| 32500-94-F | M2 Auto-Thentics 94, 1969 Plymouth Road Runner | Plymouth | 1:64 | M2-32500-94-F | https://modelmatic.uk/products/auto-thentics-94-1969-plymouth-road-runner |
| 32500-94-E | M2 Auto-Thentics 94, 1968 Chevrolet Camaro SS 350 | Chevrolet | 1:64 | M2-32500-94-E | https://modelmatic.uk/products/auto-thentics-94-1968-chevrolet-camaro-ss-350 |
| 32500-94-D | M2 Auto-Thentics 94, 1970 Datsun 510 "Turtle Wax" | Datsun | 1:64 | M2-32500-94-D | https://modelmatic.uk/products/auto-thentics-94-1970-datsun-510-turtle-wax |
| 32500-94-C | M2 Auto-Thentics 94, 1966 Ford Mustang Gasser "Pennzoil" | Ford | 1:64 | M2-32500-94-C | https://modelmatic.uk/products/auto-thentics-94-1966-ford-mustang-gasser-pennzoil |
| 32500-94-B | M2 Auto-Thentics 94, 1966 Chevrolet Corvette 427 "NOS" | Chevrolet | 1:64 | M2-32500-94-B | https://modelmatic.uk/products/auto-thentics-94-1966-chevrolet-corvette-427-nos |
| 32500-94-A | M2 Auto-Thentics 94, 1949 Mercury Custom | Mercury | 1:64 | M2-32500-94-A | https://modelmatic.uk/products/auto-thentics-94-1949-mercury-custom |
| 37000-75-C | 1992 Chevrolet C1500 SS 454 | Chevrolet | 1:64 | 37000-75-C | https://modelmatic.uk/products/m2-model-kit-75-1953-vw-beetle-deluxe-u-s-a-model |
| 37000-75-B | 1956 Ford F-100 Truck | Ford | 1:64 | 37000-75-B | https://modelmatic.uk/products/m2-model-kit-75-1979-chevrolet-scottsdale |
| 37000-75-A | 1966 Dodge Charger Gasser | Dodge | 1:64 | 37000-75-A | https://modelmatic.uk/products/m2-model-kit-75-1967-dodge-a100-panel-van |
| 37000-74-C | 1953 VW Beetle Deluxe U.S.A Model | Volkswagen | 1:64 | 37000-74-C | https://modelmatic.uk/products/m2-model-kit-74-1953-vw-beetle-deluxe-u-s-a-model |
| 37000-74-B | 1979 Chevrolet Scottsdale | Chevrolet | 1:64 | 37000-74-B | https://modelmatic.uk/products/m2-model-kit-74-1979-chevrolet-scottsdale |
| 37000-74-A | 1967 Dodge A100 Panel Van | Dodge | 1:64 | 37000-74-A | https://modelmatic.uk/products/m2-model-kit-74-1967-dodge-a100-panel-van |
| 37000-73-C | 1978 Dodge Adventurer 150, Custom | Dodge | 1:64 | 37000-73-C | https://modelmatic.uk/products/m2-model-kit-73-1978-dodge-adventurer-150-custom |
| 37000-73-B | 1976 GMC Sierra Grande 15 | GMC | 1:64 | 37000-73-B | https://modelmatic.uk/products/m2-model-kit-73-1976-gmc-sierra-grande-15 |
| 37000-73-A | 1969 Ford Mustang BOSS 429 | Ford | 1:64 | 37000-73-A | https://modelmatic.uk/products/m2-model-kit-73-1969-ford-mustang-boss-429 |
| 37000-72-C | 1974 Chevrolet K5 Blazer | Chevrolet | 1:64 | 37000-72-C | https://modelmatic.uk/products/m2-model-kit-72-1974-chevrolet-k5-blazer |
| 37000-72-B | 1970 Nissan Fairlady Z432 | Nissan | 1:64 | 37000-72-B | https://modelmatic.uk/products/m2-model-kit-72-1970-nissan-fairlady-z432 |
| 37000-72-A | 1969 Ford F-100 Ranger 4x4 | Ford | 1:64 | 37000-72-A | https://modelmatic.uk/products/m2-model-kit-72-1969-ford-f-100-ranger-4x4 |
| 11228-122-D | 1949 Mercury Custom | Mercury | 1:64 | M2-11228-122-D | https://modelmatic.uk/products/m2-drivers-122-1949-mercury-custom |
| 11228-122-C | 1970 Ford Mustang Grabber | Ford | 1:64 | M2-11228-122-C | https://modelmatic.uk/products/m2-drivers-122-1970-ford-mustang-grabber |
| 11228-122-B | 1968 Pontiac Firebird 400 H.O. | Pontiac | 1:64 | M2-11228-122-B | https://modelmatic.uk/products/m2-drivers-122-1968-pontiac-firebird-400-h-o |
| 11228-122-A | 1959 Chevrolet Corvette XP-86 | Chevrolet | 1:64 | M2-11228-122-A | https://modelmatic.uk/products/m2-drivers-122-1959-chevrolet-corvette-xp-86 |
| 11228-121-D | 1969 Plymouth Road Runner 440 | Plymouth | 1:64 | M2-11228-121-D | https://modelmatic.uk/products/m2-drivers-121-1969-plymouth-road-runner-440 |
| 11228-121-C | Belly Tanker "Edelbrock" | Other | 1:64 | M2-11228-121-C | https://modelmatic.uk/products/m2-drivers-121-belly-tanker-edelbrock |
| 11228-121-B | 1969 Chevrolet Camaro SS/RS "B&M Racing" | Chevrolet | 1:64 | M2-11228-121-B | https://modelmatic.uk/products/m2-drivers-121-1969-chevrolet-camaro-ss-rs-b-m-racing |
| 11228-121-A | 1968 Mercury Cougar R-Code "MSD" | Mercury | 1:64 | M2-11228-121-A | https://modelmatic.uk/products/m2-drivers-121-1968-mercury-cougar-r-code-msd |
| 11228-120-D | 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-11228-120-D | https://modelmatic.uk/products/m2-drivers-120-1957-chevrolet-bel-air |
| 11228-120-C | 1969 Dodge Dart Swinger 340 | Dodge | 1:64 | M2-11228-120-C | https://modelmatic.uk/products/m2-drivers-120-1969-dodge-dart-swinger-340 |
| 11228-120-B | 1969 Dodge Charger Daytona HEMI "Pennzoil" | Dodge | 1:64 | M2-11228-120-B | https://modelmatic.uk/products/m2-drivers-120-1969-dodge-charger-daytona-hemi-pennzoil |
| 11228-120-A | 1956 Ford F-100 Truck "PEZ" | Ford | 1:64 | M2-11228-120-A | https://modelmatic.uk/products/m2-drivers-120-1956-ford-f-100-truck-pez |
| 11228-119-D | 1970 Ford Torino Cobra | Ford | 1:64 | M2-11228-119-D | https://modelmatic.uk/products/m2-drivers-119-1970-ford-torino-cobra |
| 11228-119-C | 1970 Dodge Super Bee 440 | Dodge | 1:64 | M2-11228-119-C | https://modelmatic.uk/products/m2-drivers-119-1970-dodge-super-bee-440 |
| 11228-119-B | 1958 Chevrolet Apache Stepside "Bazooka" | Chevrolet | 1:64 | M2-11228-119-B | https://modelmatic.uk/products/m2-drivers-119-1958-chevrolet-apache-stepside-bazooka |
| 11228-119-A | 1957 Chrysler 300C | Chrysler | 1:64 | M2-11228-119-A | https://modelmatic.uk/products/m2-drivers-119-1957-chrysler-300c |
| 11228-118-D | 1971 Dodge Charger R/T 440 6-Pack | Dodge | 1:64 | M2-11228-118-D | https://modelmatic.uk/products/m2-drivers-118-1971-dodge-charger-r-t-440-6-pack |
| 11228-118-C | 1950 Studebaker 2R Truck | Other | 1:64 | M2-11228-118-C | https://modelmatic.uk/products/m2-drivers-118-1950-studebaker-2r-truck |
| 11228-118-B | 1970 Ford Mustang Mach 1 428 | Ford | 1:64 | M2-11228-118-B | https://modelmatic.uk/products/m2-drivers-118-1970-ford-mustang-mach-1-428 |
| 11228-118-A | 1968 Pontiac Firebird 400 H.O. | Pontiac | 1:64 | M2-11228-118-A | https://modelmatic.uk/products/m2-drivers-118-1968-pontiac-firebird-400-h-o |
| 11228-117-D | Belly Tanker "Shell Oil" | Other | 1:64 | M2-11228-117-D | https://modelmatic.uk/products/m2-drivers-117-belly-tanker-shell-oil |
| 11228-117-C | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-11228-117-C | https://modelmatic.uk/products/m2-drivers-117-1971-plymouth-hemi-cuda |
| 11228-117-B | 1966 Ford Mustang Fastback 2+2 GT | Ford | 1:64 | M2-11228-117-B | https://modelmatic.uk/products/m2-drivers-117-1966-ford-mustang-fastback-2-2-gt |
| 11228-117-A | 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-11228-117-A | https://modelmatic.uk/products/m2-drivers-117-1958-chevrolet-impala |
| 11228-116-D | 1969 Plymouth Road Runner 440 "Flowtech" | Plymouth | 1:64 | M2-11228-116-D | https://modelmatic.uk/products/m2-drivers-116-1969-plymouth-road-runner-440-flowtech |
| 11228-116-C | 1968 Mercury Cougar R-Code | Mercury | 1:64 | M2-11228-116-C | https://modelmatic.uk/products/m2-drivers-116-1968-mercury-cougar-r-code |
| 11228-116-B | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-11228-116-B | https://modelmatic.uk/products/m2-drivers-116-1967-chevrolet-nova-ss |
| 11228-116-A | 1959 Chevrolet Corvette XP-86 | Chevrolet | 1:64 | M2-11228-116-A | https://modelmatic.uk/products/m2-drivers-116-1959-chevrolet-corvette-xp-86 |
| 36000-81-C | M2 Auto-Haulers 81, 1976 GMC Sierra 3500 Custom & 1976 GMC Sierra Grande 15 Custom | GMC | 1:64 | M2-36000-81-C | https://modelmatic.uk/products/m2-auto-haulers-81-1976-gmc-sierra-3500-custom-1976-gmc-sierra-grande-15-custom |
| 36000-81-B | M2 Auto-Haulers 81, 1978 Dodge Custom 100 Warlock & 1944 Jeep MB | Dodge | 1:64 | M2-36000-81-B | https://modelmatic.uk/products/m2-auto-haulers-81-1978-dodge-custom-100-warlock-1944-jeep-mb |
| 36000-81-A | M2 Auto-Haulers 81, 1960 VW Single Cab Truck, 1960 VW Single Cab Truck w/Canvas Top, & 1960 VW Single Cab Tow Truck "Mooneyes" | Volkswagen | 1:64 | M2-36000-81-A | https://modelmatic.uk/products/m2-auto-haulers-81-1960-vw-single-cab-truck-1960-vw-single-cab-truck-w-canvas-top-1960-vw-single-cab-tow-truck-mooneyes |
| 36000-80-B | M2 Auto-Haulers 80, 1966 Ford C-950 Truck & 1966 Ford Mustang Fastback 2+2 | Ford | 1:64 | M2-36000-80-B | https://modelmatic.uk/products/m2-auto-haulers-80-1966-ford-c-950-truck-1966-ford-mustang-fastback-2-2 |
| 36000-80-A | M2 Auto-Haulers 80, 1957 Chevrolet Bel Air Custom | Chevrolet | 1:64 | M2-36000-80-A | https://modelmatic.uk/products/m2-auto-haulers-80-1957-chevrolet-bel-air-custom |
| 36000-79-C | M2 Auto-Haulers 79, 1971 Chevrolet Van G10 4X4 & 1976 Chevrolet Scottsdale Chevy Sport 4X4 | Chevrolet | 1:64 | M2-36000-79-C | https://modelmatic.uk/products/m2-auto-haulers-79-1971-chevrolet-van-g10-4x4-1976-chevrolet-scottsdale-chevy-sport-4x4 |
| 36000-79-A | M2 Auto-Haulers 79, 1964 Dodge A100 Panel Van & 1969 Dodge Dart Swinger 340 | Dodge | 1:64 | M2-36000-79-A | https://modelmatic.uk/products/m2-auto-haulers-79-1964-dodge-a100-panel-van-1969-dodge-dart-swinger-340 |
| 36000-78-C | M2 Auto-Haulers 78, 1974 Dodge Truck & 1971 Dodge Challenger Funny Car "Mooneyes" | Dodge | 1:64 | M2-36000-78-C | https://modelmatic.uk/products/m2-auto-haulers-78-1974-dodge-truck-1971-dodge-challenger-funny-car-mooneyes |
| 36000-78-B | M2 Auto-Haulers 78, 1956 Ford COE & 1932 Ford Roadster | Ford | 1:64 | M2-36000-78-B | https://modelmatic.uk/products/m2-auto-haulers-78-1956-ford-coe-1932-ford-roadster |
| 36000-78-A | M2 Auto-Haulers 78, 1975 Chevrolet Silverado 30 4X4 & 1973 Chevrolet Silverado 30 | Chevrolet | 1:64 | M2-36000-78-A | https://modelmatic.uk/products/m2-auto-haulers-78-1975-chevrolet-silverado-30-4x4-1973-chevrolet-silverado-30 |
| 36000-77-B | M2 Auto-Haulers 77, 1973 GMC Sierra 3500 & 1975 GMC Sierra Grande 15 | GMC | 1:64 | M2-36000-77-B | https://modelmatic.uk/products/m2-auto-haulers-77-1973-gmc-sierra-3500-1975-gmc-sierra-grande-15 |
| 36000-77-A | M2 Auto-Haulers 77, 1966 Ford C-950 Truck & 1972 Ford F-250 4x4 Truck | Ford | 1:64 | M2-36000-77-A | https://modelmatic.uk/products/m2-auto-haulers-77-1966-ford-c-950-truck-1972-ford-f-250-4x4-truck |
| 40300-126A | 1956 Ford F-100, Shell Oil | Ford | 1:24 | M2-124-40300-126A | https://modelmatic.uk/products/1-24-1956-ford-f-101 |
| 40300-125A | 1958 Chevrolet Apache Cameo, Mooneyes | Chevrolet | 1:24 | M2-124-40300-125A | https://modelmatic.uk/products/1-24-1958-chevrolet-apache-cameo-1 |
| 40300-123B | 1973 Chevrolet Cheyenne 10 | Chevrolet | 1:24 | M2-124-40300-123B | https://modelmatic.uk/products/1-24-1973-chevrolet-cheyenne-15 |
| 39100-HS04 | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-39100-HS04 | https://modelmatic.uk/products/1959-cadillac-series-62-39100-hs04 |
| 31500-HS47 | 1973 Chevrolet Van G10 | Chevrolet | 1:64 | M2-31500-HS47 | https://modelmatic.uk/products/1973-chevrolet-van-g10-31500-hs47 |
| 32500-91-A | 1953 Ford Crestline Victoria | Ford | 1:64 | M2-32500-91-A | https://modelmatic.uk/products/1953-ford-crestline-victoria-3 |
| 32500-89-F | 1974 Chevrolet K5 Blazer | Chevrolet | 1:64 | M2-32500-89-F | https://modelmatic.uk/products/1974-chevrolet-k5-blazer-4 |
| 32500-89-E | 1973 GMC Jimmy Sierra 4x4 | GMC | 1:64 | M2-32500-89-E | https://modelmatic.uk/products/1973-gmc-jimmy-sierra-4x4 |
| 32500-89-D | 1972 Dodge Adventurer S.E. | Dodge | 1:64 | M2-32500-89-D | https://modelmatic.uk/products/1972-dodge-adventurer-s-e |
| 32500-89-C | 1967 Mercury M-100 Custom Cab | Mercury | 1:64 | M2-32500-89-C | https://modelmatic.uk/products/1967-mercury-m-100-custom-cab |
| 32500-89-B | 1966 Dodge L600 Tow Truck | Dodge | 1:64 | M2-32500-89-B | https://modelmatic.uk/products/1966-dodge-l600-tow-truck-3 |
| 32500-89-A | 1961 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-89-A | https://modelmatic.uk/products/1961-vw-double-cab-truck-usa-model-3 |
| 32500-88-F | 1955 Dodge Royal Lancer | Dodge | 1:64 | M2-32500-88-F | https://modelmatic.uk/products/1955-dodge-royal-lancer-3 |
| 32500-88-E | 1987 Buick REGAL Limited | Buick | 1:64 | M2-32500-88-E | https://modelmatic.uk/products/1987-buick-regal-limited |
| 32500-88-D | 1973 Chevrolet Cheyenne Super 10 | Chevrolet | 1:64 | M2-32500-88-D | https://modelmatic.uk/products/1973-chevrolet-cheyenne-super-12 |
| 32500-88-C | 1968 Plymouth Barracuda HEMI Super Stock | Plymouth | 1:64 | M2-32500-88-C | https://modelmatic.uk/products/1968-plymouth-barracuda-hemi-super-stock-3 |
| 32500-88-B | 1956 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32500-88-B | https://modelmatic.uk/products/1956-vw-beetle-deluxe-u-s-a-model-1 |
| 32500-88-A | 1932 Ford Roadster | Ford | 1:64 | M2-32500-88-A | https://modelmatic.uk/products/1932-ford-roadster-1 |
| 32500-87-F | 1972 Ford F-250 Custom 4x4 | Ford | 1:64 | M2-32500-87-F | https://modelmatic.uk/products/1972-ford-f-250-custom-4x4-1 |
| 32500-87-E | 1974 Chevrolet K5 Blazer | Chevrolet | 1:64 | M2-32500-87-E | https://modelmatic.uk/products/1974-chevrolet-k5-blazer-3 |
| 32500-87-D | 1971 Dodge Challenger Funny Car, Pennzoil | Dodge | 1:64 | M2-32500-87-D | https://modelmatic.uk/products/1971-dodge-challenger-funny-car-1 |
| 32500-87-C | 1968 Mercury Cougar 390 | Mercury | 1:64 | M2-32500-87-C | https://modelmatic.uk/products/1968-mercury-cougar-392 |
| 32500-87-B | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-32500-87-B | https://modelmatic.uk/products/1966-chevrolet-corvette-441 |
| 32500-87-A | 1941 Willys Coupe | Other | 1:64 | M2-32500-87-A | https://modelmatic.uk/products/1941-willys-coupe-3 |
| 32500-86-F | 1987 Buick REGAL T Type | Buick | 1:64 | M2-32500-86-F | https://modelmatic.uk/products/1987-buick-regal-t-type |
| 32500-86-E | 1971 Dodge Charger Super Bee | Dodge | 1:64 | M2-32500-86-E | https://modelmatic.uk/products/1971-dodge-charger-super-bee-3 |
| 32500-86-D | 1969 Ford Mustang Funny Car | Ford | 1:64 | M2-32500-86-D | https://modelmatic.uk/products/1969-ford-mustang-funny-car |
| 32500-86-C | 1968 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-32500-86-C | https://modelmatic.uk/products/1968-chevrolet-camaro-z-28-rs |
| 32500-86-B | 1965 Ford Econoline Truck, Hurst | Ford | 1:64 | M2-32500-86-B | https://modelmatic.uk/products/1965-ford-econoline-truck-hurst |
| 32500-86-A | 1960 VW Double Cab Truck USA Model, Pan Am | Volkswagen | 1:64 | M2-32500-86-A | https://modelmatic.uk/products/1960-vw-double-cab-truck-usa-model-pan-am |
| 82161-27-F | 1969 Pontiac GTO Judge | Pontiac | 1:64 | M2-82161-27-F | https://modelmatic.uk/products/1969-pontiac-gto-judge-13 |
| 82161-27-E | 1970 Chevrolet El Camino SS 454 "Mooneyes" | Chevrolet | 1:64 | M2-82161-27-E | https://modelmatic.uk/products/1970-chevrolet-el-camino-ss-456 |
| 82161-27-D | 1971 Plymouth Cuda | Plymouth | 1:64 | M2-82161-27-D | https://modelmatic.uk/products/1971-plymouth-cuda-3 |
| 82161-27-C | 1967 Shelby G.T. 500 | Shelby | 1:64 | M2-82161-27-C | https://modelmatic.uk/products/1967-shelby-g-t-511 |
| 82161-27-B | 1958 Plymouth Fury | Plymouth | 1:64 | M2-82161-27-B | https://modelmatic.uk/products/1958-plymouth-fury-7 |
| 82161-27-A | 1957 Chevrolet 150 | Chevrolet | 1:64 | M2-82161-27-A | https://modelmatic.uk/products/1957-chevrolet-152 |
| 36000-70-C | 1974 Dodge Truck & 1971 Dodge Challenger Funny Car | Dodge | 1:64 | M2-36000-70-C | https://modelmatic.uk/products/1974-dodge-truck-1971-dodge-challenger-funny-car |
| 36000-70-B | 1969 Ford F-350 & Foose Coupe | Ford | 1:64 | M2-36000-70-B | https://modelmatic.uk/products/1969-ford-f-350-foose-coupe |
| 36000-70-A | 1971 Chevrolet Van G10 4X4 & 1976 Chevrolet Scottsdale Chevy Sport 4X4 | Chevrolet | 1:64 | M2-36000-70-A | https://modelmatic.uk/products/1971-chevrolet-van-g10-4x4-1976-chevrolet-scottsdale-chevy-sport-4x4 |
| 32600-81-F | 1976 GMC Sierra Grande 15, Custom | GMC | 1:64 | M2-32600-81-F | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-custom-2 |
| 32600-81-E | 1976 Dodge Adventurer 150, Custom | Dodge | 1:64 | M2-32600-81-E | https://modelmatic.uk/products/1976-dodge-adventurer-150-custom-1 |
| 32600-81-D | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-32600-81-D | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-25 |
| 32600-81-C | 1969 Chevrolet Camaro Z/28 Funny Car, Edelbrock | Chevrolet | 1:64 | M2-32600-81-C | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-funny-car-2 |
| 32600-81-B | 1966 Ford Mustang Gasser | Ford | 1:64 | M2-32600-81-B | https://modelmatic.uk/products/1966-ford-mustang-gasser-2 |
| 32600-81-A | 1965 Ford Econoline Truck, Shell Oil | Ford | 1:64 | M2-32600-81-A | https://modelmatic.uk/products/1965-ford-econoline-truck-4 |
| 32600-80-F | 1970 Chevrolet Chevelle SS 454 | Chevrolet | 1:64 | M2-32600-80-F | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss-460 |
| 32600-80-E | 1972 Ford F-250 Custom 4X4 | Ford | 1:64 | M2-32600-80-E | https://modelmatic.uk/products/1972-ford-f-250-custom-4x4-2 |
| 32600-80-D | 1969 Plymouth Road Runner HEMI | Plymouth | 1:64 | M2-32600-80-D | https://modelmatic.uk/products/1969-plymouth-road-runner-hemi-6 |
| 32600-80-C | 1969 Chevrolet Camaro COPO, Flowmaster | Chevrolet | 1:64 | M2-32600-80-C | https://modelmatic.uk/products/1969-chevrolet-camaro-copo-1 |
| 32600-80-B | 1963 Ford Econoline Delivery Van, Maui & Sons | Ford | 1:64 | M2-32600-80-B | https://modelmatic.uk/products/1963-ford-econoline-delivery-van |
| 32600-80-A | 1955 Dodge Royal Lancer | Dodge | 1:64 | M2-32600-80-A | https://modelmatic.uk/products/1955-dodge-royal-lancer-4 |
| 32600-79-F | 1971 Dodge Charger SE 383 | Dodge | 1:64 | M2-32600-79-F | https://modelmatic.uk/products/1971-dodge-charger-se-385 |
| 32600-79-E | 1969 Ford F-100 Ranger Truck | Ford | 1:64 | M2-32600-79-E | https://modelmatic.uk/products/1969-ford-f-100-ranger-truck-4 |
| 32600-79-D | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-32600-79-D | https://modelmatic.uk/products/1967-chevrolet-nova-ss-13 |
| 32600-79-C | 1964 Dodge A100 Panel Van, Pan Am | Dodge | 1:64 | M2-32600-79-C | https://modelmatic.uk/products/1964-dodge-a100-panel-van-3 |
| 32600-79-B | 1957 Chevrolet Bel Air Gasser | Chevrolet | 1:64 | M2-32600-79-B | https://modelmatic.uk/products/1957-chevrolet-bel-air-gasser-3 |
| 32600-79-A | 1953 VW Beetle Deluxe U.S.A. Model, Hurst | Volkswagen | 1:64 | M2-32600-79-A | https://modelmatic.uk/products/1953-vw-beetle-deluxe-u-s-a-model-4 |
| 32600-78-F | 1992 Chevrolet C1500 SS 454 | Chevrolet | 1:64 | M2-32600-78-F | https://modelmatic.uk/products/1992-chevrolet-c1500-ss-454 |
| 32600-78-E | 1971 Chevrolet Van G10 | Chevrolet | 1:64 | M2-32600-78-E | https://modelmatic.uk/products/1971-chevrolet-van-g10-1 |
| 32600-78-D | 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-32600-78-D | https://modelmatic.uk/products/1970-ford-mustang-boss-312 |
| 32600-78-C | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-32600-78-C | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-17 |
| 32600-78-B | 1958 Plymouth Belvedere | Plymouth | 1:64 | M2-32600-78-B | https://modelmatic.uk/products/1958-plymouth-belvedere-8 |
| 32600-78-A | 1941 Willys Coupe | Other | 1:64 | M2-32600-78-A | https://modelmatic.uk/products/1941-willys-coupe-4 |
| 32600-77-F | 1976 GMC Sierra Grande 15 4x4 | GMC | 1:64 | M2-32600-77-F | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-4x4-4 |
| 32600-77-E | 1971 Dodge Charger Super Bee | Dodge | 1:64 | M2-32600-77-E | https://modelmatic.uk/products/1971-dodge-charger-super-bee-4 |
| 32600-77-D | 1970 Ford Torino Cobra | Ford | 1:64 | M2-32600-77-D | https://modelmatic.uk/products/1970-ford-torino-cobra-11 |
| 32600-77-C | 1970 Chevrolet Chevelle SS 396 | Chevrolet | 1:64 | M2-32600-77-C | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss-398 |
| 32600-77-B | 1960 VW Single Cab Truck | Volkswagen | 1:64 | M2-32600-77-B | https://modelmatic.uk/products/1960-vw-single-cab-truck-2 |
| 32600-77-A | 1954 Mercury Sun Valley | Mercury | 1:64 | M2-32600-77-A | https://modelmatic.uk/products/1954-mercury-sun-valley-5 |
| 32600-76-F | 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-32600-76-F | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-9 |
| 32600-76-E | 1970 Ford Mustang Mach 1 351 | Ford | 1:64 | M2-32600-76-E | https://modelmatic.uk/products/1970-ford-mustang-mach-1-357 |
| 32600-76-D | 1966 Chrysler 300F | Chrysler | 1:64 | M2-32600-76-D | https://modelmatic.uk/products/1966-chrysler-300f |
| 32600-76-C | 1964 Dodge A100 Camper Van | Dodge | 1:64 | M2-32600-76-C | https://modelmatic.uk/products/1964-dodge-a100-camper-van-1 |
| 32600-76-B | 1953 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32600-76-B | https://modelmatic.uk/products/1953-vw-beetle-deluxe-u-s-a-model-3 |
| 32600-76-A | 1950 Studebaker 2R Truck | Other | 1:64 | M2-32600-76-A | https://modelmatic.uk/products/1950-studebaker-2r-truck-7 |
| 32600-75-F | 1976 GMC Sierra Grande 15 | GMC | 1:64 | M2-32600-75-F | https://modelmatic.uk/products/1976-gmc-sierra-grande-15 |
| 32600-75-E | 1971 Dodge Challenger Funny Car | Dodge | 1:64 | M2-32600-75-E | https://modelmatic.uk/products/1971-dodge-challenger-funny-car-2 |
| 32600-75-D | 1970 Oldsmobile Cutlass 442 W-30 | Oldsmobile | 1:64 | M2-32600-75-D | https://modelmatic.uk/products/1970-oldsmobile-cutlass-442-w-37 |
| 32600-75-C | 1966 Ford Mustang 2+2 | Ford | 1:64 | M2-32600-75-C | https://modelmatic.uk/products/1966-ford-mustang-2-3 |
| 32600-75-B | 1966 Chevrolet Corvette 327 | Chevrolet | 1:64 | M2-32600-75-B | https://modelmatic.uk/products/1966-chevrolet-corvette-328 |
| 32600-75-A | 1965 Ford Falcon Club Wagon | Ford | 1:64 | M2-32600-75-A | https://modelmatic.uk/products/1965-ford-falcon-club-wagon-5 |
| 32500-91-F | 1976 Ford Bronco | Ford | 1:64 | M2-32500-91-F | https://modelmatic.uk/products/1976-ford-bronco-3 |
| 32500-91-E | 1959 GMC Fleet Option Truck, Shell Oil | GMC | 1:64 | M2-32500-91-E | https://modelmatic.uk/products/1959-gmc-fleet-option-truck-1 |
| 32500-91-D | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32500-91-D | https://modelmatic.uk/products/1959-cadillac-series-72 |
| 32500-91-C | 1957 Dodge Custom Royal Lancer D500 | Dodge | 1:64 | M2-32500-91-C | https://modelmatic.uk/products/1957-dodge-custom-royal-lancer-d500-3 |
| 32500-91-B | 1954 Buick Skylark | Buick | 1:64 | M2-32500-91-B | https://modelmatic.uk/products/1954-buick-skylark-2 |
| 40300-119B | 1973 Chevrolet Cheyenne 10 | Chevrolet | 1:24 | M2-124-40300-119B | https://modelmatic.uk/products/1-24-1973-chevrolet-cheyenne-14 |
| 40300-119A | 1960 VW Delivery Van | Volkswagen | 1:24 | M2-124-40300-119A | https://modelmatic.uk/products/1-24-1960-vw-delivery-van-1 |
| 40300-118B | 1970 Ford Mustang BOSS 302 | Ford | 1:24 | M2-124-40300-118B | https://modelmatic.uk/products/1-24-1970-ford-mustang-boss-303 |
| 40300-118A | 1958 Chevrolet Apache Cameo | Chevrolet | 1:24 | M2-124-40300-118A | https://modelmatic.uk/products/1-24-1958-chevrolet-apache-cameo |
| 40300-114B | 1970 Datsun 510 | Datsun | 1:24 | M2-124-40300-114B | https://modelmatic.uk/products/1-24-1970-datsun-510 |
| 40300-114A | 1966 Ford Mustang fastback 2+2 | Ford | 1:24 | M2-124-40300-114A | https://modelmatic.uk/products/1-24-1966-ford-mustang-fastback-2-2 |
| 34001-12-C | M2 Auto-Wheels 12, 1970 Ford Mustang BOSS 429 "Holley" | Ford | 1:64 | M2-34001-12-C | https://modelmatic.uk/products/1970-ford-mustang-boss-434 |
| 34001-12-B | M2 Auto-Wheels 12, 1971 Plymouth HEMI Cuda "Holley" | Plymouth | 1:64 | M2-34001-12-B | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-24 |
| 34001-12-A | M2 Auto-Wheels 12, 1969 Chevrolet Camaro SS/RS 396 "NHRA" | Chevrolet | 1:64 | M2-34001-12-A | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-404 |
| 33000-27-C | 1968 Chevrolet Camaro SS 350 (Release 27) | Chevrolet | 1:64 | M2-33000-27-C | https://modelmatic.uk/products/1968-chevrolet-camaro-ss-350-release-27 |
| 33000-27-B | 1966 Ford Bronco (Release 27) | Ford | 1:64 | M2-33000-27-B | https://modelmatic.uk/products/1966-ford-bronco-release-27 |
| 33000-27-A | 1964 Dodge A100 Panel Van (Release 27) | Dodge | 1:64 | M2-33000-27-A | https://modelmatic.uk/products/1964-dodge-a100-panel-van-release-27 |
| 33000-26-C | 1987 Ford Mustang GT, Custom (Release 26) | Ford | 1:64 | M2-33000-26-C | https://modelmatic.uk/products/1987-ford-mustang-gt-custom-release-26 |
| 33000-26-B | 1978 Dodge Adventurer 150 (Release 26) | Dodge | 1:64 | M2-33000-26-B | https://modelmatic.uk/products/1978-dodge-adventurer-150-release-26 |
| 33000-26-A | 1953 VW Beetle Deluxe Model, Mooneyes (Release 26) | Volkswagen | 1:64 | M2-33000-26-A | https://modelmatic.uk/products/1953-vw-beetle-deluxe-model-release-26 |
| 36000-76-B | 1968 Chevrolet C60 Truck & 1958 Chevrolet Apache Stepside | Chevrolet | 1:64 | M2-36000-76-B | https://modelmatic.uk/products/1968-chevrolet-c60-truck-1958-chevrolet-apache-stepside |
| 36000-76-A | 1966 Dodge L600 COE & 1971 Dodge Challenger Funny Car, NOS | Dodge | 1:64 | M2-36000-76-A | https://modelmatic.uk/products/1966-dodge-l600-coe-1971-dodge-challenger-funny-car-1 |
| 36000-75-C | 1998 GMC Sierra 1500 4X4 & 1973 GMC Jimmy Sierra 4X4 | GMC | 1:64 | M2-36000-75-C | https://modelmatic.uk/products/1998-gmc-sierra-1500-4x4-1973-gmc-jimmy-sierra-4x4 |
| 36000-75-B | 1970 Ford C-950 & 1970 Ford Mustang BOSS 429 | Ford | 1:64 | M2-36000-75-B | https://modelmatic.uk/products/1970-ford-c-950-1970-ford-mustang-boss-430 |
| 36000-75-A | 1957 Dodge 700 COE & 1970 Dodge Super Bee HEMI | Dodge | 1:64 | M2-36000-75-A | https://modelmatic.uk/products/1957-dodge-700-coe-1970-dodge-super-bee-hemi |
| 36000-74-C | 1968 Dodge L600 COE & 1968 Dodge GTS 340 | Dodge | 1:64 | M2-36000-74-C | https://modelmatic.uk/products/1968-dodge-l600-coe-1968-dodge-gts-340 |
| 36000-74-B | 1958 Chevrolet LCF & 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-36000-74-B | https://modelmatic.uk/products/1958-chevrolet-lcf-1958-chevrolet-impala |
| 36000-74-A | 1956 Mercury M-600 COE & 1949 Mercury Custom | Mercury | 1:64 | M2-36000-74-A | https://modelmatic.uk/products/1956-mercury-m-600-coe-1949-mercury-custom |
| 36000-73-C | 1977 Chevrolet Cheyenne Super 30 & 1973 Chevrolet Truck | Chevrolet | 1:64 | M2-36000-73-C | https://modelmatic.uk/products/1977-chevrolet-cheyenne-super-30-1973-chevrolet-truck |
| 36000-73-B | 1964 Dodge A100 Panel Van & 1944 Jeep MB, SPAM | Dodge | 1:64 | M2-36000-73-B | https://modelmatic.uk/products/1964-dodge-a100-panel-van-1944-jeep-mb |
| 36000-73-A | 1956 Mercury M-100 Truck & 1949 Mercury Custom | Mercury | 1:64 | M2-36000-73-A | https://modelmatic.uk/products/1956-mercury-m-100-truck-1949-mercury-custom |
| 36000-72-C | 1973 Chevrolet Cheyenne Super 30 & 1975 GMC Sierra Grande 15 | Chevrolet | 1:64 | M2-36000-72-C | https://modelmatic.uk/products/1973-chevrolet-cheyenne-super-30-1975-gmc-sierra-grande-15 |
| 36000-72-B | 1969 Ford F-100 Ranger Truck & 1971 Ford Bronco | Ford | 1:64 | M2-36000-72-B | https://modelmatic.uk/products/1969-ford-f-100-ranger-truck-1971-ford-bronco |
| 36000-72-A | 1966 Dodge L600 COE & 1971 Dodge Challenger Funny Car | Dodge | 1:64 | M2-36000-72-A | https://modelmatic.uk/products/1966-dodge-l600-coe-1971-dodge-challenger-funny-car |
| 37000-71-C | 1988 GMC Sierra 1500 | GMC | 1:64 | M2-37000-71-C | https://modelmatic.uk/products/1988-gmc-sierra-1502 |
| 37000-71-B | 1968 Shelby G.T.500KR | Shelby | 1:64 | M2-37000-71-B | https://modelmatic.uk/products/1968-shelby-g-t-500kr-6 |
| 37000-71-A | 1959 VW Double Cab Truck USA Model, EMPI | Volkswagen | 1:64 | M2-37000-71-A | https://modelmatic.uk/products/1959-vw-double-cab-truck-usa-model-empi |
| 37000-70-C | 1965 Ford Econoline Delivery Van, Quaker State | Ford | 1:64 | M2-37000-70-C | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-quaker-state |
| 37000-70-B | 1969 Chevrolet Camaro RS/SS, Edelbrock | Chevrolet | 1:64 | M2-37000-70-B | https://modelmatic.uk/products/1969-chevrolet-camaro-rs-ss-edelbrock |
| 37000-70-A | 1941 Willys Coupe Gasser | Other | 1:64 | M2-37000-70-A | https://modelmatic.uk/products/1941-willys-coupe-gasser-4 |
| 37000-69-C | 1988 Ford Mustang GT | Ford | 1:64 | M2-37000-69-C | https://modelmatic.uk/products/1988-ford-mustang-gt-9 |
| 37000-69-B | 1976 GMC Sierra Grande 15 Desert Fox | GMC | 1:64 | M2-37000-69-B | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-desert-fox-2 |
| 37000-69-A | 1967 Chevrolet Camaro SS/RS 396 | Chevrolet | 1:64 | M2-37000-69-A | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-rs-399 |
| 37000-68-C | 1967 Dodge A100 Panel Van, Shell Oil | Dodge | 1:64 | M2-37000-68-C | https://modelmatic.uk/products/1967-dodge-a100-panel-van-shell-oil |
| 37000-68-B | 1956 Ford F-100 Tow Truck | Ford | 1:64 | M2-37000-68-B | https://modelmatic.uk/products/1956-ford-f-100-tow-truck-3 |
| 37000-68-A | 1954 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-37000-68-A | https://modelmatic.uk/products/1954-chevrolet-3100-truck-8 |
| 37000-67-C | 1974 Chevrolet K5 Blazer | Chevrolet | 1:64 | M2-37000-67-C | https://modelmatic.uk/products/1974-chevrolet-k5-blazer-2 |
| 37000-67-B | 1969 Ford F-100 Ranger 4x4 | Ford | 1:64 | M2-37000-67-B | https://modelmatic.uk/products/1969-ford-f-100-ranger-4x4-3 |
| 37000-67-A | 1966 Dodge Charger Gasser | Dodge | 1:64 | M2-37000-67-A | https://modelmatic.uk/products/1966-dodge-charger-gasser-5 |
| 37000-66-C | 1971 Plymouth Cuda | Plymouth | 1:64 | M2-37000-66-C | https://modelmatic.uk/products/1971-plymouth-cuda-2 |
| 37000-66-B | 1970 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-37000-66-B | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-10 |
| 37000-66-A | 1968 Shelby G.T500KR | Shelby | 1:64 | M2-37000-66-A | https://modelmatic.uk/products/1968-shelby-g-t500kr |
| 37000-65-C | 1988 Ford Mustang GT | Ford | 1:64 | M2-37000-65-C | https://modelmatic.uk/products/1988-ford-mustang-gt-8 |
| 37000-65-B | 1978 Dodge Adventurer 150 | Dodge | 1:64 | M2-37000-65-B | https://modelmatic.uk/products/1978-dodge-adventurer-150 |
| 37000-65-A | 1955 Chevrolet Bel Air | Chevrolet | 1:64 | M2-37000-65-A | https://modelmatic.uk/products/1955-chevrolet-bel-air-9 |
| 11228-112-D | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-11228-112-D | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-23 |
| 11228-112-C | 1969 Dodge Charger Daytona HEMI "Flowtech" | Dodge | 1:64 | M2-11228-112-C | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-flowtech |
| 11228-112-B | 1966 Ford Mustang Fastback 2+2 "Hurst" | Ford | 1:64 | M2-11228-112-B | https://modelmatic.uk/products/1966-ford-mustang-fastback-2-2-hurst |
| 11228-112-A | 1958 Chevrolet Apache Stepside "Maui & Sons" | Chevrolet | 1:64 | M2-11228-112-A | https://modelmatic.uk/products/1958-chevrolet-apache-stepside-maui-sons |
| 11228-115-D | Belly Tanker, Edelbrock | Other | 1:64 | M2-11228-115-D | https://modelmatic.uk/products/belly-tanker-1 |
| 11228-115-C | 1971 Chevrolet Camaro SS 350 | Chevrolet | 1:64 | M2-11228-115-C | https://modelmatic.uk/products/1971-chevrolet-camaro-ss-350 |
| 11228-115-B | 1968 Ford Mustang GT 390 | Ford | 1:64 | M2-11228-115-B | https://modelmatic.uk/products/1968-ford-mustang-gt-396 |
| 11228-115-A | 1949 Mercury Custom | Mercury | 1:64 | M2-11228-115-A | https://modelmatic.uk/products/1949-mercury-custom-11 |
| 11228-111-D | 1970 Ford Mustang Grabber | Ford | 1:64 | M2-11228-111-D | https://modelmatic.uk/products/1970-ford-mustang-grabber |
| 11228-111-C | 1969 Dodge Dart Swinger 340 | Dodge | 1:64 | M2-11228-111-C | https://modelmatic.uk/products/1969-dodge-dart-swinger-341 |
| 11228-111-B | 1969 Chevrolet Camaro RS | Chevrolet | 1:64 | M2-11228-111-B | https://modelmatic.uk/products/1969-chevrolet-camaro-rs |
| 11228-111-A | 1959 Chevrolet Corvette XP-86 | Chevrolet | 1:64 | M2-11228-111-A | https://modelmatic.uk/products/1959-chevrolet-corvette-xp-89 |
| 11228-110-D | 1970 Chevrolet Camaro Z/28 RS "Shell Oil" | Chevrolet | 1:64 | M2-11228-110-D | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-9 |
| 11228-110-C | 1968 Pontiac Firebird 400 H.O | Pontiac | 1:64 | M2-11228-110-C | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-9 |
| 11228-110-B | 1966 Shelby G.T. 350 | Shelby | 1:64 | M2-11228-110-B | https://modelmatic.uk/products/1966-shelby-g-t-352 |
| 11228-110-A | 1966 Dodge Charger HEMI "Turtle Wax" | Dodge | 1:64 | M2-11228-110-A | https://modelmatic.uk/products/1966-dodge-charger-hemi-7 |
| 11228-109-D | 1970 Ford Torino GT 429 SCJ | Ford | 1:64 | M2-11228-109-D | https://modelmatic.uk/products/1970-ford-torino-gt-429-scj-6 |
| 11228-109-C | 1958 Mercury Cougar XR-7 | Mercury | 1:64 | M2-11228-109-C | https://modelmatic.uk/products/1958-mercury-cougar-xr-7 |
| 11228-109-B | 1968 Dodge Dart GTS | Dodge | 1:64 | M2-11228-109-B | https://modelmatic.uk/products/1968-dodge-dart-gts |
| 11228-109-A | 1958 GMC 100 Stepside | GMC | 1:64 | M2-11228-109-A | https://modelmatic.uk/products/1958-gmc-100-stepside |
| 11228-108-D | 1969 Dodge Dart Swinger 340 | Dodge | 1:64 | M2-11228-108-D | https://modelmatic.uk/products/1969-dodge-dart-swinger-340 |
| 11228-108-C | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-11228-108-C | https://modelmatic.uk/products/1967-chevrolet-nova-ss-12 |
| 11228-108-B | 1957 Chrysler 300C | Chrysler | 1:64 | M2-11228-108-B | https://modelmatic.uk/products/1957-chrysler-300c-7 |
| 11228-108-A | 1949 Mercury Custom | Mercury | 1:64 | M2-11228-108-A | https://modelmatic.uk/products/1949-mercury-custom-10 |
| 11228-107-D | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-11228-107-D | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-22 |
| 11228-107-C | 1969 Pontiac GTO Judge Prototype | Pontiac | 1:64 | M2-11228-107-C | https://modelmatic.uk/products/1969-pontiac-gto-judge-prototype |
| 11228-107-B | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-11228-107-B | https://modelmatic.uk/products/1966-chevrolet-corvette-440 |
| 11228-107-A | 1956 Ford F-100 Truck | Ford | 1:64 | M2-11228-107-A | https://modelmatic.uk/products/1956-ford-f-100-truck-19 |
| 32600-71-D | 1967 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32600-71-D | https://modelmatic.uk/products/1967-vw-beetle-deluxe-u-s-a-model-8 |
| 32600-71-C | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-32600-71-C | https://modelmatic.uk/products/1966-chevrolet-corvette-439 |
| 32600-71-B | 1963 Ford Econoline Delivery Van, Edelbrock | Ford | 1:64 | M2-32600-71-B | https://modelmatic.uk/products/1963-ford-econoline-delivery-van-edelbrock |
| 32600-71-A | 1957 Chrysler 300C | Chrysler | 1:64 | M2-32600-71-A | https://modelmatic.uk/products/1957-chrysler-300c-6 |
| 82161-26-F | 1970 Mercury Cougar "Eliminator" | Mercury | 1:64 | M2-82161-26-F | https://modelmatic.uk/products/1970-mercury-cougar-eliminator-3 |
| 82161-26-E | 1970 Chevrolet Chevelle SS | Chevrolet | 1:64 | M2-82161-26-E | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss-2 |
| 82161-26-D | 1970 Dodge Challenger R/T 383 | Dodge | 1:64 | M2-82161-26-D | https://modelmatic.uk/products/1970-dodge-challenger-r-t-385 |
| 82161-26-C | 1970 Buick GSX | Buick | 1:64 | M2-82161-26-C | https://modelmatic.uk/products/1970-buick-gsx-3 |
| 82161-26-B | 1969 Dodge Charger Daytona "HEMI" | Dodge | 1:64 | M2-82161-26-B | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-16 |
| 82161-26-A | 1956 Ford F-100 Truck | Ford | 1:64 | M2-82161-26-A | https://modelmatic.uk/products/1956-ford-f-100-truck-18 |
| 33000-25-C | 1979 Chevrolet Silverado, 1979 Chevrolet Silverado Step Side, Edelbrock (Release 25) | Chevrolet | 1:64 | M2-33000-25-C | https://modelmatic.uk/products/1979-chevrolet-silverado-1979-chevrolet-silverado-step-side-edelbrock-release-25 |
| 33000-25-B | 1960 V.W. Delivery Van, 1960 V.W. Delivery Van, Planters (Release 25) | Other | 1:64 | M2-33000-25-B | https://modelmatic.uk/products/1960-v-w-delivery-van-1960-v-w-delivery-van-planters-release-25 |
| 33000-25-A | 1944 Jeep MB, 1944 Willys MB Jeep, Maui & Sons (Release 25) | Jeep | 1:64 | M2-33000-25-A | https://modelmatic.uk/products/1944-jeep-mb-1944-willys-mb-jeep-maui-sons-release-25 |
| 32500-85-F | 1976 Ford Bronco | Ford | 1:64 | M2-32500-85-F | https://modelmatic.uk/products/1976-ford-bronco-2 |
| 32500-85-E | 1973 Chevrolet Cheyenne Super 10 | Chevrolet | 1:64 | M2-32500-85-E | https://modelmatic.uk/products/1973-chevrolet-cheyenne-super-11 |
| 32500-85-D | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32500-85-D | https://modelmatic.uk/products/1959-cadillac-series-71 |
| 32500-85-C | 1955 Chevrolet Bel Air | Chevrolet | 1:64 | M2-32500-85-C | https://modelmatic.uk/products/1955-chevrolet-bel-air-8 |
| 32500-85-B | 1961 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-85-B | https://modelmatic.uk/products/1961-vw-double-cab-truck-usa-model-2 |
| 32500-85-A | 1932 Ford Tudor Sedan | Ford | 1:64 | M2-32500-85-A | https://modelmatic.uk/products/1932-ford-tudor-sedan-1 |
| 32500-84-F | 1998 GMC Sierra 1500 4X4 | GMC | 1:64 | M2-32500-84-F | https://modelmatic.uk/products/1998-gmc-sierra-1500-4x4-1 |
| 32500-84-E | 1971 Chevrolet Van Beauville 10 | Chevrolet | 1:64 | M2-32500-84-E | https://modelmatic.uk/products/1971-chevrolet-van-beauville-11 |
| 32500-84-D | 1970 Ford C-600 | Ford | 1:64 | M2-32500-84-D | https://modelmatic.uk/products/1970-ford-c-604 |
| 32500-84-C | 1960 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-84-C | https://modelmatic.uk/products/1960-vw-double-cab-truck-usa-model-8 |
| 32500-84-B | 1958 GMC Stepside Truck 4X4 | GMC | 1:64 | M2-32500-84-B | https://modelmatic.uk/products/1958-gmc-stepside-truck-4x4 |
| 32500-84-A | 1979 Dodge 150 Power Wagon PICK-M-UP | Dodge | 1:64 | M2-32500-84-A | https://modelmatic.uk/products/1979-dodge-150-power-wagon-pick-m-up |
| 32500-82-F | 1964 Dodge A100 Panel Van | Dodge | 1:64 | M2-32500-82-F | https://modelmatic.uk/products/1964-dodge-a100-panel-van-2 |
| 32500-82-E | 1957 Chevrolet Bel Air Gasser | Chevrolet | 1:64 | M2-32500-82-E | https://modelmatic.uk/products/1957-chevrolet-bel-air-gasser-2 |
| 32500-82-D | 1932 Ford Roadster, Marvel Mystery Oil | Ford | 1:64 | M2-32500-82-D | https://modelmatic.uk/products/1932-ford-roadster-marvel-mystery-oil-1 |
| 32500-82-C | 1976 GMC Sierra Grande 15 Custom, NOS | GMC | 1:64 | M2-32500-82-C | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-custom-nos |
| 32500-82-B | 1970 Datsun 510 | Datsun | 1:64 | M2-32500-82-B | https://modelmatic.uk/products/1970-datsun-518 |
| 32500-82-A | 1968 Ford Mustang, Penzoil | Ford | 1:64 | M2-32500-82-A | https://modelmatic.uk/products/1968-ford-mustang-penzoil |
| 32500-81-F | 1970 Chevrolet C60 Truck, Mr Gasket | Chevrolet | 1:64 | M2-32500-81-F | https://modelmatic.uk/products/1970-chevrolet-c60-truck-mr-gasket-1 |
| 32500-81-E | 1998 GMC Sierra 1500 | GMC | 1:64 | M2-32500-81-E | https://modelmatic.uk/products/1998-gmc-sierra-1500 |
| 32500-81-D | 1969 Dodge Charger Daytona HEMI, MOPAR | Dodge | 1:64 | M2-32500-81-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-mopar-8 |
| 32500-81-C | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32500-81-C | https://modelmatic.uk/products/1959-cadillac-series-70 |
| 32500-81-B | 1958 Chevrolet Impala 348 | Chevrolet | 1:64 | M2-32500-81-B | https://modelmatic.uk/products/1958-chevrolet-impala-348 |
| 32500-81-A | 1956 Ford COE Stake Bed, "Shell" | Ford | 1:64 | M2-32500-81-A | https://modelmatic.uk/products/1956-ford-coe-stake-bed-shell |
| 32500-80-F | 1977 Datsun Pickup | Datsun | 1:64 | M2-32500-80-F | https://modelmatic.uk/products/1977-datsun-pickup-2 |
| 32500-80-E | 1990 Chevrolet C1500 Silverado | Chevrolet | 1:64 | M2-32500-80-E | https://modelmatic.uk/products/1990-chevrolet-c1500-silverado |
| 32500-80-D | 1976 GMC Sierra Grande 15 4x4 | GMC | 1:64 | M2-32500-80-D | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-4x4-3 |
| 32500-80-C | 1974 Dodge W200 Power Wagon | Dodge | 1:64 | M2-32500-80-C | https://modelmatic.uk/products/1974-dodge-w200-power-wagon |
| 32500-80-B | 1964 Ford Econoline Truck, Maui & Sons | Ford | 1:64 | M2-32500-80-B | https://modelmatic.uk/products/1964-ford-econoline-truck-maui-sons |
| 32500-80-A | 1960 VW Single Cab Truck | Volkswagen | 1:64 | M2-32500-80-A | https://modelmatic.uk/products/1960-vw-single-cab-truck-1 |
| 32600-74-F | 1972 Dodge Adventurer 150, Custom | Dodge | 1:64 | M2-32600-74-F | https://modelmatic.uk/products/1972-dodge-adventurer-150-custom |
| 32600-74-E | 1969 Chevrolet Camaro Z/28 Funny Car | Chevrolet | 1:64 | M2-32600-74-E | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-funny-car-1 |
| 32600-74-D | 1968 Mercury Cougar 390 | Mercury | 1:64 | M2-32600-74-D | https://modelmatic.uk/products/1968-mercury-cougar-391 |
| 32600-74-C | 1968 Ford Mustang Fastback 2+2 | Ford | 1:64 | M2-32600-74-C | https://modelmatic.uk/products/1968-ford-mustang-fastback-2-5 |
| 32600-74-B | 1965 Dodge A100 Camper Van | Dodge | 1:64 | M2-32600-74-B | https://modelmatic.uk/products/1965-dodge-a100-camper-van-1 |
| 32600-74-A | 1971 Chevrolet Van G10 | Chevrolet | 1:64 | M2-32600-74-A | https://modelmatic.uk/products/1971-chevrolet-van-g10 |
| 32600-73-F | 1971 Chevrolet Van Beauville 10 | Chevrolet | 1:64 | M2-32600-73-F | https://modelmatic.uk/products/1971-chevrolet-van-beauville-10 |
| 32600-73-E | 1969 Plymouth Barracuda 340 | Plymouth | 1:64 | M2-32600-73-E | https://modelmatic.uk/products/1969-plymouth-barracuda-344 |
| 32600-73-D | 1965 Ford Econoline Truck | Ford | 1:64 | M2-32600-73-D | https://modelmatic.uk/products/1965-ford-econoline-truck-3 |
| 32600-73-C | 1957 Dodge Custom Royal Lancer | Dodge | 1:64 | M2-32600-73-C | https://modelmatic.uk/products/1957-dodge-custom-royal-lancer-1 |
| 32600-73-B | 1950 Oldsmobile 88 | Oldsmobile | 1:64 | M2-32600-73-B | https://modelmatic.uk/products/1950-oldsmobile-91 |
| 32600-73-A | 1932 Ford Three Window Coupe | Ford | 1:64 | M2-32600-73-A | https://modelmatic.uk/products/1932-ford-three-window-coupe-1 |
| 32600-72-F | 1972 Ford F-250 Custom 4x4 | Ford | 1:64 | M2-32600-72-F | https://modelmatic.uk/products/1972-ford-f-250-custom-4x4 |
| 32600-72-E | 1970 Datsun 510, Shell Oil | Datsun | 1:64 | M2-32600-72-E | https://modelmatic.uk/products/1970-datsun-510-shell-oil |
| 32600-72-D | 1967 Chevrolet Camaro SS 350 | Chevrolet | 1:64 | M2-32600-72-D | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-350 |
| 32600-72-C | 1959 VW Double Cab Truck USA Model, Turtle Wax | Volkswagen | 1:64 | M2-32600-72-C | https://modelmatic.uk/products/1959-vw-double-cab-truck-usa-model-turtle-wax |
| 32600-72-B | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32600-72-B | https://modelmatic.uk/products/1959-cadillac-series-69 |
| 32600-72-A | 1957 Chevrolet 150 Handyman Station Wagon | Chevrolet | 1:64 | M2-32600-72-A | https://modelmatic.uk/products/1957-chevrolet-150-handyman-station-wagon-7 |
| 32600-71-F | 1976 GMC Sierra Grande 15 4x4 | GMC | 1:64 | M2-32600-71-F | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-4x4-2 |
| 32600-71-E | 1971 Dodge Super Bee HEMI, Race Pak | Dodge | 1:64 | M2-32600-71-E | https://modelmatic.uk/products/1971-dodge-super-bee-hemi-race-pak |
| 31500-HS45 | 1970 Chevrolet C60 Tow Truck "Shell Oil" | Chevrolet | 1:64 | M2-31500-HS45 | https://modelmatic.uk/products/1970-chevrolet-c60-tow-truck-shell-oil-31500-hs45 |
| 40300-113A | 1970 Ford Mustang "FOOSE Gambler 514" | Ford | 1:24 | M2-124-40300-113A | https://modelmatic.uk/products/1-24-1970-ford-mustang-foose-gambler-514 |
| 37000-64-C | 1967 Chevrolet Camaro SS/RS 396 | Chevrolet | 1:64 | M2-37000-64-C | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-rs-398 |
| 37000-64-B | 1965 Ford Econoline Delivery Van | Ford | 1:64 | M2-37000-64-B | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-9 |
| 37000-64-A | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-37000-64-A | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-14 |
| 37000-61-C | 1954 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-37000-61-C | https://modelmatic.uk/products/1954-chevrolet-3100-truck-7 |
| 37000-61-B | 1976 Dodge Adventurer 150-Custom | Dodge | 1:64 | M2-37000-61-B | https://modelmatic.uk/products/1976-dodge-adventurer-150-custom |
| 37000-61-A | 1968 Shelby G.T. 500KR | Shelby | 1:64 | M2-37000-61-A | https://modelmatic.uk/products/1968-shelby-g-t-500kr-5 |
| 37000-60-C | 1992 Chevrolet C 1500 SS 454 | Chevrolet | 1:64 | M2-37000-60-C | https://modelmatic.uk/products/1992-chevrolet-c-1500-ss-454 |
| 37000-60-B | 1988 Ford Mustang GT, Shell Oil | Ford | 1:64 | M2-37000-60-B | https://modelmatic.uk/products/1988-ford-mustang-gt-shell-oil |
| 37000-60-A | 1970 Datsun 510 | Datsun | 1:64 | M2-37000-60-A | https://modelmatic.uk/products/1970-datsun-517 |
| 37000-59-C | 1966 Dodge Charger Gasser | Dodge | 1:64 | M2-37000-59-C | https://modelmatic.uk/products/1966-dodge-charger-gasser-4 |
| 37000-59-B | 1960 VW Delivery Van | Volkswagen | 1:64 | M2-37000-59-B | https://modelmatic.uk/products/1960-vw-delivery-van-10 |
| 37000-59-A | 1969 Ford Mustang BOSS 429 | Ford | 1:64 | M2-37000-59-A | https://modelmatic.uk/products/1969-ford-mustang-boss-439 |
| 37000-58-C | 1960 VW Delivery Van | Volkswagen | 1:64 | M2-37000-58-C | https://modelmatic.uk/products/1960-vw-delivery-van-9 |
| 37000-58-B | 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-37000-58-B | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-8 |
| 37000-58-A | 1941 Willy’s Coupe | Other | 1:64 | M2-37000-58-A | https://modelmatic.uk/products/1941-willy-s-coupe |
| 36000-71-A | 1970 Ford COE & 1957 Ford Fairlane 500 | Ford | 1:64 | M2-36000-71-A | https://modelmatic.uk/products/1970-ford-coe-1957-ford-fairlane-500 |
| 36000-71-B | 1973 Chevrolet Cheyenne Super 30 & 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-36000-71-B | https://modelmatic.uk/products/1973-chevrolet-cheyenne-super-30-1985-chevrolet-camaro-iroc-z |
| 36000-71-C | 1974 Dodge W200 Power Wagon & 1971 Plymouth HEMI Cuda | Dodge | 1:64 | M2-36000-71-C | https://modelmatic.uk/products/1974-dodge-w200-power-wagon-1971-plymouth-hemi-cuda |
| 36000-67-B | 1973 Chevrolet C30 & 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-36000-67-B | https://modelmatic.uk/products/1973-chevrolet-c30-1957-chevrolet-bel-air |
| 36000-67-C | 1974 Dodge W200 Power Wagon & 1978 Dodge Truck Adventurer 150 | Dodge | 1:64 | M2-36000-67-C | https://modelmatic.uk/products/1974-dodge-w200-power-wagon-1978-dodge-truck-adventurer-150 |
| 11228-106-D | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-11228-106-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-15 |
| 11228-106-C | 1968 Ford Mustang GT 390 | Ford | 1:64 | M2-11228-106-C | https://modelmatic.uk/products/1968-ford-mustang-gt-395 |
| 11228-106-B | 1959 GMC Fleetside Truck | GMC | 1:64 | M2-11228-106-B | https://modelmatic.uk/products/1959-gmc-fleetside-truck |
| 11228-106-A | 1959 Chevrolet Corvette XP-86 | Chevrolet | 1:64 | M2-11228-106-A | https://modelmatic.uk/products/1959-chevrolet-corvette-xp-88 |
| 11228-105-D | Belly Tanker "Shell Oil" | Other | 1:64 | M2-11228-105-D | https://modelmatic.uk/products/belly-tanker |
| 11228-105-C | 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-11228-105-C | https://modelmatic.uk/products/1970-ford-mustang-boss-311 |
| 11228-105-B | 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-11228-105-B | https://modelmatic.uk/products/1958-chevrolet-impala-10 |
| 11228-105-A | 1954 Studebaker 3R Truck | Other | 1:64 | M2-11228-105-A | https://modelmatic.uk/products/1954-studebaker-3r-truck-7 |
| 11228-104-D | 1971 Dodge Charger R/T HEMI "MOPAR" | Dodge | 1:64 | M2-11228-104-D | https://modelmatic.uk/products/1971-dodge-charger-r-t-hemi-mopar-1 |
| 11228-104-C | 1970 Ford Mustang Mach 1 429 | Ford | 1:64 | M2-11228-104-C | https://modelmatic.uk/products/1970-ford-mustang-mach-1-429 |
| 11228-104-B | 1968 Pontiac Firebird 400 H.O. "Mallory" | Pontiac | 1:64 | M2-11228-104-B | https://modelmatic.uk/products/1968-pontiac-firrebird-400-h-o-mallory |
| 11228-104-A | 1958 Chevrolet Apache Step Side Truck "Maui & Sons" | Chevrolet | 1:64 | M2-11228-104-A | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-truck-maui-sons |
| 11228-102-D | 1970 Dodge Super Bee 440 | Dodge | 1:64 | M2-11228-102-D | https://modelmatic.uk/products/1970-dodge-super-bee-441 |
| 11228-102-C | 1970 Ford Mustang BOSS 302 "Purple Hornies" | Ford | 1:64 | M2-11228-102-C | https://modelmatic.uk/products/1970-ford-mustang-boss-302-purple-hornies |
| 11228-102-B | 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-11228-102-B | https://modelmatic.uk/products/1957-chevrolet-bel-air-15 |
| 11228-102-A | 1949 Mercury Custom | Mercury | 1:64 | M2-11228-102-A | https://modelmatic.uk/products/1949-mercury-custom-9 |
| 11228-100-D | 1971 Dodge Charger R/T HEMI "MOPAR" | Dodge | 1:64 | M2-11228-100-D | https://modelmatic.uk/products/1971-dodge-charger-r-t-hemi-mopar |
| 11228-100-C | 1959 Chevrolet Corvette XP-86 | Chevrolet | 1:64 | M2-11228-100-C | https://modelmatic.uk/products/1959-chevrolet-corvette-xp-87 |
| 11228-100-B | 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-11228-100-B | https://modelmatic.uk/products/1957-chevrolet-bel-air-14 |
| 11228-100-A | 1956 Ford F-100 Truck | Ford | 1:64 | M2-11228-100-A | https://modelmatic.uk/products/1956-ford-f-100-truck-17 |
| 11228-98-A | 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-11228-98-A | https://modelmatic.uk/products/1958-chevrolet-impala-9 |
| 11228-97-D | Belly Tanker "Edelbrock" | Other | 1:64 | M2-11228-97-D | https://modelmatic.uk/products/belly-tanker-edelbrock |
| 11228-97-C | 1969 Plymouth Road Runner HEMI | Plymouth | 1:64 | M2-11228-97-C | https://modelmatic.uk/products/1969-plymouth-road-runner-hemi-5 |
| 11228-97-B | 1956 Ford F-100 Truck "Maui & Sons" | Ford | 1:64 | M2-11228-97-B | https://modelmatic.uk/products/1956-ford-f-100-truck-maui-sons-1 |
| 11228-97-A | 1959 Chevrolet Corvette XP-86 | Chevrolet | 1:64 | M2-11228-97-A | https://modelmatic.uk/products/1959-chevrolet-corvette-xp-86 |
| 11228-96-D | 1971 Dodge Charger R/T 440 - 6-Pack | Dodge | 1:64 | M2-11228-96-D | https://modelmatic.uk/products/1971-dodge-charger-r-t-440-6-pack-5 |
| 11228-96-C | 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-11228-96-C | https://modelmatic.uk/products/1970-ford-mustang-boss-310 |
| 11228-96-B | 1968 Pontiac Firebird 400 H.O. | Pontiac | 1:64 | M2-11228-96-B | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-8 |
| 11228-96-A | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-11228-96-A | https://modelmatic.uk/products/1967-chevrolet-nova-ss-11 |
| 37000-57-C | 1974 Chevrolet K5 Blazer | Chevrolet | 1:64 | M2-37000-57-C | https://modelmatic.uk/products/1974-chevrolet-k5-blazer-1 |
| 37000-57-B | 1969 Ford Mustang BOSS 429 | Ford | 1:64 | M2-37000-57-B | https://modelmatic.uk/products/1969-ford-mustang-boss-437 |
| 37000-57-A | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-37000-57-A | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-13 |
| 37000-56-A | 1960 VW Single Cab Truck, Hurst | Volkswagen | 1:64 | M2-37000-56-A | https://modelmatic.uk/products/1960-vw-single-cab-truck-hurst |
| 37000-56-B | 1965 Ford Econoline Delivery Van, Schwinn | Ford | 1:64 | M2-37000-56-B | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-schwinn-1 |
| 37000-56-C | 1988 GMC Sierra 1500 | GMC | 1:64 | M2-37000-56-C | https://modelmatic.uk/products/1988-gmc-sierra-1501 |
| 37000-55-A | 1956 Ford F-100 Truck, Foose Overlord | Ford | 1:64 | M2-37000-55-A | https://modelmatic.uk/products/1956-ford-f-100-truck-foose-overlord-3 |
| 37000-55-B | 1969 Chevrolet Camaro, Foose 69 Camaro | Chevrolet | 1:64 | M2-37000-55-B | https://modelmatic.uk/products/1969-chevrolet-camaro-foose-69-camaro-4 |
| 37000-55-C | 1970 Ford Mustang, Foose Gambler 514 | Ford | 1:64 | M2-37000-55-C | https://modelmatic.uk/products/1970-ford-mustang-foose-gambler-517 |
| 31500-HS44 | 1932 Ford Roadster "Mooneyes" | Ford | 1:64 | M2-31500-HS44 | https://modelmatic.uk/products/1932-ford-roadster-mooneyes-31500-hs44 |
| 32500-79-F | 1973 Chevrolet Cheyenne 10, Pan Am | Chevrolet | 1:64 | M2-32500-79-F | https://modelmatic.uk/products/1973-chevrolet-cheyenne-10-pan-am |
| 32500-79-E | 1972 Ford F250 Explorer 4x4 | Ford | 1:64 | M2-32500-79-E | https://modelmatic.uk/products/1972-ford-f250-explorer-4x4 |
| 32500-79-D | 1969 Chevrolet Camaro Z/28 - Funny Car | Chevrolet | 1:64 | M2-32500-79-D | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-funny-car |
| 32500-79-C | 1966 Dodge Charger Gasser, B&M | Dodge | 1:64 | M2-32500-79-C | https://modelmatic.uk/products/1966-dodge-charger-gasser-b-m-1 |
| 32500-79-B | 1976 Ford Bronco | Ford | 1:64 | M2-32500-79-B | https://modelmatic.uk/products/1976-ford-bronco-1 |
| 32500-79-A | 1957 Chrysler 300 C | Chrysler | 1:64 | M2-32500-79-A | https://modelmatic.uk/products/1957-chrysler-300-c-3 |
| 32500-78-F | 1971 Dodge Challenger Funny Car | Dodge | 1:64 | M2-32500-78-F | https://modelmatic.uk/products/1971-dodge-challenger-funny-car |
| 32500-78-E | 1969 Chevrolet Camaro SS RS 396 | Chevrolet | 1:64 | M2-32500-78-E | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-403 |
| 32500-78-D | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-32500-78-D | https://modelmatic.uk/products/1966-chevrolet-corvette-438 |
| 32500-78-C | 1965 Ford Econoline Delivery Van, Corn Nuts | Ford | 1:64 | M2-32500-78-C | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-corn-nuts |
| 32500-78-B | 1960 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-78-B | https://modelmatic.uk/products/1960-vw-double-cab-truck-usa-model-7 |
| 32500-78-A | 1932 Ford Three Window Coupe | Ford | 1:64 | M2-32500-78-A | https://modelmatic.uk/products/1932-ford-three-window-coupe |
| 32500-77-F | 1998 GMC Sierra 1500 4x4 | GMC | 1:64 | M2-32500-77-F | https://modelmatic.uk/products/1998-gmc-sierra-1500-4x4 |
| 32500-77-E | 1988 Ford Mustang GT | Ford | 1:64 | M2-32500-77-E | https://modelmatic.uk/products/1988-ford-mustang-gt-7 |
| 32500-77-D | 1970 Datsun 510 | Datsun | 1:64 | M2-32500-77-D | https://modelmatic.uk/products/1970-datsun-516 |
| 32500-77-C | 1960 VW Delivery Van, Hurst | Volkswagen | 1:64 | M2-32500-77-C | https://modelmatic.uk/products/1960-vw-delivery-van-hurst |
| 32500-77-B | 1941 Willys Coupe | Other | 1:64 | M2-32500-77-B | https://modelmatic.uk/products/1941-willys-coupe-2 |
| 32500-77-A | 1932 Ford Tudor Sedan | Ford | 1:64 | M2-32500-77-A | https://modelmatic.uk/products/1932-ford-tudor-sedan |
| 32600-70-F | 1975 GMC Sierra Grande 15, SPAM | GMC | 1:64 | M2-32600-70-F | https://modelmatic.uk/products/1975-gmc-sierra-grande-15-spam |
| 32600-70-E | 1970 Nissan Fair Lady Z432, VP Racing | Nissan | 1:64 | M2-32600-70-E | https://modelmatic.uk/products/1970-nissan-fair-lady-z432-vp-racing |
| 32600-70-D | 1968 Ford Mustang | Ford | 1:64 | M2-32600-70-D | https://modelmatic.uk/products/1968-ford-mustang-2 |
| 32600-70-C | 1960 VW Single Cab Truck, EMPI | Volkswagen | 1:64 | M2-32600-70-C | https://modelmatic.uk/products/1960-vw-single-cab-truck-empi |
| 32600-70-B | 1959 GMC Stepside 4x4, Bazooka | GMC | 1:64 | M2-32600-70-B | https://modelmatic.uk/products/1959-gmc-stepside-4x4-bazooka |
| 32600-70-A | 1944 Jeep MB | Jeep | 1:64 | M2-32600-70-A | https://modelmatic.uk/products/1944-jeep-mb-1 |
| 32600-69-F | 1993 Chevrolet Silverado 1500 4x4 | Chevrolet | 1:64 | M2-32600-69-F | https://modelmatic.uk/products/1993-chevrolet-silverado-1500-4x4 |
| 32600-69-E | 1988 Ford Mustang GT | Ford | 1:64 | M2-32600-69-E | https://modelmatic.uk/products/1988-ford-mustang-gt-6 |
| 32600-69-D | 1971 Dodge Charger R/T | Dodge | 1:64 | M2-32600-69-D | https://modelmatic.uk/products/1971-dodge-charger-r-t |
| 32600-69-C | 1969 Pontiac GTO | Pontiac | 1:64 | M2-32600-69-C | https://modelmatic.uk/products/1969-pontiac-gto-10 |
| 32600-69-B | 1968 Mercury Cougar | Mercury | 1:64 | M2-32600-69-B | https://modelmatic.uk/products/1968-mercury-cougar-1 |
| 32600-69-A | 1941 Willys Coupe Gasser | Other | 1:64 | M2-32600-69-A | https://modelmatic.uk/products/1941-willys-coupe-gasser-3 |
| 32600-68-F | 1970 Oldsmobile Cutlass 442 | Oldsmobile | 1:64 | M2-32600-68-F | https://modelmatic.uk/products/1970-oldsmobile-cutlass-444 |
| 32600-68-E | 1969 Dodge Charger Daytona HEMI, Mooneyes | Dodge | 1:64 | M2-32600-68-E | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-mooneyes |
| 32600-68-D | 1968 Chevrolet Camaro SS 350 | Chevrolet | 1:64 | M2-32600-68-D | https://modelmatic.uk/products/1968-chevrolet-camaro-ss-358 |
| 32600-68-C | 1966 Ford Mustang GASSER | Ford | 1:64 | M2-32600-68-C | https://modelmatic.uk/products/1966-ford-mustang-gasser-1 |
| 32600-68-B | 1964 Dodge A100 Panel Van | Dodge | 1:64 | M2-32600-68-B | https://modelmatic.uk/products/1964-dodge-a100-panel-van-1 |
| 32600-68-A | 1932 Ford Roadster | Ford | 1:64 | M2-32600-68-A | https://modelmatic.uk/products/1932-ford-roadster |
| 82161-25-F | 1970 Plymouth Fury | Plymouth | 1:64 | M2-82161-25-F | https://modelmatic.uk/products/1970-plymouth-fury |
| 82161-25-E | 1957 Chevrolet Nomad "Maui & Sons" | Chevrolet | 1:64 | M2-82161-25-E | https://modelmatic.uk/products/1957-chevrolet-nomad-maui-sons |
| 82161-25-D | 1969 Ford Mustang BOSS 429 | Ford | 1:64 | M2-82161-25-D | https://modelmatic.uk/products/1969-ford-mustang-boss-438 |
| 82161-25-C | 1953 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-82161-25-C | https://modelmatic.uk/products/1953-chevrolet-3100-truck-4 |
| 82161-25-B | 1949 Mercury Coupe | Mercury | 1:64 | M2-82161-25-B | https://modelmatic.uk/products/1949-mercury-coupe-4 |
| 82161-25-A | 1971 Plymouth CUDA 440 | Plymouth | 1:64 | M2-82161-25-A | https://modelmatic.uk/products/1971-plymouth-cuda-446 |
| 11228-99-D | Belly Tanker "Mooneyes" | Other | 1:64 | M2-11228-99-D | https://modelmatic.uk/products/belly-tanker-mooneyes |
| 11228-99-C | 1950 Studebaker 2R Truck | Other | 1:64 | M2-11228-99-C | https://modelmatic.uk/products/1950-studebaker-2r-truck-6 |
| 11228-99-B | 1971 Dodge Charger R/T 440-6-Pack | Dodge | 1:64 | M2-11228-99-B | https://modelmatic.uk/products/1971-dodge-charger-r-t-440-6-pack-6 |
| 11228-99-A | 1949 Mercury | Mercury | 1:64 | M2-11228-99-A | https://modelmatic.uk/products/1949-mercury-1 |
| 11228-98-D | 1968 Ford Mustang GT-390 | Ford | 1:64 | M2-11228-98-D | https://modelmatic.uk/products/1968-ford-mustang-gt-394 |
| 11228-98-C | 1966 Dodge Charger | Dodge | 1:64 | M2-11228-98-C | https://modelmatic.uk/products/1966-dodge-charger-2 |
| 11228-98-B | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-11228-98-B | https://modelmatic.uk/products/1966-chevrolet-corvette-437 |
| 36000-66-A | 1964 Ford Econoline Truck, 1932 Ford Tutor Sedan, Maui & Sons | Ford | 1:64 | M2-36000-66-A | https://modelmatic.uk/products/1964-ford-econoline-truck-1932-ford-tutor-sedan-maui-sons |
| 36000-66-B | 1966 Dodge L600 COE, 1971 Plymouth HEMI CUDA, Ramchargers | Dodge | 1:64 | M2-36000-66-B | https://modelmatic.uk/products/1966-dodge-l600-coe-1971-plymouth-hemi-cuda-ramchargers |
| 36000-66-C | 1973 GMC Sierra 3500, 1975 GMC Sierra Grande 15, Pan Am | GMC | 1:64 | M2-36000-66-C | https://modelmatic.uk/products/1973-gmc-sierra-3500-1975-gmc-sierra-grande-15-pan-am |
| 36000-65-A | 1969 Ford F-100 Ranger 4x4, 1968 Ford Mustang GT-390 | Ford | 1:64 | M2-36000-65-A | https://modelmatic.uk/products/1969-ford-f-100-ranger-4x4-1968-ford-mustang-gt-390 |
| 36000-65-B | 1970 Chevrolet C60 Truck, 1970 Chevrolet Chevelle SS 454 | Chevrolet | 1:64 | M2-36000-65-B | https://modelmatic.uk/products/1970-chevrolet-c60-truck-1970-chevrolet-chevelle-ss-454 |
| 36000-65-C | 1959 VW Double Cab Truck USA Model, 1959 VW Double Cab Truck USA Model (x2) | Volkswagen | 1:64 | M2-36000-65-C | https://modelmatic.uk/products/1959-vw-double-cab-truck-usa-model-1959-vw-double-cab-truck-usa-model-x2 |
| 36000-64-A | 1958 Ford F-100 Truck, 1932 Ford Roadster, Eelbrock | Ford | 1:64 | M2-36000-64-A | https://modelmatic.uk/products/1958-ford-f-100-truck-1932-ford-roadster-eelbrock |
| 36000-64-B | 1970 Chevrolet C60 Truck, 1979 Chevrolet Silverado | Chevrolet | 1:64 | M2-36000-64-B | https://modelmatic.uk/products/1970-chevrolet-c60-truck-1979-chevrolet-silverado |
| 36000-64-C | 1970 Dodge L600, 1970 Dodge Super Bee | Dodge | 1:64 | M2-36000-64-C | https://modelmatic.uk/products/1970-dodge-l600-1970-dodge-super-bee-1 |
| 40300-99A | 1956 Ford F-100, Bootlegger | Ford | 1:24 | M2-124-40300-99A | https://modelmatic.uk/products/1-24-1956-ford-f-100-bootlegger |
| 40300-99B | 1960 VW Delivery Van, Hurst | Volkswagen | 1:24 | M2-124-40300-99B | https://modelmatic.uk/products/1-24-1960-vw-delivery-van-hurst |
| 32600-S46-F | 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-32600-S46-F | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-7 |
| 32600-S46-E | 1970 Ford Mustang Mach 1 351 | Ford | 1:64 | M2-32600-S46-E | https://modelmatic.uk/products/1970-ford-mustang-mach-1-356 |
| 32600-S46-D | 1970 Datsun 510 | Datsun | 1:64 | M2-32600-S46-D | https://modelmatic.uk/products/1970-datsun-515 |
| 32600-S46-C | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-32600-S46-C | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-14 |
| 32600-S46-B | 1964 Ford Econoline Truck | Ford | 1:64 | M2-32600-S46-B | https://modelmatic.uk/products/1964-ford-econoline-truck-3 |
| 32600-S46-A | 1959 Chevrolet Apache | Chevrolet | 1:64 | M2-32600-S46-A | https://modelmatic.uk/products/1959-chevrolet-apache |
| 32600-67-F | 1985 Chevrolet Camaro Iroc-Z, Holley | Chevrolet | 1:64 | M2-32600-67-F | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-holley |
| 32600-67-E | 1970 Ford Torino Cobra | Ford | 1:64 | M2-32600-67-E | https://modelmatic.uk/products/1970-ford-torino-cobra-10 |
| 32600-67-D | 1969 Plymouth Road Runner HEMI | Plymouth | 1:64 | M2-32600-67-D | https://modelmatic.uk/products/1969-plymouth-road-runner-hemi-4 |
| 32600-67-C | 1957 Chevrolet Handyman Station Wagon | Chevrolet | 1:64 | M2-32600-67-C | https://modelmatic.uk/products/1957-chevrolet-handyman-station-wagon |
| 32600-67-B | 1941 Willys Coupe | Other | 1:64 | M2-32600-67-B | https://modelmatic.uk/products/1941-willys-coupe-1 |
| 32600-67-A | 1970 Nissan FairLady Z-432 | Nissan | 1:64 | M2-32600-67-A | https://modelmatic.uk/products/1970-nissan-fairlady-z-432 |
| 32600-66-F | 1971 Chevrolet Camaro SS 396 | Chevrolet | 1:64 | M2-32600-66-F | https://modelmatic.uk/products/1971-chevrolet-camaro-ss-402 |
| 32600-66-E | 1992 Chevrolet C1500 SS454 | Chevrolet | 1:64 | M2-32600-66-E | https://modelmatic.uk/products/1992-chevrolet-c1500-ss454 |
| 32600-66-D | 1970 Ford Mustang Mach 1 351 | Ford | 1:64 | M2-32600-66-D | https://modelmatic.uk/products/1970-ford-mustang-mach-1-355 |
| 32600-66-C | 1966 Dodge Charger HEMI, MOPAR | Dodge | 1:64 | M2-32600-66-C | https://modelmatic.uk/products/1966-dodge-charger-hemi-mopar |
| 32600-66-B | 1965 Ford Econoline Van | Ford | 1:64 | M2-32600-66-B | https://modelmatic.uk/products/1965-ford-econoline-van-4 |
| 32600-66-A | 1953 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32600-66-A | https://modelmatic.uk/products/1953-vw-beetle-deluxe-u-s-a-model-2 |
| 32600-65-F | 1960 VW Delivery Van, Turtle Wax | Volkswagen | 1:64 | M2-32600-65-F | https://modelmatic.uk/products/1960-vw-delivery-van-turtle-wax |
| 32600-65-E | 1987 Ford Mustang GT-Custom, Edlebrock | Ford | 1:64 | M2-32600-65-E | https://modelmatic.uk/products/1987-ford-mustang-gt-custom-edlebrock |
| 32600-65-D | 1970 Dodge Super Bee, Racepak | Dodge | 1:64 | M2-32600-65-D | https://modelmatic.uk/products/1970-dodge-super-bee-racepak |
| 32600-65-C | 1969 Pontiac GTO Judge, VP Racing | Pontiac | 1:64 | M2-32600-65-C | https://modelmatic.uk/products/1969-pontiac-gto-judge-vp-racing |
| 32600-65-B | 1966 Chevrolet Corvette 427, Wilwood | Chevrolet | 1:64 | M2-32600-65-B | https://modelmatic.uk/products/1966-chevrolet-corvette-427-wilwood |
| 32600-65-A | 1964 Ford Econoline Van Gasser, Comp Cams | Ford | 1:64 | M2-32600-65-A | https://modelmatic.uk/products/1964-ford-econoline-van-gasser-comp-cams |
| 32500-76-F | 1932 Ford Roadster, Marvel Mystery Oil | Ford | 1:64 | M2-32500-76-F | https://modelmatic.uk/products/1932-ford-roadster-marvel-mystery-oil |
| 32500-76-E | 1968 Plymouth Barracuda HEMI Super Stock, Mr Gasket | Plymouth | 1:64 | M2-32500-76-E | https://modelmatic.uk/products/1968-plymouth-barracuda-hemi-super-stock-mr-gasket |
| 32500-76-D | 1966 Chevrolet Corvette 427, Weiand | Chevrolet | 1:64 | M2-32500-76-D | https://modelmatic.uk/products/1966-chevrolet-corvette-427-weiand |
| 32500-76-C | 1964 Dodge A100 Panel Van, Hormel | Dodge | 1:64 | M2-32500-76-C | https://modelmatic.uk/products/1964-dodge-a100-panel-van-hormel |
| 32500-76-B | 1959 Chevrolet Apache Deluxe Fleetside, Planters | Chevrolet | 1:64 | M2-32500-76-B | https://modelmatic.uk/products/1959-chevrolet-apache-deluxe-fleetside-planters |
| 32500-76-A | 1956 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32500-76-A | https://modelmatic.uk/products/1956-vw-beetle-deluxe-u-s-a-model |
| 32500-75-F | 1960 VW Single Cab Truck | Volkswagen | 1:64 | M2-32500-75-F | https://modelmatic.uk/products/1960-vw-single-cab-truck |
| 32500-75-E | 1977 Datsun Pickup | Datsun | 1:64 | M2-32500-75-E | https://modelmatic.uk/products/1977-datsun-pickup-1 |
| 32500-75-D | 1988 GMC Sierra 1500 | GMC | 1:64 | M2-32500-75-D | https://modelmatic.uk/products/1988-gmc-sierra-1500 |
| 32500-75-C | 1974 Chevrolet K5 Blazer | Chevrolet | 1:64 | M2-32500-75-C | https://modelmatic.uk/products/1974-chevrolet-k5-blazer |
| 32500-75-B | 1976 Ford Bronco | Ford | 1:64 | M2-32500-75-B | https://modelmatic.uk/products/1976-ford-bronco |
| 32500-75-A | 1965 Ford Econoline Truck | Ford | 1:64 | M2-32500-75-A | https://modelmatic.uk/products/1965-ford-econoline-truck-2 |
| 32500-74-F | 1990 Chevrolet C1500 Silverado, Edlebrock | Chevrolet | 1:64 | M2-32500-74-F | https://modelmatic.uk/products/1990-chevrolet-c1500-silverado-edlebrock |
| 32500-74-E | 1971 Chevrolet Camaro SS 396, Hays | Chevrolet | 1:64 | M2-32500-74-E | https://modelmatic.uk/products/1971-chevrolet-camaro-ss-396-hays |
| 32500-74-D | 1969 Dodge Charger Daytona HEMI, MOPAR | Dodge | 1:64 | M2-32500-74-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-mopar-7 |
| 32500-74-C | 1966 Ford Mustang Gasser, B&M Racing | Ford | 1:64 | M2-32500-74-C | https://modelmatic.uk/products/1966-ford-mustang-gasser-b-m-racing |
| 32500-74-B | 1964 Dodge A100 Vision Van | Dodge | 1:64 | M2-32500-74-B | https://modelmatic.uk/products/1964-dodge-a100-vision-van |
| 32500-74-A | 1951 Studebaker Truck | Other | 1:64 | M2-32500-74-A | https://modelmatic.uk/products/1951-studebaker-truck |
| 82161-24-F | 1957 Chevrolet 150 C | Chevrolet | 1:64 | M2-82161-24-F | https://modelmatic.uk/products/1957-chevrolet-150-c |
| 82161-24-E | 1956 Ford F100 Truck "Edelbrock Equipped" | Ford | 1:64 | M2-82161-24-E | https://modelmatic.uk/products/1956-ford-f100-truck-edelbrock-equipped |
| 82161-24-D | 1970 Mercury Cougar XR7 | Mercury | 1:64 | M2-82161-24-D | https://modelmatic.uk/products/1970-mercury-cougar-xr7 |
| 82161-24-C | 1970 Chevrolet El Camino | Chevrolet | 1:64 | M2-82161-24-C | https://modelmatic.uk/products/1970-chevrolet-el-camino |
| 82161-24-B | 1970 Dodge Challenger | Dodge | 1:64 | M2-82161-24-B | https://modelmatic.uk/products/1970-dodge-challenger |
| 82161-24-A | 1969 Pontiac GTO | Pontiac | 1:64 | M2-82161-24-A | https://modelmatic.uk/products/1969-pontiac-gto-9 |
| 39100-HS03 | 1966 Ford C-950 Truck "Shelby Cobra" | Ford | 1:64 | M2-39100-HS03 | https://modelmatic.uk/products/39100-hs03-1966-ford-c-950-truck-shelby-cobra |
| 40100-HS02 | 1973 Chevrolet Cheyenne Super 10 "Edelbrock Equipped" | Chevrolet | 1:24 | M2-124-40100-HS02 | https://modelmatic.uk/products/1-24-1973-chevrolet-cheyenne-super-10-edelbrock-equipped |
| 40300-101A | 1952 Volkswagen Beetle Deluxe Model "Maui & Sons" | Volkswagen | 1:24 | M2-124-40300-101A | https://modelmatic.uk/products/1-24-1952-volkswagen-beetle-deluxe-model-maui-sons |
| 40300-98B | 1973 Chevrolet Cheyenne 10 | Chevrolet | 1:24 | M2-124-40300-98B | https://modelmatic.uk/products/1-24-1973-chevrolet-cheyenne-13 |
| 40300-97B | 1974 Chevrolet Cheyenne 10 "Cup Cakes" | Chevrolet | 1:24 | M2-124-40300-97B | https://modelmatic.uk/products/1-24-1974-chevrolet-cheyenne-10-cup-cakes |
| 40300-97A | 1960 Volkswagen Delivery Van "Hostess" | Volkswagen | 1:24 | M2-124-40300-97A | https://modelmatic.uk/products/1-24-1960-volkswagen-delivery-van-hostess |
| 31500-HS42 | 1991 Chevrolet C1500 SS 454 "The Heatbeat of America" | Chevrolet | 1:64 | M2-31500-HS42 | https://modelmatic.uk/products/1991-chevrolet-c1500-ss-454-the-heatbeat-of-america-31500-hs42 |
| 31500-HS41 | 1960 Volkswagen Delivery Van "Pez" | Volkswagen | 1:64 | M2-31500-HS41 | https://modelmatic.uk/products/1960-volkswagen-delivery-van-pez-31500-hs41 |
| 31500-HS40 | 1960 Volkswagen Single Cab Truck "Mooneyes" | Volkswagen | 1:64 | M2-31500-HS40 | https://modelmatic.uk/products/1960-volkswagen-single-cab-truck-mooneyes-31500-hs40 |
| 31500-HS39 | 1970 Nissan Fairlady Z432 "Yokohama" | Nissan | 1:64 | M2-31500-HS39 | https://modelmatic.uk/products/1970-nissan-fairlady-z432-yokohama-31500-hs39 |
| 31500-HS37 | 1966 Chevrolet Corvette 427 "Schwinn" (Yellow) | Chevrolet | 1:64 | M2-31500-HS37 | https://modelmatic.uk/products/1966-chevrolet-corvette-427-yellow-schwinn-31500-hs37 |
| 31500-HS35 | 1966 Chevrolet Corvette 427 "Schwinn" (Orange) | Chevrolet | 1:64 | M2-31500-HS35 | https://modelmatic.uk/products/1966-chevrolet-corvette-427-orange-schwinn-31500-hs35 |
| 31500-HS34 | 1960 Volkswagen Delivery Van USA Model "Bazooka" | Volkswagen | 1:64 | M2-31500-HS34 | https://modelmatic.uk/products/1960-volkswagen-delivery-van-usa-model-bazooka-31500-hs34 |
| 37000-54-C | 1988 Ford Mustang GT, Holley | Ford | 1:64 | M2-37000-54-C | https://modelmatic.uk/products/1988-ford-mustang-gt-holley |
| 37000-54-B | 1970 Dodge Super Bee 383, Hooker | Dodge | 1:64 | M2-37000-54-B | https://modelmatic.uk/products/1970-dodge-super-bee-383-hooker |
| 37000-54-A | 1954 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-37000-54-A | https://modelmatic.uk/products/1954-chevrolet-3100-truck-6 |
| 37000-53-C | 1955 Chevrolet Bel Air | Chevrolet | 1:64 | M2-37000-53-C | https://modelmatic.uk/products/1955-chevrolet-bel-air-7 |
| 37000-53-B | 1941 Willys Coupe | Other | 1:64 | M2-37000-53-B | https://modelmatic.uk/products/1941-willys-coupe |
| 37000-53-A | 1970 Datsun 510, Wilwood | Datsun | 1:64 | M2-37000-53-A | https://modelmatic.uk/products/1970-datsun-510-wilwood |
| 37000-52-C | 1969 Ford F-100 Custom 4x4 | Ford | 1:64 | M2-37000-52-C | https://modelmatic.uk/products/1969-ford-f-100-custom-4x4-3 |
| 37000-52-B | 1967 Dodge A100 Panel Van, MOPAR 85th Anniversary | Dodge | 1:64 | M2-37000-52-B | https://modelmatic.uk/products/1967-dodge-a100-panel-van-mopar-85th-anniversary |
| 37000-52-A | 1961 VW Double Cab Truck USA Model, ACCEL | Volkswagen | 1:64 | M2-37000-52-A | https://modelmatic.uk/products/1961-vw-double-cab-truck-usa-model-accel |
| 37000-51-C | 1970 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-37000-51-C | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-8 |
| 37000-51-B | 1967 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-37000-51-B | https://modelmatic.uk/products/1967-vw-beetle-deluxe-u-s-a-model-7 |
| 37000-51-A | 1976 Datsun Truck | Datsun | 1:64 | M2-37000-51-A | https://modelmatic.uk/products/1976-datsun-truck-3 |
| 37000-50-C | 1979 Chevrolet Scottsdale | Chevrolet | 1:64 | M2-37000-50-C | https://modelmatic.uk/products/1979-chevrolet-scottsdale-2 |
| 37000-50-B | 1971 Plymouth Cuda, Flowmaster | Plymouth | 1:64 | M2-37000-50-B | https://modelmatic.uk/products/1971-plymouth-cuda-flowmaster |
| 37000-50-A | 1960 VW Delivery Van | Volkswagen | 1:64 | M2-37000-50-A | https://modelmatic.uk/products/1960-vw-delivery-van-8 |
| 37000-49-C | 1954 Chevrolet 3100 Truck, Comp Cams | Chevrolet | 1:64 | M2-37000-49-C | https://modelmatic.uk/products/1954-chevrolet-3100-truck-comp-cams-2 |
| 37000-49-B | 1988 Ford Mustang GT | Ford | 1:64 | M2-37000-49-B | https://modelmatic.uk/products/1988-ford-mustang-gt-5 |
| 37000-49-A | 1966 Dodge Charger GASSER, B&M | Dodge | 1:64 | M2-37000-49-A | https://modelmatic.uk/products/1966-dodge-charger-gasser-b-m |
| 11228-95-D | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-11228-95-D | https://modelmatic.uk/products/1970-dodge-super-bee-398 |
| 11228-95-C | 1970 Ford Torino GT 429 SCJ | Ford | 1:64 | M2-11228-95-C | https://modelmatic.uk/products/1970-ford-torino-gt-429-scj-5 |
| 11228-95-B | 1970 Chevrolet Camaro /28 RS | Chevrolet | 1:64 | M2-11228-95-B | https://modelmatic.uk/products/1970-chevrolet-camaro-28-rs |
| 11228-95-A | 1969 Pontiac GTO Judge | Pontiac | 1:64 | M2-11228-95-A | https://modelmatic.uk/products/1969-pontiac-gto-judge-12 |
| 11228-92-D | 1970 Ford Mustang "MSD" | Ford | 1:64 | M2-11228-92-D | https://modelmatic.uk/products/1970-ford-mustang-msd |
| 11228-92-C | 1966 Dodge Charger HEMI "Speed Dawg" | Dodge | 1:64 | M2-11228-92-C | https://modelmatic.uk/products/1966-dodge-charger-hemi-speed-dawg |
| 11228-92-B | 1958 Chevrolet Apache Step Side "Holley" | Chevrolet | 1:64 | M2-11228-92-B | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-holley |
| 11228-92-A | 1957 Chrysler 300C "Hooker" | Chrysler | 1:64 | M2-11228-92-A | https://modelmatic.uk/products/1957-chrysler-300c-hooker |
| 11228-91-D | 1969 Dodge Charger Daytona HEMI "Bazooka" | Dodge | 1:64 | M2-11228-91-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-bazooka |
| 11228-91-C | 1968 Pontiac Firebird 400 H.O. "Mallory" | Pontiac | 1:64 | M2-11228-91-C | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-mallory |
| 11228-91-B | 1956 Ford F-100 Truck "Maui & Sons" | Ford | 1:64 | M2-11228-91-B | https://modelmatic.uk/products/1956-ford-f-100-truck-maui-sons |
| 11228-91-A | 1949 Mercury Custom "Marvel Mystery Oil" | Mercury | 1:64 | M2-11228-91-A | https://modelmatic.uk/products/1949-mercury-custom-marvel-mystery-oil |
| 11228-90-D | 1971 Dodge Charger R/T 440 6-Pack "Mongoose" | Dodge | 1:64 | M2-11228-90-D | https://modelmatic.uk/products/1971-dodge-charger-r-t-440-6-pack-mongoose |
| 11228-90-C | 1967 Chevrolet NOVA "Turtle Wax" | Chevrolet | 1:64 | M2-11228-90-C | https://modelmatic.uk/products/1967-chevrolet-nova-turtle-wax |
| 11228-90-B | 1957 Chevrolet Bel Air "Schwinn" | Chevrolet | 1:64 | M2-11228-90-B | https://modelmatic.uk/products/1957-chevrolet-bel-air-schwinn |
| 11228-90-A | 1956 Ford F-100 Truck "Holman Moody" | Ford | 1:64 | M2-11228-90-A | https://modelmatic.uk/products/1956-ford-f-100-truck-holman-moody |
| 11228-89-D | 1970 Dodge Super Bee 440 "SPAM" | Dodge | 1:64 | M2-11228-89-D | https://modelmatic.uk/products/1970-dodge-super-bee-440-spam |
| 11228-89-C | 1970 Ford Mustang Boss 429 "Baer Brake Systems" | Ford | 1:64 | M2-11228-89-C | https://modelmatic.uk/products/1970-ford-mustang-boss-429-baer-brake-systems |
| 11228-89-B | 1970 Chevrolet Camaro Z/28 RS "Detroit Speed & Engineering" | Chevrolet | 1:64 | M2-11228-89-B | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-detroit-speed-engineering |
| 11228-89-A | 1958 Chevrolet Impala "Edlebrock" | Chevrolet | 1:64 | M2-11228-89-A | https://modelmatic.uk/products/1958-chevrolet-impala-edlebrock |
| 11228-88-D | 1967 Chevrolet Camaro SS/RS 396 "B&M" | Chevrolet | 1:64 | M2-11228-88-D | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-rs-396-b-m |
| 11228-88-C | 1966 Chevrolet Corvette 427 "Flowmaster" | Chevrolet | 1:64 | M2-11228-88-C | https://modelmatic.uk/products/1966-chevrolet-corvette-427-flowmaster |
| 11228-88-B | 1966 Dodge Charger HEMI "Diablosport" | Dodge | 1:64 | M2-11228-88-B | https://modelmatic.uk/products/1966-dodge-charger-hemi-diablosport |
| 11228-88-A | 1956 Ford F-100 Truck "Hays" | Ford | 1:64 | M2-11228-88-A | https://modelmatic.uk/products/1956-ford-f-100-truck-hays-1 |
| 11228-84-D | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-11228-84-D | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-21 |
| 11228-84-C | 1967 Chevrolet Nova SS, Weiand | Chevrolet | 1:64 | M2-11228-84-C | https://modelmatic.uk/products/1967-chevrolet-nova-ss-weiand |
| 11228-84-B | 1966 Dodge Charger 383, Hays | Dodge | 1:64 | M2-11228-84-B | https://modelmatic.uk/products/1966-dodge-charger-383-hays |
| 11228-84-A | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-11228-84-A | https://modelmatic.uk/products/1966-chevrolet-corvette-436 |
| 36000-63-C | 1967 Dodge A100 Panel Van, 1969 Plymouth Road Runner HEMI | Dodge | 1:64 | M2-36000-63-C | https://modelmatic.uk/products/1967-dodge-a100-panel-van-1969-plymouth-road-runner-hemi |
| 36000-63-B | 1998 GMC Sierra 1500 4x4, 1968 Pontiac Firebird 400 H.O. | GMC | 1:64 | M2-36000-63-B | https://modelmatic.uk/products/1998-gmc-sierra-1500-4x4-1968-pontiac-firebird-400-h-o |
| 36000-63-A | 1970 Ford C-600 Truck, 1968 Mercury Cougar XR-7G | Ford | 1:64 | M2-36000-63-A | https://modelmatic.uk/products/1970-ford-c-600-truck-1968-mercury-cougar-xr-7g |
| 36000-62-C | 1991 Chevrolet SS 454 Truck, 1967 Chevrolet Nova SS GASSER, Demon Carburetion | Chevrolet | 1:64 | M2-36000-62-C | https://modelmatic.uk/products/1991-chevrolet-ss-454-truck-1967-chevrolet-nova-ss-gasser-demon-carburetion |
| 36000-62-B | 1966 Ford Bronco, 1966 Ford Mustang GASSER -Thumpr | Ford | 1:64 | M2-36000-62-B | https://modelmatic.uk/products/1966-ford-bronco-1966-ford-mustang-gasser-thumpr |
| 36000-62-A | 1970 Dodge L600 COE, 1941 Willys Coupe, Holley + Purple Hornies | Dodge | 1:64 | M2-36000-62-A | https://modelmatic.uk/products/1970-dodge-l600-coe-1941-willys-coupe-holley-purple-hornies |
| 36000-61-B | 1966 Ford C-950 Truck, 1970 Ford Mustang Mach 1 428 Super Cobra Jet, Weiand | Ford | 1:64 | M2-36000-61-B | https://modelmatic.uk/products/1966-ford-c-950-truck-1970-ford-mustang-mach-1-428-super-cobra-jet-weiand |
| 36000-61-A | 1958 Dodge COE Truck, 1944 Jeep MB, Maui & Sons | Dodge | 1:64 | M2-36000-61-A | https://modelmatic.uk/products/1958-dodge-coe-truck-1944-jeep-mb-maui-sons |
| 36000-60-B | 1968 Chevrolet C60 Truck, 1973 GMC Sierra or 1973 Chevrolet K5 Blazer, Black Magic Lunati | Chevrolet | 1:64 | M2-36000-60-B | https://modelmatic.uk/products/1968-chevrolet-c60-truck-1973-gmc-sierra-or-1973-chevrolet-k5-blazer-black-magic-lunati |
| 36000-60-A | 1966 Dodge L600 COE /1966 Dodge Charger HEMI, SPAM | Dodge | 1:64 | M2-36000-60-A | https://modelmatic.uk/products/1966-dodge-l600-coe-1966-dodge-charger-hemi-spam |
| 36000-57-C | 1968 Chevrolet C60 Truck, 1958 Chevrolet Apache Step Side, Schwinn | Chevrolet | 1:64 | M2-36000-57-C | https://modelmatic.uk/products/1968-chevrolet-c60-truck-1958-chevrolet-apache-step-side-schwinn |
| 36000-57-B | 1968 Dodge L600 COE, 1968 Plymouth Barracuda HEMI Super Stock, Hurst | Dodge | 1:64 | M2-36000-57-B | https://modelmatic.uk/products/1968-dodge-l600-coe-1968-plymouth-barracuda-hemi-super-stock-hurst |
| 36000-57-A | 1958 Ford C-600, 1956 Ford F-100 Truck, FoMoCo | Ford | 1:64 | M2-36000-57-A | https://modelmatic.uk/products/1958-ford-c-600-1956-ford-f-100-truck-fomoco |
| 39100-HS02 | 1966 Dodge L600 COE "Mopar" | Dodge | 1:64 | M2-39100-HS02 | https://modelmatic.uk/products/1966-dodge-l600-coe-mopar |
| 32500-73-F | 1954 Mercury Sun Valley | Mercury | 1:64 | M2-32500-73-F | https://modelmatic.uk/products/1954-mercury-sun-valley-4 |
| 32500-73-E | 1953 Ford Crestline Victoria | Ford | 1:64 | M2-32500-73-E | https://modelmatic.uk/products/1953-ford-crestline-victoria-2 |
| 32500-73-D | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32500-73-D | https://modelmatic.uk/products/1959-cadillac-series-68 |
| 32500-73-C | 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-32500-73-C | https://modelmatic.uk/products/1958-chevrolet-impala-8 |
| 32500-73-B | 1955 Dodge Royal Lancer | Dodge | 1:64 | M2-32500-73-B | https://modelmatic.uk/products/1955-dodge-royal-lancer-2 |
| 32500-73-A | 1955 De Soto Fireflite | Other | 1:64 | M2-32500-73-A | https://modelmatic.uk/products/1955-de-soto-fireflite |
| 32500-72-F | 1987 Ford Mustang GT, "Holley" | Ford | 1:64 | M2-32500-72-F | https://modelmatic.uk/products/1987-ford-mustang-gt-holley |
| 32500-72-E | 1976 GMC High Sierra 15 4x4 | GMC | 1:64 | M2-32500-72-E | https://modelmatic.uk/products/1976-gmc-high-sierra-15-4x4 |
| 32500-72-D | 1970 Ford C-600 | Ford | 1:64 | M2-32500-72-D | https://modelmatic.uk/products/1970-ford-c-603 |
| 32500-72-C | 1969 Plymouth Barracuda 440 | Plymouth | 1:64 | M2-32500-72-C | https://modelmatic.uk/products/1969-plymouth-barracuda-441 |
| 32500-72-B | 1966 Dodge Charger Gasser | Dodge | 1:64 | M2-32500-72-B | https://modelmatic.uk/products/1966-dodge-charger-gasser-3 |
| 32500-72-A | 1957 Chevrolet 150 Handyman Station Wagon | Chevrolet | 1:64 | M2-32500-72-A | https://modelmatic.uk/products/1957-chevrolet-150-handyman-station-wagon-6 |
| 32500-71-F | 1970 Chevrolet C60 Truck, "Mr Gasket" | Chevrolet | 1:64 | M2-32500-71-F | https://modelmatic.uk/products/1970-chevrolet-c60-truck-mr-gasket |
| 32500-71-E | 1964 Ford Econoline Truck | Ford | 1:64 | M2-32500-71-E | https://modelmatic.uk/products/1964-ford-econoline-truck-2 |
| 32500-71-D | 1960 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-71-D | https://modelmatic.uk/products/1960-vw-double-cab-truck-usa-model-6 |
| 32500-71-C | 1958 Chevrolet Cameo Truck, "Turtle Wax" | Chevrolet | 1:64 | M2-32500-71-C | https://modelmatic.uk/products/1958-chevrolet-cameo-truck-turtle-wax |
| 32500-71-B | 1958 Dodge COE Truck | Dodge | 1:64 | M2-32500-71-B | https://modelmatic.uk/products/1958-dodge-coe-truck-3 |
| 32500-71-A | 1950 Studebaker 2R Truck, "Holley" | Other | 1:64 | M2-32500-71-A | https://modelmatic.uk/products/1950-studebaker-2r-truck-holley |
| 32500-70-E | 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-32500-70-E | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-6 |
| 32500-70-D | 1965 Ford Econoline Van, "Maui & Sons" | Ford | 1:64 | M2-32500-70-D | https://modelmatic.uk/products/1965-ford-econoline-van-maui-sons |
| 32500-70-C | 1959 GMC Fleet Option Truck | GMC | 1:64 | M2-32500-70-C | https://modelmatic.uk/products/1959-gmc-fleet-option-truck |
| 32500-70-B | 1957 Chrysler 300 C | Chrysler | 1:64 | M2-32500-70-B | https://modelmatic.uk/products/1957-chrysler-300-c-2 |
| 32500-70-A | 1941 Willys Coupe Gasser | Other | 1:64 | M2-32500-70-A | https://modelmatic.uk/products/1941-willys-coupe-gasser-2 |
| 82161-23-F | 1970 Chevrolet Chevelle SS | Chevrolet | 1:64 | M2-82161-23-F | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss-1 |
| 82161-23-E | 1970 Buick GS "Stage2" | Buick | 1:64 | M2-82161-23-E | https://modelmatic.uk/products/1970-buick-gs-stage2 |
| 82161-23-D | 1969 Ford Mustang GT | Ford | 1:64 | M2-82161-23-D | https://modelmatic.uk/products/1969-ford-mustang-gt |
| 82161-23-C | 1969 Dodge Charger Daytona HEMI "Mopar" | Dodge | 1:64 | M2-82161-23-C | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-mopar-6 |
| 82161-23-B | 1953 Chevrolet 3100 Tow Truck | Chevrolet | 1:64 | M2-82161-23-B | https://modelmatic.uk/products/1953-chevrolet-3100-tow-truck |
| 82161-23-A | 1949 Mercury "Mooneyes" | Mercury | 1:64 | M2-82161-23-A | https://modelmatic.uk/products/1949-mercury-mooneyes-1 |
| 32600-62-F | 1968 Mercury Cougar 390 | Mercury | 1:64 | M2-32600-62-F | https://modelmatic.uk/products/1968-mercury-cougar-390 |
| 32600-62-E | 1988 Ford Mustang GT | Ford | 1:64 | M2-32600-62-E | https://modelmatic.uk/products/1988-ford-mustang-gt-4 |
| 32600-62-D | 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-32600-62-D | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-5 |
| 32600-62-C | 1971 Plymouth Cuda 383 | Plymouth | 1:64 | M2-32600-62-C | https://modelmatic.uk/products/1971-plymouth-cuda-386 |
| 32600-62-B | 1970 Oldsmobile Cutlass 442 W-30 | Oldsmobile | 1:64 | M2-32600-62-B | https://modelmatic.uk/products/1970-oldsmobile-cutlass-442-w-36 |
| 32600-62-A | 1969 Plymouth Road Runner HEMI | Plymouth | 1:64 | M2-32600-62-A | https://modelmatic.uk/products/1969-plymouth-road-runner-hemi-3 |
| 32600-63-F | 1959 VW Double Cab Truck USA Model, "Maui & Sons" | Volkswagen | 1:64 | M2-32600-63-F | https://modelmatic.uk/products/1959-vw-double-cab-truck-usa-model-maui-sons |
| 32600-63-E | 1941 Willys Coupe Gasser | Other | 1:64 | M2-32600-63-E | https://modelmatic.uk/products/1941-willys-coupe-gasser-1 |
| 32600-63-D | 1972 Ford F-250 Explorer 4x4 | Ford | 1:64 | M2-32600-63-D | https://modelmatic.uk/products/1972-ford-f-250-explorer-4x4-1 |
| 32600-63-C | 1971 Dodge Charger "Super Bee" | Dodge | 1:64 | M2-32600-63-C | https://modelmatic.uk/products/1971-dodge-charger-super-bee-2 |
| 32600-63-B | 1968 Chevrolet Camaro SS 350, "Holley" | Chevrolet | 1:64 | M2-32600-63-B | https://modelmatic.uk/products/1968-chevrolet-camaro-ss-350-holley |
| 32600-63-A | 1964 Dodge A100 Panel Van, "Weiand" | Dodge | 1:64 | M2-32600-63-A | https://modelmatic.uk/products/1964-dodge-a100-panel-van-weiand |
| 32600-64-F | 1976 GMC Sierra Grande 15 4x4 | GMC | 1:64 | M2-32600-64-F | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-4x4-1 |
| 32600-64-E | 1968 Ford Mustang Fastback 2+2 | Ford | 1:64 | M2-32600-64-E | https://modelmatic.uk/products/1968-ford-mustang-fastback-2-4 |
| 32600-64-D | 1967 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-32600-64-D | https://modelmatic.uk/products/1967-chevrolet-camaro-z-28-rs-3 |
| 32600-64-C | 1965 Ford Econoline Truck, "Pan Am" | Ford | 1:64 | M2-32600-64-C | https://modelmatic.uk/products/1965-ford-econoline-truck-pan-am |
| 32600-64-B | 1957 Chrysler 300 C | Chrysler | 1:64 | M2-32600-64-B | https://modelmatic.uk/products/1957-chrysler-300-c-1 |
| 32600-64-A | 1978 Datsun Tow Truck | Datsun | 1:64 | M2-32600-64-A | https://modelmatic.uk/products/1978-datsun-tow-truck-2 |
| 40300-95A | 1957 Chevrolet 210 Hardtop | Chevrolet | 1:24 | M2-124-40300-95A | https://modelmatic.uk/products/1-24-1957-chevrolet-210-hardtop |
| 40300-96B | 1973 Chevrolet Cheyenne 10 Super 10 "Foose" | Chevrolet | 1:24 | M2-124-40300-96B | https://modelmatic.uk/products/1-24-1973-chevrolet-cheyenne-10-super-10-foose |
| 40300-93B | 1973 Chevrolet Cheyenne 10 "Mooneyes" | Chevrolet | 1:24 | M2-124-40300-93B | https://modelmatic.uk/products/1-24-1973-chevrolet-cheyenne-10-mooneyes |
| 40300-94B | 1973 Chevrolet Cheyenne 10 | Chevrolet | 1:24 | M2-124-40300-94B | https://modelmatic.uk/products/1-24-1973-chevrolet-cheyenne-12 |
| 40300-94A | 1973 Chevrolet Cheyenne 10 | Chevrolet | 1:24 | M2-124-40300-94A | https://modelmatic.uk/products/1-24-1973-chevrolet-cheyenne-11 |
| 40300-93A | 1973 Chevrolet Cheyenne 10 | Chevrolet | 1:24 | M2-124-40300-93A | https://modelmatic.uk/products/1-24-1973-chevrolet-cheyenne-10 |
| 31500-HS32 | 1953 VW Beetle Deluxe U.S.A. Model "Hurst" | Volkswagen | 1:64 | M2-31500-HS32 | https://modelmatic.uk/products/1953-vw-beetle-deluxe-u-s-a-model-hurst-31500-hs32 |
| 31500-HS31 | 1987 Ford Mustang GT Custom | Ford | 1:64 | M2-31500-HS31 | https://modelmatic.uk/products/1987-ford-mustang-gt-custom-31500-hs31 |
| 31500-HS30 | 1973 Chevrolet K5 Blazer with removable hard top | Chevrolet | 1:64 | M2-31500-HS30 | https://modelmatic.uk/products/1973-chevrolet-k5-blazer-with-removable-hard-top-31500-hs30 |
| 31500-HS29 | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-31500-HS29 | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-31500-hs29 |
| 31500-HS27 | 1968 Ford Mustang Custom | Ford | 1:64 | M2-31500-HS27 | https://modelmatic.uk/products/1968-ford-mustang-custom-31500-hs27 |
| 31500-HS26 | 1968 Pontiac Firebird 400 H.O. "Holley" | Pontiac | 1:64 | M2-31500-HS26 | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-holley-31500-hs26 |
| 31500-HS25 | 1973 Chevrolet Cheyenne Super 10 "Foose" | Chevrolet | 1:64 | M2-31500-HS25 | https://modelmatic.uk/products/1973-chevrolet-cheyenne-super-10-foose-31500-hs25 |
| 31500-HS24 | 1963 Ford Econoline "Turtle Wax" | Ford | 1:64 | M2-31500-HS24 | https://modelmatic.uk/products/1963-ford-econoline-turtle-wax-31500-hs24 |
| 32600-GS14 | 1965 Ford Econoline Van Gasser (31600-GS14) | Ford | 1:64 | M2-32600-GS14 | https://modelmatic.uk/products/1965-ford-econoline-van-gasser-31600-gs14 |
| 32600-GS13 | 1941 Willys Coupe Gasser (31600-GS13) | Other | 1:64 | M2-32600-GS13 | https://modelmatic.uk/products/1941-willys-coupe-gasser-31600-gs13 |
| 34001-10-A | M2 Auto-Wheels 10, 1970 Chevrolet Camaro Z/28 RS "Hooker Headers" | Chevrolet | 1:64 | M2-34001-10-A | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-hooker-headers |
| 34001-10-B | M2 Auto-Wheels 10, 1949 Mercury Custom "Holley" | Mercury | 1:64 | M2-34001-10-B | https://modelmatic.uk/products/1949-mercury-custom-holley-2 |
| 34001-10-C | M2 Auto-Wheels 10, 1969 Dodge Charger Daytona HEMI "B&M Racing & Performance" | Dodge | 1:64 | M2-34001-10-C | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-b-m-racing-performance |
| 37000-48-C | 1965 Ford Econoline Delivery Van, Holley | Ford | 1:64 | M2-37000-48-C | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-holley |
| 37000-48-B | 1971 Plymouth HEMI CUDA | Plymouth | 1:64 | M2-37000-48-B | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-20 |
| 37000-48-A | 1969 Chevrolet Camaro SS/RS 396, Accel | Chevrolet | 1:64 | M2-37000-48-A | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-396-accel |
| 37000-47-C | 1970 Nissan Fair Lady Z432 | Nissan | 1:64 | M2-37000-47-C | https://modelmatic.uk/products/1970-nissan-fair-lady-z432-2 |
| 37000-47-B | 1969 Ford Mustang BOSS 429, Race Pak | Ford | 1:64 | M2-37000-47-B | https://modelmatic.uk/products/1969-ford-mustang-boss-429-race-pak |
| 37000-47-A | 1966 Dodge Charger Gasser, Hays | Dodge | 1:64 | M2-37000-47-A | https://modelmatic.uk/products/1966-dodge-charger-gasser-hays |
| 37000-46-D | 1961 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-37000-46-D | https://modelmatic.uk/products/1961-vw-double-cab-truck-usa-model-1 |
| 37000-46-C | 1954 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-37000-46-C | https://modelmatic.uk/products/1954-chevrolet-3100-truck-5 |
| 37000-46-B | 1969 Chevrolet Camaro SS/RS, Hooker | Chevrolet | 1:64 | M2-37000-46-B | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-hooker-1 |
| 37000-46-A | 1970 Datsun 510 | Datsun | 1:64 | M2-37000-46-A | https://modelmatic.uk/products/1970-datsun-514 |
| 37000-45-D | 1941 Willys Coupe Gasser, Holley | Other | 1:64 | M2-37000-45-D | https://modelmatic.uk/products/1941-willys-coupe-gasser-holley |
| 37000-45-C | 1973 Chevrolet Scottsdale | Chevrolet | 1:64 | M2-37000-45-C | https://modelmatic.uk/products/1973-chevrolet-scottsdale |
| 37000-45-B | 1968 Ford Mustang GT | Ford | 1:64 | M2-37000-45-B | https://modelmatic.uk/products/1968-ford-mustang-gt-4 |
| 37000-45-A | 1967 Dodge A100 Panel Van | Dodge | 1:64 | M2-37000-45-A | https://modelmatic.uk/products/1967-dodge-a100-panel-van-1 |
| 11228-87-D | 1970 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-11228-87-D | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-7 |
| 11228-87-C | 1969 Dodge Charger Daytona HEMI, Hays | Dodge | 1:64 | M2-11228-87-C | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-hays |
| 11228-87-B | 1966 Ford Mustang Fastback 2+2, Earl's | Ford | 1:64 | M2-11228-87-B | https://modelmatic.uk/products/1966-ford-mustang-fastback-2-2-earls |
| 11228-87-A | 1954 Studebaker 3R Truck, Pan Am | Other | 1:64 | M2-11228-87-A | https://modelmatic.uk/products/1954-studebaker-3r-truck-pan-am |
| 11228-86-D | 1958 Chevrolet Apache Step Side, Maui & Sons | Chevrolet | 1:64 | M2-11228-86-D | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-maui-sons |
| 11228-86-C | 1971 Plymouth HEMI CUDA, Lunati | Plymouth | 1:64 | M2-11228-86-C | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-lunati-2 |
| 11228-86-B | 1969 GTO, Demon Carburetion | Other | 1:64 | M2-11228-86-B | https://modelmatic.uk/products/1969-gto-demon-carburetion |
| 11228-86-A | 1968 Mercury Cougar R-Code | Mercury | 1:64 | M2-11228-86-A | https://modelmatic.uk/products/1968-mercury-cougar-r-code-7 |
| 11228-85-C | 1968 Chevrolet Camaro SS-350 | Chevrolet | 1:64 | M2-11228-85-C | https://modelmatic.uk/products/1968-chevrolet-camaro-ss-357 |
| 11228-85-B | 1969 Plymouth Road Runner 440 6-Pack | Plymouth | 1:64 | M2-11228-85-B | https://modelmatic.uk/products/1969-plymouth-road-runner-440-6-pack-8 |
| 11228-85-A | 1968 Pontiac Firebird 400 H.O. | Pontiac | 1:64 | M2-11228-85-A | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-7 |
| 11228-83-F | 1970 Dodge Super Bee 383, NOS | Dodge | 1:64 | M2-11228-83-F | https://modelmatic.uk/products/1970-dodge-super-bee-383-nos |
| 11228-83-E | 1970 Ford Mustang BOSS 429, Mallory | Ford | 1:64 | M2-11228-83-E | https://modelmatic.uk/products/1970-ford-mustang-boss-429-mallory-1 |
| 11228-83-D | 1969 Plymouth Road Runner 440 6-Pack, Purple Hornies | Plymouth | 1:64 | M2-11228-83-D | https://modelmatic.uk/products/1969-plymouth-road-runner-440-6-pack-purple-hornies |
| 11228-83-C | 1958 Chevrolet Impala, Turtle Wax | Chevrolet | 1:64 | M2-11228-83-C | https://modelmatic.uk/products/1958-chevrolet-impala-turtle-wax |
| 11228-83-B | 1957 Ford Fairlane 500, FoMoCo | Ford | 1:64 | M2-11228-83-B | https://modelmatic.uk/products/1957-ford-fairlane-500-fomoco |
| 11228-83-A | 1957 Chevrolet Bel Air, Lunati | Chevrolet | 1:64 | M2-11228-83-A | https://modelmatic.uk/products/1957-chevrolet-bel-air-lunati |
| 11228-81-F | 1971 Plymouth HEMI Cuda, Lunati | Plymouth | 1:64 | M2-11228-81-F | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-lunati-1 |
| 11228-81-E | 1970 Chevrolet Camaro Z28 RS, Hooker | Chevrolet | 1:64 | M2-11228-81-E | https://modelmatic.uk/products/1970-chevrolet-camaro-z28-rs-hooker |
| 11228-81-D | 1969 Dodge Charger Daytona HEMI, Mopar | Dodge | 1:64 | M2-11228-81-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-mopar-5 |
| 11228-81-C | 1968 Ford Mustang GT 390, Goodyear | Ford | 1:64 | M2-11228-81-C | https://modelmatic.uk/products/1968-ford-mustang-gt-390-goodyear |
| 11228-81-B | 1966 Chevrolet Corvette, Edelbrock | Chevrolet | 1:64 | M2-11228-81-B | https://modelmatic.uk/products/1966-chevrolet-corvette-edelbrock |
| 11228-81-A | 1956 Ford F-100 Truck, Marvel Mystery Oil | Ford | 1:64 | M2-11228-81-A | https://modelmatic.uk/products/1956-ford-f-100-truck-marvel-mystery-oil |
| 36000-59-B | 1970 GMC 550 Truck, 1969 Pontiac GTO | GMC | 1:64 | M2-36000-59-B | https://modelmatic.uk/products/1970-gmc-550-truck-1969-pontiac-gto |
| 36000-59-A | 1967 Dodge A100 Panel Van, 1966 Dodge Charger Gasser | Dodge | 1:64 | M2-36000-59-A | https://modelmatic.uk/products/1967-dodge-a100-panel-van-1966-dodge-charger-gasser |
| 36000-58-C | 1969 Ford F-100 Ranger Truck, 1966 Ford Mustang "Gassesr", Crane Cams | Ford | 1:64 | M2-36000-58-C | https://modelmatic.uk/products/1969-ford-f-100-ranger-truck-1966-ford-mustang-gassesr-crane-cams |
| 36000-58-B | 1969 Dodge L600, 1971 Plymouth HEMI Cuda, Speed Dawg | Dodge | 1:64 | M2-36000-58-B | https://modelmatic.uk/products/1969-dodge-l600-1971-plymouth-hemi-cuda-speed-dawg |
| 36000-56-C | 1965 Ford Econoline Delivery Van, 1988 Ford Mustang GT , Purple Hornies | Ford | 1:64 | M2-36000-56-C | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-1988-ford-mustang-gt-purple-hornies |
| 36000-56-B | 1973 Chevrolet Cheyenne 10, 1955 Chevrolet Bel Air "Gasser", Bazooka | Chevrolet | 1:64 | M2-36000-56-B | https://modelmatic.uk/products/1973-chevrolet-cheyenne-10-1955-chevrolet-bel-air-gasser-bazooka |
| 36000-56-A | 1970 Dodge L600 COE, 1941 Willys Coupe, Maui & Sons | Dodge | 1:64 | M2-36000-56-A | https://modelmatic.uk/products/1970-dodge-l600-coe-1941-willys-coupe-maui-sons |
| 36000-55-C | 1969 Dodge L600, 1971 Dodge Charger R/T HEMI, Mopar | Dodge | 1:64 | M2-36000-55-C | https://modelmatic.uk/products/1969-dodge-l600-1971-dodge-charger-r-t-hemi-mopar |
| 36000-55-A | 1990 Ford C-8000, 1966 Ford Mustang Gasser, B&M Racing | Ford | 1:64 | M2-36000-55-A | https://modelmatic.uk/products/1990-ford-c-8000-1966-ford-mustang-gasser-b-m-racing |
| 36000-54-C | 1958 Chevrolet Spartan LCF, 1967 Chevrolet Nova SS, Edelbrock & Comp Cams | Chevrolet | 1:64 | M2-36000-54-C | https://modelmatic.uk/products/1958-chevrolet-spartan-lcf-1967-chevrolet-nova-ss-edelbrock-comp-cams |
| 36000-54-B | 1957 Dodge COE /1969 Plymouth Road Runner HEMI, Edelbrock & Comp Cams | Dodge | 1:64 | M2-36000-54-B | https://modelmatic.uk/products/1957-dodge-coe-1969-plymouth-road-runner-hemi-edelbrock-comp-cams |
| 36000-54-A | 1970 Ford C-950, 1965 Ford Econoline Van, Edelbrock & Comp Cams | Ford | 1:64 | M2-36000-54-A | https://modelmatic.uk/products/1970-ford-c-950-1965-ford-econoline-van-edelbrock-comp-cams |
| 36000-53-C | 1973 Chevrolet Cheyenne 10, 1973 Chevrolet Cheyenne Super 10 4x4 | Chevrolet | 1:64 | M2-36000-53-C | https://modelmatic.uk/products/1973-chevrolet-cheyenne-10-1973-chevrolet-cheyenne-super-10-4x4 |
| 36000-53-B | 1970 Dodge L600, 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-36000-53-B | https://modelmatic.uk/products/1970-dodge-l600-1969-dodge-charger-daytona-hemi-1 |
| 32600-61-F | 1954 Mercury Sun Valley | Mercury | 1:64 | M2-32600-61-F | https://modelmatic.uk/products/1954-mercury-sun-valley-3 |
| 32600-61-E | 1972 Chevrolet Camaro Z/28 | Chevrolet | 1:64 | M2-32600-61-E | https://modelmatic.uk/products/1972-chevrolet-camaro-z-31 |
| 32600-61-D | 1967 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32600-61-D | https://modelmatic.uk/products/1967-vw-beetle-deluxe-u-s-a-model-6 |
| 32600-61-C | 1966 Dodge Charger GASSER, Speed Dawg | Dodge | 1:64 | M2-32600-61-C | https://modelmatic.uk/products/1966-dodge-charger-gasser-speed-dawg |
| 32600-61-B | 1965 Ford Falcon Club Wagon, Edelbrock | Ford | 1:64 | M2-32600-61-B | https://modelmatic.uk/products/1965-ford-falcon-club-wagon-edelbrock |
| 32600-61-A | 1957 Chevrolet Sedan Delivery | Chevrolet | 1:64 | M2-32600-61-A | https://modelmatic.uk/products/1957-chevrolet-sedan-delivery-5 |
| 32600-60-F | 1960 Chrysler 300 F | Chrysler | 1:64 | M2-32600-60-F | https://modelmatic.uk/products/1960-chrysler-300-f |
| 32600-60-E | 1956 Ford F-100 Truck, Mooneyes | Ford | 1:64 | M2-32600-60-E | https://modelmatic.uk/products/1956-ford-f-100-truck-mooneyes |
| 32600-60-D | 1969 Plymouth Barracuda 340 | Plymouth | 1:64 | M2-32600-60-D | https://modelmatic.uk/products/1969-plymouth-barracuda-343 |
| 32600-60-C | 1969 Ford F-100 Ranger Truck | Ford | 1:64 | M2-32600-60-C | https://modelmatic.uk/products/1969-ford-f-100-ranger-truck-3 |
| 32600-60-B | 1967 Chevrolet Nova GASSER, Competition Cams | Chevrolet | 1:64 | M2-32600-60-B | https://modelmatic.uk/products/1967-chevrolet-nova-gasser-competition-cams |
| 32600-60-A | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-32600-60-A | https://modelmatic.uk/products/1966-chevrolet-corvette-435 |
| 32600-59-F | 1988 Ford Mustang GT | Ford | 1:64 | M2-32600-59-F | https://modelmatic.uk/products/1988-ford-mustang-gt-3 |
| 32600-59-E | 1970 GMC 5500 Truck | GMC | 1:64 | M2-32600-59-E | https://modelmatic.uk/products/1970-gmc-5500-truck-1 |
| 32600-59-D | 1969 Dodge Charger Daytona HEMI, MOPAR | Dodge | 1:64 | M2-32600-59-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-mopar-4 |
| 32600-59-C | 1964 Ford Econoline Truck | Ford | 1:64 | M2-32600-59-C | https://modelmatic.uk/products/1964-ford-econoline-truck-1 |
| 32600-59-B | 1957 Chevrolet 150 Handyman Station Wagon | Chevrolet | 1:64 | M2-32600-59-B | https://modelmatic.uk/products/1957-chevrolet-150-handyman-station-wagon-5 |
| 32600-59-A | 1944 Jeep MB, Maui & Sons | Jeep | 1:64 | M2-32600-59-A | https://modelmatic.uk/products/1944-jeep-mb-maui-sons |
| 32500-69-F | 1956 Ford F-100 Stake Bed Truck | Ford | 1:64 | M2-32500-69-F | https://modelmatic.uk/products/1956-ford-f-100-stake-bed-truck |
| 32500-69-E | 1971 Chevrolet Camaro SS 396 | Chevrolet | 1:64 | M2-32500-69-E | https://modelmatic.uk/products/1971-chevrolet-camaro-ss-401 |
| 32500-69-D | 1969 Plymouth Road Runner | Plymouth | 1:64 | M2-32500-69-D | https://modelmatic.uk/products/1969-plymouth-road-runner-5 |
| 32500-69-C | 1964 Dodge A-100 Panel Van, "Pan Am" | Dodge | 1:64 | M2-32500-69-C | https://modelmatic.uk/products/1964-dodge-a-100-panel-van-pan-am |
| 32500-69-B | 1960 VW Double Cab Truck | Volkswagen | 1:64 | M2-32500-69-B | https://modelmatic.uk/products/1960-vw-double-cab-truck-2 |
| 32500-69-A | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32500-69-A | https://modelmatic.uk/products/1959-cadillac-series-67 |
| 32500-67-F | 1968 Chevrolet Camaro SS 350 | Chevrolet | 1:64 | M2-32500-67-F | https://modelmatic.uk/products/1968-chevrolet-camaro-ss-356 |
| 32500-67-E | 1965 Ford Econoline Camper Van, Maui & Sons | Ford | 1:64 | M2-32500-67-E | https://modelmatic.uk/products/1965-ford-econoline-camper-van-maui-sons |
| 32500-67-D | 1959 VW Double Cab Truck | Volkswagen | 1:64 | M2-32500-67-D | https://modelmatic.uk/products/1959-vw-double-cab-truck-1 |
| 32500-67-C | 1949 Studebaker 2R Truck | Other | 1:64 | M2-32500-67-C | https://modelmatic.uk/products/1949-studebaker-2r-truck-6 |
| 32500-67-B | 1970 Nissan Fair Lady Z432 | Nissan | 1:64 | M2-32500-67-B | https://modelmatic.uk/products/1970-nissan-fair-lady-z432-1 |
| 32500-67-A | 1949 Mercury Custom, Bad "Bob" | Mercury | 1:64 | M2-32500-67-A | https://modelmatic.uk/products/1949-mercury-custom-bad-bob |
| 82161-22-F | 1958 Plymouth Fury | Plymouth | 1:64 | M2-82161-22-F | https://modelmatic.uk/products/1958-plymouth-fury-6 |
| 82161-22-E | 1957 Chevrolet Nomad | Chevrolet | 1:64 | M2-82161-22-E | https://modelmatic.uk/products/1957-chevrolet-nomad-3 |
| 82161-22-D | 1956 Ford F-100 Truck | Ford | 1:64 | M2-82161-22-D | https://modelmatic.uk/products/1956-ford-f-100-truck-16 |
| 82161-22-C | 1971 Plymouth Cuda 440 | Plymouth | 1:64 | M2-82161-22-C | https://modelmatic.uk/products/1971-plymouth-cuda-445 |
| 82161-22-B | 1970 Chevrolet El Camino SS 454 "Holley" | Chevrolet | 1:64 | M2-82161-22-B | https://modelmatic.uk/products/1970-chevrolet-el-camino-ss-454-holley |
| 82161-22-A | 1967 Shelby G.T. 500 | Shelby | 1:64 | M2-82161-22-A | https://modelmatic.uk/products/1967-shelby-g-t-510 |
| 31500-HS23 | 1976 Chevrolet Scottsdale 4x4, "Fire Truck" | Chevrolet | 1:64 | M2-31500-HS23 | https://modelmatic.uk/products/1976-chevrolet-scottsdale-4x4-fire-truck-31500-hs23 |
| 31500-HS22 | 1960 VW Delivery Van | Volkswagen | 1:64 | M2-31500-HS22 | https://modelmatic.uk/products/1960-vw-delivery-van-31500-hs22 |
| 32600-GS12 | 1967 Acadian Canso Sport Deluxe (32600-GS12) | Other | 1:64 | M2-32600-GS12 | https://modelmatic.uk/products/1967-acadian-canso-sport-deluxe-32600-gs12 |
| 32600-GS11 | 1965 Ford Econoline Truck Gasser (32600-GS11) | Ford | 1:64 | M2-32600-GS11 | https://modelmatic.uk/products/1965-ford-econoline-truck-gasser-32600-gs11 |
| 34001-09-A | M2 Auto-Wheels 09, 1968 1/2 Mercury Cougar R-Code | Mercury | 1:64 | M2-34001-09-A | https://modelmatic.uk/products/1968-1-2-mercury-cougar-r-code-1 |
| 34001-09-B | M2 Auto-Wheels 09, 1969 Chevrolet Camaro SS 396 | Chevrolet | 1:64 | M2-34001-09-B | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-397 |
| 34001-09-C | M2 Auto-Wheels 09, 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-34001-09-C | https://modelmatic.uk/products/1970-dodge-super-bee-397 |
| 37000-43-A | 1967 Chevrolet Nova, "FOOSE" Cherry Nova | Chevrolet | 1:64 | M2-37000-43-A | https://modelmatic.uk/products/1967-chevrolet-nova-foose-cherry-nova |
| 37000-43-B | 1969 Chevrolet Camaro, "FOOSE" 69 Camaro | Chevrolet | 1:64 | M2-37000-43-B | https://modelmatic.uk/products/1969-chevrolet-camaro-foose-69-camaro-3 |
| 37000-43-C | 1970 Ford Mustang, "FOOSE" Gambler 514 | Ford | 1:64 | M2-37000-43-C | https://modelmatic.uk/products/1970-ford-mustang-foose-gambler-516 |
| 37000-43-D | 1956 Ford F-100 Truck, "FOOSE" Overlord | Ford | 1:64 | M2-37000-43-D | https://modelmatic.uk/products/1956-ford-f-100-truck-foose-overlord-2 |
| 37000-44-A | 1960 VW Delivery Van | Volkswagen | 1:64 | M2-37000-44-A | https://modelmatic.uk/products/1960-vw-delivery-van-7 |
| 37000-44-B | 1971 Chevrolet Camaro SS 396, Holley | Chevrolet | 1:64 | M2-37000-44-B | https://modelmatic.uk/products/1971-chevrolet-camaro-ss-396-holley |
| 37000-44-C | 1971 Plymouth Cuda | Plymouth | 1:64 | M2-37000-44-C | https://modelmatic.uk/products/1971-plymouth-cuda-1 |
| 37000-44-D | 1965 Ford Econoline Van | Ford | 1:64 | M2-37000-44-D | https://modelmatic.uk/products/1965-ford-econoline-van-3 |
| 33000-22-A | 1966 VW Delivery Van USA Model (Release 22) | Volkswagen | 1:64 | M2-33000-22-A | https://modelmatic.uk/products/1966-vw-delivery-van-usa-model-release-22 |
| 33000-22-B | 1966 Ford Mustang GASSER, "Mr Gasket" (Release 22) | Ford | 1:64 | M2-33000-22-B | https://modelmatic.uk/products/1966-ford-mustang-gasser-mr-gasket-release-22 |
| 33000-22-C | 1957 Chevrolet 150 (Release 22) | Chevrolet | 1:64 | M2-33000-22-C | https://modelmatic.uk/products/1957-chevrolet-150-release-22 |
| 33000-23-A | 1941 Willys Coupe (Release 23) | Other | 1:64 | M2-33000-23-A | https://modelmatic.uk/products/1941-willys-coupe-release-23 |
| 33000-23-B | 1965 Ford Econoline Truck "Gasser" (Release 23) | Ford | 1:64 | M2-33000-23-B | https://modelmatic.uk/products/1965-ford-econoline-truck-gasser-release-23 |
| 33000-23-C | 1985 Chevrolet Camaro IROC-Z (Release 23) | Chevrolet | 1:64 | M2-33000-23-C | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-release-23 |
| 36000-52-A | 1960 VW Delivery Van, 1953 VW Beetle Deluxe U.S.A. Model (Maui & Sons) | Volkswagen | 1:64 | M2-36000-52-A | https://modelmatic.uk/products/1960-vw-delivery-van-1953-vw-beetle-deluxe-u-s-a-model-maui-sons |
| 36000-52-B | 1964 Dodge A100 Camper Van, 1941 Willys Coupe | Dodge | 1:64 | M2-36000-52-B | https://modelmatic.uk/products/1964-dodge-a100-camper-van-1941-willys-coupe |
| 36000-52-C | 1964 Ford Econoline Truck, 1988 Ford Mustang GT (Accel) | Ford | 1:64 | M2-36000-52-C | https://modelmatic.uk/products/1964-ford-econoline-truck-1988-ford-mustang-gt-accel |
| 36000-51-A | 1956 Ford COE, 1970 Ford Mustang BOSS 429 | Ford | 1:64 | M2-36000-51-A | https://modelmatic.uk/products/1956-ford-coe-1970-ford-mustang-boss-429 |
| 36000-51-B | 1968 Chevrolet C-60 Truck, 1976 GMC Sierra Grande 15, Custom (Holley) | Chevrolet | 1:64 | M2-36000-51-B | https://modelmatic.uk/products/1968-chevrolet-c-60-truck-1976-gmc-sierra-grande-15-custom-holley |
| 36000-51-C | 1969 Dodge L600, 1971 Dodge Charger, Custom (Mopar) | Dodge | 1:64 | M2-36000-51-C | https://modelmatic.uk/products/1969-dodge-l600-1971-dodge-charger-custom-mopar |
| 36000-50-B | 1966 Dodge L600 COE, 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-36000-50-B | https://modelmatic.uk/products/1966-dodge-l600-coe-1969-dodge-charger-daytona-hemi-1 |
| 36000-50-C | 1956 Ford F-100 Truck, 1949 Mercury Custom (Mooneyes) | Ford | 1:64 | M2-36000-50-C | https://modelmatic.uk/products/1956-ford-f-100-truck-1949-mercury-custom-mooneyes |
| 36000-49-A | 1967 Chevrolet C-60, 1973 Chevrolet Cheyenne | Chevrolet | 1:64 | M2-36000-49-A | https://modelmatic.uk/products/1967-chevrolet-c-60-1973-chevrolet-cheyenne |
| 36000-49-B | 1969 Ford F-100 Ranger Truck, 1966 Ford Mustang Gasser (Crane Cams) | Ford | 1:64 | M2-36000-49-B | https://modelmatic.uk/products/1969-ford-f-100-ranger-truck-1966-ford-mustang-gasser-crane-cams |
| 36000-49-C | 1970 Dodge L600, 1970 Dodge Super Bee | Dodge | 1:64 | M2-36000-49-C | https://modelmatic.uk/products/1970-dodge-l600-1970-dodge-super-bee |
| 39100-HS01 | 1968 Chevrolet C60 Truck (Medium Green Primer) | Chevrolet | 1:64 | M2-39100-HS01 | https://modelmatic.uk/products/1968-chevrolet-c60-truck-medium-green-primer |
| 40100-HS01 | 1973 Chevrolet Cheyenne Super 10 "SQUARE BODY TRUCK" | Chevrolet | 1:24 | M2-124-40100-HS01 | https://modelmatic.uk/products/1-24-1973-chevrolet-cheyenne-super-10-square-body-truck |
| 40300-92A | 1952 VW Beetle Deluxe Model | Volkswagen | 1:24 | M2-124-40300-92A | https://modelmatic.uk/products/1-24-1952-vw-beetle-deluxe-model |
| 40300-91A | 1965 Ford Mustang Fastback 2+2 | Ford | 1:24 | M2-124-40300-91A | https://modelmatic.uk/products/1-24-1965-ford-mustang-fastback-2-2 |
| 40300-90B | 1960 VW Delivery Van, Pan Am | Volkswagen | 1:24 | M2-124-40300-90B | https://modelmatic.uk/products/1-24-1960-vw-delivery-van-pan-am |
| 40300-89B | 1956 Ford F-100, Hurst | Ford | 1:24 | M2-124-40300-89B | https://modelmatic.uk/products/1-24-1956-ford-f-100 |
| 40300-89A | 1970 Datsun 510 (Dark Blue with Wimbledon White Stripes) | Datsun | 1:24 | M2-124-40300-89A | https://modelmatic.uk/products/1-24-1970-datsun-510-dark-blue-with-wimbledon-white-stripes |
| 11228-82-F | 1971 Dodge Charger R/T HEMI, Direct Connection | Dodge | 1:64 | M2-11228-82-F | https://modelmatic.uk/products/1971-dodge-charger-r-t-hemi-direct-connection |
| 11228-82-E | 1971 Chevrolet Camaro SS 396, Holley LS Fest | Chevrolet | 1:64 | M2-11228-82-E | https://modelmatic.uk/products/1971-chevrolet-camaro-ss-396-holley-ls-fest-1 |
| 11228-82-D | 1970 Ford Torino GT 429 SCJ | Ford | 1:64 | M2-11228-82-D | https://modelmatic.uk/products/1970-ford-torino-gt-429-scj-4 |
| 11228-82-C | 1968 Pontiac Firebird 400 H.O., Hays | Pontiac | 1:64 | M2-11228-82-C | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-hays |
| 11228-82-B | 1957 Chrysler 300C, Weiand | Chrysler | 1:64 | M2-11228-82-B | https://modelmatic.uk/products/1957-chrysler-300c-weiand-1 |
| 11228-82-A | 1954 Studebaker 3R Truck | Other | 1:64 | M2-11228-82-A | https://modelmatic.uk/products/1954-studebaker-3r-truck-6 |
| 11228-79-F | 1969 Plymouth Road Runner 440, Speed Dawg | Plymouth | 1:64 | M2-11228-79-F | https://modelmatic.uk/products/1969-plymouth-road-runner-440-speed-dawg-1 |
| 11228-79-E | 1968 Chevrolet Camaro SS 350 | Chevrolet | 1:64 | M2-11228-79-E | https://modelmatic.uk/products/1968-chevrolet-camaro-ss-355 |
| 11228-79-D | 1966 Ford Mustang Fastback 2+2 289, Hays | Ford | 1:64 | M2-11228-79-D | https://modelmatic.uk/products/1966-ford-mustang-fastback-2-2-289-hays-1 |
| 11228-79-C | 1966 Dodge Charger HEMI, NOS | Dodge | 1:64 | M2-11228-79-C | https://modelmatic.uk/products/1966-dodge-charger-hemi-nos |
| 11228-79-B | 1958 GMC 100 Step Side, Earl's Performance Plumbing | GMC | 1:64 | M2-11228-79-B | https://modelmatic.uk/products/1958-gmc-100-step-side-earls-performance-plumbing |
| 11228-79-A | 1957 Ford Fairlane 500, Inglese | Ford | 1:64 | M2-11228-79-A | https://modelmatic.uk/products/1957-ford-fairlane-500-inglese |
| 11228-77-F | 1968 Pontiac Firebird 400 H.O. | Pontiac | 1:64 | M2-11228-77-F | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-6 |
| 11228-77-E | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-11228-77-E | https://modelmatic.uk/products/1966-chevrolet-corvette-434 |
| 11228-77-D | 1957 Chrysler 300C, Edelbrock | Chrysler | 1:64 | M2-11228-77-D | https://modelmatic.uk/products/1957-chrysler-300c-edelbrock-1 |
| 11228-77-C | 1956 Ford F-100 Truck | Ford | 1:64 | M2-11228-77-C | https://modelmatic.uk/products/1956-ford-f-100-truck-15 |
| 11228-77-B | 1970 Ford Torino GT 429 SCJ | Ford | 1:64 | M2-11228-77-B | https://modelmatic.uk/products/1970-ford-torino-gt-429-scj-3 |
| 11228-77-A | 1969 Dodge Daytona Charger | Dodge | 1:64 | M2-11228-77-A | https://modelmatic.uk/products/1969-dodge-daytona-charger |
| 32500-65-F | 1968 Ford Mustang GT | Ford | 1:64 | M2-32500-65-F | https://modelmatic.uk/products/1968-ford-mustang-gt-3 |
| 32500-65-E | 1967 Chevrolet Nova Gasser | Chevrolet | 1:64 | M2-32500-65-E | https://modelmatic.uk/products/1967-chevrolet-nova-gasser |
| 32500-65-D | 1961 VW Double Cab Truck USA Model, Hurst | Volkswagen | 1:64 | M2-32500-65-D | https://modelmatic.uk/products/1961-vw-double-cab-truck-usa-model-hurst |
| 32500-65-C | 1957 Chrysler 300 C | Chrysler | 1:64 | M2-32500-65-C | https://modelmatic.uk/products/1957-chrysler-300-c |
| 32500-65-B | 1976 GMC Sierra Grande 15, Custom | GMC | 1:64 | M2-32500-65-B | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-custom-1 |
| 32500-65-A | 1970 Ford C-600 | Ford | 1:64 | M2-32500-65-A | https://modelmatic.uk/products/1970-ford-c-602 |
| 32500-64-F | 1970 Datsun 510 | Datsun | 1:64 | M2-32500-64-F | https://modelmatic.uk/products/1970-datsun-513 |
| 32500-64-E | 1966 Shelby G.T. 350, E-T Wheels | Shelby | 1:64 | M2-32500-64-E | https://modelmatic.uk/products/1966-shelby-g-t-350-e-t-wheels |
| 32500-64-D | 1965 Ford Econoline Truck | Ford | 1:64 | M2-32500-64-D | https://modelmatic.uk/products/1965-ford-econoline-truck |
| 32500-64-C | 1964 Dodge A100 Panel Van, Pan Am | Dodge | 1:64 | M2-32500-64-C | https://modelmatic.uk/products/1964-dodge-a100-panel-van-pan-am |
| 32500-64-B | 1955 Chevrolet Bel Air Gasser | Chevrolet | 1:64 | M2-32500-64-B | https://modelmatic.uk/products/1955-chevrolet-bel-air-gasser |
| 32500-64-A | 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-32500-64-A | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-3 |
| 32500-68-F | 1965 Ford Econoline Delivery Van, "Schwinn" | Ford | 1:64 | M2-32500-68-F | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-schwinn |
| 32500-68-E | 1960 VW Delivery Van Shorty, Pan Am | Volkswagen | 1:64 | M2-32500-68-E | https://modelmatic.uk/products/1960-vw-delivery-van-shorty-pan-am |
| 32500-68-D | 1957 Mack Model N Tow Truck | Mack | 1:64 | M2-32500-68-D | https://modelmatic.uk/products/1957-mack-model-n-tow-truck |
| 32500-68-C | 1976 Datsun Truck | Datsun | 1:64 | M2-32500-68-C | https://modelmatic.uk/products/1976-datsun-truck-2 |
| 32500-68-B | 1973 Chevrolet Cheyenne 10 | Chevrolet | 1:64 | M2-32500-68-B | https://modelmatic.uk/products/1973-chevrolet-cheyenne-12 |
| 32500-68-A | 1970 Ford F-100 Custom 4x4 | Ford | 1:64 | M2-32500-68-A | https://modelmatic.uk/products/1970-ford-f-100-custom-4x4-2 |
| 82161-21-F | 1969 Pontiac GTO Judge "Hurst" | Pontiac | 1:64 | M2-82161-21-F | https://modelmatic.uk/products/1969-pontiac-gto-judge-hurst |
| 82161-21-E | 1957 Chevrolet 150 | Chevrolet | 1:64 | M2-82161-21-E | https://modelmatic.uk/products/1957-chevrolet-151 |
| 82161-21-D | 1953 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-82161-21-D | https://modelmatic.uk/products/1953-chevrolet-3100-truck-3 |
| 82161-21-C | 1949 Mercury | Mercury | 1:64 | M2-82161-21-C | https://modelmatic.uk/products/1949-mercury |
| 82161-21-B | 1970 Mercury Cougar Elimator | Mercury | 1:64 | M2-82161-21-B | https://modelmatic.uk/products/1970-mercury-cougar-elimator |
| 82161-21-A | 1970 Dodge Challenger R/T 440 | Dodge | 1:64 | M2-82161-21-A | https://modelmatic.uk/products/1970-dodge-challenger-r-t-440 |
| 32600-58-F | 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-32600-58-F | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-4 |
| 32600-58-E | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-32600-58-E | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-19 |
| 32600-58-D | 1971 Dodge Charger Super Bee | Dodge | 1:64 | M2-32600-58-D | https://modelmatic.uk/products/1971-dodge-charger-super-bee-1 |
| 32600-58-C | 1970 Ford Torino Cobra | Ford | 1:64 | M2-32600-58-C | https://modelmatic.uk/products/1970-ford-torino-cobra-9 |
| 32600-58-B | 1969 Pontiac GTO Judge | Pontiac | 1:64 | M2-32600-58-B | https://modelmatic.uk/products/1969-pontiac-gto-judge-11 |
| 32600-58-A | 1988 Ford Mustang GT | Ford | 1:64 | M2-32600-58-A | https://modelmatic.uk/products/1988-ford-mustang-gt-2 |
| 32600-57-F | 1950 Oldsmobile 88, Holley | Oldsmobile | 1:64 | M2-32600-57-F | https://modelmatic.uk/products/1950-oldsmobile-90 |
| 32600-57-E | 1959 VW Microbus Deluxe U.S.A. Model, Maui and Sons | Volkswagen | 1:64 | M2-32600-57-E | https://modelmatic.uk/products/1959-vw-microbus-deluxe-u-s-a-model-maui-and-sons |
| 32600-57-D | 1958 Chevrolet LCF Spartan 60 | Chevrolet | 1:64 | M2-32600-57-D | https://modelmatic.uk/products/1958-chevrolet-lcf-spartan-60 |
| 32600-57-C | 1944 Jeep MB | Jeep | 1:64 | M2-32600-57-C | https://modelmatic.uk/products/1944-jeep-mb |
| 32600-57-B | 1971 Dodge Charger Super Bee | Dodge | 1:64 | M2-32600-57-B | https://modelmatic.uk/products/1971-dodge-charger-super-bee |
| 32600-57-A | 1966 Ford Mustang Gasser | Ford | 1:64 | M2-32600-57-A | https://modelmatic.uk/products/1966-ford-mustang-gasser |
| 32600-56-F | 1968 Chevrolet Camaro SS 350, Accel | Chevrolet | 1:64 | M2-32600-56-F | https://modelmatic.uk/products/1968-chevrolet-camaro-ss-350-accel |
| 32600-56-E | 1966 Ford Mustang Gasser - Crane Cams | Ford | 1:64 | M2-32600-56-E | https://modelmatic.uk/products/1966-ford-mustang-gasser-crane-cams |
| 32600-56-D | 1965 Ford Econoline Truck | Ford | 1:64 | M2-32600-56-D | https://modelmatic.uk/products/1965-ford-econoline-truck-1 |
| 32600-56-C | 1965 Dodge A100 Camper Van | Dodge | 1:64 | M2-32600-56-C | https://modelmatic.uk/products/1965-dodge-a100-camper-van |
| 32600-56-B | 1959 Chevrolet Apache De Luxe Fleetside, Spam | Chevrolet | 1:64 | M2-32600-56-B | https://modelmatic.uk/products/1959-chevrolet-apache-de-luxe-fleetside-spam |
| 32600-56-A | 1941 Willys Coupe Gasser | Other | 1:64 | M2-32600-56-A | https://modelmatic.uk/products/1941-willys-coupe-gasser |
| 32600-55-F | 1976 GMC Sierra Grande 15 4x4 | GMC | 1:64 | M2-32600-55-F | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-4x4 |
| 32600-55-E | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-32600-55-E | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-12 |
| 32600-55-D | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-32600-55-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-13 |
| 32600-55-C | 1957 Chevrolet Bel Air Gasser | Chevrolet | 1:64 | M2-32600-55-C | https://modelmatic.uk/products/1957-chevrolet-bel-air-gasser-1 |
| 32600-55-B | 1960 VW Delivery Van, Mooneyes | Volkswagen | 1:64 | M2-32600-55-B | https://modelmatic.uk/products/1960-vw-delivery-van-mooneyes |
| 32600-55-A | 1987 Ford Mustang GT Custom | Ford | 1:64 | M2-32600-55-A | https://modelmatic.uk/products/1987-ford-mustang-gt-custom |
| 34001-08-A | M2 Auto-Wheels 08, 1969 Pontiac GTO | Pontiac | 1:64 | M2-34001-08-A | https://modelmatic.uk/products/1969-pontiac-gto-8 |
| 34001-08-C | M2 Auto-Wheels 08, 1971 Dodge Charger R/T 440 6-Pack | Dodge | 1:64 | M2-34001-08-C | https://modelmatic.uk/products/1971-dodge-charger-r-t-440-6-pack-4 |
| 34001-08-B | M2 Auto-Wheels 08, 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-34001-08-B | https://modelmatic.uk/products/1970-ford-mustang-boss-308 |
| 37000-42-D | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-37000-42-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-12 |
| 37000-42-C | 1969 Ford Mustang BOSS 429 | Ford | 1:64 | M2-37000-42-C | https://modelmatic.uk/products/1969-ford-mustang-boss-436 |
| 37000-42-B | 1967 Shelby G.T. 500 | Shelby | 1:64 | M2-37000-42-B | https://modelmatic.uk/products/1967-shelby-g-t-509 |
| 37000-42-A | 1953 Chevrolet 3100 Truck (Comp Cams) | Chevrolet | 1:64 | M2-37000-42-A | https://modelmatic.uk/products/1953-chevrolet-3100-truck-comp-cams |
| 37000-41-D | 1969 Ford F-100 Ranger 4x4 | Ford | 1:64 | M2-37000-41-D | https://modelmatic.uk/products/1969-ford-f-100-ranger-4x4-2 |
| 37000-41-C | 1968 Shelby G.T. 500KR | Shelby | 1:64 | M2-37000-41-C | https://modelmatic.uk/products/1968-shelby-g-t-500kr-4 |
| 37000-41-B | 1956 V.W. Beetle Deluxe USA Model | Other | 1:64 | M2-37000-41-B | https://modelmatic.uk/products/1956-v-w-beetle-deluxe-usa-model |
| 37000-41-A | 1955 Chevrolet Bel Air | Chevrolet | 1:64 | M2-37000-41-A | https://modelmatic.uk/products/1955-chevrolet-bel-air-6 |
| 37000-38-D | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-37000-38-D | https://modelmatic.uk/products/1970-dodge-super-bee-396 |
| 37000-38-C | 1965 Ford Econoline Delivery Van | Ford | 1:64 | M2-37000-38-C | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-8 |
| 37000-38-B | 1960 VW Delivery Van | Volkswagen | 1:64 | M2-37000-38-B | https://modelmatic.uk/products/1960-vw-delivery-van-6 |
| 37000-38-A | 1976 Datsun Truck | Datsun | 1:64 | M2-37000-38-A | https://modelmatic.uk/products/1976-datsun-truck-1 |
| 37000-37-D | 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-37000-37-D | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-2 |
| 37000-37-C | 1966 Dodge Charger Gasser (Hurst) | Dodge | 1:64 | M2-37000-37-C | https://modelmatic.uk/products/1966-dodge-charger-gasser-hurst |
| 37000-37-B | 1965 Ford Econoline Display Van (FoMoCo) | Ford | 1:64 | M2-37000-37-B | https://modelmatic.uk/products/1965-ford-econoline-display-van-fomoco |
| 37000-37-A | 1954 Chevrolet 3100 Truck (Comp Cams) | Chevrolet | 1:64 | M2-37000-37-A | https://modelmatic.uk/products/1954-chevrolet-3100-truck-comp-cams-1 |
| 36000-48-C | 1968 Chevrolet C60 Truck, 1958 Chevrolet Apache Truck (Maui & Sons) | Chevrolet | 1:64 | M2-36000-48-C | https://modelmatic.uk/products/1968-chevrolet-c60-truck-1958-chevrolet-apache-truck-maui-sons |
| 36000-48-B | 1960 Double Cab Truck U.S.A. Model, 1967 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-36000-48-B | https://modelmatic.uk/products/1960-double-cab-truck-u-s-a-model-1967-vw-beetle-deluxe-u-s-a-model |
| 36000-48-A | 1970 Ford C-950, 1970 Ford Mustang BOSS 429 | Ford | 1:64 | M2-36000-48-A | https://modelmatic.uk/products/1970-ford-c-950-1970-ford-mustang-boss-429 |
| 36000-46-C | 1970 Dodge L600, 1941 Willys Coupe Gasser (Holley) | Dodge | 1:64 | M2-36000-46-C | https://modelmatic.uk/products/1970-dodge-l600-1941-willys-coupe-gasser-holley |
| 36000-46-B | 1966 Ford Bronco, 1966 Shelby Mustang GT 350 (Cobra) | Ford | 1:64 | M2-36000-46-B | https://modelmatic.uk/products/1966-ford-bronco-1966-shelby-mustang-gt-350-cobra |
| 36000-46-A | 1973 Chevrolet Truck - Fleet Side Bed, 1967 Chevrolet C-60 Truck | Chevrolet | 1:64 | M2-36000-46-A | https://modelmatic.uk/products/1973-chevrolet-truck-fleet-side-bed-1967-chevrolet-c-60-truck |
| 36000-45-C | 1958 Dodge COE Truck (Comp Cams), 1941 Willys Coupe Gasser | Dodge | 1:64 | M2-36000-45-C | https://modelmatic.uk/products/1958-dodge-coe-truck-comp-cams-1941-willys-coupe-gasser |
| 36000-45-B | 1990 Ford C-8000, 1988 Ford Mustang GT, Custom | Ford | 1:64 | M2-36000-45-B | https://modelmatic.uk/products/1990-ford-c-8000-1988-ford-mustang-gt-custom |
| 36000-45-A | 1973 Chevrolet Cheyenne 10, 1970 Chevrolet Chevelle Malibu SS 454 | Chevrolet | 1:64 | M2-36000-45-A | https://modelmatic.uk/products/1973-chevrolet-cheyenne-10-1970-chevrolet-chevelle-malibu-ss-454 |
| 36000-44-A | 1970 Ford C-600 Truck, 1966 Ford Mustang Gasser, B&M Racing | Ford | 1:64 | M2-36000-44-A | https://modelmatic.uk/products/1970-ford-c-600-truck-1966-ford-mustang-gasser-b-m-racing |
| 36000-44-B | 1967 Chevrolet C60 Truck, 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-36000-44-B | https://modelmatic.uk/products/1967-chevrolet-c60-truck-1985-chevrolet-camaro-iroc-z |
| 36000-44-C | 1966 Dodge L600 COE, 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-36000-44-C | https://modelmatic.uk/products/1966-dodge-l600-coe-1969-dodge-charger-daytona-hemi |
| 40300-88A | 1960 VW Delivery Van | Volkswagen | 1:24 | M2-124-40300-88A | https://modelmatic.uk/products/1-24-1960-vw-delivery-van |
| 40300-87A | 1957 Chevrolet 210 Hard Top (Weiand) | Chevrolet | 1:24 | M2-124-40300-87A | https://modelmatic.uk/products/1-24-1957-chevrolet-210-hard-top-weiand |
| 40300-86B | 1958 Apache Cameo Truck (Mooneyes) | Other | 1:24 | M2-124-40300-86B | https://modelmatic.uk/products/1-24-1958-apache-cameo-truck-mooneyes |
| 40300-86A | 1970 Ford Mustang Mach 1 428 | Ford | 1:24 | M2-124-40300-86A | https://modelmatic.uk/products/1-24-1970-ford-mustang-mach-1-428 |
| 40300-84B | 1970 Ford Mustang BOSS 302 | Ford | 1:24 | M2-124-40300-84B | https://modelmatic.uk/products/1-24-1970-ford-mustang-boss-302 |
| 40300-83B | 1970 Nissan Fairlady Z432 | Nissan | 1:24 | M2-124-40300-83B | https://modelmatic.uk/products/1-24-1970-nissan-fair-lady-z432 |
| 40300-83A | 1969 Chevrolet Camaro Z/28 | Chevrolet | 1:24 | M2-124-40300-83A | https://modelmatic.uk/products/1-24-1969-chevrolet-camaro-z-28 |
| 40300-82B | 1960 VW Delivery Van (Spam) | Volkswagen | 1:24 | M2-124-40300-82B | https://modelmatic.uk/products/1-24-1960-vw-delivery-van-spam |
| 11228-78-F | 1970 Ford Mustang 428 SCJ, "Cobra Jet" | Ford | 1:64 | M2-11228-78-F | https://modelmatic.uk/products/1970-ford-mustang-428-scj-cobra-jet |
| 11228-78-E | 1969 Dodge Charger Daytona HEMI, "Hooker" | Dodge | 1:64 | M2-11228-78-E | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-hooker-1 |
| 11228-78-D | 1967 Chevrolet Nova SS, "Thumpr Cams" | Chevrolet | 1:64 | M2-11228-78-D | https://modelmatic.uk/products/1967-chevrolet-nova-ss-thumpr-cams-1 |
| 11228-78-C | 1957 Chevrolet Bel Air, “Holley” LS Fest | Chevrolet | 1:64 | M2-11228-78-C | https://modelmatic.uk/products/1957-chevrolet-bel-air-holley-ls-fest |
| 11228-78-B | 1949 Mercury Custom, "Holley" Carburetor Co. | Mercury | 1:64 | M2-11228-78-B | https://modelmatic.uk/products/1949-mercury-custom-holley-carburetor-co |
| 11228-78-A | 1970 Dodge Super Bee 440, "Racing Transmission & Converters" | Dodge | 1:64 | M2-11228-78-A | https://modelmatic.uk/products/1970-dodge-super-bee-440-racing-transmission-converters |
| 11228-76-F | 1968 Chevrolet Camaro SS 350, Flowtech Exhaust | Chevrolet | 1:64 | M2-11228-76-F | https://modelmatic.uk/products/1968-chevrolet-camaro-ss-350-flowtech-exhaust |
| 11228-76-E | 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-11228-76-E | https://modelmatic.uk/products/1958-chevrolet-impala-7 |
| 11228-76-D | 1966 Ford F-100 Truck, Maui & Sons | Ford | 1:64 | M2-11228-76-D | https://modelmatic.uk/products/1966-ford-f-100-truck-maui-sons |
| 11228-76-C | 1954 Studebaker 3R Truck | Other | 1:64 | M2-11228-76-C | https://modelmatic.uk/products/1954-studebaker-3r-truck-5 |
| 11228-76-B | 1969 Plymouth Road Runner 440 6-Pack | Plymouth | 1:64 | M2-11228-76-B | https://modelmatic.uk/products/1969-plymouth-road-runner-440-6-pack-7 |
| 11228-76-A | 1968 Mercury Cougar XR-7 | Mercury | 1:64 | M2-11228-76-A | https://modelmatic.uk/products/1968-mercury-cougar-xr-7 |
| 11228-75-F | 1971 Dodge Charger Custom, Mopar | Dodge | 1:64 | M2-11228-75-F | https://modelmatic.uk/products/1971-dodge-charger-custom-mopar |
| 11228-75-E | 1970 Ford Mustang BOSS 429, Mallory | Ford | 1:64 | M2-11228-75-E | https://modelmatic.uk/products/1970-ford-mustang-boss-429-mallory |
| 11228-75-D | 1969 Chevrolet Camaro SS RS | Chevrolet | 1:64 | M2-11228-75-D | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-5 |
| 11228-75-C | 1968 Ford Mustang GT 390 | Ford | 1:64 | M2-11228-75-C | https://modelmatic.uk/products/1968-ford-mustang-gt-393 |
| 11228-75-B | 1966 Dodge Charger 383 | Dodge | 1:64 | M2-11228-75-B | https://modelmatic.uk/products/1966-dodge-charger-392 |
| 11228-75-A | 1958 Chevrolet Apache Truck, Weiand | Chevrolet | 1:64 | M2-11228-75-A | https://modelmatic.uk/products/1958-chevrolet-apache-truck-weiand |
| 11228-74-F | 1971 Dodge Charger R/T 440 6-Pack, Turtle Wax | Dodge | 1:64 | M2-11228-74-F | https://modelmatic.uk/products/1971-dodge-charger-r-t-440-6-pack-turtle-wax |
| 11228-74-E | 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-11228-74-E | https://modelmatic.uk/products/1970-ford-mustang-boss-307 |
| 11228-74-D | 1970 Ford Torino Cobra, FoMoCo | Ford | 1:64 | M2-11228-74-D | https://modelmatic.uk/products/1970-ford-torino-cobra-fomoco |
| 11228-74-C | 1969 Pontiac GTO - Hurst | Pontiac | 1:64 | M2-11228-74-C | https://modelmatic.uk/products/1969-pontiac-gto-hurst |
| 11228-74-B | 1967 Chevrolet Camaro SS/RS 396, B&M Racing | Chevrolet | 1:64 | M2-11228-74-B | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-rs-396-b-m-racing |
| 11228-74-A | 1971 Plymouth Cuda | Plymouth | 1:64 | M2-11228-74-A | https://modelmatic.uk/products/1971-plymouth-cuda |
| 11228-73-F | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-11228-73-F | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-18 |
| 11228-73-E | 1970 Ford Mustang BOSS 429, SPAM | Ford | 1:64 | M2-11228-73-E | https://modelmatic.uk/products/1970-ford-mustang-boss-429-spam |
| 11228-73-D | 1970 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-11228-73-D | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-6 |
| 11228-73-C | 1966 Dodge Charger 383 | Dodge | 1:64 | M2-11228-73-C | https://modelmatic.uk/products/1966-dodge-charger-391 |
| 11228-73-B | 1957 Chevrolet Bel Air, Mooneyes | Chevrolet | 1:64 | M2-11228-73-B | https://modelmatic.uk/products/1957-chevrolet-bel-air-mooneyes-1 |
| 11228-73-A | 1956 Ford F-100 Truck, Pam Am | Ford | 1:64 | M2-11228-73-A | https://modelmatic.uk/products/1956-ford-f-100-truck-pam-am |
| 33000-21-A | 1953 VW Beetle Deluxe U.S.A. Model (Release 21) | Volkswagen | 1:64 | M2-33000-21-A | https://modelmatic.uk/products/1953-vw-beetle-deluxe-u-s-a-model-release-21 |
| 33000-21-B | 1966 Ford Bronco (Release 21) | Ford | 1:64 | M2-33000-21-B | https://modelmatic.uk/products/1966-ford-bronco-release-21 |
| 33000-21-C | 1966 Dodge Charger HEMI, MOPAR (Release 21) | Dodge | 1:64 | M2-33000-21-C | https://modelmatic.uk/products/1966-dodge-charger-hemi-mopar-release-21 |
| 33000-20-A | 1941 Willys Coupe, Holley (Release 20) | Other | 1:64 | M2-33000-20-A | https://modelmatic.uk/products/1941-willys-coupe-holley-release-20 |
| 33000-20-B | 1969 Chevrolet Camaro Z/28 RS, Mooneyes (Release 20) | Chevrolet | 1:64 | M2-33000-20-B | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-rs-mooneyes-release-20 |
| 33000-20-C | 1969 Ford F-100 Ranger 4x4, FoMoCo (Release 20) | Ford | 1:64 | M2-33000-20-C | https://modelmatic.uk/products/1969-ford-f-100-ranger-4x4-fomoco-release-20 |
| 32600-GS10 | 1941 Willys Coupe Gasser (32600-GS10) | Other | 1:64 | M2-32600-GS10 | https://modelmatic.uk/products/1941-willys-coupe-gasser-32600-gs10 |
| 32600-GS09 | 1957 Chevrolet Sedan Delivery, Competition Cams (32600-GS09) | Chevrolet | 1:64 | M2-32600-GS09 | https://modelmatic.uk/products/1957-chevrolet-sedan-delivery-competition-cams-32600-gs09 |
| 32600-GS08 | 1955 Chevrolet Bel Air Gasser, Mooneyes (32600-GS08) | Chevrolet | 1:64 | M2-32600-GS08 | https://modelmatic.uk/products/1955-chevrolet-bel-air-gasser-mooneyes-32600-gs08 |
| 31500-HS21 | 1966 Ford Bronco | Ford | 1:64 | M2-31500-HS21 | https://modelmatic.uk/products/1966-ford-bronco-31500-hs21 |
| 31500-HS19 | 1979 Chevrolet Silverado "Mongoose" | Chevrolet | 1:64 | M2-31500-HS19 | https://modelmatic.uk/products/1979-chevrolet-silverado-mongoose-31500-hs19 |
| 31500-HS18 | 1957 Chevrolet Sedan Delivery "Mooneyes" | Chevrolet | 1:64 | M2-31500-HS18 | https://modelmatic.uk/products/1957-chevrolet-sedan-delivery-mooneyes-31500-hs18 |
| 31500-HS17 | 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-31500-HS17 | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-31500-hs17 |
| 37000-40-D | 1979 Chevrolet Scottsdale | Chevrolet | 1:64 | M2-37000-40-D | https://modelmatic.uk/products/1979-chevrolet-scottsdale-1 |
| 37000-40-C | 1967 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-37000-40-C | https://modelmatic.uk/products/1967-vw-beetle-deluxe-u-s-a-model-5 |
| 37000-40-B | 1966 Dodge Charger Gasser | Dodge | 1:64 | M2-37000-40-B | https://modelmatic.uk/products/1966-dodge-charger-gasser-2 |
| 37000-40-A | 1985 Chevrolet Camaro IROC-Z | Chevrolet | 1:64 | M2-37000-40-A | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z-1 |
| 39200-MJS05 | 1968 Chevrolet C60 Truck & 1976 GMC Sierra Grande 15, Custom (Mooneyes) | Chevrolet | 1:64 | M2-39200-MJS05 | https://modelmatic.uk/products/1968-chevrolet-c60-truck-1976-gmc-sierra-grande-15-custom-mooneyes |
| 11228-70-F | 1969 Dodge Charger Daytona HEMI (Mopar) | Dodge | 1:64 | M2-11228-70-F | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-mopar-3 |
| 11228-70-E | 1969 Plymouth Road Runner 440 (Weiand) | Plymouth | 1:64 | M2-11228-70-E | https://modelmatic.uk/products/1969-plymouth-road-runner-440-weiand |
| 11228-70-D | 1966 Chevrolet Corvette 427 (Edelbrock) | Chevrolet | 1:64 | M2-11228-70-D | https://modelmatic.uk/products/1966-chevrolet-corvette-427-edelbrock-1 |
| 11228-70-C | 1957 Ford Fairlane 500 (Accel) | Ford | 1:64 | M2-11228-70-C | https://modelmatic.uk/products/1957-ford-fairlane-500-accel |
| 11228-70-B | 1957 Chevrolet Bel Air (NOS) | Chevrolet | 1:64 | M2-11228-70-B | https://modelmatic.uk/products/1957-chevrolet-bel-air-nos-1 |
| 11228-70-A | 1970 Ford Mustang BOSS 302 (Racepak) | Ford | 1:64 | M2-11228-70-A | https://modelmatic.uk/products/1970-ford-mustang-boss-302-racepak |
| 32500-63-F | 1973 Chevrolet Cheyenne 10 | Chevrolet | 1:64 | M2-32500-63-F | https://modelmatic.uk/products/1973-chevrolet-cheyenne-11 |
| 32500-63-E | 1972 Ford F-250 Explorer 4x4 | Ford | 1:64 | M2-32500-63-E | https://modelmatic.uk/products/1972-ford-f-250-explorer-4x4 |
| 32500-63-D | 1970 GMC 5500 Truck | GMC | 1:64 | M2-32500-63-D | https://modelmatic.uk/products/1970-gmc-5500-truck |
| 32500-63-C | 1970 Dodge A100 Panel Van | Dodge | 1:64 | M2-32500-63-C | https://modelmatic.uk/products/1970-dodge-a100-panel-van |
| 32500-63-B | 1964 Ford Econoline Truck | Ford | 1:64 | M2-32500-63-B | https://modelmatic.uk/products/1964-ford-econoline-truck |
| 32500-63-A | 1959 GMC Fleetside Truck 4-4 | GMC | 1:64 | M2-32500-63-A | https://modelmatic.uk/products/1959-gmc-fleetside-truck-4-4 |
| 32600-54-F | 1969 Ford F-100 Ranger 4x4 | Ford | 1:64 | M2-32600-54-F | https://modelmatic.uk/products/1969-ford-f-100-ranger-4x4-1 |
| 32600-54-E | 1969 Dodge Charger Daytona HEMI (Mopar) | Dodge | 1:64 | M2-32600-54-E | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-mopar-2 |
| 32600-54-D | 1969 Chevrolet Camaro Z/28 (Hurst) | Chevrolet | 1:64 | M2-32600-54-D | https://modelmatic.uk/products/1969-chevrolet-camaro-z-31 |
| 32600-54-C | 1985 Chevrolet Camaro IROC-Z (Goodyear) | Chevrolet | 1:64 | M2-32600-54-C | https://modelmatic.uk/products/1985-chevrolet-camaro-iroc-z |
| 32600-54-B | 1965 Ford Econoline Truck (Mr Gasket) | Ford | 1:64 | M2-32600-54-B | https://modelmatic.uk/products/1965-ford-econoline-truck-mr-gasket |
| 32600-54-A | 1956 Ford F-100 Truck (Comp Cams) | Ford | 1:64 | M2-32600-54-A | https://modelmatic.uk/products/1956-ford-f-100-truck-comp-cams |
| 82161-20-F | 1970 Chevrolet El Camino SS 454 | Chevrolet | 1:64 | M2-82161-20-F | https://modelmatic.uk/products/1970-chevrolet-el-camino-ss-455 |
| 82161-20-E | 1969 Ford Mustang BOSS 429 | Ford | 1:64 | M2-82161-20-E | https://modelmatic.uk/products/1969-ford-mustang-boss-435 |
| 82161-20-D | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-82161-20-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-11 |
| 82161-20-C | 1958 Plymouth Fury | Plymouth | 1:64 | M2-82161-20-C | https://modelmatic.uk/products/1958-plymouth-fury-5 |
| 82161-20-B | 1957 Chevrolet Nomad | Chevrolet | 1:64 | M2-82161-20-B | https://modelmatic.uk/products/1957-chevrolet-nomad-2 |
| 82161-20-A | 1956 Ford F100 Truck | Ford | 1:64 | M2-82161-20-A | https://modelmatic.uk/products/1956-ford-f100-truck-2 |
| 36000-43-C | 1970 Dodge L600, 1960 Plymouth Road Runner 440 6-Pack (VP Racing) | Dodge | 1:64 | M2-36000-43-C | https://modelmatic.uk/products/1970-dodge-l600-1960-plymouth-road-runner-440-6-pack-vp-racing |
| 36000-43-B | 1966 Ford C-950 Truck, 1972 Ford F-250 Explorer 4x4 (Holley) | Ford | 1:64 | M2-36000-43-B | https://modelmatic.uk/products/1966-ford-c-950-truck-1972-ford-f-250-explorer-4x4-holley |
| 36000-43-A | 1957 Chevrolet Bel Air, Custom, 1957 Chevrolet Bel Air, Custom | Chevrolet | 1:64 | M2-36000-43-A | https://modelmatic.uk/products/1957-chevrolet-bel-air-custom-1957-chevrolet-bel-air-custom |
| 36000-42-C | 1967 Chevrolet C60 Truck, 1957 Chevrolet Bel Air Gasser (Edelbrock Equipped) | Chevrolet | 1:64 | M2-36000-42-C | https://modelmatic.uk/products/1967-chevrolet-c60-truck-1957-chevrolet-bel-air-gasser-edelbrock-equipped |
| 36000-42-B | 1966 Ford C-950, 1987 Ford Mustang GT | Ford | 1:64 | M2-36000-42-B | https://modelmatic.uk/products/1966-ford-c-950-1987-ford-mustang-gt |
| 36000-42-A | 1966 Dodge L600 COE, 1966 Dodge Charger HEMI (Hurst) | Dodge | 1:64 | M2-36000-42-A | https://modelmatic.uk/products/1966-dodge-l600-coe-1966-dodge-charger-hemi-hurst |
| 36000-41-C | 1970 Chevrolet C60 Truck, 1985 Chevrolet Camaro - IROC-Z | Chevrolet | 1:64 | M2-36000-41-C | https://modelmatic.uk/products/1970-chevrolet-c60-truck-1985-chevrolet-camaro-iroc-z |
| 36000-41-B | 1965 Ford C-950 Truck, 1965 Ford Econoline Truck (Hurst) | Ford | 1:64 | M2-36000-41-B | https://modelmatic.uk/products/1965-ford-c-950-truck-1965-ford-econoline-truck-hurst |
| 36000-41-A | 1959 VW Double Cab Truck USA Model, 1960 VW Delivery Van (Maui & Sons) | Volkswagen | 1:64 | M2-36000-41-A | https://modelmatic.uk/products/1959-vw-double-cab-truck-usa-model-1960-vw-delivery-van-maui-sons |
| 37000-36-D | 1971 Plymouth Cuda (426 MOPAR) | Plymouth | 1:64 | M2-37000-36-D | https://modelmatic.uk/products/1971-plymouth-cuda-426-mopar-1 |
| 37000-36-A | 1967 Shelby G.T. 500 (Goodyear Tyres) | Shelby | 1:64 | M2-37000-36-A | https://modelmatic.uk/products/1967-shelby-g-t-500-goodyear-tyres |
| 37000-36-C | 1970 Nissan Fair Lady Z432 (Nissan Motor Co.) | Nissan | 1:64 | M2-37000-36-C | https://modelmatic.uk/products/1970-nissan-fair-lady-z432-nissan-motor-co |
| 37000-36-B | 1969 Chevrolet Camaro SS/RS (Hooker Blackheart) | Chevrolet | 1:64 | M2-37000-36-B | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-hooker-blackheart |
| 37000-35-D | 1969 Chevrolet Camaro (Foose) | Chevrolet | 1:64 | M2-37000-35-D | https://modelmatic.uk/products/1969-chevrolet-camaro-foose |
| 37000-35-C | 1968 Shelby G.T. 500KR | Shelby | 1:64 | M2-37000-35-C | https://modelmatic.uk/products/1968-shelby-g-t-500kr-3 |
| 37000-35-B | 1967 Dodge A-100 Panel Van (Mooneyes) | Dodge | 1:64 | M2-37000-35-B | https://modelmatic.uk/products/1967-dodge-a-100-panel-van-moon-equipped |
| 37000-35-A | 1956 VW Beetle Deluxe USA Model (Turtle Wax) | Volkswagen | 1:64 | M2-37000-35-A | https://modelmatic.uk/products/1956-vw-beetle-deluxe-usa-model-turtle-wax |
| 37000-34-D | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-37000-34-D | https://modelmatic.uk/products/1970-dodge-super-bee-395 |
| 37000-34-C | 1969 Ford F-100 Custom 4x4 | Ford | 1:64 | M2-37000-34-C | https://modelmatic.uk/products/1969-ford-f-100-custom-4x4-2 |
| 37000-34-B | 1955 Chevrolet Bel Air Hardtop Custom | Chevrolet | 1:64 | M2-37000-34-B | https://modelmatic.uk/products/1955-chevrolet-bel-air-hardtop-custom-7 |
| 37000-34-A | 1988 Ford Mustang GT (Castline 88, Ford Performance) | Ford | 1:64 | M2-37000-34-A | https://modelmatic.uk/products/1968-ford-mustang-gt-castline-88-ford-performance |
| 37000-33-D | 1965 Ford Econoline Van (Competition Cams) | Ford | 1:64 | M2-37000-33-D | https://modelmatic.uk/products/1965-ford-econoline-van-competition-cams |
| 37000-33-C | 1971 Chevrolet Camaro SS 96 (Holley) | Chevrolet | 1:64 | M2-37000-33-C | https://modelmatic.uk/products/1971-chevrolet-camaro-ss-96-holley |
| 37000-33-B | 1966 Dodge Charger (Gasser) | Dodge | 1:64 | M2-37000-33-B | https://modelmatic.uk/products/1966-dodge-charger-gasser-1 |
| 37000-33-A | 1960 VW Delivery Van (Fly to Cuba) | Volkswagen | 1:64 | M2-37000-33-A | https://modelmatic.uk/products/1960-vw-delivery-van-fly-to-cuba |
| 33000-19-C | 1960 VW Delivery Van, EMPI (Release 19) | Volkswagen | 1:64 | M2-33000-19-C | https://modelmatic.uk/products/1960-vw-delivery-van-empi |
| 33000-19-B | 1944 Willys MB Jeep (Release 19) | Jeep | 1:64 | M2-33000-19-B | https://modelmatic.uk/products/1944-willys-mb-jeep |
| 33000-19-A | 1967 Shelby G.T. 500 (Release 19) | Shelby | 1:64 | M2-33000-19-A | https://modelmatic.uk/products/1967-shelby-g-t-508 |
| 11228-72-F | 1967 Chevrolet Camaro SS-RS 396 (Holley) | Chevrolet | 1:64 | M2-11228-72-F | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-rs-396-holley |
| 11228-72-E | 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-11228-72-E | https://modelmatic.uk/products/1957-chevrolet-bel-air-13 |
| 11228-72-D | 1956 Ford F-100 Truck | Ford | 1:64 | M2-11228-72-D | https://modelmatic.uk/products/1956-ford-f-100-truck-14 |
| 11228-72-C | 1949 Mercury Custom (Holley) | Mercury | 1:64 | M2-11228-72-C | https://modelmatic.uk/products/1949-mercury-custom-holley-1 |
| 11228-72-B | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-11228-72-B | https://modelmatic.uk/products/1970-dodge-super-bee-394 |
| 11228-72-A | 1969 Dodge Daytona Charger (DEMON) | Dodge | 1:64 | M2-11228-72-A | https://modelmatic.uk/products/1969-dodge-daytona-charger-demon |
| 11228-71-F | 1971 Chevrolet Camaro Sport Coupe | Chevrolet | 1:64 | M2-11228-71-F | https://modelmatic.uk/products/1971-chevrolet-camaro-sport-coupe |
| 11228-71-E | 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-11228-71-E | https://modelmatic.uk/products/1970-ford-mustang-boss-306 |
| 11228-71-D | 1968 Pontiac Firebird 400 H.O. | Pontiac | 1:64 | M2-11228-71-D | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-5 |
| 11228-71-C | 1966 Dodge Charger HEMI | Dodge | 1:64 | M2-11228-71-C | https://modelmatic.uk/products/1966-dodge-charger-hemi-6 |
| 11228-71-B | 1956 Ford F-100 Truck | Ford | 1:64 | M2-11228-71-B | https://modelmatic.uk/products/1956-ford-f-100-truck-13 |
| 11228-71-A | 1950 Studebaker 2R Truck | Other | 1:64 | M2-11228-71-A | https://modelmatic.uk/products/1950-studebaker-2r-truck-5 |
| 11228-68-F | 1969 Plymouth Road Runner 440 (Hooker) | Plymouth | 1:64 | M2-11228-68-F | https://modelmatic.uk/products/1969-plymouth-road-runner-440-hooker |
| 11228-68-E | 1968 Mercury Cougar R-Code (ET) | Mercury | 1:64 | M2-11228-68-E | https://modelmatic.uk/products/1968-mercury-cougar-r-code-et |
| 11228-68-D | 1968 Ford Mustang GT 390 | Ford | 1:64 | M2-11228-68-D | https://modelmatic.uk/products/1968-ford-mustang-gt-392 |
| 11228-68-C | 1958 Chevrolet Apache Step Side (Maui & Sons - Original Surf Co) | Chevrolet | 1:64 | M2-11228-68-C | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-maui-sons-original-surf-co |
| 11228-68-B | 1957 Chevrolet Bel Air (Marvel Mystery Oil) | Chevrolet | 1:64 | M2-11228-68-B | https://modelmatic.uk/products/1957-chevrolet-bel-air-marvel-mystery-oil |
| 11228-68-A | 1950 Studebaker 2R Truck (PAA) | Other | 1:64 | M2-11228-68-A | https://modelmatic.uk/products/1950-studebaker-2r-truck-paa |
| 40300-81B | 1958 Chevrolet Apache Step Side (PAN AM) | Chevrolet | 1:24 | M2-124-40300-81B | https://modelmatic.uk/products/1-24-1958-chevrolet-apache-step-side-pan-am |
| 40300-81A | 1957 Chevrolet Bel Air Hardtop (Mooneyes) | Chevrolet | 1:24 | M2-124-40300-81A | https://modelmatic.uk/products/1-24-1957-chevrolet-bel-air-hardtop-mooneyes |
| 32600-GS07 | 1964 Ford Econoline Van Gasser, Edelbrock Equipped (32600-GS07) | Ford | 1:64 | M2-32600-GS07 | https://modelmatic.uk/products/1964-ford-econoline-van-gasser-edelbrock-equipped |
| 32600-GS06 | 1967 Chevrolet Nova Gasser, Hurst (32600-GS06) | Chevrolet | 1:64 | M2-32600-GS06 | https://modelmatic.uk/products/1967-chevrolet-nova-gasser-hurst |
| 31500-HS15 | 1976 GMC Sierra Classic 15 "Desert Fox" | GMC | 1:64 | M2-31500-HS15 | https://modelmatic.uk/products/1976-gmc-sierra-classic-15-desert-fox-31500-hs15 |
| 31500-HS14 | 1964 Ford Econoline Truck "Mooneyes" | Ford | 1:64 | M2-31500-HS14 | https://modelmatic.uk/products/1964-ford-econoline-truck-31500-hs14 |
| 31500-HS13 | 1960 VW Delivery Van "Twinkies" | Volkswagen | 1:64 | M2-31500-HS13 | https://modelmatic.uk/products/1960-vw-delivery-van-twinkies-31500-hs13 |
| 31500-HS12 | 1963 Ford Econoline "Hurst" | Ford | 1:64 | M2-31500-HS12 | https://modelmatic.uk/products/1963-ford-econoline-hurst-31500-hs12 |
| 31500-HS11 | 1960 VW Delivery Van "EMPI" | Volkswagen | 1:64 | M2-31500-HS11 | https://modelmatic.uk/products/1960-vw-delivery-van-empi-31500-hs11 |
| 32500-60-F | 1965 Ford Econoline Van (Maui and Sons) | Ford | 1:64 | M2-32500-60-F | https://modelmatic.uk/products/1965-ford-econoline-van-maui-and-sons |
| 32500-60-E | 1957 Chevrolet 150 Handyman Station Wagon (Maui and Sons) | Chevrolet | 1:64 | M2-32500-60-E | https://modelmatic.uk/products/1957-chevrolet-150-handyman-station-wagon-maui-and-sons |
| 32500-60-D | 1944 Jeep MB (Maui and Sons) | Jeep | 1:64 | M2-32500-60-D | https://modelmatic.uk/products/1944-jeep-mb-maui-and-sons |
| 32500-60-C | 1960 VW Delivery Van | Volkswagen | 1:64 | M2-32500-60-C | https://modelmatic.uk/products/1960-vw-delivery-van-5 |
| 32500-60-B | 1960 VW Delivery Van "Shorty" (EMPI) | Volkswagen | 1:64 | M2-32500-60-B | https://modelmatic.uk/products/1960-vw-delivery-van-shorty-empi |
| 32500-60-A | 1956 VW Beetle Deluxe USA Model (EMPI) | Volkswagen | 1:64 | M2-32500-60-A | https://modelmatic.uk/products/1956-vw-beetle-deluxe-usa-model-empi |
| 32500-61-F | 1959 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-61-F | https://modelmatic.uk/products/1959-vw-double-cab-truck-usa-model |
| 32500-61-E | 1958 GMC Step side Truck 4x4 | GMC | 1:64 | M2-32500-61-E | https://modelmatic.uk/products/1958-gmc-step-side-truck-4x4-1 |
| 32500-61-D | 1957 Dodge COE Tow Truck | Dodge | 1:64 | M2-32500-61-D | https://modelmatic.uk/products/1957-dodge-coe-tow-truck-1 |
| 32500-61-C | 1978 Datsun Tow Truck | Datsun | 1:64 | M2-32500-61-C | https://modelmatic.uk/products/1978-datsun-tow-truck-1 |
| 32500-61-B | 1975 GMC Sierra Grande 15 | GMC | 1:64 | M2-32500-61-B | https://modelmatic.uk/products/1975-gmc-sierra-grande-16 |
| 32500-61-A | 1970 Ford F-100 Custom 4x4 | Ford | 1:64 | M2-32500-61-A | https://modelmatic.uk/products/1970-ford-f-100-custom-4x4-1 |
| 37000-32-D | 1976 GMC Sierra Grande 15 Desert Fox | GMC | 1:64 | M2-37000-32-D | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-desert-fox-1 |
| 37000-32-C | 1970 Datsun 510 | Datsun | 1:64 | M2-37000-32-C | https://modelmatic.uk/products/1970-datsun-512 |
| 37000-32-B | 1967 Chevrolet Camaro SS/RS 396 | Chevrolet | 1:64 | M2-37000-32-B | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-rs-397 |
| 37000-32-A | 1988 Ford Mustang GT | Ford | 1:64 | M2-37000-32-A | https://modelmatic.uk/products/1988-ford-mustang-gt-1 |
| 32600-52-F | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-32600-52-F | https://modelmatic.uk/products/1966-chevrolet-corvette-433 |
| 32600-52-E | 1960 Chrysler 300F | Chrysler | 1:64 | M2-32600-52-E | https://modelmatic.uk/products/1960-chrysler-300f-3 |
| 32600-52-D | 1958 Plymouth Belvedere | Plymouth | 1:64 | M2-32600-52-D | https://modelmatic.uk/products/1958-plymouth-belvedere-7 |
| 32600-52-C | 1950 Studebaker 2R Truck | Other | 1:64 | M2-32600-52-C | https://modelmatic.uk/products/1950-studebaker-2r-truck-4 |
| 32600-52-B | 1988 Ford Mustang GT | Ford | 1:64 | M2-32600-52-B | https://modelmatic.uk/products/1988-ford-mustang-gt |
| 32600-52-A | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-32600-52-A | https://modelmatic.uk/products/1967-chevrolet-nova-ss-10 |
| 32600-GS05 | 1950 Studebaker 2R Truck, South Bend Shaker (32600-GS05) | Other | 1:64 | M2-32600-GS05 | https://modelmatic.uk/products/1950-studebaker-2r-truck-south-bend-shaker |
| 33000-18-C | 1973 Chevrolet Cheyenne Super 10 "Square Body Truck" (Release 18) | Chevrolet | 1:64 | M2-33000-18-C | https://modelmatic.uk/products/1973-chevrolet-cheyenne-super-10-square-body-truck |
| 33000-18-B | 1966 Ford Mustang "Gasser", MR Gasket Co (Release 18) | Ford | 1:64 | M2-33000-18-B | https://modelmatic.uk/products/1966-ford-mustang-gasser-mr-gasket-co |
| 33000-18-A | 1969 Datsun Bluebird 1600 SSS (Release 18) | Datsun | 1:64 | M2-33000-18-A | https://modelmatic.uk/products/1969-datsun-bluebird-1600-sss |
| 40300-79B | 1958 Chevrolet Apache Cameo (Turtle Wax) | Chevrolet | 1:24 | M2-124-40300-79B | https://modelmatic.uk/products/1-24-1958-chevrolet-apache-cameo-turtle-wax |
| 40300-79A | 1966 Ford Mustang GT 2+2 (Hurst) | Ford | 1:24 | M2-124-40300-79A | https://modelmatic.uk/products/1-24-1966-ford-mustang-gt-2-2-hurst |
| 31500-HS10 | 1970 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-31500-HS10 | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-31500-hs10 |
| 31500-HS09 | 1971 Nissan Skyline GT-R "Fighter Jet" | Nissan | 1:64 | M2-31500-HS09 | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-fighter-jet-31500-hs09 |
| 31500-HS08 | 1976 Chevrolet Scottsdale | Chevrolet | 1:64 | M2-31500-HS08 | https://modelmatic.uk/products/1976-chevrolet-scottsdale-31500-hs08 |
| 31500-HS07 | 1987 Ford Mustang GT Twin Turbo | Ford | 1:64 | M2-31500-HS07 | https://modelmatic.uk/products/1987-ford-mustang-gt-twin-turbo-31500-hs07 |
| 31500-HS06 | 1976 Chevrolet Scottsdale Custom | Chevrolet | 1:64 | M2-31500-HS06 | https://modelmatic.uk/products/1976-chevrolet-scottsdale-custom-31500-hs06 |
| 36000-39-C | 1990 Ford C-8000, 1987 Ford Mustang GT | Ford | 1:64 | M2-36000-39-C | https://modelmatic.uk/products/1990-ford-c-8000-1987-ford-mustang-gt |
| 36000-39-A | 1967 Chevrolet C60 Truck, 1967 Chevrolet Nova Gasser (Edelbrock Equipped) | Chevrolet | 1:64 | M2-36000-39-A | https://modelmatic.uk/products/1967-chevrolet-c60-truck-1967-chevrolet-nova-gasser-edelbrock-equipped |
| 36000-39-B | 1958 Dodge COE Truck, 1944 Jeep MB | Dodge | 1:64 | M2-36000-39-B | https://modelmatic.uk/products/1958-dodge-coe-truck-1944-jeep-mb |
| 36000-38-B | 1979 Dodge L660, 1970 Dodge Super Bee HEMI 426 (MOPAR) | Dodge | 1:64 | M2-36000-38-B | https://modelmatic.uk/products/1979-dodge-l660-1970-dodge-super-bee-hemi-426-mopar |
| 36000-38-A | 1968 Chevrolet C60 Truck, 1979 Chevrolet Silverado Stepside (Mooneyes) | Chevrolet | 1:64 | M2-36000-38-A | https://modelmatic.uk/products/1968-chevrolet-c60-truck-1979-chevrolet-silverado-stepside-mooneyes |
| 11228-69-F | 1971 Dodge Charger R/T 440 6-Pack | Dodge | 1:64 | M2-11228-69-F | https://modelmatic.uk/products/1971-dodge-charger-r-t-440-6-pack-3 |
| 11228-69-E | 1970 Dodge Super Bee 440 (Holley) | Dodge | 1:64 | M2-11228-69-E | https://modelmatic.uk/products/1970-dodge-super-bee-440-holley |
| 11228-69-D | 1970 Ford Torino Cobra | Ford | 1:64 | M2-11228-69-D | https://modelmatic.uk/products/1970-ford-torino-cobra-8 |
| 11228-69-C | 1969 Chevrolet Camaro SS/RS (Hooker) | Chevrolet | 1:64 | M2-11228-69-C | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-hooker |
| 11228-69-B | 1965 Ford Mustang Fastback 2+2 (Crane Cams) | Ford | 1:64 | M2-11228-69-B | https://modelmatic.uk/products/1965-ford-mustang-fastback-2-2-crane-cams |
| 11228-69-A | 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-11228-69-A | https://modelmatic.uk/products/1958-chevrolet-impala-6 |
| 11228-67-F | 1970 Dodge Super Bee 440 | Dodge | 1:64 | M2-11228-67-F | https://modelmatic.uk/products/1970-dodge-super-bee-440 |
| 11228-67-E | 1970 Ford Mustang BOSS 429 | Ford | 1:64 | M2-11228-67-E | https://modelmatic.uk/products/1970-ford-mustang-boss-433 |
| 11228-67-D | 1969 Plymouth Road Runner 440-6 Pack | Plymouth | 1:64 | M2-11228-67-D | https://modelmatic.uk/products/1969-plymouth-road-runner-440-6-pack-6 |
| 11228-67-C | 1969 Chevrolet Camaro SS/RS (VP Racing Fuels) | Chevrolet | 1:64 | M2-11228-67-C | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-vp-racing-fuels |
| 11228-67-B | 1969 Pontiac Firebird 400 H.O. | Pontiac | 1:64 | M2-11228-67-B | https://modelmatic.uk/products/1969-pontiac-firebird-400-h-o |
| 11228-67-A | 1966 Shelby G.T. 350 | Shelby | 1:64 | M2-11228-67-A | https://modelmatic.uk/products/1966-shelby-g-t-351 |
| 39200-MJS02 | 1957 Mack Model N & 1970 Datsun 510 | Mack | 1:64 | M2-39200-MJS02 | https://modelmatic.uk/products/1957-mack-model-n-1970-datsun-510 |
| 40300-78A | 1952 VW Beetle Deluxe Model (EMPI) | Volkswagen | 1:24 | M2-124-40300-78A | https://modelmatic.uk/products/1-24-1952-vw-beetle-deluxe-model-empi |
| 32500-S81-F | 1968 Plymouth Barracuda HEMI Super Stock | Plymouth | 1:64 | M2-32500-S81-F | https://modelmatic.uk/products/1968-plymouth-barracuda-hemi-super-stock-2 |
| 32500-S81-E | 1970 Chevrolet Nova (Gasser) | Chevrolet | 1:64 | M2-32500-S81-E | https://modelmatic.uk/products/1970-chevrolet-nova-gasser |
| 32500-S81-D | 1956 Ford F-100 Truck | Ford | 1:64 | M2-32500-S81-D | https://modelmatic.uk/products/1956-ford-f-100-truck-12 |
| 32500-S81-C | 1953 VW Beetle Deluxe Model | Volkswagen | 1:64 | M2-32500-S81-C | https://modelmatic.uk/products/1953-vw-beetle-deluxe-model-1 |
| 32500-S81-B | 1970 Nissan Fair Lady Z 432 | Nissan | 1:64 | M2-32500-S81-B | https://modelmatic.uk/products/1970-nissan-fair-lady-z-432 |
| 32500-S81-A | 1969 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-32500-S81-A | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-rs-4 |
| 32500-58-F | 1976 GMC Sierra Grande 15 - Desert Fox | GMC | 1:64 | M2-32500-58-F | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-desert-fox |
| 32500-58-E | 1976 Chevrolet Scottsdale Chevy Sport | Chevrolet | 1:64 | M2-32500-58-E | https://modelmatic.uk/products/1976-chevrolet-scottsdale-chevy-sport |
| 32500-58-D | 1975 GMC Sierra Grande 15 | GMC | 1:64 | M2-32500-58-D | https://modelmatic.uk/products/1975-gmc-sierra-grande-15 |
| 32500-58-C | 1973 Chevrolet Cheyenne Super 10 Custom SS | Chevrolet | 1:64 | M2-32500-58-C | https://modelmatic.uk/products/1973-chevrolet-cheyenne-super-10-custom-ss |
| 32500-58-B | 1979 Chevrolet Scottsdale Chevy Sport | Chevrolet | 1:64 | M2-32500-58-B | https://modelmatic.uk/products/1979-chevrolet-scottsdale-chevy-sport |
| 32500-58-A | 1976 GMC Sierra Grande 15, Custom | GMC | 1:64 | M2-32500-58-A | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-custom |
| 32500-59-F | 1954 Chevrolet Bel Air | Chevrolet | 1:64 | M2-32500-59-F | https://modelmatic.uk/products/1954-chevrolet-bel-air-3 |
| 32500-59-E | 1969 Ford F-100 Ranger Truck | Ford | 1:64 | M2-32500-59-E | https://modelmatic.uk/products/1969-ford-f-100-ranger-truck-2 |
| 32500-59-D | 1966 Dodge Charger (Gasser) | Dodge | 1:64 | M2-32500-59-D | https://modelmatic.uk/products/1966-dodge-charger-gasser |
| 32500-59-C | 1964 Dodge A100 Camper Van | Dodge | 1:64 | M2-32500-59-C | https://modelmatic.uk/products/1964-dodge-a100-camper-van |
| 32500-59-B | 1960 VW Delivery Van (Empi Equipped) | Volkswagen | 1:64 | M2-32500-59-B | https://modelmatic.uk/products/1960-vw-delivery-van-empi-equipped |
| 32500-59-A | 1957 Chevrolet 150 Handyman Station Wagon | Chevrolet | 1:64 | M2-32500-59-A | https://modelmatic.uk/products/1957-chevrolet-150-handyman-station-wagon-4 |
| 31500-HS05 | 1979 Chevrolet Scottsdale Chevy Sport | Chevrolet | 1:64 | M2-31500-HS05 | https://modelmatic.uk/products/1979-chevrolet-scottsdale-chevy-sport-31500-hs05 |
| 37000-31-C | 1971 Plymouth Cuda (426 MOPAR) | Plymouth | 1:64 | M2-37000-31-C | https://modelmatic.uk/products/1971-plymouth-cuda-426-mopar |
| 37000-31-D | 1976 GMC Sierra Grande 15 "SS02" | GMC | 1:64 | M2-37000-31-D | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-ss02 |
| 37000-31-B | 1957 Chevrolet Bel Air "Gasser" | Chevrolet | 1:64 | M2-37000-31-B | https://modelmatic.uk/products/1957-chevrolet-bel-air-gasser |
| 37000-31-A | 1965 Ford Econoline Van | Ford | 1:64 | M2-37000-31-A | https://modelmatic.uk/products/1965-ford-econoline-van-2 |
| 37000-30-D | 1967 Dodge A100 Panel Van | Dodge | 1:64 | M2-37000-30-D | https://modelmatic.uk/products/1967-dodge-a100-panel-van |
| 37000-30-C | 1969 Ford Mustang "Gasser" | Ford | 1:64 | M2-37000-30-C | https://modelmatic.uk/products/1969-ford-mustang-gasser |
| 37000-30-B | 1976 Datsun Truck | Datsun | 1:64 | M2-37000-30-B | https://modelmatic.uk/products/1976-datsun-truck |
| 37000-30-A | 1979 Chevrolet Scottsdale | Chevrolet | 1:64 | M2-37000-30-A | https://modelmatic.uk/products/1979-chevrolet-scottsdale |
| 11228-64-F | 1971 Plymouth HEMI Cuda (Mopar) | Plymouth | 1:64 | M2-11228-64-F | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-mopar |
| 11228-64-E | 1969 Plymouth Road Runner HEMI (Mopar Garage) | Plymouth | 1:64 | M2-11228-64-E | https://modelmatic.uk/products/1969-plymouth-road-runner-hemi-mopar-garage |
| 11228-64-D | 1969 Dodge Charger Daytona HEMI (Mopar) | Dodge | 1:64 | M2-11228-64-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-mopar-1 |
| 11228-64-C | 1966 Dodge Charger HEMI (Direct Connection) | Dodge | 1:64 | M2-11228-64-C | https://modelmatic.uk/products/1966-dodge-charger-hemi-direct-connection |
| 11228-64-B | 1957 Chrysler 300C (Mopar 375 H.P.) | Chrysler | 1:64 | M2-11228-64-B | https://modelmatic.uk/products/1957-chrysler-300c-mopar-375-h-p |
| 11228-64-A | 1971 Dodge Charger Custom (Mopar 512) | Dodge | 1:64 | M2-11228-64-A | https://modelmatic.uk/products/1971-dodge-charger-custom-mopar-512 |
| 11228-66-F | 1958 Chevrolet Apache Step Side | Chevrolet | 1:64 | M2-11228-66-F | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-8 |
| 11228-66-E | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-11228-66-E | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-17 |
| 11228-66-D | 1970 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-11228-66-D | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-5 |
| 11228-66-C | 1970 Ford Torino Cobra Custom | Ford | 1:64 | M2-11228-66-C | https://modelmatic.uk/products/1970-ford-torino-cobra-custom |
| 11228-66-B | 1968 Mercury Cougar R-Code | Mercury | 1:64 | M2-11228-66-B | https://modelmatic.uk/products/1968-mercury-cougar-r-code-6 |
| 11228-66-A | 1966 Dodge Charger 383 | Dodge | 1:64 | M2-11228-66-A | https://modelmatic.uk/products/1966-dodge-charger-390 |
| 32500-57-F | 1964 Dodge A100 Panel Van | Dodge | 1:64 | M2-32500-57-F | https://modelmatic.uk/products/1964-dodge-a100-panel-van |
| 32500-57-E | 1959 Chevrolet Apache De Luxe Fleetside | Chevrolet | 1:64 | M2-32500-57-E | https://modelmatic.uk/products/1959-chevrolet-apache-de-luxe-fleetside-1 |
| 32500-57-D | 1958 VW Microbus 15 Window USA Model | Volkswagen | 1:64 | M2-32500-57-D | https://modelmatic.uk/products/1958-vw-microbus-15-window-usa-model-1 |
| 32500-57-C | 1957 Chevrolet Sedan Delivery | Chevrolet | 1:64 | M2-32500-57-C | https://modelmatic.uk/products/1957-chevrolet-sedan-delivery-4 |
| 32500-57-B | 1956 Ford F-100 Truck | Ford | 1:64 | M2-32500-57-B | https://modelmatic.uk/products/1956-ford-f-100-truck-11 |
| 32500-57-A | 1965 Ford Econoline Delivery Van | Ford | 1:64 | M2-32500-57-A | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-7 |
| 82161-19-F | 1969 Dodge Charger Daytona HEMI (Mopar) | Dodge | 1:64 | M2-82161-19-F | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-mopar |
| 82161-19-E | 1957 Chevrolet Nomad "Turbo-fire 283" | Chevrolet | 1:64 | M2-82161-19-E | https://modelmatic.uk/products/1957-chevrolet-nomad-turbo-fire-283 |
| 82161-19-D | 1956 Ford F-100 Truck "Bootlegger" | Ford | 1:64 | M2-82161-19-D | https://modelmatic.uk/products/1956-ford-f-100-truck-bootlegger |
| 82161-19-C | 1949 Mercury "Mooneyes" | Mercury | 1:64 | M2-82161-19-C | https://modelmatic.uk/products/1949-mercury-mooneyes |
| 82161-19-B | 1970 Chevrolet Chevelle SS | Chevrolet | 1:64 | M2-82161-19-B | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss |
| 82161-19-A | 1970 Buick GSX | Buick | 1:64 | M2-82161-19-A | https://modelmatic.uk/products/1970-buick-gsx-1 |
| 11228-65-F | 1968 Ford Mustang Custom | Ford | 1:64 | M2-11228-65-F | https://modelmatic.uk/products/1968-ford-mustang-custom |
| 11228-65-E | 1968 Chevrolet Camaro Z/28 | Chevrolet | 1:64 | M2-11228-65-E | https://modelmatic.uk/products/1968-chevrolet-camaro-z-30 |
| 11228-65-D | 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-11228-65-D | https://modelmatic.uk/products/1957-chevrolet-bel-air-12 |
| 11228-65-C | 1956 Ford F-100 Truck | Ford | 1:64 | M2-11228-65-C | https://modelmatic.uk/products/1956-ford-f-100-truck-10 |
| 11228-65-B | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-11228-65-B | https://modelmatic.uk/products/1970-dodge-super-bee-393 |
| 11228-65-A | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-11228-65-A | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-10 |
| 37000-29-D | 1970 Ford Mustang (Foose Gambler 514) | Ford | 1:64 | M2-37000-29-D | https://modelmatic.uk/products/1970-ford-mustang-foose-gambler-515 |
| 37000-29-C | 1969 Chevrolet Camaro (Foose 69 Camaro) | Chevrolet | 1:64 | M2-37000-29-C | https://modelmatic.uk/products/1969-chevrolet-camaro-foose-69-camaro-2 |
| 37000-29-B | 1967 Chevrolet Nova (Foose Chevy Nova) | Chevrolet | 1:64 | M2-37000-29-B | https://modelmatic.uk/products/1967-chevrolet-nova-foose-chevy-nova |
| 37000-29-A | 1956 Ford F-100 Truck (Foose Overlord) | Ford | 1:64 | M2-37000-29-A | https://modelmatic.uk/products/1956-ford-f-100-truck-foose-overlord-1 |
| 37000-28-D | 1971 Plymouth Cuda HEMI | Plymouth | 1:64 | M2-37000-28-D | https://modelmatic.uk/products/1971-plymouth-cuda-hemi-2 |
| 37000-28-C | 1955 Chevrolet Bel Air Hardtop Custom | Chevrolet | 1:64 | M2-37000-28-C | https://modelmatic.uk/products/1955-chevrolet-bel-air-hardtop-custom-6 |
| 37000-28-B | 1954 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-37000-28-B | https://modelmatic.uk/products/1954-chevrolet-3100-truck-4 |
| 37000-28-A | 1970 Nissan Fairlady Z432 | Nissan | 1:64 | M2-37000-28-A | https://modelmatic.uk/products/1970-nissan-fair-lady-z432 |
| 37000-27-D | 1970 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-37000-27-D | https://modelmatic.uk/products/1970-chevrolet-camaro-ss-rs |
| 37000-27-C | 1969 Ford Mustang BOSS 429 | Ford | 1:64 | M2-37000-27-C | https://modelmatic.uk/products/1969-ford-mustang-boss-434 |
| 37000-27-B | 1969 Ford F-100 Custom 4x4 | Ford | 1:64 | M2-37000-27-B | https://modelmatic.uk/products/1969-ford-f-100-custom-4x4-1 |
| 37000-27-A | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-37000-27-A | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-11 |
| 32600-GS04 | 1957 Chevrolet Bel Air Gasser, Weiand (32600-GS04) | Chevrolet | 1:64 | M2-32600-GS04 | https://modelmatic.uk/products/1957-chevrolet-bel-air-gasser-weiand |
| 32600-GS03 | 1966 Ford Mustang Gasser, 427 (32600-GS03) | Ford | 1:64 | M2-32600-GS03 | https://modelmatic.uk/products/1966-ford-mustang-gasser-427 |
| 32600-GS02 | 1966 Dodge Charger Gasser, MOPAR, Direct Connection (32600-GS02) | Dodge | 1:64 | M2-32600-GS02 | https://modelmatic.uk/products/1966-dodge-charger-gasser-mopar-direct-connection |
| 32600-51-F | 1957 Chevrolet Bel Air (Unrestrained) | Chevrolet | 1:64 | M2-32600-51-F | https://modelmatic.uk/products/1957-chevrolet-bel-air-unrestrained |
| 32600-51-E | 1967 Chevrolet Nova (Little Instigator) | Chevrolet | 1:64 | M2-32600-51-E | https://modelmatic.uk/products/1967-chevrolet-nova-little-instigator |
| 32600-51-D | 1967 Chevrolet Nova (Competition Cams) | Chevrolet | 1:64 | M2-32600-51-D | https://modelmatic.uk/products/1967-chevrolet-nova-competition-cams |
| 32600-51-C | 1966 Ford Mustang (Pony Up) | Ford | 1:64 | M2-32600-51-C | https://modelmatic.uk/products/1966-ford-mustang-pony-up |
| 32600-51-B | 1966 Dodge Charger (Speed Dawg) | Dodge | 1:64 | M2-32600-51-B | https://modelmatic.uk/products/1966-dodge-charger-speed-dawg |
| 32600-GS01 | 1967 Chevrolet Nova Gasser, Mooneyes (32600-GS01) | Chevrolet | 1:64 | M2-32600-GS01 | https://modelmatic.uk/products/1967-chevrolet-nova-gasser-mooneyes |
| 32600-51-A | 1966 Dodge Charger (Quick Draw) | Dodge | 1:64 | M2-32600-51-A | https://modelmatic.uk/products/1966-dodge-charger-quick-draw |
| 31500-HS04 | 1967 Dodge A100 Panel Van | Dodge | 1:64 | M2-31500-HS04 | https://modelmatic.uk/products/1967-dodge-a100-panel-van-31500-hs04 |
| 31500-HS03 | 1978 Datsun Truck | Datsun | 1:64 | M2-31500-HS03 | https://modelmatic.uk/products/1978-datsun-truck-31500-hs03 |
| 31500-HS02 | 1960 VW Delivery Van | Volkswagen | 1:64 | M2-31500-HS02 | https://modelmatic.uk/products/1960-vw-delivery-van-31500-hs02 |
| 36000-37-C | 1968 Chevrolet C60 Truck, 1976 Chevrolet Scottsdale | Chevrolet | 1:64 | M2-36000-37-C | https://modelmatic.uk/products/1968-chevrolet-c60-truck-1976-chevrolet-scottsdale |
| 36000-37-B | 1957 Mack Model N, 1974 Datsun Truck | Mack | 1:64 | M2-36000-37-B | https://modelmatic.uk/products/1957-mack-model-n-1974-datsun-truck |
| 36000-37-A | 1966 Dodge L600 COE, 1966 Dodge Charger GASSER | Dodge | 1:64 | M2-36000-37-A | https://modelmatic.uk/products/1966-dodge-l600-coe-1966-dodge-charger-gasser |
| 38100-MJS01-A | 1953 VW Beetle Deluxe U.S.A. Model & Trailer (Mooneyes) | Volkswagen | 1:64 | M2-38100-MJS01-A | https://modelmatic.uk/products/1953-vw-beetle-deluxe-u-s-a-model-trailer-mooneyes |
| 32500-S74-F | 1976 GMC Sierra Grande 15 (Firethorn Red) | GMC | 1:64 | M2-32500-S74-F | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-firethorn-red |
| 32500-S74-E | 1976 GMC Sierra Grande 15 (Sterling Silver) | GMC | 1:64 | M2-32500-S74-E | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-sterling-silver |
| 32500-S74-D | 1976 GMC Sierra Grande 15 (Goldenrod Yellow) | GMC | 1:64 | M2-32500-S74-D | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-goldenrod-yellow |
| 32500-S74-C | 1976 GMC Sierra Grande 15 (Gloss Black) | GMC | 1:64 | M2-32500-S74-C | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-gloss-black |
| 32500-S74-B | 1976 GMC Sierra Grande 15 (Cameo White) | GMC | 1:64 | M2-32500-S74-B | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-cameo-white |
| 32500-S74-A | 1976 GMC Sierra Grande 15 (Carousel Red) | GMC | 1:64 | M2-32500-S74-A | https://modelmatic.uk/products/1976-gmc-sierra-grande-15-carousel-red |
| 32500-56-F | 1971 Chevrolet Camaro SS 396 | Chevrolet | 1:64 | M2-32500-56-F | https://modelmatic.uk/products/1971-chevrolet-camaro-ss-400 |
| 32500-56-E | 1970 Chevrolet C60 Truck | Chevrolet | 1:64 | M2-32500-56-E | https://modelmatic.uk/products/1970-chevrolet-c60-truck-5 |
| 32500-56-D | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-32500-56-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-9 |
| 32500-56-C | 1968 Ford Mustang GT | Ford | 1:64 | M2-32500-56-C | https://modelmatic.uk/products/1968-ford-mustang-gt-2 |
| 32500-56-B | 1960 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-56-B | https://modelmatic.uk/products/1960-vw-double-cab-truck-usa-model-5 |
| 32500-56-A | 1957 Chrysler 300C | Chrysler | 1:64 | M2-32500-56-A | https://modelmatic.uk/products/1957-chrysler-300c-5 |
| 32500-55-F | 1958 Chevrolet Apache Brush Truck | Chevrolet | 1:64 | M2-32500-55-F | https://modelmatic.uk/products/1958-chevrolet-apache-brush-truck |
| 32500-55-E | 1955 Chevrolet Bel Air | Chevrolet | 1:64 | M2-32500-55-E | https://modelmatic.uk/products/1955-chevrolet-bel-air-5 |
| 32500-55-D | 1953 VW Beetle | Volkswagen | 1:64 | M2-32500-55-D | https://modelmatic.uk/products/1953-vw-beetle |
| 32500-55-C | 1949 Mercury Custom | Mercury | 1:64 | M2-32500-55-C | https://modelmatic.uk/products/1949-mercury-custom-8 |
| 32500-55-B | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-32500-55-B | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-10 |
| 32500-55-A | 1969 Plymouth Road Runner | Plymouth | 1:64 | M2-32500-55-A | https://modelmatic.uk/products/1969-plymouth-road-runner-4 |
| 32600-50-F | 1957 Chevrolet 210 Station Wagon | Chevrolet | 1:64 | M2-32600-50-F | https://modelmatic.uk/products/1957-chevrolet-210-station-wagon |
| 32600-50-E | 1956 Ford F-100 Stakebed Truck | Ford | 1:64 | M2-32600-50-E | https://modelmatic.uk/products/1956-ford-f-100-stakebed-truck-1 |
| 32600-50-D | 1970 Dodge Super Bee HEMI | Dodge | 1:64 | M2-32600-50-D | https://modelmatic.uk/products/1970-dodge-super-bee-hemi-10 |
| 32600-50-C | 1970 Datsun 510 | Datsun | 1:64 | M2-32600-50-C | https://modelmatic.uk/products/1970-datsun-511 |
| 32600-50-B | 1966 Ford Mustang 2+2 | Ford | 1:64 | M2-32600-50-B | https://modelmatic.uk/products/1966-ford-mustang-2-2 |
| 32600-50-A | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32600-50-A | https://modelmatic.uk/products/1959-cadillac-series-66 |
| 33000-17-C | 1969 Chevrolet Camaro SS 350 (Release 17) | Chevrolet | 1:64 | M2-33000-17-C | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-350 |
| 33000-17-B | 1956 Ford F-100 Truck (Release 17) | Ford | 1:64 | M2-33000-17-B | https://modelmatic.uk/products/1956-ford-f-100-truck-9 |
| 33000-17-A | 1970 Dodge Super Bee HEMI (Release 17) | Dodge | 1:64 | M2-33000-17-A | https://modelmatic.uk/products/1970-dodge-super-bee-hemi-9 |
| 37000-26-D | 1969 Chevrolet Camaro SS/RS | Chevrolet | 1:64 | M2-37000-26-D | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-4 |
| 37000-26-C | 1967 Shelby G.T. 500 | Shelby | 1:64 | M2-37000-26-C | https://modelmatic.uk/products/1967-shelby-g-t-507 |
| 37000-26-B | 1959 VW Microbus Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-37000-26-B | https://modelmatic.uk/products/1959-vw-microbus-deluxe-u-s-a-model-7 |
| 37000-26-A | 1965 Ford Econoline Van | Ford | 1:64 | M2-37000-26-A | https://modelmatic.uk/products/1965-ford-econoline-van-1 |
| 11228-63-F | 1966 Ford Mustang Fastback 2+2 GT | Ford | 1:64 | M2-11228-63-F | https://modelmatic.uk/products/1966-ford-mustang-fastback-2-2-gt-1 |
| 11228-63-E | 1958 Chevrolet Apache Step Side | Chevrolet | 1:64 | M2-11228-63-E | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-7 |
| 11228-63-D | 1957 Ford Fairlane 500 | Ford | 1:64 | M2-11228-63-D | https://modelmatic.uk/products/1957-ford-fairlane-510 |
| 11228-63-C | 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-11228-63-C | https://modelmatic.uk/products/1957-chevrolet-bel-air-11 |
| 11228-63-B | 1971 Dodge Charger R/T 440 6-Pack | Dodge | 1:64 | M2-11228-63-B | https://modelmatic.uk/products/1971-dodge-charger-r-t-440-6-pack-2 |
| 11228-63-A | 1969 Plymouth Road Runner 440 6-Pack | Plymouth | 1:64 | M2-11228-63-A | https://modelmatic.uk/products/1969-plymouth-road-runner-440-6-pack-5 |
| 11228-62-F | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-11228-62-F | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-7 |
| 11228-62-E | 1968 Chevrolet Camaro SS 350 | Chevrolet | 1:64 | M2-11228-62-E | https://modelmatic.uk/products/1968-chevrolet-camaro-ss-354 |
| 11228-62-D | 1966 Dodge Charger 383 | Dodge | 1:64 | M2-11228-62-D | https://modelmatic.uk/products/1966-dodge-charger-389 |
| 11228-62-C | 1956 Ford F-100 Truck | Ford | 1:64 | M2-11228-62-C | https://modelmatic.uk/products/1956-ford-f-100-truck-8 |
| 11228-62-B | 1970 Ford Mustang 428 SCJ | Ford | 1:64 | M2-11228-62-B | https://modelmatic.uk/products/1970-ford-mustang-428-scj-1 |
| 11228-62-A | 1970 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-11228-62-A | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-4 |
| 11228-59-F | 1971 Plymouth HEMI Cuda (Lunati) | Plymouth | 1:64 | M2-11228-59-F | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-lunati |
| 11228-59-E | 1970 Ford Torino Cobra (Demon Carburetion) | Ford | 1:64 | M2-11228-59-E | https://modelmatic.uk/products/1970-ford-torino-cobra-demon-carburetion |
| 11228-59-D | 1969 Plymouth Road Runner 440 (Flowtech Exhaust) | Plymouth | 1:64 | M2-11228-59-D | https://modelmatic.uk/products/1969-plymouth-road-runner-440-flowtech-exhaust |
| 11228-59-C | 1968 Ford Mustang GT 390 (Competition Cams) | Ford | 1:64 | M2-11228-59-C | https://modelmatic.uk/products/1968-ford-mustang-gt-390-competition-cams |
| 11228-59-B | 1967 Chevrolet Camaro SS/RS 396 (ACCEL) | Chevrolet | 1:64 | M2-11228-59-B | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-rs-396-accel |
| 11228-59-A | 1957 Chevrolet Bel Air (NOS) | Chevrolet | 1:64 | M2-11228-59-A | https://modelmatic.uk/products/1957-chevrolet-bel-air-nos |
| 36000-36-C | 1970 Dodge L600 COE, 1971 Dodge Charger R/T HEMI (Speed Dawg) | Dodge | 1:64 | M2-36000-36-C | https://modelmatic.uk/products/1970-dodge-l600-coe-1971-dodge-charger-r-t-hemi-speed-dawg |
| 36000-36-B | 1967 Chevrolet C-60 Truck, 1971 Chevrolet Camaro SS 396 (Edlebrock) | Chevrolet | 1:64 | M2-36000-36-B | https://modelmatic.uk/products/1967-chevrolet-c-60-truck-1971-chevrolet-camaro-ss-396-edlebrock |
| 36000-35-B | 1967 Chevrolet C60 Truck, 1969 Chevrolet Camaro SS/RS (Hooker) | Chevrolet | 1:64 | M2-36000-35-B | https://modelmatic.uk/products/1967-chevrolet-c60-truck-1969-chevrolet-camaro-ss-rs-hooker |
| 36000-35-C | 1970 Dodge L600 COE, 1971 Plymouth HEMI Cuda (Hayes) | Dodge | 1:64 | M2-36000-35-C | https://modelmatic.uk/products/1970-dodge-l600-coe-1971-plymouth-hemi-cuda-hayes |
| 36000-35-A | 1966 Ford C-950 Truck, 1970 Ford Mustang Mach 1 (Flowtech) | Ford | 1:64 | M2-36000-35-A | https://modelmatic.uk/products/1966-ford-c-950-truck-1970-ford-mustang-mach-1-flowtech |
| 36000-32-C | 1970 Dodge L600 COE, 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-36000-32-C | https://modelmatic.uk/products/1970-dodge-l600-coe-1970-dodge-super-bee-383 |
| 36000-32-B | 1967 Chevrolet C60 Truck, 1968 Pontiac Firebird 400 H.O. | Chevrolet | 1:64 | M2-36000-32-B | https://modelmatic.uk/products/1967-chevrolet-c60-truck-1968-pontiac-firebird-400-h-o |
| 36000-32-A | 1957 Mack Model N, 1956 Ford F-100 Truck | Mack | 1:64 | M2-36000-32-A | https://modelmatic.uk/products/1957-mack-model-n-1956-ford-f-100-truck |
| 31500-HS01 | 1M2 Hobby Specials, 973 Chevrolet Cheyenne Super 10 | Chevrolet | 1:64 | M2-31500-HS01 | https://modelmatic.uk/products/1973-chevrolet-cheyenne-super-10 |
| 40300-58-B | 1956 Ford F-100 Truck | Ford | 1:24 | M2-124-40300-58-B | https://modelmatic.uk/products/1956-ford-f-100-truck-1-24-scale |
| 11228-61-F | 1968 Pontiac Firebird 400 H.O. (Crane Cams) | Pontiac | 1:64 | M2-11228-61-F | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-crane-cams |
| 11228-61-E | 1967 Chevrolet Camaro SS/RS 396 (Holley LS Fest) | Chevrolet | 1:64 | M2-11228-61-E | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-rs-396-holley-ls-fest |
| 11228-61-D | 1957 Chrysler 300C (Weiand) | Chrysler | 1:64 | M2-11228-61-D | https://modelmatic.uk/products/1957-chrysler-300c-weiand |
| 11228-61-C | 1956 Ford F-100 Truck (Turtle Wax) | Ford | 1:64 | M2-11228-61-C | https://modelmatic.uk/products/1956-ford-f-100-truck-turtle-wax |
| 11228-61-B | 1949 Mercury Custom (Holley) | Mercury | 1:64 | M2-11228-61-B | https://modelmatic.uk/products/1949-mercury-custom-holley |
| 11228-61-A | 1970 Dodge Super Bee 440 (TCI) | Dodge | 1:64 | M2-11228-61-A | https://modelmatic.uk/products/1970-dodge-super-bee-440-tci |
| 11228-60-F | 1971 Dodge Charger R/T HEMI (Inglese) | Dodge | 1:64 | M2-11228-60-F | https://modelmatic.uk/products/1971-dodge-charger-r-t-hemi-inglese |
| 11228-60-E | 1971 Plymouth HEMI Cuda (Hemicuda) | Plymouth | 1:64 | M2-11228-60-E | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-hemicuda-1 |
| 11228-60-D | 1969 Chevrolet Camaro SS/RS (Comp Cams) | Chevrolet | 1:64 | M2-11228-60-D | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-comp-cams |
| 11228-60-C | 1966 Ford Mustang Fastback 2+2 289 (Hays) | Ford | 1:64 | M2-11228-60-C | https://modelmatic.uk/products/1966-ford-mustang-fastback-2-2-289-hays |
| 11228-60-B | 1958 Chevrolet Apache Step Side (RHS) | Chevrolet | 1:64 | M2-11228-60-B | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-rhs |
| 11228-60-A | 1956 Ford F-100 Truck (Lakewood) | Ford | 1:64 | M2-11228-60-A | https://modelmatic.uk/products/1956-ford-f-100-truck-lakewood |
| 11228-58-F | 1969 Chevrolet Camaro SS/RS (ZEX) | Chevrolet | 1:64 | M2-11228-58-F | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-zex |
| 11228-58-E | 1969 Plymouth Road Runner 440 (MSD) | Plymouth | 1:64 | M2-11228-58-E | https://modelmatic.uk/products/1969-plymouth-road-runner-440-msd |
| 11228-58-D | 1958 Chevrolet Apache Step Side (TCI Automotive) | Chevrolet | 1:64 | M2-11228-58-D | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-tci-automotive |
| 11228-58-C | 1956 Ford F-100 Truck (Earl's Performance Plumbing) | Ford | 1:64 | M2-11228-58-C | https://modelmatic.uk/products/1956-ford-f-100-truck-earls-performance-plumbing |
| 11228-58-B | 1970 Dodge Super Bee 383 (Super Bee) | Dodge | 1:64 | M2-11228-58-B | https://modelmatic.uk/products/1970-dodge-super-bee-383-super-bee |
| 11228-58-A | 1970 Ford Mustang BOSS 429 (Speed Dawg) | Ford | 1:64 | M2-11228-58-A | https://modelmatic.uk/products/1970-ford-mustang-boss-429-speed-dawg |
| 11228-57-F | 1971 Dodge Charger R/T 440-6-Pack (Hooker) | Dodge | 1:64 | M2-11228-57-F | https://modelmatic.uk/products/1971-dodge-charger-r-t-440-6-pack-hooker |
| 11228-57-E | 1971 Chevrolet Camaro SS 396 (Hooker) | Chevrolet | 1:64 | M2-11228-57-E | https://modelmatic.uk/products/1971-chevrolet-camaro-ss-396-hooker |
| 11228-57-D | 1969 Dodge Charger Daytona HEMI (Hooker) | Dodge | 1:64 | M2-11228-57-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-hooker |
| 11228-57-C | 1958 GMC 100 Step Side (Hooker) | GMC | 1:64 | M2-11228-57-C | https://modelmatic.uk/products/1958-gmc-100-step-side-hooker |
| 11228-57-B | 1957 Ford Fairlane 500 (Hooker) | Ford | 1:64 | M2-11228-57-B | https://modelmatic.uk/products/1957-ford-fairlane-500-hooker |
| 11228-57-A | 1949 Mercury Custom (Hooker) | Mercury | 1:64 | M2-11228-57-A | https://modelmatic.uk/products/1949-mercury-custom-hooker |
| 11228-56-F | 1970 Dodge Super Bee 383 (Weiand) | Dodge | 1:64 | M2-11228-56-F | https://modelmatic.uk/products/1970-dodge-super-bee-383-weiand |
| 11228-56-E | 1970 Ford Torino Cobra (Holley) | Ford | 1:64 | M2-11228-56-E | https://modelmatic.uk/products/1970-ford-torino-cobra-holley |
| 11228-56-D | 1968 Pontiac Firebird 400 H.O. (Diablo Sport) | Pontiac | 1:64 | M2-11228-56-D | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-diablo-sport |
| 11228-56-C | 1967 Chevrolet Nova SS (Thumpr Cams) | Chevrolet | 1:64 | M2-11228-56-C | https://modelmatic.uk/products/1967-chevrolet-nova-ss-thumpr-cams |
| 11228-56-B | 1956 Ford F-100 Truck (Spam) | Ford | 1:64 | M2-11228-56-B | https://modelmatic.uk/products/1956-ford-f-100-truck-spam |
| 11228-56-A | 1950 Studebaker 2R Truck (Crane Cams) | Other | 1:64 | M2-11228-56-A | https://modelmatic.uk/products/1950-studebaker-2r-truck-crane-cams |
| 32600-49-F | 1970 Chevrolet Chevelle SS 454 | Chevrolet | 1:64 | M2-32600-49-F | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss-459 |
| 32600-49-E | 1965 Ford Econoline Display Van | Ford | 1:64 | M2-32600-49-E | https://modelmatic.uk/products/1965-ford-econoline-display-van-1 |
| 32600-49-D | 1959 VW Microbus Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32600-49-D | https://modelmatic.uk/products/1959-vw-microbus-deluxe-u-s-a-model-5 |
| 32600-49-C | 1957 Dodge Custom Royal Lancer Super D500 | Dodge | 1:64 | M2-32600-49-C | https://modelmatic.uk/products/1957-dodge-custom-royal-lancer-super-d500 |
| 32600-49-B | 1971 Nissan Fairlady Z432 | Nissan | 1:64 | M2-32600-49-B | https://modelmatic.uk/products/1971-nissan-fairlady-z432 |
| 32600-49-A | 1970 Ford F-100 Custom 4x4 | Ford | 1:64 | M2-32600-49-A | https://modelmatic.uk/products/1970-ford-f-100-custom-4x4 |
| 32600-48-F | 1967 Chevrolet Nova | Chevrolet | 1:64 | M2-32600-48-F | https://modelmatic.uk/products/1967-chevrolet-nova-1 |
| 32600-48-E | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-32600-48-E | https://modelmatic.uk/products/1970-dodge-super-bee-392 |
| 32600-48-D | 1970 Chevrolet Chevelle SS 454 | Chevrolet | 1:64 | M2-32600-48-D | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss-458 |
| 32600-48-C | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-32600-48-C | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-6 |
| 32600-48-B | 1968 ½ Mercury Cougar R-Code | Mercury | 1:64 | M2-32600-48-B | https://modelmatic.uk/products/1968-mercury-cougar-r-code-5 |
| 32600-48-A | 1968 Ford Mustang GT 390 | Ford | 1:64 | M2-32600-48-A | https://modelmatic.uk/products/1968-ford-mustang-gt-391 |
| 32600-47-F | 1972 Chevrolet Camaro RS | Chevrolet | 1:64 | M2-32600-47-F | https://modelmatic.uk/products/1972-chevrolet-camaro-rs |
| 32600-47-E | 1970 Oldsmobile Cutlass 442 | Oldsmobile | 1:64 | M2-32600-47-E | https://modelmatic.uk/products/1970-oldsmobile-cutlass-443 |
| 32600-47-D | 1970 Ford Mustang Mach 1 351 | Ford | 1:64 | M2-32600-47-D | https://modelmatic.uk/products/1970-ford-mustang-mach-1-354 |
| 32600-47-C | 1969 Pontiac GTO | Pontiac | 1:64 | M2-32600-47-C | https://modelmatic.uk/products/1969-pontiac-gto-5 |
| 32600-47-B | 1969 Plymouth Barracuda 340 | Plymouth | 1:64 | M2-32600-47-B | https://modelmatic.uk/products/1969-plymouth-barracuda-342 |
| 32600-47-A | 1966 Dodge Charger HEMI | Dodge | 1:64 | M2-32600-47-A | https://modelmatic.uk/products/1966-dodge-charger-hemi-5 |
| 32600-46-F | 1971 Plymouth Cuda 440 6-Pack | Plymouth | 1:64 | M2-32600-46-F | https://modelmatic.uk/products/1971-plymouth-cuda-440-6-pack-1 |
| 32600-46-E | 1971 Dodge Charger SE 383 | Dodge | 1:64 | M2-32600-46-E | https://modelmatic.uk/products/1971-dodge-charger-se-384 |
| 32600-46-D | 1968 Plymouth Barracuda HEMI-Super Stock | Plymouth | 1:64 | M2-32600-46-D | https://modelmatic.uk/products/1968-plymouth-barracuda-hemi-super-stock-1 |
| 32600-46-C | 1968 Ford Mustang GT 302 | Ford | 1:64 | M2-32600-46-C | https://modelmatic.uk/products/1968-ford-mustang-gt-302 |
| 32600-46-B | 1967 Chevrolet Camaro “Panther” Z/28 RS | Chevrolet | 1:64 | M2-32600-46-B | https://modelmatic.uk/products/1967-chevrolet-camaro-panther-z-28-rs |
| 32600-46-A | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-32600-46-A | https://modelmatic.uk/products/1966-chevrolet-corvette-432 |
| 34001-07-F | M2 Auto-Wheels 07, 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-34001-07-F | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-15 |
| 34001-07-E | M2 Auto-Wheels 07, 1970 Ford Torino Cobra | Ford | 1:64 | M2-34001-07-E | https://modelmatic.uk/products/1970-ford-torino-cobra-7 |
| 34001-07-D | M2 Auto-Wheels 07, 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-34001-07-D | https://modelmatic.uk/products/1967-chevrolet-nova-ss-9 |
| 34001-07-C | M2 Auto-Wheels 07, 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-34001-07-C | https://modelmatic.uk/products/1966-chevrolet-corvette-431 |
| 34001-07-B | M2 Auto-Wheels 07, 1958 Chevrolet Apache Truck | Chevrolet | 1:64 | M2-34001-07-B | https://modelmatic.uk/products/1958-chevrolet-apache-truck-1 |
| 34001-07-A | M2 Auto-Wheels 07, 1954 Studebaker 3R Truck | Other | 1:64 | M2-34001-07-A | https://modelmatic.uk/products/1954-studebaker-3r-truck-4 |
| 32500-54-F | 1970 Chevrolet C60 Truck | Chevrolet | 1:64 | M2-32500-54-F | https://modelmatic.uk/products/1970-chevrolet-c60-truck-4 |
| 32500-54-E | 1969 Ford F-100 Ranger Truck | Ford | 1:64 | M2-32500-54-E | https://modelmatic.uk/products/1969-ford-f-100-ranger-truck-1 |
| 32500-54-D | 1960 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-54-D | https://modelmatic.uk/products/1960-vw-double-cab-truck-usa-model-4 |
| 32500-54-C | 1958 GMC Step Side Truck 4x4 | GMC | 1:64 | M2-32500-54-C | https://modelmatic.uk/products/1958-gmc-step-side-truck-4x4 |
| 32500-54-B | 1958 Chevrolet Cameo Truck | Chevrolet | 1:64 | M2-32500-54-B | https://modelmatic.uk/products/1958-chevrolet-cameo-truck |
| 32500-54-A | 1958 Dodge COE Truck | Dodge | 1:64 | M2-32500-54-A | https://modelmatic.uk/products/1958-dodge-coe-truck-2 |
| 32500-52-F | 1970 Ford C-600 Tow Tuck | Ford | 1:64 | M2-32500-52-F | https://modelmatic.uk/products/1970-ford-c-600-tow-tuck |
| 32500-52-E | 1967 Ford F-100 Tow Truck | Ford | 1:64 | M2-32500-52-E | https://modelmatic.uk/products/1967-ford-f-100-tow-truck-1 |
| 32500-52-D | 1966 Dodge L600 Tow Truck | Dodge | 1:64 | M2-32500-52-D | https://modelmatic.uk/products/1966-l600-tow-truck |
| 32500-52-C | 1960 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-52-C | https://modelmatic.uk/products/1960-vw-double-cab-truck-usa-model-3 |
| 32500-52-B | 1958 Chevrolet Apache Tow Truck | Chevrolet | 1:64 | M2-32500-52-B | https://modelmatic.uk/products/1958-chevrolet-apache-tow-truck-2 |
| 32500-52-A | 1956 Ford F-100 Tow Truck | Ford | 1:64 | M2-32500-52-A | https://modelmatic.uk/products/1956-ford-f-100-tow-truck-2 |
| 37000-25-D | 1968 Shelby G.T. 500 KR | Shelby | 1:64 | M2-37000-25-D | https://modelmatic.uk/products/1968-shelby-g-t-500-kr |
| 37000-25-C | 1960 VW Double Cab Truck | Volkswagen | 1:64 | M2-37000-25-C | https://modelmatic.uk/products/1960-vw-double-cab-truck-1 |
| 37000-25-B | 1956 VW Beetle Deluxe USA Model | Volkswagen | 1:64 | M2-37000-25-B | https://modelmatic.uk/products/1956-vw-beetle-deluxe-usa-model-4 |
| 37000-25-A | 1956 Ford F-100 Truck | Ford | 1:64 | M2-37000-25-A | https://modelmatic.uk/products/1956-ford-f-100-truck-7 |
| 37000-24-D | 1968 Ford Mustang GT Cobra Jet | Ford | 1:64 | M2-37000-24-D | https://modelmatic.uk/products/1968-ford-mustang-gt-cobra-jet-2 |
| 37000-24-C | 1956 Ford F-100 Truck | Ford | 1:64 | M2-37000-24-C | https://modelmatic.uk/products/1956-ford-f-100-truck-6 |
| 37000-24-B | 1955 Chevrolet Bel Air Hardtop Custom | Chevrolet | 1:64 | M2-37000-24-B | https://modelmatic.uk/products/1955-chevrolet-bel-air-hardtop-custom-5 |
| 37000-24-A | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-37000-24-A | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-14 |
| 37000-23-C | 1969 Chevrolet Camaro SS/RS 396 | Chevrolet | 1:64 | M2-37000-23-C | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-402 |
| 37000-23-D | 1965 Shelby G.T. 350R | Shelby | 1:64 | M2-37000-23-D | https://modelmatic.uk/products/1965-shelby-g-t-350r-4 |
| 37000-23-B | 1970 Nissan FairLady Z432 | Nissan | 1:64 | M2-37000-23-B | https://modelmatic.uk/products/1970-nissan-fairlady-z432-7 |
| 37000-23-A | 1970 Dodge Super Bee | Dodge | 1:64 | M2-37000-23-A | https://modelmatic.uk/products/1970-dodge-super-bee-1 |
| 36000-34-C | 1968 Chevrolet C60 Truck, 1968 Chevrolet Camaro Z28 | Chevrolet | 1:64 | M2-36000-34-C | https://modelmatic.uk/products/1968-chevrolet-c60-truck-1968-chevrolet-camaro-z28 |
| 36000-34-A | 1970 Dodge L600, 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-36000-34-A | https://modelmatic.uk/products/1970-dodge-l600-1970-dodge-super-bee-383 |
| 36000-33-C | 1956 Mercury M-600, 1956 Mercury M-100 Truck | Mercury | 1:64 | M2-36000-33-C | https://modelmatic.uk/products/1956-mercury-m-600-1956-mercury-m-100-truck |
| 36000-33-B | 1971 Chevrolet C60 Truck, 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-36000-33-B | https://modelmatic.uk/products/1971-chevrolet-c60-truck-1957-chevrolet-bel-air |
| 36000-33-A | 1966 Ford C-950 Truck, 1966 Ford Mustang Fastback 2+2 | Ford | 1:64 | M2-36000-33-A | https://modelmatic.uk/products/1966-ford-c-950-truck-1966-ford-mustang-fastback-2-2 |
| 11228-38-F | 1969 Dodge Charger Daytona | Dodge | 1:64 | M2-11228-38-F | https://modelmatic.uk/products/1969-dodge-charger-daytona-5 |
| 11228-32-B | 1957 Chrysler 300C | Chrysler | 1:64 | M2-11228-32-B | https://modelmatic.uk/products/1957-chrysler-300c |
| 32500-S32-C | 1963 Ford Econoline "VAN GO" 3 | Ford | 1:64 | M2-32500-S32-C | https://modelmatic.uk/products/1963-ford-econoline-van-go-3 |
| 32500-S32-B | 1963 Ford Econoline "VAN GO" 2 | Ford | 1:64 | M2-32500-S32-B | https://modelmatic.uk/products/1963-ford-econoline-van-go-2 |
| 36000-31-C | 1970 Ford C-600, 1956 Ford F-100 Truck | Ford | 1:64 | M2-36000-31-C | https://modelmatic.uk/products/1970-ford-c-600-1956-ford-f-100-truck |
| 36000-31-B | 1967 Chevrolet C60 Truck, 1967 Chevrolet Camaro SS/RS 396 | Chevrolet | 1:64 | M2-36000-31-B | https://modelmatic.uk/products/1967-chevrolet-c60-truck-1967-chevrolet-camaro-ss-rs-396 |
| 36000-31-A | 1969 Dodge L600, 1971 Dodge Charger R/T HEMI | Dodge | 1:64 | M2-36000-31-A | https://modelmatic.uk/products/1969-dodge-l600-1971-dodge-charger-r-t-hemi |
| 36000-30-C | 1970 Dodge L600 COE, 1971 Plymouth HEMI Cuda | Dodge | 1:64 | M2-36000-30-C | https://modelmatic.uk/products/1970-dodge-l600-coe-1971-plymouth-hemi-cuda |
| 36000-30-A | 1964 Ford C-950 Truck, 1968 Ford Mustang Fastback 2+2 | Ford | 1:64 | M2-36000-30-A | https://modelmatic.uk/products/1964-ford-c-950-truck-1968-ford-mustang-fastback-2-2 |
| 36000-29-B | 1970 Dodge L600, 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-36000-29-B | https://modelmatic.uk/products/1970-dodge-l600-1969-dodge-charger-daytona-hemi |
| 36000-29-C | 1970 Chevrolet C60 Truck, 1970 Chevrolet Camaro SS RS 396 | Chevrolet | 1:64 | M2-36000-29-C | https://modelmatic.uk/products/1970-chevrolet-c60-truck-1970-chevrolet-camaro-ss-rs-396 |
| 36000-29-A | 1970 Ford C-600, 1968 Ford Mustang | Ford | 1:64 | M2-36000-29-A | https://modelmatic.uk/products/1970-ford-c-600-1968-ford-mustang |
| 36000-28-B | 1959 Chevrolet Spartan LCF, 1967 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-36000-28-B | https://modelmatic.uk/products/1959-chevrolet-spartan-lcf-1967-chevrolet-camaro-z-28-rs |
| 36000-28-C | 1969 Dodge L600, 1969 Plymouth Road Runner 440 | Dodge | 1:64 | M2-36000-28-C | https://modelmatic.uk/products/1969-dodge-l600-1969-plymouth-road-runner-440 |
| 36000-28-A | 1956 Mercury M-600, 1949 Mercury Custom | Mercury | 1:64 | M2-36000-28-A | https://modelmatic.uk/products/1956-mercury-m-600-1949-mercury-custom |
| 36000-27-C | 1969 Dodge L600 COE, 1966 Dodge Charger | Dodge | 1:64 | M2-36000-27-C | https://modelmatic.uk/products/1969-dodge-l600-coe-1966-dodge-charger |
| 36000-27-B | 1958 Chevrolet Spartan LCF, 1969 Chevrolet Camaro Z28 RS | Chevrolet | 1:64 | M2-36000-27-B | https://modelmatic.uk/products/1958-chevrolet-spartan-lcf-1969-chevrolet-camaro-z28-rs |
| 36000-27-A | 1958 Chevrolet Spartan LCF, 1958 Chevrolet Apache Truck | Chevrolet | 1:64 | M2-36000-27-A | https://modelmatic.uk/products/1958-chevrolet-spartan-lcf-1958-chevrolet-apache-truck |
| 36000-26-C | 1969 Dodge L600, 1971 Dodge Charger R/R HEMI | Dodge | 1:64 | M2-36000-26-C | https://modelmatic.uk/products/1969-dodge-l600-1971-dodge-charger-r-r-hemi |
| 36000-26-B | 1964 Ford C-950 Truck, 1970 Ford Mustang BOSS 320 | Ford | 1:64 | M2-36000-26-B | https://modelmatic.uk/products/1964-ford-c-950-truck-1970-ford-mustang-boss-320 |
| 36000-25-B | 1958 Chevrolet Spartan LCF, 1969 Chevrolet Camaro RS | Chevrolet | 1:64 | M2-36000-25-B | https://modelmatic.uk/products/1958-chevrolet-spartan-lcf-1969-chevrolet-camaro-rs-1 |
| 36000-25-A | 1956 Ford COE, 1932 Ford Roadster "FOOSE" P-32 | Ford | 1:64 | M2-36000-25-A | https://modelmatic.uk/products/1956-ford-coe-1932-ford-roadster-foose-p-32 |
| 36000-24-C | 1959 Chevrolet LCF, 1969 Chevrolet Camaro SS 427 Nickey | Chevrolet | 1:64 | M2-36000-24-C | https://modelmatic.uk/products/1959-chevrolet-lcf-1969-chevrolet-camaro-ss-427-nickey |
| 36000-24-B | 1957 Dodge COE, 1968 Plymouth Barracuda | Dodge | 1:64 | M2-36000-24-B | https://modelmatic.uk/products/1957-dodge-coe-1968-plymouth-barracuda |
| 36000-24-A | 1956 Ford COE, 1966 Shelby G.T. 350 "Drag Car" | Ford | 1:64 | M2-36000-24-A | https://modelmatic.uk/products/1956-ford-coe-1966-shelby-g-t-350-drag-car |
| 36000-23-B | 1970 Ford C-600, 1965 Ford Mustang 2+2 289 | Ford | 1:64 | M2-36000-23-B | https://modelmatic.uk/products/1970-ford-c-600-1965-ford-mustang-2-2-289 |
| 36000-23-A | 1969 Dodge L600, 1971 Plymouth HEMI Cuda | Dodge | 1:64 | M2-36000-23-A | https://modelmatic.uk/products/1969-dodge-l600-1971-plymouth-hemi-cuda |
| 36000-22-C | 1957 Dodge COE, 1969 Plymouth Road Runner HEMI | Dodge | 1:64 | M2-36000-22-C | https://modelmatic.uk/products/1957-dodge-coe-1969-plymouth-road-runner-hemi |
| 36000-22-A | 1958 Chevrolet Spartan LCF, 1967 Chevrolet Nova | Chevrolet | 1:64 | M2-36000-22-A | https://modelmatic.uk/products/1958-chevrolet-spartan-lcf-1967-chevrolet-nova |
| 36000-21-B | 1966 Ford C-600, 1966 Ford Mustang Fastback 2+2 | Ford | 1:64 | M2-36000-21-B | https://modelmatic.uk/products/1966-ford-c-600-1966-ford-mustang-fastback-2-2 |
| 36000-21-C | 1970 Dodge L600 COE, 1970 Dodge Super Bee HEMI | Dodge | 1:64 | M2-36000-21-C | https://modelmatic.uk/products/1970-dodge-l600-coe-1970-dodge-super-bee-hemi |
| 36000-21-A | 1958 Chevrolet Spartan LCF, 1969 Chevrolet Camaro Z/28 | Chevrolet | 1:64 | M2-36000-21-A | https://modelmatic.uk/products/1958-chevrolet-spartan-lcf-1969-chevrolet-camaro-rs |
| 36000-18-C | 1970 Ford C-600, 1970 Ford Mustang Foose Gambler 514 | Ford | 1:64 | M2-36000-18-C | https://modelmatic.uk/products/1970-ford-c-600-1970-ford-mustang-foose-gambler-514 |
| 36000-18-A | 1956 Ford C-500 COE, 1956 F-100 Truck | Ford | 1:64 | M2-36000-18-A | https://modelmatic.uk/products/1956-ford-c-500-coe-1956-f-100-truck |
| 36000-16-B | 1956 Ford C-500 COE, 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-36000-16-B | https://modelmatic.uk/products/1956-ford-c-500-coe-1970-ford-mustang-boss-302 |
| 36000-16-A | 1958 Chevrolet LCF, 1969 Pontiac GTO | Chevrolet | 1:64 | M2-36000-16-A | https://modelmatic.uk/products/1958-chevrolet-lcf-1969-pontiac-gto |
| 36000-13-B | 1960 Ford C-600 & 1949 Studebaker 2R Truck | Ford | 1:64 | 36000-13-B | https://modelmatic.uk/products/1960-ford-c-600-1949-studebaker-2r-truck-1 |
| 36000-13-A | 1960 Ford C-600 & 1949 Studebaker 2R Truck | Ford | 1:64 | 36000-13-A | https://modelmatic.uk/products/1960-ford-c-600-1949-studebaker-2r-truck |
| 32600-27-F | 1971 Plymouth Cuda 440-6 | Plymouth | 1:64 | 32600-27-F | https://modelmatic.uk/products/1971-plymouth-cuda-440-6 |
| 32600-27-E | 1971 Plymouth Cuda 383 | Plymouth | 1:64 | 32600-27-E | https://modelmatic.uk/products/1971-plymouth-cuda-383 |
| 32600-27-D | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | 32600-27-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-1 |
| 32600-27-C | 1969 Dodge Charger Daytona 440 | Dodge | 1:64 | 32600-27-C | https://modelmatic.uk/products/1969-dodge-charger-daytona-440 |
| 32600-27-B | 1971 Dodge Charger Super Bee 383 | Dodge | 1:64 | 32600-27-B | https://modelmatic.uk/products/1971-dodge-charger-super-bee-383 |
| 32600-27-A | 1971 Dodge Charger Super Bee 440 | Dodge | 1:64 | 32600-27-A | https://modelmatic.uk/products/1971-dodge-charger-super-bee-440 |
| 32500-53-F | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32500-53-F | https://modelmatic.uk/products/1959-cadillac-series-65 |
| 32500-53-E | 1957 Chrysler 300C | Chrysler | 1:64 | M2-32500-53-E | https://modelmatic.uk/products/1957-chrysler-300c-4 |
| 32500-53-D | 1957 Chevrolet 150 Handyman Station Wagon | Chevrolet | 1:64 | M2-32500-53-D | https://modelmatic.uk/products/1957-chevrolet-150-handyman-station-wagon-3 |
| 32500-53-C | 1955 Chevrolet 210 Hard Top 235 | Chevrolet | 1:64 | M2-32500-53-C | https://modelmatic.uk/products/1955-chevrolet-210-hard-top-235 |
| 32500-53-B | 1953 Ford Crestline Victoria | Ford | 1:64 | M2-32500-53-B | https://modelmatic.uk/products/1953-ford-crestline-victoria-1 |
| 32500-53-A | 1950 Oldsmobile 88 | Oldsmobile | 1:64 | M2-32500-53-A | https://modelmatic.uk/products/1950-oldsmobile-89 |
| 32500-51-F | 1960 Chrysler 300F | Chrysler | 1:64 | M2-32500-51-F | https://modelmatic.uk/products/1960-chrysler-300f-2 |
| 32500-51-E | 1958 Plymouth Belvedere | Plymouth | 1:64 | M2-32500-51-E | https://modelmatic.uk/products/1958-plymouth-belvedere-6 |
| 32500-51-D | 1957 Ford Fairlane 500 | Ford | 1:64 | M2-32500-51-D | https://modelmatic.uk/products/1957-ford-fairlane-509 |
| 32500-51-C | 1954 Chevrolet Bel Air | Chevrolet | 1:64 | M2-32500-51-C | https://modelmatic.uk/products/1954-chevrolet-bel-air-2 |
| 32500-51-B | 1953 Oldsmobile 98 | Oldsmobile | 1:64 | M2-32500-51-B | https://modelmatic.uk/products/1953-oldsmobile-100 |
| 32500-51-A | 1949 Mercury Coupe | Mercury | 1:64 | M2-32500-51-A | https://modelmatic.uk/products/1949-mercury-coupe-3 |
| 82161-18-F | 1970 Mercury Cougar ELIMINATOR | Mercury | 1:64 | M2-82161-18-F | https://modelmatic.uk/products/1970-mercury-cougar-eliminator-1 |
| 82161-18-E | 1970 Dodge Challenger R/T 383 | Dodge | 1:64 | M2-82161-18-E | https://modelmatic.uk/products/1970-dodge-challenger-r-t-384 |
| 82161-18-D | 1967 Shelby G.T. 500 | Shelby | 1:64 | M2-82161-18-D | https://modelmatic.uk/products/1967-shelby-g-t-506 |
| 82161-18-C | 1958 Plymouth Fury | Plymouth | 1:64 | M2-82161-18-C | https://modelmatic.uk/products/1958-plymouth-fury-4 |
| 82161-18-B | 1957 Chevrolet 150 - THE BRUISER!!! | Chevrolet | 1:64 | M2-82161-18-B | https://modelmatic.uk/products/1957-chevrolet-150-the-bruiser |
| 82161-18-A | 1953 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-82161-18-A | https://modelmatic.uk/products/1953-chevrolet-3100-truck-2 |
| 32600-45-F | 1970 Ford Torino Cobra | Ford | 1:64 | M2-32600-45-F | https://modelmatic.uk/products/1970-ford-torino-cobra-6 |
| 32600-45-E | 1969 Plymouth Road Runner HEMI | Plymouth | 1:64 | M2-32600-45-E | https://modelmatic.uk/products/1969-plymouth-road-runner-hemi-2 |
| 32600-45-D | 1969 Plymouth Barracuda 440 | Plymouth | 1:64 | M2-32600-45-D | https://modelmatic.uk/products/1969-plymouth-barracuda-440 |
| 32600-45-C | 1969 Chevrolet Camaro 250 | Chevrolet | 1:64 | M2-32600-45-C | https://modelmatic.uk/products/1969-chevrolet-camaro-250 |
| 32600-45-B | 1968 1/2 Mercury Cougar R-Code | Mercury | 1:64 | M2-32600-45-B | https://modelmatic.uk/products/1968-1-2-mercury-cougar-r-code |
| 32600-45-A | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-32600-45-A | https://modelmatic.uk/products/1967-chevrolet-nova-ss-8 |
| 32600-43-F | 1968 Pontiac Firebird Sprint | Pontiac | 1:64 | M2-32600-43-F | https://modelmatic.uk/products/1968-pontiac-firebird-sprint-1 |
| 32600-43-E | 1967 Chevrolet Camaro SS/RS 396 | Chevrolet | 1:64 | M2-32600-43-E | https://modelmatic.uk/products/1967-chevrolet-camaro-ss-rs-396 |
| 32600-43-D | 1965 Ford Mustang GT 2+2 Fastback | Ford | 1:64 | M2-32600-43-D | https://modelmatic.uk/products/1965-ford-mustang-gt-2-2-fastback-1 |
| 32600-43-C | 1970 Dodge Super Bee HEMI | Dodge | 1:64 | M2-32600-43-C | https://modelmatic.uk/products/1970-dodge-super-bee-hemi-8 |
| 32600-43-B | 1970 Chevrolet Chevelle Malibu SS 454 | Chevrolet | 1:64 | M2-32600-43-B | https://modelmatic.uk/products/1970-chevrolet-chevelle-malibu-ss-454 |
| 32600-43-A | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-32600-43-A | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-5 |
| 32500-49-F | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32500-49-F | https://modelmatic.uk/products/1959-cadillac-series-64 |
| 32500-49-E | 1957 Mercury Turnpike Cruiser M-35 | Mercury | 1:64 | M2-32500-49-E | https://modelmatic.uk/products/1957-mercury-turnpike-cruiser-m-35 |
| 32500-49-D | 1957 Dodge Custom Royal Lancer | Dodge | 1:64 | M2-32500-49-D | https://modelmatic.uk/products/1957-dodge-custom-royal-lancer |
| 32500-49-C | 1957 Chevrolet Sedan Delivery, Fire Dept. and First Aid | Chevrolet | 1:64 | M2-32500-49-C | https://modelmatic.uk/products/1957-chevrolet-sedan-delivery-fire-dept-and-first-aid |
| 32500-49-B | 1951 Ford Crestliner | Ford | 1:64 | M2-32500-49-B | https://modelmatic.uk/products/1951-ford-crestliner-3 |
| 32500-49-A | 1955 Pontiac Star Chief, Police 707 | Pontiac | 1:64 | M2-32500-49-A | https://modelmatic.uk/products/1955-pontiac-star-chief-police-707 |
| 32500-47-F | 1949 Mercury Coupe | Mercury | 1:64 | M2-32500-47-F | https://modelmatic.uk/products/1949-mercury-coupe-2 |
| 32500-47-E | 1957 Chevrolet 150 Handyman Station Wagon | Chevrolet | 1:64 | M2-32500-47-E | https://modelmatic.uk/products/1957-chevrolet-150-handyman-station-wagon-1 |
| 32500-47-D | 1954 Dodge Royal | Dodge | 1:64 | M2-32500-47-D | https://modelmatic.uk/products/1954-dodge-royal-1 |
| 32500-47-C | 1955 Chevrolet Bel Air | Chevrolet | 1:64 | M2-32500-47-C | https://modelmatic.uk/products/1955-chevrolet-bel-air-4 |
| 32500-47-B | 1954 Mercury Sun Valley | Mercury | 1:64 | M2-32500-47-B | https://modelmatic.uk/products/1954-mercury-sun-valley-2 |
| 32500-47-A | 1955 Dodge Royal Lancer | Dodge | 1:64 | M2-32500-47-A | https://modelmatic.uk/products/1955-dodge-royal-lancer-1 |
| 32500-50-F | 1969 Ford F-100 Ranger 4x4 | Ford | 1:64 | M2-32500-50-F | https://modelmatic.uk/products/1969-ford-f-100-ranger-4x4 |
| 32500-50-E | 1970 Chevrolet C60 Tow Truck | Chevrolet | 1:64 | M2-32500-50-E | https://modelmatic.uk/products/1970-chevrolet-c60-tow-truck |
| 32500-50-D | 1966 Dodge L600 Stake Bed Truck | Dodge | 1:64 | M2-32500-50-D | https://modelmatic.uk/products/1966-dodge-l600-stake-bed-truck-1 |
| 32500-50-C | 1965 Ford Econoline Camper Van | Ford | 1:64 | M2-32500-50-C | https://modelmatic.uk/products/1965-ford-econoline-camper-van-2 |
| 32500-50-B | 1960 VW Delivery Van USA Model | Volkswagen | 1:64 | M2-32500-50-B | https://modelmatic.uk/products/1960-vw-delivery-van-usa-model-3 |
| 32500-50-A | 1959 Chevrolet Apache De Luxe Fleetside | Chevrolet | 1:64 | M2-32500-50-A | https://modelmatic.uk/products/1959-chevrolet-apache-de-luxe-fleetside |
| 32500-48-F | 1972 Ford F-100 Custom 4x4 | Ford | 1:64 | M2-32500-48-F | https://modelmatic.uk/products/1972-ford-f-100-custom-4x4-1 |
| 32500-48-E | 1971 Chevrolet C60 Truck | Chevrolet | 1:64 | M2-32500-48-E | https://modelmatic.uk/products/1971-chevrolet-c60-truck |
| 32500-48-D | 1970 Chevrolet C60 Truck | Chevrolet | 1:64 | M2-32500-48-D | https://modelmatic.uk/products/1970-chevrolet-c60-truck-3 |
| 32500-48-C | 1965 Ford Econoline Delivery Van | Ford | 1:64 | M2-32500-48-C | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-5 |
| 32500-48-B | 1959 VW Double Cab Truck | Volkswagen | 1:64 | M2-32500-48-B | https://modelmatic.uk/products/1959-vw-double-cab-truck |
| 32500-48-A | 1957 Dodge COE | Dodge | 1:64 | M2-32500-48-A | https://modelmatic.uk/products/1957-dodge-coe |
| 32600-44-F | 1971 Plymouth Cuda 440 6-Pack | Plymouth | 1:64 | M2-32600-44-F | https://modelmatic.uk/products/1971-plymouth-cuda-440-6-pack |
| 32600-44-E | 1970 Dodge Super Bee HEMI | Dodge | 1:64 | M2-32600-44-E | https://modelmatic.uk/products/1970-dodge-super-bee-hemi-7 |
| 32600-44-D | 1970 Oldsmobile Cutlass 442 W-30 | Oldsmobile | 1:64 | M2-32600-44-D | https://modelmatic.uk/products/1970-oldsmobile-cutlass-442-w-35 |
| 32600-44-C | 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-32600-44-C | https://modelmatic.uk/products/1970-ford-mustang-boss-305 |
| 32600-44-B | 1970 Chevrolet Chevelle SS 454 | Chevrolet | 1:64 | M2-32600-44-B | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss-457 |
| 32600-44-A | 1969 Dodge Charger Daytona 440 | Dodge | 1:64 | M2-32600-44-A | https://modelmatic.uk/products/1969-dodge-charger-daytona-444 |
| 32600-42-F | 1972 Chevrolet Camaro Z-28 | Chevrolet | 1:64 | M2-32600-42-F | https://modelmatic.uk/products/1972-chevrolet-camaro-z-30 |
| 32600-42-E | 1969 Pontiac GTO Judge | Pontiac | 1:64 | M2-32600-42-E | https://modelmatic.uk/products/1969-pontiac-gto-judge-8 |
| 32600-42-D | 1969 Chevrolet Camaro RS COPO 427 | Chevrolet | 1:64 | M2-32600-42-D | https://modelmatic.uk/products/1969-chevrolet-camaro-rs-copo-427 |
| 32600-42-C | 1969 Plymouth Barracuda Formula S340 | Plymouth | 1:64 | M2-32600-42-C | https://modelmatic.uk/products/1969-plymouth-barracuda-formula-s340 |
| 32600-42-B | 1968 Ford Mustang Fastback 2+2 | Ford | 1:64 | M2-32600-42-B | https://modelmatic.uk/products/1968-ford-mustang-fastback-2-3 |
| 32600-42-A | 1966 Dodge Charger 383 | Dodge | 1:64 | M2-32600-42-A | https://modelmatic.uk/products/1966-dodge-charger-388 |
| 52500-RC01-C | 1969 Dodge Daytona HEMI | Dodge | 1:64 | M2-52500-RC01-C | https://modelmatic.uk/products/1969-dodge-daytona-hemi |
| 52500-RC01-B | 1969 Chevrolet Camaro ZL-1 | Chevrolet | 1:64 | M2-52500-RC01-B | https://modelmatic.uk/products/1969-chevrolet-camaro-zl-2 |
| 52500-RC01-A | 1965 Shelby G.T.350R | Shelby | 1:64 | M2-52500-RC01-A | https://modelmatic.uk/products/1965-shelby-g-t-350r-3 |
| 82161-17-F | 1971 Plymouth Cuda 440 | Plymouth | 1:64 | M2-82161-17-F | https://modelmatic.uk/products/1971-plymouth-cuda-444 |
| 82161-17-E | 1970 Chevrolet El Camino SS 454 | Chevrolet | 1:64 | M2-82161-17-E | https://modelmatic.uk/products/1970-chevrolet-el-camino-ss-454 |
| 82161-17-D | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | M2-82161-17-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi-3 |
| 82161-17-C | 1967 Shelby G.T. 500 | Shelby | 1:64 | M2-82161-17-C | https://modelmatic.uk/products/1967-shelby-g-t-504 |
| 82161-17-B | 1957 Chevrolet 150 | Chevrolet | 1:64 | M2-82161-17-B | https://modelmatic.uk/products/1957-chevrolet-150 |
| 82161-17-A | 1949 Mercury Coupe | Mercury | 1:64 | M2-82161-17-A | https://modelmatic.uk/products/1949-mercury-coupe-1 |
| 32600-41-F | 1971 Dodge Charger SE 383 | Dodge | 1:64 | M2-32600-41-F | https://modelmatic.uk/products/1971-dodge-charger-se-383 |
| 32600-41-E | 1970 Dodge Super Bee HEMI | Dodge | 1:64 | M2-32600-41-E | https://modelmatic.uk/products/1970-dodge-super-bee-hemi-6 |
| 32600-41-D | 1970 Chevrolet Chevelle SS 396 | Chevrolet | 1:64 | M2-32600-41-D | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss-397 |
| 32600-41-C | 1969 Plymouth Road Runner 383 | Plymouth | 1:64 | M2-32600-41-C | https://modelmatic.uk/products/1969-plymouth-road-runner-383 |
| 32600-41-B | 1966 Ford Mustang Fastback 2+2 | Ford | 1:64 | M2-32600-41-B | https://modelmatic.uk/products/1966-ford-mustang-fastback-2-2 |
| 32600-41-A | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-32600-41-A | https://modelmatic.uk/products/1966-chevrolet-corvette-429 |
| 32600-40-F | 1970 Ford Mustang 428 SCJ | Ford | 1:64 | M2-32600-40-F | https://modelmatic.uk/products/1970-ford-mustang-428-scj |
| 32600-40-E | 1968 Pontiac Firebird H.O. 350 | Pontiac | 1:64 | M2-32600-40-E | https://modelmatic.uk/products/1968-pontiac-firebird-h-o-350 |
| 32600-40-D | 1968 Chevrolet Camaro Z-28 | Chevrolet | 1:64 | M2-32600-40-D | https://modelmatic.uk/products/1968-chevrolet-camaro-z-28 |
| 32600-40-C | 1967 Acadian Canso Sport Deluxe | Other | 1:64 | M2-32600-40-C | https://modelmatic.uk/products/1967-acadian-canso-sport-deluxe |
| 32600-40-B | 1966 Dodge Charger HEMI | Dodge | 1:64 | M2-32600-40-B | https://modelmatic.uk/products/1966-dodge-charger-hemi-3 |
| 32600-40-A | 1965 Shelby G.T. 350R | Shelby | 1:64 | M2-32600-40-A | https://modelmatic.uk/products/1965-shelby-g-t-350r-2 |
| 32600-39-F | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-32600-39-F | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-12 |
| 32600-39-E | 1971 Chevrolet Camaro SS 396 | Chevrolet | 1:64 | M2-32600-39-E | https://modelmatic.uk/products/1971-chevrolet-camaro-ss-398 |
| 32600-39-D | 1970 Ford Torino GT 429CJ | Ford | 1:64 | M2-32600-39-D | https://modelmatic.uk/products/1970-ford-torino-gt-429cj |
| 32600-39-C | 1969 Plymouth Cuda 440 | Plymouth | 1:64 | M2-32600-39-C | https://modelmatic.uk/products/1969-plymouth-cuda-441 |
| 32600-39-B | 1968 Ford Mustang GT 390 | Ford | 1:64 | M2-32600-39-B | https://modelmatic.uk/products/1968-ford-mustang-gt-390 |
| 32600-39-A | 1967 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-32600-39-A | https://modelmatic.uk/products/1967-chevrolet-camaro-z-28-rs-2 |
| 32500-46-F | 1970 Chevrolet C60 Truck | Chevrolet | 1:64 | M2-32500-46-F | https://modelmatic.uk/products/1970-chevrolet-c60-truck-1 |
| 32500-46-E | 1970 Chevrolet C60 Truck | Chevrolet | 1:64 | M2-32500-46-E | https://modelmatic.uk/products/1970-chevrolet-c60-truck |
| 32500-46-D | 1967 Ford F-100 Tow Truck | Ford | 1:64 | M2-32500-46-D | https://modelmatic.uk/products/1967-ford-f-100-tow-truck |
| 32500-46-C | 1965 Ford Econoline Display Van | Ford | 1:64 | M2-32500-46-C | https://modelmatic.uk/products/1965-ford-econoline-display-van |
| 32500-46-B | 1958 GMC Fleet Option Truck | GMC | 1:64 | M2-32500-46-B | https://modelmatic.uk/products/1958-gmc-fleet-option-truck-1 |
| 32500-46-A | 1958 Dodge COE Truck | Dodge | 1:64 | M2-32500-46-A | https://modelmatic.uk/products/1958-dodge-coe-truck-1 |
| 32500-45-F | 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-32500-45-F | https://modelmatic.uk/products/1958-chevrolet-impala-5 |
| 32500-45-E | 1957 Dodge Custom Royal Lancer D500 | Dodge | 1:64 | M2-32500-45-E | https://modelmatic.uk/products/1957-dodge-custom-royal-lancer-d500-2 |
| 32500-45-D | 1957 Chevrolet 210 Station Wagon, "Fire Chief" | Chevrolet | 1:64 | M2-32500-45-D | https://modelmatic.uk/products/1957-chevrolet-210-station-wagon-fire-chief |
| 32500-45-C | 1953 Ford Crestline Victoria | Ford | 1:64 | M2-32500-45-C | https://modelmatic.uk/products/1953-ford-crestline-victoria |
| 32500-45-B | 1950 Oldsmobile 88, "Police Patrol" | Oldsmobile | 1:64 | M2-32500-45-B | https://modelmatic.uk/products/1950-oldsmobile-88-police-patrol |
| 32500-45-A | 1954 Buick Skylark | Buick | 1:64 | M2-32500-45-A | https://modelmatic.uk/products/1954-buick-skylark-1 |
| 32500-JPN02-F | 1969 Datsun Bluebird 1600 SSS Sedan, "Goodyear Racing" | Datsun | 1:64 | M2-32500-JPN02-F | https://modelmatic.uk/products/1969-datsun-bluebird-1600-sss-sedan-goodyear-racing |
| 32500-JPN02-E | 1969 Datsun Bluebird 1600 SSS Sedan, "1600 SSS Bluebird" | Datsun | 1:64 | M2-32500-JPN02-E | https://modelmatic.uk/products/1969-datsun-bluebird-1600-sss-sedan-1600-sss-bluebird |
| 32500-JPN02-D | 1970 Nissan Fairlady Z432 "FairladyZ 432" | Nissan | 1:64 | M2-32500-JPN02-D | https://modelmatic.uk/products/1970-nissan-fairlady-z432-fairladyz-433 |
| 32500-JPN02-C | 1970 Nissan Fairlady Z432, "FairladyZ 432" | Nissan | 1:64 | M2-32500-JPN02-C | https://modelmatic.uk/products/1970-nissan-fairlady-z432-fairladyz-432 |
| 32500-JPN02-B | 1971 Nissan Skyline GT-R, "Skyline 2000 GT-R" | Nissan | 1:64 | M2-32500-JPN02-B | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-skyline-2000-gt-r |
| 32500-JPN02-A | 1971 Nissan Skyline GT-R, "Yokohama" | Nissan | 1:64 | M2-32500-JPN02-A | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-yokohama |
| 32600-AM02-A | 1968 Ford Mustang | Ford | 1:64 | M2-32600-AM02-A | https://modelmatic.uk/products/1968-ford-mustang |
| 32500-44-F | 1970 Ford C-600 Tow Truck | Ford | 1:64 | M2-32500-44-F | https://modelmatic.uk/products/1970-ford-c-600-tow-truck |
| 32500-44-E | 1966 Dodge L600 Tow Truck | Dodge | 1:64 | M2-32500-44-E | https://modelmatic.uk/products/1966-dodge-l600-tow-truck-2 |
| 32500-44-D | 1960 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-44-D | https://modelmatic.uk/products/1960-vw-double-cab-truck-usa-model-1 |
| 32500-44-C | 1958 Chevrolet Apache Tow Truck | Chevrolet | 1:64 | M2-32500-44-C | https://modelmatic.uk/products/1958-chevrolet-apache-tow-truck-1 |
| 32500-44-B | 1956 Ford F-100 Tow Truck | Ford | 1:64 | M2-32500-44-B | https://modelmatic.uk/products/1956-ford-f-100-tow-truck |
| 32500-44-A | 1949 Studebaker 2R Tow Truck | Other | 1:64 | M2-32500-44-A | https://modelmatic.uk/products/1949-studebaker-2r-tow-truck |
| 32500-JPN01-F | 1969 Datsun Bluebird 1600 SSS Sedan | Datsun | 1:64 | M2-32500-JPN01-F | https://modelmatic.uk/products/1969-datsun-bluebird-1600-sss-sedan-1 |
| 32500-JPN01-E | 1969 Datsun Bluebird 1600 SSS Sedan | Datsun | 1:64 | M2-32500-JPN01-E | https://modelmatic.uk/products/1969-datsun-bluebird-1600-sss-sedan |
| 32500-JPN01-D | 1970 Nissan Fairlady Z432 "Custom" | Nissan | 1:64 | M2-32500-JPN01-D | https://modelmatic.uk/products/1970-nissan-fairlady-z432-custom |
| 32500-JPN01-C | 1970 Nissan Fairlady Z432 | Nissan | 1:64 | M2-32500-JPN01-C | https://modelmatic.uk/products/1970-nissan-fairlady-z432 |
| 32500-JPN01-B | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-32500-JPN01-B | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-1 |
| 32500-JPN01-A | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-32500-JPN01-A | https://modelmatic.uk/products/1971-nissan-skyline-gt-r |
| 32500-43-F | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32500-43-F | https://modelmatic.uk/products/1959-cadillac-series-63 |
| 32500-43-E | 1957 DeSoto Fireflite | Other | 1:64 | M2-32500-43-E | https://modelmatic.uk/products/1957-desoto-fireflite-thentics-43 |
| 32500-43-D | 1957 Chevrolet Sedan Delivery | Chevrolet | 1:64 | M2-32500-43-D | https://modelmatic.uk/products/1957-chevrolet-sedan-delivery |
| 32500-43-C | 1955 Dodge Royal Lancer | Dodge | 1:64 | M2-32500-43-C | https://modelmatic.uk/products/1955-dodge-royal-lancer-thentics-43 |
| 32500-43-B | 1955 Chevrolet Bel Air | Chevrolet | 1:64 | M2-32500-43-B | https://modelmatic.uk/products/1955-chevrolet-bel-air-thentics-43 |
| 32500-43-A | 1949 Mercury Coupe | Mercury | 1:64 | M2-32500-43-A | https://modelmatic.uk/products/1949-mercury-coupe-thentics-43 |
| 32600-38-F | 1970 Oldsmobile Cutlass 442 W-30 | Oldsmobile | 1:64 | M2-32600-38-F | https://modelmatic.uk/products/1970-oldsmobile-cutlass-442-w-34 |
| 32600-38-E | 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-32600-38-E | https://modelmatic.uk/products/1970-ford-mustang-boss-304 |
| 32600-38-D | 1970 Dodge Super Bee HEMI | Dodge | 1:64 | M2-32600-38-D | https://modelmatic.uk/products/1970-dodge-super-bee-hemi-5 |
| 32600-38-C | 1970 Chevrolet Chevelle SS 454 | Chevrolet | 1:64 | M2-32600-38-C | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss-455 |
| 32600-38-B | 1969 Plymouth Road Runner 440 6-Pack | Plymouth | 1:64 | M2-32600-38-B | https://modelmatic.uk/products/1969-plymouth-road-runner-440-6-pack-2 |
| 32600-38-A | 1969 Dodge Charger Daytona 440 | Dodge | 1:64 | M2-32600-38-A | https://modelmatic.uk/products/1969-dodge-charger-daytona-443 |
| 32500-42-F | 1958 GMC Fleet Option Truck | GMC | 1:64 | M2-32500-42-F | https://modelmatic.uk/products/1958-gmc-fleet-option-truck |
| 32500-42-E | 1972 Ford F-100 Custom 4x4 | Ford | 1:64 | M2-32500-42-E | https://modelmatic.uk/products/1972-ford-f-100-custom-4x4 |
| 32500-42-D | 1966 Dodge L600 Stake Bed Truck | Dodge | 1:64 | M2-32500-42-D | https://modelmatic.uk/products/1966-dodge-l600-stake-bed-truck |
| 32500-42-C | 1965 Ford Falcon Club Wagon | Ford | 1:64 | M2-32500-42-C | https://modelmatic.uk/products/1965-ford-falcon-club-wagon-4 |
| 32500-42-B | 1958 Chevrolet LCF Tow Truck | Chevrolet | 1:64 | M2-32500-42-B | https://modelmatic.uk/products/1958-chevrolet-lcf-tow-truck |
| 32500-42-A | 1958 Dodge COE Truck | Dodge | 1:64 | M2-32500-42-A | https://modelmatic.uk/products/1958-dodge-coe-truck |
| 32500-41-F | 1957 Ford Fairlane 500 | Ford | 1:64 | M2-32500-41-F | https://modelmatic.uk/products/1957-ford-fairlane-507 |
| 32500-41-E | 1954 Mercury Sun Valley | Mercury | 1:64 | M2-32500-41-E | https://modelmatic.uk/products/1954-mercury-sun-valley-1 |
| 32500-41-D | 1954 Chevrolet Bel Air | Chevrolet | 1:64 | M2-32500-41-D | https://modelmatic.uk/products/1954-chevrolet-bel-air-1 |
| 32500-41-C | 1953 Oldsmobile 98 | Oldsmobile | 1:64 | M2-32500-41-C | https://modelmatic.uk/products/1953-oldsmobile-99 |
| 32500-41-B | 1951 Ford Crestliner | Ford | 1:64 | M2-32500-41-B | https://modelmatic.uk/products/1951-ford-crestliner-2 |
| 32500-41-A | 1955 Pontiac Star Chief | Pontiac | 1:64 | M2-32500-41-A | https://modelmatic.uk/products/1955-buick-pontiac-star-chief |
| 32600-37-F | 1968 Ford Mustang Fastback 2+2 200 | Ford | 1:64 | M2-32600-37-F | https://modelmatic.uk/products/1968-ford-mustang-fastback-2-2-200 |
| 32600-37-E | 1969 Plymouth Barracuda | Plymouth | 1:64 | M2-32600-37-E | https://modelmatic.uk/products/1969-plymouth-barracuda |
| 32600-37-D | 1969 Chevrolet Camaro 250 | Chevrolet | 1:64 | M2-32600-37-D | https://modelmatic.uk/products/1969-chevrolet-camaro-1 |
| 32600-37-C | 1968 Pontiac Firebird Sprint | Pontiac | 1:64 | M2-32600-37-C | https://modelmatic.uk/products/1968-pontiac-firebird-sprint |
| 32600-37-B | 1967 Chevrolet Nova | Chevrolet | 1:64 | M2-32600-37-B | https://modelmatic.uk/products/1967-chevrolet-nova |
| 32600-37-A | 1965 Ford Mustang Fastback 2+2 200 | Ford | 1:64 | M2-32600-37-A | https://modelmatic.uk/products/1965-ford-mustang-fastback-2-2-200 |
| 32500-39-F | 1957 Dodge Custom Royal Lancer D500 | Dodge | 1:64 | M2-32500-39-F | https://modelmatic.uk/products/1957-dodge-custom-royal-lancer-d500-1 |
| 32500-39-E | 1957 Mercury Turnpike Cruiser M-335 | Mercury | 1:64 | M2-32500-39-E | https://modelmatic.uk/products/1957-mercury-turnpike-cruiser-m-335 |
| 32500-39-D | 1953 Oldsmobile 98 | Oldsmobile | 1:64 | M2-32500-39-D | https://modelmatic.uk/products/1953-oldsmobile-98 |
| 32500-39-C | 1957 Chevrolet 150 Handyman Station Wagon | Chevrolet | 1:64 | M2-32500-39-C | https://modelmatic.uk/products/1957-chevrolet-150-handyman-station-wagon |
| 32500-39-B | 1951 Ford Crestliner | Ford | 1:64 | M2-32500-39-B | https://modelmatic.uk/products/1951-ford-crestliner-1 |
| 32500-39-A | 1954 Buick Skylark | Buick | 1:64 | M2-32500-39-A | https://modelmatic.uk/products/1954-buick-skylark |
| 32600-36-F | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-32600-36-F | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-9 |
| 32600-36-E | 1971 Dodge Charger R/T HEMI | Dodge | 1:64 | M2-32600-36-E | https://modelmatic.uk/products/1971-dodge-charger-r-t-hemi-1 |
| 32600-36-D | 1970 Dodge Super Bee HEMI | Dodge | 1:64 | M2-32600-36-D | https://modelmatic.uk/products/1970-dodge-super-bee-hemi-3 |
| 32600-36-C | 1966 Dodge L600 Truck | Dodge | 1:64 | M2-32600-36-C | https://modelmatic.uk/products/1966-dodge-l600-truck |
| 32600-36-B | 1966 Dodge Charger HEMI | Dodge | 1:64 | M2-32600-36-B | https://modelmatic.uk/products/1966-dodge-charger-hemi-2 |
| 32600-36-A | 1960 Chrysler 300F | Chrysler | 1:64 | M2-32600-36-A | https://modelmatic.uk/products/1960-chrysler-300f-1 |
| 82161-16-F | 1970 Buick GSX | Buick | 1:64 | M2-82161-16-F | https://modelmatic.uk/products/1970-buick-gsx |
| 82161-16-E | 1967 Shelby G.T. 500 | Shelby | 1:64 | M2-82161-16-E | https://modelmatic.uk/products/1967-shelby-g-t-503 |
| 82161-16-D | 1958 Plymouth Fury | Plymouth | 1:64 | M2-82161-16-D | https://modelmatic.uk/products/1958-plymouth-fury-1 |
| 82161-16-C | 1957 Chevrolet Nomad | Chevrolet | 1:64 | M2-82161-16-C | https://modelmatic.uk/products/1957-chevrolet-nomad-1 |
| 82161-16-B | 1956 Ford F-100 Truck | Ford | 1:64 | M2-82161-16-B | https://modelmatic.uk/products/1956-ford-f-100-truck-3 |
| 82161-16-A | 1953 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-82161-16-A | https://modelmatic.uk/products/1953-chevrolet-3100-truck |
| 32600-BL02-F | 1968 Ford Mustang Cobra Jet | Ford | 1:64 | M2-32600-BL02-F | https://modelmatic.uk/products/1968-ford-mustang-cobra-jet |
| 32600-BL02-E | 1969 Chevrolet Camaro Z-28 RS | Chevrolet | 1:64 | M2-32600-BL02-E | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-rs-1 |
| 32600-BL02-D | 1970 Ford Torino Cobra | Ford | 1:64 | M2-32600-BL02-D | https://modelmatic.uk/products/1970-ford-torino-cobra-2 |
| 32600-BL02-C | 1970 Dodge Super Bee HEMI | Dodge | 1:64 | M2-32600-BL02-C | https://modelmatic.uk/products/1970-dodge-super-bee-hemi-2 |
| 32600-BL02-B | 1968 Plymouth Barracuda HEMI Super Stock | Plymouth | 1:64 | M2-32600-BL02-B | https://modelmatic.uk/products/1968-plymouth-barracuda-hemi-super-stock |
| 32600-BL02-A | 1958 Chevrolet Apache Step Side | Chevrolet | 1:64 | M2-32600-BL02-A | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-4 |
| 32500-38-F | 1956 Ford F-100 Truck | Ford | 1:64 | M2-32500-38-F | https://modelmatic.uk/products/1956-ford-f-100-truck-1 |
| 32500-38-E | 1967 Ford F-100 Custom Cab Truck | Ford | 1:64 | M2-32500-38-E | https://modelmatic.uk/products/1967-ford-f-100-custom-cab-truck |
| 32500-38-D | 1965 Ford Econoline Camper Van | Ford | 1:64 | M2-32500-38-D | https://modelmatic.uk/products/1965-ford-econoline-camper-van-1 |
| 32500-38-C | 1958 Chevrolet Apache 4x4 Truck | Chevrolet | 1:64 | M2-32500-38-C | https://modelmatic.uk/products/1958-chevrolet-apache-4x4-truck |
| 32500-38-B | 1957 Dodge COE Truck | Dodge | 1:64 | M2-32500-38-B | https://modelmatic.uk/products/1957-dodge-coe-truck |
| 32500-38-A | 1949 Studebaker 2R Truck | Other | 1:64 | M2-32500-38-A | https://modelmatic.uk/products/1949-studebaker-2r-truck-3 |
| 32600-35-F | 1971 Dodge Charger R/T 440 6-Pack | Dodge | 1:64 | M2-32600-35-F | https://modelmatic.uk/products/1971-dodge-charger-r-t-440-6-pack |
| 32600-35-E | 1969 Plymouth Barracuda 340 | Plymouth | 1:64 | M2-32600-35-E | https://modelmatic.uk/products/1969-plymouth-barracuda-340 |
| 32600-35-D | 1969 Dodge Charger Daytona 440 | Dodge | 1:64 | M2-32600-35-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-441 |
| 32600-35-C | 1969 Chevrolet Camaro SS/RS 350 | Chevrolet | 1:64 | M2-32600-35-C | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-350 |
| 32600-35-B | 1966 Chevrolet Corvette 327 | Chevrolet | 1:64 | M2-32600-35-B | https://modelmatic.uk/products/1966-chevrolet-corvette-327 |
| 32600-35-A | 1965 Ford Mustang Fastback 2+2 GT | Ford | 1:64 | M2-32600-35-A | https://modelmatic.uk/products/1965-ford-mustang-fastback-2-2-gt |
| 32600-34-F | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-32600-34-F | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-7 |
| 32600-34-E | 1969 Pontiac GTO Judge | Pontiac | 1:64 | M2-32600-34-E | https://modelmatic.uk/products/1969-pontiac-gto-judge-3 |
| 32600-34-D | 1968 Mercury Cougar XR-7G 390 | Mercury | 1:64 | M2-32600-34-D | https://modelmatic.uk/products/1968-mercury-cougar-xr-7g-390 |
| 32600-34-C | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-32600-34-C | https://modelmatic.uk/products/1967-chevrolet-nova-ss-4 |
| 32600-34-B | 1966 Ford Mustang Fastback 2+2 GT | Ford | 1:64 | M2-32600-34-B | https://modelmatic.uk/products/1966-ford-mustang-fastback-2-2-gt |
| 32600-34-A | 1966 Dodge Charger 383 | Dodge | 1:64 | M2-32600-34-A | https://modelmatic.uk/products/1966-dodge-charger-385 |
| 82161-15-F | 1970 Dodge Challenger R/T 383 | Dodge | 1:64 | M2-82161-15-F | https://modelmatic.uk/products/1970-dodge-challenger-r-t-383 |
| 82161-15-E | 1971 Plymouth Cuda 440 | Plymouth | 1:64 | M2-82161-15-E | https://modelmatic.uk/products/1971-plymouth-cuda-441 |
| 82161-15-D | 1970 Mercury Cougar Eliminator | Mercury | 1:64 | M2-82161-15-D | https://modelmatic.uk/products/1970-mercury-cougar-eliminator |
| 82161-15-C | 1969 Pontiac GTO Judge | Pontiac | 1:64 | M2-82161-15-C | https://modelmatic.uk/products/1969-pontiac-gto-judge-2 |
| 82161-15-B | 1957 Chevrolet 150 Sedan | Chevrolet | 1:64 | M2-82161-15-B | https://modelmatic.uk/products/1957-chevrolet-150-sedan |
| 82161-15-A | 1954 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-82161-15-A | https://modelmatic.uk/products/1954-chevrolet-3100-truck-2 |
| 32500-37-F | 1960 Chrsyler 300F | Other | 1:64 | M2-32500-37-F | https://modelmatic.uk/products/1960-chrsyler-300f |
| 32500-37-E | 1959 Cadillac Series 62 | Cadillac | 1:64 | M2-32500-37-E | https://modelmatic.uk/products/1959-cadillac-series-62 |
| 32500-37-D | 1958 Plymouth Belvedere | Plymouth | 1:64 | M2-32500-37-D | https://modelmatic.uk/products/1958-plymouth-belvedere-3 |
| 32500-37-C | 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-32500-37-C | https://modelmatic.uk/products/1958-chevrolet-impala-1 |
| 32500-37-B | 1954 Mercury Sun Valley | Mercury | 1:64 | M2-32500-37-B | https://modelmatic.uk/products/1954-mercury-sun-valley |
| 32500-37-A | 1950 Oldsmobile 88 | Oldsmobile | 1:64 | M2-32500-37-A | https://modelmatic.uk/products/1950-oldsmobile-88 |
| 32500-36-F | 1958 GMC Suburban Carrier 4x4 | GMC | 1:64 | M2-32500-36-F | https://modelmatic.uk/products/1958-gmc-suburban-carrier-4x4 |
| 32500-36-E | 1957 Dodge COE Tow Truck | Dodge | 1:64 | M2-32500-36-E | https://modelmatic.uk/products/1957-dodge-coe-tow-truck |
| 32500-36-D | 1956 Ford F-100 Stakebed Truck | Ford | 1:64 | M2-32500-36-D | https://modelmatic.uk/products/1956-ford-f-100-stakebed-truck |
| 32500-36-C | 1958 Chevrolet Apache Tow Truck | Chevrolet | 1:64 | M2-32500-36-C | https://modelmatic.uk/products/1958-chevrolet-apache-tow-truck |
| 32500-36-B | 1952 Studebaker 2R Truck | Other | 1:64 | M2-32500-36-B | https://modelmatic.uk/products/1952-studebaker-2r-truck |
| 32500-36-A | 1965 Ford Econoline Delivery Van | Ford | 1:64 | M2-32500-36-A | https://modelmatic.uk/products/1965-ford-econoline-delivery-van |
| 32500-35-F | 1955 Chevrolet Bel Air | Chevrolet | 1:64 | M2-32500-35-F | https://modelmatic.uk/products/1955-chevrolet-bel-air-3 |
| 32500-35-E | 1957 Ford Fairlane 500 | Ford | 1:64 | M2-32500-35-E | https://modelmatic.uk/products/1957-ford-fairlane-504 |
| 32500-35-D | 1957 DeSoto Fireflite | Other | 1:64 | M2-32500-35-D | https://modelmatic.uk/products/1957-desoto-fireflite |
| 32500-35-C | 1957 Chevrolet 210 Beauville Station Wagon | Chevrolet | 1:64 | M2-32500-35-C | https://modelmatic.uk/products/1957-chevrolet-210-beauville-station-wagon |
| 32500-35-B | 1955 Pontiac Star Chief | Pontiac | 1:64 | M2-32500-35-B | https://modelmatic.uk/products/1955-pontiac-star-chief |
| 32500-35-A | 1955 Dodge Royal Lancer | Dodge | 1:64 | M2-32500-35-A | https://modelmatic.uk/products/1955-dodge-royal-lancer |
| 32500-34-F | 1970 Ford C-600 | Ford | 1:64 | M2-32500-34-F | https://modelmatic.uk/products/1970-ford-c-601 |
| 32500-34-E | 1965 Ford Falcon Club Wagon | Ford | 1:64 | M2-32500-34-E | https://modelmatic.uk/products/1965-ford-falcon-club-wagon |
| 32500-34-D | 1949 Studebaker 2R Truck | Other | 1:64 | M2-32500-34-D | https://modelmatic.uk/products/1949-studebaker-2r-truck-1 |
| 32500-34-C | 1969 Ford F-250 Truck Contractors Special | Ford | 1:64 | M2-32500-34-C | https://modelmatic.uk/products/1969-ford-f-250-truck-contractors-special |
| 32500-34-B | 1958 Chevrolet Apache Step Side | Chevrolet | 1:64 | M2-32500-34-B | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-3 |
| 32500-34-A | 1966 Dodge L600 Tow Truck | Dodge | 1:64 | M2-32500-34-A | https://modelmatic.uk/products/1966-dodge-l600-tow-truck |
| 32500-33-F | 1957 Ford Fairlane 500 | Ford | 1:64 | 32500-33-F | https://modelmatic.uk/products/1957-ford-fairlane-502 |
| 32500-33-E | 1957 Chevrolet Bel Air | Chevrolet | 1:64 | 32500-33-E | https://modelmatic.uk/products/1957-chevrolet-bel-air-2 |
| 32500-33-D | 1955 Desoto Fireflite | Other | 1:64 | 32500-33-D | https://modelmatic.uk/products/1955-desoto-fireflite |
| 32500-33-C | 1954 Chevrolet Bel Air | Chevrolet | 1:64 | 32500-33-C | https://modelmatic.uk/products/1954-chevrolet-bel-air |
| 32500-33-B | 1954 Dodge Royal | Dodge | 1:64 | 32500-33-B | https://modelmatic.uk/products/1954-dodge-royal |
| 32500-33-A | 1951 Ford Crestliner | Ford | 1:64 | 32500-33-A | https://modelmatic.uk/products/1951-ford-crestliner |
| 32500-32-F | 1949 Studebaker 2R Truck | Other | 1:64 | 32500-32-F | https://modelmatic.uk/products/1949-studebaker-2r-truck |
| 32500-32-E | 1970 Ford C-600 | Ford | 1:64 | 32500-32-E | https://modelmatic.uk/products/1970-ford-c-600 |
| 32500-32-D | 1966 Dodge L600 | Dodge | 1:64 | 32500-32-D | https://modelmatic.uk/products/1966-dodge-l600 |
| 32500-32-C | 1958 Chevrolet Apache Step Side | Chevrolet | 1:64 | 32500-32-C | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-1 |
| 32500-32-B | 1965 Ford Econoline, Camper Van | Ford | 1:64 | 32500-32-B | https://modelmatic.uk/products/1965-ford-econoline-camper-van |
| 32500-32-A | 1969 Ford F-250 Truck | Ford | 1:64 | 32500-32-A | https://modelmatic.uk/products/1969-ford-f-250-truck |
| 82161-14-F | 1969 Ford Mustang BOSS 429 | Ford | 1:64 | 82161-14-F | https://modelmatic.uk/products/1969-ford-mustang-boss-430 |
| 82161-14-E | 1967 Shelby G.T 500 | Shelby | 1:64 | 82161-14-E | https://modelmatic.uk/products/1967-shelby-g-t-500 |
| 82161-14-D | 1958 Plymouth Fury | Plymouth | 1:64 | 82161-14-D | https://modelmatic.uk/products/1958-plymouth-fury |
| 82161-14-C | 1957 Chevrolet Nomad | Chevrolet | 1:64 | 82161-14-C | https://modelmatic.uk/products/1957-chevrolet-nomad |
| 82161-14-B | 1956 Ford F-100 | Ford | 1:64 | 82161-14-B | https://modelmatic.uk/products/1956-ford-f-100 |
| 82161-14-A | 1954 Chevrolet 3100 Truck | Chevrolet | 1:64 | 82161-14-A | https://modelmatic.uk/products/1954-chevrolet-3100-truck-1 |
| 32600-D01-F | 1954 Dodge Coronet | Dodge | 1:64 | 32600-D01-F | https://modelmatic.uk/products/1954-dodge-coronet |
| 32600-D01-E | 1970 Dodge Super Bee HEMI | Dodge | 1:64 | 32600-D01-E | https://modelmatic.uk/products/1970-dodge-super-bee-hemi |
| 32600-D01-D | 1970 Dodge Challenger R/T | Dodge | 1:64 | 32600-D01-D | https://modelmatic.uk/products/1970-dodge-challenger-r-t |
| 32600-D01-C | 1969 Dodge Charger Daytona HEMI | Dodge | 1:64 | 32600-D01-C | https://modelmatic.uk/products/1969-dodge-charger-daytona-hemi |
| 32600-D01-B | 1971 Dodge Charger R/T HEMI | Dodge | 1:64 | 32600-D01-B | https://modelmatic.uk/products/1971-dodge-charger-r-t-hemi |
| 32600-D01-A | 1957 Dodge Custom Royal Lancer D500 | Dodge | 1:64 | 32600-D01-A | https://modelmatic.uk/products/1957-dodge-custom-royal-lancer-d500 |
| 37000-22-D | 1967 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-37000-22-D | https://modelmatic.uk/products/1967-vw-beetle-deluxe-u-s-a-model-4 |
| 37000-22-C | 1958 VW Microbus 15 Window USA Model | Volkswagen | 1:64 | M2-37000-22-C | https://modelmatic.uk/products/1958-vw-microbus-15-window-usa-model |
| 37000-22-B | 1970 Nissan Fairlady Z432 | Nissan | 1:64 | M2-37000-22-B | https://modelmatic.uk/products/1970-nissan-fairlady-z432-6 |
| 37000-22-A | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-37000-22-A | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-7 |
| 37000-21-D | 1968 Ford Mustang | Ford | 1:64 | M2-37000-21-D | https://modelmatic.uk/products/1968-ford-mustang-1 |
| 37000-21-C | 1965 Ford Econoline Delivery Van | Ford | 1:64 | M2-37000-21-C | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-6 |
| 37000-21-B | 1961 VW Double Cap Truck USA Model | Volkswagen | 1:64 | M2-37000-21-B | https://modelmatic.uk/products/1961-vw-double-cap-truck-usa-model |
| 37000-21-A | 1954 Chevrolet 3100 Truck "Comp Cams" | Chevrolet | 1:64 | M2-37000-21-A | https://modelmatic.uk/products/1954-chevrolet-3100-truck-comp-cams |
| 11228-55-F | 1970 Ford Mustang BOSS 429 (Racepak) | Ford | 1:64 | M2-11228-55-F | https://modelmatic.uk/products/1970-ford-mustang-boss-429-racepak |
| 11228-55-E | 1970 Chevrolet Camaro Z-28 RS (Hooker) | Chevrolet | 1:64 | M2-11228-55-E | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-hooker |
| 11228-55-D | 1969 Plymouth Road Runner 440 (Mr. Gasket) | Plymouth | 1:64 | M2-11228-55-D | https://modelmatic.uk/products/1969-plymouth-road-runner-440-mr-gasket |
| 11228-55-C | 1966 Chevrolet Corvette 427 (Mallory Inition) | Chevrolet | 1:64 | M2-11228-55-C | https://modelmatic.uk/products/1966-chevrolet-corvette-427-mallory-inition |
| 11228-55-B | 1957 Chevrolet Bel Air (Accel) | Chevrolet | 1:64 | M2-11228-55-B | https://modelmatic.uk/products/1957-chevrolet-bel-air-accel |
| 11228-55-A | 1956 Ford F-100 Truck (Hays) | Ford | 1:64 | M2-11228-55-A | https://modelmatic.uk/products/1956-ford-f-100-truck-hays |
| 32500-VW06-F | 1960 VW Delivery Van U.S.A. Model (Type Writer) | Volkswagen | 1:64 | M2-32500-VW06-F | https://modelmatic.uk/products/1960-vw-delivery-van-u-s-a-model-type-writer |
| 32500-VW06-E | 1960 VW Delivery Van U.S.A. Model (Plumber) | Volkswagen | 1:64 | M2-32500-VW06-E | https://modelmatic.uk/products/1960-vw-delivery-van-u-s-a-model-plumber |
| 32500-VW06-D | 1960 VW Delivery Van U.S.A. Model (Painter) | Volkswagen | 1:64 | M2-32500-VW06-D | https://modelmatic.uk/products/1960-vw-delivery-van-u-s-a-model-painter |
| 32500-VW06-C | 1960 VW Delivery Van U.S.A. Model (Shoes) | Volkswagen | 1:64 | M2-32500-VW06-C | https://modelmatic.uk/products/1960-vw-delivery-van-u-s-a-model-shoes |
| 32500-VW06-B | 1960 VW Delivery Van U.S.A. Model (Flowers) | Volkswagen | 1:64 | M2-32500-VW06-B | https://modelmatic.uk/products/1960-vw-delivery-van-u-s-a-model-flowers |
| 32500-VW06-A | 1960 VW Delivery Van U.S.A. Model (Bread) | Volkswagen | 1:64 | M2-32500-VW06-A | https://modelmatic.uk/products/1960-vw-delivery-van-u-s-a-model-bread |
| 37000-20-D | 1970 Ford Mustang "Foose Gambler 514" | Ford | 1:64 | M2-37000-20-D | https://modelmatic.uk/products/1970-ford-mustang-foose-gambler-514 |
| 37000-20-C | 1969 Chevrolet Camaro "Foose '69 Camaro" | Chevrolet | 1:64 | M2-37000-20-C | https://modelmatic.uk/products/1969-chevrolet-camaro-foose-69-camaro-1 |
| 37000-20-B | 1967 Chevrolet Nova "Foose Chetty Nova" | Chevrolet | 1:64 | M2-37000-20-B | https://modelmatic.uk/products/1967-chevrolet-nova-foose-chetty-nova |
| 37000-20-A | 1956 Ford F-100 "Foose Overlord" | Ford | 1:64 | M2-37000-20-A | https://modelmatic.uk/products/1956-ford-f-100-foose-overlord |
| 37000-19-D | 1971 Plymouth Cuda HEMI | Plymouth | 1:64 | M2-37000-19-D | https://modelmatic.uk/products/1971-plymouth-cuda-hemi-1 |
| 37000-19-C | 1970 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-37000-19-C | https://modelmatic.uk/products/1970-chevrolet-camaro-z-28-rs-2 |
| 37000-19-B | 1969 Ford Mustang BOSS 429 | Ford | 1:64 | M2-37000-19-B | https://modelmatic.uk/products/1969-ford-mustang-boss-433 |
| 37000-19-A | 1969 Ford F-100 Custom 4x4 | Ford | 1:64 | M2-37000-19-A | https://modelmatic.uk/products/1969-ford-f-100-custom-4x4 |
| 37000-18-D | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-37000-18-D | https://modelmatic.uk/products/1970-dodge-super-bee-391 |
| 37000-18-C | 1968 Shelby G.T.500KR | Shelby | 1:64 | M2-37000-18-C | https://modelmatic.uk/products/1968-shelby-g-t-500kr-2 |
| 37000-18-B | 1956 VW Beetle Deluxe USA Model | Volkswagen | 1:64 | M2-37000-18-B | https://modelmatic.uk/products/1956-vw-beetle-deluxe-usa-model-3 |
| 37000-18-A | 1955 Chevrolet Bel Air Hardtop Custom | Chevrolet | 1:64 | M2-37000-18-A | https://modelmatic.uk/products/1955-chevrolet-bel-air-hardtop-custom-4 |
| 37000-17-D | 1970 Nissan Fairlady Z432 | Nissan | 1:64 | M2-37000-17-D | https://modelmatic.uk/products/1970-nissan-fairlady-z432-3 |
| 37000-17-C | 1969 Chevrolet Camaro RS/SS | Chevrolet | 1:64 | M2-37000-17-C | https://modelmatic.uk/products/1969-chevrolet-camaro-rs-ss |
| 37000-17-B | 1960 VW Delivery Van | Volkswagen | 1:64 | M2-37000-17-B | https://modelmatic.uk/products/1960-vw-delivery-van-3 |
| 37000-17-A | 1956 Ford F-100 Tow Truck | Ford | 1:64 | M2-37000-17-A | https://modelmatic.uk/products/1956-ford-f-100-tow-truck-1 |
| 37000-16-C | 1967 Shelby G.T.500 | Shelby | 1:64 | M2-37000-16-C | https://modelmatic.uk/products/1967-shelby-g-t-505 |
| 37000-16-B | 1960 VW Double Cab Truck | Volkswagen | 1:64 | M2-37000-16-B | https://modelmatic.uk/products/1960-vw-double-cab-truck |
| 37000-16-A | 1955 Chevrolet Bel Air Hardtop Custom | Chevrolet | 1:64 | M2-37000-16-A | https://modelmatic.uk/products/1955-chevrolet-bel-air-hardtop-custom-3 |
| 37000-16-D | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-37000-16-D | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-4 |
| 37000-15-D | 1965 Ford Econoline Delivery Van | Ford | 1:64 | M2-37000-15-D | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-3 |
| 37000-15-C | 1959 VW Microbus Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-37000-15-C | https://modelmatic.uk/products/1959-vw-microbus-deluxe-u-s-a-model-3 |
| 37000-15-B | 1956 VW Beetle Deluxe USA Model | Volkswagen | 1:64 | M2-37000-15-B | https://modelmatic.uk/products/1956-vw-beetle-deluxe-usa-model-2 |
| 37000-15-A | 1953 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-37000-15-A | https://modelmatic.uk/products/1953-chevrolet-3100-truck-1 |
| 32500-VW05-E | 1961 VW Double Cab Truck U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW05-E | https://modelmatic.uk/products/1961-vw-double-cab-truck-u-s-a-model-1 |
| 32500-VW05-D | 1960 VW Delivery Van USA Model | Volkswagen | 1:64 | M2-32500-VW05-D | https://modelmatic.uk/products/1960-vw-delivery-van-usa-model-2 |
| 32500-VW05-C | 1959 VW Microbus Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW05-C | https://modelmatic.uk/products/1959-vw-microbus-deluxe-u-s-a-model-2 |
| 32500-VW05-B | 1958 VW Microbus 15 Window U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW05-B | https://modelmatic.uk/products/1958-vw-microbus-15-window-u-s-a-model-1 |
| 32500-VW05-F | 1967 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW05-F | https://modelmatic.uk/products/1967-vw-beetle-deluxe-u-s-a-model-3 |
| 32500-VW05-A | 1953 VW Beetle U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW05-A | https://modelmatic.uk/products/1953-vw-beetle-u-s-a-model-1 |
| 34001-06-F | M2 Auto-Wheels 06, 1968 Pontiac Firebird 400 H.O. | Pontiac | 1:64 | M2-34001-06-F | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-3 |
| 34001-06-E | M2 Auto-Wheels 06, 1966 Dodge Charger | Dodge | 1:64 | M2-34001-06-E | https://modelmatic.uk/products/1966-dodge-charger-1 |
| 34001-06-D | M2 Auto-Wheels 06, 1965 Shelby G.T. 350 | Shelby | 1:64 | M2-34001-06-D | https://modelmatic.uk/products/1965-shelby-g-t-350 |
| 34001-06-C | M2 Auto-Wheels 06, 1957 Ford Fairlane 500 | Ford | 1:64 | M2-34001-06-C | https://modelmatic.uk/products/1957-ford-fairlane-508 |
| 34001-06-B | M2 Auto-Wheels 06, 1954 Studebaker 3R Truck | Other | 1:64 | M2-34001-06-B | https://modelmatic.uk/products/1954-studebaker-3r-truck-3 |
| 34001-06-A | M2 Auto-Wheels 06, 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-34001-06-A | https://modelmatic.uk/products/1957-chevrolet-bel-air-8 |
| 37000-14-D | 1970 Ford Mustang "Foose" Gambler 514 (Chip Foose) | Ford | 1:64 | M2-37000-14-D | https://modelmatic.uk/products/1970-ford-mustang-foose-gambler-514-chip-foose |
| 37000-14-C | 1969 Chevrolet Camaro "Foose" 69 Camaro (Chip Foose) | Chevrolet | 1:64 | M2-37000-14-C | https://modelmatic.uk/products/1969-chevrolet-camaro-foose-69-camaro |
| 37000-14-B | 1967 Chevrolet Nova "Foose" Chevy Nova (Chip Foose) | Chevrolet | 1:64 | M2-37000-14-B | https://modelmatic.uk/products/1967-chevrolet-nova-foose-chevy-nova-chip-foose |
| 37000-14-A | 1965 Ford F-100 Truck (Chip Foose) | Ford | 1:64 | M2-37000-14-A | https://modelmatic.uk/products/1965-ford-f-100-truck |
| 37000-13-D | 1971 Plymouth Cuda "HEMI" | Plymouth | 1:64 | M2-37000-13-D | https://modelmatic.uk/products/1971-plymouth-cuda-hemi |
| 37000-13-C | 1968 Ford Mustang GT Cobra Jet | Ford | 1:64 | M2-37000-13-C | https://modelmatic.uk/products/1968-ford-mustang-gt-cobra-jet-1 |
| 37000-13-B | 1965 Shelby G.T. 350R | Shelby | 1:64 | M2-37000-13-B | https://modelmatic.uk/products/1965-shelby-g-t-350r-1 |
| 37000-13-A | 1959 VW Microbus Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-37000-13-A | https://modelmatic.uk/products/1959-vw-microbus-deluxe-u-s-a-model-1 |
| 34001-05-F | M2 Auto-Wheels 05, 1949 Mercury Custom | Mercury | 1:64 | M2-34001-05-F | https://modelmatic.uk/products/1949-mercury-custom-3 |
| 34001-05-E | M2 Auto-Wheels 05, 1971 Dodge Charger R-T 383 | Dodge | 1:64 | M2-34001-05-E | https://modelmatic.uk/products/1971-dodge-charger-r-t-385 |
| 34001-05-D | M2 Auto-Wheels 05, 1969 Plymouth Road Runner | Plymouth | 1:64 | M2-34001-05-D | https://modelmatic.uk/products/1969-plymouth-road-runner-3 |
| 34001-05-C | M2 Auto-Wheels 05, 1968 Mercury Cougar R-Code | Mercury | 1:64 | M2-34001-05-C | https://modelmatic.uk/products/1968-mercury-cougar-r-code-1 |
| 34001-05-B | M2 Auto-Wheels 05, 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | M2-34001-05-B | https://modelmatic.uk/products/1966-chevrolet-corvette-428 |
| 34001-05-A | M2 Auto-Wheels 05, 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-34001-05-A | https://modelmatic.uk/products/1957-chevrolet-bel-air-6 |
| 37000-12-D | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-37000-12-D | https://modelmatic.uk/products/1970-dodge-super-bee-388 |
| 37000-12-C | 1969 Chevrolet Camaro SS/RS 396 | Chevrolet | 1:64 | M2-37000-12-C | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-401 |
| 37000-12-B | 1968 Shelby G.T. 500KR | Shelby | 1:64 | M2-37000-12-B | https://modelmatic.uk/products/1968-shelby-g-t-500kr-1 |
| 37000-12-A | 1956 Volkswagen Beetle Deluxe USA Model | Volkswagen | 1:64 | M2-37000-12-A | https://modelmatic.uk/products/1956-vw-beetle-deluxe-usa-model-1 |
| 37000-11-D | 1965 Ford Econoline Deluxe Van | Ford | 1:64 | M2-37000-11-D | https://modelmatic.uk/products/1965-ford-econoline-deluxe-van |
| 37000-11-C | 1959 Volkswagen Microbus Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-37000-11-C | https://modelmatic.uk/products/1959-volkswagen-microbus-deluxe-u-s-a-model |
| 37000-11-B | 1955 Chevrolet Bel Air Hardtop Custom | Chevrolet | 1:64 | M2-37000-11-B | https://modelmatic.uk/products/1955-chevrolet-bel-air-hardtop-custom-1 |
| 37000-11-A | 1954 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-37000-11-A | https://modelmatic.uk/products/1954-chevrolet-3100-truck-3 |
| 37000-10-D | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-37000-10-D | https://modelmatic.uk/products/1970-dodge-super-bee-387 |
| 37000-10-C | 1965 Ford Econoline Delivery Van | Ford | 1:64 | M2-37000-10-C | https://modelmatic.uk/products/1965-ford-econoline-delivery-van-1 |
| 37000-10-B | 1959 VW Microbus Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-37000-10-B | https://modelmatic.uk/products/1959-vw-microbus-deluxe-u-s-a-model |
| 37000-10-A | 1955 Chevrolet Bel Air Hard Top Custom | Chevrolet | 1:64 | M2-37000-10-A | https://modelmatic.uk/products/1955-chevrolet-bel-air-hard-top-custom |
| 32600-WC06-C | 1971 Plymouth Cuda 440 (32600-WC06) | Plymouth | 1:64 | M2-32600-WC06-C | https://modelmatic.uk/products/1971-plymouth-cuda-443 |
| 32600-WC06-B | 1971 Ford Mustang BOSS 302 (32600-WC06) | Ford | 1:64 | M2-32600-WC06-B | https://modelmatic.uk/products/1971-ford-mustang-boss-304 |
| 32600-WC06-A | 1969 Pontiac GTO Judge (32600-WC06) | Pontiac | 1:64 | M2-32600-WC06-A | https://modelmatic.uk/products/1969-pontiac-gto-judge-6 |
| 32600-WC05-C | 1971 Plymouth Cuda 440 (32600-WC05) | Plymouth | 1:64 | M2-32600-WC05-C | https://modelmatic.uk/products/1971-plymouth-cuda-442 |
| 32600-WC05-B | 1971 Ford Mustang BOSS 302 (32600-WC05) | Ford | 1:64 | M2-32600-WC05-B | https://modelmatic.uk/products/1971-ford-mustang-boss-302 |
| 32600-WC05-A | 1969 Pontiac GTO Judge (32600-WC05) | Pontiac | 1:64 | M2-32600-WC05-A | https://modelmatic.uk/products/1969-pontiac-gto-judge-5 |
| 11228-38-E | 1966 Shelby G.T.350H. | Shelby | 1:64 | M2-11228-38-E | https://modelmatic.uk/products/1966-shelby-g-t-350h |
| 11228-38-D | 1968 Mercury Cougar R-Code | Mercury | 1:64 | M2-11228-38-D | https://modelmatic.uk/products/1968-mercury-cougar-r-code |
| 11228-38-C | 1969 Chevrolet Camaro SS 427 Nicky | Chevrolet | 1:64 | M2-11228-38-C | https://modelmatic.uk/products/1969-chevrolet-camano-ss-427-nicky |
| 11228-38-B | 1969 Pontiac GTO | Pontiac | 1:64 | M2-11228-38-B | https://modelmatic.uk/products/1969-pontiac-gto-3 |
| 11228-38-A | 1969 Plymouth Road Runner 440-6-Pack | Plymouth | 1:64 | M2-11228-38-A | https://modelmatic.uk/products/1969-plymouth-road-runner-440-6-pack-1 |
| 34001-04-F | M2 Auto-Wheels 04, 1957 Chrysler 300C | Chrysler | 1:64 | M2-34001-04-F | https://modelmatic.uk/products/1957-chrysler-300c-2 |
| 34001-04-E | M2 Auto-Wheels 04, 1969 Pontiac GTO Judge | Pontiac | 1:64 | M2-34001-04-E | https://modelmatic.uk/products/1969-pontiac-gto-judge-4 |
| 34001-04-C | M2 Auto-Wheels 04, 1970 Ford Torino Cobra | Ford | 1:64 | M2-34001-04-C | https://modelmatic.uk/products/1970-ford-torino-cobra-3 |
| 34001-04-D | M2 Auto-Wheels 04, 1958 Chevrolet Apache Truck | Chevrolet | 1:64 | M2-34001-04-D | https://modelmatic.uk/products/1958-chevrolet-apache-truck |
| 34001-04-B | M2 Auto-Wheels 04, 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-34001-04-B | https://modelmatic.uk/products/1967-chevrolet-nova-ss-5 |
| 34001-04-A | M2 Auto-Wheels 04, 1954 Studebaker 3R Truck | Other | 1:64 | M2-34001-04-A | https://modelmatic.uk/products/1954-studebaker-3r-truck-2 |
| 32500-AP40-F | 1956 Ford F-100 | Ford | 1:64 | M2-32500-AP40-F | https://modelmatic.uk/products/1956-ford-f-105 |
| 32500-AP40-E | 1969 Plymouth Barracuda 340 | Plymouth | 1:64 | M2-32500-AP40-E | https://modelmatic.uk/products/1969-plymouth-barracuda-341 |
| 32500-AP40-D | 1969 Dodge Charger Daytona 440 | Dodge | 1:64 | M2-32500-AP40-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-442 |
| 32500-AP40-C | 1969 Chevrolet Camaro SS/RS 350 | Chevrolet | 1:64 | M2-32500-AP40-C | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-351 |
| 32500-AP40-B | 1965 Ford Econoline Camper Can | Ford | 1:64 | M2-32500-AP40-B | https://modelmatic.uk/products/1965-ford-econoline-camper-can |
| 32500-AP40-A | 1949 Studebaker 2R Truck | Other | 1:64 | M2-32500-AP40-A | https://modelmatic.uk/products/1949-studebaker-2r-truck-4 |
| 32500-VW04-F | 1967 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW04-F | https://modelmatic.uk/products/1967-vw-beetle-deluxe-u-s-a-model-2 |
| 32500-VW04-E | 1962 VW Microbus Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW04-E | https://modelmatic.uk/products/1962-vw-microbus-deluxe-u-s-a-model |
| 32500-VW04-D | 1959 VW Double Cab Truck U.S.A. Model w/Snow Plow | Volkswagen | 1:64 | M2-32500-VW04-D | https://modelmatic.uk/products/1959-vw-double-cab-truck-u-s-a-model-w-snow-plow |
| 32500-VW04-C | 1961 VW Double Cab Truck U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW04-C | https://modelmatic.uk/products/1961-vw-double-cab-truck-u-s-a-model |
| 32500-VW04-B | 1960 VW Delivery Van | Volkswagen | 1:64 | M2-32500-VW04-B | https://modelmatic.uk/products/1960-vw-delivery-van |
| 32500-VW04-A | 1953 VW Beetle U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW04-A | https://modelmatic.uk/products/1953-vw-beetle-u-s-a-model |
| 32500-WC13-C | 1965 Ford Falcon Club Wagon (32500-WC13) | Ford | 1:64 | M2-32500-WC13-C | https://modelmatic.uk/products/1965-ford-falcon-club-wagon-3 |
| 32500-WC13-B | 1960 VW Delivery Van USA Model (32500-WC13) | Volkswagen | 1:64 | M2-32500-WC13-B | https://modelmatic.uk/products/1960-vw-delivery-van-usa-model-1 |
| 32500-WC13-A | 1957 Chevrolet 210 Beauville Station Wagon (32500-WC13) | Chevrolet | 1:64 | M2-32500-WC13-A | https://modelmatic.uk/products/1957-chevrolet-210-beauville-station-wagon-2 |
| 32500-WC12-C | 1965 Ford Falcon Club Wagon (32500-WC12) | Ford | 1:64 | M2-32500-WC12-C | https://modelmatic.uk/products/1965-ford-falcon-club-wagon-2 |
| 32500-WC12-B | 1960 VW Delivery Van USA Model (32500-WC12) | Volkswagen | 1:64 | M2-32500-WC12-B | https://modelmatic.uk/products/1960-vw-delivery-van-usa-model |
| 32500-WC12-A | 1957 Chevrolet 210 Beauville Station Wagon (32500-WC12) | Chevrolet | 1:64 | M2-32500-WC12-A | https://modelmatic.uk/products/1957-chevrolet-210-beauville-station-wagon-1 |
| 37000-09-D | 1968 Shelby G.T.500KR | Shelby | 1:64 | M2-37000-09-D | https://modelmatic.uk/products/1968-shelby-g-t-500kr |
| 37000-09-C | 1967 Shelby G.T.500 | Shelby | 1:64 | M2-37000-09-C | https://modelmatic.uk/products/1967-shelby-g-t-502 |
| 37000-09-B | 1965 Shelby G.T.350R | Shelby | 1:64 | M2-37000-09-B | https://modelmatic.uk/products/1965-shelby-g-t-350r |
| 37000-09-A | 1965 Shelby Ford Econoline Delivery Van | Shelby | 1:64 | M2-37000-09-A | https://modelmatic.uk/products/1965-shelby-ford-econoline-delivery-van |
| 37000-08-C | 1956 Ford F-100 Truck | Ford | 1:64 | M2-37000-08-C | https://modelmatic.uk/products/1956-ford-f-100-truck-2 |
| 37000-08-B | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-37000-08-B | https://modelmatic.uk/products/1970-dodge-super-bee-386 |
| 37000-08-A | 1959 Volkswagen Microbus Deluxe USA Model | Volkswagen | 1:64 | M2-37000-08-A | https://modelmatic.uk/products/1959-volkswagen-microbus-deluxe-usa-model |
| 37000-07-C | 1967 Shelby G.T. 500 | Shelby | 1:64 | M2-37000-07-C | https://modelmatic.uk/products/1967-shelby-g-t-501 |
| 37000-07-B | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-37000-07-B | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-8 |
| 37000-07-A | 1955 Chevrolet Bel Air Hardtop Custom | Chevrolet | 1:64 | M2-37000-07-A | https://modelmatic.uk/products/1955-chevrolet-bel-air-hardtop-custom |
| 32600-CF03-C | 1956 Ford F-100 Truck "Foose Overlord" | Ford | 1:64 | M2-32600-CF03-C | https://modelmatic.uk/products/1956-ford-f-100-truck-foose-overlord |
| 32600-CF03-B | Foose Coupe "Land Speed Racer" | Other | 1:64 | M2-32600-CF03-B | https://modelmatic.uk/products/foose-coupe-land-speed-racer |
| 32600-CF03-A | Foose HEMISFEAR Preproduction Car 1 | Other | 1:64 | M2-32600-CF03-A | https://modelmatic.uk/products/foose-hemisfear |
| 11228-36-F | 1969 Plymouth Road Runner HEMI | Plymouth | 1:64 | M2-11228-36-F | https://modelmatic.uk/products/1969-plymouth-road-runner-hemi-1 |
| 11228-36-E | 1968 Pontiac Firebird 400 H.O. | Pontiac | 1:64 | M2-11228-36-E | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o-1 |
| 11228-36-D | 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-11228-36-D | https://modelmatic.uk/products/1958-chevrolet-impala-3 |
| 11228-36-C | 1957 Ford Fairlane 500 | Ford | 1:64 | M2-11228-36-C | https://modelmatic.uk/products/1957-ford-fairlane-505 |
| 11228-36-B | 1954 Studebaker 3R Truck | Other | 1:64 | M2-11228-36-B | https://modelmatic.uk/products/1954-studebaker-3r-truck-1 |
| 11228-36-A | 1949 Mercury Custom | Mercury | 1:64 | M2-11228-36-A | https://modelmatic.uk/products/1949-mercury-custom-1 |
| 11228-37-C | 1971 Plymouth Hemi Cuda | Plymouth | 1:64 | M2-11228-37-C | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-6 |
| 11228-37-B | 1970 Ford Torino Cobra | Ford | 1:64 | M2-11228-37-B | https://modelmatic.uk/products/1970-ford-torino-cobra-1 |
| 11228-37-A | 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-11228-37-A | https://modelmatic.uk/products/1958-chevrolet-impala-2 |
| 34001-03-C | M2 Auto-Wheels 03, 1970 Dodge Super Bee | Dodge | 1:64 | M2-34001-03-C | https://modelmatic.uk/products/1970-dodge-super-bee |
| 34001-03-B | M2 Auto-Wheels 03, 1968 Pontiac Firebird 400 | Pontiac | 1:64 | M2-34001-03-B | https://modelmatic.uk/products/1968-pontiac-firebird-400 |
| 34001-03-A | M2 Auto-Wheels 03, 1965 Shelby GT350 | Shelby | 1:64 | M2-34001-03-A | https://modelmatic.uk/products/1965-shelby-gt350-2 |
| 32600-33-F | 1970 Dodge Super Bee HEMI | Dodge | 1:64 | 32600-33-F | https://modelmatic.uk/products/1970-dodge-super-bee-hemi-1 |
| 32600-33-E | 1970 Oldsmobile Cutlass 442 | Oldsmobile | 1:64 | 32600-33-E | https://modelmatic.uk/products/1970-oldsmobile-cutlass-442 |
| 32600-33-D | 1970 Ford Mustang Mach 1 351 | Ford | 1:64 | 32600-33-D | https://modelmatic.uk/products/1970-ford-mustang-mach-1-352 |
| 32600-33-C | 1970 Ford Torino Cobra SCJ "Twister Special" | Ford | 1:64 | 32600-33-C | https://modelmatic.uk/products/1970-ford-torino-cobra-scj-twister-special |
| 32600-33-B | 1970 Chevrolet Chevelle SS 396 | Chevrolet | 1:64 | 32600-33-B | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss-396 |
| 32600-33-A | 1969 Plymouth Road Runner HEMI | Plymouth | 1:64 | 32600-33-A | https://modelmatic.uk/products/1969-plymouth-road-runner-hemi |
| 32600-32-F | 1969 Chevrolet Camaro SS/RS 350 Z10 | Chevrolet | 1:64 | 32600-32-F | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-350-z10 |
| 32600-32-E | 1969 Plymouth Cuda 440 | Plymouth | 1:64 | 32600-32-E | https://modelmatic.uk/products/1969-plymouth-cuda-440 |
| 32600-32-D | 1969 Dodge Charger Daytona | Dodge | 1:64 | 32600-32-D | https://modelmatic.uk/products/1969-dodge-charger-daytona-4 |
| 32600-32-C | 1966 Chevrolet Corvette 427 | Chevrolet | 1:64 | 32600-32-C | https://modelmatic.uk/products/1966-chevrolet-corvette-427 |
| 32600-32-B | 1965 Ford Mustang GT 2+2 Fastback | Ford | 1:64 | 32600-32-B | https://modelmatic.uk/products/1965-ford-mustang-gt-2-2-fastback |
| 32600-32-A | 1971 Dodge Charger SE | Dodge | 1:64 | 32600-32-A | https://modelmatic.uk/products/1971-dodge-charger-se |
| 32600-28-F | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-32600-28-F | https://modelmatic.uk/products/1970-dodge-super-bee-385 |
| 32600-28-E | 1970 Dodge Super Bee 383 | Dodge | 1:64 | M2-32600-28-E | https://modelmatic.uk/products/1970-dodge-super-bee-384 |
| 32600-28-D | 1970 Oldsmobile Cutlass 442 W-30 | Oldsmobile | 1:64 | M2-32600-28-D | https://modelmatic.uk/products/1970-oldsmobile-cutlass-442-w-33 |
| 32600-28-C | 1970 Oldsmobile Cutlass 442 W-30 | Oldsmobile | 1:64 | M2-32600-28-C | https://modelmatic.uk/products/1970-oldsmobile-cutlass-442-w-32 |
| 32600-28-B | 1969 Pontiac GTO Judge | Pontiac | 1:64 | M2-32600-28-B | https://modelmatic.uk/products/1969-pontiac-gto-judge-1 |
| 32600-28-A | 1969 Pontiac GTO | Pontiac | 1:64 | M2-32600-28-A | https://modelmatic.uk/products/1969-pontiac-gto-2 |
| 37000-06-C | 1968 Ford Mustang GT Cobra Jet | Ford | 1:64 | M2-37000-06-C | https://modelmatic.uk/products/1968-ford-mustang-gt-cobra-jet |
| 37000-06-B | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-37000-06-B | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-3 |
| 37000-06-A | 1954 Chevrolet 3100 Truck | Chevrolet | 1:64 | M2-37000-06-A | https://modelmatic.uk/products/1954-chevrolet-3100-truck |
| 37000-05-C | 1956 VW Beetle Deluxe USA Model | Volkswagen | 1:64 | M2-37000-05-C | https://modelmatic.uk/products/1956-vw-beetle-deluxe-usa-model |
| 37000-05-B | 1956 Ford F-100 | Ford | 1:64 | M2-37000-05-B | https://modelmatic.uk/products/1956-ford-f-103 |
| 37000-05-A | 1969 Chevrolet Camaro RS/SS 396 | Chevrolet | 1:64 | M2-37000-05-A | https://modelmatic.uk/products/1969-chevrolet-camaro-rsss-396 |
| 32600-31-F | 1969 Dodge Charger Daytona | Dodge | 1:64 | M2-32600-31-F | https://modelmatic.uk/products/1969-dodge-charger-daytona-3 |
| 32600-31-E | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-32600-31-E | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-2 |
| 32600-31-D | 1970 Oldsmobile Cutlass 442 W-30 | Oldsmobile | 1:64 | M2-32600-31-D | https://modelmatic.uk/products/1970-oldsmobile-cutlass-442-w-31 |
| 32600-31-C | 1970 Ford Mustang Mach 1 351 | Ford | 1:64 | M2-32600-31-C | https://modelmatic.uk/products/1970-ford-mustang-mach-1-351 |
| 32600-31-B | 1970 Ford Torino GT 429 SCJ fastback | Ford | 1:64 | M2-32600-31-B | https://modelmatic.uk/products/1970-ford-torino-gt-429-scj-fastback |
| 32600-31-A | 1970 Chevrolet Chevelle SS 454 LS6 | Chevrolet | 1:64 | M2-32600-31-A | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss454-ls6 |
| 32500-VW03-D | 1960 VW Delivery Van U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW03-D | https://modelmatic.uk/products/1960-vw-delivery-van-u-s-a-model |
| 32500-VW03-C | 1959 VW Microbus 15 Window U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW03-C | https://modelmatic.uk/products/1959-vw-microbus-15-window-u-s-a-model |
| 32500-VW03-B | 1958 VW Microbus 15 Window U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW03-B | https://modelmatic.uk/products/1958-vw-microbus-15-window-u-s-a-model |
| 32500-VW03-F | 1967 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW03-F | https://modelmatic.uk/products/1967-vw-beetle-deluxe-u-s-a-model-1 |
| 32500-VW03-E | 1967 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW03-E | https://modelmatic.uk/products/1967-vw-beetle-deluxe-u-s-a-model |
| 32500-VW03-A | 1953 VW Beetle Deluxe U.S.A. Model | Volkswagen | 1:64 | M2-32500-VW03-A | https://modelmatic.uk/products/1953-vw-beetle-deluxe-u-s-a-model |
| 32500-WC11-B | 1959 Chevrolet Apache Fleetline (32500-WC11) | Chevrolet | 1:64 | M2-32500-WC11-B | https://modelmatic.uk/products/1959-chevrolet-apache-fleetline |
| 32500-WC11-A | 1958 GMC Suburban Carrier (32500-WC11) | GMC | 1:64 | M2-32500-WC11-A | https://modelmatic.uk/products/1958-gmc-suburban-carrier |
| 32500-WC10-B | 1955 Chevrolet Bel Air (32500-WC10) | Chevrolet | 1:64 | M2-32500-WC10-B | https://modelmatic.uk/products/1955-chevrolet-bel-air-2 |
| 32500-WC10-A | 1955 Chevrolet Bel Air (32500-WC10) | Chevrolet | 1:64 | M2-32500-WC10-A | https://modelmatic.uk/products/1955-chevrolet-bel-air-1 |
| 32500-WC09-B | 1960 VW E-T Wheels (32500-WC09) | Volkswagen | 1:64 | M2-32500-WC09-B | https://modelmatic.uk/products/1960-vw-e-t-wheels |
| 32500-WC09-A | 1960 VW GoodYear USA Model (32500-WC09) | Volkswagen | 1:64 | M2-32500-WC09-A | https://modelmatic.uk/products/1960-vw-goodyear-usa-model |
| 32500-WC08-B | 1969 Ford F-100 Truck (32500-WC08) | Ford | 1:64 | M2-32500-WC08-B | https://modelmatic.uk/products/1969-ford-f-100-truck |
| 32500-WC08-A | 1967 Mercury 100 Truck (32500-WC08) | Mercury | 1:64 | M2-32500-WC08-A | https://modelmatic.uk/products/1967-mercury-100-truck |
| 11228-34-F | 1958 Chevrolet Apache Step Side | Chevrolet | 1:64 | M2-11228-34-F | https://modelmatic.uk/products/1958-chevrolet-apache-step-side-2 |
| 11228-34-E | 1971 Plymouth Cuda 383 | Plymouth | 1:64 | M2-11228-34-E | https://modelmatic.uk/products/1971-plymouth-cuda-384 |
| 11228-34-D | 1970 Ford Mustang BOSS 302 | Ford | 1:64 | M2-11228-34-D | https://modelmatic.uk/products/1970-ford-mustang-boss-303 |
| 11228-34-C | 1969 Pontiac GTO | Pontiac | 1:64 | M2-11228-34-C | https://modelmatic.uk/products/1969-pontiac-gto |
| 11228-34-B | 1966 Shelby GT350 | Shelby | 1:64 | M2-11228-34-B | https://modelmatic.uk/products/1966-shelby-gt350-1 |
| 11228-34-A | 1953 Studebaker 2R Truck | Other | 1:64 | M2-11228-34-A | https://modelmatic.uk/products/1953-studebaker-2r-truck |
| 11228-33-F | 1949 Mercury Custom | Mercury | 1:64 | M2-11228-33-F | https://modelmatic.uk/products/1949-mercury-custom |
| 11228-33-E | 1969 Plymouth Road Runner 400 6-Pack | Plymouth | 1:64 | M2-11228-33-E | https://modelmatic.uk/products/1969-plymouth-road-runner-400-6-pack |
| 11228-33-D | 1968 Pontiac Firebird 400 H.O. | Pontiac | 1:64 | M2-11228-33-D | https://modelmatic.uk/products/1968-pontiac-firebird-400-h-o |
| 11228-33-C | 1958 Chevrolet Impala | Chevrolet | 1:64 | M2-11228-33-C | https://modelmatic.uk/products/1958-chevrolet-impala |
| 11228-33-B | 1957 Ford Fairlane 500 | Ford | 1:64 | M2-11228-33-B | https://modelmatic.uk/products/1957-ford-fairlane-503 |
| 11228-33-A | 1954 Studebaker 3R Truck | Other | 1:64 | M2-11228-33-A | https://modelmatic.uk/products/1954-studebaker-3r-truck |
| 32600-30-F | 1970 Dodge Super Bee 383 | Dodge | 1:64 | 32600-30-F | https://modelmatic.uk/products/1970-dodge-super-bee-383 |
| 32600-30-E | 1970 Oldsmobile Cutlass 442 W-30 | Oldsmobile | 1:64 | 32600-30-E | https://modelmatic.uk/products/1970-oldsmobile-cutlass-442-w-30 |
| 32600-30-D | 1970 Ford Mustang BOSS 302 | Ford | 1:64 | 32600-30-D | https://modelmatic.uk/products/1970-ford-mustang-boss-302 |
| 32600-30-C | 1970 Ford Torino GT 429 SCJ | Ford | 1:64 | 32600-30-C | https://modelmatic.uk/products/1970-ford-torino-gt-429-scj-1 |
| 32600-30-B | 1970 Chevrolet Chevelle SS 454 | Chevrolet | 1:64 | 32600-30-B | https://modelmatic.uk/products/1970-chevrolet-chevelle-ss-454 |
| 32600-30-A | 1969 Plymouth Road Runner 440 6-Pack | Plymouth | 1:64 | 32600-30-A | https://modelmatic.uk/products/1969-plymouth-road-runner-440-6-pack |
| 32600-29-F | 1966 Shelby GT500H | Shelby | 1:64 | 32600-29-F | https://modelmatic.uk/products/1968-shelby-gt500k |
| 32600-29-E | 1968 Shelby GT500KR | Shelby | 1:64 | 32600-29-E | https://modelmatic.uk/products/1968-shelby-gt500kr |
| 32600-29-D | 1965 Shelby GT350 | Shelby | 1:64 | 32600-29-D | https://modelmatic.uk/products/1965-shelby-gt350-1 |
| 32600-29-C | 1965 Shelby GT350 | Shelby | 1:64 | 32600-29-C | https://modelmatic.uk/products/1965-shelby-gt350 |
| 32600-29-B | 1965 Ford Econoline Van, Shelby | Ford | 1:64 | 32600-29-B | https://modelmatic.uk/products/1965-ford-econoline-van-shelby-1 |
| 32600-29-A | 1965 Ford Econoline Van, Shelby | Ford | 1:64 | 32600-29-A | https://modelmatic.uk/products/1965-ford-econoline-van-shelby |
| 34001-02-C | M2 Auto-Wheels 02, 1966 Dodge Charger | Dodge | 1:64 | M2-34001-02-C | https://modelmatic.uk/products/1966-dodge-charger |
| 34001-02-B | M2 Auto-Wheels 02, 1969 Chevrolet Camaro SS 396 | Chevrolet | 1:64 | M2-34001-02-B | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-396 |
| 34001-02-A | M2 Auto-Wheels 02, 1957 Ford Fairlane | Ford | 1:64 | M2-34001-02-A | https://modelmatic.uk/products/1957-ford-fairlane |
| 34001-01-C | M2 Auto-Wheels 01, 1970 Ford Mustang BOSS 429 | Ford | 1:64 | M2-34001-01-C | https://modelmatic.uk/products/1970-ford-mustang-boss-429 |
| 34001-01-B | M2 Auto-Wheels 01, 1969 Plymouth Road Runner | Plymouth | 1:64 | M2-34001-01-B | https://modelmatic.uk/products/1969-plymouth-road-runner |
| 34001-01-A | M2 Auto-Wheels 01, 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-34001-01-A | https://modelmatic.uk/products/1957-chevrolet-bel-air-1 |
| 11228-32-F | 1970 Ford Torino GT 429 SCJ | Ford | 1:64 | M2-11228-32-F | https://modelmatic.uk/products/1970-ford-torino-gt-429-scj |
| 11228-32-E | 1969 Chevrolet Camaro SS RS | Chevrolet | 1:64 | M2-11228-32-E | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-1 |
| 11228-32-D | 1967 Chevrolet Nova SS 283 | Chevrolet | 1:64 | M2-11228-32-D | https://modelmatic.uk/products/1967-chevrolet-nova-ss-283 |
| 11228-32-C | 1966 Dodge Charger 383 | Dodge | 1:64 | M2-11228-32-C | https://modelmatic.uk/products/1966-dodge-charger-384 |
| 11228-32-A | 1957 Chevrolet Bel Air | Chevrolet | 1:64 | M2-11228-32-A | https://modelmatic.uk/products/1957-chevrolet-bel-air |
| 11228-31-F | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-11228-31-F | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-1 |
| 11228-31-E | 1970 Ford Mustang Mach 1 428 "Twisted Special" | Ford | 1:64 | M2-11228-31-E | https://modelmatic.uk/products/1970-ford-mustang-mach1-428-twister-special |
| 11228-31-D | 1969 Pontiac GTO Judge | Pontiac | 1:64 | M2-11228-31-D | https://modelmatic.uk/products/1969-pontiac-gto-judge |
| 11228-31-C | 1966 Shelby GT350 | Shelby | 1:64 | M2-11228-31-C | https://modelmatic.uk/products/1966-shelby-gt350 |
| 11228-31-B | 1958 Chevrolet Apache Step Side | Chevrolet | 1:64 | M2-11228-31-B | https://modelmatic.uk/products/1958-chevrolet-apache-step-side |
| 11228-31-A | 1951 Studebaker 2R Truck | Other | 1:64 | M2-11228-31-A | https://modelmatic.uk/products/1951-studebaker-2r-truck |
| 11228-30-F | 1971 Plymouth Cuda 440 | Plymouth | 1:64 | M2-11228-30-F | https://modelmatic.uk/products/1971-plymouth-cuda-440 |
| 11228-30-E | 1971 Plymouth HEMI Cuda | Plymouth | 1:64 | M2-11228-30-E | https://modelmatic.uk/products/1971-plymouth-hemi-cuda |
| 11228-30-D | 1971 Dodge Charger R/T 383 | Dodge | 1:64 | M2-11228-30-D | https://modelmatic.uk/products/1971-dodge-charger-r-t-384 |
| 11228-30-C | 1971 Dodge Charger R/T 383 | Dodge | 1:64 | M2-11228-30-C | https://modelmatic.uk/products/1971-dodge-charger-r-t-383 |
| 11228-30-B | 1969 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-11228-30-B | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-rs-2 |
| 11228-30-A | 1969 Chevrolet Camaro SS/RS | Chevrolet | 1:64 | M2-11228-30-A | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs |
| 11228-29-F | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-11228-29-F | https://modelmatic.uk/products/1967-chevrolet-camaro-z-28-rs-1 |
| 11228-29-E | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-11228-29-E | https://modelmatic.uk/products/1967-chevrolet-nova-ss-2 |
| 11228-29-D | 1966 Ford Mustang Fastback GT | Ford | 1:64 | M2-11228-29-D | https://modelmatic.uk/products/1966-ford-mustang-fastback-gt |
| 11228-29-C | 1966 Ford Mustang Fastback 2+2 289 | Ford | 1:64 | M2-11228-29-C | https://modelmatic.uk/products/1966-ford-mustang-fastback-2-2-289 |
| 11228-29-B | 1957 Ford Fairlane 500 | Ford | 1:64 | M2-11228-29-B | https://modelmatic.uk/products/1957-ford-fairlane-501 |
| 11228-29-A | 1957 Ford Fairlane 500 | Ford | 1:64 | M2-11228-29-A | https://modelmatic.uk/products/1957-ford-fairlane-500 |
| 11228-28-F | 1969 Chevrolet Camaro Z/28 RS | Chevrolet | 1:64 | M2-11228-28-F | https://modelmatic.uk/products/1969-chevrolet-camaro-z-28-rs |
| 11228-28-E | 1969 Chevrolet Camaro SS/RS 396 | Chevrolet | 1:64 | M2-11228-28-E | https://modelmatic.uk/products/1969-chevrolet-camaro-ss-rs-396 |
| 11228-28-D | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-11228-28-D | https://modelmatic.uk/products/1967-chevrolet-nova-ss-1 |
| 11228-28-C | 1967 Chevrolet Nova SS | Chevrolet | 1:64 | M2-11228-28-C | https://modelmatic.uk/products/1967-chevrolet-nova-ss |
| 11228-28-B | 1966 Dodge Charger HEMI | Dodge | 1:64 | M2-11228-28-B | https://modelmatic.uk/products/1966-dodge-charger-hemi |
| 11228-28-A | 1966 Dodge Charger 383 | Dodge | 1:64 | M2-11228-28-A | https://modelmatic.uk/products/1966-dodge-charger-383 |
| 33000-16-B | 1969 Plymouth 'Cuda 440 (Release 16) | Plymouth | 1:64 | M2-33000-16-B | https://modelmatic.uk/products/1969-plymouth-cuda-442 |
| 33000-16-A | 1957 Chevrolet 210 Beauville Station Wagon (Release 16) | Chevrolet | 1:64 | M2-33000-16-A | https://modelmatic.uk/products/1957-chevrolet-210-beauville-station-wagon-3 |
| 33000-15-C | 1970 Ford Mustang Mach 1 351 (Release 15) | Ford | 1:64 | M2-33000-15-C | https://modelmatic.uk/products/1970-ford-mustang-mach-1-353 |
| 33000-15-B | 1957 Chevrolet 150 Sedan Ground Pounders (Release 15) | Chevrolet | 1:64 | M2-33000-15-B | https://modelmatic.uk/products/1957-chevrolet-150-sedan-ground-pounders |
| 33000-15-A | 1953 VW Beetle Deluxe U.S.A. Model (Release 15) | Volkswagen | 1:64 | M2-33000-15-A | https://modelmatic.uk/products/1953-vw-beetle-deluxe-u-s-a-model-1 |
| 33000-S05-C | 1957 Chevrolet 210 Beauville Station Wagon, 1969 Pontiac GTO Judge (Black Release) | Chevrolet | 1:64 | M2-33000-S05-C | https://modelmatic.uk/products/1957-chevrolet-210-beauville-station-wagon-1969-pontiac-gto-judge |
| 33000-S05-B | 1968 Ford Mustang GT 390, 1970 Ford F-100 Custom 4x4 (Black Release) | Ford | 1:64 | M2-33000-S05-B | https://modelmatic.uk/products/1968-ford-mustang-gt-390-1970-ford-f-100-custom-4x4 |
| 33000-S05-A | 1971 Plymouth HEMI Cuda, 1969 Dodge Charger Daytona HEMI (Black Release) | Plymouth | 1:64 | M2-33000-S05-A | https://modelmatic.uk/products/1971-plymouth-hemi-cuda-1969-dodge-charger-daytona-hemi |
| 33000-14-C | 1965 Ford Falcon Club Wagon (Release 14) | Ford | 1:64 | M2-33000-14-C | https://modelmatic.uk/products/1965-ford-falcon-club-wagon-1 |
| 33000-14-B | 1969 Ford 100 Ranger Truck (Release 14) | Ford | 1:64 | M2-33000-14-B | https://modelmatic.uk/products/1969-ford-100-ranger-truck |
| 33000-14-A | 1949 Studebaker 2R Truck (Release 14) | Other | 1:64 | M2-33000-14-A | https://modelmatic.uk/products/1949-studebaker-2r-truck-2 |
| 33000-13-C | 1969 Pontiac GTO (Release 13) | Pontiac | 1:64 | M2-33000-13-C | https://modelmatic.uk/products/1969-pontiac-gto-1 |
| 33000-13-B | 1968 Mercury Cougar (Release 13) | Mercury | 1:64 | M2-33000-13-B | https://modelmatic.uk/products/1968-mercury-cougar |
| 33000-13-A | 1949 Mercury Coupe (Release 13) | Mercury | 1:64 | M2-33000-13-A | https://modelmatic.uk/products/1949-mercury-coupe |
| 33000-12-C | 1955 Chevrolet Bel Air (Release 12) | Chevrolet | 1:64 | M2-33000-12-C | https://modelmatic.uk/products/1955-chevrolet-bel-air |
| 33000-12-B | 1970 Ford Torino Cobra (Release 12) | Ford | 1:64 | M2-33000-12-B | https://modelmatic.uk/products/1970-ford-torino-cobra |
| 33000-12-A | 1969 Chevrolet Camaro (Release 12) | Chevrolet | 1:64 | M2-33000-12-A | https://modelmatic.uk/products/1969-chevrolet-camaro |
| 32500-MJS10-C | 1969 Chevrolet Camaro COPO | Chevrolet | 1:64 | M2-32500-MJS10-C | https://modelmatic.uk/products/1969-chevrolet-camaro-copo |
| 32500-MJS10-B | 1970 Chevrolet C60 Truck | Chevrolet | 1:64 | M2-32500-MJS10-B | https://modelmatic.uk/products/1970-chevrolet-c60-truck-2 |
| 32500-MJS10-A | 1960 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-MJS10-A | https://modelmatic.uk/products/1960-vw-double-cab-truck-usa-model-2 |
| 32500-MJS09-C | 1970 Nissan Fairlady Z432 | Nissan | 1:64 | M2-32500-MJS09-C | https://modelmatic.uk/products/1970-nissan-fairlady-z432-2 |
| 32500-MJS09-B | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-32500-MJS09-B | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-3 |
| 32500-MJS09-A | 1969 Datsun Bluebird 1600SSS | Datsun | 1:64 | M2-32500-MJS09-A | https://modelmatic.uk/products/1969-datsun-bluebird-1600sss-1 |
| 32500-MJS08-C | 1970 Nissan Fairlady Z432 | Nissan | 1:64 | M2-32500-MJS08-C | https://modelmatic.uk/products/1970-nissan-fairlady-z432-1 |
| 32500-MJS08-B | 1971 Nissan Skyline GT-R | Nissan | 1:64 | M2-32500-MJS08-B | https://modelmatic.uk/products/1971-nissan-skyline-gt-r-2 |
| 32500-MJS08-A | 1969 Datsun Bluebird 1600SSS | Datsun | 1:64 | M2-32500-MJS08-A | https://modelmatic.uk/products/1969-datsun-bluebird-1600sss |
| 32500-MJS07-C | 1956 Ford F-100 Truck | Ford | 1:64 | M2-32500-MJS07-C | https://modelmatic.uk/products/1956-ford-f-100-truck-4 |
| 32500-MJS07-B | 1965 Ford Econoline Van | Ford | 1:64 | M2-32500-MJS07-B | https://modelmatic.uk/products/1965-ford-econoline-van |
| 32500-MJS07-A | 1961 VW Double Cab Truck USA Model | Volkswagen | 1:64 | M2-32500-MJS07-A | https://modelmatic.uk/products/1961-vw-double-cab-truck-usa-model |
| 32500-MJS05-C | Volkswagen Double Cab Camper | Volkswagen | 1:64 | M2-32500-MJS05-C | https://modelmatic.uk/products/volkswagen-double-cab-camper-5 |
| 32500-MJS05-B | Volkswagen Double Cab Camper | Volkswagen | 1:64 | M2-32500-MJS05-B | https://modelmatic.uk/products/volkswagen-double-cab-camper-4 |
| 32500-MJS05-A | Volkswagen Double Cab Camper | Volkswagen | 1:64 | M2-32500-MJS05-A | https://modelmatic.uk/products/volkswagen-double-cab-camper-3 |
| 32500-MJS04-C | Volkswagen Double Cab Camper | Volkswagen | 1:64 | M2-32500-MJS04-C | https://modelmatic.uk/products/volkswagen-double-cab-camper-2 |
| 32500-MJS04-B | Volkswagen Double Cab Camper | Volkswagen | 1:64 | M2-32500-MJS04-B | https://modelmatic.uk/products/volkswagen-double-cab-camper-1 |
| 32500-MJS04-A | Volkswagen Double Cab Camper | Volkswagen | 1:64 | M2-32500-MJS04-A | https://modelmatic.uk/products/volkswagen-double-cab-camper |

## 2026-12-12 22:05 (UK)

### Mini GT numbers with no row, checked on minigt.tsm-models.com

- All 89 numbers were searched by item number on Mini GT's own site on 12 Dec 2026. The site shows none of them, so none was added; each is in needs_code.csv with that note. (The search works: MGT00490 and MGT01301 come up. It also returns nothing for MGT01252 and MGT01256, which are on this site from other sources, so the maker's site does not list every number.)

### Push: Johnny Lightning, Auto World, Greenlight other scales

- Commit: ca4bffd097bf6ee775e1ee88c95b38af110149ab
- Patched on top of: p/app-0b3d5910cb73.js
- New bundle: p/app-3b2b325570f5.js
- Catalogue rows: 85,282 to 85,467 (185 added: Greenlight 58 at 1:24, 52 at 1:43, 21 at 1:18; Johnny Lightning 33 at 1:64; Auto World 11 at 1:64 and 10 at 1:18)
- Detail slots: 185 blank slots appended to p/d/341.json (32 to 217). DETAIL_VER d54c859da98d to 96a28b451ff3.
- Photos added: none
- catalogue_publish.txt: 185 lines appended
- Supabase backup note: handover/backups/catalogue_releases_2026-12-12_2202_before_jl_aw_greenlight_scales.json
- Supabase: 185 rows inserted at 22:02, none skipped; table 85,462 to 85,647. Fingerprint of code and marque for the rows inserted in that minute matches the bundle (74fa94ab1c7c9426f5c21659bec867fb). No existing row updated or deleted by this job.
- Record source: modelmatic-sku.
- Greenlight other scales: item number from stock codes GL-118-, GL-124- and GL-143- (scale from that tag). Same item-number system as the 1:64 rows. Name check against existing Greenlight rows of the same scale: no match. 64 codes were already on the site.
- Johnny Lightning and Auto World: only single-release codes in the form already used by the maker-sourced rows on the site (JLSPnnn, JLSSnnn, AWSSnnn, AWSPnnn, AWCPnnnn). Check: JLSP206, JLSS002 and three more were already on the site under the same codes with matching names.
- Held: 1,035 Johnny Lightning and 507 Auto World listings whose stock code is a release, version and position (JL-JLMC030-A-03, AW-64372-B-04). No other shop on file prints that form and the site codes multi-car releases differently (JLMC030camaro13yellow), so they are in needs_code.csv pending Rodrigo's decision. No existing Johnny Lightning or Auto World code was changed.
- Local check (1280 px and 390 px): completion flag set, no page errors, same five signed-out console lines as before, overall count 84,330 to 84,515 (+185), Johnny Lightning 151 to 184, Auto World 132 to 153, new codes found by search.

| Code | Brand | Name | Marque | Scale | Modelmatic stock code | Source URL |
|---|---|---|---|---|---|---|
| JLSP192 | Johnny Lightning | 1969 Dodge Charger R/T (Orange, Dirty) | Dodge | 1:64 | JL-JLSP192 | https://modelmatic.uk/products/1969-dodge-charger-r-t-orange-dirty |
| JLSP367 | Johnny Lightning | 1985 Toyota SR5 Pickup | Toyota | 1:64 | JL-JLSP367 | https://modelmatic.uk/products/1985-toyota-sr5-pickup |
| JLSP366 | Johnny Lightning | 1974 Pontiac GTO (Buccaneer Red) | Pontiac | 1:64 | JL-JLSP366 | https://modelmatic.uk/products/1974-pontiac-gto-buccaneer-red |
| AWSS157 | Auto World | 1965 AMC Rambler Marlin | AMC | 1:64 | AWSS157 | https://modelmatic.uk/products/1965-amc-rambler-marlin |
| 85591 | Greenlight | 1978 Plymouth Fury, Los Angeles Police Department (LAPD) | Plymouth | 1:24 | GL-124-85591 | https://modelmatic.uk/products/1-24-1978-plymouth-fury-los-angeles-police-department-lapd |
| AWSS134 | Auto World | 1957 Chevrolet Bel Air Convertible, James Bond. Dr No. | Chevrolet | 1:18 | AW-118-AWSS134 | https://modelmatic.uk/products/1-18-1957-chevrolet-bel-air-convertible-james-bond-dr-no |
| 86039 | Greenlight | 2015 Ford Transit (V363) (Oxford White) | Ford | 1:43 | GL-143-86039 | https://modelmatic.uk/products/1-43-2015-ford-transit-v363-oxford-white |
| 86412 | Greenlight | Gone in Sixty Seconds, 1973 Ford Mustang Mach 1 "Eleanor" | Ford | 1:43 | GL-143-86412 | https://modelmatic.uk/products/1-43-gone-in-sixty-seconds-1973-ford-mustang-mach-1-eleanor |
| 84191 | Greenlight | Counting Cars, 1967 Ford Bronco | Ford | 1:24 | GL-124-84191 | https://modelmatic.uk/products/1-24-counting-cars-1967-ford-bronco |
| 85582 | Greenlight | 1989 Chevrolet Caprice Police, California Highway Patrol | Chevrolet | 1:24 | GL-124-85582 | https://modelmatic.uk/products/1-24-1989-chevrolet-caprice-police-california-highway-patrol |
| 85583 | Greenlight | 2010 Ford Crown Victoria Police Interceptor, Florida Highway Patrol | Ford | 1:24 | GL-124-85583 | https://modelmatic.uk/products/1-24-2010-ford-crown-victoria-police-interceptor-florida-highway-patrol |
| 85072 | Greenlight | 1968 Chevrolet C-10 with Camper Shell, Shell Oil | Chevrolet | 1:24 | GL-124-85072 | https://modelmatic.uk/products/1-24-1968-chevrolet-c-10-with-camper-shell-shell-oil |
| 85071 | Greenlight | 1966 Ford Bronco, Gulf Oil | Ford | 1:24 | GL-124-85071 | https://modelmatic.uk/products/1-24-1966-ford-bronco-gulf-oil |
| 84183 | Greenlight | Quantico, 2003 Ford Crown Victoria Police Interceptor New York City Police Dept (NYPD) | Ford | 1:24 | GL-124-84183 | https://modelmatic.uk/products/1-24-quantico-2003-ford-crown-victoria-police-interceptor-new-york-city-police-dept-nypd |
| 85573 | Greenlight | 1978 Plymouth Fury, Nevada Highway Patrol Slicktop | Plymouth | 1:24 | GL-124-85573 | https://modelmatic.uk/products/1-24-1978-plymouth-fury-nevada-highway-patrol-slicktop |
| 85572 | Greenlight | 1975 Dodge Monaco, Kansas Highway Patrol | Dodge | 1:24 | GL-124-85572 | https://modelmatic.uk/products/1-24-1975-dodge-monaco-kansas-highway-patrol |
| 86638 | Greenlight | Rocky IV, Rocky’s 1984 Lamborghini Jalpa P3500 | Lamborghini | 1:43 | GL-143-86638 | https://modelmatic.uk/products/1-43-rocky-iv-rocky-s-1984-lamborghini-jalpa-p3500 |
| AWSS132 | Auto World | 1971 Lotus Espirit Series 1, James Bond. The Spy Who Loved Me | Lotus | 1:18 | AW-118-AWSS132 | https://modelmatic.uk/products/1-18-1971-lotus-espirit-series-1-james-bond-the-spy-who-loved-me |
| AWSS133 | Auto World | 1974 Dodge Monaco, The Blues Brothers "Bluesmobile" with figures | Dodge | 1:18 | AW-118-AWSS133 | https://modelmatic.uk/products/1-18-1974-dodge-monaco-the-blues-brothers-bluesmobile-with-figures |
| 86634 | Greenlight | The Rookie, 2006 Dodge Charger, California Highway Patrol | Dodge | 1:43 | GL-143-86634 | https://modelmatic.uk/products/1-43-the-rookie-2006-dodge-charger-california-highway-patrol |
| 86633 | Greenlight | Quantico, 2003 Ford Crown Victoria Police Interceptor New York City Police Dept (NYPD) | Ford | 1:43 | GL-143-86633 | https://modelmatic.uk/products/1-43-quantico-2003-ford-crown-victoria-police-interceptor-new-york-city-police-dept-nypd |
| 84172 | Greenlight | Christine, 1958 Plymouth Fury (Scorched Version) | Plymouth | 1:24 | GL-124-84172 | https://modelmatic.uk/products/1-24-christine-1958-plymouth-fury-scorched-version |
| 19075 | Greenlight | 1975 Dodge Coronet, California Highway Patrol (Artisan Collection) | Dodge | 1:18 | GL-118-19075 | https://modelmatic.uk/products/1-18-1975-dodge-coronet-california-highway-patrol-artisan-collection |
| 84161 | Greenlight | Rocky III, 1978 Dodge Monaco, City Cab Co. | Dodge | 1:24 | GL-124-84161 | https://modelmatic.uk/products/1-24-rocky-iii-1978-dodge-monaco-city-cab-co |
| AWCP7894 | Auto World | Enclosed Trailer (Rat Fink) | Other | 1:64 | AW-AWCP7894 | https://modelmatic.uk/products/enclosed-trailer-rat-fink |
| AWCP7800 | Auto World | Enclosed Trailer (Nissan) | Nissan | 1:64 | AW-AWCP7800 | https://modelmatic.uk/products/enclosed-trailer-nissan |
| AWCP7799 | Auto World | Enclosed Trailer (Squarebody USA) | Other | 1:64 | AW-AWCP7799 | https://modelmatic.uk/products/enclosed-trailer-squarebody-usa |
| 13536 | Greenlight | Uncle Jesse's 1973 Ford F-100 (White), Dukes of Hazzard | Ford | 1:18 | GL-118-13536 | https://modelmatic.uk/products/1-18-uncle-jesses-1973-ford-f-100-white-dukes-of-hazzard |
| 86604 | Greenlight | Castle, Detective Kate Beckett's 2006 Dodge Charger (Midnight Blue Pearlcoat) | Dodge | 1:43 | GL-143-86604 | https://modelmatic.uk/products/1-43-castle-detective-kate-becketts-2006-dodge-charger-midnight-blue-pearlcoat |
| 86352 | Greenlight | 1949 Ford, Tournament of Thrills Thrill Show Car | Ford | 1:43 | GL-143-86352 | https://modelmatic.uk/products/1-43-1949-ford-tournament-of-thrills-thrill-show-car |
| 85561 | Greenlight | 1974 Dodge Monaco, Mount Prospect Police Department, Illinois | Dodge | 1:24 | GL-124-85561 | https://modelmatic.uk/products/1-24-1974-dodge-monaco-mount-prospect-police-department-illinois |
| AWSP093 | Auto World | Enclosed Trailer (Rat Fink Racing) | Other | 1:64 | AW-AWSP093 | https://modelmatic.uk/products/enclosed-trailer-rat-fink-racing |
| AWSP092 | Auto World | Enclosed Trailer (Patriotic Theme) | Other | 1:64 | AW-AWSP092 | https://modelmatic.uk/products/enclosed-trailer-patriotic-theme |
| 86612 | Greenlight | Rocky III, 1978 Dodge Monaco, City Cab Co. | Dodge | 1:43 | GL-143-86612 | https://modelmatic.uk/products/1-43-rocky-iii-1978-dodge-monaco-city-cab-co |
| 86541 | Greenlight | John Wick, 1970 Chevrolet Chevelle SS 396 | Chevrolet | 1:43 | GL-143-86541 | https://modelmatic.uk/products/1-43-john-wick-1970-chevrolet-chevelle-ss-396 |
| AWSS131 | Auto World | 1964 Aston Martin DB5, James Bond 007, No Time To Die | Aston Martin | 1:18 | AW-118-AWSS131 | https://modelmatic.uk/products/1-18-1964-aston-martin-db5-james-bond-007-no-time-to-die |
| 85551 | Greenlight | 1974 Dodge Monaco, New York State Police | Dodge | 1:24 | GL-124-85551 | https://modelmatic.uk/products/1-24-1974-dodge-monaco-new-york-state-police |
| 85063 | Greenlight | 1970 Ford F-100 with Bed Cover, Armor All | Ford | 1:24 | GL-124-85063 | https://modelmatic.uk/products/1-24-1970-ford-f-100-with-bed-cover-armor-all |
| 85062 | Greenlight | 1968 Chevrolet C-10 with Camper Shell, Gulf Oil | Chevrolet | 1:24 | GL-124-85062 | https://modelmatic.uk/products/1-24-1968-chevrolet-c-10-with-camper-shell-gulf-oil |
| 85061 | Greenlight | 1939 Chevrolet Panel Truck, Summit Racing Equipment | Chevrolet | 1:24 | GL-124-85061 | https://modelmatic.uk/products/1-24-1939-chevrolet-panel-truck-summit-racing-equipment |
| 86627 | Greenlight | Terminator 2: Judgment Day, 1984 Freightliner FLA 9664 | Freightliner | 1:43 | GL-143-86627 | https://modelmatic.uk/products/1-43-terminator-2-judgment-day-1984-freightliner-fla-9664 |
| 84153 | Greenlight | Fargo, 2006 Ford Crown Victoria Police Interceptor, Duluth, Minnesota Police | Ford | 1:24 | GL-124-84153 | https://modelmatic.uk/products/1-24-fargo-2006-ford-crown-victoria-police-interceptor-duluth-minnesota-police |
| JLSP142 | Johnny Lightning | 1966 Cadillac Hearse, "Rat Fink" (Black) | Cadillac | 1:64 | JL-JLSP142 | https://modelmatic.uk/products/1966-cadillac-hearse-rat-fink-black |
| JLSP130 | Johnny Lightning | 1957 Chevy Ambulance (Kosmos Red & White) | Chevrolet | 1:64 | JL-JLSP130 | https://modelmatic.uk/products/1957-chevy-ambulance-kosmos-red-white |
| JLSP114 | Johnny Lightning | 1966 Cadillac Hearse (Blue) | Cadillac | 1:64 | JL-JLSP114 | https://modelmatic.uk/products/1966-cadillac-hearse-blue |
| AWSS130 | Auto World | Christine, 1958 Plymouth Fury (Partially Restored) | Plymouth | 1:18 | AW-118-AWSS130 | https://modelmatic.uk/products/1-18-christine-1958-plymouth-fury-partially-restored |
| 19111 | Greenlight | Rocky III, 1978 Dodge Monaco, City Cab Co. | Dodge | 1:18 | GL-118-19111 | https://modelmatic.uk/products/1-18-rocky-iii-1978-dodge-monaco-city-cab-co |
| 91001 | Greenlight | Gone in Sixty Seconds, 1967 Ford Mustang "Eleanor" (Remote Control, 2.4GHz) | Ford | 1:18 | GL-118-91001 | https://modelmatic.uk/products/1-18-gone-in-sixty-seconds-1967-ford-mustang-eleanor-remote-control-2-4ghz |
| 86544 | Greenlight | Speed, 1960s General Motors TDH #2525 Los Angeles, California Downtown Bus | Other | 1:43 | GL-143-86544 | https://modelmatic.uk/products/1-43-speed-1960s-general-motors-tdh-2525-los-angeles-california-downtown-bus |
| 19052 | Greenlight | 1999 Nissan Skyline GT-R (R34), Red with Neon LED Light Underglow | Nissan | 1:18 | GL-118-19052 | https://modelmatic.uk/products/1-18-1999-nissan-skyline-gt-r-r34-red-with-neon-led-light-underglow |
| 86577 | Greenlight | 1987 Dodge Ram B250 Van, New York City Police Dept (NYPD) | Dodge | 1:43 | GL-143-86577 | https://modelmatic.uk/products/1-43-1987-dodge-ram-b250-van-new-york-city-police-dept-nypd |
| JLSP113 | Johnny Lightning | 1959 Cadillac Hearse (Brown) | Cadillac | 1:64 | JL-JLSP113 | https://modelmatic.uk/products/1959-cadillac-hearse-brown |
| 19042 | Greenlight | The Terminator, 1977 Dodge Monaco Metropolitan Police with T-800 Endoskeleton Figure | Dodge | 1:18 | GL-118-19042 | https://modelmatic.uk/products/1-18-the-terminator-1977-dodge-monaco-metropolitan-police-with-t-800-endoskeleton-figure |
| JLSP100 | Johnny Lightning | 1959 Cadillac Hearse, Coroner (Green) | Cadillac | 1:64 | JL-JLSP100 | https://modelmatic.uk/products/1959-cadillac-hearse-coroner-green |
| 86592 | Greenlight | M*A*S*H, 1949 Willys Jeep CJ-2A | Jeep | 1:43 | GL-143-86592 | https://modelmatic.uk/products/1-43-m-a-s-h-1949-willys-jeep-cj-2a |
| 86323 | Greenlight | 1995 Volkswagen Jetta A3 (Blue) | Volkswagen | 1:43 | GL-143-86323 | https://modelmatic.uk/products/1-43-1995-volkswagen-jetta-a3-blue |
| 86322 | Greenlight | 1995 Volkswagen Jetta A3 (White) | Volkswagen | 1:43 | GL-143-86322 | https://modelmatic.uk/products/1-43-1995-volkswagen-jetta-a3-white |
| AWSS126 | Auto World | 1971 Ford Mustang Mach 1, James Bond 007, Diamonds Are Forever | Ford | 1:18 | AW-118-AWSS126 | https://modelmatic.uk/products/1-18-1971-ford-mustang-mach-1-james-bond-007-diamonds-are-forever |
| 86507 | Greenlight | The Godfather, 1941 Lincoln Continental | Lincoln | 1:43 | GL-143-86507 | https://modelmatic.uk/products/1-43-the-godfather-1941-lincoln-continental |
| 84123 | Greenlight | Hunter, 1977 Dodge Monaco | Dodge | 1:24 | GL-124-84123 | https://modelmatic.uk/products/1-24-hunter-1977-dodge-monaco |
| 84122 | Greenlight | Beverly Hills Cop, 1977 Plymouth Fury Detroit Police | Plymouth | 1:24 | GL-124-84122 | https://modelmatic.uk/products/1-24-beverly-hills-cop-1977-plymouth-fury-detroit-police |
| 18231 | Greenlight | Gremlins, 1967 Volkswagen Beetle with Gizmo Figure | Volkswagen | 1:24 | GL-124-18231 | https://modelmatic.uk/products/1-24-gremlins-1967-volkswagen-beetle-with-gizmo-figure |
| 12985 | Greenlight | Gremlins, 1967 Volkswagen Beetle with Gizmo Figure | Volkswagen | 1:18 | GL-118-12985 | https://modelmatic.uk/products/1-18-gremlins-1967-volkswagen-beetle-with-gizmo-figure |
| 84052 | Greenlight | Last of the V8 Interceptors, 1973 Ford Falcon XB (Weathered Version) | Ford | 1:24 | GL-124-84052 | https://modelmatic.uk/products/1-24-last-of-the-v8-interceptors-1973-ford-falcon-xb-weathered-version |
| 86432 | Greenlight | Bullitt, 1968 Dodge Charger R/T | Dodge | 1:43 | GL-143-86432 | https://modelmatic.uk/products/1-43-bullitt-1968-dodge-charger-r-t |
| 86431 | Greenlight | Bullitt, 1968 Ford Mustang GT Fastback | Ford | 1:43 | GL-143-86431 | https://modelmatic.uk/products/1-43-bullitt-1968-ford-mustang-gt-fastback |
| 19068 | Greenlight | 1978 Dodge Monaco, Crystal Lake Police | Dodge | 1:18 | GL-118-19068 | https://modelmatic.uk/products/1-18-1978-dodge-monaco-crystal-lake-police |
| JLSP099 | Johnny Lightning | 1966 Cadillac Hearse, Ambulance (Blue & White) | Cadillac | 1:64 | JL-JLSP099 | https://modelmatic.uk/products/1966-cadillac-hearse-ambulance-blue |
| JLSP098 | Johnny Lightning | 1959 Cadillac Hearse, Ambulance (Red & White) | Cadillac | 1:64 | JL-JLSP098 | https://modelmatic.uk/products/1959-cadillac-hearse-ambulance |
| JLSP091 | Johnny Lightning | 1959 Cadillac Hearse (Silver & Black) | Cadillac | 1:64 | JL-JLSP091 | https://modelmatic.uk/products/1959-cadillac-hearse-silver-black |
| JLSP090 | Johnny Lightning | 1966 Cadillac Hearse (Gold) | Cadillac | 1:64 | JL-JLSP090 | https://modelmatic.uk/products/1966-cadillac-hearse-gold |
| JLSP089 | Johnny Lightning | 1966 Cadillac Hearse (Black) | Cadillac | 1:64 | JL-JLSP089 | https://modelmatic.uk/products/1966-cadillac-hearse |
| 86560 | Greenlight | Home Alone, 1986 Dodge Ram Van "Oh-Kay Plumbing & Heating" | Dodge | 1:43 | GL-143-86560 | https://modelmatic.uk/products/1-43-home-alone-1986-dodge-ram-van-oh-kay-plumbing-heating |
| 86572 | Greenlight | Dukes of Hazzard, 1979 Jeep CJ-7 Golden Eagle "Dixie" | Jeep | 1:43 | GL-143-86572 | https://modelmatic.uk/products/1-43-dukes-of-hazzard-1979-jeep-cj-7-golden-eagle-dixie |
| 84033 | Greenlight | Lost, 1971 Volkswagen Type 2 (T2B) Dharma Van | Volkswagen | 1:24 | GL-124-84033 | https://modelmatic.uk/products/1-24-lost-1971-volkswagen-type-2-t2b-dharma-van |
| AWSP040 | Auto World | Christine, 1958 Plymouth Fury (After Fire) | Plymouth | 1:64 | AW-AWSP040 | https://modelmatic.uk/products/christine-1958-plymouth-fury-after-fire |
| JLSP088 | Johnny Lightning | 1959 Cadillac Hearse (Black) | Cadillac | 1:64 | JL-JLSP088 | https://modelmatic.uk/products/1959-cadillac-hearse-black |
| AWSP035 | Auto World | John Force "Night Under Fire" Funny Car | Other | 1:64 | AWSP035 | https://modelmatic.uk/products/john-force-night-under-fire-funny-car |
| AWSP031 | Auto World | 2019 John Force "150th Win" Racing Transporter | Other | 1:64 | AWSP031 | https://modelmatic.uk/products/2019-john-force-150th-win-racing-transporter |
| 86441 | Greenlight | Supernatural, 1967 Chevrolet Impala Sport Sedan | Chevrolet | 1:43 | GL-143-86441 | https://modelmatic.uk/products/1-43-supernatural-1967-chevrolet-impala-sport-sedan |
| 84042 | Greenlight | Starsky and Hutch, 1976 Ford Gran Torino | Ford | 1:24 | GL-124-84042 | https://modelmatic.uk/products/1-24-starsky-and-hutch-1976-ford-gran-torino |
| 84041 | Greenlight | Bullitt, 1968 Ford Mustang GT Fastback | Ford | 1:24 | GL-124-84041 | https://modelmatic.uk/products/1-24-bullitt-1968-ford-mustang-gt-fastback |
| 84032 | Greenlight | Supernatural, 1967 Chevrolet Impala Sport Sedan | Chevrolet | 1:24 | GL-124-84032 | https://modelmatic.uk/products/1-24-supernatural-1967-chevrolet-impala-sport-sedan |
| AWSS123 | Auto World | Aston Martin DBS, James Bond 007, Quantum of Solace | Aston Martin | 1:18 | AW-118-AWSS123 | https://modelmatic.uk/products/1-18-james-bond-007-quantum-of-solace-aston-martin-dbs |
| 13559 | Greenlight | Last of the V8 Interceptors, 1973 Ford Falcon XB (Weathered Version) | Ford | 1:18 | GL-118-13559 | https://modelmatic.uk/products/1-18-last-of-the-v8-interceptors-1973-ford-falcon-xb-weathered-version |
| 86500 | Greenlight | Breaking Bad, 1986 Fleetwood Bounder RV | Other | 1:43 | GL-143-86500 | https://modelmatic.uk/products/1-43-breaking-bad-1986-fleetwood-bounder-rv |
| JLSS006 | Johnny Lightning | Ghostbusters Ecto 1 | Other | 1:64 | JL-SS-JLSS006 | https://modelmatic.uk/products/ghostbusters-ecto-3 |
| JLSS005 | Johnny Lightning | Ghostbusters "Project Pre-Ecto" | Other | 1:64 | JL-SS-JLSS005 | https://modelmatic.uk/products/ghostbusters-project-pre-ecto |
| AWSS102 | Auto World | Christine, 1958 Plymouth Fury (Night Version) | Plymouth | 1:18 | AW-118-AWSS102 | https://modelmatic.uk/products/1-18-christine-1958-plymouth-fury-night-version |
| AWSS119 | Auto World | Christine, 1958 Plymouth Fury (Dirty Version) | Plymouth | 1:18 | AW-118-AWSS119 | https://modelmatic.uk/products/1-18-christine-1958-plymouth-fury-dirty-version |
| AWSS118 | Auto World | Ghostbusters Ecto 1 | Other | 1:18 | AW-118-AWSS118 | https://modelmatic.uk/products/1-18-ghostbusters-ecto-1 |
| JLSP064 | Johnny Lightning | 1:87 Scale, 1990’s GMC Step Van (Fire Department Support Unit) | GMC | 1:64 | JL-JLSP064 | https://modelmatic.uk/products/1-87-scale-1990-s-gmc-step-van-fire-department-support-unit |
| JLSP063 | Johnny Lightning | 1:87 Scale, 1990’s GMC Step Van (AC Delco) | GMC | 1:64 | JL-JLSP063 | https://modelmatic.uk/products/1-87-scale-1990-s-gmc-step-van-ac-delco |
| JLSP062 | Johnny Lightning | 1:87 Scale, 1990’s GMC Step Van (Hostess) | GMC | 1:64 | JL-JLSP062 | https://modelmatic.uk/products/1-87-scale-1990-s-gmc-step-van-hostess |
| 86423 | Greenlight | Blues Brothers, Dodge Monaco "Bluesmobile" with Horn on Roof | Dodge | 1:43 | GL-143-86423 | https://modelmatic.uk/products/1-43-blues-brothers-1974-dodge-monaco-bluesmobile-with-horn-on-roof |
| JLSP057 | Johnny Lightning | 1:87 Scale, 1940's GMC 6x6 Tanker (Texaco) | GMC | 1:64 | JL-JLSP057 | https://modelmatic.uk/products/1-87-scale-1940s-gmc-6x6-tanker-texaco |
| JLSP058 | Johnny Lightning | 1:87 Scale, 1940's GMC 6x6 Tanker (Gulf Oil) | GMC | 1:64 | JL-JLSP058 | https://modelmatic.uk/products/1-87-scale-1940s-gmc-6x6-tanker-gulf-oil |
| JLSP044 | Johnny Lightning | 1991 GMC Syclone | GMC | 1:64 | JL-JLSP044 | https://modelmatic.uk/products/1991-gmc-syclone-2 |
| JLSP034 | Johnny Lightning | 1968 Oldsmobile Cutlass Ram Rod W-31 | Oldsmobile | 1:64 | JL-JLSP034 | https://modelmatic.uk/products/1968-oldsmobile-cutlass-ram-rod-w-31 |
| JLSP012 | Johnny Lightning | 1986 Buick Regal T-Type (Union 76) | Buick | 1:64 | JL-JLSP012 | https://modelmatic.uk/products/1986-buick-regal-t-type-union-76 |
| JLSP011 | Johnny Lightning | 1927 Ford T-Roadster (Phillips 66) | Ford | 1:64 | JL-JLSP011 | https://modelmatic.uk/products/1927-ford-t-roadster-phillips-66 |
| JLSP010 | Johnny Lightning | 1963 Chevrolet Corvette Grand Sport (Gulf Oil) | Chevrolet | 1:64 | JL-JLSP010 | https://modelmatic.uk/products/1963-chevrolet-corvette-grand-sport-gulf-oil |
| JLSP009 | Johnny Lightning | Dodge A-100 (Texaco) | Dodge | 1:64 | JL-JLSP009 | https://modelmatic.uk/products/dodge-a-100-texaco |
| JLSP039 | Johnny Lightning | 1965 Chevy Impala Convertible | Chevrolet | 1:64 | JL-JLSP039 | https://modelmatic.uk/products/1965-chevy-impala-convertible |
| JLSP040 | Johnny Lightning | 1982 Ford Mustang GT | Ford | 1:64 | JL-JLSP040 | https://modelmatic.uk/products/1982-ford-mustang-gt-2 |
| JLSP038 | Johnny Lightning | 1982 Ford Mustang GT | Ford | 1:64 | JL-JLSP038 | https://modelmatic.uk/products/1982-ford-mustang-gt-1 |
| JLSP033 | Johnny Lightning | 1982 Ford Mustang GT | Ford | 1:64 | JL-JLSP033 | https://modelmatic.uk/products/1982-ford-mustang-gt |
| JLSP030 | Johnny Lightning | 1955 Ford F100 Panel Delivery | Ford | 1:64 | JL-JLSP030 | https://modelmatic.uk/products/1955-ford-f100-panel-delivery |
| AWSP012 | Auto World | 1966 Chevy Chevelle SS 396 | Chevrolet | 1:64 | AWSP012 | https://modelmatic.uk/products/1966-chevy-chevelle-ss-396 |
| AWSP011 | Auto World | 1972 Ford Mustang Mach 1 | Ford | 1:64 | AWSP011 | https://modelmatic.uk/products/1972-ford-mustang-mach-3 |
| JLSS004 | Johnny Lightning | Ghostbusters Ecto-1A, 1959 Cadillac Eldorado | Cadillac | 1:64 | JL-SS-JLSS004 | https://modelmatic.uk/products/ghostbusters-ecto-1a-1959-cadillac-eldorado |
| 19041 | Greenlight | Fast & Furious, 1999 Nissan Skyline GT-R (R34) | Nissan | 1:18 | GL-118-19041 | https://modelmatic.uk/products/1-18-fast-furious-1999-nissan-skyline-gt-r-r34 |
| 19017 | Greenlight | Starsky and Hutch, 1976 Ford Gran Torino | Ford | 1:18 | GL-118-19017 | https://modelmatic.uk/products/1-18-starsky-and-hutch-1976-ford-gran-torino |
| 84035 | Greenlight | 1967 Chevrolet Impala Sport Sedan (Tuxedo Black) | Chevrolet | 1:24 | GL-124-84035 | https://modelmatic.uk/products/1-24-1967-chevrolet-impala-sport-sedan-tuxedo-black |
| 86608 | Greenlight | John Wick, 1968 Dodge Charger R/T | Dodge | 1:43 | GL-143-86608 | https://modelmatic.uk/products/1-43-john-wick-1968-dodge-charger-r-t |
| 84192 | Greenlight | Starsky and Hutch,, 1968 Chevrolet C-10 | Chevrolet | 1:24 | GL-124-84192 | https://modelmatic.uk/products/1-24-starsky-and-hutch-1968-chevrolet-c-10 |
| 84193 | Greenlight | The Terminator, 1977 Plymouth Fury, Metropolitan Police | Plymouth | 1:24 | GL-124-84193 | https://modelmatic.uk/products/1-24-the-terminator-1977-plymouth-fury-metropolitan-police |
| 84182 | Greenlight | Terminator 2: Judgment Day, 1987 Chevrolet Caprice Metropolitan Police | Chevrolet | 1:24 | GL-124-84182 | https://modelmatic.uk/products/1-24-terminator-2-judgment-day-1987-chevrolet-caprice-metropolitan-police |
| 84181 | Greenlight | The A-Team, 1980 Chevrolet Caprice Classic | Chevrolet | 1:24 | GL-124-84181 | https://modelmatic.uk/products/1-24-the-a-team-1980-chevrolet-caprice-classic |
| 84104 | Greenlight | 1975 Dodge Coronet, Hazzard County Sheriff | Dodge | 1:24 | GL-124-84104 | https://modelmatic.uk/products/1-24-1975-dodge-coronet-hazzard-county-sheriff |
| 19132 | Greenlight | 1978 Dodge Monaco, New York City Police Dept (NYPD) | Dodge | 1:18 | GL-118-19132 | https://modelmatic.uk/products/1-18-1978-dodge-monaco-new-york-city-police-dept-nypd |
| 19106 | Greenlight | 1990 Chevrolet Caprice, New York City Police Dept (NYPD) | Chevrolet | 1:18 | GL-118-19106 | https://modelmatic.uk/products/1-18-1990-chevrolet-caprice-new-york-city-police-dept-nypd |
| 86619 | Greenlight | Thelma & Louise, 1966 Ford Thunderbird Convertible (Top-Up) | Ford | 1:43 | GL-143-86619 | https://modelmatic.uk/products/1-43-thelma-louise-1966-ford-thunderbird-convertible-top-up |
| 84162 | Greenlight | Reno 911!, Lieutenant Jim Dangle's 1998 Ford Crown Victoria Police Interceptor, Reno Sheriff's Department | Ford | 1:24 | GL-124-84162 | https://modelmatic.uk/products/1-24-reno-911-lieutenant-jim-dangles-1998-ford-crown-victoria-police-interceptor-reno-sheriffs-department |
| 84107 | Greenlight | 1977 Dodge Monaco, Hatchapee County Sheriff | Dodge | 1:24 | GL-124-84107 | https://modelmatic.uk/products/1-24-1977-dodge-monaco-hatchapee-county-sheriff |
| 84106 | Greenlight | 1977 Dodge Monaco, Finchburg County Sheriff | Dodge | 1:24 | GL-124-84106 | https://modelmatic.uk/products/1-24-1977-dodge-monaco-finchburg-county-sheriff |
| 86603 | Greenlight | Castle, 2006 Dodge Charger, New York City Police Department (NYPD) | Dodge | 1:43 | GL-143-86603 | https://modelmatic.uk/products/1-43-castle-2006-dodge-charger-new-york-city-police-department-nypd |
| 84151 | Greenlight | Cheers, Cliff Clavin's U.S. Mail Long-Life Postal Delivery Vehicle (LLV) | Other | 1:24 | GL-124-84151 | https://modelmatic.uk/products/1-24-cheers-cliff-clavins-u-s-mail-long-life-postal-delivery-vehicle-llv |
| 86534 | Greenlight | The Terminator, 1977 Dodge Monaco Metropolitan Police | Dodge | 1:43 | GL-143-86534 | https://modelmatic.uk/products/1-43-the-terminator-1977-dodge-monaco-metropolitan-police |
| 84097 | Greenlight | 1975 Dodge Coronet, Choctaw County Sheriff | Dodge | 1:24 | GL-124-84097 | https://modelmatic.uk/products/1-24-1975-dodge-coronet-choctaw-county-sheriff |
| 84143 | Greenlight | Drive, 2001 Ford Crown Victoria Police Interceptor, Los Angeles Police Department (LAPD) | Ford | 1:24 | GL-124-84143 | https://modelmatic.uk/products/1-24-drive-2001-ford-crown-victoria-police-interceptor-los-angeles-police-department-lapd |
| 84142 | Greenlight | Christine, Detective Rudolph Junkins' 1977 Plymouth Fury | Plymouth | 1:24 | GL-124-84142 | https://modelmatic.uk/products/1-24-christine-detective-rudolph-junkins-1977-plymouth-fury |
| 84141 | Greenlight | The Texas Chain Saw Massacre, 1971 Chevrolet C-10 | Chevrolet | 1:24 | GL-124-84141 | https://modelmatic.uk/products/1-24-the-texas-chain-saw-massacre-1971-chevrolet-c-10 |
| 85543 | Greenlight | 2008 Ford Crown Victoria Police Interceptor, Indiana State Police | Ford | 1:24 | GL-124-85543 | https://modelmatic.uk/products/1-24-2008-ford-crown-victoria-police-interceptor-indiana-state-police |
| 13526 | Greenlight | Vanishing Point, 1970 Dodge Challenger R/T | Dodge | 1:18 | GL-118-13526 | https://modelmatic.uk/products/1-18-vanishing-point-1970-dodge-challenger-r-t |
| 18220 | Greenlight | Gone in Sixty Seconds, 1967 Ford Mustang "Eleanor" | Ford | 1:24 | GL-124-18220 | https://modelmatic.uk/products/1-24-gone-in-sixty-seconds-1967-ford-mustang-eleanor |
| 85533 | Greenlight | 2008 Ford Crown Victoria Police Interceptor, City of Chicago Police Department | Ford | 1:24 | GL-124-85533 | https://modelmatic.uk/products/1-24-2008-ford-crown-victoria-police-interceptor-city-of-chicago-police-department |
| 85531 | Greenlight | 1972 Chevrolet C-10, Delaware State Police | Chevrolet | 1:24 | GL-124-85531 | https://modelmatic.uk/products/1-24-1972-chevrolet-c-10-delaware-state-police |
| 84133 | Greenlight | Dexter, 2001 Ford Crown Victoria Police Interceptor, Miami Metro Police Department | Ford | 1:24 | GL-124-84133 | https://modelmatic.uk/products/1-24-dexter-2001-ford-crown-victoria-police-interceptor-miami-metro-police-department |
| 84132 | Greenlight | Independence Day, 1971 Chevrolet C-10 | Chevrolet | 1:24 | GL-124-84132 | https://modelmatic.uk/products/1-24-independence-day-1971-chevrolet-c-10 |
| 84131 | Greenlight | Groundhog Day, 1971 Chevrolet C-10 | Chevrolet | 1:24 | GL-124-84131 | https://modelmatic.uk/products/1-24-groundhog-day-1971-chevrolet-c-10 |
| 84101 | Greenlight | The Terminator, 1977 Dodge Monaco Metropolitan Police | Dodge | 1:24 | GL-124-84101 | https://modelmatic.uk/products/1-24-the-terminator-1977-dodge-monaco-metropolitan-police |
| 86516 | Greenlight | Charlie's Angels, 1976 Ford Mustang II Cobra II | Ford | 1:43 | GL-143-86516 | https://modelmatic.uk/products/1-43-charlies-angels-1976-ford-mustang-ii-cobra-ii |
| 86533 | Greenlight | The Terminator, Sarah Connor’s 1983 Jeep CJ-7 Renegade | Jeep | 1:43 | GL-143-86533 | https://modelmatic.uk/products/1-43-the-terminator-sarah-connor-s-1983-jeep-cj-7-renegade |
| 86545 | Greenlight | Vanishing Point, 1970 Dodge Challenger R/T | Dodge | 1:43 | GL-143-86545 | https://modelmatic.uk/products/1-43-vanishing-point-1970-dodge-challenger-r-t |
| 86564 | Greenlight | Ace Ventura: Pet Detective, 1972 Chevrolet Monte Carlo | Chevrolet | 1:43 | GL-143-86564 | https://modelmatic.uk/products/1-43-ace-ventura-pet-detective-1972-chevrolet-monte-carlo |
| 19090 | Greenlight | 1982 Jeep CJ-7, Santini Air | Jeep | 1:18 | GL-118-19090 | https://modelmatic.uk/products/1-18-1982-jeep-cj-7-santini-air |
| 86602 | Greenlight | 1975 Plymouth Fury, Osage County Sheriff | Plymouth | 1:43 | GL-143-86602 | https://modelmatic.uk/products/1-43-1975-plymouth-fury-osage-county-sheriff |
| 86584 | Greenlight | Groundhog Day, 1980 Chevrolet Caprice Police | Chevrolet | 1:43 | GL-143-86584 | https://modelmatic.uk/products/1-43-groundhog-day-1980-chevrolet-caprice-police |
| 84012 | Greenlight | Blues Brothers, 1975 Dodge Monaco Chicago Police | Dodge | 1:24 | GL-124-84012 | https://modelmatic.uk/products/1-24-blues-brothers-1975-dodge-monaco-chicago-police |
| 85523 | Greenlight | 2008 Ford Crown Victoria Police Interceptor, California Highway Patrol | Ford | 1:24 | GL-124-85523 | https://modelmatic.uk/products/1-24-2008-ford-crown-victoria-police-interceptor-california-highway-patrol |
| 85522 | Greenlight | 1977 Dodge Monaco, Texas Highway Patrol | Dodge | 1:24 | GL-124-85522 | https://modelmatic.uk/products/1-24-1977-dodge-monaco-texas-highway-patrol |
| 19097 | Greenlight | 1977 Dodge Monaco, Finchburg County Sheriff | Dodge | 1:18 | GL-118-19097 | https://modelmatic.uk/products/1-18-1977-dodge-monaco-finchburg-county-sheriff |
| 19096 | Greenlight | 1975 Plymouth Fury, Osage County Sheriff | Plymouth | 1:18 | GL-118-19096 | https://modelmatic.uk/products/1-18-1975-plymouth-fury-osage-county-sheriff |
| 86595 | Greenlight | 1975 Plymouth Fury, Chickasaw County Sheriff | Plymouth | 1:43 | GL-143-86595 | https://modelmatic.uk/products/1-43-1975-plymouth-fury-chickasaw-county-sheriff |
| 86583 | Greenlight | 1990 Chevrolet Caprice, New York City Police Dept (NYPD) | Chevrolet | 1:43 | GL-143-86583 | https://modelmatic.uk/products/1-43-1990-chevrolet-caprice-new-york-city-police-dept-nypd |
| 86585 | Greenlight | Home Alone, 1986 Chevrolet Caprice Wilmette, Illinois Police | Chevrolet | 1:43 | GL-143-86585 | https://modelmatic.uk/products/1-43-home-alone-1986-chevrolet-caprice-wilmette-illinois-police |
| 86582 | Greenlight | Terminator 2: Judgment Day, 1987 Chevrolet Caprice Metropolitan Police | Chevrolet | 1:43 | GL-143-86582 | https://modelmatic.uk/products/1-43-terminator-2-judgment-day-1987-chevrolet-caprice-metropolitan-police |
| 84121 | Greenlight | Starsky and Hutch, 1976 Ford Gran Torino (Weathered Version) | Ford | 1:24 | GL-124-84121 | https://modelmatic.uk/products/1-24-starsky-and-hutch-1976-ford-gran-torino-weathered-version-1 |
| 85511 | Greenlight | 1974 Dodge Monaco, California Highway Patrol | Dodge | 1:24 | GL-124-85511 | https://modelmatic.uk/products/1-24-1974-dodge-monaco-california-highway-patrol |
| 86531 | Greenlight | Christine, Dennis Guilder's 1968 Dodge Charger | Dodge | 1:43 | GL-143-86531 | https://modelmatic.uk/products/1-43-christine-dennis-guilders-1968-dodge-charger |
| 86335 | Greenlight | 1971 Datsun 510, #46 Brock Racing Enterprises (BRE) | Datsun | 1:43 | GL-143-86335 | https://modelmatic.uk/products/1-43-1971-datsun-510-46-brock-racing-enterprises-bre |
| 86561 | Greenlight | John Wick: Chapter 2, 2008 Ford Crown Victoria Taxi | Ford | 1:43 | GL-143-86561 | https://modelmatic.uk/products/1-43-john-wick-chapter-2-2008-ford-crown-victoria-taxi |
| 84113 | Greenlight | John Wick: Chapter 2, 2008 Ford Crown Victoria Taxi | Ford | 1:24 | GL-124-84113 | https://modelmatic.uk/products/1-24-john-wick-chapter-2-2008-ford-crown-victoria-taxi |
| 84051 | Greenlight | Last of the V8 Interceptors, 1973 Ford Falcon XB | Ford | 1:24 | GL-124-84051 | https://modelmatic.uk/products/1-24-last-of-the-v8-interceptors-1973-ford-falcon-xb |
| 86175 | Greenlight | 2019 Ford Transit LWB High Roof (Michelin Tyres) | Ford | 1:43 | GL-143-86175 | https://modelmatic.uk/products/1-43-2019-ford-transit-lwb-high-roof-michelin-tyres |
| 19055 | Greenlight | 1977 Plymouth Fury, Hazzard County Sheriff | Plymouth | 1:18 | GL-118-19055 | https://modelmatic.uk/products/1-18-1977-plymouth-fury-hazzard-county-sheriff |
| 84013 | Greenlight | Smokey and the Bandit, 1977 Pontiac Firebird Trans Am | Pontiac | 1:24 | GL-124-84013 | https://modelmatic.uk/products/1-24-smokey-and-the-bandit-1977-pontiac-firebird-trans-am |
| 84082 | Greenlight | Christine, 1958 Plymouth Fury (Evil Version with Blacked Out Windows) | Plymouth | 1:24 | GL-124-84082 | https://modelmatic.uk/products/1-24-christine-1958-plymouth-fury-evil-version-with-blacked-out-windows |
| 86558 | Greenlight | Hazzard County Sheriff , 1977 Plymouth Fury | Plymouth | 1:43 | GL-143-86558 | https://modelmatic.uk/products/1-43-hazzard-county-sheriff-1977-plymouth-fury |
| 84095 | Greenlight | 1977 Plymouth Fury, Hazzard County Sheriff | Plymouth | 1:24 | GL-124-84095 | https://modelmatic.uk/products/1-24-1977-plymouth-fury-hazzard-county-sheriff |
| 84011 | Greenlight | Blues Brothers, 1974 Dodge Monaco "Bluesmobile" | Dodge | 1:24 | GL-124-84011 | https://modelmatic.uk/products/1-24-blues-brothers-1974-dodge-monaco-bluesmobile |
| 19065 | Greenlight | 1979 Jeep CJ-7 Golden Eagle "Dixie" | Jeep | 1:18 | GL-118-19065 | https://modelmatic.uk/products/1-18-1979-jeep-cj-7-golden-eagle-dixie |
| 86540 | Greenlight | John Wick, 1969 Ford Mustang BOSS 429 | Ford | 1:43 | GL-143-86540 | https://modelmatic.uk/products/1-43-john-wick-1969-ford-mustang-boss-429 |
| 86556 | Greenlight | The A-Team, 1977 Plymouth Fury U.S. Army Police | Plymouth | 1:43 | GL-143-86556 | https://modelmatic.uk/products/1-43-the-a-team-1977-plymouth-fury-u-s-army-police |
| 12944 | Greenlight | Smokey and The Bandit II, 1980 Pontiac Firebird Trans Am | Pontiac | 1:18 | GL-118-12944 | https://modelmatic.uk/products/1-18-smokey-and-the-bandit-ii-1980-pontiac-firebird-trans-am |
| 86550 | Greenlight | The Italian Job (1969), 1967 Austin Mini Cooper S 1275 MkI (Red with Black Leather Straps) | MINI | 1:43 | GL-143-86550 | https://modelmatic.uk/products/1-43-the-italian-job-1969-1967-austin-mini-cooper-s-1275-mki-red-with-black-leather-straps |
| 86551 | Greenlight | The Italian Job (1969), 1967 Austin Mini Cooper S 1275 MkI (White with Black Leather Straps) | MINI | 1:43 | GL-143-86551 | https://modelmatic.uk/products/1-43-the-italian-job-1969-1967-austin-mini-cooper-s-1275-mki-white-with-black-leather-straps |
| 86549 | Greenlight | The Italian Job (1969), 1967 Austin Mini Cooper S 1275 MkI (Blue with Black Leather Straps) | MINI | 1:43 | GL-143-86549 | https://modelmatic.uk/products/1-43-the-italian-job-1969-1967-austin-mini-cooper-s-1275-mki-blue-with-black-leather-straps |
| 86433 | Greenlight | Bullitt, 1968 Ford Mustang GT Fastback with Steve McQueen Figure | Ford | 1:43 | GL-143-86433 | https://modelmatic.uk/products/1-43-bullitt-1968-ford-mustang-gt-fastback-with-steve-mcqueen-figure |
| 86529 | Greenlight | Christine, 1958 Plymouth Fury | Plymouth | 1:43 | GL-143-86529 | https://modelmatic.uk/products/1-43-christine-1958-plymouth-fury |
| 86097 | Greenlight | Bigfoot #1 The Original Monster Truck, 1974 Ford F-250 Monster Truck | Ford | 1:43 | GL-143-86097 | https://modelmatic.uk/products/1-43-bigfoot-1-the-original-monster-truck-1974-ford-f-250-monster-truck |
| 86513 | Greenlight | Smokey and the Bandit, 1977 Pontiac Firebird Trans Am | Pontiac | 1:43 | GL-143-86513 | https://modelmatic.uk/products/1-43-smokey-and-the-bandit-1977-pontiac-firebird-trans-am |
| 86517 | Greenlight | The A-Team, 1984 Chevrolet Corvette C4 | Chevrolet | 1:43 | GL-143-86517 | https://modelmatic.uk/products/1-43-the-a-team-1984-chevrolet-corvette-c4 |
| 19021 | Greenlight | Supernatural, 1967 Chevrolet Impala Sport Sedan with Sam and Dean Figures | Chevrolet | 1:18 | GL-118-19021 | https://modelmatic.uk/products/1-18-supernatural-1967-chevrolet-impala-sport-sedan-with-sam-and-dean-figures |

## 2026-12-12 22:15 (UK)

### What Round 2's shop (autoworldstore.com) shows

- The shop lists current stock only: 129 Johnny Lightning and 133 Auto World single-item products out of 1,679 products.
- It does print a per-car item number on multi-car releases, as release plus a short name: JLMC030camaro13yellow, JLPK025csrA, JLPK025importA. All 33 such numbers were already on the site (they are where the site's composite codes come from).
- Single releases carry the release code with a version letter: JLSP277A, JLSP279B, AWSS and AWSP codes. Pre-orders carry a case quantity in the code: AWSP221/24A, AWSP221/24B.
- It does not cover the older releases Modelmatic stocks, so the 1,035 Johnny Lightning and 507 Auto World listings in needs_code.csv have no Round 2 number. Nothing was done with them.

### Matchbox on Mattel's own sites

- The feeds on file held no Matchbox, so Mattel's shops were read directly: shop.mattel.com (Matchbox collection, 44 item numbers) and creations.mattel.com (35 Matchbox products).
- Mattel Creations: 28 collector cars were already on the site. One new car with code, name and scale: JNM20. Added.
- shop.mattel.com sells playsets, multipacks and assortments, not single cars. None added; they are in needs_code.csv, as are JNM21 (a diorama) and HCC07 (4-pack, no scale stated).

### Push

- Commit: 2a96783940c356a9141b036ce5d928a6b6d8af68
- Patched on top of: p/app-3b2b325570f5.js
- New bundle: p/app-e406e84cc35d.js
- Catalogue rows: 85,467 to 85,480 (13 added)
- Detail slots: 13 blank slots appended to p/d/341.json (217 to 230). DETAIL_VER 96a28b451ff3 to 48452911807b.
- Photos added: none
- catalogue_publish.txt: 13 lines appended
- Supabase backup note: handover/backups/catalogue_releases_2026-12-12_2211_before_round2_mattel_rows.json
- Supabase: 13 rows inserted at 22:11, none skipped; table 85,647 to 85,660. Fingerprint of code and marque matches the bundle (52b53525e274ba6155f2be21705b7651).
- Record source: research-official, the value the existing maker-sourced rows of these three brands carry.
- Codes exactly as the maker's shop shows them. Name check against existing rows of the same brand and scale: no match.
- Local check (1280 px and 390 px): no page errors, same five signed-out console lines, overall count 84,515 to 84,528 (+13), new codes found by search.

| Code | Brand | Name | Marque | Scale | Released | Source URL |
|---|---|---|---|---|---|---|
| AW298 | Auto World | Auto World 1979 Dodge D100 Stepside Warlock II | Dodge | 1:18 | yes | https://autoworldstore.com/products/auto-world-1979-dodge-d100-stepside-warlock-ii-1-18-scale-diecast |
| AW272 | Auto World | Auto World 1957 Plymouth Fury | Plymouth | 1:18 | yes | https://autoworldstore.com/products/auto-world-1957-plymouth-fury-1-18-scale-diecast |
| JLSP277A | Johnny Lightning | Johnny Lightning 2022 Release 3 American Heroes Version A (2-Pack) | Other | 1:64 | yes | https://autoworldstore.com/products/johnny-lightning-2022-release-3-american-heroes-version-a-2-pack-1-64-scale-diecast |
| JLSP277B | Johnny Lightning | Johnny Lightning 2022 Release 3 American Heroes Version B (2-Pack) | Other | 1:64 | yes | https://autoworldstore.com/products/johnny-lightning-2022-release-3-american-heroes-version-b-2-pack-1-64-scale-diecast |
| JLSP189B | Johnny Lightning | Johnny Lightning Classic Gold 2012 Chevrolet Corvette Z06 (Velocity Yellow w/ Black Stripes) | Chevrolet | 1:64 | yes | https://autoworldstore.com/products/johnny-lightning-classic-gold-2012-chevrolet-corvette-z06-velocity-yellow-w-black-stripes-1-64-scale-diecast |
| JLSP279A | Johnny Lightning | Johnny Lightning Classic Gold 2005 Chevrolet SSR (Bermuda Blue w/White SS Stripes) | Chevrolet | 1:64 | yes | https://autoworldstore.com/products/johnny-lightning-classic-gold-2005-chevrolet-ssr-bermuda-blue-w-black-ss-stripes-1-64-scale-diecast |
| JLSP279B | Johnny Lightning | Johnny Lightning Classic Gold 2005 Chevrolet SSR (Torch Red w/White SS Stripes) | Chevrolet | 1:64 | yes | https://autoworldstore.com/products/johnny-lightning-classic-gold-2005-chevrolet-ssr-torch-red-w-white-ss-stripes-1-64-scale-diecast |
| AWN068 | Auto World | Auto World NHRA 2026 Leah Pruett Dodge Top Fuel Dragster | Dodge | 1:24 | no | https://autoworldstore.com/products/pre-order-auto-world-nhra-2026-leah-pruett-dodge-top-fuel-dragster-1-24-scale-diecast-due-december-2026 |
| JLSP433 | Johnny Lightning | Johnny Lightning Hobby Exclusive 2002 Subaru WRX "Evelyn" Twisted Metal in Collector Box | Subaru | 1:64 | yes | https://autoworldstore.com/products/pre-order-johnny-lightning-hobby-exclusive-2002-subaru-wrx-evelyn-twisted-metal-in-collector-box-1-64-scale-diecast-due-november-2026 |
| AWN063 | Auto World | Auto World NHRA 2026 Josh Hart Speedmaster Top Fuel Dragster | Other | 1:24 | yes | https://autoworldstore.com/products/pre-order-auto-world-nhra-2026-josh-hart-speedmaster-top-fuel-dragster-1-24-scale-diecast-due-november-2026 |
| AWN061 | Auto World | Auto World NHRA 2025 Jack Beckman (BlueDef) Chevy Camaro Funny Car | Chevrolet | 1:24 | yes | https://autoworldstore.com/products/pre-order-auto-world-nhra-2025-jack-beckman-tbd-chevy-camaro-funny-car-1-24-scale-diecast-due-november-2026-copy |
| AWN056 | Auto World | Auto World NHRA 2026 Ron Capps Napa Toyota Supra Funny Car | Toyota | 1:24 | yes | https://autoworldstore.com/products/pre-order-auto-world-nhra-2026-ron-capps-napa-toyota-supra-funny-car-1-24-scale-diecast-due-november-2026 |
| JNM20 | Matchbox | Matchbox The Movie 1969 Chevrolet Camaro RS/SS Prop Car Replica | Chevrolet | 1:64 | yes | https://creations.mattel.com/products/matchbox-the-movie-1969-chevrolet-camaro-rsss-prop-car-replica-jnm20 |

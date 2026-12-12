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

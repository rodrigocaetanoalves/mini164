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

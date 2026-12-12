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

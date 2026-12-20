# Price shops added from Rodrigo's list, 20 December 2026 (Claude)

Rodrigo sent a list of about 100 shops on 20 Dec and asked for them as price sources ("get as much as you can").
Each was checked once, politely: robots.txt first, then whether the shop publishes a public product list
(Shopify /products.json or the WooCommerce Store API), and its own currency and country from /meta.json.
A trial read of every Shopify shop (two seconds between requests) then counted how many of our cars it sells.

## Added to tools/refresh_prices.py (read twice a day by the existing job)

Cars in stock found on the trial read, before and after the name check (tools/new_shop_check.py):

| Shop | Country | Currency | In stock, ours | Not written by the name check |
|---|---|---|---|---|
| RM Toys | GB | GBP | 2,090 | 4 |
| Oxford Diecast (maker's own shop) | GB | GBP | 1,708 | 4 |
| Superfast Diecast | GB | GBP | 722 | 19 |
| J-Car Diecast | US | USD | 458 | 3 |
| Mini Model Shop | GB | GBP | 409 | 6 |
| Phillips Hobbies | GB | GBP | 365 | 38 |
| TTC Diecast | GB | GBP | 349 | 56 |
| 1zu64 | DE | EUR | 193 | 5 |
| Tarmac Works (maker's own shop) | HK | USD | 186 | 1 |
| Treasured Models | HK | HKD | 179 | 4 |
| Rails of Sheffield | GB | GBP | 142 | 0 |
| Car Model Store | GB | GBP | 85 | 0 |
| Bburago (maker's own shop) | IT | EUR | 64 | 0 |
| Auto World Store (maker's own shop) | US | USD | 46 | 0 |
| Awesome Diecast | US | USD | 14 | 5 |
| Mattel Creations | US | USD | 6 | 2 |

The name check exists because these shops use their own stock numbers, and plain numbers such as 5008 or 76304
are also another maker's code here (Modelscene traffic cones, LEGO sets, Britains tractors). A row is written only
when the shop's listing names the same car and the maker. RM Toys and Rails of Sheffield list more than Shopify's
25,000-product page limit, so only the first 25,000 are read for now.

## Not added, and why

- Shopify, but 0 or 1 of our cars: Maqio, HW Models, X Scale Model Store, Bumble and Twig, Pezzas Trains.
  Diecast Model Store returned an empty product list.
- WooCommerce: Little Bolide (its list times out page after page, so it would slow the whole job) and Looksmart
  (none of our cars in stock). The other four were added, see below.
- Blocked automated requests (403 or a bot wall): AmiAmi, 1999.co.jp, Hamleys, Smyths, The Toy Shop, Toyville,
  RC Mart, Hobbydigi, Loisir et Miniature, Miniatures Minichamps, Scalefarm. Gadsby's stays on its manual list.
- No public product list (ordinary web shops; would need the page reader, shop by shop): CK Modelcars, Raceland,
  ModelCarWorld, HLJ, Plaza Japan, Replicarz, Diecast Direct, Wonderland, Modelstore, Minichamps, Norev, Solido,
  Corgi, GT Spirit, Otto, Tiny, Mini GT, Pop Race, Inno, Kyosho and the rest of the list.
- Marketplaces and second-hand sites are not read by rule: Amazon, Rakuten, Mandarake, Suruga-ya.
- Did not answer at all from here: Buckie Model Centre, Kleiss, Modelsshop.eu, Ignition Model, Mini-car.jp,
  Laudo Racing, Carmodelz, Automodelli, Diecastalk.

## Added later on 20 Dec: WooCommerce shops (tools/woo_reader.py, public Store API, same rules)

| Shop | Country | Currency | In stock, ours | Not written by the name check |
|---|---|---|---|---|
| Model Universe | GB | GBP | 947 | 7 |
| Modelcars24 | DE | EUR | 329 | 8 |
| Premium Modelcars | DE | EUR | 446 | 388 (its own plain-number stock codes) |
| Darlington Diecast | GB | GBP | 9 | 0 |

## Added later on 20 Dec: shops read through their own sitemap (tools/sitemap_reader.py)

These have no product feed. Their sitemap (named in robots.txt) lists every product page; only the pages whose web
address carries one of our codes are read, for the shop's own published price and stock. Read side by side, one thread
per shop, two seconds between requests to each shop, a daily cap per shop. Trial read of about 80 pages each:

| Shop | Country | Currency | Our codes in its addresses | In stock on the trial | Passed the name check |
|---|---|---|---|---|---|
| Corgi (maker's own shop) | GB | GBP | 342 | 24 of 82 | 24 |
| Modelstore | GB | GBP | 217 | 43 of 87 | 35 |
| FMB | DE | EUR | 502 | 50 of 85 | 27 |
| 3000toys | US | USD | 1,446 | 54 of 88 | 43 |

Expected in daily use: roughly 1,000 priced cars across the four. Tried and left out: Norev (its own five-digit
numbers clash with other makers' codes, nothing passed the name check); Solido and GTS (no price on their pages);
Anticsonline, Raceland, Modellauto18, Tacot and CK Modelcars (their addresses carry their own product numbers, or no
price in the page data; each would need its own reader). Minichamps' own shop lists about 25,000 of our codes, too many
pages to read each day this way; it needs a list-page reader.

## Second list from Rodrigo (20 Dec 2026, evening): 69 more shops

Rodrigo sent about 400 more shop addresses. 246 not already tried were checked (robots.txt, then a public Shopify or
WooCommerce product list). 102 had one; each was given a trial read and the name check. Added: every shop with 20 or
more of our cars in stock after the name check, priced in a currency the ECB publishes. That is 50 Shopify shops
(6 in pounds, 44 converted) and 19 WooCommerce shops, about 36,000 in-stock listings on the trial read. Biggest:
SD Modelcar (RO), Model Car Planet (LT), Canadian Die Cast, Grand Prix Models, NyeModelbiler (DK), Anthony's
Diecasts (AU), Nice Car Collection (CA), Diecast64 (GR), Modelltoys-Austria, Constellation Hobbies (NZ),
Crazy 4 Diecasts (IN), Dazsmodels, Model Tech Hobbies (ZA).

Not added: shops priced in dirhams, Colombian or Chilean pesos, soles or Taiwan dollars (no ECB rate); shops with
fewer than 20 of our cars in stock; whole 25,000-product lists for a handful of cars (Jix Hobbies, Japan Figure, TMC);
KJB Models (sells second-hand stock alongside new); shops that block automated requests or have no product list.

To keep the twice-daily job short, every Shopify shop's list is now fetched side by side first (16 at a time, each shop
still two seconds between its own requests) into a cache for that run, then the shops are judged one by one as before.

Correction (20 Dec, late): commit e1286c3 went out without the shop lists themselves. The 69 shops of the second list
and the side-by-side fetch were only in the trial copy, so the 19:13 run read the earlier 50-odd shops (it finished
fine at 23:07: 50 shops fresh, 21,963 priced rows, Daily Diecast back to 1,532 products). They are added now.

Rotation (Rodrigo, 20 Dec: "100 shops on Monday, 100 Tuesday and on"): every shop belongs to one of
PRICE_ROTATE_DAYS groups (default 2), dealt out in turn within each kind of reader so each day gets a fair share of
the slow ones (KidBX, the sitemap and WooCommerce shops). A run reads only today's group; the other shops keep their
last entry and their own "checked" date, and their listing titles stay in shop_titles.json. PRICE_ROTATE_DAYS=1
reads every shop. Safety net: the slow readers run inside PRICE_BUDGET_MIN (default 255) minutes; a reader still
going then is cut short, the shops it finished keep today's prices and the run still saves, instead of being
stopped at 300 minutes with nothing saved. Trial on 20 Dec: 60 of 120 shops read, the budget cut a reader short,
the file was written and no shop or title list was lost.

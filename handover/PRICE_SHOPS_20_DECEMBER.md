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

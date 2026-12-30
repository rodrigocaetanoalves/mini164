#!/usr/bin/env python3
"""Refresh the Where to buy prices into p/prices.json.

Reads each retailer's public Shopify product list (/products.json, 250 a page, one request
a second, an honest User-Agent) and writes what is in stock now, and at what price.

  python3 tools/refresh_prices.py --catalogue catalogue_publish.txt \
      --seed tools/price_seed.json --prev p/prices.json --out p/prices.json

Rules, in order of importance:
  * Never invent a price. A price is written only when the shop's own list shows the
    product available, as a number, in pounds. Anything else is recorded as "out" with no
    price, and the page shows the shop without a price. No shop is dropped.
  * A shop whose crawl fails, comes back short or returns the wrong currency is written
    as ok:false and the page keeps what it had. It never replaces good rows with nothing.
  * Pre-orders are never written as in stock.
  * Shops behind a bot challenge (Gadsby's) or without a product list (Minicar Specials) are not
    fetched. They are listed with ok:false and the reason, unless the shop's own in-stock list has been
    dropped in tools/manual_prices/ by hand (Gadsby's, from 18 Dec 2026; see tools/manual_prices.py).
  * Shops that price in another currency (1-64 Specialist in euros, Mobile Garage HK in US dollars)
    are read in the shop's own currency, which is asked for with Shopify's public currency
    parameter, and converted to pounds with the European Central Bank reference rate for the day
    (api.frankfurter.dev). Each converted row keeps the original amount, the currency, the rate and
    the rate date. If the rate cannot be read, nothing is converted.
Each shop's robots.txt is read first and /products.json is only read when it allows it (and the
shop's Crawl-delay is kept). Requests to one shop are at least two seconds apart, one at a time.
The product title and SKU of every row written are also saved to --titles-out (p/shop_titles.json),
which the nightly price capture stores in market_observations.title. Products with no catalogue
code in their SKU, barcode field or title are skipped and counted, never guessed.
Standard library only, so the GitHub Action needs no install step.
"""
import argparse, datetime, json, os, re, signal, sys, tempfile, time, urllib.error, urllib.request
_T0 = time.time()
OUT_OF_TIME = [False]
SKIP_TODAY = set()   # shops left for another day by the rotation (see rotate_shops)


class _OutOfTime(BaseException):   # not caught by the readers' own "except Exception"
    pass


def _out_of_time(signum, frame):
    raise _OutOfTime()

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
# >>> LD-109 brand matcher hook (15 Dec 2026): all the logic is in tools/brand_matcher.py
try:
    import brand_matcher
except ImportError:
    brand_matcher = None
# <<< LD-109
try:   # links and prices of retired catalogue numbers go to the kept number
    import retired_codes
except Exception as _e:
    retired_codes = None
    print("RETIRED NUMBERS: not moved, tools/retired_codes.py cannot be read (%s)" % _e)
import shop_robots
import listing_tags
import shop_code_rules   # 28 Dec 2026: maker codes written the shop's way (prefix, spelling, punctuation, old number, title)
import deposit_guard   # 22 Dec 2026: deposits, bookings and pre-order reservations are never a price
import manual_prices   # 18 Dec 2026: shop lists sent by hand (Gadsby's)
# >>> shops from Rodrigo's list (20 Dec 2026): every row from these shops must name the same car
import new_shop_check
NAME_CHECKED = {"RM Toys", "Oxford Diecast", "Superfast Diecast", "Mini Model Shop", "Phillips Hobbies", "TTC Diecast",
                "Rails of Sheffield", "Car Model Store", "1zu64", "Bburago", "Treasured Models", "Tarmac Works",
                "Auto World Store", "J-Car Diecast", "Awesome Diecast", "Mattel Creations",
                "Model Universe", "Darlington Diecast", "Modelcars24", "Premium Modelcars",
                "Corgi", "Modelstore", "FMB", "3000toys", "Rainbow Railways"}
OWN_MAKER_SHOP = {"Oxford Diecast", "Bburago", "Tarmac Works", "Auto World Store", "Mattel Creations", "Corgi", "Kaido House", "NZG"}
SECOND_LIST = ["Anthony's Diecasts", "Apex Diecast", "Auta164", "Automania India", "Automodels Indonesia", "Baebe-Shop", "Bburago Portugal", "Big Boy Studio UK", "Black Ice Diecast", "Blue and Yellow Diecast", "Borgese Idea", "Bran's Diecast", "Canadian Die Cast", "CarChamp", "Cars N Cards", "Constellation Hobbies", "Crazy 4 Diecasts", "Dazsmodels", "DieCastUSA", "Diecast Culture", "Diecast Kings SA", "Diecast Silk Road", "Diecast Toyz Australia", "Diecast64", "Downskale", "Earthlets", "Exclusive Hobbyshop", "Fire Fly Hobbies", "Flipn Diecast", "Frankton Model Shop", "GT Hobby Store", "Grand Prix Models", "Hobby Cars", "Horizon Diecast", "Hot Match Collectables", "Hot Wheels Spain", "House of Cars Virginia", "House of Diecast Cars", "JDM Diecast Models", "Jans Modellbiler", "Kaido House", "Kollectibles", "Lot57 Diecast Shop", "Maya Toys", "Miniaturas.pt", "Miniature Collectables", "Miskha Garage", "Model Car Planet", "Model Cars For Africa", "Model Tech Hobbies", "ModelKit", "Modelltoys-Austria", "Motoredge", "NZG", "Nice Car Collection", "NyeModelbiler", "SD Modelcar", "Schaal Model Shop", "Speed64", "Star Garage", "Tokyo Station", "Torque Tribe", "Toy Collectors India", "Toy Space", "ToyTown Longford", "Toycra", "Toys in Fabula", "Turbo Diecast", "iModels"]
NAME_CHECKED |= set(SECOND_LIST)
BRAZIL_SHOPS = ["MG Minis", "Universo Hot Wheels", "KaidoHouse Brasil", "MF Minis", "Max's Garagem",
                "Paulo da Venda", "City Diecast", "Colibri Toys"]
NAME_CHECKED |= set(BRAZIL_SHOPS)
# <<< shops from Rodrigo's list
# >>> Indian shops (23 Dec 2026): Where to buy for collectors in India
INDIA_SHOPS = ["Hobby Toys", "Notatoy", "DiecastYard", "Jaiman Toys", "Kidsinfy", "Kinder Logs",
               "Fatcat Collectibles", "PlayFolio", "303 Exclusive Diecasts", "Shopveroo", "Tooney Wheels",
               "OGMini", "Karz and Dolls"]
NAME_CHECKED |= set(INDIA_SHOPS)
# <<< Indian shops

UA = {"User-Agent": "myMINI164-price-check (+https://mymini164.com; support@mymini164.com)",
      "Accept": "application/json"}
DELAY = 2.0          # seconds between two requests to the same shop (never less)
MAX_PAGES = 100      # pages of 250 products read from one list, at most
TITLE_OF = {}        # (host, handle) -> product title, filled while crawling
TITLES = {}          # shop -> {code: [title, sku]} for the rows written
DESC_FLAGS = {}      # (host, handle) -> what the shop's description says: opened, damaged, bundle
DEPOSIT_SKIPPED = {} # handle -> listing or variants, what the deposit guard skipped in the shop being read
STATS = {}           # shop -> {"products": n, "matched": n, "unmatched": n}
ROBOTS = {}          # host -> robots.txt text
# shop name on the site -> host
SHOPS = {
    "Modelmatic": "modelmatic.uk",
    "Jadlam": ("www.jadlamracingmodels.com", ["minigt", "kaido-house-minigt", "minigt-ayrton-senna-collection", "pop-race", "1-64-diecast"]),
    "AGR Models": "agrmodels.uk",
    "Diecast Model Centre": "diecastmodelcentre.co.uk",
    "KRW Models": "krwmodels.uk",
    "Mini Toy Sensei": "minitoysensei.co.uk",
    "PK Diecast": "pkdiecast.com",
    "Spider-Lily Toys": "spiderlilytoys.co.uk",
    # >>> shops from Rodrigo's list (20 Dec 2026, Claude, Rodrigo asked for them on 20 Dec). Shopify public
    # products.json, robots.txt allows it, prices in pounds. Every row is name-checked (tools/new_shop_check.py).
    # Not added (no Shopify or WooCommerce list, a bot wall, or 0 to 1 cars of ours): see handover/PRICE_SHOPS_20_DECEMBER.md.
    "RM Toys": "rmtoys.co.uk",
    "Oxford Diecast": "oxforddiecast.co.uk",
    "Superfast Diecast": "superfastdiecast.co.uk",
    "Mini Model Shop": "minimodelshop.com",
    "Phillips Hobbies": "phillipshobbies.co.uk",
    "TTC Diecast": "ttcdiecast.com",
    "Rails of Sheffield": "railsofsheffield.com",
    "Car Model Store": "carmodelstore.co.uk",
    # <<< shops from Rodrigo's list
    # >>> second list from Rodrigo (20 Dec 2026, evening): Shopify, pounds, trial read and name check passed (20+ cars in stock)
    "Grand Prix Models": "grandprixmodels.com",
    "Big Boy Studio UK": "bigboystudiouk.co.uk",
    "Bran's Diecast": "bransdiecast.com",
    "JDM Diecast Models": "jdmdiecastmodels.co.uk",
    "Earthlets": "earthlets.com",
    "Hobby Cars": "hobbycars.co.uk",
    # <<< second list
}
# shop name -> ISO 3166 alpha-2 country of the shop, checked against each shop's own site
# (contact page or /meta.json). The app groups Where to buy by this. Never used to hide a shop.
SHOP_COUNTRY = {
    "Modelmatic": "GB", "Jadlam": "GB", "AGR Models": "GB", "Diecast Model Centre": "GB",
    "KRW Models": "GB", "Mini Toy Sensei": "GB", "PK Diecast": "GB", "Spider-Lily Toys": "GB",
    "Mach Run": "GB", "Gadsby's": "GB", "Minicar Specials": "GB",
    "1-64 Specialist": "IT", "Mobile Garage HK": "HK", "Driven By": "HK",
    "Hobbyco": "AU",
    "The Model Car Shop": "MY", "Scale Arts": "IN", "Hobby Shoppy": "IN",
    # >>> LD-111 product page shops (15 Dec 2026, Rodrigo approved 17:40 UK)
    "KidBox": "JP", "Minicar FS": "JP", "Romu Romu": "JP", "Modellautos Dresden": "DE",
    # <<< LD-111
    # >>> LD-113 (15 Dec 2026, Rodrigo approved 19:55 UK): KidBX, Berlin. Not the Japanese KidBox.
    "KidBX": "DE",
    # <<< LD-113
    # >>> shops from Rodrigo's list (20 Dec 2026), from each shop's own /meta.json
    "RM Toys": "GB", "Oxford Diecast": "GB", "Superfast Diecast": "GB", "Mini Model Shop": "GB", "Phillips Hobbies": "GB",
    "TTC Diecast": "GB", "Rails of Sheffield": "GB", "Car Model Store": "GB",
    "1zu64": "DE", "Bburago": "IT", "Treasured Models": "HK", "Tarmac Works": "HK", "Auto World Store": "US",
    "J-Car Diecast": "US", "Awesome Diecast": "US", "Mattel Creations": "US",
    "Model Universe": "GB", "Darlington Diecast": "GB", "Modelcars24": "DE", "Premium Modelcars": "DE",
    "Corgi": "GB", "Modelstore": "GB", "FMB": "DE", "3000toys": "US",
    # second list from Rodrigo (20 Dec 2026, evening), from each shop's own /meta.json or its web address
    "SD Modelcar": "RO", "Model Car Planet": "LT", "Canadian Die Cast": "CA", "Grand Prix Models": "GB", "NyeModelbiler": "DK",
    "Anthony's Diecasts": "AU", "Nice Car Collection": "CA", "Diecast64": "GR", "Modelltoys-Austria": "AT", "Constellation Hobbies": "NZ",
    "Crazy 4 Diecasts": "IN", "Dazsmodels": "GB", "Model Tech Hobbies": "ZA", "Flipn Diecast": "CA", "Black Ice Diecast": "NZ",
    "GT Hobby Store": "US", "Schaal Model Shop": "NL", "Toys in Fabula": "IT", "Borgese Idea": "IT", "Big Boy Studio UK": "GB",
    "Diecast Toyz Australia": "AU", "ModelKit": "PT", "Tokyo Station": "CA", "DieCastUSA": "US", "Exclusive Hobbyshop": "BE",
    "Frankton Model Shop": "NZ", "Bran's Diecast": "GB", "Downskale": "US", "Automania India": "IN", "House of Cars Virginia": "US",
    "Star Garage": "ES", "Blue and Yellow Diecast": "PH", "Auta164": "PL", "Horizon Diecast": "CA", "Cars N Cards": "CA",
    "Diecast Silk Road": "IN", "JDM Diecast Models": "GB", "Toy Space": "SG", "Motoredge": "MX", "Lot57 Diecast Shop": "US",
    "Automodels Indonesia": "ID", "Speed64": "US", "Hot Wheels Spain": "ES", "Diecast Kings SA": "ZA", "Earthlets": "GB",
    "Turbo Diecast": "CA", "Model Cars For Africa": "ZA", "Baebe-Shop": "IN", "Fire Fly Hobbies": "ZA", "iModels": "PL",
    "Kollectibles": "IN", "Kaido House": "US", "Hot Match Collectables": "AU", "CarChamp": "NL", "Miniature Collectables": "AU",
    "ToyTown Longford": "IE", "Bburago Portugal": "PT", "Torque Tribe": "IN", "Toy Collectors India": "IN", "Miskha Garage": "ES",
    "Jans Modellbiler": "NO", "Diecast Culture": "AU", "NZG": "DE", "Toycra": "IN", "House of Diecast Cars": "US",
    "Maya Toys": "IN", "Hobby Cars": "GB", "Miniaturas.pt": "PT", "Apex Diecast": "CA",
    "Rainbow Railways": "GB",
    # <<< shops from Rodrigo's list
    # >>> LD-111 page-only shops (16 Dec 2026, Rodrigo approved 13:34 UK)
    "Daily Diecast": "SG", "DreamDiecast": "IN", "1isto64": "IN",
    "O Mundo das Minis": "BR", "Artminis": "BR", "Star Hobby": "JP",
    # >>> Brazilian shops (23 Dec 2026)
    "MG Minis": "BR", "Universo Hot Wheels": "BR", "KaidoHouse Brasil": "BR", "MF Minis": "BR",
    "Max's Garagem": "BR", "Paulo da Venda": "BR", "City Diecast": "BR", "Colibri Toys": "BR",
    # <<< Brazilian shops
    # <<< LD-111 page-only shops
    # >>> Indian shops (23 Dec 2026)
    "Hobby Toys": "IN", "Notatoy": "IN", "DiecastYard": "IN", "Jaiman Toys": "IN", "Kidsinfy": "IN",
    "Kinder Logs": "IN", "Fatcat Collectibles": "IN", "PlayFolio": "IN", "303 Exclusive Diecasts": "IN",
    "Shopveroo": "IN", "Tooney Wheels": "IN", "OGMini": "IN", "Karz and Dolls": "IN",
    # <<< Indian shops
}
NOT_FETCHED = {
    "Gadsby's": "the shop answers automated requests with a bot challenge, so it is not checked",
    "Minicar Specials": "the shop has no product list to read, so it is not checked",
}
# shop -> (host, the shop's own currency). Mobile Garage HK prices in US dollars (its meta.json
# says USD), not Hong Kong dollars.
FX_SHOPS = {
    "1-64 Specialist": ("www.1-64specialist.com", "EUR"),
    "Mobile Garage HK": ("www.mobilegaragehk.com", "USD"),
    # >>> world shops (15 Dec 2026, Rodrigo approved 12:18): Driven By (HK, HKD) and Hobbyco (AU, AUD).
    # Hobbyco's whole list is over Shopify's 100 page limit, so only its Diecast Models collection is read.
    # A third entry names the collections to read. MJ Toys is not added: its public prices are trade prices.
    "Driven By": ("drivenby.co", "HKD"),
    "Hobbyco": ("www.hobbyco.com.au", "AUD", ["diecast-models"]),
    # <<< world shops
    # >>> asia shops (15 Dec 2026, Rodrigo approved 17:40): The Model Car Shop (MY, MYR), Scale Arts (IN, INR)
    # and Hobby Shoppy (IN, INR). Shopify public products.json, whole list. Network Shuttle, GTZ Diecast,
    # Diecast Grail and MG Minis were not approved on 15 Dec. MG Minis is read from 23 Dec by the WooCommerce reader.
    "The Model Car Shop": ("themodelcarshop.co", "MYR"),
    "Scale Arts": ("scalearts.in", "INR"),
    "Hobby Shoppy": ("www.hobbyshoppy.in", "INR"),
    # <<< asia shops
    # >>> shops from Rodrigo's list (20 Dec 2026): Shopify public products.json in the shop's own currency
    "1zu64": ("einszu64.de", "EUR"),
    "Bburago": ("bburago.com", "EUR"),
    "Treasured Models": ("treasuredmodels.com", "HKD"),
    "Tarmac Works": ("www.tarmacworks.com", "USD"),
    "Auto World Store": ("autoworldstore.com", "USD"),
    "J-Car Diecast": ("jcardiecast.com", "USD"),
    "Awesome Diecast": ("awesomediecast.com", "USD"),
    "Mattel Creations": ("creations.mattel.com", "USD"),
    # <<< shops from Rodrigo's list
    # >>> second list from Rodrigo (20 Dec 2026, evening): Shopify in the shop's own currency (ECB rate), 20+ cars in stock on trial
    "SD Modelcar": ("sd-modelcar.ro", "RON"),
    "Model Car Planet": ("modelcarplanet.com", "EUR"),
    "Canadian Die Cast": ("canadiandiecast.com", "CAD"),
    "NyeModelbiler": ("nyemodelbiler.dk", "DKK"),
    "Anthony's Diecasts": ("anthonysdiecasts.com.au", "AUD"),
    "Nice Car Collection": ("nicecardiecast.com", "CAD"),
    "Constellation Hobbies": ("www.constellationhobbies.co.nz", "NZD"),
    "Flipn Diecast": ("flipndiecast.com", "CAD"),
    "Black Ice Diecast": ("blackicediecast.com", "NZD"),
    "GT Hobby Store": ("gthobbystore.us", "USD"),
    "Borgese Idea": ("borgeseidea.com", "EUR"),
    "Diecast Toyz Australia": ("diecasttoyz.com.au", "AUD"),
    "ModelKit": ("modelkit.pt", "EUR"),
    "Tokyo Station": ("tokyo-station.ca", "CAD"),
    "DieCastUSA": ("diecastusa.com", "USD"),
    "Exclusive Hobbyshop": ("exclusive-hobbyshop.be", "EUR"),
    "Frankton Model Shop": ("franktonmodels.co.nz", "NZD"),
    "Downskale": ("downskale.com", "USD"),
    "House of Cars Virginia": ("houseofcarsvirginia.com", "USD"),
    "Star Garage": ("stargarageweb.es", "EUR"),
    "Blue and Yellow Diecast": ("www.blueandyellowtoys.com", "PHP"),
    "Horizon Diecast": ("horizondiecast.com", "CAD"),
    "Cars N Cards": ("carsncards.com", "CAD"),
    "Diecast Silk Road": ("diecastsilkroad.com", "INR"),
    "Toy Space": ("toyspace.com.sg", "SGD"),
    "Lot57 Diecast Shop": ("lot57suppliesdiecastshop.com", "USD"),
    "Automodels Indonesia": ("automodels-id.com", "IDR"),
    "Speed64": ("speed64.com", "USD"),
    "Diecast Kings SA": ("diecastkings.co.za", "ZAR"),
    "Turbo Diecast": ("turbodiecast.ca", "CAD"),
    "Kollectibles": ("kollectibles.in", "INR"),
    "Kaido House": ("kaidohouse.com", "USD"),
    "Hot Match Collectables": ("hotmatchcollectables.com", "AUD"),
    "Miniature Collectables": ("miniaturecollectables.au", "AUD"),
    "ToyTown Longford": ("toytown.ie", "EUR"),
    "Torque Tribe": ("torquetribe.in", "INR"),
    "Toy Collectors India": ("toycollectorsindia.com", "INR"),
    "Miskha Garage": ("miskhagarage.es", "EUR"),
    "Diecast Culture": ("diecastculture.store", "AUD"),
    "NZG": ("nzg.de", "EUR"),
    "Toycra": ("toycra.com", "INR"),
    "House of Diecast Cars": ("houseofcars.toys", "USD"),
    "Miniaturas.pt": ("miniaturas.pt", "EUR"),
    "Apex Diecast": ("apexdiecast.ca", "CAD"),
    # <<< second list
    # >>> Indian shops (23 Dec 2026): Shopify public products.json, INR, robots.txt allows the list
    "Hobby Toys": ("www.hobbytoys.co", "INR"),
    "Notatoy": ("www.notatoy.in", "INR"),
    "DiecastYard": ("diecastyard.in", "INR"),
    "Jaiman Toys": ("jaimantoys.com", "INR"),
    "Kidsinfy": ("kidsinfy.in", "INR"),
    "Kinder Logs": ("kinderlogs.in", "INR"),
    "Fatcat Collectibles": ("fatcatcollectibles.in", "INR"),
    "PlayFolio": ("playfolio.in", "INR"),
    "303 Exclusive Diecasts": ("www.303diecastshop.in", "INR"),
    # <<< Indian shops
}
# >>> global shops (25 Dec 2026): from Dev 3's handover/global_diecast_shops list. Each was trial read with this
# reader first; only shops with 50 or more catalogue cars in stock after the name check are here.
# Trial table: handover/PRICE_SHOPS_GLOBAL_20261225.md. Shopify shops; the WooCommerce ones are in woo_reader.py.
GLOBAL_SHOPS_25DEC = {
    "All Gassed Up Diecast": ("allgassedupdiecast.com", "AUD", "AU"),
    "Banba Toys": ("banbatoys.ie", "EUR", "IE"),
    "Big Boy Toys": ("bigboytoysus.com", "USD", "US"),
    "CarBro MC": ("carbromc.com", "CAD", "CA"),
    "Carolinas Diecast": ("carolinasdiecast.com", "USD", "US"),
    "DP Die Cast Store": ("dpdiecaststore.com", "USD", "US"),
    "Dazas Diecast": ("dazasdiecast.co.nz", "NZD", "NZ"),
    "Diecast Toyz SG": ("diecasttoyzsg.com", "SGD", "SG"),
    "Diecastmanshop": ("diecastmanshop.com", "USD", "US"),
    "Foundry Diecast": ("foundrydiecast.com", "USD", "US"),
    "GP Models": ("gpmodels.co.za", "ZAR", "ZA"),
    "Hanz Driven": ("hanzdriven.com", "CAD", "CA"),
    "Hobbiestock Collectibles": ("hobbiestock.com", "PHP", "PH"),
    "House of Cars Singapore": ("houseofcars-singapore.com", "SGD", "SG"),
    "J Toys Hobby": ("j-toys-hobby.com", "USD", "US"),
    "Karson Diecast Co.": ("karsondiecast.com", "USD", "US"),
    "Little Luca's Toys": ("littlelucastoys.com", "AUD", "AU"),
    "Mini Diecast (India)": ("minidiecast.com", "INR", "IN"),
    "Model Cars Canada": ("modelcarscanada.com", "CAD", "CA"),
    "ModelCars.com": ("modelcars.com", "USD", "US"),
    "MyGuy Collectibles": ("myguycollectibles.com", "USD", "US"),
    "Passion Diecast": ("passiondiecast.com", "CAD", "CA"),
    "Racing Model Shop": ("racingmodelshop.com", "CAD", "CA"),
    "Racing Models": ("racingmodels.jp", "JPY", "JP"),
    "Toronto Motorsports": ("tomotorsports.com", "CAD", "CA"),
    "Vroomi": ("vroomimodels.com", "EUR", "CH"),
    "modelcarshop.ch": ("modelcarshop.ch", "CHF", "CH"),
}
for _n, (_h, _c, _cc) in GLOBAL_SHOPS_25DEC.items():
    if _c == "GBP":
        SHOPS[_n] = _h
    else:
        FX_SHOPS[_n] = (_h, _c)
    SHOP_COUNTRY[_n] = _cc
NAME_CHECKED |= set(GLOBAL_SHOPS_25DEC)
GLOBAL_WOO_25DEC = {
    "AutoModelShop.sk": "SK",
    "BT Diecast": "US",
    "Jays Models": "AU",
    "Les Miniatures": "FR",
    "Minicarweb": "FR",
    "Modeleo": "PL",
    "Mudelautod.ee": "EE",
    "Pablo's Diecast Garage": "US",
    "Toy Finder": "ES",
}
SHOP_COUNTRY.update(GLOBAL_WOO_25DEC)
NAME_CHECKED |= set(GLOBAL_WOO_25DEC)
# <<< global shops
RATES_URL = "https://api.frankfurter.dev/v1/latest?base=GBP&symbols=%s"


def fx_rates(currencies):
    """ECB reference rates, units of each currency per pound. -> (date, {cur: rate}) or (None, {})."""
    try:
        d = get(RATES_URL % ",".join(sorted(currencies)))
        rates = {c: float(d["rates"][c]) for c in currencies}
        if all(v > 0 for v in rates.values()):
            return d["date"], rates
    except Exception as e:
        print("rates FAILED", e, file=sys.stderr)
    return None, {}


def to_gbp(amount, rate):
    return round(amount / rate + 1e-9, 2)
TOKEN = re.compile(r"(?<![A-Z0-9])(MGTS|MGTAC|MGT|KHMG)[ -]?(\d{3,5})(?![0-9])", re.I)
PREORDER = re.compile(r"pre[- ]?order", re.I)


def get(url, tries=4):
    last = None
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=45) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            last = "HTTP %s" % e.code
            if e.code in (400, 401, 403, 404, 410):
                break
        except Exception as e:  # network or JSON trouble: wait and try again
            last = type(e).__name__
        time.sleep(2 * (i + 1))
    raise RuntimeError(last or "failed")


def robots_text(host):
    """robots.txt of a shop. Missing (404 or other 4xx) means no rules; a server error or no answer
    means the shop is not read today (RuntimeError)."""
    if host in ROBOTS:
        return ROBOTS[host]
    try:
        with urllib.request.urlopen(urllib.request.Request("https://%s/robots.txt" % host, headers=UA), timeout=45) as r:
            text = r.read(500000).decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        if 400 <= e.code < 500:
            text = ""
        else:
            raise RuntimeError("robots.txt HTTP %s" % e.code)
    except Exception as e:
        raise RuntimeError("robots.txt unreadable (%s)" % type(e).__name__)
    ROBOTS[host] = text
    time.sleep(DELAY)
    return text


def check_robots(host, path):
    """Returns the delay to keep between requests; raises when robots.txt does not allow the path."""
    text = robots_text(host)
    if not shop_robots.allowed(text, path):
        raise RuntimeError("robots.txt does not allow %s" % path)
    return max(DELAY, shop_robots.crawl_delay(text))



def crawl(host, cache=None, collections=None, currency=None):
    """Every published product, 250 a page. A shop too big to walk whole (Jadlam, over
    the 100 page limit) is read through the named collections instead."""
    out, seen = [], set()
    for coll in (collections or [None]):
        base = "https://%s/%sproducts.json" % (host, "collections/%s/" % coll if coll else "")
        delay = check_robots(host, "/%sproducts.json" % ("collections/%s/" % coll if coll else ""))
        tag = "%s%s%s" % (host, "_" + coll if coll else "", "_" + currency if currency else "")
        page = 1
        while page <= MAX_PAGES:
            cf = cache and os.path.join(cache, "%s_%03d.json" % (tag, page))
            if cf and os.path.exists(cf):
                d = json.load(open(cf))
            else:
                try:
                    d = get("%s?limit=250&page=%d%s" % (base, page, "&currency=" + currency if currency else ""))
                except RuntimeError as e:
                    if page > 1 and str(e) == "HTTP 400":
                        break                      # past the last page the shop is willing to give
                    raise
                if cf:
                    json.dump(d, open(cf, "w"))
                time.sleep(delay)
            ps = d.get("products") or []
            if not ps:
                break
            for p in ps:
                if p.get("id") not in seen:
                    seen.add(p.get("id"))
                    out.append(p)
                    TITLE_OF[(host, p.get("handle") or "")] = (p.get("title") or "").strip()
                    fl = listing_tags.desc_flags(p.get("body_html"))
                    if fl:
                        DESC_FLAGS[(host, p.get("handle") or "")] = fl
            page += 1
    deposit_page_check(host, out, cache)
    return out


def _get_html(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA["User-Agent"]}), timeout=45) as r:
        return r.read(3_000_000).decode("utf-8", "replace")


def deposit_page_check(host, products, cache=None):
    """Deposit guard rule 6 (22 Dec 2026). Only for a shop that sells deposits: an available single-variant
    listing that the feed does not settle, priced under the shop's median, has its product page read. When the
    page shows the deposit split and the listed price is the deposit (Diecast Silk Road 99 INR, ModelKit
    "Sinal: 15,00 EUR" with nothing in the feed), the listing is marked so read_product does not price it.
    At most deposit_guard.PAGE_CAP pages a shop, robots.txt first, two seconds or the Crawl-delay apart."""
    try:
        if not deposit_guard.shop_sells_deposits(products):
            return 0
        cands = deposit_guard.page_candidates(products)[:deposit_guard.PAGE_CAP]
    except Exception:
        return 0
    if not cands:
        return 0
    try:
        delay = check_robots(host, "/products/")
    except RuntimeError:
        return 0
    n = 0
    for p in cands:
        h = p.get("handle") or ""
        cf = cache and os.path.join(cache, "deppage_%s_%s.html" % (host, re.sub(r"[^A-Za-z0-9_.-]", "_", h)[:120]))
        page = None
        try:
            if cf and os.path.exists(cf):
                page = open(cf, encoding="utf-8").read()
            else:
                page = _get_html("https://%s/products/%s" % (host, h))
                if cf:
                    open(cf, "w", encoding="utf-8").write(page)
                time.sleep(delay)
        except Exception:
            page = None
        try:
            price = float((p.get("variants") or [{}])[0].get("price"))
        except (TypeError, ValueError):
            price = None
        if page and deposit_guard.page_says_deposit(page, price):
            p["_deposit_page"] = True
            n += 1
    print("  deposit guard: %s, %d product pages checked, %d listed at a deposit" % (host, len(cands), n), file=sys.stderr)
    return n


def norm(code):
    m = re.fullmatch(r"(MGTS|MGTAC|MGT)(\d+)", code)
    return code


def tokens(text, catalogue):
    found = set()
    for pre, num in TOKEN.findall(text or ""):
        pre = pre.upper()
        width = 5 if pre == "MGT" else (3 if pre == "KHMG" else 4)
        c = pre + num.zfill(width)
        if c in catalogue:
            found.add(c)
    return found


def read_product(p):
    """-> (handle, preorder, [(sku, price, available, variant name, variant id)])"""
    title = p.get("title") or ""
    tags = p.get("tags") or []
    if isinstance(tags, str):
        tags = [t.strip() for t in tags.split(",")]
    pre = bool(PREORDER.search(title) or any(PREORDER.search(t) for t in tags) or PREORDER.search(p.get("handle") or ""))
    vs = []
    for v in p.get("variants") or []:
        try:
            price = float(v.get("price"))
        except (TypeError, ValueError):
            price = None
        vs.append(((v.get("sku") or "").strip().upper(), price, bool(v.get("available")),
                   (v.get("title") or "").strip(), v.get("id")))
    # >>> deposit guard (22 Dec 2026): a deposit, booking or pre-order reservation is never written as the price.
    # Deposit variants are marked unavailable; a listing that is only a deposit or a balance payment is treated
    # like a pre-order, so it is not priced. See tools/deposit_guard.py.
    if not pre and p.get("_deposit_page"):
        pre = True
        DEPOSIT_SKIPPED[p.get("handle") or ""] = "page"
    elif not pre:
        try:
            _whole, _bad = deposit_guard.guard(p)
        except Exception:
            _whole, _bad = False, set()      # the guard never stops a shop being read
        if _whole:
            pre = True
            DEPOSIT_SKIPPED[p.get("handle") or ""] = "listing"
        elif _bad:
            vs = [(a, b, False if raw.get("id") in _bad else c, d, e)
                  for (a, b, c, d, e), raw in zip(vs, p.get("variants") or [])]
            DEPOSIT_SKIPPED[p.get("handle") or ""] = "variants"
    # <<< deposit guard
    return p.get("handle") or "", pre, vs


HWKEY = re.compile(r"^HW\d{2}[A-Z]?-(.+)$")
SET_ENTRY = re.compile(r"^(MGTS|MGTAC)\d|-SET$")            # a catalogue entry that is itself a set
CAR_NO = re.compile(r"^(MGT|KHMG)(\d+)")
SKIP_VARIANT = ("default title", "default")


def is_set_entry(code):
    """The set words in a title (set, bundle, case) mark a bundle only on a Mini GT or Kaido House
    car. A catalogue entry that is itself a set, accessory or pack (MGTS, MGTAC, -SET, figures,
    Hot Wheels packs) is sold as that, so its own listing is the ordinary one."""
    return bool(SET_ENTRY.search(code)) or not CAR_NO.match(code)


def car_code(prefix, n):
    return prefix + str(n).zfill(5 if prefix == "MGT" else 3)


def count_matched(shop, products, recs_lists):
    """Products whose SKU, barcode field or title carries a catalogue code, against the rest."""
    handles = {r[0] for recs in recs_lists for r in recs}
    n = len(products)
    STATS[shop] = {"products": n, "matched": min(n, len(handles)), "unmatched": max(0, n - len(handles))}


class Collector:
    """Turns the products found for each catalogue code into rows.

    Every variant in stock is one listing with its own tag (listing_tags). Only normal listings are
    written to "in" (the price the page and the market value use). Chase, signed, set, opened and
    damaged listings are kept, one per tag, in "sp". A choice that names another car (#800 on a
    page shared by #798, #799 and #800) is placed on that car if it is in the catalogue, and
    dropped if it is not; one that names no car on a shared page is not placed (never guessed)."""

    def __init__(self, shop, host, catalogue, orig_of):
        self.shop, self.host, self.catalogue, self.orig_of = shop, host, catalogue, orig_of
        self.items = {}        # code -> (recs, was_known, key)
        self.ins, self.outs, self.sp = {}, {}, {}
        self.stats = {"in": 0, "sold_out": 0, "not_listed": 0, "new": 0, "special": 0, "moved": 0, "dropped": 0}

    def url_of(self, h):
        return "https://%s/products/%s" % (self.host, h)

    def add(self, code, recs, was_known=True, key=None):
        self.items[code] = (recs, was_known, key)

    def listings(self, rec, code, key, nums_here, redirect):
        h, pre, vs = rec
        if pre:
            return []
        k = key or code
        mine = [v for v in vs if v[0] == k or v[0].startswith(k + "-")]
        by_sku = bool(mine)
        mine = mine or vs
        title = TITLE_OF.get((self.host, h), "")
        flags = DESC_FLAGS.get((self.host, h), ())
        own = CAR_NO.match(code)
        shared = len(nums_here) > 1
        out = []
        for sku, price, avail, vname, vid in mine:
            if not (avail and price and price > 0):
                continue
            tag = listing_tags.classify(title, vname, flags, set_entry=is_set_entry(code))
            if not by_sku and own and not is_set_entry(code):
                named = listing_tags.car_numbers(vname)
                tnums = set(listing_tags.car_numbers(title))
                known = nums_here | (tnums if int(own.group(2)) in tnums and len(tnums) >= 2 else set())
                named = [n for n in named if n in known]
                if named:
                    if int(own.group(2)) not in named:
                        for n in named:         # the choice belongs to another car on the page
                            redirect[(h, vid, car_code(own.group(1), n))] = (price, tag, vname, sku, h)
                        continue
                    if len(named) > 1 and tag == "normal":
                        tag = "set_bundle"
                elif shared and tag == "normal":
                    continue                    # one of several cars on the page, which one is not said
            out.append((price, tag, vname, sku, h))
        return out

    def run(self):
        users = {}
        for code, (recs, _, _) in self.items.items():
            m = CAR_NO.match(code)
            for r in recs:
                users.setdefault(r[0], set())
                if m:
                    users[r[0]].add(int(m.group(2)))
        redirect, found = {}, {}
        for code, (recs, was, key) in self.items.items():
            found[code] = []
            for rec in recs:
                found[code] += [x for x in self.listings(rec, code, key, users.get(rec[0], set()), redirect)]
        for (h, vid, car), x in redirect.items():
            if car not in self.catalogue:
                self.stats["dropped"] += 1       # names a car the catalogue does not have: never guessed
                continue
            if car in self.items and any(r[0] == h for r in self.items[car][0]):
                continue                         # that car already read this page itself
            found.setdefault(car, []).append(x)
            self.stats["moved"] += 1
        for code, L in found.items():
            recs, was, key = self.items.get(code, ([], False, None))
            normal = [x for x in L if x[1] == "normal"]
            if normal:
                price, tag, vname, sku, h = min(normal, key=lambda x: x[0])
                row = self.orig_of(price, self.url_of(h))
                if vname and vname.lower() not in SKIP_VARIANT:
                    row = row + ([None] if len(row) == 2 else []) + [vname[:60]]
                self.ins[code] = row
                t = TITLE_OF.get((self.host, h), "")
                if t:
                    TITLES.setdefault(self.shop, {})[code] = [t[:200], sku]
                self.outs.pop(code, None)
                self.stats["in" if was else "new"] += 1
            elif was and code not in self.ins and recs:
                self.outs[code] = self.url_of(recs[0][0])
                self.stats["sold_out"] += 1
            for tg in sorted({x[1] for x in L if x[1] != "normal"}):
                price, tag, vname, sku, h = min([x for x in L if x[1] == tg], key=lambda x: x[0])
                row = self.orig_of(price, self.url_of(h))
                row = row + ([None] if len(row) == 2 else []) + [tg, (vname if vname.lower() not in SKIP_VARIANT else "")[:60],
                                                                 TITLE_OF.get((self.host, h), "")[:200], sku]
                self.sp.setdefault(code, []).append(row)
                self.stats["special"] += 1

    def entry(self, today, products):
        e = {"ok": True, "checked": today, "products": products,
             "in": dict(sorted(self.ins.items())), "out": dict(sorted(self.outs.items()))}
        if self.sp:
            e["sp"] = dict(sorted(self.sp.items()))
        return e


# >>> world shops (15 Dec 2026)
WORLD_BRAND_CHECK = {"Driven By", "Hobbyco", "The Model Car Shop", "Scale Arts", "Hobby Shoppy"}
BRAND_OF = {}
BRAND_ALIAS = {"hj64": "hobby japan", "hjd": "hobby japan", "oxford": "oxford diecast", "kokusai boeki": "ixo models",
               "sparky": "spark", "spark model": "spark", "spark models": "spark", "bbr models": "bbr",
               "tsm model": "tsm", "looksmart models": "looksmart", "kaido house x mini gt": "mini gt"}


def drop_brand_conflicts(shop, products, catalogue, by_sku, by_token):
    """Drop a matched code when the shop product that carries it names another brand."""
    if not BRAND_OF:
        path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "catalogue_publish.txt")
        for ln in open(path, encoding="utf-8"):
            parts = ln.rstrip(chr(10)).split("|")
            if parts[0]:
                BRAND_OF[parts[0]] = (parts + [""] * 4)[2]
    brands = set()
    for b in BRAND_OF.values():
        for part in (b or "").split(";"):
            part = part.strip().lower()
            if len(part) >= 3 and part != "other":
                brands.add(part)

    def named(text):
        t = (text or "").lower()
        if t.strip() in BRAND_ALIAS:
            return {BRAND_ALIAS[t.strip()]}
        return {b for b in brands if re.search(r"(?<![a-z0-9])" + re.escape(b) + r"(?![a-z0-9])", t)}

    where = {}
    for p in products:
        where[p.get("handle") or ""] = p
    dropped = []
    for table in (by_sku, by_token):
        for code in list(table):
            keep = []
            want = {b.strip().lower() for b in (BRAND_OF.get(code) or "").split(";") if b.strip()}
            for rec in table[code]:
                p = where.get(rec[0]) or {}
                says = named(p.get("vendor")) | named(p.get("title"))
                if want and says and not (says & want) and not any(a in b or b in a for a in says for b in want):
                    dropped.append((code, (p.get("title") or "")[:70], p.get("vendor"), BRAND_OF.get(code)))
                else:
                    keep.append(rec)
            if keep:
                table[code] = keep
            else:
                del table[code]
    for d in dropped:
        print("  %s: doubtful, not written: %s | %s | vendor %s | catalogue brand %s" % ((shop,) + d))
    return len(dropped)
# <<< world shops

QUBE_LISTING = re.compile(r"\bqube(?:\s*carz)?\b", re.I)
MINI_GT_CODE = re.compile(r"^(?:MGTS|MGTAC|MGT|KHMG)\d+")


def qube_handles(products):
    """Handles of Qube and QubeCarz listings. Those cars have their own catalogue codes."""
    out = set()
    for p in products:
        blob = " ".join([p.get("title") or "", p.get("handle") or ""]
                        + [(v.get("sku") or "") for v in p.get("variants") or []])
        if QUBE_LISTING.search(blob):
            out.add(p.get("handle") or "")
    return out


def drop_qube_mini_gt(products, by_sku, by_token):
    """A Qube listing is not a Mini GT car, even when the title carries a Mini GT number.
    A genuine QubeCarz match, on its own catalogue code, is left alone."""
    bad = qube_handles(products)
    if not bad:
        return 0
    dropped = 0
    for table in (by_sku, by_token):
        for code in list(table):
            if not MINI_GT_CODE.match(str(code)):
                continue
            recs = table[code]
            rows = [recs] if isinstance(recs, tuple) else list(recs)
            keep = [r for r in rows if r[0] not in bad]
            dropped += len(rows) - len(keep)
            if not keep:
                del table[code]
            elif isinstance(recs, tuple):
                table[code] = keep[0]
            else:
                table[code] = keep
    if dropped:
        print("  qube listings not written as Mini GT: %d" % dropped)
    return dropped


RULES_MADE = {}      # shop -> {code: rule letter}: the rows tools/shop_code_rules.py made in earlier runs


def add_rule_ties(col, tied, by_rule, by_handle):
    """The cars tied by shop_code_rules, and what becomes of the ones it tied last time (by_rule: code -> address)."""
    for code, (rec, sku) in tied.items():
        col.add(code, [rec], code in by_rule, sku)
    if not shop_code_rules.enabled():
        return                                   # switched off: its rows go
    for code, url in by_rule.items():
        m = re.search(r"/products/([^/?#]+)", url or "")
        if code not in col.items and m and m.group(1) not in by_handle:
            col.outs[code] = url                 # not listed any more: keep the shop, no price, like any other car
            col.stats["not_listed"] += 1


def read_shop(shop, host, currency, catalogue, seed, prev, today, cache, orig_of, collections=None):
    """Crawl one foreign-currency shop and sort its rows into in stock and not in stock.
    orig_of(price, url) makes the stored row. Returns (entry, stats) or (None, why)."""
    old = prev.get("shops", {}).get(shop, {})
    known = dict(seed.get(shop, {}))
    for c, row in (old.get("in") or {}).items():
        known[c] = row[1]
    for c, url in (old.get("out") or {}).items():
        known.setdefault(c, url)
    by_rule = shop_code_rules.split_known(shop, known, seed.get(shop, {}), RULES_MADE)
    try:
        products = crawl(host, cache, collections, currency)
    except Exception as e:
        return None, "the crawl failed (%s)" % e
    minimum = max(30, int(0.5 * old.get("products", 0)))
    if len(products) < minimum:
        return None, "the product list came back short (%d)" % len(products)
    by_handle, by_sku, by_token, by_raw = {}, {}, {}, {}

    def add(table, key, rec):
        lst = table.setdefault(key, [])
        if rec not in lst:
            lst.append(rec)

    for p in products:
        h, pre, vs = read_product(p)
        rec = (h, pre, vs)
        by_handle[h] = rec
        for sku in (x[0] for x in vs):
            if not sku:
                continue
            by_raw.setdefault(sku, rec)
            if sku in catalogue:
                add(by_sku, sku, rec)
            m = re.match(r"^((?:MGTS|MGTAC|MGT|KHMG)\d+)(?:-[A-Z0-9]+)?$", sku)
            if m and m.group(1) in catalogue:
                add(by_sku, m.group(1), rec)      # MGT00321-R is the shop's SKU for MGT00321
        for c in tokens((p.get("title") or "") + " " + h + " " + " ".join(x[0] for x in vs), catalogue):
            add(by_token, c, rec)
    # >>> LD-109 brand matcher hook
    if brand_matcher:
        brand_matcher.apply(shop, products, catalogue, by_handle, by_sku, by_token, single=False)
    # <<< LD-109
    # >>> world shops (15 Dec 2026): doubtful matches are never written for the new shops. A code whose
    # product names a different brand in its vendor or title (Hobbyco SKU COKE059 is an Inno64 car, the
    # catalogue code COKE059 is a Tiny car) is dropped. Only Driven By and Hobbyco are checked.
    if shop in WORLD_BRAND_CHECK:
        drop_brand_conflicts(shop, products, catalogue, by_sku, by_token)
    # <<< world shops
    drop_qube_mini_gt(products, by_sku, by_token)
    qube = qube_handles(products)
    if shop in FX_SHOPS:
        tied = shop_code_rules.apply(shop, products, catalogue, by_handle, by_raw, known, (by_sku, by_token))
    else:       # the shops read from pages: only the check that a listing naming another maker is not our car
        tied = {}
        shop_code_rules.check_makers(shop, products, catalogue, known, (by_sku, by_token))
    col = Collector(shop, host, catalogue, orig_of)
    for code, url in known.items():
        m = re.search(r"/products/([^/?#]+)", url or "")
        recs = [by_handle[m.group(1)]] if m and m.group(1) in by_handle else None
        if recs and MINI_GT_CODE.match(code) and recs[0][0] in qube:
            recs = None
        if recs is None:
            recs = by_sku.get(code)
        if recs is None and len(by_token.get(code, [])) == 1:
            recs = by_token[code]
        key = None
        hw = HWKEY.match(code)
        if recs is None and hw:
            key = hw.group(1)
            recs = [by_raw[key]] if key in by_raw else None
        if recs is None:
            col.outs[code] = url
            col.stats["not_listed"] += 1
        else:
            col.add(code, recs, True, key)
    for code, recs in by_sku.items():
        if code not in known:
            col.add(code, recs, False)
    for code, recs in by_token.items():
        if code not in known and code not in by_sku and len(recs) == 1:
            col.add(code, recs, False)
    add_rule_ties(col, tied, by_rule, by_handle)
    col.run()
    count_matched(shop, products, list(by_sku.values()) + list(by_token.values()) + [[r] for r, _ in tied.values()])
    _e = col.entry(today, len(products))
    if shop in NAME_CHECKED:   # shops from Rodrigo's list (20 Dec 2026)
        _d = new_shop_check.filter_entry(shop, host, _e, products, TITLE_OF, TITLES, shop in OWN_MAKER_SHOP)
        print("  name check %-22s %4d rows not written (the listing names another car)" % (shop, _d))
    return _e, col.stats


def fx_refresh(a, catalogue, seed, prev, today, result):
    todo = {s: v for s, v in FX_SHOPS.items() if not a.only or a.only == s}
    if a.only:
        for s in FX_SHOPS:
            if s != a.only and s in prev.get("shops", {}):
                result["shops"][s] = prev["shops"][s]
    if not todo:
        for s in FX_SHOPS:
            if s in prev.get("shops", {}):
                result["shops"][s] = prev["shops"][s]
        return
    rate_date, rates = fx_rates({v[1] for v in todo.values()})
    for shop, spec in todo.items():
        host, cur = spec[0], spec[1]
        collections = spec[2] if len(spec) > 2 else None
        old = prev.get("shops", {}).get(shop, {})
        rate = rates.get(cur)
        entry, info = (None, "the exchange rate could not be read")
        if rate:
            entry, info = read_shop(shop, host, cur, catalogue, seed, prev, today, a.cache,
                                    lambda price, url: [to_gbp(price, rate), url, round(price, 2)], collections)
        if entry is not None:
            entry.update({"fx": True, "currency": cur, "rate": rate, "rate_date": rate_date,
                          "rate_source": "ECB reference rate via frankfurter.dev"})
            result["shops"][shop] = entry
            print("%-22s %5d products | listed before: %4d priced now, %4d sold out, %4d not listed | %4d newly found in stock | %s, %.4f per GBP (%s)"
                  % (shop, entry["products"], info["in"], info["sold_out"], info["not_listed"], info["new"], cur, rate, rate_date))
            continue
        # Not read today. Keep the rows from the last good read, converted again with today's
        # rate when there is one, and keep the date the shop itself was last read.
        print(shop, "NOT READ:", info, file=sys.stderr)
        kept = {"ok": False, "fx": True, "currency": cur, "why": info}
        if old.get("ok") and old.get("fx") or (old.get("fx") and old.get("in") and old.get("checked")):
            kept["checked"] = old.get("checked")
            kept["out"] = old.get("out", {})
            kept["stale"] = True
            if rate:
                kept["in"] = {c: [to_gbp(v[2], rate), v[1], v[2]] + list(v[3:]) for c, v in old.get("in", {}).items() if len(v) > 2}
                if old.get("sp"):
                    kept["sp"] = {c: [[to_gbp(x[2], rate) if len(x) > 2 and x[2] else x[0], x[1], x[2]] + list(x[3:]) for x in rows]
                                  for c, rows in old["sp"].items()}
                kept.update({"rate": rate, "rate_date": rate_date, "rate_source": "ECB reference rate via frankfurter.dev"})
            else:
                kept["in"] = old.get("in", {})
                if old.get("sp"):
                    kept["sp"] = old["sp"]
                kept.update({"rate": old.get("rate"), "rate_date": old.get("rate_date")})
        else:
            # never read by this refresh: the rows baked into the page stay as they are
            kept["fx"] = False
            kept["asof"] = old.get("asof") or seed.get("_asof", {}).get(shop)
        result["shops"][shop] = kept


# >>> LD-111 product page shops (15 December 2026, Rodrigo approved 17:40 UK)
# KidBox, Minicar FS and Romu Romu (Japan, yen) and Modellautos Dresden (Germany, euro) have no product feed,
# only public catalogue pages. tools/product_page_reader.py reads those pages (robots.txt first, 2 seconds or the
# shop's Crawl-delay between requests, public pages only) and returns Shopify-shaped products, so read_shop judges
# them exactly like every other shop: exact SKU, token, brand matcher (Tomica stays off), listing tags, and the
# vendor and brand clash check. Then every priced code is checked again against the catalogue name and scale, and a
# doubtful one is not written. A shop whose pages did not all come back keeps its last good rows, marked stale.
PAGE_CACHE = os.path.join(tempfile.gettempdir(), "mymini164_product_pages")


def check_names(entry, products):
    # Second look at every priced code: name and scale against the catalogue. Doubtful codes are removed from
    # "in" and "sp". Returns (verified, code_only, doubtful) code lists. code_only: the maker number is exact but the
    # catalogue has no title to compare (mostly Kyosho), kept but listed as lower confidence.
    m = brand_matcher._matcher() if brand_matcher else None
    if m is None:
        return [], [], []
    by_url = {p["url"]: p for p in products}
    verified, code_only, doubtful = [], [], []
    for table in ("in", "sp"):
        for c, rw in list((entry.get(table) or {}).items()):
            row = rw[0] if table == "sp" else rw
            ci = m.cat.get(c) or {}
            t = (by_url.get(row[1]) or {}).get("title", "")
            ov = brand_matcher.overlap(t, ci.get("title") or "")
            ss, cs = brand_matcher.scale_of(t), brand_matcher.cat_scale(ci.get("scale"))
            if ss and cs and abs(ss - cs) > 3:
                doubtful.append(c)
            elif ov is None:
                code_only.append(c)
            elif ov < brand_matcher.MIN_OVERLAP:
                doubtful.append(c)
            else:
                verified.append(c)
            if c in doubtful:
                del entry[table][c]
        if table == "sp" and table in entry and not entry[table]:
            del entry[table]
    return sorted(set(verified)), sorted(set(code_only) - set(verified)), sorted(set(doubtful))


def page_refresh(a, catalogue, seed, prev, today, result):
    try:
        import product_page_reader as ppr
    except Exception as e:
        print("product page shops OFF (%s)" % e, file=sys.stderr)
        return
    todo = [s for s in ppr.LIVE if not a.only or a.only == s]
    if not todo:
        return
    rate_date, rates = fx_rates({ppr.SHOPS[s]["currency"] for s in todo})
    WORLD_BRAND_CHECK.update(todo)
    saved_crawl, saved_url = crawl, Collector.url_of
    for shop in todo:
        cfg = ppr.SHOPS[shop]
        host, cur = cfg["host"], cfg["currency"]
        old = prev.get("shops", {}).get(shop, {})
        rate = rates.get(cur)
        entry, info, products = None, "the exchange rate could not be read", []
        if rate:
            try:
                products, pinfo = ppr.crawl_shop(shop, PAGE_CACHE, fresh=True)
            except Exception as e:
                products, pinfo = [], {"complete": False, "errors": [type(e).__name__]}
            if not pinfo.get("complete"):
                info = "the shop's pages did not all come back (%s)" % ("; ".join(pinfo.get("errors") or pinfo.get("refused") or ["incomplete"])[:160])
            else:
                url_of_map = {}
                for p in products:
                    url_of_map[(host, p["handle"])] = p["url"]
                    TITLE_OF[(host, p["handle"])] = p["title"]
                globals()["crawl"] = lambda h, cache=None, collections=None, currency=None, _p=products: _p
                Collector.url_of = lambda self, h, _m=url_of_map: _m.get((self.host, h), "https://%s/%s" % (self.host, h))
                try:
                    entry, info = read_shop(shop, host, cur, catalogue, seed, prev, today, None,
                                            lambda price, url, _r=rate: [to_gbp(price, _r), url, round(price, 2)], None)
                finally:
                    globals()["crawl"] = saved_crawl
                    Collector.url_of = saved_url
        if entry is not None:
            verified, code_only, doubtful = check_names(entry, products)
            if doubtful:
                print("  %s: %d doubtful by name or scale, not written" % (shop, len(doubtful)))
            entry.update({"fx": True, "currency": cur, "rate": rate, "rate_date": rate_date,
                          "rate_source": "ECB reference rate via frankfurter.dev"})
            if code_only:
                entry["lowconf"] = code_only       # maker number exact, no catalogue title to compare: lower confidence
            result["shops"][shop] = entry
            print("%-22s %5d products | listed before: %4d priced now, %4d sold out, %4d not listed | %4d newly found in stock | %s, %.4f per GBP (%s)"
                  % (shop, entry["products"], info["in"], info["sold_out"], info["not_listed"], info["new"], cur, rate, rate_date))
            continue
        print(shop, "NOT READ:", info, file=sys.stderr)
        kept = {"ok": False, "fx": True, "currency": cur, "why": info}
        if old.get("ok") or (old.get("in") and old.get("checked")):
            kept["checked"] = old.get("checked")
            kept["out"] = old.get("out", {})
            kept["stale"] = True
            for k in ("in", "sp", "lowconf"):
                if k in old:
                    kept[k] = old[k]
            kept.update({"rate": old.get("rate"), "rate_date": old.get("rate_date")})
        else:
            kept["fx"] = False
            kept["asof"] = old.get("asof")
        result["shops"][shop] = kept
# <<< LD-111


# >>> LD-111 page-only shops (16 December 2026, Rodrigo approved 13:34 UK)
# Daily Diecast (SG), DreamDiecast and 1isto64 (IN), O Mundo das Minis and Artminis (BR) and Star Hobby (JP) have no
# product feed either. From 23 December 2026 OGMini and Karz and Dolls (IN), and KaidoHouse Brasil, MF Minis,
# Max's Garagem, Paulo da Venda, City Diecast and Colibri Toys (BR), are read the same way.
# tools/page_only_reader.py reads their public pages with the same rules (robots.txt first,
# 2 seconds between requests, or the shop's Crawl-delay if that is longer, stop on a block), returns the same Shopify-shaped products, and marks the trial holds
# (giftpacks, playsets, accessories, bundles with a shirt, pin or trophy, placeholder prices). They are judged by the
# same read_shop and name and scale check as the LD-111 page shops above.
def page_only_refresh(a, catalogue, seed, prev, today, result):
    try:
        import page_only_reader as por
    except Exception as e:
        print("page-only shops OFF (%s)" % e, file=sys.stderr)
        return
    todo = [s for s in por.LIVE if not a.only or a.only == s]
    if not todo:
        return
    rate_date, rates = fx_rates({por.SHOPS[s]["currency"] for s in todo})
    WORLD_BRAND_CHECK.update(todo)
    saved_crawl, saved_url = crawl, Collector.url_of
    for shop in todo:
        cfg = por.SHOPS[shop]
        host, cur = cfg["host"], cfg["currency"]
        old = prev.get("shops", {}).get(shop, {})
        rate = rates.get(cur)
        entry, info, products = None, "the exchange rate could not be read", []
        if rate:
            try:
                products, pinfo = por.crawl_shop(shop, PAGE_CACHE, fresh=True)
            except Exception as e:
                products, pinfo = [], {"complete": False, "errors": [type(e).__name__]}
            if not pinfo.get("complete") or len(products) < 30:
                info = "the shop's pages did not all come back (%s)" % ("; ".join(pinfo.get("errors") or pinfo.get("refused") or [pinfo.get("stopped") or "incomplete"])[:160])
            else:
                url_of_map = {}
                for p in products:
                    url_of_map[(host, p["handle"])] = p["url"]
                    TITLE_OF[(host, p["handle"])] = p["title"]
                    fl = listing_tags.desc_flags(p.get("body_html"))
                    if fl:
                        DESC_FLAGS[(host, p["handle"])] = fl
                globals()["crawl"] = lambda h, cache=None, collections=None, currency=None, _p=products: _p
                Collector.url_of = lambda self, h, _m=url_of_map: _m.get((self.host, h), "https://%s/%s" % (self.host, h))
                try:
                    entry, info = read_shop(shop, host, cur, catalogue, seed, prev, today, None,
                                            lambda price, url, _r=rate: [to_gbp(price, _r), url, round(price, 2)], None)
                finally:
                    globals()["crawl"] = saved_crawl
                    Collector.url_of = saved_url
        if entry is not None:
            verified, code_only, doubtful = check_names(entry, products)
            if doubtful:
                print("  %s: %d doubtful by name or scale, not written" % (shop, len(doubtful)))
            entry.update({"fx": True, "currency": cur, "rate": rate, "rate_date": rate_date,
                          "rate_source": "ECB reference rate via frankfurter.dev"})
            if code_only:
                entry["lowconf"] = code_only
            result["shops"][shop] = entry
            print("%-22s %5d products | listed before: %4d priced now, %4d sold out, %4d not listed | %4d newly found in stock | %s, %.4f per GBP (%s)"
                  % (shop, entry["products"], info["in"], info["sold_out"], info["not_listed"], info["new"], cur, rate, rate_date))
            continue
        print(shop, "NOT READ:", info, file=sys.stderr)
        kept = {"ok": False, "fx": True, "currency": cur, "why": info}
        if old.get("ok") or (old.get("in") and old.get("checked")):
            kept["checked"] = old.get("checked")
            kept["out"] = old.get("out", {})
            kept["stale"] = True
            for k in ("in", "sp", "lowconf"):
                if k in old:
                    kept[k] = old[k]
            kept.update({"rate": old.get("rate"), "rate_date": old.get("rate_date")})
        else:
            kept["fx"] = False
            kept["asof"] = old.get("asof")
        result["shops"][shop] = kept
# <<< LD-111 page-only shops


# ---- Mach Run (WooCommerce) --------------------------------------------------
MACHRUN_CATEGORY = 46   # product-category/model-cars/mini-gt
MR_MAKES = r'(porsche|datsun|nissan|skyline|ferrari|mclaren|lamborghini|ford|bmw|toyota|mazda|honda|mercedes|maybach|lancia|pagani|bentley|bugatti|ruf|chevrolet|audi|land rover|acura)'


def machrun_fetch():
    """The public WooCommerce Store API, 100 a page, one request every two seconds, if robots.txt allows."""
    delay = check_robots("mach-run.co.uk", "/wp-json/wc/store/v1/products")
    out, page = [], 1
    while page <= 30:
        d = get("https://mach-run.co.uk/wp-json/wc/store/v1/products?category=%d&per_page=100&page=%d" % (MACHRUN_CATEGORY, page))
        time.sleep(delay)
        if not isinstance(d, list) or not d:
            break
        out.extend(d)
        if len(d) < 100:
            break
        page += 1
    return out


def machrun_families(catalogue):
    fam = {}
    for c in catalogue:
        m = re.match(r"^(MGT|KHMG)(\d+)(?:-.*)?$", c)
        if m:
            fam.setdefault((m.group(1), int(m.group(2))), []).append(c)
    return fam


def machrun_refresh(a, catalogue, marques, prev, today, result):
    import html as _html
    shop = "Mach Run"
    if shop in SKIP_TODAY or (a.only and a.only != shop):
        if shop in prev.get("shops", {}):
            result["shops"][shop] = prev["shops"][shop]
        return
    old = prev.get("shops", {}).get(shop, {})
    products, why = None, ""
    try:
        products = machrun_fetch()
    except Exception as e:
        why = "the crawl failed (%s)" % e
    if products is None or len(products) < max(30, int(0.5 * old.get("products", 0))):
        if products is not None:
            why = "the product list came back short (%d)" % len(products)
        kept = {"ok": False, "why": why}
        if old.get("ok"):
            kept.update({"stale": True, "checked": old.get("checked"), "in": old.get("in", {}), "out": old.get("out", {})})
        result["shops"][shop] = kept
        print(shop, "NOT READ:", why, file=sys.stderr)
        return
    fam = machrun_families(catalogue)

    def resolve(prefix, n):
        ks = fam.get((prefix, int(n)), [])
        if len(ks) == 1:
            return ks[0]
        base = [k for k in ks if "-" not in k]
        return base[0] if len(base) == 1 else None

    def match(name, sku=""):
        t = _html.unescape(name).replace("\n", " ")
        both = t + " " + (sku or "")
        kaido = bool(re.search(r"kaido", both, re.I))
        pre0 = "KHMG" if kaido else "MGT"
        ex = [(m.group(1).upper(), m.group(2)) for m in re.finditer(r"\b(KHMG|MGT)\s?0*(\d{1,5})(?:-[A-Z0-9]+)?\b", both, re.I)]
        if ex:
            nums = ex
        else:
            t2 = re.sub(r"\b1[:/]64\b", " ", t)
            t2 = re.sub(r"\b(19|20)\d{2}\b", " ", t2)
            t2 = re.sub(r"\b\d+\s+of\s+\d+\b", " ", t2, flags=re.I)
            plain, hashed, lead_hash = [], [], None
            for m in re.finditer(r"(?<![\w.])(no\.\s?|#\s?)?(\d{1,5})(?![\d])", t2, re.I):
                n = m.group(2)
                tag = (m.group(1) or "").lower()
                before = t2[:m.start()].rstrip()
                after = t2[m.end():]
                if re.search(r"[a-z]\d{1,3}$", t2[max(0, m.start() - 3):m.end()], re.I) and len(n) <= 3 and re.search(r"[a-z]$", before, re.I):
                    continue
                if re.search(r"\b(ver|version|type)\.?\s*$", before, re.I):
                    continue
                if n in ("911", "992", "510", "2000", "680") and re.search(MR_MAKES + r"\W*$", before, re.I):
                    continue
                if n in ("35", "2000") and re.match(r"\s*(gt|gtr)\b", after, re.I):
                    continue
                if tag.startswith("#"):
                    if re.search(r"mini\s*gt\W*$", before, re.I) or re.match(r"\s*[-–:]?\s*mini\s*gt", after, re.I):
                        plain.append(n)
                    else:
                        hashed.append(n)
                        if m.start() == 0:
                            lead_hash = n
                else:
                    plain.append(n)
            pick = plain if plain else (hashed if len(hashed) == 1 else [])
            if lead_hash and not any(resolve(pre0, n) for n in plain):
                pick = [lead_hash]
            nums = [(pre0, n) for n in pick]
        hit = []
        for pre, n in nums:
            c = resolve(pre, n)
            if c and c not in hit:
                hit.append(c)
        if len(hit) > 1 and re.match(r"^\s*(mini\s*gt\s*)?(#|no\.)?\s*\d", t, re.I):
            lead = re.match(r"^\s*(?:mini\s*gt\s*)?(?:#|no\.)?\s*(\d{1,5})", t, re.I)
            lc = resolve(pre0, lead.group(1)) if lead else None
            if lc in hit:
                hit = [lc]
        if len(hit) > 1:
            tail = re.search(r"(?<![\w.])(\d{1,5})\s*$", t.strip())
            tc = resolve(pre0, tail.group(1)) if tail else None
            if tc in hit:
                hit = [tc]
        if len(hit) > 1:
            mk = [c for c in hit if marques.get(c) and marques[c].lower() != "other" and re.search(r"\b" + re.escape(marques[c]) + r"\b", t, re.I)]
            if len(mk) == 1:
                hit = mk
        if len(hit) == 1:
            mk = marques.get(hit[0])
            if mk and mk.lower() != "other" and not any(re.search(re.escape(w), t, re.I) for w in mk.split("-") if len(w) > 2) and not (mk == "Datsun" and kaido):
                return None
        return hit[0] if len(hit) == 1 else None

    ins, sp, matched, unmatched, skipped = {}, {}, 0, 0, 0
    cand = {}       # code -> tag -> [price, url, name, sku]
    for p in products:
        prices = p.get("prices") or {}
        if (prices.get("currency_code") or "GBP") != "GBP":
            skipped += 1
            continue
        text = " ".join([p.get("name") or "", p.get("slug") or "", (p.get("stock_availability") or {}).get("text") or ""])
        pre = bool(PREORDER.search(text)) or bool(p.get("is_on_backorder"))
        code = match(p.get("name") or "", p.get("sku") or "")
        if not code:
            unmatched += 1
            continue
        matched += 1
        if pre or not p.get("is_in_stock") or not p.get("is_purchasable", True):
            continue
        try:
            price = int(prices.get("price")) / (10 ** int(prices.get("currency_minor_unit", 2)))
        except (TypeError, ValueError):
            continue
        if price <= 0:
            continue
        name = _html.unescape(p.get("name") or "")
        flags = listing_tags.desc_flags((p.get("short_description") or "") + " " + (p.get("description") or ""))
        tag = listing_tags.classify(name, "", flags, set_entry=is_set_entry(code))
        row = [round(price, 2), p.get("permalink"), name[:200], (p.get("sku") or "").strip().upper()]
        cur = cand.setdefault(code, {}).get(tag)
        if cur is None or row[0] < cur[0]:
            cand[code][tag] = row
    for code, tags in cand.items():
        for tag, (price, url, name, sku) in tags.items():
            if tag == "normal":
                ins[code] = [price, url]
                TITLES.setdefault(shop, {})[code] = [name, sku]
            else:
                sp.setdefault(code, []).append([price, url, None, tag, "", name, sku])
    outs = {}
    for c, row in (old.get("in") or {}).items():
        if c not in ins:
            outs[c] = row[1]
    for c, url in (old.get("out") or {}).items():
        if c not in ins:
            outs.setdefault(c, url)
    STATS[shop] = {"products": len(products), "matched": matched, "unmatched": unmatched}
    result["shops"][shop] = {"ok": True, "checked": today, "products": len(products),
                             "in": dict(sorted(ins.items())), "out": dict(sorted(outs.items()))}
    if sp:
        result["shops"][shop]["sp"] = dict(sorted(sp.items()))
    print("%-22s %5d products | %4d matched a catalogue car | %4d in stock and priced | %4d not matched | %4d skipped"
          % (shop, len(products), matched, len(ins), unmatched, skipped))


# >>> LD-119 (16 Dec 2026): drop price keys that are no longer in the live catalogue.
# catalogue_publish.txt still holds renamed keys that were held back (HW-F1-2024-11 and the
# 9 old Car Culture twin pack keys), so they kept a price. The live catalogue is the bundle
# that index.html loads (APP_URL). If that bundle cannot be read, nothing is dropped.
def live_catalogue_codes(catalogue):
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
    try:
        html = open(os.path.join(root, "index.html"), encoding="utf-8").read()
        m = re.search(r'APP_URL\s*=\s*"(p/app-[0-9a-f]+\.js)"', html)
        if not m:
            return None
        bundle = open(os.path.join(root, m.group(1)), encoding="utf-8").read()
    except OSError:
        return None
    live = {c for c in catalogue if c and c in bundle}
    return live if len(live) > len(catalogue) // 2 else None   # a bad read never empties the file


def drop_keys_not_live(result, titles_path, catalogue):
    live = live_catalogue_codes(catalogue)
    if live is None:
        print("live catalogue bundle not read, no keys dropped")
        return
    gone = set()
    for shop, v in result.get("shops", {}).items():
        if not isinstance(v, dict):
            continue
        for sect in ("in", "out", "sp"):
            if isinstance(v.get(sect), dict):
                for c in [c for c in v[sect] if c not in live]:
                    del v[sect][c]
                    gone.add(c)
        if isinstance(v.get("lowconf"), list):
            keep = [c for c in v["lowconf"] if not isinstance(c, str) or c in live]
            gone.update(c for c in v["lowconf"] if isinstance(c, str) and c not in live)
            v["lowconf"] = keep
    if titles_path and os.path.exists(titles_path):
        t = json.load(open(titles_path, encoding="utf-8"))
        for shop, rows in (t.get("shops") or {}).items():
            if isinstance(rows, dict):
                for c in [c for c in rows if c not in live]:
                    del rows[c]
                    gone.add(c)
        rules = t.get("rules")
        if isinstance(rules, dict):
            for shop, rows in list(rules.items()):
                if not isinstance(rows, dict):
                    continue
                for c in [c for c in rows if c not in live]:
                    del rows[c]
                    gone.add(c)
                if not rows:
                    del rules[shop]
            if not rules:
                t.pop("rules", None)
        with open(titles_path + ".tmp", "w", encoding="utf-8") as f:
            json.dump(t, f, separators=(",", ":"), ensure_ascii=False)
        os.replace(titles_path + ".tmp", titles_path)
    print("keys not in the live catalogue dropped: %d %s" % (len(gone), " ".join(sorted(gone))))
# <<< LD-119


# >>> WooCommerce shops from Rodrigo's list (20 Dec 2026, Claude): tools/woo_reader.py reads the public Store API
# (robots.txt first, two seconds between requests) and returns Shopify-shaped products, judged by read_shop and the
# name check like every other shop. A shop whose list did not all come back keeps its last good rows, marked stale.
def woo_refresh(a, catalogue, seed, prev, today, result):
    try:
        import woo_reader
    except Exception as e:
        print("WooCommerce shops OFF (%s)" % e, file=sys.stderr)
        return
    for s in woo_reader.SHOPS:
        if a.only and a.only != s and s in prev.get("shops", {}):
            result["shops"][s] = prev["shops"][s]
    todo = [s for s in woo_reader.SHOPS if not a.only or a.only == s]
    if not todo:
        return
    need = {woo_reader.SHOPS[s][1] for s in todo} - {"GBP"}
    rate_date, rates = fx_rates(need) if need else (None, {})
    saved_crawl, saved_url = crawl, Collector.url_of
    for shop in todo:
        host, cur, _cc = woo_reader.SHOPS[shop]
        old = prev.get("shops", {}).get(shop, {})
        rate = 1.0 if cur == "GBP" else rates.get(cur)
        entry, info, products = None, "the exchange rate could not be read", []
        if rate:
            try:
                products, winfo = woo_reader.crawl_shop(shop, a.cache)
            except Exception as e:
                products, winfo = [], {"complete": False, "errors": [type(e).__name__]}
            if not winfo.get("complete"):
                info = "the product list did not all come back (%s)" % ("; ".join(winfo.get("errors") or ["incomplete"])[:160])
            else:
                url_map = {}
                for p in products:
                    url_map[(host, p["handle"])] = p["url"]
                    TITLE_OF[(host, p["handle"])] = p["title"]
                    fl = listing_tags.desc_flags(p.get("body_html"))
                    if fl:
                        DESC_FLAGS[(host, p["handle"])] = fl
                globals()["crawl"] = lambda h, cache=None, collections=None, currency=None, _p=products: _p
                Collector.url_of = lambda self, h, _m=url_map: _m.get((self.host, h), "https://%s/product/%s/" % (self.host, h))
                if cur == "GBP":
                    orig = lambda price, url: [round(price, 2), url]
                else:
                    orig = lambda price, url, _r=rate: [to_gbp(price, _r), url, round(price, 2)]
                try:
                    entry, info = read_shop(shop, host, cur, catalogue, seed, prev, today, None, orig, None)
                finally:
                    globals()["crawl"] = saved_crawl
                    Collector.url_of = saved_url
        if entry is not None:
            if cur != "GBP":
                entry.update({"fx": True, "currency": cur, "rate": rate, "rate_date": rate_date,
                              "rate_source": "ECB reference rate via frankfurter.dev"})
            result["shops"][shop] = entry
            print("%-22s %5d products | listed before: %4d priced now, %4d sold out, %4d not listed | %4d newly found in stock | %s"
                  % (shop, entry["products"], info["in"], info["sold_out"], info["not_listed"], info["new"], cur))
            continue
        print(shop, "NOT READ:", info, file=sys.stderr)
        kept = {"ok": False, "why": info}
        if cur != "GBP":
            kept.update({"fx": True, "currency": cur})
        if old.get("ok") or (old.get("in") and old.get("checked")):
            kept["checked"] = old.get("checked")
            kept["out"] = old.get("out", {})
            kept["stale"] = True
            for k in ("in", "sp"):
                if k in old:
                    kept[k] = old[k]
            if cur != "GBP":
                kept.update({"rate": old.get("rate"), "rate_date": old.get("rate_date")})
        else:
            if cur != "GBP":
                kept["fx"] = False
            kept["asof"] = old.get("asof")
        result["shops"][shop] = kept
# <<< WooCommerce shops from Rodrigo's list


# >>> sitemap shops from Rodrigo's list (20 Dec 2026, Claude): shops with no product feed are read through their own
# sitemap, only the pages whose address carries one of our codes (tools/sitemap_reader.py). The shops are fetched side by
# side (one thread each, each keeping its own two seconds between requests), then judged one at a time by read_shop and
# the name check like every other shop. A shop whose read failed keeps its last good rows, marked stale.
def sitemap_refresh(a, catalogue, seed, prev, today, result):
    try:
        import sitemap_reader
    except Exception as e:
        print("sitemap shops OFF (%s)" % e, file=sys.stderr)
        return
    import threading
    for s in sitemap_reader.SHOPS:
        if a.only and a.only != s and s in prev.get("shops", {}):
            result["shops"][s] = prev["shops"][s]
    todo = [s for s in sitemap_reader.SHOPS if not a.only or a.only == s]
    if not todo:
        return
    need = {sitemap_reader.SHOPS[s]["currency"] for s in todo} - {"GBP"}
    rate_date, rates = fx_rates(need) if need else (None, {})
    fetched = {}

    def fetch(shop):
        try:
            fetched[shop] = sitemap_reader.crawl_shop(shop, catalogue, log=lambda *x: print(*x, file=sys.stderr))
        except Exception as e:
            fetched[shop] = ([], {"complete": False, "errors": [type(e).__name__]})
    threads = [threading.Thread(target=fetch, args=(s,)) for s in todo]
    [t.start() for t in threads]
    [t.join() for t in threads]
    saved_crawl, saved_url = crawl, Collector.url_of
    for shop in todo:
        cfg = sitemap_reader.SHOPS[shop]
        host, cur = cfg["host"], cfg["currency"]
        old = prev.get("shops", {}).get(shop, {})
        rate = 1.0 if cur == "GBP" else rates.get(cur)
        products, sinfo = fetched.get(shop, ([], {"complete": False}))
        entry, info = None, "the exchange rate could not be read"
        if not sinfo.get("complete") or not products:
            info = "the shop's pages did not come back (%s)" % ("; ".join(sinfo.get("errors") or ["nothing read"])[:160])
        elif rate:
            url_map = {}
            for p in products:
                url_map[(host, p["handle"])] = p["url"]
                TITLE_OF[(host, p["handle"])] = p["title"]
            globals()["crawl"] = lambda h, cache=None, collections=None, currency=None, _p=products: _p
            Collector.url_of = lambda self, h, _m=url_map: _m.get((self.host, h), "https://%s/" % self.host)
            orig = (lambda price, url: [round(price, 2), url]) if cur == "GBP" else (lambda price, url, _r=rate: [to_gbp(price, _r), url, round(price, 2)])
            try:
                entry, info = read_shop(shop, host, cur, catalogue, seed, prev, today, None, orig, None)
            finally:
                globals()["crawl"] = saved_crawl
                Collector.url_of = saved_url
        if entry is not None:
            if cur != "GBP":
                entry.update({"fx": True, "currency": cur, "rate": rate, "rate_date": rate_date,
                              "rate_source": "ECB reference rate via frankfurter.dev"})
            result["shops"][shop] = entry
            print("%-22s %5d pages | listed before: %4d priced now, %4d sold out, %4d not listed | %4d newly found in stock | %s"
                  % (shop, entry["products"], info["in"], info["sold_out"], info["not_listed"], info["new"], cur))
            continue
        print(shop, "NOT READ:", info, file=sys.stderr)
        kept = {"ok": False, "why": info}
        if cur != "GBP":
            kept.update({"fx": True, "currency": cur})
        if old.get("ok") or (old.get("in") and old.get("checked")):
            kept["checked"] = old.get("checked")
            kept["out"] = old.get("out", {})
            kept["stale"] = True
            for k in ("in", "sp"):
                if k in old:
                    kept[k] = old[k]
            if cur != "GBP":
                kept.update({"rate": old.get("rate"), "rate_date": old.get("rate_date")})
        else:
            if cur != "GBP":
                kept["fx"] = False
            kept["asof"] = old.get("asof")
        result["shops"][shop] = kept
# <<< sitemap shops from Rodrigo's list


# >>> 20 Dec 2026 (Claude): fetch every Shopify shop's list side by side before the shops are judged one by one.
def prefetch(a, workers=16):
    import concurrent.futures
    jobs = []
    for shop, spec in SHOPS.items():
        if not a.only or a.only == shop:
            host, colls = spec if isinstance(spec, tuple) else (spec, None)
            jobs.append((host, colls, None))
    for shop, spec in FX_SHOPS.items():
        if not a.only or a.only == shop:
            jobs.append((spec[0], spec[2] if len(spec) > 2 else None, spec[1]))

    def one(job):
        try:
            crawl(job[0], a.cache, job[1], job[2])
        except Exception as e:
            print("prefetch", job[0], "failed (%s), read again in turn" % e, file=sys.stderr)
    with concurrent.futures.ThreadPoolExecutor(workers) as ex:
        list(ex.map(one, jobs))
# <<< 20 Dec 2026


# >>> rotation (20 Dec 2026, Rodrigo: "100 shops on Monday, 100 Tuesday and on")
# A run reads one share (1 / PRICE_ROTATE_DAYS, default half) of the shops; every other shop keeps its last
# entry from --prev, with its own "checked" date. PRICE_ROTATE_DAYS=1 reads every shop.
# 25 Dec 2026: the share is the shops read longest ago, taken from the "checked" dates in --prev, and no
# longer a fixed group picked by the calendar day. The fixed groups went wrong twice in one week: a skipped
# day left a whole group unread for four days, and adding or switching off a shop moved others from one
# group to the other. Longest ago first cannot drift: whatever was missed is read by the next run.
# A shop with no good read on file (new, failed or stale) counts as the oldest, so it is tried by every run
# inside the share, never on top of it: the number of shops a run reads stays the same.
def rotate_pick(names, prev_shops, n):
    """The shops this run reads: the 1/n read longest ago, a shop with no good read first."""
    def last(s):
        e = prev_shops.get(s) or {}
        return (e.get("checked") or "") if e.get("ok") and not e.get("stale") else ""
    order = sorted(names, key=lambda s: (last(s), s))
    return set(order[:-(-len(order) // n)])

def rotate_shops(a):
    n = int(os.environ.get("PRICE_ROTATE_DAYS", "2") or "1")
    if n <= 1 or a.only:
        return
    import product_page_reader as _ppr, page_only_reader as _por, woo_reader, sitemap_reader
    lists = [sorted(SHOPS), sorted(FX_SHOPS), sorted(_ppr.LIVE), sorted(_por.LIVE), ["Mach Run"],
             sorted(woo_reader.SHOPS), sorted(sitemap_reader.SHOPS)]
    names = []
    for part in lists:
        for s in part:
            if s not in names:
                names.append(s)
    try:
        prev_shops = json.load(open(a.prev, encoding="utf-8")).get("shops", {}) if a.prev and os.path.exists(a.prev) else {}
    except Exception as e:
        print("rotation: --prev could not be read (%s), reading every shop" % e)
        return
    chosen = rotate_pick(names, prev_shops, n)
    SKIP_TODAY.update(s for s in names if s not in chosen)
    for d in (SHOPS, FX_SHOPS, woo_reader.SHOPS, sitemap_reader.SHOPS):
        for s in list(d):
            if s in SKIP_TODAY:
                del d[s]
    _ppr.LIVE = tuple(s for s in _ppr.LIVE if s not in SKIP_TODAY)
    _por.LIVE = tuple(s for s in _por.LIVE if s not in SKIP_TODAY)
    print("rotation: longest ago first, %d shops to read (%d with no good read on file), %d kept from the last run"
          % (len(chosen), sum(1 for s in chosen if not ((prev_shops.get(s) or {}).get("ok") and (prev_shops.get(s) or {}).get("checked"))), len(SKIP_TODAY)))
# <<< rotation


def main():

    ap = argparse.ArgumentParser()
    ap.add_argument("--catalogue", required=True)
    ap.add_argument("--seed", required=True)
    ap.add_argument("--prev")
    ap.add_argument("--out", required=True)
    ap.add_argument("--cache")
    ap.add_argument("--only")
    ap.add_argument("--titles-out", help="write each written row's shop title and SKU here (p/shop_titles.json)")
    a = ap.parse_args()
    rotate_shops(a)
    if a.cache:
        os.makedirs(a.cache, exist_ok=True)
    # >>> 20 Dec 2026 (Claude): with 70 more shops the lists are fetched side by side first, one thread per shop (each
    # still two seconds between its own requests), into a cache for this run only; the shops are then judged one at a
    # time from that cache exactly as before. A shop whose fetch failed here is simply fetched again in its turn.
    else:
        a.cache = tempfile.mkdtemp(prefix="m164prices_")
        prefetch(a)
    # <<< 20 Dec 2026
    catalogue = {ln.split("|", 1)[0] for ln in open(a.catalogue, encoding="utf-8") if ln.strip()}
    marques = {ln.split("|", 1)[0]: (ln.rstrip("\n").split("|") + [""] * 4)[3] for ln in open(a.catalogue, encoding="utf-8") if ln.strip()}
    seed = json.load(open(a.seed))                       # shop -> {code: url}
    prev = json.load(open(a.prev)) if a.prev and os.path.exists(a.prev) else {"shops": {}}
    RULES_MADE.update(shop_code_rules.load_made(a.titles_out) if a.titles_out else {})
    now = datetime.datetime.now(datetime.timezone.utc)
    today = now.strftime("%Y-%m-%d")
    result = {"v": 1, "updated": now.strftime("%Y-%m-%dT%H:%M:%SZ"), "shops": {}}
    for shop, why in NOT_FETCHED.items():
        old = prev.get("shops", {}).get(shop, {})
        result["shops"][shop] = {"ok": False, "why": why, "asof": old.get("asof") or seed.get("_asof", {}).get(shop)}
        # >>> manual price lists (18 Dec 2026, Claude, for Rodrigo): a shop the job cannot read can still be
        # priced from the shop's own in-stock list, dropped in tools/manual_prices/ (see tools/manual_prices.py).
        # The page shows the list's own date. Undo: delete this block and tools/manual_prices*.
        if shop in manual_prices.MANUAL:
            try:
                e = manual_prices.entry(shop, os.path.join(os.path.dirname(os.path.abspath(__file__)), "manual_prices"),
                                        catalogue, today, TITLES)
            except Exception as ex:
                e = None
                print(shop, "manual list FAILED", ex, file=sys.stderr)
            if e:
                e.setdefault("asof", e.get("checked"))
                result["shops"][shop] = e
                print(shop, "manual list of %s: %d listed, %d priced, %d chase, %d skipped" % (
                    e.get("checked") or e.get("asof"), e.get("products", 0), len(e.get("in", {})),
                    len(e.get("sp", {})), len(e.get("skipped", []))), file=sys.stderr)
        # <<< manual price lists
    for shop, spec in SHOPS.items():
        host, collections = spec if isinstance(spec, tuple) else (spec, None)
        if a.only and a.only != shop:
            if shop in prev.get("shops", {}):
                result["shops"][shop] = prev["shops"][shop]
            continue
        old = prev.get("shops", {}).get(shop, {})
        known = dict(seed.get(shop, {}))
        for c, row in (old.get("in") or {}).items():
            known[c] = row[1]
        for c, url in (old.get("out") or {}).items():
            known.setdefault(c, url)
        by_rule = shop_code_rules.split_known(shop, known, seed.get(shop, {}), RULES_MADE)
        try:
            products = crawl(host, a.cache, collections)
        except Exception as e:
            result["shops"][shop] = {"ok": False, "why": "the crawl failed (%s)" % e, "asof": old.get("checked") or old.get("asof")}
            print(shop, "FAILED", e, file=sys.stderr)
            continue
        minimum = max(30, int(0.5 * old.get("products", 0)))
        if len(products) < minimum:
            result["shops"][shop] = {"ok": False, "why": "the product list came back short (%d)" % len(products), "asof": old.get("checked") or old.get("asof")}
            print(shop, "SHORT", len(products), file=sys.stderr)
            continue
        by_handle, by_sku, by_token, by_raw = {}, {}, {}, {}
        for p in products:
            h, pre, vs = read_product(p)
            rec = (h, pre, vs)
            by_handle[h] = rec
            for sku in (x[0] for x in vs):
                if sku:
                    by_raw.setdefault(sku, rec)
                if sku in catalogue:
                    by_sku.setdefault(sku, rec)
            for c in tokens((p.get("title") or "") + " " + h + " " + " ".join(x[0] for x in vs), catalogue):
                by_token.setdefault(c, []).append(rec)
        # >>> LD-109 brand matcher hook
        if brand_matcher:
            brand_matcher.apply(shop, products, catalogue, by_handle, by_sku, by_token, single=True)
        # <<< LD-109
        drop_qube_mini_gt(products, by_sku, by_token)
        qube = qube_handles(products)
        tied = shop_code_rules.apply(shop, products, catalogue, by_handle, by_raw, known, (by_sku, by_token))
        col = Collector(shop, host, catalogue, lambda price, url: [round(price, 2), url])
        for code, url in known.items():
            m = re.search(r"/products/([^/?#]+)", url or "")
            rec = by_handle.get(m.group(1)) if m else None
            if rec and MINI_GT_CODE.match(code) and rec[0] in qube:
                rec = None
            if rec is None:
                rec = by_sku.get(code)
            if rec is None and len(by_token.get(code, [])) == 1:
                rec = by_token[code][0]
            key = None
            hw = HWKEY.match(code)
            if rec is None and hw:
                key = hw.group(1)            # Hot Wheels: HW23-HKB89 is the shop's HKB89
                rec = by_raw.get(key)
            if rec is None:
                col.outs[code] = url            # not listed any more: keep the shop, no price
                col.stats["not_listed"] += 1
            else:
                col.add(code, [rec], True, key)
        for code, rec in by_sku.items():
            if code not in known:
                col.add(code, [rec], False)
        for code, recs in by_token.items():
            if code not in known and code not in by_sku and len(recs) == 1:
                col.add(code, [recs[0]], False)
        add_rule_ties(col, tied, by_rule, by_handle)
        col.run()
        stats = col.stats
        count_matched(shop, products, [[r] for r in by_sku.values()] + list(by_token.values()) + [[r] for r, _ in tied.values()])
        result["shops"][shop] = col.entry(today, len(products))
        if shop in NAME_CHECKED:   # shops from Rodrigo's list (20 Dec 2026)
            _d = new_shop_check.filter_entry(shop, host, result["shops"][shop], products, TITLE_OF, TITLES, shop in OWN_MAKER_SHOP)
            print("  name check %-22s %4d rows not written (the listing names another car)" % (shop, _d))
        print("%-22s %5d products | listed before: %4d priced now, %4d sold out, %4d not listed | %4d newly found in stock"
              % (shop, len(products), stats["in"], stats["sold_out"], stats["not_listed"], stats["new"]))
    fx_refresh(a, catalogue, seed, prev, today, result)

    # Time budget (20 Dec 2026): the job is stopped at 300 minutes and a stopped job saves nothing.
    # The slow readers run inside PRICE_BUDGET_MIN (default 255) minutes from the start. A reader still
    # running then is cut short; shops already read keep today's prices, the rest keep their last entry.
    _budget_end = _T0 + float(os.environ.get("PRICE_BUDGET_MIN", "255")) * 60
    _left = int(_budget_end - time.time())
    if _left > 0:
        signal.signal(signal.SIGALRM, _out_of_time)
        signal.alarm(_left)
    for _fn, _args in ((machrun_refresh, (a, catalogue, marques, prev, today, result)),
                       (page_refresh, (a, catalogue, seed, prev, today, result)),
                       (page_only_refresh, (a, catalogue, seed, prev, today, result)),   # LD-111 page-only shops (16 Dec 2026)
                       (woo_refresh, (a, catalogue, seed, prev, today, result)),          # WooCommerce shops from Rodrigo's list (20 Dec 2026)
                       (sitemap_refresh, (a, catalogue, seed, prev, today, result))):     # sitemap shops from Rodrigo's list (20 Dec 2026)
        if OUT_OF_TIME[0] or time.time() >= _budget_end:
            OUT_OF_TIME[0] = True
            print("out of time: %s not run, its shops keep their last entry" % _fn.__name__)
            continue
        try:
            _fn(*_args)
        except _OutOfTime:
            OUT_OF_TIME[0] = True
            print("out of time during %s: shops it finished keep today's prices, the rest keep their last entry" % _fn.__name__)
    signal.alarm(0)
    # shops not read in this run (rotation or time) keep their last entry
    for _s, _v in prev.get("shops", {}).items():
        if _s not in result["shops"]:
            result["shops"][_s] = _v
    # switched off: rule-made rows leave every shop, also one not read or whose read failed
    if not shop_code_rules.enabled() and RULES_MADE:
        for _s, _made in RULES_MADE.items():
            _v = result["shops"].get(_s)
            if not isinstance(_v, dict):
                continue
            for _c in _made:
                for _t in ("in", "out", "sp"):
                    if isinstance(_v.get(_t), dict):
                        _v[_t].pop(_c, None)
                if _s in TITLES:
                    TITLES[_s].pop(_c, None)

    if a.titles_out:
        fresh = {s: TITLES.get(s, {}) for s, v in result["shops"].items() if v.get("ok") and not v.get("stale") and v.get("checked") == today}
        _stats = {s: STATS[s] for s in fresh if s in STATS}
        # shops not read today keep their titles from the last run (rotation, 20 Dec 2026)
        try:
            _old = json.load(open(a.titles_out, encoding="utf-8")) if os.path.exists(a.titles_out) else {}
        except Exception:
            _old = {}
        for s, v in result["shops"].items():
            if s not in fresh and v.get("ok") and s in (_old.get("shops") or {}):
                fresh[s] = dict(_old["shops"][s])
                if s in (_old.get("stats") or {}):
                    _stats[s] = _old["stats"][s]
        if not shop_code_rules.enabled() and RULES_MADE:
            for s, made in RULES_MADE.items():
                if s in fresh:
                    for c in made:
                        fresh[s].pop(c, None)
        tt = {"v": 1, "updated": result["updated"], "shops": fresh, "stats": _stats}
        # which rows shop_code_rules made, so it can judge them again and they can be taken out again
        _made = {}
        if shop_code_rules.enabled():
            for s, v in result["shops"].items():
                read_now = v.get("ok") and not v.get("stale") and v.get("checked") == today and s in STATS
                codes = shop_code_rules.MADE.get(s, {}) if read_now else RULES_MADE.get(s, {})
                codes = {c: r for c, r in {**RULES_MADE.get(s, {}), **codes}.items()
                         if any(c in (v.get(t) or {}) for t in ("in", "out", "sp"))}
                if codes:
                    _made[s] = dict(sorted(codes.items()))
        if _made:
            tt["rules"] = _made
        with open(a.titles_out + ".tmp", "w") as f:
            json.dump(tt, f, separators=(",", ":"), ensure_ascii=False)
        os.replace(a.titles_out + ".tmp", a.titles_out)
        for s, st in sorted(tt["stats"].items()):
            print("  %-22s titles kept: %4d | products %5d, with a catalogue code %5d, skipped (no code) %5d"
                  % (s, len(fresh[s]), st["products"], st["matched"], st["unmatched"]))
    for _s, _v in result["shops"].items():
        if SHOP_COUNTRY.get(_s):
            _v["cc"] = SHOP_COUNTRY[_s]
    if retired_codes:
        try:
            result = retired_codes.move_all(result, a.titles_out)   # works on a copy
        except Exception as _e:   # a damaged script must never stop the prices
            print("RETIRED NUMBERS: not moved, today's prices are written as they are (%s)" % _e)
    drop_keys_not_live(result, a.titles_out, catalogue)   # LD-119
    tmp = a.out + ".tmp"
    with open(tmp, "w") as f:
        json.dump(result, f, separators=(",", ":"), ensure_ascii=False)
    os.replace(tmp, a.out)
    if not any(v.get("ok") for v in result["shops"].values()):
        print("no shop could be read", file=sys.stderr)
        sys.exit(2)
    if OUT_OF_TIME[0]:
        # reader threads cut short may still be waiting on a shop; leave without waiting for them
        sys.stdout.flush(); sys.stderr.flush()
        os._exit(0)


if __name__ == "__main__":
    main()

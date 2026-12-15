# Brand matcher, 15 December 2026 (LD-109)

Rodrigo said yes at 12:17 UTC. It takes effect at tonight's 22:17 UTC price refresh.

What it does: the shop price read now also recognises each brand's own printed number, with the shop's prefix removed (SPA 64S262, NV-310940, GL-HB-30495, MIN 155 742651, TLV-217A or LV-N208c in the title, the Mattel code after HWyy-, and "#853" for Mini GT). Greenlight, TLV, Hot Wheels, Spark, Minichamps, Norev and Mini GT only. Tomica stays off. Jadlam's 1:64 diecast collection is now read as well.

Rules built in (tools/brand_matcher.py):
- the shop's brand and the catalogue car's brand must be the same, and the shop number must be exactly one catalogue key
- the scale in the title must not contradict the catalogue, and the title must share enough words with the catalogue title (0.4)
- doubtful matches are never written (base number only, several cars for one code, low name agreement, short code in the title only)
- damaged, creased, B-stock, pre-owned, pack or set listings are held back and not written, until the condition and kind tags job stores them labelled
- products and codes the existing rules already matched are never touched, so no existing price moves
- nothing is guessed and no listing is dropped for its price

Final dry run on the 15 December feeds, through the real code path (new cars priced from in-stock listings, none lost, no existing price or link changed): Greenlight 855, TLV 312, Minichamps 155, Hot Wheels 149, Spark 107, Norev 79, Mini GT 9, plus 14 from Jadlam's new collection through the existing rules. Total 1,680 (2,532 cars priced before, 4,212 after). Held back: 386 listings (370 at AGR Models). Doubtful, not written: 886 listings. Every already-matched product (5,437) is judged the same way by the new code.

Switch off: set the environment variable BRAND_MATCHER=off for the job, or delete tools/brand_matcher.py (the hook then does nothing). Revert: git revert the commit; the next refresh drops the new rows on its own, because the page and capture only read what the file holds.

For the job editing refresh_prices.py (ld106-shop-value): the hook is three marked blocks (LD-109) in tools/refresh_prices.py: the import at the top, one call in read_shop and one in main(), each placed after the loop that fills by_sku and by_token and before the url_of or Collector line. If you restructure those, keep the call there: brand_matcher.apply(shop, products, catalogue, by_handle, by_sku, by_token, single=...). single=True where by_sku holds one record per code, False where it holds a list. The only other change is "1-64-diecast" added to the Jadlam collection list. Tested against your working copy of refresh_prices.py with the Collector change: same matches.

Tests: python3 -m unittest tools/test_brand_matcher.py (8 tests, no network).

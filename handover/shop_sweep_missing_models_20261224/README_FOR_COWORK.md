# Missing models from the diecast shop sweeps: handoff for Claude in Cowork (24 December 2026)

This package lists models that diecast shops sell but that are not in the live myMINI164 catalogue. It is read-only groundwork: nothing was pushed live, no git branch or pull request was made, and nothing in Supabase was changed.

## Rules for using this package

- Catalogue rows stay with Claude in Cowork (Rodrigo's 23 December 2026 roles rule).
- Any catalogue change goes on a branch as a pull request for Claude Code to review, and goes live only with Rodrigo's go-ahead.
- p/prices.json must stay untouched on any catalogue push.
- Nothing here is approved for import as it stands. Treat the needs_review files as questions, not as new rows.

## Live catalogue baseline

- Catalogue version 444b80338960, 104,048 rows (saved copy from 23 December 2026).
- Checked again on 24 December 2026 at about 00:32 UK time: the live https://mymini164.com/p/catalogue-app.json is byte-for-byte the same file, so the baseline is still current.
- The 25-shop sweep compared 86,493 listings from 25 shops against this baseline.
- The Rainbow Railways audit of 21 December 2026 was made against an older catalogue (version 6f96131fd0d2, 104,004 rows). Its 45 missing listings were rechecked against 444b80338960 and none of them is in the live catalogue now.

## Source files

- /workspace/shop_sweeps_20261223/combined/missing_products.csv: 20,450 deduplicated shop groups.
- /workspace/shop_sweeps_20261223/combined/REPORT.md: the sweep report (19,656 missing models, 4,829 of them 1:64).
- /workspace/rainbowrailways_audit_20261221/missing_products.csv: 45 Rainbow Railways listings missing on 21 December.
- Price, currency and stock come from the saved shop feeds in /workspace/shop_sweeps_20261223/raw/.
- The build script is build_handoff.py in this folder.

## How the source was split

The 20,450 groups in missing_products.csv have these classification values:

| classification | confidence | groups |
|---|---|---:|
| missing_no_candidate | no_candidate | 18,065 |
| review_name_similar | review_name_similar_code_differs | 983 |
| review_name_similar | review_name_similar_no_code | 608 |
| probably_in_catalogue_code_related | likely_in_catalogue_code_related | 641 |
| likely_non_model | no_candidate or review_name_similar_code_differs | 153 |

The 19,656 counted missing models are missing_no_candidate (18,065) plus review_name_similar (1,591).

From those 19,656:
- 263 more non-model items were found by reviewing titles and shop categories and moved to excluded_or_related.csv: kits and building sets (67), accessories such as shop tools, wheel and tyre packs, key chains, decals, loads, gas pumps, signs and tents (97), figure or doll sets (34), helmet replicas (31), scenery, diorama, workshop and exhibition buildings (18), display cases, covers and risers (6), playsets, track sets and slot-car sets (5), artillery pieces (4), and 1 Transformers toy.
- 20 duplicate groups were removed (the same model listed twice with the same title, where one copy had no code or both had none). The copy with a code was kept. Each removed copy is in excluded_or_related.csv with "duplicate of group N".
- 19,373 sweep models remain.

Models sold "with showcase", "with accessories", "with helmet", or with extra wheels are kept, because they are still vehicle models. Multipacks and sets of cars are kept and marked multipack_or_set = yes.

## Rainbow Railways check (45 listings)

- 3 are already in the 25-shop set: BUR 56011R (group 3870), BUR 59021R (group 3868) and BUR 59126 (group 3880). Rainbow Railways was added as a shop on those rows, and rainbow_railways_sku shows the RR code.
- 5 are non-models and are in excluded_or_related.csv: BUR 30536 playset, BUR 56000BC display, MAT JCB47 advent calendar, MAT JDY15 and MAT JDY16 track sets.
- 37 are unique to Rainbow Railways and were added: 35 to missing_164_high_confidence.csv (10 Bburago 1:64 cars and 25 ERTL 1:64 farm models and farm sets) and 2 to missing_other_scales_high_confidence.csv (MAT JBY77 Hot Wheels ZAMAC multipack and MAT HVR81 Matchbox Basics 8 Pack, whose scale Rainbow Railways does not state). The added rows have group_id RR01 to RR45 and source "Rainbow Railways audit 21 Dec 2026".
- Note: MAT JBY77 is also sold by crazy4diecasts and diecast64, but the sweep left multipacks out of missing_products.csv, so it was not in the 25-shop missing set.

## Files and row counts

| File | Rows | What it holds |
|---|---:|---|
| missing_164_high_confidence.csv | 4,313 | 1:64 models with no similar live row (4,278 from the sweep + 35 from Rainbow Railways) |
| missing_164_needs_review.csv | 533 | 1:64 models with a similar-looking live row whose code differs or is missing |
| missing_other_scales_high_confidence.csv | 13,510 | non-1:64 models (including blank or mixed scales) with no similar live row (13,508 from the sweep + 2 from Rainbow Railways) |
| missing_other_scales_needs_review.csv | 1,054 | non-1:64 models with a similar-looking live row whose code differs or is missing |
| excluded_or_related.csv | 1,085 | everything left out, with exclusion_reason (641 related-code, 153 sweep non-model, 263 title-review non-model, 20 duplicates, 8 Rainbow Railways rows) |
| cowork_missing_models_20261224.zip | | README_FOR_COWORK.md plus the 4 clean CSVs |

Clean total: 19,410 rows (4,846 1:64 and 14,564 other scales).

Check: 19,656 sweep missing - 263 non-models - 20 duplicates + 37 Rainbow Railways = 19,410. All 20,450 sweep groups plus 45 Rainbow Railways listings are in exactly one file.

### Top brands

missing_164_high_confidence.csv (4,313): Hot Wheels 783, Lionel Racing (NASCAR) 616, Greenlight 319, Matchbox 279, Johnny Lightning 99, Maisto 96, Tarmac Works 93, Unknown 89, M2 Machines 85, Auto World 63, Tomica 61, GCD 45, House of Cars Virginia 45, DCM 42, Majorette 35.
Priority brands in this file: Mini GT 30, Kaido House 0, Hot Wheels 783, Matchbox 279, Greenlight 319, M2 Machines 85, Tomica 61, Johnny Lightning 99, Auto World 63, Majorette 35, Tarmac Works 93, Inno64 29, Pop Race 22, Maisto 96, Bburago 28, Jada 21.

missing_164_needs_review.csv (533): M2 Machines 68, Tomica 62, Greenlight 44, Johnny Lightning 33, Hot Wheels 25, Inno64 22, Mini GT 21, Matchbox 21, Auto World 21, Majorette 19, Unknown 18, BM Creations 17, Era Car 17, Para64 16, Bburago 12.
Priority brands in this file: Mini GT 21, Kaido House 6, Hot Wheels 25, Matchbox 21, Greenlight 44, M2 Machines 68, Tomica 62, Johnny Lightning 33, Auto World 21, Majorette 19, Tarmac Works 1, Inno64 22, Pop Race 7, Maisto 2, Bburago 12, Jada 0.
By confidence: 387 review_name_similar_code_differs and 146 review_name_similar_no_code.

missing_other_scales_high_confidence.csv (13,510): Unknown 1,913, Hot Wheels 977, Lionel Racing (NASCAR) 767, Edicola 619, IXO 538, Minichamps 525, Norev 454, BBR 365, Matchbox 345, Bburago 324, Best Model 262, Herpa 262, Corgi 234, PCX87 233, Solido 230.
Scales: 1:43 4,541, 1:18 2,777, blank 2,317, 1:24 1,544, 1:87 1,012, 1:8 346, and smaller groups.

missing_other_scales_needs_review.csv (1,054): Unknown 276, Minichamps 79, IXO 65, Bburago 53, Solido 53, Matchbox 49, Maisto 40, Greenlight 27, Maxichamps 27, Johnny Lightning 25, Norev 25, M2 Machines 23, Jada 21, Sun Star 21, Welly 21.
By confidence: 595 review_name_similar_code_differs and 459 review_name_similar_no_code.

## Sort order

Each clean CSV is sorted by brand priority: Mini GT, Kaido House, Hot Wheels, Matchbox, Greenlight, M2 Machines, Tomica, Johnny Lightning, Auto World, Majorette, Tarmac Works, Inno64, Pop Race, Maisto, Bburago, Jada, then all other brands alphabetically. Inside a brand, rows are sorted by code, then title. brand_priority gives the rank (1 to 16 for the priority brands, 17 for the others).

## Column definitions

The first 20 columns are copied unchanged from the sweep file.

| Column | Meaning |
|---|---|
| group_id | Sweep group number (1 to 20,450). Rainbow Railways rows added here use RR01 to RR45. |
| classification | missing_no_candidate (high confidence) or review_name_similar (needs review). |
| confidence | no_candidate, review_name_similar_code_differs or review_name_similar_no_code. |
| brand | Cleaned brand name. "Unknown" means the shop gave no usable brand. Some labels are shop names, for example "House of Cars Virginia". |
| brand_raw | Brand as the shop gave it. |
| code | Model code found by the sweep (maker code). May be blank. |
| title | Shop title. |
| scales | Scale or scales seen in the listings, for example 1:64 or 1:18/1:43. May be blank. |
| is_1_64 | yes if any listing gives 1:64. |
| shops | Shops that list the model, separated by "; ". |
| n_shops | Number of shops. |
| n_listings | Number of shop listings grouped together. |
| skus | Shop SKUs, separated by "; ". |
| shop_barcodes | GS1-valid barcodes from the shops, separated by "; ". No barcode appears in more than one group. |
| shop_image_urls | Shop image URLs, separated by "; ". |
| shop_urls | Shop product page URLs, separated by "; ". |
| possible_catalogue_id | For review rows, the live catalogue id of the similar-looking row. |
| possible_catalogue_brand | Brand of that live row. |
| possible_catalogue_title | Title of that live row. |
| possible_score | Title similarity score of that live row (0 to 1). |

Columns added for this package:

| Column | Meaning |
|---|---|
| source | "25-shop sweep" or "Rainbow Railways audit 21 Dec 2026". |
| brand_priority | Sort rank described above. |
| multipack_or_set | yes if the title looks like a multipack or set of cars. |
| possible_duplicate_of | For an uncoded row whose title matches one or more coded rows, the group_id(s) of those coded rows. The row is kept, but check it before adding. |
| rainbow_railways_sku | Rainbow Railways SKU, for added RR rows and for sweep rows that RR also sells. |
| price_first | Price of the first shop listing, as a decimal number. |
| currency_first | Currency of price_first. Shopify feeds give no currency, so for those shops it is set by shop country: Jadlam and Modelmatic GBP, Einszu64 EUR, House of Cars Virginia, JCAR Diecast and Lot 57 Supplies USD (the last two from the project's price job and store registry). Every priced row now has a currency. |
| stock_first | Stock of the first listing: in stock, out of stock or backorder, plus ", pre-order" when the listing is a pre-order. |
| shop_offers | Every listing as "shop: price currency (stock)", separated by "; ". |
| exclusion_reason | Only in excluded_or_related.csv: why the row was left out. |

Prices and stock are as saved when the feeds were downloaded (23 December 2026), not live.

## Known limits

- Matching is by code and title. A needs_review row may already be in the catalogue under another code, so check possible_catalogue_id first.
- 29 possible-duplicate rows are flagged but kept (1 in the 1:64 high-confidence file, 26 in the other-scales high-confidence file, 2 in the other-scales review file).
- 815 rows in the 1:64 high-confidence file and 3,304 in the other-scales high-confidence file have no code, so they need a code found from the shop page or image before they become catalogue rows.
- Brand labels such as "Unknown" need a brand assigned.

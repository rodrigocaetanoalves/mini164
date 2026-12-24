# Barcode audit v2 (23 Dec 2026, read-only)

Input: `final/clean_barcodes.csv` / `.json`, 2,801 rows (421 at 1:64). Nothing was written to git, GitHub, Supabase or p/prices.json.

## Result
- **Kept: 2,795** (419 at 1:64). **Dropped: 6**, all from the low-title-similarity group.
- All 2,801 codes are 13 digits with a valid GS1 check digit; no duplicate barcodes and no duplicate catalogue IDs.

## Prefix 6900000 (12 Werk83, 1:18)
**Verdict: kept, all 12.** 690 is a GS1 China prefix, not a restricted/in-store range (those are 02x and 2xx). The 6900000... codes appear as the EAN/GTIN on Werk83 product pages at independent retailers, including CK-Modelcars, so they are Werk83's own retail EANs rather than a shop placeholder. The 12 codes run in sequence by model (6900000183250 ... 6900000183540), which fits a manufacturer block.
Caveat: the dazsmodels.co.uk page for W1807910 currently shows EAN 6900000183250, which is W18046002's code (a shop copy error). CK-Modelcars lists W1807910 as 6900000183540, which matches our staged value, so it was kept.

## Prefix 9581015 (73 rows: 43 Tarmac Works, 30 IXO)
**Verdict: kept, all 73; no mismatches found.** 958 is GS1 **Macau, China** (not Hong Kong as the brief assumed). The block belongs to Tarmac Works. All 30 IXO rows are IXO's LEGT line (Porsche 911 RSR/GT3, Porsche 963, Ford Mustang GT3, Mercedes-AMG GT3 endurance racers), the LEGT "Le Mans" range produced with Tarmac Works, and the shop titles match the catalogue titles. No IXO row with this prefix is a mismatch.

## Other prefixes checked
- Leading 0 (639 rows): 12-digit UPC-A codes padded to 13, normal for US brands (Hot Wheels, AUTOart, Sun Star, Greenlight). Valid.
- 968... (30 rows, mostly Werk83 9681015..., also some Tarmac Works, KK Scale, IXO): a GS1 prefix range, not a placeholder. Kept. One oddity, T64G-TL015-PU 9680016716983, is valid and was kept.
- No 000000 / 111111 / 200000 / 999999 / sequential dummy codes or store-internal codes found.

## 136 low_title_similarity_code_match rows
Every row was compared by catalogue brand/code/model/scale/title against the shop title, shop and URL. **Kept 130, dropped 6.**

| catalogue_id | brand | reason dropped |
|---|---|---|
| GT565 | GT Spirit 1:18 | Colour conflict: catalogue Neon Green vs shop Yellow |
| HW22-HFF42 | Hot Wheels 1:64 | Bundle: shop "Exotic Envy mix of 5 cars in special container" |
| 1300 | Welly 1:24 | Colour/variant conflict: catalogue yellow vs shop "Red w/ Surfboard" |
| AMC019642 | Norev 1:18 | Year conflict: catalogue Méhari 1983 vs shop Méhari 1970 |
| 54100-F | Greenlight 1:64 | Livery conflict: catalogue "Joyriding Gina" vs shop Indianapolis 500 pace car |
| 18RMC247B.22 | IXO 1:18 | Catalogue title is a two-car set (i20 N #1 + GR Yaris #69); shop lists the single i20 N |

Kept examples where the wording differs but the model is the same: Hot Wheels Premium rows whose shop titles add the series name (Jay Leno's Garage, Fast & Furious, World Tour); Norev French colour names translated to English (Vert Colvert = Mallard Green); KK Scale German titles; Spark rows whose shop titles are shorter; 4852 Sun Star (the dazs page title reads "Ford Escort Mk2 RS1800 Wilson", matching the catalogue's M. Wilson); S1958 and SG410, whose dazs URLs have stale slugs for other models, but the live page title and EAN match the catalogue code and the staged barcode.
Borderline rows kept because the product code matches exactly and nothing contradicts it: KS-080-535 (GCD 4Runner "Light Modified" vs "TRD PRO Overland"), RAC386X (IXO T2 "Service Team" vs "Martini Porsche Safari"), MCG18660 (colour wording), LMM135 (1988 vs 1990). These are worth a glance if Claude Code wants to be strict.

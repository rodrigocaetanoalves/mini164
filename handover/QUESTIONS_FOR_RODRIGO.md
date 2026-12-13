# Questions for Rodrigo

Decisions only Rodrigo can make. Each item says what is ready and what happens once he answers. Newest at the bottom.

## 1. 87 Mini GT numbers with no car: how to show "status unknown" (13 Dec 2026)

Your decision (relayed 13 Dec): numbers whose car no source identifies go on the site as "Unidentified", status unknown. The 27 existing untitled rows were relabelled "Unidentified" on 13 Dec (commit 1fab265fb, titles only).

Blocker for the 87 new rows: the app has no "status unknown". A row is either released (s=1) or not yet released (s=0), and every s=0 row shows a "pre-order" pill. So there is no honest way to add them with catalogue data alone. Options:

- (a) Add them as released (s=1) with title "Unidentified". They count, but they claim a release nobody has confirmed.
- (b) Add them as not released (s=0). They count in "Released vs pre-order" as pre-orders and show a "pre-order" pill, which is wrong for cancelled numbers.
- (c) First add a "status unknown" state to the app (an app change, for whoever now does app work), then add the 87 with it. The 27 relabelled rows would move to it too; today they still say released.

Ready to add the moment you choose: MGT01183, MGT01184, MGT01189, MGT01253, MGT01254, MGT01255, MGT01257, MGT01258, MGT01259, MGT01260, MGT01261, MGT01262, MGT01263, MGT01264, MGT01265, MGT01266, MGT01267, MGT01268, MGT01269, MGT01270, MGT01271, MGT01272, MGT01273, MGT01274, MGT01275, MGT01276, MGT01277, MGT01278, MGT01279, MGT01280, MGT01281, MGT01282, MGT01283, MGT01284, MGT01285, MGT01286, MGT01287, MGT01288, MGT01289, MGT01290, MGT01291, MGT01292, MGT01293, MGT01294, MGT01295, MGT01296, MGT01297, MGT01298, MGT01299, MGT01300, MGT01323, MGT01332, MGT01347, MGT01351, MGT01357, MGT01358, MGT01378, MGT01397, MGT01398, MGT01399, MGT01400, MGT01401, MGT01402, MGT01403, MGT01404, MGT01405, MGT01406, MGT01407, MGT01408, MGT01409, MGT01410, MGT01411, MGT01425, MGT01426, MGT01427, MGT01428, MGT01431, MGT01432, MGT01433, MGT01434, MGT01437, MGT01438, MGT01448, MGT01449, MGT01450, MGT01451, MGT01452. Each one is checked on Mini GT's product and news pages, diecast.org, the full 1-64 Specialist catalogue and web search (13 Dec 2026). MGT00731 stays out.

## 2. Supabase (13 Dec 2026): answered by the repo, nothing needed

The workflow "Publish catalogue to Supabase" runs on every push that changes catalogue_publish.txt and sends it to public.catalogue_releases through publish_catalogue. Every catalogue push this session appends its rows to catalogue_publish.txt, and the runs succeeded (for example the 89 Hot Wheels rows, run 49131907418). So new rows reach Supabase without anyone writing to it by hand. No decision needed unless you want something different.

## 3. Mini GT, TSM-Model and TopSpeed release dates: the maker's sites give none (13 Dec 2026)

Mini GT's, TSM-Model's and TopSpeed's own product pages show only item number, scale, marque and a status (Released, Pre-order). No release date or month appears anywhere on them, and Mini GT's news pages give event dates, not release months. diecast.org leaves Date Issued empty for Mini GT, and its Model Year is the year of the real car.

The only date the maker's site carries is the upload time inside each product photo's file name (for example 2026-09-29 for MGT01166). That is when Mini GT posted the product, which is usually the announcement, months before release. Using it would fill year and month for almost every Mini GT, TSM and TopSpeed row, but as an announcement date, not a release date.

Options: (a) leave year and month blank where no source gives a release date (current rule); (b) store the maker's posting month in its own field, shown as "announced", and let "Newest release first" fall back to it (needs an app change); (c) put the posting month into year and month as if it were the release month. I recommend (a) or (b), not (c).

## 4. BBR: 116 products on the maker's site, release status not readable (13 Dec 2026)

bbrmodels.it lists 116 products not on myMINI164 (54 PROJECT 18, 27 BBR CONCEPT43, 8 CONCEPT 18, 7 BBRSC64 1:64, 6 die-cast 1:18, 5 BBR18, 4 BBR12 and others). The listing tiles give code, name and series, so the scale is known. Released or pre-order is only on each product page, and those pages kept failing from here (the site resets the connection and later stopped answering). I will try them again. If they still fail, the choice is: (a) wait until they can be read; (b) add the 116 as released, which may be wrong for announced cars. I recommend (a).

## 5. About 16,000 rows show the real car's year as the release year (13 Dec 2026)

In many brands the year field holds the year of the real car, taken from the title, not the year the model came out. Count of rows with a year before 1990, and how many have that same year in the title: Spark 3,962 (3,941), Minichamps 1/43 2,189 (all), Norev 1,531 (all), Minichamps 1/18 899 (all), KK Scale 669 (all), Sun Star 1/18 548 (all), Maxichamps 473 (all), IXO Classic Road Cars 365 (all), Solido 1/18 354 (all), Greenlight 335 (all), ACME 324 (all), and more. The app then shows, for example, "Released 1971" on a recent Spark model and puts it at the bottom of "Newest release first". Recent years copied from titles (a 2023 race car, say) are probably the same problem but cannot be told apart by count alone.

Johnny Lightning had the same problem; 77 of those rows were corrected on 13 Dec from the maker's own due months.

Options: (a) move the year to the real-car year field (cyr) and leave the release year blank where no source gives one; (b) leave as is. (a) follows the rule "never guess a date, leave it blank". It lowers the "real year" count from 55,356 a lot, so it is your call. Nothing has been changed for these brands.

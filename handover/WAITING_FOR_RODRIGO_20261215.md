# Waiting for Rodrigo, 15 December 2026

Short list, in the order to approve. Nothing below is live or applied unless it says so.

1. GitHub access. Each push of index.html to main raises an approval card, and the gh command line on the box is not signed in. You only need to approve the cards as they come.

2. Photo form fixes, branch ld94-community-photo-fixes (head 5d9a8e5df). On screen: a styled "Choose a photo" button that shows the chosen file name, and a compact "Post a photo" button on phones. Screenshots: /workspace/screens/ld94/.

3. Notes sweep, pull request 26 (https://github.com/rodrigocaetanoalves/mini164/pull/26, open, head 4c1cb71f7). On screen: the long grey notes and explanations are hidden across the catalogue, garage, want list, duplicates, portfolio and statistics. Short chips and the three-bar confidence meter replace them, and a price with no source is not shown. No control is removed.

4. Plan A text fixes, branch ld99-plan-a-text-fixes (head 66417e0ac). On screen: the limit sheet says 100 cars before the server status loads, the founding notice shows 100, and the theme picker tells screen readers which theme is selected.
   Items 2, 3 and 4 each add a block at the end of index.html. Whichever goes in later needs sync_from_live.py and its block renumbered. Claude is told before each index.html push.

5. Database migrations, backup first, then apply:
   a. ld99_free_cap: paywall_config.free_cap and the one stored founding notice go from 25 to 100.
   b. ld99_bonus_slots: admins get the real invite bonus in the allowance function.
   c. members_paid_enabled stays off until you confirm the privacy line for members' paid prices, then it can be switched on.

6. Wording:
   a. Terms and refunds, branch ld95-terms-plan-a (head e4d9b6d47, compare https://github.com/rodrigocaetanoalves/mini164/compare/main...ld95-terms-plan-a). Old and new text: handover/TERMS_WORDING_20261215.md on that branch.
   b. privacy.html, already live from Claude's push: "You can use it free for up to 100 cars, with more when friends you invite join". Please confirm this line too.

7. Smaller decisions:
   a. Shopify shop price reading: please confirm in your own words that public shop prices may be read once a day.
   b. Freshness: each shop needs a maximum age in market_sources.max_age_hours. None is set, so the nightly job 14 does nothing yet.
   c. Price file timing: GitHub starts the daily price refresh about 11 hours late. As a stopgap, daily metrics job 13 now also runs at 13:10 and 21:10 UTC. One option is to move the workflow to 17 22 * * *.

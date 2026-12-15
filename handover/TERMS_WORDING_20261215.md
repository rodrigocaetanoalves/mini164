# Terms and refunds wording, Plan A (15 December 2026)

Status: awaiting Rodrigo's approval before merge. Prepared as a pull request only, not merged and not live.

Plan A has been live since 15 December 2026: free accounts hold 100 cars, plus 25 more for each friend who joins through the invite link and adds at least 10 cars, up to 250 in total; the Collector plan (£1.99 a month or £14.99 a year) has no car limit. The terms and refunds pages still described the old 25 car free plan. The new wording follows the live pricing page (pricing/index.html).

## terms.html

Date
- Old: MYMINI164 · last updated 11 December 2026
- New: MYMINI164 · last updated 15 December 2026

Short version
- Old: You can use it free for up to 25 cars, or subscribe for no limit.
- New: You can use it free for up to 100 cars, plus 25 more for each friend who joins through your link and adds at least 10 cars, up to 250 in total, or subscribe for no limit.

Free plan list
- Old: The free plan holds up to 25 cars that you own or have on the way. Your want list does not count towards the 25, and the catalogue and the community features are free for everybody.
- New: The free plan holds up to 100 cars that you own or have on the way, plus 25 more for each friend who joins through your link and adds at least 10 cars, up to 250 in total. Your want list does not count towards the 100, and the catalogue and the community features are free for everybody.

Subscription ends
- Old: If your subscription ends and you hold more than 25 cars, nothing is deleted or hidden, but you cannot add another owned car, or one on the way, until you are back under 25 or you subscribe again.
- New: If your subscription ends and you hold more cars than your free allowance, nothing is deleted or hidden, but you cannot add another owned car, or one on the way, until you are back within your free allowance or you subscribe again.

"not count towards the 25" and "back under 25" were not in the original list, but they are the same old 25 car limit, so they were changed too. The subscription ends wording follows the pricing page ("more cars than your free allowance", "back within your free allowance").

## refunds/index.html

Date
- Old: MYMINI164 · last updated 11 December 2026
- New: MYMINI164 · last updated 15 December 2026

Free and paid plan box
- Old: The free plan holds up to 25 cars and costs nothing. The paid plan removes the 25 car limit and costs £1.99 a month or £14.99 a year, including VAT.
- New: The free plan holds up to 100 cars, plus 25 more for each friend who joins through your link and adds at least 10 cars, up to 250 in total, and costs nothing. The paid plan removes the car limit and costs £1.99 a month or £14.99 a year, including VAT.

## Not changed

index.html was not touched. There is no builder source copy of these pages: builder treats terms.html, privacy.html and refunds/ as static files copied as they are.

Other places that still mention the old 25 car free plan, left unchanged for a separate decision:
- privacy.html: Claude's push (2779b6593, 15 December 2026) already changed it to "You can use it free for up to 100 cars, with more when friends you invite join", so it no longer says 25.
- builder/src/app_suffix.js line 6016: the base "The free plan holds up to 25 cars that you own or have on the way..." text for #capplan. The live Plan A block rewrites it when Plan A is on.
- builder/src/app_suffix.js line 12170: founding message fallback "The free plan now holds " + (p.free_cap || 25) + " cars".
- handover/PRICING_PLAN_A.md line 3 and handover/pricing-today.html: records of the old pricing page, historical only.

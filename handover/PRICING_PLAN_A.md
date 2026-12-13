# Pricing page and Plan A

The pricing page is a static file. It cannot read `paywall_config.plan_a`. While that column is false, `pricing/index.html` stays the wording that is live today (free for up to 25 cars). The Plan A wording is not on the public pricing page.

Two files sit here, ready to copy:

- `handover/pricing-today.html` is the page that is live now.
- `handover/pricing-plan-a.html` is the Plan A page (100 free cars, invite slots up to 250, the Collector plan).

## Turn the wording on

Do this in the same change as setting `plan_a` to true, not before.

```
cp handover/pricing-plan-a.html pricing/index.html
```

Commit that copy and push it to main. The public page at https://mymini164.com/pricing/ changes only when that commit is on main.

## Turn the wording off

Do this in the same change as setting `plan_a` back to false.

```
cp handover/pricing-today.html pricing/index.html
```

Commit that copy and push it to main.

The database switch and this copy are two steps. The app follows `paywall_config.plan_a` on its own. The pricing page follows only this copy.

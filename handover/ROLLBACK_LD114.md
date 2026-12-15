# LD-114 rollback

This commit removes 732 undated Where to buy rows from `builder/src/shelf.json` and points `index.html` at the rebuilt bundle. The rows had a price and a shop link and no check date.

To put those rows back, revert this commit:

```
git revert <this commit>
```

The revert restores `builder/src/shelf.json` and the `APP_URL` line in `index.html`. The previous bundle, `p/app-3fe702f84445.js`, stays in the tree, so the reverted page still has a file to load. Do not delete older bundles while reverting.

Rows this commit removed:

| Shop | Rows |
| --- | ---: |
| Gadsby's (gadsbyscollectables.co.uk) | 362 |
| horizondiecast.com | 106 |
| bigboytoysus.com | 70 |
| modelcars.com | 68 |
| lot57suppliesdiecastshop.com | 35 |
| downskale.com | 29 |
| www.1-64specialist.com | 28 |
| littlelucastoys.com | 18 |
| diecastmanshop.com | 16 |
| **Total** | **732** |

Those 732 rows sit on 566 cars. The dated shop 1-64 Specialist (market_sources id 1) was not removed: all 342 of its rows stay. Revert does not need to touch that shop, the market value sources in the detail files, `p/prices.json`, or `catalogue_publish.txt`.

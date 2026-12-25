# invoice-inbound tests

Run from `supabase/functions/invoice-inbound/`:

```
deno test --allow-read tests/invoice_inbound_test.ts
```

The suite parses nine anonymised email fixtures, matches them against a local catalogue stub (no live Supabase), and checks Option B rules: Delivery notes, discount blocks, trailing-parenthesis codes, prefix lookups, hyphen-insensitive fallback (`limit(50)`), all-digit brand guards, collision safety, concurrency of 4, and a 12-lookup cap.

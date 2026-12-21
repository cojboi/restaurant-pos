# Palm Kitchen · React point of sale

A counter-service exercise using fictional food and drink orders. Choose dishes, check stock, complete a simulated sale and print the latest receipt. Prices are whole Nigerian naira. No money changes hands.

## Run locally

Use Node 24 and npm.

```sh
npm install
npm test
npm run build
npm start
```

Open http://127.0.0.1:8080. The build also creates a static site in dist/. The CI run publishes that directory as the palm-kitchen artifact.

## Try the counter

1. Add two portions of smoky jollof and one zobo. Check that the order totals ₦7,300.
2. Complete the order. The receipt retains the original quantities, the basket clears and rice stock drops from 12 to 10.
3. Start a second order and clear it. Committed stock should stay unchanged.

[React source](app.tsx) · [Tests](app.test.ts) · [CI](https://github.com/cojboi/restaurant-pos/actions)

The checkout function validates the entire basket before returning a new stock snapshot. Tests cover invalid quantities, receipt snapshots and selling the last unit. Session state is held in the browser. Refreshing clears sales. A real multi-counter system needs a transactional backend, reconciliation and access controls.

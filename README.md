# Nested Playwright teardown deadlock repro

Hypothesis: chaining `teardown` on teardown projects (`A → B → C`) makes Playwright’s phase scheduler deadlock, so cleanup tests show as **did not run**.

## Runs

```bash
npm install
npx playwright install chromium   # not required for these file-only tests

# Nested chain (expected: teardowns did not run)
npm run test:nested
cat run-log.txt

# Flat single teardown (expected: teardown-a runs)
npm run test:flat
cat run-log.txt
```

Same Playwright version as Broadway CI: **1.58.2**.

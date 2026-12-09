# Nested Playwright teardown deadlock repro

Chaining `teardown` on teardown projects (`A → B → C`) makes Playwright’s phase scheduler deadlock, so cleanup tests show as **did not run**.

See [BUG_REPORT.md](./BUG_REPORT.md) for the full issue text.

## Runs

```bash
npm install

# Nested chain (expected: teardowns did not run)
npm run test:nested
cat run-log.txt

# Flat single teardown (expected: teardown-a runs)
npm run test:flat
cat run-log.txt
```

Reproduced on Playwright **1.58.2** and **1.65.2**.

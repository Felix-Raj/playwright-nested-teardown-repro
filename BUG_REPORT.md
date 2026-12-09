# [Bug]: Nested project teardowns deadlock and never run ("did not run")

### Version
1.65.2 (also reproduced on 1.58.2)

### Steps to reproduce

1. Clone https://github.com/REPLACE_OWNER/playwright-nested-teardown-repro
2. `npm install`
3. Run the nested chain:

```bash
npm run test:nested
```

4. Observe: setup and tests pass; all teardown projects are **did not run**
5. Control (single teardown, no nesting):

```bash
npm run test:flat
```

6. Observe: `teardown-a` runs and the suite is fully green

Minimal config shape that fails:

```ts
projects: [
  { name: 'setup', testMatch: /setup\.ts/, teardown: 'teardown-a' },
  { name: 'tests', testMatch: /app\.spec\.ts/, dependencies: ['setup'] },
  { name: 'teardown-a', testMatch: /teardown-a\.ts/, teardown: 'teardown-b' },
  { name: 'teardown-b', testMatch: /teardown-b\.ts/, teardown: 'teardown-c' },
  { name: 'teardown-c', testMatch: /teardown-c\.ts/ },
]
```

### Expected behavior

Teardown projects should run in declaration order after dependents finish:

1. `teardown-a`
2. `teardown-b`
3. `teardown-c`

Alternatively, if nested `teardown` on a teardown project is unsupported, config loading should fail with a clear error (similar to “Teardown project must not have dependencies”).

### Actual behavior

```
Running 5 tests using 1 worker
  ✓  1 [setup] › tests/setup.ts › setup runs
  ✓  2 [tests] › tests/app.spec.ts › app test runs

  3 did not run
  2 passed
```

None of `teardown-a`, `teardown-b`, or `teardown-c` execute. Exit code is 0.

With `NESTED=0` (only `setup → teardown-a`), all three tests pass and cleanup runs.

### Additional context

**Root cause (scheduler):** When building “projects that must finish before this teardown,” Playwright walks setup dependents **and nested `.teardown` links** (`buildDependentProjects` in `projectUtils.js`). For nested chains that produces a circular wait:

- `teardown-b` waits for `teardown-a` (intended: `teardown-a` declares `teardown: 'teardown-b'`)
- `teardown-a` also waits for `teardown-b` (unintended: nested teardown walk while scheduling `teardown-a`)

Neither project can enter a phase, so they (and further nested teardowns) stay **did not run**. No config error is raised.

Config already rejects `dependencies` on teardown projects, but still allows `teardown` on a teardown project.

Docs only show a single teardown attached to a setup project; nested teardown chains are not documented.

This is independent of test failures: the deadlock happens on a fully passing run.

### Environment

```
  System:
    OS: macOS 27.2.1
    CPU: (10) arm64 Apple M1 Pro
    Memory: 16.00 GB
  Binaries:
    Node: 22.18.0
    npm: 11.5.2
  npmPackages:
    @playwright/test: 1.65.2 => 1.65.2
```

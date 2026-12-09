import { defineConfig } from '@playwright/test';

/**
 * Minimal repro for nested teardown deadlock hypothesis.
 *
 * Nested mode (default): setup → teardown-a → teardown-b → teardown-c
 * Flat mode (NESTED=0):  setup → teardown-a only
 */
const nested = process.env.NESTED !== '0';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  projects: [
    {
      name: 'setup',
      testMatch: /setup\.ts/,
      teardown: 'teardown-a',
    },
    {
      name: 'tests',
      testMatch: /app\.spec\.ts/,
      dependencies: ['setup'],
    },
    {
      name: 'teardown-a',
      testMatch: /teardown-a\.ts/,
      ...(nested ? { teardown: 'teardown-b' } : {}),
    },
    ...(nested
      ? [
          {
            name: 'teardown-b',
            testMatch: /teardown-b\.ts/,
            teardown: 'teardown-c',
          },
          {
            name: 'teardown-c',
            testMatch: /teardown-c\.ts/,
          },
        ]
      : []),
  ],
});

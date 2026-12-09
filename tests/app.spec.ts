import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const marker = path.join(__dirname, '..', 'run-log.txt');

test('app test runs', async () => {
  fs.appendFileSync(marker, 'tests\n');
  console.log('TESTS ran');
  expect(true).toBe(true);
});

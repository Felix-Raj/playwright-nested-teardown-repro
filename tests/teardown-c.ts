import { test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const marker = path.join(__dirname, '..', 'run-log.txt');

test('teardown-c runs', async () => {
  fs.appendFileSync(marker, 'teardown-c\n');
  console.log('TEARDOWN-C ran');
});

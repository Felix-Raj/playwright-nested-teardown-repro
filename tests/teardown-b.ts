import { test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const marker = path.join(__dirname, '..', 'run-log.txt');

test('teardown-b runs', async () => {
  fs.appendFileSync(marker, 'teardown-b\n');
  console.log('TEARDOWN-B ran');
});

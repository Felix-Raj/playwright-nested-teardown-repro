import { test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const marker = path.join(__dirname, '..', 'run-log.txt');

test('teardown-a runs', async () => {
  fs.appendFileSync(marker, 'teardown-a\n');
  console.log('TEARDOWN-A ran');
});

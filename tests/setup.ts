import { test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const marker = path.join(__dirname, '..', 'run-log.txt');

test('setup runs', async () => {
  fs.writeFileSync(marker, 'setup\n');
  console.log('SETUP ran');
});

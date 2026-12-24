import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

// ADR-004: a page registers the icons its data names, so every `icon` in src/data must be one of
// the set in icons.ts.
test('every icon a data file names exists in the icon set', () => {
  const icons = readFileSync('src/app/ui/atoms/icon/icons.ts', 'utf8');
  const names = new Set([...icons.matchAll(/\bname: '([^']+)'/g)].map((m) => m[1]));
  assert.ok(names.size > 200, `read ${names.size} icon names from icons.ts`);
  const missing = readdirSync('src/data')
    .filter((f) => f.endsWith('.json'))
    .flatMap((f) =>
      [...readFileSync(join('src/data', f), 'utf8').matchAll(/"icon":\s*"([^"]+)"/g)]
        .map((m) => m[1])
        .filter((n) => !names.has(n))
        .map((n) => `${f}: ${n}`),
    );
  assert.deepEqual(missing, []);
});

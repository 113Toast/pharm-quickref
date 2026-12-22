import assert from 'node:assert/strict';
import { test } from 'node:test';
import { packTexts, unpackText } from '../scripts/lib/pack.mjs';

test('離線包：還原後與原檔相同，重複的側欄只存一次', () => {
  const side = '<details><summary>利尿劑</summary></details>'.repeat(3);
  const files = {
    'a.html': `<html>${side}<main>甲</main></html>`,
    'b.html': `<html>${side}<main>乙</main></html>`,
    'c.js': 'const s = "<main>";',
  };
  const pack = packTexts(files);
  for (const p of Object.keys(files)) assert.equal(unpackText(pack, p), files[p]);
  assert.equal(pack.chunks.filter((c) => c.startsWith('<details')).length, 1);
});

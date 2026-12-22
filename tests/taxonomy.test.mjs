import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../scripts/lib/terms.mjs';
import { GROUPS, SYSTEMS, buildTree, taxonomyErrors } from '../src/data/taxonomy.mjs';

const { drugs, diseases } = loadSite();

test('每個藥與治療學頁都有導覽位置', () => {
  assert.deepEqual(taxonomyErrors(drugs, diseases), []);
  const tree = buildTree(drugs, diseases);
  assert.equal(new Set(tree.flatMap((t) => t.groups.flatMap((g) => g.drugs.map((d) => d.id)))).size, drugs.length);
  assert.equal(tree.reduce((n, t) => n + t.diseases.length, 0), diseases.length);
});

test('科別與藥類名稱不重複', () => {
  assert.equal(new Set(SYSTEMS).size, SYSTEMS.length);
  assert.equal(new Set(GROUPS).size, GROUPS.length);
});

test('新藥沒填或填錯分類時指出檔名', () => {
  const errs = taxonomyErrors([...drugs, { id: 'newdrug', data: {} }, { id: 'typo', data: { groups: ['利尿藥'] } }], diseases);
  assert.equal(errs.length, 2);
  assert.match(errs[0], /newdrug\.md 沒有 groups/);
  assert.match(errs[1], /typo\.md.*利尿藥/);
});

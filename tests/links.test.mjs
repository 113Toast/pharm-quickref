import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildMatcher, doseText, expandDoses, linkHtml, loadSite } from '../scripts/lib/terms.mjs';
import rehypeAutolink from '../scripts/rehype-autolink.mjs';

const text = (value) => ({ type: 'text', value });
const el = (tagName, ...children) => ({ type: 'element', tagName, properties: {}, children });
const run = (path, ...children) => {
  const tree = { type: 'root', children };
  rehypeAutolink()(tree, { path: `/x/src/content/${path}.md` });
  return tree;
};
const links = (n) => [...(n.tagName === 'a' && n.properties.href ? [n.properties.href] : []), ...(n.children || []).flatMap(links)];

test('長詞優先、字界、大小寫與歧義', () => {
  const m = buildMatcher([['heparin', 'h'], ['AF', 'af'], ['valsartan', 'v'], ['sacubitril/valsartan', 'sv'], ['DOAC', 'a'], ['DOAC', 'b']]);
  const hit = (s) => m.split(s).filter((x) => x.target).map((x) => x.target);
  assert.deepEqual(hit('Sacubitril/valsartan 與 valsartan'), ['sv', 'v']);
  assert.deepEqual(hit('heparinoid、SAFE、af'), []);
  assert.deepEqual(hit('AF用Heparin'), ['af', 'h']);
  assert.deepEqual(hit('DOAC'), []);
  assert.equal(m.split('AF用Heparin。').map((x) => x.text).join(''), 'AF用Heparin。');
});

test('疾病頁：每次提到的藥都連結，標題、既有連結、程式碼不連', () => {
  const t = run('diseases/hypertension', el('h2', text('Losartan')), el('p', text('losartan 之後再 losartan')), el('p', el('a', text('losartan')), el('code', text('losartan'))), el('td', el('strong', text('amlodipine'))));
  assert.deepEqual(links(t), ['/drugs/losartan.html', '/drugs/losartan.html', '/drugs/amlodipine.html']);
});

test('藥物頁：病名連到疾病頁或章節，不把肺高血壓當高血壓', () => {
  assert.deepEqual(links(run('drugs/labetalol', el('li', text('高血壓急症、高血壓、肺高血壓、抗心律不整藥')))), ['/diseases/hypertension.html#高血壓急症', '/diseases/hypertension.html']);
  assert.deepEqual(links(run('drugs/warfarin', el('li', text('見〈VTE〉頁')))), ['/diseases/vte.html']);
});

test('沒有藥物頁的藥不產生連結', () => {
  assert.deepEqual(links(run('diseases/heart-failure', el('p', text('goserelin、triptorelin')))), []);
});

test('劑量只從資料讀取；引用錯誤會讓建置失敗', () => {
  const d = loadSite().doses.get('carvedilol.hf');
  assert.equal(doseText('carvedilol', 'hf', 'start'), d.start);
  assert.equal(expandDoses('A {{carvedilol.hf.dose}} B'), `A ${d.dose} B`);
  assert.throws(() => doseText('carvedilol', 'nope'));
  assert.throws(() => run('diseases/vte', el('p', text('{{carvedilol.nope}}'))));
});

test('藥物分類名稱不連到單一藥物', () => {
  assert.deepEqual(links(run('diseases/pneumonia', el('p', text('macrolide、carbapenem、statin、ACEI、DOAC、FQ、SGLT2i、aminoglycoside')))), []);
});

test('摘要文字會跳脫 HTML', () => {
  assert.equal(linkHtml('<b> K<5 & losartan', 'disease'), '&lt;b&gt; K&lt;5 &amp; <a class="al" href="/drugs/losartan.html">losartan</a>');
});

test('來源標記〔…〕裡的病名不加連結', () => {
  assert.deepEqual(links(run('drugs/amiodarone', el('p', text('AF 維持〔2023 ACC/AHA AF〕')))), ['/diseases/arrhythmia.html']);
});

test('phenytoin 當量的 PE 不連到肺栓塞，DVT／PE 仍會連', () => {
  assert.deepEqual(links(run('drugs/phenytoin', el('p', text('20 mg PE/kg 單次，最多 1500 mg PE；PE＝phenytoin 當量')))), []);
  assert.deepEqual(links(run('drugs/apixaban', el('p', text('DVT／PE 治療')))), ['/diseases/vte.html', '/diseases/vte.html']);
});

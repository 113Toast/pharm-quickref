// 內容檢查：npm run check（npm run build 也會先跑）。有「錯誤」時結束碼為 1，建置與部署會停止。
// 錯誤：引用了不存在的劑量／頁面、〈頁名〉找不到、singleSource 頁面手寫劑量、藥物沒有導覽分類（groups）、藥名重複。
// 警告：疾病頁提到但沒有藥物頁的藥、其他疾病頁尚未改成引用的手寫劑量。
// 加 --verbose 會列出每一筆位置。
import { taxonomyErrors } from '../src/data/taxonomy.mjs';
import { TOKEN, loadSite } from './lib/terms.mjs';

const verbose = process.argv.includes('--verbose');
const { drugs, diseases, pending, doses, titles, drugMatcher, diseaseMatcher } = loadSite();
const errors = taxonomyErrors(drugs, diseases), missing = new Map(), handwritten = new Map();
const drugIds = new Set(drugs.map((d) => d.id)), disIds = new Set(diseases.map((d) => d.id));

// 劑量數字，例如 5 mg、80 U/kg、0.1 mcg/kg/min；排除濃度與規格（mg/dL、ng/mL、4 mg/4 mL）
const DOSE = /\d[\d,.–-]*\s?(?:mg|mcg|µg|g|U|IU)(?![A-Za-z])(?!\/(?:d?L|\d*\s?mL|g|day 以上))/;
// 常見藥名字尾：抓出清單以外的新藥名
const LOOKS_LIKE_DRUG = /\b[a-z]{3,}(?:pril|sartan|olol|dipine|statin|azole|cillin|mycin|floxacin|cycline|penem|xaban|gatran|gliflozin|gliptin|glutide|parin|mab|tinib|vir|prazole|tidine|setron|thiazide|semide|lukast|terol)\b/gi;
// 字尾相符但屬於類別名或化學名
const CLASS_OK = new Set(['penicillin', 'aminopenicillin', 'carbapenem', 'tetracycline', 'glycylcycline', 'anthracycline', 'methylthiotetrazole']);

// 同名的藥物頁，或別名等於另一個藥的名稱：內文會因為指向兩頁而不連結
const nameOwner = new Map();
for (const d of drugs) {
  const k = d.data.name.toLowerCase();
  if (nameOwner.has(k)) errors.push(`drugs/${d.id}.md 與 drugs/${nameOwner.get(k)}.md 同名`);
  nameOwner.set(k, d.id);
}
for (const d of drugs) for (const a of [...(d.data.aliases || []), ...(d.data.terms || [])]) {
  const owner = nameOwner.get(a.toLowerCase());
  if (owner && owner !== d.id) errors.push(`drugs/${d.id}.md 的別名「${a}」已有自己的藥物頁（${owner}.md），請刪除`);
}

for (const [coll, list] of [['drugs', drugs], ['diseases', diseases]]) {
  for (const p of list) {
    const at = (line) => `${coll}/${p.id}.md${line ? `:${line}` : ''}`;
    for (const id of p.data.related || []) if (!(coll === 'drugs' ? drugIds : disIds).has(id)) errors.push(`${at()} related 找不到「${id}」`);
    for (const id of p.data.drugs || []) if (!drugIds.has(id)) errors.push(`${at()} drugs 找不到「${id}」`);
    const ids = (p.data.doses || []).map((d) => d.id);
    if (new Set(ids).size !== ids.length) errors.push(`${at()} doses 的 id 重複`);

    const lines = [[0, p.data.summary || ''], ...p.body.split('\n').map((t, i) => [p.bodyLine + i + 1, t])];
    for (const [n, text] of lines) {
      for (const m of text.matchAll(TOKEN)) {
        const d = doses.get(`${m[1]}.${m[2]}`);
        if (!d) errors.push(`${at(n)} 找不到劑量 ${m[0]}`);
        else if (m[3] && !d[m[3]]) errors.push(`${at(n)} ${m[0]} 沒有 ${m[3]} 欄位`);
      }
      const bare = text.replace(TOKEN, '');
      const odd = bare.match(/\{\{(?!doses\}\})[^}]*\}\}/);
      if (odd) errors.push(`${at(n)} 看不懂的代碼 ${odd[0]}`);
      for (const m of bare.matchAll(/〈([^〉]+)〉/g)) if (!titles.has(m[1])) errors.push(`${at(n)} 找不到頁面〈${m[1]}〉`);
      if (coll !== 'diseases') continue;

      const clean = bare.replace(/〔[^〕]*〕|<[^>]+>/g, '');
      const hits = drugMatcher.split(clean).filter((x) => x.target);
      for (const h of hits.filter((x) => x.target.startsWith('pending:'))) {
        const k = h.target.slice(8);
        (missing.get(k) || missing.set(k, new Set()).get(k)).add(p.id);
      }
      const rest = drugMatcher.split(clean).filter((x) => !x.target).map((x) => x.text).join(' ');
      for (const m of rest.matchAll(LOOKS_LIKE_DRUG)) if (!CLASS_OK.has(m[0].toLowerCase())) (missing.get(m[0].toLowerCase()) || missing.set(m[0].toLowerCase(), new Set()).get(m[0].toLowerCase())).add(p.id);
      if (hits.length && DOSE.test(clean)) {
        if (p.data.singleSource) errors.push(`${at(n)} 手寫劑量，請改成 {{藥物.id}} 引用：${clean.trim().slice(0, 70)}`);
        else (handwritten.get(p.id) || handwritten.set(p.id, []).get(p.id)).push(`${at(n)} ${clean.trim().slice(0, 70)}`);
      }
    }
  }
}

const stale = pending.filter((p) => drugIds.has(p.id) || drugs.some((d) => d.data.name.toLowerCase() === p.id.toLowerCase()));
if (stale.length) console.log(`\n⚠ 已有藥物頁，請從 pending-drugs.yaml 刪除：${stale.map((p) => p.id).join('、')}`);
if (missing.size) {
  const rows = [...missing].sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]));
  console.log(`\n⚠ 疾病頁提到、但還沒有藥物頁：${rows.length} 個藥`);
  for (const [k, v] of verbose ? rows : rows.slice(0, 15)) console.log(`  ${k}（${v.size} 頁：${[...v].join('、')}）`);
  if (!verbose && rows.length > 15) console.log('  …完整清單：npm run check -- --verbose');
}
if (handwritten.size) {
  const total = [...handwritten.values()].reduce((a, v) => a + v.length, 0);
  console.log(`\n⚠ 尚未改成引用藥物頁的手寫劑量：${total} 行，分布在 ${handwritten.size} 頁`);
  for (const [k, v] of handwritten) console.log(verbose ? v.map((x) => `  ${x}`).join('\n') : `  ${k}：${v.length} 行`);
}
for (const [name, m] of [['藥名', drugMatcher], ['病名', diseaseMatcher]]) if (verbose && m.ambiguous.length) console.log(`\n· 指向多頁而不連結的${name}：${m.ambiguous.join('、')}`);
if (errors.length) {
  console.error(`\n✗ ${errors.length} 個錯誤`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}
console.log(`\n✓ 內容檢查通過：${drugs.length} 個藥、${diseases.length} 個治療學頁、${pending.length} 個待建藥物`);

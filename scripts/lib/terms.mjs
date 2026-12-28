// 內文自動連結與劑量代碼的共用邏輯：建置（rehype）、搜尋備援資料、內容檢查都用這一份。
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

// 建置與檢查一律從專案根目錄執行
const CONTENT = join(process.cwd(), 'src/content');
const PENDING = join(process.cwd(), 'src/data/pending-drugs.yaml');

// 別名中屬於「分類、適應症、縮寫」而不是藥名的詞：搜尋可用，但不拿來做內文連結
const CLASS_WORDS = new Set([
  'ARB', 'Angiotensin receptor blocker', 'Thiazide', 'LMWH', 'Low-molecular-weight heparin', 'P2Y12 inhibitor', 'Thienopyridine',
  'Carbonic anhydrase inhibitor', 'CAI', 'PSVT', 'ENaC blocker', 'Class III antiarrhythmic', '第三類抗心律不整藥', 'Class Ic antiarrhythmic',
  'CAST', 'Class Ib antiarrhythmic', 'Class Ia antiarrhythmic', 'β-lactamase inhibitor combination', 'Azalide', 'Monobactam',
  '第一代頭孢', '第二代頭孢', '第三代頭孢', '第四代頭孢', '2nd generation cephalosporin', '4th generation cephalosporin', '5th generation cephalosporin',
  'Anti-MRSA cephalosporin', 'Antipseudomonal cephalosporin', 'Lincosamide', 'Direct thrombin inhibitor', 'Lipopeptide', 'Digitalis',
  'Cardiac glycoside', '強心配醣體', 'β1 agonist', 'Vasopressor', 'α1 blocker', '四環黴素類', '巨環內酯類', '胺基醣苷類', '氟喹諾酮',
  'Group 1 carbapenem', 'FQ', 'Oxazolidinone', 'Magnesium', 'Osmotic diuretic', 'PDE3 inhibitor', 'Bipyridine', 'Antistaphylococcal penicillin', 'MSSA',
  'Antipseudomonal penicillin', 'NAPA', 'Neprilysin inhibitor', 'Glycylcycline', 'Sulfonamide', 'MRSA', 'Coumarin', 'VKA', 'Vitamin K antagonist',
  'ASA', 'C/T', 'SNP',
  'GLP-1 RA', 'Glinide', 'Glitazone', 'TZD', 'Thiazolidinedione', 'Meglitinide', 'Biguanide', 'Gliptin', 'SU', 'RI', 'U500', '70/30',
  'Premixed insulin', '短效胰島素', '中效胰島素', '長效胰島素', '速效胰島素', '預混胰島素', 'Hypoglycemia rescue', '升糖素',
  'ICS-LABA', 'SMART', 'MART', 'Maintenance and reliever therapy', 'SAMA', 'LAMA', 'LTRA', 'Methylxanthine', 'Xanthine', 'Vitamin B3',
  'PCSK9 mAb', 'PCSK9 siRNA', '膽酸結合樹脂',
]);
// 新章節常把分類寫在別名裡；這些字尾一律視為分類
const CLASS_LIKE = /(inhibitor|agonist|antagonist|blocker|diuretic|antiarrhythmic|cephalosporin|sequestrant|analog|corticosteroid|類)$|^anti-/i;

// 含有藥名或病名、但意思不同的片語：整段略過，不加連結
const SKIP = [
  'dopamine 拮抗', 'dopamine 受體', 'dopamine antagonist', 'dopamine d2', '抗 dopamine',
  '肺高血壓', '肺動脈高血壓', '抗心律不整', '致心律不整', '過敏性休克', '嗜酸性球肺炎', '間質性肺炎', '過敏性肺炎', '結核菌素',
  'mg PE', 'PE/kg', 'PE＝phenytoin', // fosphenytoin 的 phenytoin 當量，不是肺栓塞
];

const readMd = (dir) => readdirSync(join(CONTENT, dir)).filter((f) => f.endsWith('.md')).map((f) => {
  const raw = readFileSync(join(CONTENT, dir, f), 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return { id: f.slice(0, -3), data: parse(m[1]), body: m[2], bodyLine: m[1].split('\n').length + 2 };
});

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const key = (s) => s.toLowerCase();

/** 把 [詞, 目標] 做成最長優先的比對器；同一個詞指向兩個目標時視為有歧義，不連結。 */
export function buildMatcher(entries) {
  const map = new Map(), ambiguous = new Set();
  for (const [term, target] of entries) {
    const k = key(term);
    if (map.has(k) && map.get(k).target !== target) ambiguous.add(k);
    else map.set(k, { term, target });
  }
  for (const k of ambiguous) map.delete(k);
  const alts = [...SKIP, ...[...map.values()].map((v) => v.term)].sort((a, b) => b.length - a.length).map((t) => {
    // 英數開頭或結尾時要求字界，避免 AF 配到 SAFE、heparin 配到 heparinoid
    const pre = /^[a-z0-9]/i.test(t) ? '(?<![A-Za-z0-9])' : '', post = /[a-z0-9]$/i.test(t) ? '(?![A-Za-z0-9])' : '';
    return pre + escapeRe(t) + post;
  });
  const re = new RegExp(alts.join('|'), 'gi');
  return {
    ambiguous: [...ambiguous],
    /** 回傳 [{ text, target? }]，依序接起來等於原文 */
    split(text) {
      const out = [];
      let last = 0;
      for (const m of text.matchAll(re)) {
        const hit = map.get(key(m[0]));
        if (!hit) continue;
        // 短的全大寫縮寫（AF、HF、PE）要大小寫完全相同
        if (/^[A-Z0-9-]{2,5}$/.test(hit.term) && m[0] !== hit.term) continue;
        if (m.index > last) out.push({ text: text.slice(last, m.index) });
        out.push({ text: m[0], target: hit.target });
        last = m.index + m[0].length;
      }
      if (last < text.length) out.push({ text: text.slice(last) });
      return out;
    },
  };
}

function drugTerms(d, classes) {
  const f = d.data;
  const list = [f.name, ...(f.zh ? [f.zh] : []), ...(f.aliases || []).filter((a) => !CLASS_WORDS.has(a) && !CLASS_LIKE.test(a) && !classes.has(a.toLowerCase())),
    ...(f.brands || []).map((b) => b.replace(/（.*?）/g, '').trim()), ...(f.terms || [])];
  if (f.name.includes('/')) list.push(f.name.replace('/', '-'), f.name.replace('/', ' + '));
  return list.filter(Boolean);
}

let cache;
export function loadSite() {
  if (cache) return cache;
  const drugs = readMd('drugs'), diseases = readMd('diseases');
  const pending = Object.entries(parse(readFileSync(PENDING, 'utf8')) || {}).map(([id, v]) => ({ id, data: { name: id, ...(v || {}) } }));
  // 等於任何一個藥的英文分類的別名（例如 Macrolide）也是分類，不是藥名
  const classes = new Set(drugs.map((d) => d.data.class.toLowerCase()));
  const drugEntries = drugs.flatMap((d) => drugTerms(d, classes).map((t) => [t, `/drugs/${d.id}.html`]));
  // 已建立藥物頁、但還沒從 pending 清掉的藥，以藥物頁為準
  const known = new Set(drugEntries.map(([t]) => key(t)));
  const pendingEntries = pending.filter((d) => !known.has(key(d.data.name))).flatMap((d) => [d.data.name, ...(d.data.terms || [])].map((t) => [t, `pending:${d.id}`]));
  const diseaseEntries = diseases.flatMap((d) => (d.data.terms || []).map((t) => {
    const [term, hash] = t.split('#');
    return [term, `/diseases/${d.id}.html${hash ? `#${hash}` : ''}`];
  }));
  const doses = new Map();
  for (const d of [...pending, ...drugs]) for (const x of d.data.doses || []) doses.set(`${d.id}.${x.id}`, x);
  const titles = new Map();
  for (const d of diseases) for (const t of [d.data.title, d.data.title.replace(/（.*$/, ''), ...(d.data.aliases || []), ...(d.data.terms || []).map((x) => x.split('#')[0])]) if (!titles.has(t)) titles.set(t, `/diseases/${d.id}.html`);
  cache = {
    drugs, diseases, pending, doses, titles,
    // 沒有藥物頁的藥也放進比對器：比對得到但不產生連結，避免 valsartan 之類被別的詞誤配
    drugMatcher: buildMatcher([...drugEntries, ...pendingEntries]),
    diseaseMatcher: buildMatcher(diseaseEntries),
  };
  return cache;
}

export const TOKEN = /\{\{([a-z0-9-]+)\.([a-z0-9-]+)(?:\.(start|dose))?\}\}/g;

/** 完整劑量：有起始劑量時寫成「起始 → 後續」 */
export const fullDose = (x) => (x.start ? `${x.start} → ${x.dose}` : x.dose);

/** {{carvedilol.hf}} → 完整劑量；{{carvedilol.hf.start}}、{{carvedilol.hf.dose}} → 單一欄位 */
export function doseText(drug, id, part) {
  const x = loadSite().doses.get(`${drug}.${id}`);
  if (!x) throw new Error(`找不到劑量：{{${drug}.${id}}}`);
  if (part) {
    if (!x[part]) throw new Error(`劑量 ${drug}.${id} 沒有 ${part} 欄位`);
    return x[part];
  }
  return fullDose(x);
}
export const expandDoses = (text) => text.replace(TOKEN, (_, d, i, p) => doseText(d, i, p));

/** 純文字（例如 frontmatter 的 summary）轉成帶連結的 HTML */
export function linkHtml(text, kind) {
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const m = kind === 'disease' ? loadSite().drugMatcher : loadSite().diseaseMatcher;
  return m.split(expandDoses(text)).map((p) => (p.target && !p.target.startsWith('pending:') ? `<a class="al" href="${p.target}">${esc(p.text)}</a>` : esc(p.text))).join('');
}

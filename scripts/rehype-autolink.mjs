// 1. 把 {{藥物.劑量id}} 換成藥物頁 frontmatter 的劑量；{{doses}} 換成該藥的劑量表。
// 2. 疾病頁內文的藥名連到藥物頁、藥物頁內文的病名連到疾病頁。
// 3. 兩邊的〈頁名〉連到該疾病頁。標題、既有連結、程式碼、來源標記不處理。
import { TOKEN, doseText, fullDose, loadSite } from './lib/terms.mjs';

const SKIP_TAGS = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
const txt = (value) => ({ type: 'text', value });
const link = (href, text) => el('a', { href, className: ['al'] }, [txt(text)]);

// 劑量太長時只在語意段落斷行：箭頭前、逗號、分號或句號後。每段包成 .nb，表格裡整段一起換行
const chunks = (value) => value.split(/ (?=→)|(?<=[，；。])/).flatMap((part, i) => [
  ...(i && part.startsWith('→') ? [txt(' ')] : []), el('span', { className: ['nb'] }, [txt(part)]),
]);
// 顯示寬度：中文算 2、英數算 1。28 以內在最窄的手機也放得下，固定單行
const width = (s) => [...s].reduce((sum, c) => sum + (c > '\u2e80' ? 2 : 1), 0);
const ONE_LINE = 28;

/** 欄位：情境、途徑、劑量（起始 → 後續，備註與需查證放在下面）、來源 */
export function doseTable(doses) {
  const hasRoute = doses.some((d) => d.route), hasStart = doses.some((d) => d.start);
  const row = (d) => {
    const full = fullDose(d);
    return el('tr', {}, [
      el('td', { className: ['d-label'] }, [txt(d.label)]),
      ...(hasRoute ? [el('td', { className: ['d-route'] }, d.route ? [txt(d.route)] : [])] : []),
      el('td', { className: ['d-main'] }, [
        // 手機沒有表頭，有起始劑量的那幾筆要標出箭頭的意思
        ...(d.start ? [el('div', { className: ['d-key'] }, [txt('起始 → 後續')])] : []),
        el('div', { className: width(full) <= ONE_LINE ? ['d-dose', 'one'] : ['d-dose'] }, chunks(full)),
        ...(d.note ? [el('div', { className: ['d-note'] }, [txt(d.note)])] : []),
        ...(d.verify ? [el('div', { className: ['d-note'] }, [el('span', { className: ['verify'] }, [txt(d.verify)])])] : []),
      ]),
      el('td', { className: ['d-src'] }, [txt(`〔${d.ref}〕`)]),
    ]);
  };
  const heads = ['情境', ...(hasRoute ? ['途徑'] : []), hasStart ? '劑量（起始 → 後續）' : '劑量', '來源'];
  return el('table', { className: ['doses'] }, [
    el('thead', {}, [el('tr', {}, heads.map((h) => el('th', {}, [txt(h)])))]),
    el('tbody', {}, doses.map(row)),
  ]);
}

// 整格只有劑量時才分段換行；夾在句子裡的照一般文字排，標點才不會掉到行首
const expandTokens = (value) => {
  const out = [];
  let last = 0;
  for (const m of value.matchAll(TOKEN)) {
    if (m.index > last) out.push(txt(value.slice(last, m.index)));
    out.push(el('span', { className: ['dose'] }, m[0] === value.trim() ? chunks(doseText(m[1], m[2], m[3])) : [txt(doseText(m[1], m[2], m[3]))]));
    last = m.index + m[0].length;
  }
  if (last < value.length) out.push(txt(value.slice(last)));
  return out;
};

export default function rehypeAutolink() {
  return (tree, file) => {
    const path = String(file.path || file.history?.[0] || '').split('\\').join('/');
    const m = path.match(/content\/(drugs|diseases)\/([^/]+)\.md$/);
    if (!m) return;
    const [, dir, id] = m;
    const site = loadSite();
    const matcher = dir === 'diseases' ? site.drugMatcher : site.diseaseMatcher;
    const linkText = (value) => value.split(/(〈[^〉]+〉|〔[^〕]+〕)/).flatMap((part) => {
      if (part.startsWith('〔')) return [txt(part)]; // 來源標記不加連結
      const ref = part.match(/^〈(.+)〉$/);
      if (ref && site.titles.has(ref[1])) return [link(site.titles.get(ref[1]), part)];
      return matcher.split(part).map((p) => (p.target && !p.target.startsWith('pending:') ? link(p.target, p.text) : txt(p.text)));
    });
    const walk = (node) => {
      node.children = node.children.flatMap((c) => {
        if (c.type === 'text') return expandTokens(c.value).flatMap((n) => (n.type === 'text' ? linkText(n.value) : [n]));
        if (c.type !== 'element' || SKIP_TAGS.has(c.tagName)) return [c];
        if (c.tagName === 'p' && c.children.length === 1 && c.children[0].value === '{{doses}}') {
          const d = site.drugs.find((x) => x.id === id);
          if (!d?.data.doses?.length) throw new Error(`${id}.md 用了 {{doses}}，但 frontmatter 沒有 doses`);
          c = doseTable(d.data.doses);
        }
        walk(c);
        return [c];
      });
    };
    walk(tree);
  };
}

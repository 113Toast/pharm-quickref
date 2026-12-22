// 1. 把 {{藥物.劑量id}} 換成藥物頁 frontmatter 的劑量；{{doses}} 換成該藥的劑量表。
// 2. 疾病頁內文的藥名連到藥物頁、藥物頁內文的病名連到疾病頁。
// 3. 兩邊的〈頁名〉連到該疾病頁。標題、既有連結、程式碼、來源標記不處理。
import { TOKEN, doseText, loadSite } from './lib/terms.mjs';

const SKIP_TAGS = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
const txt = (value) => ({ type: 'text', value });
const link = (href, text) => el('a', { href, className: ['al'] }, [txt(text)]);

function doseTable(doses) {
  const any = (k) => doses.some((d) => d[k]);
  const goal = doses.every((d) => d.start) ? '維持或目標' : '劑量';
  // 第三個值是樣式用的 class；第四個值是手機版顯示在數字前面的欄名
  const cols = [['情境', (d) => d.label, 'd-label'], any('route') && ['途徑', (d) => d.route, 'd-route'], any('start') && ['起始', (d) => d.start, 'd-dose', '起始'],
    [goal, (d) => d.dose, 'd-dose', any('start') && goal], any('note') && ['備註', (d) => d.note, 'd-note']].filter(Boolean);
  const row = (d) => el('tr', {}, [...cols.map(([, f, cls, name]) => el('td', { className: f(d) ? [cls] : [cls, 'none'], ...(name && { dataL: name }) }, [txt(f(d) || '—')])),
    el('td', { className: ['d-src'] }, [txt(`〔${d.ref}〕`), ...(d.verify ? [el('span', { className: ['verify'] }, [txt(d.verify)])] : [])])]);
  return el('table', { className: ['doses'] }, [
    el('thead', {}, [el('tr', {}, [...cols.map(([h]) => el('th', {}, [txt(h)])), el('th', {}, [txt('來源')])])]),
    el('tbody', {}, doses.map(row)),
  ]);
}

const expandTokens = (value) => {
  const out = [];
  let last = 0;
  for (const m of value.matchAll(TOKEN)) {
    if (m.index > last) out.push(txt(value.slice(last, m.index)));
    out.push(el('span', { className: ['dose'] }, [txt(doseText(m[1], m[2], m[3]))]));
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

// 把 markdown 內文依 h2 切成 <section class="sec">，大螢幕時標題移到左欄。
// 「給藥途徑與劑量」加上 sec-dose，用粗線標出。
// 〔講義〕〔2025 AHA/ACC〕這類來源標記包成 <span class="ref">，講義、指引、課本用不同外形。
// 數字和單位、頻次之間改成不斷行空格，不會出現「70」在行尾、「mg」在下一行。
const kindOf = (s) => (s.includes('講義') ? 'lec' : s.includes('Katzung') ? 'bk' : 'gl');
/** 「2025 ECMM、Katzung Ch48 p.905」這種混合出處拆成兩個標記，指引才不會被當成課本 */
function splitRef(s) {
  const parts = s.split('、');
  const mixed = parts.every((p) => /[A-Za-z\u4e00-\u9fff]/.test(p)) && new Set(parts.map(kindOf)).size > 1;
  return mixed ? parts : [s];
}
function markRefs(node) {
  if (!node.children) return;
  const kids = [];
  for (const c of node.children) {
    if (c.type === 'text' && /〔[^〕]+〕/.test(c.value)) {
      for (const part of c.value.split(/(〔[^〕]+〕)/)) {
        if (!part) continue;
        if (/^〔[^〕]+〕$/.test(part)) {
          for (const [i, value] of splitRef(part.slice(1, -1)).entries()) {
            if (i) kids.push({ type: 'text', value: ' ' });
            kids.push({ type: 'element', tagName: 'span', properties: { className: ['ref', kindOf(value)] }, children: [{ type: 'text', value: value.length <= 16 ? value.replaceAll(' ', '\u00a0') : value }] });
          }
        } else kids.push({ type: 'text', value: part });
      }
    } else { markRefs(c); kids.push(c); }
  }
  node.children = kids;
}

const UNIT = '(?:mg|mcg|µg|g|kg|mL|L|dL|h|hr|min|U|IU|units?|mEq|mmol|mOsm|QD|QOD|BID|TID|QID|HS|PRN|小時|分鐘|秒|天|週|個月|年|歲|次|萬單位|單位)';
const GLUE = [
  new RegExp(`(?<=\\d%?) (?=${UNIT}(?![A-Za-z]))`, 'g'),                       // 70 mg、2 週
  /(?<=(?:mg|mcg|g|kg|mL|day|h|U|IU|mEq|萬單位)) (?=(?:QD|QOD|BID|TID|QID|HS|PRN|q\d)(?![A-Za-z]))/g, // mg QD
  /(?<=[≤≥<>＜＞×]) (?=\d)/g,                                                     // ≤ 35
];
const glue = (s) => GLUE.reduce((v, re) => v.replace(re, '\u00a0'), s);
function glueUnits(node) {
  if (!node.children) return;
  node.children = node.children.flatMap((c) => {
    // 標題不動，章節錨點由標題文字產生
    if (c.type !== 'text') { if (!/^(h[1-6]|code|pre)$/.test(c.tagName || '')) glueUnits(c); return [c]; }
    // 範圍（60–65）包成不斷行的 span，不加隱藏字元，複製與搜尋才不受影響
    return glue(c.value).split(/(\d[\d.,]*–\d[\d.,]*)/).filter(Boolean).map((value) => (/^\d[\d.,]*–\d/.test(value)
      ? { type: 'element', tagName: 'span', properties: { className: ['nw'] }, children: [{ type: 'text', value }] } : { type: 'text', value }));
  });
}

const text = (n) => n.value ?? (n.children || []).map(text).join('');

export default function rehypeSections() {
  return (tree) => {
    markRefs(tree);
    glueUnits(tree);
    const out = [];
    let cur = null;
    for (const node of tree.children) {
      if (node.type === 'element' && node.tagName === 'h2') {
        cur = { type: 'element', tagName: 'section', properties: { className: text(node).startsWith('給藥途徑與劑量') ? ['sec', 'sec-dose'] : ['sec'] }, children: [node] };
        out.push(cur);
      } else if (cur) cur.children.push(node);
      else out.push(node);
    }
    tree.children = out;
  };
}

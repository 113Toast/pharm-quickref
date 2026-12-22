// 把 markdown 內文依 h2 切成 <section class="sec">，大螢幕時標題移到左欄。
// 「給藥途徑與劑量」加上 sec-dose，用劑量底色標出。
// 〔講義〕〔2025 AHA/ACC〕這類來源標記包成 <span class="ref">，講義、指引、課本用不同外形。
function markRefs(node) {
  if (!node.children) return;
  const kids = [];
  for (const c of node.children) {
    if (c.type === 'text' && /〔[^〕]+〕/.test(c.value)) {
      for (const part of c.value.split(/(〔[^〕]+〕)/)) {
        if (!part) continue;
        if (/^〔[^〕]+〕$/.test(part)) {
          const kind = part.includes('講義') ? 'lec' : part.includes('Katzung') ? 'bk' : 'gl';
          kids.push({ type: 'element', tagName: 'span', properties: { className: ['ref', kind] }, children: [{ type: 'text', value: part.slice(1, -1) }] });
        } else kids.push({ type: 'text', value: part });
      }
    } else { markRefs(c); kids.push(c); }
  }
  node.children = kids;
}

const text = (n) => n.value ?? (n.children || []).map(text).join('');

export default function rehypeSections() {
  return (tree) => {
    markRefs(tree);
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

// 把 markdown 內文依 h2 切成 <section class="sec">，大螢幕時可排成多欄卡片。
// 含 4 欄以上表格的段落加上 wide，讓它橫跨整列。
export default function rehypeSections() {
  return (tree) => {
    const out = [];
    let cur = null;
    for (const node of tree.children) {
      if (node.type === 'element' && node.tagName === 'h2') {
        cur = { type: 'element', tagName: 'section', properties: { className: ['sec'] }, children: [node] };
        out.push(cur);
      } else if (cur) cur.children.push(node);
      else out.push(node);
    }
    const count = (n, tag) => (n.tagName === tag ? 1 : 0) + (n.children || []).reduce((a, c) => a + count(c, tag), 0);
    for (const s of out) {
      if (s.tagName !== 'section') continue;
      const tables = s.children.filter((c) => c.tagName === 'table');
      if (tables.some((t) => count(t, 'th') >= 4)) s.properties.className.push('wide');
    }
    tree.children = out;
  };
}

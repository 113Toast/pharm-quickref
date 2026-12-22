// 離線包的頁面壓縮：每頁都有同一份約 60 KB 的側欄，切成片段後相同的只存一次。
// 切點只影響大小，不影響正確性：片段依序接回來必定等於原檔。
const CUT = /(?=<details|<style|<main|<footer|<\/main>)/;

/** @param {Record<string, string>} files 路徑 → 文字內容 */
export function packTexts(files) {
  const ids = new Map();
  const pages = {};
  for (const [path, text] of Object.entries(files)) {
    const parts = path.endsWith('.html') ? text.split(CUT) : [text];
    pages[path] = parts.map((s) => {
      if (!ids.has(s)) ids.set(s, ids.size);
      return ids.get(s);
    });
  }
  return { chunks: [...ids.keys()], pages };
}

export const unpackText = (pack, path) => pack.pages[path].map((i) => pack.chunks[i]).join('');

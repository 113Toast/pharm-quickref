// 把建置後 HTML 裡以 "/" 開頭的內部連結改成相對路徑。
// 好處：網站放在 GitHub Pages 的任何 repo 子路徑、或直接開檔案都能用，不必設定 base。
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, dirname, posix } from 'node:path';

const root = process.argv[2] || 'dist';

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

for await (const file of walk(root)) {
  const fromDir = dirname(relative(root, file)).split('\\').join('/');
  let html = await readFile(file, 'utf8');
  html = html.replace(/(\s(?:href|src|action|data-root))="\/(?!\/)([^"]*)"/g, (_, attr, target) => {
    let rel = posix.relative(fromDir === '.' ? '' : fromDir, target || 'index.html');
    if (!rel) rel = 'index.html';
    return `${attr}="${rel}"`;
  });
  await writeFile(file, html);
}
console.log('relativized links in', root);

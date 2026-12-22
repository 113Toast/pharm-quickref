// 建置最後一步：把 dist 全站打包成離線資料，並產生 sw.js。清單與版本都自動算出，不用手動維護。
//   offline/pages.<hash>.json  所有 HTML、CSS、JS（重複片段只存一次）
//   offline/search.<hash>.bin  Pagefind 索引（原本七百多個小檔接成一個，避免手機發出七百多次請求）
//   其餘檔案（圖示、備援搜尋資料）個別快取
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { packTexts, unpackText } from './lib/pack.mjs';

const root = process.argv[2] || 'dist';
const hash = (data) => createHash('sha256').update(data).digest('hex').slice(0, 12);

// 網站沒有用到的 Pagefind 現成介面，不放進離線包
const SKIP = /^(offline\/|sw\.js$|pagefind\/pagefind-(component-ui|modular-ui|ui|highlight)\.)/;
const TEXT = /\.(html|css|js|svg|webmanifest)$/;

await rm(join(root, 'offline'), { recursive: true, force: true });
const paths = (await readdir(root, { recursive: true, withFileTypes: true }))
  .filter((e) => e.isFile())
  .map((e) => join(e.parentPath, e.name).slice(join(root, '/').length).split('\\').join('/'))
  .filter((p) => !SKIP.test(p))
  .sort();

const texts = {}, bins = {}, binParts = [], loose = [];
let offset = 0;
for (const p of paths) {
  const data = await readFile(join(root, p));
  if (TEXT.test(p)) texts[p] = data.toString('utf8');
  else if (p.startsWith('pagefind/')) {
    bins[p] = [offset, data.length];
    binParts.push(data);
    offset += data.length;
  } else loose.push([p, hash(data)]);
}

const pack = packTexts(texts);
for (const p of Object.keys(texts)) if (unpackText(pack, p) !== texts[p]) throw new Error(`離線包還原後與原檔不同：${p}`);

const pagesJson = JSON.stringify({ ...pack, bins });
const search = Buffer.concat(binParts);
const build = {
  pages: `offline/pages.${hash(pagesJson)}.json`,
  search: `offline/search.${hash(search)}.bin`,
  loose: Object.fromEntries(loose),
};
const template = await readFile(new URL('./sw-template.js', import.meta.url), 'utf8');
const version = hash(template + JSON.stringify(build));

await mkdir(join(root, 'offline'), { recursive: true });
await writeFile(join(root, build.pages), pagesJson);
await writeFile(join(root, build.search), search);
await writeFile(join(root, 'sw.js'), template.replace('__BUILD__', () => JSON.stringify({ version, ...build })));

const mb = (n) => (n / 1e6).toFixed(1) + ' MB';
console.log(`offline: ${Object.keys(texts).length} 個頁面與程式 ${mb(pagesJson.length)}（下載約 ${mb(gzipSync(pagesJson).length)}）、搜尋索引 ${mb(search.length)}、其他 ${loose.length} 檔，版本 ${version}`);

// 離線實測：把 dist 放在子路徑，用真的瀏覽器安裝後關掉伺服器，再模擬發布新版。
// 執行：npm run build && npm run test:offline（需另外裝 playwright 與 Chromium，不列入專案相依套件）
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cp, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const BASE = '/some-repo/';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };

let root = 'dist', broken = null, down = false;
const server = createServer(async (req, res) => {
  if (down) return req.socket.destroy();
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = path.startsWith(BASE) ? path.slice(BASE.length) || 'index.html' : null;
  if (!file || file.includes('..') || broken?.test(file)) { res.writeHead(404); return res.end(); }
  try {
    const data = await readFile(join(root, file));
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream', 'Cache-Control': 'max-age=600' });
    res.end(data);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const site = `http://127.0.0.1:${server.address().port}${BASE}`;
const goDown = () => { down = true; server.closeAllConnections(); };

const v2 = await mkdtemp(join(tmpdir(), 'pharm-v2-'));
const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const ready = (p) => p.waitForFunction(() => document.querySelector('[data-offline-status]').textContent.includes('已下載'));
  const step = (s) => console.log('✓', s);

  broken = /^offline\/search/;
  await page.goto(site);
  await page.waitForFunction(() => document.querySelector('[data-offline-status]').textContent.includes('失敗'));
  broken = null;
  step('下載中斷時不會裝成半套');

  await page.goto(`${site}drugs/warfarin.html`);
  await ready(page);
  const cdp = await ctx.newCDPSession(page);
  const { installabilityErrors } = await cdp.send('Page.getInstallabilityErrors');
  assert.deepEqual(installabilityErrors.map((e) => e.errorId).filter((id) => id !== 'in-incognito'), []);
  step('從內頁進站也能安裝，Chrome 沒有回報可安裝性問題');

  goDown();
  const files = (await readdir('dist', { recursive: true })).filter((f) => f.endsWith('.html'));
  const mismatched = [];
  for (let i = 0; i < files.length; i += 50) {
    const part = files.slice(i, i + 50);
    const got = await page.evaluate((urls) => Promise.all(urls.map((u) => fetch(u).then((r) => r.text(), () => null))), part.map((f) => site + f));
    for (const [j, f] of part.entries()) if (got[j] !== await readFile(join('dist', f), 'utf8')) mismatched.push(f);
  }
  assert.deepEqual(mismatched, []);
  step(`伺服器關閉後，${files.length} 個頁面內容都與原檔相同`);

  let usedFallback = false;
  page.on('request', (r) => { if (r.url().includes('search-data.json')) usedFallback = true; });
  await page.goto(`${site}index.html?q=warfarin`);
  await page.waitForSelector('#full li a');
  assert.ok(await page.locator('#res a[href="drugs/warfarin.html"]').count());
  assert.equal(usedFallback, false);
  assert.equal(await page.evaluate(() => fetch('search-data.json').then((r) => r.json()).then((r) => r.length > 0)), true);
  await page.click('#res a[href="drugs/warfarin.html"]');
  await page.waitForSelector('h1:has-text("Warfarin")');
  await page.goto(site);
  await page.waitForSelector('#browse');
  const missing = await page.goto(`${site}drugs/not-a-drug.html`);
  assert.equal(missing.status(), 503);
  step('離線時名稱搜尋、全文搜尋、點結果、根網址、沒有的頁面都正常');

  await page.goto(`${site}drugs/warfarin.html`);
  await ctx.setOffline(true);
  await page.waitForSelector('#net-bar:not([hidden])');
  assert.match(await page.textContent('#net-bar'), /目前離線，內容是 \d{4}-\d\d-\d\d/);
  await page.evaluate(() => localStorage.setItem('pharm-last-check', String(Date.now() - 9 * 864e5)));
  await page.reload();
  await page.waitForFunction(() => /目前離線.*已 9 天沒有檢查更新/.test(document.getElementById('net-bar').textContent));
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, 'offline.png') });
  await ctx.setOffline(false);
  await page.reload();
  assert.equal(await page.evaluate(() => navigator.onLine), true);
  await page.waitForFunction(() => document.getElementById('net-bar').textContent.includes('目前離線'));
  step('離線與太久沒更新的提醒');

  const publish = async (text) => {
    await rm(v2, { recursive: true, force: true });
    await cp('dist', v2, { recursive: true });
    const f = join(v2, 'drugs/warfarin.html');
    await writeFile(f, (await readFile(f, 'utf8')).replace('</h1>', ` ${text}</h1>`));
    execFileSync(process.execPath, ['scripts/build-offline.mjs', v2]);
    root = v2; down = false;
  };
  await publish('新版二');
  const requests = [];
  server.on('request', (r) => requests.push(r.url));
  await page.goto(`${site}drugs/warfarin.html`);
  await page.waitForSelector('#update-bar:not([hidden])');
  assert.ok(!(await page.textContent('h1')).includes('新版二'));
  assert.ok(!requests.some((u) => u.includes('offline/search')), '沒變的搜尋索引不該重新下載');
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, 'update.png') });
  await page.click('#update-now');
  await page.waitForSelector('h1:has-text("新版二")');
  assert.equal(await page.evaluate(() => caches.keys().then((k) => k.length)), 1);
  step('發布新版：出現提示，按下後換新，舊快取已清除');

  await publish('新版三');
  await page.reload();
  await page.waitForSelector('#update-bar:not([hidden])');
  await page.close();
  const next = await ctx.newPage();
  await next.goto(`${site}drugs/warfarin.html`);
  await next.waitForSelector('h1:has-text("新版三")');
  step('沒按提示就關掉，下次打開自動換新');

  goDown();
  await next.goto(`${site}drugs/warfarin.html`);
  await next.waitForSelector('h1:has-text("新版三")');
  step('換新後再離線，看到的是新版');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.closeAllConnections();
  server.close();
  await rm(v2, { recursive: true, force: true });
}

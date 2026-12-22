// Service worker：全站離線。由 scripts/build-offline.mjs 填入 BUILD 後輸出成 dist/sw.js。
// 路徑一律相對於 sw.js 所在位置（registration.scope），不寫死 repo 名稱。
const BUILD = __BUILD__;
const SCOPE = self.registration.scope;
// 同一個 github.io 網域下的其他網站共用快取空間，名稱帶上 scope，清理時才不會動到別人的
const PREFIX = `pharm-offline:${new URL(SCOPE).pathname}:`;
const CACHE = PREFIX + BUILD.version;
const TYPES = {
  html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8',
  svg: 'image/svg+xml', webmanifest: 'application/manifest+json', json: 'application/json',
};

const url = (path) => new URL(path, SCOPE).href;
const looseUrl = (path) => url(`${path}?v=${BUILD.loose[path]}`);
const ownCaches = async () => (await caches.keys()).filter((k) => k.startsWith(PREFIX));

// 網址都帶內容 hash：以前下載過（上一版沒變的檔案，或上次下載到一半）就直接沿用
async function store(href) {
  const cache = await caches.open(CACHE);
  if (await cache.match(href)) return;
  for (const name of await ownCaches()) {
    const hit = await (await caches.open(name)).match(href);
    if (hit) return cache.put(href, hit);
  }
  const res = await fetch(href);
  if (!res.ok) throw new Error(`${res.status} ${href}`);
  await cache.put(href, res);
}

self.addEventListener('install', (e) => {
  // 全部下載成功才算安裝完成；失敗時舊版繼續使用，下次開啟再試。不自動 skipWaiting，由頁面提示使用者更新。
  e.waitUntil((async () => {
    const all = [url(BUILD.pages), url(BUILD.search), ...Object.keys(BUILD.loose).map(looseUrl)];
    const results = await Promise.allSettled(all.map(store));
    const failed = results.find((r) => r.status === 'rejected');
    if (failed) throw failed.reason;
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const name of await ownCaches()) if (name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data === 'update') self.skipWaiting();
});

const cached = async (href) => {
  const res = await (await caches.open(CACHE)).match(href);
  if (!res) throw new Error(`離線資料不存在：${href}`);
  return res;
};
// 解開後留在記憶體，service worker 被系統關閉時自然釋放；失敗不保留，下次重試
const once = (load) => {
  let p;
  return () => (p ??= load().catch((err) => { p = undefined; throw err; }));
};
const pages = once(async () => (await cached(url(BUILD.pages))).json());
const search = once(async () => (await cached(url(BUILD.search))).blob());

async function lookup(path) {
  if (Object.hasOwn(BUILD.loose, path)) return cached(looseUrl(path));
  const pack = await pages();
  const headers = (p) => ({ 'Content-Type': TYPES[p.split('.').pop()] || 'application/octet-stream' });
  // GitHub Pages 也接受不寫 .html 的網址
  for (const p of [path, `${path}.html`]) {
    if (Object.hasOwn(pack.pages, p)) return new Response(pack.pages[p].map((i) => pack.chunks[i]).join(''), { headers: headers(p) });
  }
  if (Object.hasOwn(pack.bins, path)) {
    const [start, length] = pack.bins[path];
    return new Response((await search()).slice(start, start + length), { headers: headers(path) });
  }
}

const notFound = () => new Response(
  `<!DOCTYPE html><html lang="zh-TW"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>目前離線</title><body style="font:16px/1.6 system-ui;padding:24px"><h1>這一頁沒有離線資料</h1><p>請連上網路後再試。</p><p><a href="${url('index.html')}">回搜尋首頁</a></p>`,
  { status: 503, headers: { 'Content-Type': TYPES.html } },
);

async function respond(request, path) {
  try {
    const hit = await lookup(path);
    if (hit) return hit;
  } catch (err) {
    console.warn(err); // 快取被系統清掉：改走網路
  }
  try {
    return await fetch(request);
  } catch (err) {
    if (request.mode === 'navigate') return notFound();
    throw err;
  }
}

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const target = new URL(request.url);
  if (request.method !== 'GET' || !target.href.startsWith(SCOPE)) return;
  const path = decodeURIComponent(target.pathname.slice(new URL(SCOPE).pathname.length)) || 'index.html';
  if (path === 'sw.js' || path.startsWith('offline/')) return;
  e.respondWith(respond(request, path));
});

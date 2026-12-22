// 註冊離線功能、提示新版本、顯示離線狀態與安裝按鈕
const CHECKED = 'pharm-last-check'; // 上次成功向網站確認版本的時間
const STALE_DAYS = 7;

const $ = (id: string) => document.getElementById(id);
const read = () => { try { return Number(localStorage.getItem(CHECKED)) || 0; } catch { return 0; } };
const write = () => { try { localStorage.setItem(CHECKED, String(Date.now())); } catch { /* 私密瀏覽 */ } };
const version = document.documentElement.dataset.version;

// navigator.onLine 在「連著 Wi-Fi 但上不了網」時仍是 true，所以另外記錄實際連線檢查的結果
let unreachable = false;

function showNet() {
  const bar = $('net-bar')!;
  const last = read();
  const days = last ? Math.floor((Date.now() - last) / 864e5) : 0;
  const stale = days >= STALE_DAYS ? `已 ${days} 天沒有檢查更新，劑量請再核對。` : '';
  const text = navigator.onLine && !unreachable ? stale : `目前離線，內容是 ${version} 的版本。${stale}`;
  bar.textContent = text;
  bar.hidden = !text;
}

function setStatus(text: string) {
  for (const el of document.querySelectorAll('[data-offline-status]')) el.textContent = text;
}

async function start() {
  // 網站根目錄由 data-root 取得（建置後是相對路徑），所以放在任何子路徑都能用
  const root = new URL(document.documentElement.dataset.root!, location.href);
  const sw = navigator.serviceWorker;
  const reg = await sw.register(new URL('sw.js', root), { updateViaCache: 'none' });

  let reloading = false;
  const apply = (worker: ServiceWorker) => {
    sw.addEventListener('controllerchange', () => {
      if (!reloading) { reloading = true; location.reload(); }
    });
    worker.postMessage('update');
  };
  const offer = (worker: ServiceWorker) => {
    $('update-bar')!.hidden = false;
    $('update-now')!.onclick = () => apply(worker);
  };

  let first = false;
  try { first = !sessionStorage.getItem('pharm-open'); sessionStorage.setItem('pharm-open', '1'); } catch { /* 私密瀏覽 */ }
  if (reg.waiting && sw.controller) {
    // 剛打開就有下載好的新版：直接換新，避免一直看到舊劑量。使用到一半才出現的新版則先詢問。
    if (first) apply(reg.waiting); else offer(reg.waiting);
  }
  const watch = (worker: ServiceWorker | null) => {
    if (!worker) return;
    if (!sw.controller) setStatus('正在下載離線資料，請保持連線…');
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' && sw.controller) offer(worker);
      if (worker.state === 'activated') setStatus('離線資料已下載，沒有網路也能查。');
      if (worker.state === 'redundant' && !reg.active) setStatus('離線資料下載失敗，下次開啟會再試。');
    });
  };
  watch(reg.installing);
  reg.addEventListener('updatefound', () => watch(reg.installing));
  if (reg.active) setStatus('離線資料已下載，沒有網路也能查。');

  // App 常停在背景不重新載入，回到畫面時也檢查一次
  let checking = 0;
  const check = async () => {
    if (Date.now() - checking < 60_000) return;
    checking = Date.now();
    try { await reg.update(); write(); unreachable = false; } catch { unreachable = true; }
    showNet();
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  addEventListener('online', () => { checking = 0; check(); });
  check();

  // 已安裝成 App 時，請系統不要在空間不足時清掉離線資料
  if (matchMedia('(display-mode: standalone)').matches) navigator.storage?.persist?.();
}

showNet();
addEventListener('online', showNet);
addEventListener('offline', showNet);
$('update-close')!.addEventListener('click', () => { $('update-bar')!.hidden = true; });

if (import.meta.env.PROD && 'serviceWorker' in navigator && isSecureContext) {
  start().catch(() => setStatus('這個瀏覽器目前無法下載離線資料。'));
} else {
  setStatus('這個瀏覽器不支援離線使用。');
}

// Android Chrome、桌機 Chrome／Edge：說明頁顯示安裝按鈕（iOS 沒有這個功能，只能手動加入）
addEventListener('beforeinstallprompt', (e) => {
  const btn = $('install');
  if (!btn) return;
  e.preventDefault();
  btn.hidden = false;
  btn.onclick = async () => { await (e as any).prompt(); btn.hidden = true; };
});

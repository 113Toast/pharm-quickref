// 網站版本＝最後一次 commit 的時間（台灣時間）。同一個 commit 重新建置，版本不變。
import { execSync } from 'node:child_process';

let date = new Date();
try {
  date = new Date(execSync('git log -1 --format=%cI', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim());
} catch {
  // 不在 git 資料夾裡（例如下載 zip）：用建置時間
}
export const siteVersion = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Taipei', dateStyle: 'short', timeStyle: 'short',
}).format(date);

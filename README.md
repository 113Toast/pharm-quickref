# 藥師速查（pharm-quickref）

藥學實習用的藥理學與治療學速查網站。手機優先，單一搜尋框同時找藥名、商品名、中文分類與疾病。

- 框架：[Astro](https://astro.build)（純靜態輸出）
- 搜尋：首頁內嵌名稱索引（即時、離線可用）＋ [Pagefind](https://pagefind.app) 全文搜尋
- 部署：GitHub Actions → GitHub Pages（`.github/workflows/deploy.yml`）

## 資料夾結構

```
src/
  content/
    drugs/      一個藥一個 .md（檔名 = 網址，例如 warfarin.md → drugs/warfarin.html）
    diseases/   治療學，一個疾病或用藥比較一個 .md
  content.config.ts   frontmatter 欄位定義（寫錯欄位建置時會報錯）
  layouts/Base.astro  共用版面
  styles/             設計 token 與全站樣式（規則見 docs/design-system.md）
  data/taxonomy.mjs   導覽的兩層分類（科別 → 藥類）
  data/pending-drugs.yaml  還沒有藥物頁的藥（名稱與暫存劑量）
  pages/              首頁、藥物頁、治療學頁、列表頁、舊主題網址導向
scripts/check-content.mjs  內容檢查（npm run check，建置前自動執行）
scripts/rehype-autolink.mjs  內文自動連結與劑量引用
scripts/relativize.mjs  建置後把連結改成相對路徑（放在任何 repo 名稱下都能用）
scripts/build-offline.mjs、sw-template.js  建置後打包離線資料、產生 sw.js
src/scripts/pwa.ts  新版提示、離線狀態、安裝按鈕
```

## 新增一個藥

複製任一個 `src/content/drugs/*.md`，改 frontmatter 與內文。欄位：

```yaml
---
name: Furosemide            # 英文學名（必填）
zh: ""                      # 中文名（有把握才填）
aliases: ["Loop diuretic"]  # 縮寫、別名，搜尋用
brands: []                  # 商品名；常用的放前面，頁面只顯示前 3 個、其餘收合（搜尋仍找得到全部）
class: "Loop diuretic"      # 英文分類
classZh: "環利尿劑"          # 中文分類（機轉或細分類，顯示在藥物頁與搜尋結果，不影響選單）
groups: ["利尿劑"]           # 導覽藥類（必填），名稱要與 src/data/taxonomy.mjs 完全相同；第一個是主要分類，可再加其他位置
routes: ["PO", "IV"]
terms: []                   # 額外的連結用詞（英文名、別名、商品名會自動納入）
doses:                      # 劑量只寫在這裡，治療學頁用 {{furosemide.htn}} 引用
  - { id: htn, label: "高血壓", route: "PO", dose: "20–80 mg/day，分 2 次", ref: "2025 AHA/ACC" }
  - { id: hf, label: "心衰竭水腫", route: "PO", start: "20–40 mg QD 或 BID", dose: "每日最多 600 mg", ref: "…" }
highAlert: false            # 高警訊藥品（依院內清單）
source:
  chapter: 15
  chapterTitle: "Diuretic Agents"
  pages: "269–271"
related: ["bumetanide"]     # 其他藥物檔名
updated: "2026-12-21"
---
```

內文固定段落：`## 機轉`、`## 適應症`、`## 給藥途徑與劑量`（放一行 `{{doses}}` 會產生劑量表）、`## 主要副作用`、`## 禁忌與注意`、`## 重要交互作用`、`## 監測`、`## 藥師重點`、`## 與課本差異`（課本與指引說法不同時才寫）。

### 導覽分類
- 首頁、側欄、藥物列表、治療學列表共用 `src/data/taxonomy.mjs`：第一層是科別，第二層是臨床上會一起想到的藥類。
- 藥物用 `groups` 指定藥類，治療學頁用 `system` 指定科別。沒填或名稱不符時，`npm run check` 與建置會報錯並指出檔名。
- 新增藥類前先看能不能放進現有的；只有一兩個藥的細機轉寫在 `classZh` 就好。

### 劑量與連結
- **劑量只存一份**：寫在藥物頁 `doses`。治療學頁寫 `{{藥物檔名.id}}`（完整）、`{{藥物檔名.id.start}}`（起始）或 `{{藥物檔名.id.dose}}`（維持或目標），不要手寫數字。
- **還沒有藥物頁的藥**：劑量先放 `src/data/pending-drugs.yaml`，建立藥物頁時搬過去並從該檔刪除。
- **內文連結自動產生**：治療學頁的藥名連到藥物頁；藥物頁的病名連到治療學頁（病名用詞寫在疾病頁 `terms`，`詞#章節id` 可連到章節）。`〈頁名〉` 會連到該治療學頁。標題不加連結。
- 整頁都改用引用後，在疾病頁加 `singleSource: true`，之後手寫劑量會讓檢查失敗。
- `npm run check -- --verbose` 列出沒有藥物頁的藥，以及還沒改成引用的手寫劑量。

### 內容規則
0. 以最新指引與仿單為準；課本不同處寫在「與課本差異」並標 `〔Katzung ChN p.N〕`。
1. **用自己的話**條列或表格重寫，不貼教科書原文（版權）。
2. 每頁都要有出處（書名、章、頁碼）。
3. 書上沒有的劑量寫「書中未載，需查仿單」；不確定或書上沒寫的內容加 `<span class="verify">需查證</span>`，不要憑空補。
4. 重要警示用 `>` 引言區塊（會顯示成橘色框）。

## 本機建置

```bash
npm install
npm run dev      # 開發預覽 http://localhost:4321（全文搜尋要 build 後才有）
npm test         # 自動連結與劑量引用的測試
npm run build    # 先做內容檢查，再 輸出到 dist/，含 Pagefind 索引
npx serve dist   # 預覽建置結果
```

## 離線與安裝（PWA）

- `npm run build` 最後會把全站打包到 `dist/offline/` 並產生 `dist/sw.js`。清單與版本由檔案內容算出，新增頁面不用改任何設定。
- 開過一次網站後，全部頁面與搜尋都從手機上的離線資料讀取；每次開啟會在背景檢查新版，下載完才提示「有新版本」。
- 所有路徑相對於 `sw.js` 與 `manifest.webmanifest` 的位置，不需要設定 base。
- `npm run dev` 不啟用離線功能。測試離線：建置後 `npm run test:offline`（需要 Playwright 與 Chromium）。

## 部署到 GitHub Pages

1. 在 GitHub 建立 repo，把本資料夾推上 `main`。
2. repo → Settings → Pages → Source 選 **GitHub Actions**。
3. 之後每次推送到 `main` 會自動建置部署，網址為 `https://<帳號>.github.io/<repo 名稱>/`。

公開 repo 代表任何人都看得到原始 .md，所以更要遵守「不放原文」的規則。

## 免責聲明

本站是學習筆記，不能取代仿單、院內處方集、最新指引與專業判斷。

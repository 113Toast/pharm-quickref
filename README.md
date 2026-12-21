# 藥師速查（pharm-quickref）

藥學實習用的藥理學與治療學速查網站。手機優先，單一搜尋框同時找藥名、商品名、中文分類與主題。

- 框架：[Astro](https://astro.build)（純靜態輸出）
- 搜尋：首頁內嵌名稱索引（即時、離線可用）＋ [Pagefind](https://pagefind.app) 全文搜尋
- 部署：GitHub Actions → GitHub Pages（`.github/workflows/deploy.yml`）

## 資料夾結構

```
src/
  content/
    drugs/      一個藥一個 .md（檔名 = 網址，例如 warfarin.md → drugs/warfarin.html）
    topics/     一個主題一個 .md（疾病處置、用藥比較）
  content.config.ts   frontmatter 欄位定義（寫錯欄位建置時會報錯）
  layouts/Base.astro  共用版面與樣式
  pages/              首頁、藥物頁、主題頁、列表頁
scripts/relativize.mjs  建置後把連結改成相對路徑（放在任何 repo 名稱下都能用）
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
classZh: "環利尿劑"          # 中文分類（列表頁依此分組，同類請用完全相同的字）
routes: ["PO", "IV"]
highAlert: false            # 高警訊藥品（依院內清單）
source:
  chapter: 15
  chapterTitle: "Diuretic Agents"
  pages: "269–271"
related: ["bumetanide"]     # 其他藥物檔名
topics: ["diuretic-comparison"]
updated: "2026-12-21"
---
```

內文固定段落：`## 機轉`、`## 適應症`、`## 給藥途徑與劑量`、`## 主要副作用`、`## 禁忌與注意`、`## 重要交互作用`、`## 監測`、`## 藥師重點`。

### 內容規則
1. **用自己的話**條列或表格重寫，不貼教科書原文（版權）。
2. 每頁都要有出處（書名、章、頁碼）。
3. 書上沒有的劑量寫「書中未載，需查仿單」；不確定或書上沒寫的內容加 `<span class="verify">需查證</span>`，不要憑空補。
4. 重要警示用 `>` 引言區塊（會顯示成橘色框）。

## 本機建置

```bash
npm install
npm run dev      # 開發預覽 http://localhost:4321（全文搜尋要 build 後才有）
npm run build    # 輸出到 dist/，含 Pagefind 索引
npx serve dist   # 預覽建置結果
```

## 部署到 GitHub Pages

1. 在 GitHub 建立 repo，把本資料夾推上 `main`。
2. repo → Settings → Pages → Source 選 **GitHub Actions**。
3. 之後每次推送到 `main` 會自動建置部署，網址為 `https://<帳號>.github.io/<repo 名稱>/`。

公開 repo 代表任何人都看得到原始 .md，所以更要遵守「不放原文」的規則。

## 免責聲明

本站是學習筆記，不能取代仿單、院內處方集、最新指引與專業判斷。

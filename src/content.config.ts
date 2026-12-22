import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { GROUPS, SYSTEMS } from './data/taxonomy.mjs';

// 出處：每一筆資料都必須標書名、章、頁碼
const source = z.object({
  book: z.string().default("Katzung's Basic & Clinical Pharmacology, 16th ed."),
  chapter: z.number(),
  chapterTitle: z.string(),
  pages: z.string(),
});

// 劑量只存在藥物頁這一處；疾病頁用 {{藥物檔名.id}} 引用（見 README）
const dose = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  label: z.string(),                        // 情境，例如「高血壓」
  route: z.string().optional(),
  start: z.string().optional(),             // 起始劑量
  dose: z.string(),                         // 常用、維持或目標劑量（含頻次）
  note: z.string().optional(),
  ref: z.string(),                          // 出處：指引年份簡稱、仿單、講義或課本頁碼
  verify: z.string().optional(),            // 還需要查證的地方
});

const drugs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/drugs' }),
  schema: z.object({
    name: z.string(),                         // 英文學名
    zh: z.string().optional(),                // 中文名（無把握時留空，不要猜）
    aliases: z.array(z.string()).default([]), // 其他英文名、縮寫
    brands: z.array(z.string()).default([]),  // 商品名（書上有提到才列；台灣商品名需查證）
    class: z.string(),                        // 英文分類
    classZh: z.string(),                      // 中文機轉或細分類（只顯示在藥物頁與搜尋結果）
    groups: z.array(z.enum(GROUPS as [string, ...string[]])).min(1), // 導覽用藥類，第一個是主要分類（清單在 data/taxonomy.mjs）
    routes: z.array(z.string()).default([]),  // PO / IV / SC / SL / 外用…
    highAlert: z.boolean().default(false),    // 高警訊藥品（依醫院清單，需查證）
    terms: z.array(z.string()).default([]),   // 額外的內文連結用詞（英文名、別名、商品名會自動納入）
    doses: z.array(dose).default([]),
    source,
    related: z.array(z.string()).default([]), // 相關藥物 slug
    updated: z.string(),
  }),
});

// 治療學：疾病頁。內容來自使用者上傳的課堂講義（只做重點改寫），缺漏處依最新指引補齊。
// 內文用〔講義〕〔2025 AHA/ACC〕這類標記標出每段的來源。
const diseases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diseases' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    system: z.enum(SYSTEMS as [string, ...string[]]),
    order: z.number().default(50),            // 同系統內排序
    summary: z.string(),
    aliases: z.array(z.string()).default([]),  // 搜尋用
    terms: z.array(z.string()).default([]),    // 藥物頁內文出現這些詞會連到本頁；「詞#章節id」可連到章節
    singleSource: z.boolean().default(false),  // true：劑量都引用藥物頁，內文手寫劑量會讓檢查失敗
    textbook: z.array(source).default([]),     // 教科書出處
    lecture: z.array(z.object({                // 課堂講義（沒有講義的單元留空）
      lecturer: z.string(),
      title: z.string(),
      note: z.string().optional(),             // 例如講義引用的教科書或指引版本
    })).default([]),
    guidelines: z.array(z.object({             // 用來補齊或更新的指引
      name: z.string(),
      year: z.number(),
      note: z.string().optional(),
    })).default([]),
    drugs: z.array(z.string()).default([]),    // 本站藥物頁 slug
    related: z.array(z.string()).default([]),  // 其他疾病頁 slug
    updated: z.string(),
  }),
});

export const collections = { drugs, diseases };

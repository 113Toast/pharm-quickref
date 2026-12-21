import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 出處：每一筆資料都必須標書名、章、頁碼
const source = z.object({
  book: z.string().default("Katzung's Basic & Clinical Pharmacology, 16th ed."),
  chapter: z.number(),
  chapterTitle: z.string(),
  pages: z.string(),
});

const drugs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/drugs' }),
  schema: z.object({
    name: z.string(),                         // 英文學名
    zh: z.string().optional(),                // 中文名（無把握時留空，不要猜）
    aliases: z.array(z.string()).default([]), // 其他英文名、縮寫
    brands: z.array(z.string()).default([]),  // 商品名（書上有提到才列；台灣商品名需查證）
    class: z.string(),                        // 英文分類
    classZh: z.string(),                      // 中文分類
    routes: z.array(z.string()).default([]),  // PO / IV / SC / SL / 外用…
    highAlert: z.boolean().default(false),    // 高警訊藥品（依醫院清單，需查證）
    source,
    related: z.array(z.string()).default([]), // 相關藥物 slug
    topics: z.array(z.string()).default([]),  // 相關主題 slug
    updated: z.string(),
  }),
});

const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    summary: z.string(),
    aliases: z.array(z.string()).default([]),
    sources: z.array(source),
    drugs: z.array(z.string()).default([]),
    updated: z.string(),
  }),
});

// 治療學：疾病頁。內容來自使用者上傳的課堂講義（只做重點改寫），缺漏處依最新指引補齊。
// 內文用〔講義〕〔2025 AHA/ACC〕這類標記標出每段的來源。
export const SYSTEMS = ['心血管', '感染症', '消化與肝膽', '腎臟與電解質', '內分泌與代謝', '呼吸', '神經與精神', '血液與腫瘤', '其他'] as const;

const diseases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diseases' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    system: z.enum(SYSTEMS),
    order: z.number().default(50),            // 同系統內排序
    summary: z.string(),
    aliases: z.array(z.string()).default([]),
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
    topics: z.array(z.string()).default([]),
    updated: z.string(),
  }),
});

export const collections = { drugs, topics, diseases };

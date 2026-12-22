import { getCollection } from 'astro:content';
import { expandDoses } from '../../scripts/lib/terms.mjs';

// 備援全文資料：Pagefind 無法載入時（例如預覽環境），首頁改用這份 JSON 做簡單全文比對
const strip = (s = '') =>
  expandDoses(s).replace(/<[^>]+>/g, '').replace(/[#>*`|_〔〕]+/g, ' ').replace(/\s+/g, ' ').trim();

export async function GET() {
  const drugs = await getCollection('drugs');
  const dis = await getCollection('diseases');
  const rows = [
    ...drugs.map((d) => ({ u: `drugs/${d.id}.html`, t: d.data.name, x: strip(d.body?.replace('{{doses}}', d.data.doses.map((x) => [x.label, x.start, x.dose, x.note].filter(Boolean).join(' ')).join('；'))) })),
    ...dis.map((t) => ({ u: `diseases/${t.id}.html`, t: t.data.title, x: strip(`${t.data.summary} ${t.body}`) })),
  ];
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json' } });
}

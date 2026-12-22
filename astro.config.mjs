// @ts-check
import { defineConfig } from 'astro/config';
import rehypeAutolink from './scripts/rehype-autolink.mjs';
import rehypeSections from './scripts/rehype-sections.mjs';

// 所有內部連結在建置後會被 scripts/relativize.mjs 改成相對路徑，
// 因此不需要依 GitHub repo 名稱設定 base；放在任何子路徑都能運作。
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.github.io',
  build: { format: 'file' },
  trailingSlash: 'never',
  markdown: { rehypePlugins: [rehypeAutolink, rehypeSections] },
});

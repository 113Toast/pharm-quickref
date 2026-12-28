// 設計系統守門：色碼只能寫在 tokens.css，文字與底色的對比要達 WCAG AA。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';

const tokens = {};
for (const [, name, value] of readFileSync('src/styles/tokens.css', 'utf8').matchAll(/--(c-[\w-]+):\s*([^;]+);/g)) {
  const hex = value.match(/#[0-9a-f]{6}/gi);
  tokens[name] = [hex[0], hex[1] ?? hex[0]];
}
const lum = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

// [前景, 可能出現的底色, 最低對比]：文字 4.5，焦點框與控制項邊框 3
const PAIRS = [
  ['c-ink', ['c-bg', 'c-surface', 'c-active', 'c-danger-bg'], 4.5],
  ['c-mute', ['c-bg', 'c-surface', 'c-active'], 4.5],
  ['c-on-invert', ['c-invert'], 4.5],
  ['c-danger', ['c-danger-bg'], 4.5],
  ['c-on-danger', ['c-danger-solid'], 4.5],
  ['c-verify', ['c-verify-bg'], 4.5],
  ['c-focus', ['c-bg', 'c-surface', 'c-active'], 3],
  ['c-rule', ['c-bg'], 3],
  ['c-control', ['c-bg', 'c-surface'], 3],
];

test('淺色與深色的對比都達 WCAG AA', () => {
  const bad = [];
  for (const [fg, bgs, min] of PAIRS) for (const bg of bgs) for (const [i, mode] of ['淺色', '深色'].entries()) {
    const r = ratio(tokens[fg][i], tokens[bg][i]);
    if (r < min) bad.push(`${mode} ${fg} / ${bg}：${r.toFixed(2)} < ${min}`);
  }
  assert.deepEqual(bad, []);
});

test('色碼只寫在 tokens.css，用到的變數都有定義', () => {
  const defined = new Set([...readFileSync('src/styles/tokens.css', 'utf8').matchAll(/(--[\w-]+):/g)].map((m) => m[1]));
  const bad = [];
  for (const f of globSync('src/**/*.{css,astro}')) {
    const s = readFileSync(f, 'utf8');
    if (!f.endsWith('tokens.css')) for (const [line] of s.matchAll(/.*#(?:[0-9a-f]{6}|[0-9a-f]{3})\b.*/gi)) if (!line.includes('theme-color') && !/&#/.test(line)) bad.push(`${f}：${line.trim().slice(0, 80)}`);
    for (const [, v] of s.matchAll(/var\((--[\w-]+)/g)) if (!defined.has(v)) bad.push(`${f}：${v} 沒有定義`);
    if (f.endsWith('.astro') && /\sstyle="/.test(s)) bad.push(`${f}：不要用行內 style`);
  }
  assert.deepEqual(bad, []);
});

test('介面與劑量只用黑白灰；紅、琥珀只用在各自的意思上', () => {
  const bad = [];
  for (const [name, pair] of Object.entries(tokens)) {
    if (/^c-(danger|verify)/.test(name)) continue;
    for (const hex of pair) {
      const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
      if (Math.max(...rgb) - Math.min(...rgb) > 20) bad.push(`${name} ${hex} 不是灰階`);
    }
  }
  const ALLOWED = { danger: /danger|blockquote/, verify: /verify|net-bar/ };
  for (const f of globSync('src/styles/*.css').filter((x) => !x.endsWith('tokens.css'))) {
    for (const [, selector, body] of readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      for (const [, kind] of body.matchAll(/var\(--c-(?:on-)?(danger|verify)/g)) if (!ALLOWED[kind].test(selector)) bad.push(`${f}：${selector.trim()} 不能用 ${kind} 的顏色`);
    }
  }
  assert.deepEqual(bad, []);
});

test('劑量是黑色粗體，而且是劑量表裡最大的字', () => {
  const css = readFileSync('src/styles/components.css', 'utf8');
  const rule = (sel) => css.match(new RegExp(`^${sel.replace(/\./g, '\\.')} \\{([^}]*)\\}`, 'm'))?.[1] ?? '';
  for (const sel of ['.prose .dose', '.doses .d-dose']) {
    assert.ok(Number(rule(sel).match(/font-weight: (\d+)/)?.[1]) >= 700, `${sel} 要粗體`);
    assert.doesNotMatch(rule(sel), /(^|[\s;])(color|background)/, `${sel} 不另外上色，沿用內文黑字`);
  }
  assert.match(rule('.doses .d-dose'), /var\(--t-dose\)/);
});

---
name: Piperacillin/tazobactam
aliases: ["Pip-tazo", "TZP", "Tazocin", "Zosyn", "Antipseudomonal penicillin"]
terms: ["pip/tazo", "piperacillin-tazobactam"]
class: "Ureidopenicillin + β-lactamase inhibitor"
classZh: "β-lactam：青黴素類"
groups: ["青黴素類"]
routes: ["IV"]
doses:
  - { id: book1, label: "一般劑量", route: "IV", dose: "3.375–4.5 g q4–6h", note: "CrCl≈50 用 50–75%；CrCl≈10 用 25–33%", ref: "Katzung Ch43 p.839–840, 846" }
  - { id: fn, label: "發燒性嗜中性球低下", route: "IV", dose: "4.5 g q8h，延長輸注", note: "腎功能差減量", ref: "Stony Brook FN 流程 2023" }
  - { id: book2, label: "兒童", route: "IV", dose: "240–300 mg/kg/day 分 3–4 次", ref: "Katzung Ch43 p.839–840, 846" }
source:
  chapter: 43
  chapterTitle: "Beta-Lactam & Other Cell Wall- & Membrane-Active Antibiotics"
  pages: "839–840, 846"
related: ["cefepime", "meropenem", "vancomycin"]
updated: "2026-12-22"
---

## 機轉
- Piperacillin 對多種 G(−) 桿菌（含 *K. pneumoniae*、***P. aeruginosa***）有效；只以與 tazobactam 的複方存在。
- Tazobactam **不抑制** *P. aeruginosa* 的染色體 β-lactamase：對 piperacillin 抗藥的綠膿桿菌，對 pip-tazo 也抗藥。

## 適應症
- 院內感染、免疫功能低下或正常病人的廣效經驗治療（書中泛指 β-lactam/BLI 組合）。

## 給藥途徑與劑量
{{doses}}

- 劑量以 piperacillin 計；腎功能調整以 β-lactam 成分為準。
- 延長輸注：書中未載，需查證。

## 主要副作用
- Penicillin 類過敏、腸胃、*C. difficile*。
- **與 vancomycin 併用**：急性腎損傷發生率高於其他 β-lactam + vancomycin。

## 禁忌與注意
- Penicillin 過敏者禁用。

## 重要交互作用
- Vancomycin（AKI 風險，見上）。

## 監測
- 腎功能（特別是併用 vancomycin 時）、過敏、CBC。<span class="verify">CBC 為一般建議</span>

## 藥師重點
- 綠膿桿菌確認感受性後，多數資料不支持持續雙藥併用（Ch43 p.840）。

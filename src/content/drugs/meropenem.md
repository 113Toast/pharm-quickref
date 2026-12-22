---
name: Meropenem
aliases: ["Carbapenem", "Meropenem/vaborbactam"]
class: "Carbapenem"
classZh: "β-lactam：Carbapenem／Monobactam"
groups: ["Carbapenem 與 monobactam"]
routes: ["IV"]
doses:
  - { id: meningitis, label: "細菌性腦膜炎", route: "IV", dose: "2 g q8h", ref: "2004 IDSA" }
  - { id: book1, label: "一般", route: "IV", dose: "0.5–1 g q8h", note: "CrCl≈50 用 66%；CrCl≈10 用 50%", ref: "Katzung Ch43 p.842, 846" }
  - { id: book2, label: "Meropenem/vaborbactam", route: "IV", dose: "4 g（各 2 g）q8h，3 小時輸注", note: "CrCl≈50 用 50%；CrCl≈10 用 16%", ref: "Katzung Ch43 p.842, 846" }
  - { id: fn, label: "發燒性嗜中性球低下", route: "IV", dose: "1 g q8h", note: "也有醫院用 500 mg q6h；腎功能差減量", ref: "Stony Brook FN 流程 2023" }
source:
  chapter: 43
  chapterTitle: "Beta-Lactam & Other Cell Wall- & Membrane-Active Antibiotics"
  pages: "842, 846"
related: ["imipenem-cilastatin", "ertapenem", "cefepime"]
updated: "2026-12-22"
---

## 機轉
- Carbapenem：對大多數 β-lactamase（含 AmpC、ESBL）穩定；涵蓋多數 G(−)（含 *P. aeruginosa*）、G(+) 與厭氧菌。比 imipenem 稍強於 G(−)、稍弱於 G(+)。不被腎臟 dehydropeptidase 分解。
- 無效：*E. faecium*、MRSA、*C. difficile*、*B. cepacia*、*S. maltophilia*；會被 carbapenemase（CRE）與 metallo-β-lactamase 分解。
- **Meropenem/vaborbactam** 可恢復對部分 β-lactamase 產生菌（CRE）的活性。

## 適應症
- 對其他藥抗藥的菌（如 *P. aeruginosa*）、需氧與厭氧混合感染。
- **ESBL 菌嚴重感染的首選**；*Enterobacter* 感染。
- 嗜中性球低下發燒（± aminoglycoside）。

## 給藥途徑與劑量
{{doses}}

- 兒童 60–120 mg/kg/day 分 3 次（最多 2 g q8h）。

## 主要副作用
- 噁心、嘔吐、腹瀉、皮疹、注射部位反應（imipenem 較多）。
- **抽搐**：imipenem 在腎衰竭時濃度過高最易發生；meropenem、ertapenem 風險低很多。
- 與 penicillin 交叉過敏估計 < 1%。

## 禁忌與注意
- 腎功能不全需減量。

## 重要交互作用
- 與 valproic acid 的交互作用：書中本章未載，需查證。<span class="verify">需查證</span>

## 監測
- 腎功能、神經症狀、*C. difficile*。

## 藥師重點
- 屬廣效保留用藥，培養結果出來後應降階。<span class="verify">院內管制需查證</span>

---
name: Amoxicillin/clavulanate
aliases: ["Co-amoxiclav", "Augmentin", "β-lactamase inhibitor combination"]
terms: ["amox/clav", "amoxicillin-clavulanic acid"]
class: "Aminopenicillin + β-lactamase inhibitor"
classZh: "β-lactam：青黴素類"
groups: ["青黴素類"]
routes: ["PO"]
doses:
  - { id: uti, label: "單純性膀胱炎（替代）", route: "PO", dose: "500 mg q8h", ref: "泌尿道感染講義" }
  - { id: sinusitis, label: "急性鼻竇炎", route: "PO", dose: "500/125 mg TID 或 875/125 mg BID", ref: "上呼吸道感染講義" }
  - { id: sinusitis-high, label: "鼻竇炎高劑量情況", route: "PO", dose: "2000/125 mg BID", ref: "上呼吸道感染講義" }
  - { id: aom, label: "急性中耳炎高劑量（兒童）", route: "PO", dose: "amoxicillin 90 + clavulanate 6.4 mg/kg/day 分 BID", ref: "上呼吸道感染講義" }
  - { id: book1, label: "一般劑量", route: "PO", dose: "500/125 mg TID 或 875/125 mg BID", note: "CrCl≈50 用 66%；CrCl≈10 用 33%", ref: "Katzung Ch43 p.839–840, 846" }
  - { id: book2, label: "兒童", route: "PO", dose: "20–40 mg/kg/day 分 3 次", ref: "Katzung Ch43 p.839–840, 846" }
source:
  chapter: 43
  chapterTitle: "Beta-Lactam & Other Cell Wall- & Membrane-Active Antibiotics"
  pages: "839–840, 846"
related: ["amoxicillin", "ampicillin", "piperacillin-tazobactam"]
updated: "2026-12-22"
---

## 機轉
- Clavulanate 抑制 β-lactamase，讓 amoxicillin 對產 β-lactamase 的 *S. aureus* 與部分 G(−) 菌也有效。
- 前提：菌的抗藥原因是被 β-lactamase 破壞，**且**該 β-lactamase 能被抑制。

## 適應症
- 需要涵蓋產 β-lactamase 菌的社區感染（書中未逐一列出適應症）。<span class="verify">需查證</span>

## 給藥途徑與劑量
{{doses}}

- 腎功能調整以 β-lactam 成分為準。

## 主要副作用
- 同 amoxicillin；腹瀉：書中未特別列出比例，需查證。

## 禁忌與注意
- Penicillin 過敏者禁用。

## 重要交互作用
- 書中未個別列出，需查仿單。

## 監測
- 過敏、腹瀉、腎功能。

## 藥師重點
- 不同劑型的 clavulanate 含量不同，不能任意以兩顆低劑量取代一顆高劑量。<span class="verify">書中未載，需查證</span>

---
name: Clarithromycin
aliases: ["Macrolide", "Klaricid"]
class: "Macrolide"
classZh: "巨環內酯類"
groups: ["巨環內酯類與 clindamycin", "抗結核與抗分枝桿菌藥"]
routes: ["PO"]
doses:
  - { id: hp, label: "H. pylori 三合一", route: "PO", dose: "500 mg BID", note: "只在藥敏確認敏感時用", ref: "消化性潰瘍講義" }
  - { id: gas, label: "A 群鏈球菌咽炎，PCN 過敏", route: "PO", dose: "15 mg/kg/day 分 q12h（最多 250 mg q12h）", ref: "上呼吸道感染講義" }
  - { id: book1, label: "一般錠", route: "PO", dose: "250–500 mg BID", ref: "Katzung Ch44 p.860–861" }
  - { id: book2, label: "緩釋錠", route: "PO", dose: "1000 mg QD", ref: "Katzung Ch44 p.860–861" }
  - { id: book3, label: "CrCl < 30", route: "PO", dose: "負荷 500 mg，之後 250 mg QD–BID", ref: "Katzung Ch44 p.860–861" }
source:
  chapter: 44
  chapterTitle: "Tetracyclines, Macrolides, Clindamycin, Chloramphenicol, Streptogramins, Oxazolidinones, & Pleuromutilins"
  pages: "860–861"
related: ["erythromycin", "azithromycin"]
updated: "2026-12-22"
---

## 機轉
- 同 erythromycin（50S）；酸穩定性與吸收較好。
- 比 erythromycin 多了對 ***M. avium* complex**、*M. leprae*、*T. gondii*、*H. influenzae* 的活性。對 erythromycin 抗藥的鏈球菌與葡萄球菌也抗藥。

## 適應症
- 呼吸道感染、MAC 感染（Ch47）、幽門桿菌合併療法（書中於 erythromycin 段提到 *H. pylori* 敏感）。<span class="verify">幽門桿菌處方需查證</span>

## 給藥途徑與劑量
{{doses}}

- t½ 約 6 小時；肝代謝，活性代謝物 14-hydroxyclarithromycin 由尿排除。

## 主要副作用
- 腸胃不適（比 erythromycin 少）。
- **QT 延長、torsades de pointes**（macrolide 類共通）。

## 禁忌與注意
- 腎功能 CrCl < 30 需減量。

## 重要交互作用
- **與 erythromycin 類似的 CYP3A4 抑制交互作用**（warfarin、cyclosporine、DOAC、azole 等）。

## 監測
- QTc（高風險）、交互作用藥物濃度、腎功能。

## 藥師重點
- 優點：腸胃副作用較少、給藥次數較少。

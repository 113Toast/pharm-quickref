---
name: Filgrastim
terms: ["G-CSF", "pegfilgrastim"]
class: "Granulocyte colony-stimulating factor (G-CSF)"
classZh: "白血球生成刺激劑"
groups: ["化療輔助與保護藥"]
routes: ["SC", "IV"]
doses:
  - { id: mobilize, label: "幹細胞動員（Katzung）", route: "SC", dose: "5–10 mcg/kg QD × 4 天，第 5 天採集", ref: "Katzung Ch33 p.635" }
  - { id: chemo, label: "化療後嗜中性球低下", route: "SC／IV", dose: "5 mcg/kg QD，最多 2 週或到 ANC >10,000", note: "化療後至少 24 小時才開始；化療前 24 小時內不可打", ref: "FDA 仿單 2026" }
  - { id: pegfilgrastim, label: "Pegfilgrastim，化療後預防", route: "SC", dose: "6 mg 每療程 1 次", note: "化療前 14 天到化療後 24 小時之間不可打", ref: "FDA 仿單" }
source:
  chapter: 33
  chapterTitle: "Agents Used in Cytopenias; Hematopoietic Growth Factors"
  pages: "634–636"
related: ["epoetin"]
updated: "2026-12-22"
---
## 機轉
- 重組 G-CSF，刺激嗜中性球前驅細胞增生、分化，並增強成熟嗜中性球功能；也讓骨髓幹細胞釋放到周邊血。
- Pegfilgrastim 為長效 PEG 化型，每個化療週期打一次。

## 適應症
- 骨髓抑制性化療後，**縮短嗜中性球低下期、減少發燒性嗜中性球低下**。
- 周邊血幹細胞動員（自體或捐贈者）。
- 嚴重先天性、週期性嗜中性球低下。

## 給藥途徑與劑量
{{doses}}

- 化療後 24–72 小時開始，持續到 ANC 回升。

## 主要副作用
- **骨痛**（最常見，停藥即好，可用 acetaminophen 或 NSAID）。
- 罕見：**脾臟破裂**（左上腹或肩膀痛要注意）、ARDS、鐮刀型貧血者危象。
- GM-CSF（sargramostim）較易發燒、關節痛、水腫，所以較少用。

## 禁忌與注意
- 不要在化療前 24 小時內或同一天給（會讓快速分裂的骨髓細胞對化療更敏感）。

## 監測
- CBC 與 ANC。

## 藥師重點
- 原廠與生物相似藥多種，台灣品項與健保規定<span class="verify">需查證</span>。

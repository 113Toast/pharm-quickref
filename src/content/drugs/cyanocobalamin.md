---
name: Cyanocobalamin
terms: ["vitamin B12"]
class: "Vitamin B12"
classZh: "維生素 B12"
groups: ["貧血用藥（鐵劑、B12、葉酸、ESA）", "維生素與保健品"]
routes: ["PO", "IM", "SC"]
doses:
  - { id: po, label: "吸收不良仍選口服時", route: "PO", dose: "至少 1 mg QD", ref: "2024 NICE" }
  - { id: katzung-im, label: "B12 缺乏（Katzung）", route: "IM", start: "100–1000 mcg QD 或 QOD × 1–2 週", dose: "100–1000 mcg 每月", note: "有神經症狀：每 1–2 週一次持續 6 個月再改每月", ref: "Katzung Ch33 p.630" }
  - { id: katzung-po, label: "惡性貧血口服替代（Katzung）", route: "PO", dose: "1000 mcg QD", ref: "Katzung Ch33 p.630" }
source:
  chapter: 33
  chapterTitle: "Agents Used in Cytopenias; Hematopoietic Growth Factors"
  pages: "628–630"
related: ["hydroxocobalamin", "folic-acid"]
updated: "2026-12-22"
---
## 機轉
- 補充 B12，體內轉成活性形式（methylcobalamin、deoxyadenosylcobalamin）。
- 參與兩個反應：methylmalonyl-CoA → succinyl-CoA，以及把 N5-methyltetrahydrofolate 轉回 THF（同時把 homocysteine 變 methionine）→ 缺乏時葉酸被「困住」，DNA 合成受阻。
- 生理吸收要靠胃壁細胞分泌的**內在因子**，在迴腸末端吸收；大劑量口服可經被動擴散吸收約 1%。

## 適應症
- B12 缺乏：惡性貧血、胃切除、迴腸疾病或切除、吸收不良、嚴格素食。
- 表現：巨球性貧血，加上**神經症狀**（周邊感覺異常、脊髓後索病變、認知變化）。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- 幾乎無毒性；極少數注射過敏。
- 開始治療後可能出現低血鉀（紅血球快速生成）。

## 禁忌與注意
- **巨球性貧血不能只補葉酸**：血液數值會改善，但 B12 缺乏的神經損傷會繼續惡化。

## 重要交互作用
- 長期 metformin、PPI、H2 阻斷劑可能造成 B12 缺乏。

## 監測
- Hb、MCV、網狀紅血球（約 1 週上升）、血清 B12，必要時 methylmalonic acid。

## 藥師重點
- 長期 metformin 病人定期篩檢 B12。
- 惡性貧血需**終身**補充，停藥會復發。

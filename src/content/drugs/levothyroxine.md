---
name: Levothyroxine
terms: ["T4", "L-thyroxine"]
class: "Thyroid hormone (synthetic T4)"
classZh: "甲狀腺素"
groups: ["甲狀腺用藥"]
routes: ["PO", "IV"]
doses:
  - { id: hypo, label: "甲狀腺低下，<60 歲且無心臟病", route: "PO", dose: "1.5–1.8 mcg/kg/day", ref: "2021 AAFP" }
  - { id: hypo-old, label: "甲狀腺低下，≥60 歲或有缺血性心臟病", route: "PO", start: "12.5–50 mcg/day", dose: "每 6–8 週加 12.5–25 mcg", ref: "2021 AAFP" }
  - { id: myxedema, label: "黏液水腫昏迷", route: "IV", start: "200–400 mcg（老人、心臟病用低量）", dose: "50–100 mcg/day", ref: "UCSF Hospital Handbook" }
  - { id: katzung, label: "成人替代療法（Katzung）", route: "PO", dose: "約 1.7 mcg/kg/day（約 125 mcg/day）", note: ">50 歲無心臟病可由 50 mcg/day 起；冠心病由 12.5–25 mcg/day 起", ref: "Katzung Ch38 p.733" }
source:
  chapter: 38
  chapterTitle: "Thyroid & Antithyroid Drugs"
  pages: "726–734"
related: ["methimazole", "propylthiouracil"]
updated: "2026-12-22"
---
## 機轉
- 合成 T4，在周邊組織去碘轉成活性 T3，作用於核內甲狀腺素受體，調控基因表現、提高代謝率與心臟對兒茶酚胺的反應。
- t½ 約 **7 天** → 每天一次即可；調整劑量後約 6 週才達新穩態。

## 適應症
- 甲狀腺低下的**替代療法首選**；甲狀腺癌術後抑制 TSH；黏液水腫昏迷（IV）。

## 給藥途徑與劑量
{{doses}}

- 成人平均約 1.7 mcg/kg/day；>65 歲需要量略低；嬰兒每公斤需要量高很多（Katzung p.733）。
- 年長或有冠心病者從小劑量開始，慢慢加量，避免誘發心絞痛或心律不整。
- **空腹服用**：早餐前 30–60 分鐘，或睡前（飯後 4 小時）。

## 主要副作用
- 本身就是荷爾蒙，副作用＝過量：心悸、心搏過速、緊張、怕熱、體重下降、失眠。
- 長期過量：**心房顫動**、骨質流失（老人尤其）。

## 禁忌與注意
- 冠心病、老人：起始劑量要低。腎上腺功能不足要先補類固醇再補甲狀腺素。
- 懷孕時需要量通常增加。

## 重要交互作用
- **降低吸收**：鈣片、鐵劑、制酸劑、PPI、cholestyramine 等膽酸結合劑、sevelamer、高纖食物、大豆、咖啡 → 隔開 4 小時。
- **加速代謝**：rifampin、phenytoin、carbamazepine、phenobarbital。
- 增強 warfarin 作用（補到正常甲狀腺後 INR 可能上升）。
- 口服雌激素增加 TBG → 需要量可能增加。

## 監測
- **TSH**：調整後 6–8 週驗一次，穩定後每年一次；中樞性甲狀腺低下看 FT4。

## 藥師重點
- 病人換廠牌或學名藥時，建議 6 週後重驗 TSH。
- 住院病人常與鈣、鐵、PPI 同時給 → 主動建議錯開時間。

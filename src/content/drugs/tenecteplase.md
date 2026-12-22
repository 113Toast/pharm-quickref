---
name: Tenecteplase
class: "Fibrinolytic (modified tPA)"
classZh: "血栓溶解劑"
groups: ["血栓溶解劑"]
routes: ["IV"]
highAlert: true
doses:
  - { id: stroke, label: "急性缺血性中風", route: "IV", dose: "0.25 mg/kg（最多 25 mg）單次推注", ref: "2026 AHA/ASA" }
  - { id: stemi, label: "STEMI", route: "IV", dose: "單次推注：<60 kg 30 mg；60–69 kg 35 mg；70–79 kg 40 mg；80–89 kg 45 mg；≥90 kg 50 mg", ref: "2025 ACC/AHA ACS", verify: "取自指引摘要；≥75 歲是否減半需查證" }
source:
  chapter: 34
  chapterTitle: "Drugs Used in Disorders of Coagulation"
  pages: "651, 657"
related: ["alteplase", "heparin"]
updated: "2026-12-22"
---
## 機轉
- 突變型 tPA：對**纖維蛋白專一性更高**、對 PAI-1 抵抗性更好、**t½ 較長** → 可**單次推注**。
- 將與纖維蛋白結合的 plasminogen 轉成 plasmin → 溶解血栓。

## 適應症
- **STEMI**（無法及時 PCI 時）。
- 急性缺血性中風（越來越多指引作為 alteplase 替代）。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- **出血**（包括顱內出血）。

## 禁忌與注意
- 與其他血栓溶解劑相同的絕對禁忌：顱內出血病史、近期缺血性中風（STEMI 時）、顱內腫瘤、活動性出血、主動脈剝離、嚴重未控制高血壓。

## 監測
- 神經學評估、血壓、出血徵象。

## 藥師重點
- STEMI 與中風劑量**不同**（中風較低，依體重），備藥時確認適應症。

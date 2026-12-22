---
name: Alteplase
aliases: ["Actilyse", "Activase", "t-PA", "Reteplase"]
terms: ["rt-PA"]
class: "Recombinant tissue plasminogen activator (fibrinolytic)"
classZh: "血栓溶解劑"
groups: ["血栓溶解劑"]
routes: ["IV"]
highAlert: true
doses:
  - { id: stemi, label: "STEMI（90 分鐘方案）", route: "IV", start: "15 mg 推注", dose: "0.75 mg/kg 輸注 30 分鐘（最多 50 mg），再 0.5 mg/kg 輸注 60 分鐘（最多 35 mg）", ref: "2025 ACC/AHA ACS", verify: "取自指引摘要，需對照原表" }
  - { id: stroke, label: "急性缺血性中風", route: "IV", dose: "0.9 mg/kg（最多 90 mg）：10% 推注 1 分鐘，其餘輸注 60 分鐘", ref: "2026 AHA/ASA、腦中風講義" }
  - { id: mi, label: "急性心肌梗塞", route: "IV", start: "15 mg 推注", dose: "0.75 mg/kg（≤ 50 mg）30 分鐘，再 0.5 mg/kg（≤ 35 mg）60 分鐘", ref: "Katzung Ch34 p.652" }
  - { id: tenecteplase, label: "Tenecteplase", route: "IV", dose: "依體重單次推注 30–50 mg", ref: "Katzung Ch34 p.652" }
source:
  chapter: 34
  chapterTitle: "Drugs Used in Disorders of Coagulation"
  pages: "651–652"
related: ["heparin", "aspirin", "clopidogrel"]
updated: "2026-12-22"
---

## 機轉
- 重組人類 t-PA：優先活化**與纖維蛋白結合**的 plasminogen → 在血栓內產生 plasmin 溶解血栓（理論上較少全身纖溶）。
- Reteplase、tenecteplase 是改造版，t½ 較長、給藥較簡單（tenecteplase 單次推注）。

## 適應症
- **急性缺血性中風**（發作 3 小時內，排除出血）。
- 急性心肌梗塞、血流動力學不穩的肺栓塞、嚴重 DVT。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- **出血**（含顱內出血）。

## 禁忌與注意
- 近期出血、手術、顱內病灶等。<span class="verify">完整禁忌清單需查指引</span>

## 監測
- 神經學檢查、血壓（中風病人治療前後要控制）、出血。

## 藥師重點
- 計算劑量時用實際體重並確認上限 90 mg；配製後抽掉多餘量避免過量。<span class="verify">需查仿單</span>

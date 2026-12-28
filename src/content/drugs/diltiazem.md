---
name: Diltiazem
aliases: ["CCB", "Non-DHP"]
class: "Non-dihydropyridine calcium channel blocker"
classZh: "鈣離子阻斷劑（非 DHP）"
groups: ["鈣離子阻斷劑", "硝酸鹽與抗心絞痛藥", "抗心律不整藥"]
routes: ["PO", "IV"]
doses:
  - { id: htn, label: "高血壓（ER）", route: "PO", dose: "120–360 mg QD", ref: "2017 ACC/AHA", verify: "2025 版範圍需對照原表" }
  - { id: angina, label: "心絞痛", route: "PO", dose: "30–80 mg q6h", ref: "Katzung Ch12 p.209" }
  - { id: iv, label: "AF 急性速率控制", route: "IV", start: "0.25 mg/kg 推 2 分鐘，可再給 0.35 mg/kg", dose: "5–15 mg/h 輸注", note: "HFrEF 避免", ref: "2023 ACC/AHA AF" }
  - { id: af, label: "AF 長期速率控制（ER）", route: "PO", dose: "120–360 mg QD", ref: "2023 ACC/AHA AF" }
  - { id: svt, label: "PSVT", route: "IV", dose: "0.25 mg/kg（約 20 mg）推 2 分鐘", note: "血行不穩或 LVEF <40% 避免", ref: "ERC 2025（ALS 講義）" }
source:
  chapter: 12
  chapterTitle: "Vasodilators & the Treatment of Angina Pectoris & Coronary Syndromes"
  pages: "209–212"
related: ["verapamil", "amlodipine", "eplerenone"]
updated: "2026-12-28"
---

## 機轉
- 非 DHP 類：同時作用於心臟（降低心跳、房室傳導、收縮力）與血管。

## 適應症
- 心絞痛（含變異型）、高血壓、雷諾氏症。
- 心房性心搏過速／心房顫動患者有優勢（抗心律不整作用，詳見 Ch14）。
- 非 Q 波心肌梗塞後可減少梗塞後心絞痛。

## 給藥途徑與劑量
{{doses}}

- BA 40–65%，半衰期 3–4 小時。

## 主要副作用
- 過度抑制鈣離子流入：心搏過緩、房室傳導阻滯、心跳停止、心衰竭（臨床上少見）。
- 輕微：潮紅、頭暈、噁心、便秘、周邊水腫。

## 禁忌與注意
- 與 β-blocker 併用可能房室阻滯、心室功能抑制。
- 明顯心衰竭者需謹慎（書中原文此段截斷，<span class="verify">需查證</span>）。

## 重要交互作用
- β-blocker：房室阻滯、心臟抑制。
- **強效 CYP3A4 抑制劑**：會明顯升高 eplerenone 濃度（Ch15 p.275）。
- digoxin：可能升高 digoxin 濃度（不如 verapamil 一致）。

## 監測
- 心跳、血壓、PR 間期／心電圖、心衰竭症狀。

## 藥師重點
- 開立前查是否併用 β-blocker、digoxin、CYP3A4 受質藥物。

## 與課本差異
- 高血壓：課本為起始 120–140 mg/day、維持 240–360 mg/day〔Katzung Ch11 p.183〕，與指引上限相同、下限較高。
- 靜脈：課本為 75–150 mcg/kg〔Katzung Ch12 p.209〕；現依 AF 指引。

---
name: Verapamil
aliases: ["CCB", "Non-DHP"]
class: "Non-dihydropyridine calcium channel blocker"
classZh: "鈣離子阻斷劑（非 DHP）"
groups: ["鈣離子阻斷劑", "硝酸鹽與抗心絞痛藥", "抗心律不整藥"]
routes: ["PO", "IV"]
doses:
  - { id: htn, label: "高血壓（SR）", route: "PO", dose: "120–360 mg/day，分 1–2 次", ref: "2017 ACC/AHA", verify: "2025 版範圍需對照原表" }
  - { id: angina, label: "心絞痛", route: "PO", dose: "80–160 mg q8h", ref: "Katzung Ch12 p.209" }
  - { id: iv, label: "AF 急性速率控制", route: "IV", start: "5–10 mg 推 ≥2 分鐘，可再重複兩次", dose: "5 mg/h 輸注，最高 20 mg/h", note: "HFrEF 避免", ref: "2023 ACC/AHA AF" }
  - { id: af, label: "AF 長期速率控制（ER）", route: "PO", dose: "180–480 mg QD", ref: "2023 ACC/AHA AF" }
  - { id: svt, label: "PSVT、束支型 VT", route: "IV", dose: "0.075–0.15 mg/kg（約 5–10 mg）推 2 分鐘", note: "血行不穩或 LVEF <40% 避免；機轉不明的寬 QRS 禁用", ref: "ERC 2025（ALS 講義）" }
source:
  chapter: 12
  chapterTitle: "Vasodilators & the Treatment of Angina Pectoris & Coronary Syndromes"
  pages: "209–212"
related: ["diltiazem", "nifedipine"]
updated: "2026-12-28"
---

## 機轉
- 非 DHP 類：明顯抑制竇房結、房室結與心肌收縮，也擴張血管。

## 適應症
- 心絞痛（含變異型）、高血壓、心律不整（上心室心搏過速，見 Ch14）、偏頭痛。

## 給藥途徑與劑量
{{doses}}

- BA 20–35%，半衰期約 6 小時。

## 主要副作用
- 過度抑制鈣離子流入：心搏過緩、房室傳導阻滯、心跳停止、心衰竭（臨床上少見）。
- 輕微：潮紅、頭暈、噁心、便秘、周邊水腫。
- **便秘特別常見**。

## 禁忌與注意
- 與 β-blocker 併用：房室阻滯、心室功能抑制。
- 房室傳導異常者改用 DHP 類較安全。

## 重要交互作用
- **Digoxin**：verapamil 會升高 digoxin 血中濃度（藥動學交互作用），併用時要小心。
- β-blocker：見上。

## 監測
- 心跳、血壓、心電圖、排便；併用 digoxin 時監測 digoxin 濃度。<span class="verify">監測時機需查證</span>

## 藥師重點
- 長者開 verapamil 一併評估便秘預防。

## 與課本差異
- 高血壓：課本為起始 180 mg/day、維持 240–480 mg/day〔Katzung Ch11 p.183〕；指引上限為 360 mg/day。
- 靜脈：課本為 75–150 mcg/kg〔Katzung Ch12 p.209〕；現依 AF 指引。

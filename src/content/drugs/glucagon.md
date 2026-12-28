---
name: Glucagon
aliases: ["升糖素", "Baqsimi", "Hypoglycemia rescue"]
class: "Pancreatic hormone"
classZh: "胰島素"
groups: ["胰島素與升糖素", "過敏性休克與血管性水腫用藥", "解毒劑"]
routes: ["SC", "IM", "IV", "鼻噴"]
doses:
  - { id: hypo, label: "嚴重低血糖", route: "SC／IM", dose: "1 mg", ref: "Katzung Ch41 p.806" }
  - { id: hypo-nasal, label: "嚴重低血糖", route: "鼻噴", dose: "3 mg", ref: "Katzung Ch41 p.806" }
  - { id: bb, label: "β-blocker 或鈣離子阻斷劑中毒", route: "IV", start: "2–10 mg 推注", dose: "1–15 mg/h", note: "常嘔吐，先保護呼吸道", ref: "2025 AHA 特殊情況急救（中毒表 4）" }
  - { id: bb-anaphylaxis, label: "過敏性休克，正在吃 β-blocker", route: "IV", start: "1–5 mg，5 分鐘以上慢推", dose: "5–15 mcg/min", note: "兒童每公斤 20–30 mcg，最多 1 mg", ref: "一般仿單劑量", verify: "成人劑量需對照原文" }
  - { id: bb-brady, label: "β-blocker 或鈣離子阻斷劑引起的心搏過緩", route: "IV", start: "3–10 mg 推 1–2 分鐘", dose: "有效再 2–5 mg/h 輸注", ref: "ERC 2025（ALS 講義）" }
source:
  chapter: 41
  chapterTitle: "Pancreatic Hormones & Glucose-Lowering Drugs"
  pages: "788–789, 806"
related: ["insulin-regular", "glimepiride"]
updated: "2026-12-28"
---

## 機轉
- 活化肝臟升糖素受體 → cAMP 上升 → 肝醣分解與糖質新生 → 血糖上升。<span class="verify">細節在 p.788，本頁未逐字核對</span>

## 適應症
- **嚴重低血糖**（意識不清、無法吞嚥）。
- 其他用途（β-blocker 中毒、放射檢查放鬆腸道）：書中 p.789 提及，需查證。<span class="verify">需查證</span>

## 給藥途徑與劑量
依適應症：

{{doses}}

- 約 15 分鐘內恢復意識，之後應進食糖分。

## 主要副作用
- 噁心、嘔吐。<span class="verify">需查仿單</span>

## 禁忌與注意
- 肝醣耗竭（長期飢餓、酒精）時效果差。<span class="verify">書中未載，需查證</span>

## 重要交互作用
- 書中未載。

## 監測
- 血糖、意識。

## 藥師重點
- 使用胰島素或促泌劑的病人應隨身攜帶快速吸收的葡萄糖與識別卡；家屬要會使用 glucagon。

## 與課本差異
- **β-blocker 中毒推注量**：課本寫 5–10 mg，2023 AHA 為 2–10 mg 再接輸注〔Katzung Ch58 p.1103〕。

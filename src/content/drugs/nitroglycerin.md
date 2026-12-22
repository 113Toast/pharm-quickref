---
name: Nitroglycerin
aliases: ["NTG", "Glyceryl trinitrate", "GTN"]
class: "Organic nitrate"
classZh: "硝酸鹽類"
groups: ["硝酸鹽與抗心絞痛藥", "其他降血壓藥"]
routes: ["SL", "IV", "經皮貼片", "軟膏", "頰黏膜", "PO"]
doses:
  - { id: emergency, label: "高血壓急症、急性肺水腫", route: "IV", start: "5 mcg/min", dose: "每 3–5 分鐘加 5，最高 200 mcg/min", ref: "2025 AHA/ACC 表 26" }
  - { id: book1, label: "SL 舌下", route: "SL", dose: "0.15–1.2 mg", note: "作用時間 10–30 分鐘", ref: "Katzung Ch12 p.203–208, 216" }
  - { id: book2, label: "PO 持續釋放", route: "PO", dose: "6.5–13 mg，每 6–8 小時", note: "作用時間 6–8 小時", ref: "Katzung Ch12 p.203–208, 216" }
  - { id: book3, label: "2% 軟膏", route: "外用", dose: "1–1.5 吋，每 4 小時", note: "作用時間 3–6 小時", ref: "Katzung Ch12 p.203–208, 216" }
  - { id: book4, label: "頰黏膜緩釋", route: "頰黏膜", dose: "1–2 mg，每 4 小時", note: "作用時間 3–6 小時", ref: "Katzung Ch12 p.203–208, 216" }
  - { id: book5, label: "經皮貼片", route: "經皮", dose: "10–25 mg／24 小時（每天一片）", note: "作用時間 8–10 小時", ref: "Katzung Ch12 p.203–208, 216" }
  - { id: acs-sl, label: "急性冠心症胸痛", route: "SL", dose: "0.3 或 0.4 mg，每 5 分鐘 1 次，最多 3 次", note: "SBP ≥90 才給", ref: "2025 ACC/AHA ACS" }
  - { id: acs-iv, label: "急性冠心症持續胸痛、高血壓或肺水腫", route: "IV", start: "10 mcg/min", dose: "依疼痛與血壓調整", ref: "2025 ACC/AHA ACS" }
source:
  chapter: 12
  chapterTitle: "Vasodilators & the Treatment of Angina Pectoris & Coronary Syndromes"
  pages: "203–208, 216"
related: ["isosorbide-mononitrate", "isosorbide-dinitrate", "nitroprusside"]
updated: "2026-12-22"
---

## 機轉
- 在平滑肌細胞內釋出 NO → 活化 guanylyl cyclase → cGMP 上升 → 平滑肌放鬆。
- 以**擴張靜脈**為主：降低前負荷與心室壁張力 → 減少心肌耗氧；也擴張心外膜冠狀動脈、緩解痙攣；可減少血小板凝集。

## 適應症
- 心絞痛急性發作（SL 首選）、運動前預防。
- 不穩定型心絞痛／急性冠心症、嚴重反覆休息型心絞痛（IV）。
- 變異型心絞痛（解除冠狀動脈痙攣）。
- 高血壓急症的靜脈用藥之一（Ch11 p.195）。

## 給藥途徑與劑量
{{doses}}

- 口服首渡效應大（BA < 10–20%），所以急性用 SL。SL 1–3 分鐘起效。
- 原藥半衰期 2–8 分鐘；1,2-dinitro 代謝物提供口服時大部分療效。

## 主要副作用
- 姿勢性低血壓、心搏過速（反射）、搏動性頭痛。
- **耐受性**：長效口服、貼片或連續 IV 數小時以上就會出現。

## 禁忌與注意
> **PDE-5 抑制劑（sildenafil 等）合併 nitrate → 嚴重低血壓，曾有心肌梗塞報告。** 書中建議兩者間隔至少 6 小時（p.206）。不同 PDE-5 抑制劑的間隔時間 <span class="verify">需查證</span>。

- **顱內壓上升**者禁用。
- 青光眼**不是**禁忌（眼壓不會惡化）。
- 電擊去顫前要**撕掉貼片**（曾有起火灼傷）。

## 重要交互作用
- PDE-5 抑制劑（見上）。
- 與 β-blocker 或 CCB 併用：互相抵銷不良作用（反射性心搏過速、舒張末期容積增加），屬治療性合併。

## 監測
- 血壓、心跳、頭痛、胸痛緩解。

## 藥師重點
- 長效劑型每天要有 **≥ 8 小時無硝酸鹽空窗**（例如貼片晚上撕掉）以避免耐受性。
- 衛教 SL 用法與「用藥後症狀未緩解要求救」的流程。<span class="verify">每 5 分鐘、最多幾次的院內流程需查證</span>

---
name: Isosorbide dinitrate
aliases: ["ISDN"]
class: "Organic nitrate"
classZh: "硝酸鹽類"
groups: ["硝酸鹽與抗心絞痛藥", "強心劑與心衰竭用藥"]
routes: ["SL", "PO", "咀嚼錠"]
doses:
  - { id: hf, label: "HFrEF（合併 hydralazine）", route: "PO", start: "20 mg TID", dose: "40 mg TID", ref: "2022 VA 心衰竭速查" }
  - { id: book1, label: "SL（急性）", route: "SL", dose: "2.5–5 mg", note: "作用時間 10–60 分鐘", ref: "Katzung Ch12 p.204, 207–208" }
  - { id: book2, label: "SL（預防）", route: "SL", dose: "2.5–10 mg，每 2 小時", note: "作用時間 1.5–2 小時", ref: "Katzung Ch12 p.204, 207–208" }
  - { id: book3, label: "口服", route: "PO", dose: "10–60 mg，每 4–6 小時", note: "作用時間 4–6 小時", ref: "Katzung Ch12 p.204, 207–208" }
  - { id: book4, label: "咀嚼錠", route: "咀嚼錠", dose: "5–10 mg，每 2–4 小時", note: "作用時間 2–3 小時", ref: "Katzung Ch12 p.204, 207–208" }
source:
  chapter: 12
  chapterTitle: "Vasodilators & the Treatment of Angina Pectoris & Coronary Syndromes"
  pages: "204, 207–208"
related: ["nitroglycerin", "isosorbide-mononitrate", "hydralazine"]
updated: "2026-12-22"
---

## 機轉
- 同 nitroglycerin（NO → cGMP → 平滑肌放鬆）；活性代謝物為 isosorbide-5-mononitrate。

## 適應症
- 心絞痛急性緩解（SL）與預防（口服）。
- 心衰竭：與 hydralazine 合併（Ch11 p.194）。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- 頭痛、姿勢性低血壓、反射性心搏過速；長期使用出現耐受性。

## 禁忌與注意
> **PDE-5 抑制劑（sildenafil 等）合併 nitrate → 嚴重低血壓，曾有心肌梗塞報告。** 書中建議兩者間隔至少 6 小時（p.206）。不同 PDE-5 抑制劑的間隔時間 <span class="verify">需查證</span>。

- 顱內壓上升者禁用。

## 重要交互作用
- PDE-5 抑制劑。

## 監測
- 血壓、心跳、頭痛。

## 藥師重點
- 排程要留 ≥ 8 小時無硝酸鹽空窗。

---
name: Dabigatran
aliases: ["Dabigatran etexilate", "DOAC", "NOAC", "Direct thrombin inhibitor"]
class: "Oral direct thrombin inhibitor"
classZh: "抗凝血劑（口服）"
groups: ["抗凝血劑"]
routes: ["PO"]
highAlert: true
doses:
  - { id: vte, label: "DVT／PE 治療與預防復發", route: "PO", dose: "150 mg BID", note: "治療要先用注射抗凝劑 5–10 天；CrCl ≤30 無建議劑量", ref: "FDA 仿單" }
  - { id: af, label: "非瓣膜性心房顫動，CrCl >30", route: "PO", dose: "150 mg BID", note: "台灣另有 110 mg BID，依台灣仿單", ref: "FDA 仿單" }
  - { id: af-ckd, label: "非瓣膜性心房顫動，CrCl 15–30", route: "PO", dose: "75 mg BID（美國）", ref: "FDA 仿單" }
  - { id: hip, label: "髖置換後預防", route: "PO", start: "術後 1–4 小時 110 mg", dose: "220 mg QD × 28–35 天", ref: "FDA 仿單" }
source:
  chapter: 34
  chapterTitle: "Drugs Used in Disorders of Coagulation"
  pages: "650"
related: ["apixaban", "rivaroxaban", "heparin"]
updated: "2026-12-22"
---

## 機轉
- 前驅藥 dabigatran etexilate 轉為 dabigatran，**直接抑制凝血酶（IIa）**。
- 口服 BA 只有 3–7%；P-gp 受質；半衰期 12–17 小時，腎功能不全時延長。

## 適應症
- 非瓣膜性心房顫動預防中風與全身栓塞。
- VTE 治療（先用注射型抗凝劑之後）、預防 VTE 復發、髖膝置換後預防。

## 給藥途徑與劑量
{{doses}}

- 膠囊整顆吞，不可打開或嚼碎。
- 心房顫動、CrCl 30–50 併用 dronedarone 或口服 ketoconazole：減為 75 mg BID；CrCl 15–30 併用 P-gp 抑制劑：避免〔FDA 仿單〕。

## 主要副作用
- 出血（主要毒性）。

## 禁忌與注意
- 腎功能不全者避免併用 P-gp 抑制劑（如 ketoconazole）。

## 重要交互作用
- **P-gp 抑制劑** → 濃度上升，腎功能差時更危險。

## 監測
- 不需常規監測；必要時 aPTT、thrombin time、ecarin clotting time 可估計藥效。
- **腎功能**（主要經腎排除）。

## 藥師重點
- **反轉**：idarucizumab {{idarucizumab.reversal}}（緊急手術或致命出血）；再出血可給第二劑。
- 反轉後病人回到原本的血栓風險，要評估何時重新抗凝。

## 與課本差異
- VTE：課本寫先用注射抗凝劑 5–7 天、未載劑量〔Katzung Ch34 p.650〕；仿單為 5–10 天。

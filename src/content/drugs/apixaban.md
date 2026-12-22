---
name: Apixaban
aliases: ["DOAC", "NOAC", "Factor Xa inhibitor"]
class: "Direct factor Xa inhibitor"
classZh: "抗凝血劑（口服）"
groups: ["抗凝血劑"]
routes: ["PO"]
highAlert: true
doses:
  - { id: vte, label: "DVT／PE 治療", route: "PO", start: "10 mg BID × 7 天", dose: "5 mg BID", ref: "FDA 仿單" }
  - { id: vte-ext, label: "VTE 延長治療（滿 6 個月後）", route: "PO", dose: "2.5 mg BID", ref: "FDA 仿單" }
  - { id: af, label: "非瓣膜性心房顫動", route: "PO", dose: "5 mg BID", ref: "FDA 仿單" }
  - { id: af-low, label: "心房顫動減量", route: "PO", dose: "2.5 mg BID", note: "≥80 歲、≤60 kg、SCr ≥1.5 mg/dL 三項符合兩項", ref: "FDA 仿單" }
  - { id: hip, label: "髖置換後預防", route: "PO", dose: "2.5 mg BID × 35 天", note: "術後 12–24 小時開始", ref: "FDA 仿單" }
  - { id: knee, label: "膝置換後預防", route: "PO", dose: "2.5 mg BID × 12 天", note: "術後 12–24 小時開始", ref: "FDA 仿單" }
source:
  chapter: 34
  chapterTitle: "Drugs Used in Disorders of Coagulation"
  pages: "648–649"
related: ["rivaroxaban", "dabigatran", "warfarin"]
updated: "2026-12-22"
---

## 機轉
- 直接抑制 **Xa**；BA 約 50%、吸收較慢，長期使用半衰期約 12 小時。

## 適應症
- 非瓣膜性心房顫動預防中風。
- 髖、膝關節置換術後 VTE 預防；VTE 治療與長期預防復發。

## 給藥途徑與劑量
{{doses}}

- 併用 P-gp 與強效 CYP3A4 雙重抑制劑：5 或 10 mg BID 者減半；已是 2.5 mg BID 者避免併用〔FDA 仿單〕。
- Child-Pugh C 不建議使用〔FDA 仿單〕。

## 主要副作用
- 出血。

## 禁忌與注意
- 肝、腎功能不全會增加藥效。其他：書中未列，需查仿單。

## 重要交互作用
- 同時抑制 **CYP3A4 與 P-gp** → 濃度上升；同時誘導 → 效果下降。

## 監測
- 不需常規監測；腎功能、肝功能、出血跡象。

## 藥師重點
- **反轉**：大出血用 4F-PCC；andexanet alfa 已於 2025 年 12 月停止在美國銷售（FDA 安全通訊）。各藥解毒方式見〈VTE〉頁。

## 與課本差異
- 心房顫動的減量條件課本未載〔Katzung Ch34 p.649〕；依仿單補上。
- andexanet alfa：課本仍列為反轉劑，但已於 2025 年 12 月停止在美國銷售，現行做法見〈VTE〉頁。

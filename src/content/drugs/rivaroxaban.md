---
name: Rivaroxaban
aliases: ["DOAC", "NOAC", "Factor Xa inhibitor"]
class: "Direct factor Xa inhibitor"
classZh: "抗凝血劑（口服）"
groups: ["抗凝血劑"]
routes: ["PO"]
highAlert: true
doses:
  - { id: vte, label: "DVT／PE 治療", route: "PO", start: "15 mg BID × 21 天", dose: "20 mg QD", note: "隨餐；CrCl <15 避免", ref: "FDA 仿單" }
  - { id: vte-ext, label: "VTE 延長治療（滿 6 個月後）", route: "PO", dose: "10 mg QD", ref: "FDA 仿單" }
  - { id: af, label: "非瓣膜性心房顫動，CrCl >50", route: "PO", dose: "20 mg QD（隨晚餐）", ref: "FDA 仿單" }
  - { id: af-ckd, label: "非瓣膜性心房顫動，CrCl ≤50", route: "PO", dose: "15 mg QD（隨晚餐）", note: "台灣仿單劑量可能不同，需查證", ref: "FDA 仿單" }
  - { id: hip, label: "髖置換後預防", route: "PO", dose: "10 mg QD × 35 天", ref: "FDA 仿單" }
  - { id: knee, label: "膝置換後預防", route: "PO", dose: "10 mg QD × 12 天", ref: "FDA 仿單" }
  - { id: medical, label: "急性內科病人預防", route: "PO", dose: "10 mg QD × 31–39 天", ref: "FDA 仿單" }
  - { id: cad, label: "CAD／PAD", route: "PO", dose: "2.5 mg BID + aspirin 75–100 mg QD", ref: "FDA 仿單" }
source:
  chapter: 34
  chapterTitle: "Drugs Used in Disorders of Coagulation"
  pages: "648–649"
related: ["apixaban", "dabigatran", "warfarin"]
updated: "2026-12-22"
---

## 機轉
- 直接抑制 **Xa**。固定劑量、不需常規監測、起效快、半衰期比 warfarin 短。

## 適應症
- 非瓣膜性心房顫動預防中風。
- 髖、膝關節置換術後或急性內科病人的 VTE 預防；VTE 治療與延長治療。
- 冠心病（CAD）、周邊動脈疾病（PAD）降低心血管事件（合併 aspirin）。

## 給藥途徑與劑量
{{doses}}

- 15、20 mg 錠要**隨餐**，BA 才足夠；10 mg 以下不受限。2–4 小時達峰；半衰期 5–9 小時（年輕人），長者及肝腎功能差者延長。
- 兒童劑量依體重。

## 主要副作用
- 出血。

## 禁忌與注意
- DVT／PE 治療與各種 VTE 預防：CrCl < 15 mL/min 避免〔FDA 仿單〕。

## 重要交互作用
- 同時抑制 **CYP3A4 與 P-gp**（如 ketoconazole）→ 濃度上升。
- 同時誘導 CYP3A4 與 P-gp → 效果下降。

## 監測
- 不需常規監測；必要時以藥物校正的 anti-Xa 測定。
- 腎功能、出血跡象。

## 藥師重點
- **反轉**：大出血用 4F-PCC；andexanet alfa 已於 2025 年 12 月停止在美國銷售（FDA 安全通訊）。各藥解毒方式見〈VTE〉頁。

- 衛教與餐一起吃（治療劑量）。

## 與課本差異
- CAD／PAD 併用的 aspirin：課本寫 70–100 mg〔Katzung Ch34 p.649〕，仿單為 75–100 mg。
- 心房顫動標準劑量課本未載，依仿單補上。
- andexanet alfa：課本仍列為反轉劑（低劑量 400 mg 推注後 4 mg/min；高劑量 800 mg 推注後 8 mg/min，最多 120 分鐘）〔Katzung Ch34 p.649〕，但它已於 2025 年 12 月停止在美國銷售，現行做法見〈VTE〉頁。

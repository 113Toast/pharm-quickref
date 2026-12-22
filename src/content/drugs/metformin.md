---
name: Metformin
aliases: ["Biguanide", "Glucophage", "雙胍類"]
class: "Biguanide"
classZh: "口服降血糖藥"
routes: ["PO"]
doses:
  - { id: ckd, label: "eGFR 30–45", route: "PO", dose: "最多 1000 mg/day（如 500 mg BID）", note: "<30 禁用", ref: "CKD 講義、Katzung Ch41" }
  - { id: book1, label: "起始", route: "PO", dose: "500 mg QD 隨餐，逐步增加", ref: "Katzung Ch41 p.797–798, 805" }
  - { id: book2, label: "常用", route: "PO", dose: "500 mg QD–BID → 1000 mg BID", ref: "Katzung Ch41 p.797–798, 805" }
  - { id: book3, label: "最大", route: "PO", dose: "2550 mg/day（850 mg TID）；> 2000 mg 效益有限", ref: "Katzung Ch41 p.797–798, 805" }
  - { id: book4, label: "老人", route: "PO", dose: "較低劑量（如 500 mg BID）", ref: "Katzung Ch41 p.797–798, 805" }
source:
  chapter: 41
  chapterTitle: "Pancreatic Hormones & Glucose-Lowering Drugs"
  pages: "797–798, 805"
related: ["glimepiride", "sitagliptin", "empagliflozin", "semaglutide"]
updated: "2026-12-22"
---

## 機轉
- 增加肝臟 **AMPK** 活性 → 減少肝臟糖質新生與脂質生成。不刺激胰島素分泌，單用不易低血糖。

## 適應症
- **第 2 型糖尿病診斷時即開始**（除非禁忌）；可與其他口服藥、GLP-1 RA、胰島素併用（加胰島素時應繼續使用）。
- 預防第 2 型糖尿病（DPP 研究）。UKPDS：肥胖病人可降低心血管與小血管疾病。

## 給藥途徑與劑量
{{doses}}

- t½ 1.5–3 小時，不與蛋白結合、不代謝，以原型由腎排除。

## 主要副作用
- **腸胃**（最多 20%）：厭食、噁心、嘔吐、腹部不適、**腹瀉**；劑量相關、多為暫時；隨餐或用緩釋劑型可改善；3–5% 因持續腹瀉停藥。
- **維生素 B12 缺乏**（長期）；增加鈣攝取可能預防。
- **乳酸中毒**（罕見）：幾乎都發生在有禁忌（腎、肝、心肺功能不全、酗酒）的病人。

## 禁忌與注意
| eGFR（mL/min/1.73m²） | 使用 |
|---|---|
| 45–60 | 可安全使用 |
| 30–45 | 穩定者小心使用、減量 |
| **< 30** | **禁忌** |

- **失代償肝衰竭**禁用。
- **顯影劑**：當天暫停，1–2 天後確認腎功能沒變差再恢復。

## 重要交互作用
- 書中未個別列出（可能影響 OCT1 的藥物需查證）。<span class="verify">需查證</span>

## 監測
- **腎功能至少每年**、HbA1c、B12（特別是周邊神經病變或巨球性貧血時）。

## 藥師重點
- 便宜、不增重、不易低血糖，是第 2 型糖尿病的基石。

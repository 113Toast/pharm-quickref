---
name: Prednisone
aliases: ["Prednisolone", "Glucocorticoid", "類固醇", "Corticosteroid", "Steroid"]
class: "Intermediate-acting glucocorticoid"
classZh: "類固醇"
groups: ["全身性類固醇", "免疫抑制劑（移植與自體免疫）", "痛風藥"]
routes: ["PO", "IV（prednisolone）"]
doses:
  - { id: ibd, label: "IBD 中重度誘導", route: "PO", dose: "40–60 mg/day", ref: "IBD 講義" }
  - { id: severe-autoimmune, label: "侵犯重要器官的嚴重自體免疫疾病（起始）", route: "PO", dose: "1 mg/kg/day 分次，症狀控制後逐步減量", ref: "Katzung Ch39 p.751" }
  - { id: asthma, label: "氣喘急性發作（成人）", route: "PO", dose: "40–50 mg QD，5–7 天", note: "prednisolone 同劑量；短於 2 週不需漸減", ref: "GINA 2026" }
  - { id: asthma-child, label: "氣喘急性發作（6–11 歲）", route: "PO", dose: "1–2 mg/kg/day（最多 40 mg），3–5 天", ref: "GINA 2026" }
  - { id: copd, label: "COPD 急性惡化", route: "PO", dose: "40 mg QD，5 天", note: "不需漸減", ref: "GOLD 2026" }
  - { id: gout, label: "痛風急性發作", route: "PO", dose: "30–35 mg/day，3–5 天", ref: "2016 EULAR", verify: "需對照原文" }
  - { id: sle, label: "紅斑性狼瘡維持", route: "PO", dose: "≤5 mg/day，最好停用", ref: "2025 ACR SLE" }
  - { id: ln, label: "狼瘡腎炎，脈衝後口服", route: "PO", start: "≤0.5 mg/kg/day，最多 40 mg/day", dose: "6 個月內減到 ≤5 mg/day", ref: "2024 ACR LN" }
  - { id: transplant, label: "腎移植維持", route: "PO", dose: "5 mg/day", ref: "2024 腎移植綜論" }
  - { id: irae-2, label: "免疫治療副作用第 2 級", route: "PO", dose: "0.5–1 mg/kg/day", ref: "2021 ASCO irAE（二手摘要）" }
  - { id: irae-3, label: "免疫治療副作用第 3–4 級", route: "PO 或 IV", dose: "1–2 mg/kg/day（或同量 methylprednisolone IV），改善後 4–6 週以上漸減", ref: "2021 ASCO irAE（二手摘要）" }
source:
  chapter: 39
  chapterTitle: "Adrenocorticosteroids & Adrenocortical Antagonists"
  pages: "746–751"
related: ["methylprednisolone", "hydrocortisone", "dexamethasone"]
updated: "2026-12-22"
---

## 機轉
- **前驅藥**，在體內迅速轉成活性的 **prednisolone**。抗發炎效價 4（prednisolone 5）、留鹽 0.3；等效口服 5 mg。

## 適應症
- 多種發炎、過敏、自體免疫、血液、腎臟（腎病症候群）、肺部疾病與移植排斥（表 39–2）。
- 控制疾病時優先用中效類固醇（prednisone、prednisolone）。

## 給藥途徑與劑量
{{doses}}

- 大劑量時盡量**每天早上一次**給藥（配合生理節律、減少 HPA 抑制）；疾病控制後可改**隔日給藥**（甚至 100 mg 隔日副作用較少）。<span class="verify">「早上一次」原文截斷，依一般原則</span>
- 另有延遲釋放 prednisone 錠用於類風濕性關節炎。

## 主要副作用
- 短期（< 2 週）少見嚴重副作用，但幾天內就可能**失眠、情緒變化（輕躁）、急性消化性潰瘍**；罕見急性胰臟炎（高劑量）。
- 長期或高劑量（相當 hydrocortisone ≥ 100 mg/day 超過 2 週）：**醫源性庫欣**（月亮臉、水牛肩、向心性肥胖、痤瘡）、**高血糖**、肌肉流失與**肌病變**、**骨質疏鬆**、傷口癒合差、皮膚變薄。
- **感染風險與症狀被掩蓋**；潛伏結核再活化。
- 精神：輕躁、急性精神病、憂鬱。
- 眼：**後囊下白內障**、眼壓上升與青光眼；良性顱內高壓。
- 兒童**生長遲緩**。
- **腎上腺抑制**（使用 > 2 週）：突然停藥 → 腎上腺功能不全或停藥症候群（厭食、噁心、倦怠、頭痛、發燒、關節肌肉痛、姿勢性低血壓）。

## 禁忌與注意
- 小心使用：**消化性潰瘍、心衰竭或合併心衰竭的高血壓、水痘與結核等感染、精神病、糖尿病、骨質疏鬆、青光眼**。
- 長期治療前：胸部 X 光與結核菌素測試。
- **不可突然停藥**；接近生理劑量時要更慢減量，HPA 軸恢復可能要 2–12 個月。
- 長期使用者遇壓力要補充：輕度壓力劑量加倍 24–48 小時；重大手術或創傷最多加到 10 倍 48–72 小時。

## 重要交互作用
- 肝酵素誘導劑降低效果。<span class="verify">需查仿單</span>
- 與 NSAID 併用增加消化性潰瘍風險。<span class="verify">本章未明列</span>

## 監測
- 血糖、血壓、體重與水腫、血鉀、消化性潰瘍症狀、感染、骨密度、眼壓與白內障（長期）、兒童生長、精神狀態。

## 藥師重點
- 等效口服劑量（表 39–1）：hydrocortisone 20 mg = prednisone 5 mg = prednisolone 5 mg = methylprednisolone 4 mg = dexamethasone 0.75 mg。
- 盡量用最低有效劑量；能隔日給藥就隔日給（減少副作用與 HPA 抑制）。
- 長期使用者建議高蛋白、高鉀飲食與足夠維生素 D（與鈣）。
- 短期（5–10 天）爆發療法通常不需減量。<span class="verify">依指引</span>

## 與課本差異
- **氣喘、COPD 急性發作**：課本寫 30–60 mg/day × 5–10 天；GINA 2026 為 40–50 mg × 5–7 天，GOLD 為 40 mg × 5 天〔Katzung Ch20 p.373, 378〕。

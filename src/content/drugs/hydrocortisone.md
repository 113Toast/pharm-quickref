---
name: Hydrocortisone
aliases: ["Cortisol", "Solu-Cortef", "Hydrocortisone sodium succinate", "Cortisone", "氫化可體松"]
class: "Short-acting glucocorticoid (with mineralocorticoid activity)"
classZh: "類固醇"
groups: ["全身性類固醇"]
routes: ["PO", "IV", "IM", "外用", "灌腸"]
doses:
  - { id: ibd, label: "IBD 重度住院", route: "IV", dose: "100 mg q6–8h（約 300 mg/day）", ref: "IBD 講義" }
  - { id: cap, label: "重症社區型肺炎", route: "IV", dose: "200 mg/day，約 4–8 天後減量", ref: "CAPE COD 試驗", verify: "需查證指引原文" }
  - { id: shock, label: "敗血性休克", route: "IV", dose: "200 mg/day（50 mg q6h 或連續輸注）", ref: "2021 SSC", verify: "2026 版劑量需對照原文" }
  - { id: adrenal-crisis, label: "急性腎上腺功能不全", route: "IV", dose: "100 mg q8h 至穩定，5 天內逐步減到維持劑量", ref: "Katzung Ch39 p.747" }
  - { id: addison, label: "原發性腎上腺功能不全（維持）", route: "PO", dose: "20–30 mg/day（壓力時增加），併 fludrocortisone", ref: "Katzung Ch39 p.747" }
  - { id: cah, label: "先天性腎上腺增生（兒童）", route: "PO", dose: "12–18 mg/m²/day，分 2 次（早上 2/3、傍晚 1/3）", ref: "Katzung Ch39 p.747" }
  - { id: surgery-cushing, label: "庫欣手術當天", route: "IV 連續輸注", dose: "最多 300 mg，之後緩慢減到替代劑量", ref: "Katzung Ch39 p.747" }
  - { id: storm, label: "甲狀腺風暴", route: "IV", start: "300 mg", dose: "100 mg q8h", ref: "2016 ATA", verify: "取自次級摘要，需對照原表" }
  - { id: myxedema, label: "黏液水腫昏迷，排除腎上腺功能不全前", route: "IV", dose: "50–100 mg q6–8h", ref: "UCSF Hospital Handbook" }
source:
  chapter: 39
  chapterTitle: "Adrenocorticosteroids & Adrenocortical Antagonists"
  pages: "741–751"
related: ["prednisone", "methylprednisolone", "dexamethasone", "fludrocortisone"]
updated: "2026-12-22"
---

## 機轉
- 結合細胞內**糖皮質素受體** → 調控基因轉錄：抗發炎、免疫抑制、代謝作用；也有**鹽皮質素作用**（留鈉排鉀）。
- 相對效價（表 39–1）：抗發炎 1、留鹽 1；等效口服劑量 20 mg。短效。

## 適應症
- **腎上腺功能不全**的替代治療（急性與慢性）、先天性腎上腺增生。
- 敗血性休克（需升壓劑時）。<span class="verify">依 SSC 指引</span>
- 局部：皮膚病外用、潰瘍性結腸炎**灌腸**。
- 其他發炎與免疫疾病（表 39–2）。

## 給藥途徑與劑量
{{doses}}

- 長效、無留鹽作用的合成類固醇**不適合作為替代治療**。
- 總 hydrocortisone < 50 mg/day 時再恢復 fludrocortisone。

## 主要副作用
- 短期（< 2 週）少見嚴重副作用，但幾天內就可能**失眠、情緒變化（輕躁）、急性消化性潰瘍**；罕見急性胰臟炎（高劑量）。
- 長期或高劑量（相當 hydrocortisone ≥ 100 mg/day 超過 2 週）：**醫源性庫欣**（月亮臉、水牛肩、向心性肥胖、痤瘡）、**高血糖**、肌肉流失與**肌病變**、**骨質疏鬆**、傷口癒合差、皮膚變薄。
- **感染風險與症狀被掩蓋**；潛伏結核再活化。
- 精神：輕躁、急性精神病、憂鬱。
- 眼：**後囊下白內障**、眼壓上升與青光眼；良性顱內高壓。
- 兒童**生長遲緩**。
- **腎上腺抑制**（使用 > 2 週）：突然停藥 → 腎上腺功能不全或停藥症候群（厭食、噁心、倦怠、頭痛、發燒、關節肌肉痛、姿勢性低血壓）。
- 有鹽皮質素作用：**鈉水滯留、低血鉀、代謝性鹼中毒、血壓上升**；心臟病人可誘發心衰竭。

## 禁忌與注意
- 小心使用：**消化性潰瘍、心衰竭或合併心衰竭的高血壓、水痘與結核等感染、精神病、糖尿病、骨質疏鬆、青光眼**。
- 長期治療前：胸部 X 光與結核菌素測試。
- **不可突然停藥**；接近生理劑量時要更慢減量，HPA 軸恢復可能要 2–12 個月。
- 長期使用者遇壓力要補充：輕度壓力劑量加倍 24–48 小時；重大手術或創傷最多加到 10 倍 48–72 小時。

## 重要交互作用
- 增加肝代謝的藥物（如 rifampin、phenytoin）降低類固醇效果。<span class="verify">本章未詳列，需查仿單</span>

## 監測
- 血糖、血壓、體重與水腫、血鉀、消化性潰瘍症狀、感染、骨密度、眼壓與白內障（長期）、兒童生長、精神狀態。

## 藥師重點
- 等效口服劑量（表 39–1）：hydrocortisone 20 mg = prednisone 5 mg = prednisolone 5 mg = methylprednisolone 4 mg = dexamethasone 0.75 mg。
- 盡量用最低有效劑量；能隔日給藥就隔日給（減少副作用與 HPA 抑制）。
- 長期使用者建議高蛋白、高鉀飲食與足夠維生素 D（與鈣）。
- 有長期類固醇的病人手術前，確認是否需要壓力劑量。

---
name: Regular insulin
aliases: ["Human regular insulin", "RI", "Humulin R", "Novolin R", "U500", "短效胰島素"]
brands: ["Humulin R", "Novolin R"]
class: "Short-acting insulin"
classZh: "胰島素"
groups: ["胰島素與升糖素"]
routes: ["SC", "IV"]
highAlert: true
doses:
  - { id: hyperk, label: "高血鉀", route: "IV", dose: "10 U，併 glucose 25 g", note: "注意低血糖", ref: "水分電解質講義", verify: "需查證劑量" }
  - { id: dka, label: "DKA", route: "IV", dose: "0.1 U/kg/h 固定速率", note: "血糖 <250 mg/dL 時減到 0.05 U/kg/h 並加葡萄糖；K <3.5 先補鉀、暫緩給", ref: "2024 ADA/EASD 高血糖急症共識" }
  - { id: dka-low, label: "DKA，血糖降到 <250 mg/dL 後", route: "IV", dose: "0.05 U/kg/h", note: "同時加 5–10% 葡萄糖，血糖維持約 200 mg/dL", ref: "2024 ADA/EASD 高血糖急症共識" }
  - { id: hhs, label: "HHS（無明顯酮體與酸中毒）", route: "IV", dose: "0.05 U/kg/h", note: "合併 DKA 特徵時用 0.1 U/kg/h", ref: "2024 ADA/EASD 高血糖急症共識" }
  - { id: hdi, label: "β-blocker 或鈣離子阻斷劑中毒（高劑量）", route: "IV", start: "1 U/kg 推注", dose: "1–10 U/kg/h", note: "同時給葡萄糖，追血糖與血鉀", ref: "2025 AHA 特殊情況急救（中毒表 4）" }
source:
  chapter: 41
  chapterTitle: "Pancreatic Hormones & Glucose-Lowering Drugs"
  pages: "791–792, 795, 806"
related: ["insulin-lispro", "insulin-nph", "glucagon"]
updated: "2026-12-22"
---

## 機轉
- 人類胰島素結晶鋅製劑；皮下注射後由六聚體解離成單體才吸收。

## 適應症
- 餐前胰島素；**需要 IV 胰島素時（住院、DKA）使用 regular**。
- U500：高度胰島素阻抗病人。

## 給藥途徑與劑量
依適應症：

{{doses}}

作用時間（課本）：

| 項目 | 數值 |
|---|---|
| 起效 | 30–60 分鐘 |
| 高峰 | 約 2 小時 |
| 作用時間 | 6–8 小時（劑量大時更長） |
| 餐前給藥 | **餐前約 45 分鐘**（試驗顯示最佳） |

- 吸收變異約 25%（速效類似物約 5%）。
- **U500**：作用曲線類似 NPH；用 vial 時需 U500 專用針筒；若用 U100 或結核菌素針筒，要同時記錄**單位與體積**以免過量。筆型以 5 單位為級距。

## 主要副作用
- **低血糖**（最常見）：交感（心悸、冒汗、顫抖）與副交感（噁心、飢餓）症狀，進展到意識混亂、抽搐、昏迷；頻繁低血糖會造成**低血糖無感**。
- 注射部位**脂肪增生**（輪替注射部位可避免）。
- 罕見：胰島素過敏、免疫性胰島素阻抗。

## 禁忌與注意
- 低血糖時不可給。

## 重要交互作用
- 與 sulfonylurea、meglitinide、pramlintide 併用增加低血糖。<span class="verify">完整清單需查仿單</span>

## 監測
- 血糖（自我監測或 CGM）、HbA1c、低血糖事件。
- IV 輸注時：每小時血糖、**血鉀**（DKA）。<span class="verify">監測頻率需查院內規範</span>

## 藥師重點
- 未開封胰島素冷藏；注射前回到室溫。<span class="verify">開封後保存天數依各品項仿單</span>
- 低血糖處理（Ch41 p.806）：清醒可吞嚥 → 葡萄糖片、凝膠或含糖飲料；意識不清 → **glucagon 1 mg SC/IM 或鼻噴 3 mg**；醫療人員可給 50% 葡萄糖 20–50 mL IV。

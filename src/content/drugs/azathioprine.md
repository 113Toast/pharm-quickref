---
name: Azathioprine
aliases: ["Imuran"]
terms: ["AZA"]
class: "Purine antimetabolite (thiopurine)"
classZh: "免疫抑制劑"
groups: ["免疫抑制劑（移植與自體免疫）", "發炎性腸道疾病用藥", "類風濕性關節炎用藥（DMARD）"]
routes: ["PO"]
doses:
  - { id: ibd, label: "IBD 維持", route: "PO", dose: "2–3 mg/kg/day", ref: "IBD 講義" }
  - { id: ibd-katzung, label: "IBD（TPMT 正常）", route: "PO", dose: "2–2.5 mg/kg/day", ref: "Katzung Ch62 p.1175" }
  - { id: sle, label: "紅斑性狼瘡", route: "PO", dose: "2–3 mg/kg/day", ref: "2025 ACR SLE 表 5" }
source:
  chapter: 62
  chapterTitle: "Drugs Used in the Treatment of Gastrointestinal Diseases"
  pages: "1175"
related: ["mercaptopurine", "allopurinol", "infliximab"]
updated: "2026-12-22"
---

## 機轉
- 很快非酵素轉成 **6-MP**，再經代謝成有活性的 **6-thioguanine 核苷酸**，抑制淋巴球增生。
- 6-MP 被 xanthine oxidase 與 **TPMT** 代謝成無活性物。

## 適應症
- UC 與克隆氏症誘導與維持；常**併用 anti-TNF**（增加緩解率、提高 anti-TNF 濃度、減少抗藥抗體）。
- 器官移植、自體免疫疾病（見 Ch55）。

## 給藥途徑與劑量
{{doses}}

- 生體可用率 80%（6-MP 50%）；原藥 t½ < 2 小時，但活性代謝物在細胞內 t½ 數天 → **中位數 17 週才見效**。

## 主要副作用
- 劑量相關：噁心嘔吐、**骨髓抑制**（白血球減少、巨球性、貧血、血小板低）、**肝毒性**。
- 過敏反應約 5%：發燒、皮疹、**胰臟炎**、腹瀉、肝炎。
- 淋巴瘤風險增加；長期使用與**肝脾 T 細胞淋巴瘤**（年輕男性）、非黑色素皮膚癌相關。
- **TPMT 活性低（11%）或缺乏（0.3%）** → 嚴重骨髓抑制。

## 禁忌與注意
- **TPMT 活性缺乏者不可使用**；中間活性者低劑量起始。
- 可通過胎盤，但多數懷孕結果良好。

## 重要交互作用
- **Allopurinol、febuxostat 不可併用**（抑制 xanthine oxidase → 嚴重白血球減少）。若一定要併用 allopurinol，azathioprine 減量 75%（見 allopurinol）。

## 監測
- **CBC、肝功能**（定期）；開始前測 TPMT。<span class="verify">NUDT15 檢測（亞洲人）需查證</span>

## 藥師重點
- 處方同時有 allopurinol 或 febuxostat 一定要介入。
- 衛教防曬、皮膚檢查。

---
name: Rasburicase
class: "Recombinant urate oxidase"
classZh: "降尿酸（腫瘤溶解）"
groups: ["化療輔助與保護藥"]
routes: ["IV"]
doses:
  - { id: tls-prophylaxis, label: "腫瘤溶解症候群預防，高風險", route: "IV", dose: "3 mg 單次，必要時每日重複", note: "G6PD 缺乏禁用", ref: "NHS Scotland TLS 流程" }
  - { id: tls-treatment, label: "腫瘤溶解症候群治療", route: "IV", dose: "0.2 mg/kg/day 輸注 30 分鐘，最多 5 天", note: "G6PD 缺乏禁用；NHS Scotland 每次上限 15 mg", ref: "美國仿單摘要（PDR）" }
source:
  chapter: 54
  chapterTitle: "Cancer Chemotherapy"
  pages: "—"
related: ["allopurinol", "febuxostat"]
updated: "2026-12-22"
---
## 機轉
- 重組**尿酸氧化酶**，把尿酸氧化成易溶的 **allantoin** 排出 → 數小時內大幅降低尿酸。<span class="verify">書中未載，需查仿單</span>

## 適應症
- **腫瘤溶解症候群**高風險病人的預防與治療（白血病、淋巴瘤化療前）。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- 過敏反應、**溶血**、**變性血紅素血症**。

## 禁忌與注意
- **G6PD 缺乏禁用**（產生 H₂O₂ → 溶血）——台灣使用前要確認。
- 有溶血或變性血紅素血症病史者禁用。

## 監測
- **尿酸檢體要冰浴、立即送驗**：血中殘留酶在室溫下會持續分解尿酸，造成假性偏低。
- 腎功能、電解質（K、P、Ca）。

## 藥師重點
- 多數情況單次劑量即可，之後改 allopurinol 維持。

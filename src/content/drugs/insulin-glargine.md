---
name: Insulin glargine
aliases: ["Basal insulin", "Lantus", "Toujeo", "Basaglar", "Semglee", "長效胰島素"]
brands: ["Lantus", "Toujeo", "Basaglar", "Semglee", "Rezvoglar"]
class: "Long-acting insulin analog"
classZh: "胰島素"
groups: ["胰島素與升糖素"]
routes: ["SC"]
highAlert: true
doses:
  - { id: t2dm, label: "第二型糖尿病，開始基礎胰島素", route: "SC", start: "10 U/day 或 0.1–0.2 U/kg/day", dose: "每 3 天加 2 U，調到空腹血糖達標", note: "其他基礎胰島素同此原則；低血糖時先找原因再減量", ref: "ADA 2026" }
source:
  chapter: 41
  chapterTitle: "Pancreatic Hormones & Glucose-Lowering Drugs"
  pages: "791–793"
related: ["insulin-degludec", "insulin-detemir", "insulin-lispro"]
updated: "2026-12-22"
---

## 機轉
- 酸性溶液中可溶，注射到中性皮下組織後沉澱，慢慢溶出 → **幾乎無高峰**的基礎濃度。

## 適應症
- 基礎胰島素（第 1、2 型糖尿病）。第 2 型可在口服藥之外加睡前基礎胰島素。

## 給藥途徑與劑量
{{doses}}

| 項目 | 數值 |
|---|---|
| 起效 | 0.5–1 小時 |
| 高峰 | 平坦 |
| 作用時間 | 約 24 小時 |

- 通常 QD；非常敏感（< 約 20 U/day）或高度阻抗者可分 BID。
- U300（Toujeo）只有筆型。Semglee、Rezvoglar 是可互換的生物相似藥。

## 主要副作用
- **低血糖**（最常見）：交感（心悸、冒汗、顫抖）與副交感（噁心、飢餓）症狀，進展到意識混亂、抽搐、昏迷；頻繁低血糖會造成**低血糖無感**。
- 注射部位**脂肪增生**（輪替注射部位可避免）。
- 罕見：胰島素過敏、免疫性胰島素阻抗。

## 禁忌與注意
- **不可與其他胰島素混合**在同一支針筒。

## 重要交互作用
- 與其他降血糖藥併用增加低血糖。

## 監測
- 血糖（自我監測或 CGM）、HbA1c、低血糖事件。
- 主要看空腹血糖調整劑量。<span class="verify">調整演算法需查指引</span>

## 藥師重點
- U100 與 U300 換算不一定 1:1：書中未載，需查仿單。
- 未開封胰島素冷藏；注射前回到室溫。<span class="verify">開封後保存天數依各品項仿單</span>
- 低血糖處理（Ch41 p.806）：清醒可吞嚥 → 葡萄糖片、凝膠或含糖飲料；意識不清 → **glucagon 1 mg SC/IM 或鼻噴 3 mg**；醫療人員可給 50% 葡萄糖 20–50 mL IV。

---
name: Insulin
terms: ["insulin glargine", "insulin aspart", "insulin lispro", "NPH", "regular insulin", "insulin degludec"]
class: "Hormone (insulin and analogs)"
classZh: "胰島素"
groups: ["胰島素與升糖素"]
routes: ["SC", "IV"]
highAlert: true
doses:
  - { id: t1-total, label: "第一型糖尿病每日總量", route: SC, dose: "0.4–1 U/kg/day，其中 30–50% 為基礎胰島素", ref: "ADA 2026" }
  - { id: dka-sc, label: "DKA 緩解後轉皮下，每日總量", route: SC, dose: "0.5–0.6 U/kg/day；腎衰竭、衰弱等低血糖風險高者約 0.3 U/kg/day", ref: "2024 ADA/EASD 高血糖急症共識" }
source:
  chapter: 41
  chapterTitle: "Pancreatic Hormones & Antidiabetic Drugs"
  pages: "786–793"
related: ["metformin", "glucagon"]
updated: "2026-12-22"
---
## 機轉
- 結合胰島素受體（酪胺酸激酶）→ 促進肌肉與脂肪攝取葡萄糖（GLUT4）、促進肝醣與脂肪合成、**抑制肝臟糖質新生**與脂肪分解、使**鉀離子進入細胞**。

## 適應症
- 第一型糖尿病（必須）；第二型糖尿病口服藥不足或高血糖嚴重時；妊娠糖尿病。
- **DKA、HHS**（IV 持續輸注）；**高血鉀**（併葡萄糖）。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- **低血糖**（最重要）、體重增加、低血鉀（IV 治療時）、注射部位脂肪增生或萎縮。

## 禁忌與注意
- 低血糖發作時不可給。
- 劑型多：速效（aspart、lispro、glulisine）、短效（regular）、中效（NPH）、長效（glargine、detemir、degludec），濃度也有 U-100、U-200、U-300、U-500 → 用錯就是嚴重給藥錯誤。

## 重要交互作用
- β 阻斷劑**掩蓋低血糖症狀**（心悸、顫抖，但出汗仍在）。
- 類固醇、thiazide、抗精神病藥升高血糖；酒精增加低血糖風險。

## 監測
- 血糖（自我監測或連續血糖監測）、HbA1c、低血糖事件；IV 時血鉀。

## 藥師重點
- **高警訊藥物**：單位寫清楚（不寫 U）、不同濃度筆型不能抽到針筒。
- 只有 regular（及部分速效）可 IV。
- 未開封冷藏，開封後室溫保存天數依品項。

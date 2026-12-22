---
name: Azithromycin
aliases: ["Macrolide", "Azalide", "Zithromax"]
class: "Macrolide (azalide)"
classZh: "巨環內酯類"
groups: ["巨環內酯類與 clindamycin", "抗結核與抗分枝桿菌藥"]
routes: ["PO", "IV"]
doses:
  - { id: chlamydia, label: "披衣菌（孕婦首選；其他人替代）", route: "PO", dose: "1 g 單次", ref: "2021 CDC" }
  - { id: gas, label: "A 群鏈球菌咽炎，PCN 過敏", route: "PO", dose: "12 mg/kg QD × 1 天，再 6 mg/kg QD × 4 天", ref: "上呼吸道感染講義" }
  - { id: book1, label: "社區型肺炎", route: "PO", dose: "第 1 天 500 mg，第 2–5 天 250 mg QD", ref: "Katzung Ch44 p.861" }
  - { id: book2, label: "IV", route: "IV", dose: "書中未載", ref: "Katzung Ch44 p.861", verify: "需查仿單" }
  - { id: copd, label: "COPD，預防急性惡化", route: "PO", dose: "250 mg QD 或 500 mg 每週 3 次", note: "指引有此選項，劑量取自試驗；監測 QT 與聽力", ref: "RELIANCE 試驗方案" }
source:
  chapter: 44
  chapterTitle: "Tetracyclines, Macrolides, Clindamycin, Chloramphenicol, Streptogramins, Oxazolidinones, & Pleuromutilins"
  pages: "861"
related: ["clarithromycin", "erythromycin", "doxycycline", "ceftriaxone"]
updated: "2026-12-22"
---

## 機轉
- 15 員環 macrolide；對葡萄球菌、鏈球菌稍弱，對 ***H. influenzae*** 稍強，對**披衣菌**很強；也對 MAC、*T. gondii* 有效。
- 組織與吞噬細胞濃度是血中的 10–100 倍；組織 t½ 2–4 天，排除 t½ 接近 3 天。

## 適應症
- **社區型肺炎**：單用或與 β-lactam 併用。
- 披衣菌子宮頸炎與尿道炎：**單次 1 g** 為替代（首選為 doxycycline 7 天）。
- 不能耐受 amoxicillin 者的心內膜炎預防替代之一。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- 腸胃耐受性好。
- **QT 延長、torsades de pointes**（macrolide 類共通）。
- 研究提示**心因性死亡風險可能稍增**。

## 禁忌與注意
- QT 延長、低血鉀、併用 QT 延長藥者小心。

## 重要交互作用
- **不抑制 CYP450**，沒有 erythromycin、clarithromycin 那類交互作用。
- 鋁鎂制酸劑不降低生體可用率，但會延遲吸收、降低峰濃度。

## 監測
- QTc（高風險者）。

## 藥師重點
- 長半衰期讓療程可以縮短（3–5 天），停藥後組織仍有藥。

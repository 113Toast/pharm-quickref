---
name: Itraconazole
aliases: ["Azole", "Triazole", "Sporanox"]
class: "Triazole antifungal"
classZh: "抗黴菌藥（azole）"
groups: ["抗黴菌藥"]
routes: ["PO", "IV"]
doses:
  - { id: std, label: "一般範圍", route: "PO 或 IV", dose: "100–400 mg/day", ref: "Katzung Ch48 p.903" }
  - { id: onycho, label: "甲癬，連續治療", route: "PO", dose: "200 mg QD：手指甲 6 週、腳趾甲 12 週", note: "美國仿單的手指甲只核准脈衝治療", ref: "FDA 仿單、黴菌講義" }
  - { id: onycho-pulse, label: "甲癬，脈衝治療", route: "PO", dose: "200 mg BID × 1 週、停 3 週為一次：手指甲 2 次、腳趾甲 3 次", note: "美國仿單只核准手指甲", ref: "FDA 仿單、黴菌講義" }
  - { id: tinea, label: "體癬、股癬", route: "PO", dose: "200 mg QD × 1 週", ref: "黴菌講義" }
  - { id: tinea-pedis, label: "手足癬", route: "PO", dose: "400 mg/day × 1 週，或 200 mg/day × 2 週，或 100 mg/day × 4 週", ref: "黴菌講義" }
  - { id: versicolor, label: "汗斑", route: "PO", dose: "200 mg QD × 5–7 天", ref: "2014 系統性回顧" }
  - { id: sporo, label: "孢子絲菌：皮膚或淋巴皮膚型", route: "PO", dose: "200 mg QD，到病灶消失後 2–4 週（通常 3–6 個月）", ref: "2007 IDSA（黴菌講義）" }
  - { id: blasto, label: "芽生菌：輕至中度", route: "PO", start: "200 mg TID × 3 天", dose: "200 mg QD–BID，共 6–12 個月", ref: "2008 IDSA（黴菌講義）" }
  - { id: histo, label: "組織漿菌：急性肺部需治療時", route: "PO", start: "200 mg TID × 3 天", dose: "200 mg BID × 6–12 週", note: "重症先用 amphotericin B 再接這個劑量", ref: "2025 IDSA" }
source:
  chapter: 48
  chapterTitle: "Antifungal Agents"
  pages: "903"
related: ["fluconazole", "voriconazole", "terbinafine"]
updated: "2026-12-28"
---

## 機轉
- 抑制黴菌 CYP450 → 麥角固醇減少。

## 適應症
- **雙型性黴菌首選 azole**：組織漿菌、芽生菌、孢子絲菌。
- 皮癬菌與**甲癬**。
- 麴菌有效，但已被 voriconazole 取代。

## 給藥途徑與劑量
{{doses}}

- **膠囊**：飽餐後立刻吃，需要胃酸。**口服液**：空腹吸收較好，不受胃酸影響。**兩者不能直接互換**〔講義〕。
- 腦脊髓液穿透差。

## 主要副作用
- 腸胃不適（最常見）；肝指數異常，極少數臨床肝炎。
- **心衰竭**（負性收縮作用）。

## 禁忌與注意
> **美國仿單加框警語：心衰竭或曾有心衰竭的病人，不要用來治療甲癬**；治療中出現心衰竭症狀就停藥。
- 生體可用率可能不足而影響療效。
- 孕婦與計畫懷孕者：甲癬等非緊急適應症禁用〔Katzung Ch61 p.1137〕。

## 重要交互作用
- **Rifamycin（rifampin、rifabutin、rifapentine）大幅降低 itraconazole 濃度**。
- **強效 CYP3A4 抑制劑**，仿單禁止併用：simvastatin、lovastatin、口服 midazolam、triazolam、dronedarone、dofetilide、quinidine、ivabradine、eplerenone、ticagrelor、ergot 類等。
- PPI、H2 阻斷劑降低膠囊吸收；制酸劑與膠囊至少隔 2 小時〔仿單〕。
- Carbamazepine 降低 itraconazole 濃度〔講義〕。

## 監測
- 肝功能、療效、心衰竭症狀。
- **谷底濃度**（侵襲性感染、吸收不良或有交互作用時）：預防 ≥0.5、治療 ≥1 mcg/mL（HPLC）〔講義〕；組織漿菌不超過 3–4〔2025 IDSA〕。

## 藥師重點
- 發藥先確認劑型：膠囊飯後、口服液空腹。
- 健保甲癬：手指甲 9 週內 84 粒、腳趾甲 17 週內 168 粒，用完 6 或 12 個月內不得再用同類口服藥〔健保 10.6.3〕。

## 與課本差異
- 芽生菌、組織漿菌：Applied Therapeutics 為 200 mg/day 起，再加到 400 mg/day〔黴菌講義〕，IDSA 先給 3 天負荷。
- 汗斑：講義寫 200–400 mg/day × 3–7 天〔講義〕；現依系統性回顧。

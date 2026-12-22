---
name: Vancomycin
aliases: ["Glycopeptide", "MRSA", "萬古黴素"]
class: "Glycopeptide"
classZh: "醣肽類／脂肽類（抗 MRSA）"
groups: ["抗 MRSA 藥（vancomycin 等）"]
routes: ["IV", "PO"]
highAlert: true
doses:
  - { id: meningitis, label: "細菌性腦膜炎", route: "IV", dose: "15–20 mg/kg q8–12h，依 AUC 或谷濃度調整", ref: "2004 IDSA" }
  - { id: auc, label: "嚴重 MRSA 感染，依 AUC 調整", route: "IV", start: "負荷 20–35 mg/kg，上限 3 g", dose: "15–20 mg/kg q8–12h（實際體重）", note: "AUC₂₄ 400–600；每劑輸注 ≥1 小時", ref: "2020 ASHP/IDSA（心內膜炎講義）" }
  - { id: ie, label: "心內膜炎起始（β-lactam 過敏等）", route: "IV", dose: "30 mg/kg/day 分 2 次", ref: "心內膜炎講義" }
  - { id: surgical, label: "手術預防（單次）", route: "IV", dose: "15 mg/kg", ref: "2013 ASHP/IDSA" }
  - { id: book1, label: "傳統成人", route: "IV", dose: "1 g q12h（約 30 mg/kg/day），嚴重感染常不足", ref: "Katzung Ch43 p.847–849" }
  - { id: book2, label: "嚴重感染起始", route: "IV", dose: "45–60 mg/kg/day，再依濃度調整", ref: "Katzung Ch43 p.847–849" }
  - { id: book3, label: "兒童", route: "IV", dose: "40–60 mg/kg/day 分 3–4 次", ref: "Katzung Ch43 p.847–849" }
  - { id: book4, label: "血液透析", route: "IV", dose: "負荷 1 g，之後每次透析後 500 mg（依 trough 調整）", ref: "Katzung Ch43 p.847–849" }
  - { id: book5, label: "C. difficile", route: "PO", dose: "0.125–0.5 g q6h", ref: "Katzung Ch43 p.847–849" }
source:
  chapter: 43
  chapterTitle: "Beta-Lactam & Other Cell Wall- & Membrane-Active Antibiotics"
  pages: "847–849"
related: ["teicoplanin", "daptomycin", "linezolid", "piperacillin-tazobactam", "gentamicin"]
updated: "2026-12-22"
---

## 機轉
- 與細胞壁前驅物的 **D-Ala-D-Ala** 結合，抑制細胞壁合成；分子大，只對 **G(+)** 有效。
- 腸球菌抗藥（VRE）：D-Ala 改為 D-lactate；VISA：細胞壁增厚形成假標靶。
- 殺菌較 penicillin 慢；與 gentamicin 對腸球菌有協同作用。

## 適應症
- **MRSA** 菌血症與心內膜炎。
- 嚴重 penicillin 過敏者的腸球菌心內膜炎（+ gentamicin）。
- 疑似 penicillin 抗藥肺炎鏈球菌腦膜炎（+ cefotaxime/ceftriaxone 或 rifampin）。
- **口服**只用於 *C. difficile* 腸炎（不吸收）；最新指引較偏好 fidaxomicin（復發較少）。
- MSSA 嚴重感染時療效**不如抗葡萄球菌 penicillin**。

## 給藥途徑與劑量
{{doses}}

- 90% 經腎絲球過濾；CrCl≈50 → 40%，CrCl≈10 → 10%（表 43–3）；無腎功能者 t½ 6–10 天。高通量透析可移除相當量。

## 主要副作用
- **腎毒性**（仍常見，與高 trough 相關）。
- **輸注相關潮紅（red man／vancomycin flushing reaction）**：組織胺釋放；延長輸注至 1–2 小時（優先）或先給 diphenhydramine 可預防。
- 靜脈炎、寒顫發燒；耳毒性罕見（維持峰濃度 < 60 mcg/mL 可降低）。

## 禁忌與注意
- 與其他耳／腎毒性藥（如 aminoglycoside）併用增加毒性。

## 重要交互作用
- **Aminoglycoside**：腎毒性、耳毒性加成。
- **Piperacillin/tazobactam**：AKI 發生率較高（Ch43 p.840）。
- 環利尿劑：書中於 aminoglycoside 章提到併用增加腎毒性，需查證是否也適用。<span class="verify">需查證</span>

## 監測
- **AUC:MIC ≥ 400**（目標 400–600 mcg·h/mL），指引認為 AUC 監測可能優於 trough，減少腎毒性。
- 若用 trough：嚴重感染目標 **15–20 mcg/mL**。
- 腎功能（Cr、尿量）、輸注反應。

## 藥師重點
- 依體重給負荷劑量、依腎功能與濃度調整是藥師 TDM 重點；院內常用的 AUC 計算工具需查證。

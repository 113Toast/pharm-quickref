---
name: Voriconazole
aliases: ["Azole", "Triazole", "Vfend"]
class: "Triazole antifungal"
classZh: "抗黴菌藥（azole）"
groups: ["抗黴菌藥"]
routes: ["PO", "IV"]
doses:
  - { id: std, label: "建議劑量", route: "PO 或 IV", dose: "400 mg/day", ref: "Katzung Ch48 p.903" }
  - { id: ia, label: "侵襲性麴菌症（第一線）", route: "IV", start: "6 mg/kg q12h × 2 劑", dose: "4 mg/kg q12h，至少 6–12 週", ref: "2016 IDSA、FDA 仿單（黴菌講義）" }
  - { id: po, label: "口服維持", route: "PO", dose: "200 mg q12h；<40 kg 用 100 mg q12h", note: "飯前或飯後 1 小時", ref: "FDA 仿單" }
  - { id: candidemia, label: "念珠菌血症（替代）", route: "IV", start: "6 mg/kg q12h × 2 劑", dose: "3–4 mg/kg q12h", ref: "FDA 仿單" }
source:
  chapter: 48
  chapterTitle: "Antifungal Agents"
  pages: "903–904"
related: ["posaconazole", "fluconazole", "amphotericin-b"]
updated: "2026-12-28"
---

## 機轉
- 抑制黴菌 CYP450 → 麥角固醇減少。

## 適應症
- **侵襲性麴菌症首選**、部分環境黴菌。
- 念珠菌（含部分 fluconazole 抗藥的 *C. krusei*）、雙型性黴菌。

## 給藥途徑與劑量
{{doses}}

- 口服生體可用率 > 90%，主要肝代謝；高脂餐降低吸收。
- **肝功能**：Child-Pugh A、B 負荷劑量照給、維持劑量減半；C 級資料不足〔仿單〕。
- **腎功能**：CrCl <50 避免靜脈劑型（賦形劑 SBECD 蓄積），口服不用調〔仿單〕。

## 主要副作用
- **視覺障礙**（IV 高達 30%）：模糊、色覺或亮度改變，多在給藥後立即出現、30 分鐘內消失。
- **光敏感皮膚炎**；長期口服有皮膚癌報告。
- 皮疹、肝指數上升。
- 罕見**氟中毒**（骨頭疼痛發炎）。

## 禁忌與注意
- 長期使用注意防曬與皮膚檢查。
- 延長 QT。

## 重要交互作用
> **臨床上重要的 CYP3A4 抑制劑**：開始 voriconazole 時需降低 **cyclosporine、tacrolimus、statin** 等劑量（Ch48 p.904）。
- 仿單禁止併用：rifampin、rifabutin、carbamazepine、長效 barbiturate、St. John's wort、sirolimus、ivabradine、eplerenone、quinidine、pimozide、ergot 類。
- Phenytoin、efavirenz：voriconazole 維持劑量要增加，依仿單。

## 監測
- **谷底濃度 1–5.5 mcg/mL**〔講義〕（課本 1–5）；中樞或眼部感染 2–5；>4–6 毒性增加。約第 4–7 天達穩定後抽血。
- 肝功能、視力、皮膚。

## 藥師重點
- 移植病人加 voriconazole 時與醫師討論免疫抑制劑減量與追蹤濃度。

## 與課本差異
- 課本只寫每日 400 mg〔Katzung Ch48 p.903〕，那是口服維持量；侵襲性感染要依體重給負荷劑量。

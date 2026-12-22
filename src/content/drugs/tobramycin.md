---
name: Tobramycin
aliases: ["Aminoglycoside", "TOBI"]
class: "Aminoglycoside"
classZh: "胺基醣苷類"
groups: ["胺基醣苷類"]
routes: ["IV", "IM", "吸入", "眼用"]
highAlert: true
doses:
  - { id: daily, label: "每日一次給藥、綠膿桿菌心內膜炎", route: "IV", dose: "5–7 mg/kg q24h", note: "CrCl >60；心內膜炎 peak 15–20、trough <2", ref: "Katzung Ch45、心內膜炎講義" }
  - { id: book1, label: "傳統", route: "IV/IM", dose: "5–7 mg/kg/day 分 q8h", ref: "Katzung Ch45 p.870–871, 873" }
  - { id: book2, label: "囊性纖維化", route: "吸入", dose: "300 mg BID，用 28 天停 28 天循環", ref: "Katzung Ch45 p.870–871, 873" }
source:
  chapter: 45
  chapterTitle: "Aminoglycosides & Spectinomycin"
  pages: "870–871, 873"
related: ["gentamicin", "amikacin"]
updated: "2026-12-22"
---

## 機轉
- 同 gentamicin。對 ***P. aeruginosa* 稍強**、對 *S. marcescens* 稍弱；***E. faecium* 抗藥**。與 gentamicin 交叉抗藥不可預測，需分別做藥敏。

## 適應症
- 同 gentamicin（G(−) 嚴重感染，多與 β-lactam 併用）。
- **吸入**：囊性纖維化病人的綠膿桿菌下呼吸道感染。
- 眼用 0.3% 藥膏、眼藥水：表淺眼部感染。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- **腎毒性**（通常可逆）：Cr 上升或 CrCl 下降。neomycin、tobramycin、gentamicin 腎毒性最強。
- **耳毒性**（常不可逆）：聽覺（耳鳴、高頻聽損）或前庭（眩暈、平衡失調）。
- 危險因子：療程 > 5 天、高劑量、老人、腎功能不全、併用環利尿劑或其他腎毒性藥。
- 極高劑量：**神經肌肉阻斷**導致呼吸麻痺（可用 calcium gluconate 或 neostigmine 逆轉）。
- 吸入劑型血中濃度低（約 1 mcg/mL），腎與耳毒性少見。

## 禁忌與注意
- 原有腎、前庭或聽力疾病者吸入也要小心。

## 重要交互作用
- **環利尿劑**（furosemide、bumetanide、ethacrynic acid）、**vancomycin**、**amphotericin B**：腎毒性加成，盡量避免併用。
- 與 β-lactam 或 vancomycin 併用有**協同殺菌**作用。

## 監測
- 同 gentamicin：每日一次給藥 18–24 小時濃度 < 1 mcg/mL；傳統給藥峰值 5–10、谷值 < 2 mcg/mL。腎功能不全時一定要監測濃度。

## 藥師重點
- 腎毒性可能比 gentamicin 稍低，但書中也把 tobramycin 列為腎毒性最強的三種之一。

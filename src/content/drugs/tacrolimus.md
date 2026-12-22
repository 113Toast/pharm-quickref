---
name: Tacrolimus
aliases: ["Prograf"]
class: "Calcineurin inhibitor"
classZh: "免疫抑制劑（calcineurin 抑制劑）"
groups: ["免疫抑制劑（移植與自體免疫）"]
routes: ["PO", "IV", "Topical"]
highAlert: true
doses:
  - { id: sle, label: "狼瘡與狼瘡腎炎", route: "PO", dose: "0.05–0.1 mg/kg/day 分 2 次", ref: "2025 ACR SLE 表 5" }
  - { id: kidney, label: "腎移植維持（速放型）", route: "PO", dose: "0.1 mg/kg/day 分 2 次，依谷濃度調整", note: "併 mycophenolate 與 IL-2 受體抗體時；併 azathioprine 時 0.2 mg/kg/day", ref: "FDA 仿單 2023" }
source:
  chapter: 55
  chapterTitle: "Immunopharmacology"
  pages: "1040"
related: ["cyclosporine", "mycophenolate-mofetil", "basiliximab"]
updated: "2026-12-22"
---
## 機轉
- 與 **FKBP-12** 結合，抑制 **calcineurin** → NFAT 無法去磷酸化進核 → IL-2 等細胞激素轉錄減少 → T 細胞活化受抑。
- 效力比 cyclosporine 強約 10–100 倍；口服吸收不穩定，經 **CYP3A4 與 P-gp** 代謝。

## 適應症
- **實體器官移植排斥預防**（腎、肝、心，常為主力）。
- 狼瘡性腎炎（多重標靶療法）、外用治療異位性皮膚炎。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- **腎毒性**、**神經毒性**（顫抖、頭痛、癲癇、PRES）、**移植後糖尿病**（比 cyclosporine 多）。
- 高血鉀、低血鎂、高血壓、掉髮。
- **嚴重感染**（含伺機性感染、結核與 B 肝再活化）。
- 淋巴瘤與皮膚癌風險上升。

## 禁忌與注意
- **治療窗窄**，必須監測血中谷濃度。
- 不同口服劑型（每日兩次 vs 每日一次緩釋）**不可直接以 mg 互換**。

## 重要交互作用
- **CYP3A4／P-gp 抑制劑**大幅升高濃度：azole（voriconazole、posaconazole）、clarithromycin、diltiazem、verapamil、ritonavir、**葡萄柚**。
- **誘導劑**大幅降低：rifampin、phenytoin、carbamazepine、St. John's wort。
- 與其他腎毒性藥（aminoglycoside、NSAID、amphotericin B）加成；與 K-sparing 利尿劑加重高血鉀。

## 監測
- **谷濃度**、SCr、K、Mg、血糖、血壓、神經症狀。

## 藥師重點
- 每天固定時間、固定與飯的關係服用。
- 任何新藥（含抗生素、抗黴菌藥、草藥）都要先查交互作用。

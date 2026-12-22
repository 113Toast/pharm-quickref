---
name: Cyclosporine
aliases: ["Ciclosporin", "Neoral", "Sandimmune", "Voclosporin"]
class: "Calcineurin inhibitor"
classZh: "免疫抑制劑"
groups: ["免疫抑制劑（移植與自體免疫）", "發炎性腸道疾病用藥", "類風濕性關節炎用藥（DMARD）", "乾癬用藥"]
routes: ["PO", "IV"]
highAlert: true
doses:
  - { id: uc, label: "UC，IV 類固醇無效", route: "IV", dose: "2–4 mg/kg/day", ref: "IBD 講義" }
  - { id: sle, label: "狼瘡", route: "PO", dose: "3–5 mg/kg/day 分 2 次", ref: "2025 ACR SLE 表 5" }
  - { id: psoriasis, label: "乾癬", route: "PO", dose: "2.5–4 mg/kg/day 分 2 次，12–16 週", note: "每 2 週加 0.5 mg/kg", ref: "AAFP 乾癬綜論 2023" }
source:
  chapter: 36
  chapterTitle: "Nonsteroidal Anti-Inflammatory Drugs, Disease-Modifying Antirheumatic Drugs, Nonopioid Analgesics, & Drugs Used in Gout"
  pages: "683–684（另見 Ch55）"
related: ["azathioprine", "colchicine"]
updated: "2026-12-22"
---

## 機轉
- 結合 **cyclophilin** → 抑制 **calcineurin** → 阻斷 T 細胞 IL-2 等細胞激素轉錄，抑制 T 細胞活化與增生。
- Tacrolimus 結合 FKBP，最終一樣抑制 calcineurin。

## 適應症
- **類固醇無效的嚴重潰瘍性結腸炎**、器官移植（見 Ch55）、乾癬、Behçet 頑固眼病變等。

## 給藥途徑與劑量
{{doses}}

- 吸收少且不穩定；微乳劑型生體可用率 20–30%。
- **CYP3A4 代謝** → 交互作用極多。t½ 約 30 小時。
- Voclosporin：只有口服，非線性動力學，腎與心毒性可能較低。

## 主要副作用
- **腎毒性**、**高血壓**、神經毒性、心毒性（高劑量）。
- 血球減少、代謝異常、肝毒性。
- 嚴重感染、惡性腫瘤；罕見膀胱癌（用藥後 5 年內都要注意）；不孕。

## 重要交互作用
- **CYP3A4 抑制劑**（azole、macrolide 等）升高濃度；誘導劑（rifampin、抗癲癇藥）降低濃度。
- **葡萄柚汁**讓生體可用率增加最多 62%。

## 監測
- **血中谷濃度**、腎功能、血壓、血鉀、血鎂、肝功能。<span class="verify">目標濃度需查證</span>

## 藥師重點
- 不同品牌劑型（微乳劑 vs 傳統）不可隨意互換。
- 新增任何藥物都要查 CYP3A4 交互作用。

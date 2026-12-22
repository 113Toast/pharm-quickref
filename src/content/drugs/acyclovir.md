---
name: Acyclovir
aliases: ["Zovirax"]
class: "Acyclic guanosine analog (antiherpes)"
classZh: "抗疱疹病毒"
groups: ["抗疱疹與 CMV 藥"]
routes: ["PO", "IV", "外用"]
doses:
  - { id: hsv-first, label: "生殖器皰疹初次", route: "PO", dose: "400 mg TID", ref: "2021 CDC" }
  - { id: hsv-supp, label: "生殖器皰疹抑制", route: "PO", dose: "400 mg BID", ref: "2021 CDC" }
  - { id: genital-first, label: "生殖器皰疹初次（Katzung）", route: "PO", dose: "400 mg TID × 7–10 天", ref: "Katzung Ch49 p.912" }
  - { id: genital-rec, label: "生殖器皰疹復發", route: "PO", dose: "800 mg TID × 2 天，或 800 mg BID × 5 天", ref: "Katzung Ch49 p.912" }
  - { id: oral-herpes, label: "唇皰疹初次", route: "PO", dose: "400 mg TID × 7–10 天（或 200 mg 每天 5 次）", ref: "Katzung Ch49 p.912" }
  - { id: zoster, label: "帶狀皰疹", route: "PO", dose: "800 mg 每天 5 次 × 7 天", ref: "Katzung Ch49 p.912" }
  - { id: varicella, label: "水痘", route: "PO", dose: "20 mg/kg（最多 800 mg）QID × 5 天", ref: "Katzung Ch49 p.912" }
  - { id: severe-hsv, label: "嚴重 HSV", route: "IV", dose: "5–10 mg/kg q8h × 7–14 天", ref: "Katzung Ch49 p.912" }
  - { id: encephalitis, label: "HSV 腦炎", route: "IV", dose: "10 mg/kg q8h × 14–21 天", ref: "Katzung Ch49 p.912" }
  - { id: neonatal, label: "新生兒 HSV", route: "IV", dose: "20 mg/kg q8h × 14–21 天", ref: "Katzung Ch49 p.912" }
  - { id: severe-vzv, label: "嚴重或免疫低下 VZV", route: "IV", dose: "10 mg/kg q8h × ≥ 7 天", ref: "Katzung Ch49 p.912" }
  - { id: pregnancy, label: "孕婦復發性生殖器皰疹（36 週起）", route: "PO", dose: "400 mg TID", ref: "Katzung Ch49 p.912" }
  - { id: transplant, label: "移植後 HSV、VZV 預防", route: "PO", dose: "400 mg BID × 1–3 個月", note: "已用 valganciclovir 者不需要", ref: "UHN 移植感染預防手冊；UNC 移植流程 2017" }
source:
  chapter: 49
  chapterTitle: "Antiviral Agents"
  pages: "912–913"
related: ["valacyclovir", "famciclovir", "foscarnet", "probenecid"]
updated: "2026-12-22"
---

## 機轉
- 鳥糞嘌呤類似物，先由**病毒 thymidine kinase** 磷酸化（只在受感染細胞活化），再由宿主酵素變成三磷酸 → 競爭抑制病毒 DNA 聚合酶並造成**鏈終止**。
- 對 HSV-1、HSV-2 比 VZV 強約 10 倍；對 EBV、CMV 弱。

## 適應症
- HSV（生殖器、唇）、水痘、帶狀皰疹；移植病人預防。
- **IV 是 HSV 腦炎、新生兒 HSV、嚴重 HSV/VZV 的首選**（美國三種抗皰疹藥中唯一有 IV）。
- 水痘 24 小時內、帶狀皰疹 72 小時內開始最有效。

## 給藥途徑與劑量
{{doses}}

- **所有劑量依腎功能調整**。
- 口服生體可用率只有 15–20%。t½ 2.5–3 小時（無尿時約 20 小時）。腎絲球過濾＋腎小管分泌排除。
- 外用劑型對唇皰疹效益有限，對生殖器皰疹無效。

## 主要副作用
- 口服：噁心、腹瀉、頭痛。
- IV：**結晶性腎病變**或間質性腎炎（可逆）、神經毒性（顫抖、譫妄、抽搐）、嗜中性球減少。**充分水分、避免快速輸注**可預防。

## 抗藥性
- 多數因 thymidine kinase 缺損 → 與 valacyclovir、famciclovir、ganciclovir 交叉抗藥；改用 **foscarnet、cidofovir**（不需病毒激酶活化）。
- 免疫低下者可達 10%。

## 重要交互作用
- 其他腎毒性藥物加重腎毒性。
- **Probenecid、cimetidine** 減少清除。

## 監測
- 腎功能（IV）、神經症狀、CBC。

## 藥師重點
- IV 前確認水分補充、輸注至少 1 小時。<span class="verify">輸注時間需查仿單</span>
- 依 CrCl 調整，老人與腎差者特別注意神經毒性。

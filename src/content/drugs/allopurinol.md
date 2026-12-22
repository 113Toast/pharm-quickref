---
name: Allopurinol
aliases: ["Zyloric", "Zyloprim"]
class: "Xanthine oxidase inhibitor (purine analog)"
classZh: "痛風藥"
groups: ["痛風藥"]
routes: ["PO"]
doses:
  - { id: ckd, label: "CKD 合併痛風", route: "PO", start: "50–100 mg/day", dose: "慢慢加量", ref: "CKD 講義" }
  - { id: ckd-katzung, label: "慢性腎病（Katzung）", route: "PO", start: "≤ 50 mg/day", dose: "每次加 50 mg/day", ref: "Katzung Ch36 p.695" }
  - { id: gout, label: "慢性痛風", route: "PO", start: "≤100 mg/day", dose: "每 2–5 週加 100 mg，直到尿酸 <6 mg/dL 或 800 mg/day", ref: "2020 ACR、Katzung Ch36 p.695" }
  - { id: tls, label: "腫瘤溶解症候群預防", route: "PO", dose: "300 mg QD；eGFR <20 用 100 mg QD", ref: "NHS Scotland TLS 流程" }
source:
  chapter: 36
  chapterTitle: "Nonsteroidal Anti-Inflammatory Drugs, Disease-Modifying Antirheumatic Drugs, Nonopioid Analgesics, & Drugs Used in Gout"
  pages: "695–696"
related: ["febuxostat", "colchicine", "probenecid"]
updated: "2026-12-22"
---

## 機轉
- 嘌呤類似物，抑制**黃嘌呤氧化酶** → 尿酸生成減少；累積較易溶的 xanthine 與 hypoxanthine。
- 本身 t½ 1–2 小時，代謝成 **oxypurinol**（t½ 15 小時、也有抑制作用）→ 每天一次。經腎排除。

## 適應症
- **慢性痛風（發作間期）降尿酸第一線**，常需長期甚至終身使用。
- 目標尿酸 < 6 mg/dL（痛風石 < 5 mg/dL）。

## 給藥途徑與劑量
{{doses}}

- **開始時併用 colchicine 或 NSAID 預防誘發急性發作**，持續到尿酸達標，至少 6 個月。
- **急性發作時不要停用**。

## 主要副作用
- 開始時誘發痛風發作；腸胃不適；搔癢皮疹約 3%。
- 周邊神經炎、壞死性血管炎、骨髓抑制、肝毒性、間質性腎炎；罕見白內障。
- **Allopurinol 過敏症候群**：SJS/TEN、嗜酸性球增多、發燒、肝炎、腎衰竭，多在開始後 **2–4 週**，可致死。風險因子：起始劑量高、腎功能差、併用利尿劑或 amoxicillin/ampicillin、**HLA-B\*5801**。

## 禁忌與注意
- **漢人、韓國人、泰國人應先篩檢 HLA-B\*5801**，陽性不可使用。
- 一出現皮疹就停藥。

## 重要交互作用
- **Azathioprine、6-mercaptopurine 劑量要減 75%**。
- 增強 cyclophosphamide；抑制 probenecid 與口服抗凝血劑代謝。

## 監測
- 尿酸、腎功能、皮疹、CBC、肝功能。

## 藥師重點
- 台灣病人開始前確認 HLA-B\*5801。<span class="verify">健保給付規定需查證</span>
- 處方同時有 azathioprine 時一定要介入。

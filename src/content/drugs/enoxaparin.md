---
name: Enoxaparin
aliases: ["LMWH", "Low-molecular-weight heparin"]
class: "Low-molecular-weight heparin"
classZh: "抗凝血劑（肝素類）"
groups: ["抗凝血劑"]
routes: ["SC"]
highAlert: true
doses:
  - { id: vte, label: "VTE 治療", route: "SC", dose: "1 mg/kg q12h", note: "住院病人也可用 1.5 mg/kg QD", ref: "FDA 仿單" }
  - { id: vte-ckd, label: "VTE 治療，CrCl <30", route: "SC", dose: "1 mg/kg QD", ref: "FDA 仿單" }
  - { id: prophylaxis, label: "VTE 預防", route: "SC", dose: "40 mg QD 或 30 mg q12h", note: "內科與腹部手術 40 mg QD；膝置換 30 mg q12h；髖置換兩者皆可", ref: "FDA 仿單" }
  - { id: prophylaxis-ckd, label: "VTE 預防，CrCl <30", route: "SC", dose: "30 mg QD", ref: "FDA 仿單" }
  - { id: acs, label: "急性冠心症（NSTE-ACS）", route: "SC", dose: "1 mg/kg q12h", ref: "2025 ACC/AHA ACS" }
  - { id: acs-ckd, label: "急性冠心症，CrCl <30", route: "SC", dose: "1 mg/kg QD", ref: "2025 ACC/AHA ACS" }
  - { id: acs-lysis, label: "STEMI 打血栓溶解劑，<75 歲", route: "IV → SC", start: "30 mg IV 推注", dose: "1 mg/kg SC q12h（前 2 劑每劑最多 100 mg）", ref: "2025 ACC/AHA ACS" }
  - { id: acs-lysis-old, label: "STEMI 打血栓溶解劑，≥75 歲", route: "SC", dose: "0.75 mg/kg q12h（前 2 劑每劑最多 75 mg）", note: "不給 IV 推注", ref: "2025 ACC/AHA ACS" }
source:
  chapter: 34
  chapterTitle: "Drugs Used in Disorders of Coagulation"
  pages: "644–646"
related: ["heparin", "fondaparinux"]
updated: "2026-12-22"
---

## 機轉
- 較短的肝素片段：經 antithrombin 主要抑制 **Xa**，對凝血酶作用較小。
- 相較 UFH：療效相當、SC 生體可用率較高、一天 1–2 次即可。劑量以 mg 表示（dalteparin、tinzaparin 以 anti-Xa 單位）。

## 適應症
- VTE 預防與治療、急性冠心症等血栓栓塞狀況。

## 給藥途徑與劑量
{{doses}}

- 體重 > 150 kg 或腎功能不全要小心，建議以 anti-Xa 指引劑量〔Katzung Ch34 p.646〕。

## 主要副作用
- 出血；HIT 風險比 UFH 低（但非零）。

## 禁忌與注意
- 書中未另列 LMWH 專屬禁忌；肝素類共通禁忌見 [Heparin](/drugs/heparin.html) 頁。<span class="verify">需查仿單</span>

## 重要交互作用
- 與其他抗凝、抗血小板藥併用出血風險增加。

## 監測
- 一般**不需**監測；腎功能不全、肥胖、懷孕時測 **anti-Xa**。
- 給藥後 4 小時測峰值：BID 目標 0.5–1 U/mL；QD 約 1.5 U/mL。
- 血小板、腎功能。

## 藥師重點
- **反轉**：protamine 只能部分中和；約 1 mg protamine 中和 1 mg enoxaparin（經驗有限）。
- 腎功能變化時重新評估劑量。

## 與課本差異
- 課本只說腎功能不全要小心，未載具體調整〔Katzung Ch34 p.646〕；本頁依仿單補上 CrCl <30 的劑量。

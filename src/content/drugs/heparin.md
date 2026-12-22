---
name: Heparin
aliases: ["UFH", "Unfractionated heparin"]
class: "Indirect thrombin inhibitor"
classZh: "抗凝血劑（肝素類）"
groups: ["抗凝血劑"]
routes: ["IV", "SC"]
highAlert: true
doses:
  - { id: vte, label: "VTE 治療", route: "IV", start: "推注 80 U/kg", dose: "18 U/kg/h 連續輸注", note: "依 aPTT 或 anti-Xa 調整", ref: "陳佳玲老師 VTE 講義" }
  - { id: prophylaxis, label: "VTE 預防", route: "SC", dose: "5000 U q8–12h", ref: "陳佳玲老師 VTE 講義" }
  - { id: acs, label: "急性冠心症", route: "IV", start: "推注 60 U/kg（最多 4000 U）", dose: "12 U/kg/h（最多 1000 U/h）", note: "aPTT 目標 60–80 秒", ref: "2025 ACC/AHA ACS" }
  - { id: pci, label: "PCI 術中", route: "IV", dose: "70–100 U/kg 推注", note: "先前未用抗凝血藥時；ACT 目標 250–300 秒", ref: "2025 ACC/AHA ACS" }
source:
  chapter: 34
  chapterTitle: "Drugs Used in Disorders of Coagulation"
  pages: "643–646"
related: ["enoxaparin", "fondaparinux", "warfarin"]
updated: "2026-12-22"
---

## 機轉
- 結合 **antithrombin**，使其抑制凝血酶（IIa）、IXa、Xa 的速度增加約 1000 倍；heparin 本身不被消耗。
- 只有約 1/3 分子帶有與 antithrombin 高親和力的 pentasaccharide 序列。

## 適應症
- 靜脈血栓栓塞（VTE）的預防與治療（其他臨床用途見本章臨床藥理段落）。

## 給藥途徑與劑量
{{doses}}

> **絕對不可 IM**（注射部位血腫）。

## 主要副作用
- **出血**（長者女性、腎衰竭較易）。
- **HIT**（肝素引起的血小板低下）：UFH 使用者 1–4%，手術病人風險最高；是高凝狀態，以靜脈血栓最常見，也可能動脈阻塞。
- 長期：骨質疏鬆與自發性骨折、掉髮；mineralocorticoid 缺乏。
- 動物來源，過敏體質小心。

## 禁忌與注意
- HIT、過敏、活動性出血、血友病、明顯血小板低下、紫斑、嚴重高血壓、顱內出血、感染性心內膜炎、活動性結核、腸胃道潰瘍、先兆流產、內臟癌、嚴重肝腎病。
- 近期腦、脊髓、眼睛手術，或正要做腰椎穿刺、區域麻醉阻斷時避免。
- 孕婦：確有需要才用。

## 重要交互作用
- 與 warfarin、DOAC、抗血小板藥併用出血風險增加（Ch34 表 34–2 列為增加 PT 的藥效學因素）。

## 監測
- **aPTT**：目標約基準值 1.5–2.5 倍，但各實驗室試劑不同，應由實驗室以 anti-Xa 或 protamine 滴定校正治療範圍。
- **anti-Xa**：0.3–0.7 U/mL（protamine 滴定法 0.2–0.4 U/mL）。
- 基準 PT、aPTT 與出血史；**血小板要頻繁追蹤**（HIT）。
- 間歇給藥時於給藥後 6 小時測 aPTT 或 anti-Xa。

## 藥師重點
- **反轉**：protamine sulfate，{{protamine.ufh}}；過量 protamine 本身也有抗凝作用。
- 懷疑 HIT：停所有 heparin，改 argatroban（直接凝血酶抑制劑）。
- 基準 aPTT 延長（因子缺乏、lupus anticoagulant）時用 anti-Xa 監測。

## 與課本差異
- VTE 治療：課本寫 bolus 80–100 U/kg，再輸注約 15–22 U/kg/hr〔Katzung Ch34 p.645〕；本頁採講義的體重式 nomogram 起始劑量，落在課本範圍內。

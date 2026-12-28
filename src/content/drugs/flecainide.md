---
name: Flecainide
aliases: ["Class Ic antiarrhythmic", "CAST"]
class: "Class 1C antiarrhythmic"
classZh: "抗心律不整藥"
groups: ["抗心律不整藥"]
routes: ["PO"]
doses:
  - { id: af, label: "AF、PSVT 維持", route: "PO", start: "50 mg q12h", dose: "每 4 天加 50 mg BID，最多 300 mg/day", note: "CrCl ≤35：起始 100 mg QD 或 50 mg BID", ref: "FDA 仿單" }
  - { id: vt, label: "持續性 VT", route: "PO", start: "100 mg q12h", dose: "每 4 天加 50 mg BID，最多 400 mg/day", note: "住院起始", ref: "FDA 仿單" }
  - { id: pitp, label: "AF 單次轉律", route: "PO", dose: "300 mg 單次；<70 kg 用 200 mg", note: "第一次要在監測下試用", ref: "2023 ACC/AHA AF" }
source:
  chapter: 14
  chapterTitle: "Agents Used in Cardiac Arrhythmias"
  pages: "249, 256"
related: ["propafenone"]
updated: "2026-12-28"
---

## 機轉
- 強效鈉與鉀通道阻斷，**解離很慢**；不延長動作電位或 QT。

## 適應症
- **心臟結構正常**病人的心室上心律不整。
- AF 選擇性轉律：可在監測下證實安全後，用單次大劑量口服。<span class="verify">單次劑量需查證</span>
- 抑制 PVC 很有效，但見下方禁忌。

## 給藥途徑與劑量
{{doses}}

- 吸收良好，t½ 約 20 小時；肝代謝與腎排除。

## 主要副作用
- **致心律不整**：原有心室性心搏過速或心肌梗塞後有心室異位的病人，即使正常劑量也可能嚴重惡化。

## 禁忌與注意
> **CAST 試驗**：心肌梗塞後病人使用 flecainide 等 1C 藥物，死亡率上升約 2.5 倍，試驗提前終止（Ch14 p.249）。
- 結構性心臟病（心肌梗塞後、心衰竭等）避免使用。

## 重要交互作用
- 書中未個別列出，需查仿單。

## 監測
- ECG（QRS 寬度）、心衰竭症狀。<span class="verify">QRS 監測為一般建議</span>

## 藥師重點
- 書中提到 amiodarone + flecainide 是研究中效果最好的併用組合。

## 與課本差異
- 課本只寫 100–200 mg BID〔Katzung Ch14 p.249〕；仿單 AF 從 50 mg q12h 起、上限 300 mg/day。
- ESC 2022 另列靜脈 1–2 mg/kg 輸注 10 分鐘〔ALS 講義〕；台灣是否有注射劑型 <span class="verify">需查證</span>。

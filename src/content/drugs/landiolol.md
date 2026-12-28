---
name: Landiolol
aliases: ["Rapibloc", "Rapiblyk"]
class: "Ultra-short-acting β1-selective antagonist"
classZh: "β 阻斷劑（超短效、注射）"
groups: ["β 阻斷劑", "抗心律不整藥"]
routes: ["IV"]
highAlert: true
doses:
  - { id: svt, label: "PSVT、AF 急性控制", route: "IV", start: "100 mcg/kg 推 1 分鐘（可省略）", dose: "10–40 mcg/kg/min", ref: "ERC 2025（ALS 講義）" }
  - { id: svt-lv, label: "左心室功能受損", route: "IV", dose: "1–10 mcg/kg/min", note: "不給負荷", ref: "ERC 2025（ALS 講義）" }
  - { id: storm, label: "電風暴，amiodarone 無效", route: "IV", start: "100 mcg/kg 推 1 分鐘", dose: "10–40 mcg/kg/min，最多 80", note: "24 小時總量最多 57.6 mg/kg", ref: "ESC 2022（ALS 講義）" }
  - { id: label, label: "上心室心搏過速（美國仿單）", route: "IV", start: "9 mcg/kg/min；心功能差 1 mcg/kg/min", dose: "每 10 分鐘調整，最多 36 mcg/kg/min", note: "心功能差每 15 分鐘調整", ref: "FDA 仿單" }
source:
  chapter: 10
  chapterTitle: "Adrenoceptor Antagonist Drugs"
  pages: "β 阻斷劑總論（書中未列本藥，內容依仿單與講義）"
related: ["esmolol", "metoprolol", "propranolol", "amiodarone"]
updated: "2026-12-28"
---

## 機轉
- 超短效、**β1 選擇性高**的 β 阻斷劑；減慢竇房結與房室結。
- 血漿酯酶代謝，半衰期約 4 分鐘，停藥很快失效。

## 適應症
- AF、心房撲動、PSVT 的急性心率控制，左心室功能差時可用低劑量。
- **電風暴**：amiodarone 無效、血行動力不耐受時〔ESC 2022，講義〕。
- 心跳停止中使用只有 36 人的先導試驗，證據不足〔ALS 講義〕。

## 給藥途徑與劑量
{{doses}}

- **劑量表有兩套**：歐洲（ERC、ESC）與美國仿單的起始與上限不同，換算體積前先確認院內品項與單位（mcg/kg/min）。
- 使用超過 24 小時的經驗有限。
- 轉口服 β 阻斷劑：口服後 10 分鐘輸注減半，心率穩定至少 1 小時再停〔仿單〕。

## 主要副作用
- **低血壓**（最常見）、心搏過緩、心衰竭惡化、支氣管痙攣、注射部位反應、高血鉀。
- 遮蔽低血糖的心悸。

## 禁忌與注意
- 嚴重心搏過緩、病竇症候群、一度以上房室阻斷、失代償心衰竭、心因性休克、肺高血壓。
- 肝功能：輕度慢慢調；Child-Pugh B、C 不建議〔仿單〕。
- Brugada 症候群、冠狀動脈痙攣不要用 β 阻斷劑〔ESC 2022，講義〕。

## 重要交互作用
- 其他減慢心跳或降低收縮力的藥（verapamil、diltiazem、digoxin）作用相加。

## 監測
- 連續 ECG、血壓、血糖、血鉀、注射部位。

## 藥師重點
- 與 esmolol 比較：半衰期更短、β1 選擇性更高。
- 台灣是否上市與健保給付 <span class="verify">需查證</span>。

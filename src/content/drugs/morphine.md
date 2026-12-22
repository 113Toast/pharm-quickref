---
name: Morphine
aliases: ["MS Contin", "Morphine sulfate"]
class: "Strong μ-opioid agonist"
classZh: "鴉片類止痛藥"
groups: ["鴉片類止痛藥"]
routes: ["PO", "IV", "IM", "SC"]
highAlert: true
doses:
  - { id: naive-po, label: "中重度疼痛，未用過鴉片類", route: "PO", dose: "5–15 mg", ref: "MD Anderson 癌痛流程" }
  - { id: naive-iv, label: "中重度疼痛，未用過鴉片類", route: "IV／SC", dose: "2–3 mg", ref: "MD Anderson 癌痛流程" }
  - { id: acs, label: "急性冠心症持續胸痛", route: IV, dose: "2–4 mg，必要時每 5–15 分鐘重複", ref: "2025 ACC/AHA ACS" }
  - { id: equianalgesic, label: "等效止痛劑量（參考）", route: "注射", dose: "約 10 mg（作用 4–5 小時）", ref: "Katzung Ch31 p.584" }
source:
  chapter: 31
  chapterTitle: "Opioid Agonists & Antagonists"
  pages: "584、597"
related: ["fentanyl", "naloxone", "codeine"]
updated: "2026-12-22"
---

## 機轉
- 強效 **μ 受體**促效劑：抑制痛覺傳遞，也影響呼吸中樞、腸道、瞳孔等。

## 適應症
- 嚴重疼痛（癌症痛、術後痛）、急性冠心症仍有胸痛時。
- 有長效劑型（MS Contin）。

## 給藥途徑與劑量
{{doses}}

- 口服生體可用率低（首渡效應），口服劑量需高於注射。<span class="verify">口服：注射換算比需查證</span>
- 代謝物經腎排除 → 腎功能不全會蓄積（M6G、M3G）。<span class="verify">需查證</span>

## 主要副作用
- **呼吸抑制**（最危險）、鎮靜、**便秘**（不會耐受）、噁心嘔吐、瞳孔縮小、尿滯留、搔癢。
- 耐受與身體依賴；成癮風險。

## 重要交互作用
- 其他中樞抑制劑（benzodiazepine、酒精、gabapentinoid）加重呼吸抑制。<span class="verify">書中表 31-5 細節需查證</span>

## 監測
- 呼吸速率、意識、疼痛分數、排便。

## 藥師重點
- 長期使用同時開立緩瀉劑。
- 腎功能差的病人優先考慮其他鴉片類。<span class="verify">需查證</span>

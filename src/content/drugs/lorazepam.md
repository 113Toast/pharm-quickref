---
name: Lorazepam
aliases: ["Ativan"]
class: "Benzodiazepine"
classZh: "Benzodiazepine"
groups: ["抗焦慮藥與 benzodiazepine", "抗癲癇藥", "安眠藥", "戒菸、戒酒與成癮治療", "全身麻醉與鎮靜藥"]
routes: ["PO", "IV", "IM", "舌下"]
highAlert: true
doses:
  - { id: status, label: "癲癇重積第一線", route: "IV", dose: "0.1 mg/kg，每次最多 4 mg，5–10 分鐘後可再 1 次", ref: "AES 2016、ESETT（2025 急診綜論）" }
  - { id: anxiety, label: "焦慮，短期", route: "PO", dose: "1–2 mg，每天 1–2 次", ref: "Katzung Ch22 表 22-3" }
source:
  chapter: 22
  chapterTitle: "Sedative-Hypnotic Drugs"
  pages: "400–410（另見 Ch24 p.455）"
related: ["midazolam", "diazepam", "levetiracetam", "phenytoin"]
updated: "2026-12-22"
---

## 機轉
- GABA-A 受體正向調節，增加氯離子通道**開啟頻率**。

## 適應症
- 焦慮、失眠、術前鎮靜、酒精戒斷。
- **癲癇重積第一線**（IV）：不像 diazepam 那樣快速從腦重新分布到脂肪，作用較持久（但臨床資料未證實一定較好）。

## 給藥途徑與劑量
{{doses}}

- 書中未載，需查仿單。
- **經葡萄醣醛酸化代謝，無活性代謝物** → 肝病、老人較適合。<span class="verify">需查證</span>

## 主要副作用
- 嗜睡、運動失調、認知與記憶受損、呼吸抑制（併酒精或鴉片類時）。
- 耐受、依賴、停藥戒斷。

## 監測
- 意識、呼吸。

## 藥師重點
- 解毒劑 flumazenil（可能誘發癲癇，慎用）。

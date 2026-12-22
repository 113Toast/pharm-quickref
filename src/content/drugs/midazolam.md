---
name: Midazolam
aliases: ["Dormicum", "Versed"]
class: "Benzodiazepine (short-acting)"
classZh: "Benzodiazepine"
groups: ["全身麻醉與鎮靜藥", "抗癲癇藥", "抗焦慮藥與 benzodiazepine"]
routes: ["IV", "IM", "鼻噴", "頰黏膜"]
highAlert: true
doses:
  - { id: status, label: "癲癇重積第一線，沒有 IV", route: "IM", dose: ">40 kg 給 10 mg；13–40 kg 給 5 mg，單次", ref: "AES 2016、ESETT（2025 急診綜論）" }
  - { id: refractory, label: "頑固型癲癇重積", route: "IV", start: "0.2 mg/kg", dose: "0.05–2 mg/kg/h", ref: "AES 2016、ESETT（2025 急診綜論）" }
source:
  chapter: 22
  chapterTitle: "Sedative-Hypnotic Drugs"
  pages: "400–405（另見 Ch24 p.454–456、Ch25）"
related: ["lorazepam", "fentanyl", "dexmedetomidine"]
updated: "2026-12-22"
---

## 機轉
- 短效 benzodiazepine，GABA-A 正向調節。

## 適應症
- 程序鎮靜、麻醉誘導、加護病房鎮靜。
- **癲癇重積**：IM midazolam 可作第一線；鼻噴或頰黏膜劑型用於院前或群聚發作。
- 頑固性重積的麻醉劑量輸注。

## 給藥途徑與劑量
{{doses}}

- 書中未載，需查仿單。
- 經 **CYP3A4** 代謝。<span class="verify">需查證</span>

## 主要副作用
- 呼吸抑制、低血壓（快速 IV、併鴉片類時）、順行性失憶。

## 重要交互作用
- CYP3A4 抑制劑（azole、macrolide、HIV PI）大幅延長作用。<span class="verify">需查證</span>

## 監測
- 呼吸、血氧、血壓、鎮靜分數。

## 藥師重點
- 長期輸注後代謝物可能累積（腎衰竭），停藥後甦醒延遲。<span class="verify">需查證</span>

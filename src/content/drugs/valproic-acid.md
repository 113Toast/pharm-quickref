---
name: Valproic acid
aliases: ["Valproate", "Divalproex sodium", "Depakote", "Depakine"]
class: "Broad-spectrum antiseizure medication (branched fatty acid)"
classZh: "抗癲癇藥"
groups: ["抗癲癇藥", "偏頭痛預防", "情緒穩定劑"]
routes: ["PO", "IV"]
highAlert: true
doses:
  - { id: adult, label: "癲癇", route: "PO", start: "15 mg/kg/day，慢慢加量", dose: "25–30 mg/kg/day，部分需 60 mg/kg/day 以上", ref: "Katzung Ch24 p.446" }
  - { id: status, label: "癲癇重積第二線", route: "IV", dose: "40 mg/kg 單次，最多 3000 mg", ref: "AES 2016、ESETT（2025 急診綜論）" }
  - { id: mania, label: "躁期", route: "PO", start: "15–20 mg/kg/day 分 2 次", dose: "1000–3000 mg/day，依濃度調整", ref: "AAFP 雙極性綜論 2021" }
  - { id: migraine, label: "偏頭痛預防", route: "PO", dose: "500–1000 mg/day", ref: "一般仿單劑量", verify: "尚未對照台灣仿單" }
source:
  chapter: 24
  chapterTitle: "Antiseizure Medications"
  pages: "445–447、455–456"
related: ["lamotrigine", "phenytoin", "carbamazepine"]
updated: "2026-12-22"
---

## 機轉
- 不明確；在多種動物模式中都有效（廣效）。

## 適應症
- **肌躍發作首選**（青少年肌躍型癲癇）、失張力發作（Lennox-Gastaut）、全身性強直陣攣。
- 失神發作：同時有強直陣攣時優先於 ethosuximide。
- 局部發作也有效，但可能不如 carbamazepine、phenytoin。
- 癲癇重積第二線（IV）；雙極性疾患；偏頭痛預防。

## 給藥途徑與劑量
{{doses}}

- 治療濃度 **50–100 mcg/mL**（可耐受到 150）。
- 口服生體可用率 > 80%；飯後服用耐受較好。t½ 9–18 小時 → 偏好長效劑型。
- **蛋白結合會飽和**：濃度高時游離比例從 10% 升到 30%。
- 主要經肝葡萄醣醛酸化與 β-氧化代謝。

## 主要副作用
- 噁心嘔吐等腸胃不適（慢慢加量）、高濃度**細顫抖**、體重增加、食慾增加、掉髮。
- **肝毒性**（特異、可致死）：**< 2 歲、多重用藥**者風險最高，多在開始 4 個月內。
- 血小板減少。
- **高血氨**（嗜睡）；尿素循環缺陷者可能致死性腦病變 → 禁用。
- **致畸**：第一孕期神經管缺陷 1–2%，另有心臟、顏面、手指異常與子代認知受損。

## 禁忌與注意
- 尿素循環缺陷。
- 育齡女性需審慎評估。<span class="verify">各國對育齡女性的限制規範需查證</span>

## 重要交互作用
- **抑制代謝**：升高 phenobarbital（可昏迷）、ethosuximide、carbamazepine-epoxide。
- **Lamotrigine t½ 延長 2–3 倍** → lamotrigine 起始劑量減少。
- 置換並抑制 **phenytoin** → 游離型上升。

## 監測
- 血中濃度、肝功能（前 6 個月特別注意）、CBC（血小板）、血氨（嗜睡時）。<span class="verify">監測頻率需查仿單</span>

## 藥師重點
- 育齡女性用藥要確認避孕與葉酸補充。<span class="verify">葉酸劑量需查證</span>

## 與課本差異
- **躁期起始量**：課本寫 750 mg/day 起、上限 60 mg/kg/day；AAFP 2021 依體重 15–20 mg/kg/day 起始〔Katzung Ch29 p.555〕。

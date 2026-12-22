---
name: Phenobarbital
aliases: ["Luminal", "Primidone"]
class: "Barbiturate antiseizure medication"
classZh: "抗癲癇藥"
groups: ["抗癲癇藥"]
routes: ["PO", "IV"]
highAlert: true
doses:
  - { id: adult, label: "癲癇", route: "PO", dose: "60–200 mg/day 分 2–3 次（中位有效 100–150 mg/day）", ref: "Katzung Ch24 p.444" }
  - { id: status, label: "癲癇重積，前三種都沒有時", route: "IV", dose: "15–20 mg/kg，最多 2 g", note: "呼吸抑制，備妥氣道", ref: "AES 2016、ESETT（2025 急診綜論）" }
source:
  chapter: 24
  chapterTitle: "Antiseizure Medications"
  pages: "444、455–456"
related: ["phenytoin", "valproic-acid"]
updated: "2026-12-22"
---

## 機轉
- 低濃度：GABA-A 受體正向調節（**延長**氯離子通道開啟時間；benzodiazepine 則是增加開啟**頻率**）；高濃度直接活化受體。也可能阻斷 AMPA 受體與鈣通道。

## 適應症
- 局部發作、全身性強直陣攣（療效與 phenytoin、carbamazepine 相近，但較常因副作用停藥）。
- **新生兒癲癇**第一線（2022 年 FDA 核准）。
- IV 可有效終止癲癇重積，但鎮靜、呼吸抑制、低血壓持久。
- 會惡化失神與嬰兒痙攣。

## 給藥途徑與劑量
{{doses}}

- 參考濃度 **15–40 mcg/mL**；60 與 100 mg/day 的平均穩定濃度約 14 與 21 mcg/mL。
- 藥動與毒性詳見 Ch22（鎮靜安眠藥）。

## 主要副作用
- 鎮靜（在已開發國家不再是首選的主因）、兒童可能過動。
- **身體依賴**：停藥要數週慢慢減，否則可能誘發重積。

## 重要交互作用
- **強效酵素誘導**。
- **Valproate 抑制其代謝** → 濃度大增，可至昏迷。

## 監測
- 血中濃度、鎮靜程度。

## 藥師重點
- 不可突然停藥。
- Primidone 會代謝成 phenobarbital。

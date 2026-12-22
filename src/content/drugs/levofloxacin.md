---
name: Levofloxacin
aliases: ["Fluoroquinolone", "Respiratory fluoroquinolone", "Cravit"]
class: "Fluoroquinolone (respiratory)"
classZh: "喹諾酮類"
groups: ["喹諾酮類", "抗結核與抗分枝桿菌藥"]
routes: ["PO", "IV"]
doses:
  - { id: hp, label: "H. pylori 救援三合一", route: "PO", dose: "500 mg QD", note: "只在藥敏確認敏感時用", ref: "2024 ACG" }
  - { id: cystitis, label: "單純性膀胱炎（保留用）", route: "PO", dose: "250 mg QD", ref: "泌尿道感染講義" }
  - { id: pyelo, label: "腎盂腎炎", route: "PO", dose: "750 mg QD", ref: "泌尿道感染講義" }
  - { id: sinusitis, label: "鼻竇炎（替代）", route: "PO", dose: "500 mg QD", ref: "上呼吸道感染講義" }
  - { id: book1, label: "一般劑量", route: "PO", dose: "500 mg QD", ref: "Katzung Ch46 p.880–884" }
source:
  chapter: 46
  chapterTitle: "Sulfonamides, Trimethoprim, & Quinolones"
  pages: "880–884"
related: ["ciprofloxacin", "moxifloxacin"]
updated: "2026-12-22"
---

## 機轉
- Ofloxacin 的 L 異構物；同 ciprofloxacin 機轉，對 **G(+)（尤其肺炎鏈球菌）較 cipro 強**；涵蓋非典型菌（黴漿菌、披衣菌、退伍軍人菌）。

## 適應症
- **呼吸道 FQ**：下呼吸道感染。
- UTI、軟組織、骨關節、腹腔內感染。
- 披衣菌尿道炎或子宮頸炎的替代（CDC）；炭疽預防；部分結核與非結核分枝桿菌療程。

## 給藥途徑與劑量
{{doses}}

- t½ 5–7 小時，生體可用率 95%，**腎排除**：CrCl < 50 需調整。

## 主要副作用
- 最常見：噁心、嘔吐、腹瀉；偶有頭痛、頭暈、失眠、皮疹、肝功能異常。
- **QT 延長**（levofloxacin、moxifloxacin 等）。
- **肌腱炎與肌腱斷裂**（高齡、腎功能不全、併用類固醇風險高）。
- **周邊神經病變、中樞神經毒性**（躁動、記憶或注意力受損），可能持續甚至永久。
- 罕見**主動脈剝離或破裂**（動脈硬化、高血壓者）。
- 動物實驗會傷害生長中軟骨：**18 歲以下不作第一線**（如囊性纖維化綠膿桿菌感染仍可用）。
- 懷孕避免。
- FDA 警語：較輕微感染（上呼吸道感染、單純性膀胱炎）應保留給沒有其他選擇的病人。

## 禁忌與注意
- 已知 QTc 延長、未矯正的低血鉀要避免或小心。

## 重要交互作用
- **二、三價陽離子**（制酸劑、鈣、鐵、鎂等）降低吸收：口服 FQ 應在含陽離子產品**前 2 小時或後 4–6 小時**服用。
- 與 **class 1A**（procainamide）、**class 3**（sotalol、ibutilide、amiodarone）、erythromycin、三環抗憂鬱劑等 QT 延長藥併用要避免或小心。

## 監測
- 腎功能、QTc、肌腱與神經症狀。

## 藥師重點
- 生體可用率高，IV 與 PO 濃度相近，適合早期轉口服。

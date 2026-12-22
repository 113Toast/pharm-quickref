---
name: Metronidazole
aliases: ["Flagyl", "Nitroimidazole", "Tinidazole"]
class: "Nitroimidazole (antibacterial and antiprotozoal)"
classZh: "其他抗菌藥"
groups: ["其他抗生素", "抗寄生蟲與抗瘧藥"]
routes: ["PO", "IV", "陰道"]
doses:
  - { id: hp-triple, label: "H. pylori 三合一，PCN 過敏", route: "PO", dose: "500 mg BID", ref: "消化性潰瘍講義" }
  - { id: cd, label: "CD 會陰病灶", route: "PO", dose: "10–20 mg/kg/day", ref: "IBD 講義" }
  - { id: surgical, label: "手術預防（單次）", route: "IV", dose: "500 mg", ref: "2013 ASHP/IDSA" }
  - { id: pid, label: "PID", route: "PO／IV", dose: "500 mg q12h，共 14 天", ref: "2021 CDC" }
  - { id: bv, label: "細菌性陰道炎、女性滴蟲", route: "PO", dose: "500 mg BID × 7 天", ref: "2021 CDC" }
  - { id: trich-m, label: "男性滴蟲", route: "PO", dose: "2 g 單次", ref: "2021 CDC" }
  - { id: anaerobic, label: "多數適應症（厭氧菌、腹腔內感染等）", route: "PO 或 IV", dose: "500 mg TID（30 mg/kg/day）", ref: "Katzung Ch50 p.944–945" }
  - { id: trich, label: "陰道炎（Katzung 單次療法）", route: "PO", dose: "2 g 單次", ref: "Katzung Ch50 p.945；Ch52 p.981" }
  - { id: amebiasis, label: "阿米巴腸炎、肝膿瘍（併腸腔殺阿米巴藥）", route: "PO（或 IV）", dose: "750 mg TID（或 500 mg IV q6h）× 10 天", ref: "Katzung Ch52 p.981" }
  - { id: tinidazole-amebiasis, label: "Tinidazole 阿米巴", route: "PO", dose: "2 g QD × 3 天（腸道）或 5 天（腸外）", ref: "Katzung Ch52 p.981" }
  - { id: hp, label: "H. pylori 四合一（併 PPI、bismuth、tetracycline）", route: "PO", dose: "500 mg QID × 14 天", ref: "Katzung Ch62 p.1159" }
source:
  chapter: 50
  chapterTitle: "Miscellaneous Antimicrobial Agents; Disinfectants, Antiseptics, & Sterilants"
  pages: "944–945（另見 Ch52 p.980–982）"
related: ["vancomycin", "bismuth-subsalicylate", "omeprazole"]
updated: "2026-12-22"
---

## 機轉
- 在厭氧菌與敏感原蟲內被**還原**（鐵氧化還原蛋白）→ 產生有毒產物、破壞 DNA。只有在厭氧細胞中才會被還原，所以對人類細胞與需氧菌影響小。

## 適應症
- **厭氧菌**（*Bacteroides*、*Clostridioides*）：腹腔內混合感染、骨盆腔發炎（併抗需氧菌藥）、**腦膿瘍**。
- 陰道炎：**滴蟲**、細菌性陰道炎（另有陰道凝膠）。
- *C. difficile*：單用已**不是第一線**；猛爆性感染時 **IV metronidazole + 口服 vancomycin**。
- **阿米巴**組織感染首選（一定要併腸腔殺阿米巴藥，如 paromomycin）；**梨形鞭毛蟲**首選（劑量較低、單次療效約 90%）。
- *H. pylori* 除菌。
- Tinidazole：每天一次，用於滴蟲、梨形鞭毛蟲、阿米巴、細菌性陰道炎，耐受性稍好。

## 給藥途徑與劑量
{{doses}}

- 口服吸收好、分布廣，**腦脊髓液與腦部濃度接近血中**。肝臟代謝：**肝功能不全會蓄積**；嚴重肝或腎病需調整。t½ 7.5 小時（tinidazole 12–14 小時）。

## 主要副作用
- 常見：**噁心、頭痛、口乾、金屬味**（隨餐可減輕腸胃刺激）。
- 長期使用：**周邊神經病變**；罕見嚴重中樞毒性（運動失調、腦病變、抽搐）、胰臟炎、嗜中性球減少。
- 口炎、鵝口瘡、深色尿、排尿痛。

## 禁忌與注意
- 中樞神經疾病小心。
- 懷孕與哺乳最好避免（動物致突變或致癌，人類未證實致畸）。

## 重要交互作用
- **增強 warfarin 抗凝血作用**。
- Phenytoin、phenobarbital 加速其排除；cimetidine 減少清除。
- **Lithium 中毒**風險。
- 酒精：Ch52 寫有類 disulfiram 反應，但 **Ch50 指出重新評估後似乎不成立**。<span class="verify">兩章說法不同，依院內規範衛教</span>

## 監測
- 使用 warfarin 者追蹤 INR；長期使用注意神經症狀；肝功能不全者注意劑量。

## 藥師重點
- 阿米巴治療記得加腸腔藥，否則會復發。
- 開立給 warfarin 病人時主動提醒追蹤 INR。

---
name: Ceftriaxone
aliases: ["3rd generation cephalosporin", "第三代頭孢"]
class: "Third-generation cephalosporin"
classZh: "β-lactam：頭孢菌素"
groups: ["頭孢菌素"]
routes: ["IV", "IM"]
doses:
  - { id: varices, label: "靜脈曲張出血預防感染", route: "IV", dose: "1 g/day，最多 7 天", ref: "2022 Baveno VII" }
  - { id: meningitis, label: "細菌性腦膜炎", route: "IV", dose: "2 g q12h", ref: "2004 IDSA" }
  - { id: ie, label: "心內膜炎", route: "IV", dose: "2 g QD", ref: "2023 ESC（心內膜炎講義）" }
  - { id: ie-efs, label: "E. faecalis 心內膜炎，併 ampicillin", route: "IV", dose: "2 g q12h", ref: "心內膜炎講義" }
  - { id: gonorrhea, label: "淋病、PID 門診", route: "IM", dose: "500 mg 單次", note: "體重 ≥150 kg 用 1 g", ref: "2021 CDC" }
  - { id: pid, label: "PID 住院", route: "IV", dose: "1 g q24h", ref: "2021 CDC" }
  - { id: aom, label: "急性中耳炎（兒童）", route: "IM/IV", dose: "50 mg/kg × 1–3 天", ref: "上呼吸道感染講義" }
  - { id: sinusitis, label: "鼻竇炎需住院", route: "IV", dose: "1–2 g q12–24h", ref: "上呼吸道感染講義" }
  - { id: book1, label: "多數嚴重感染", route: "IV", dose: "1 g q24h（範圍 1–4 g q24h）", ref: "Katzung Ch43 p.842–845" }
  - { id: book2, label: "骨髓炎", route: "IV", dose: "2 g q24h", ref: "Katzung Ch43 p.842–845" }
  - { id: book3, label: "兒童", route: "IV", dose: "50–100 mg/kg/day 分 1–2 次", ref: "Katzung Ch43 p.842–845" }
source:
  chapter: 43
  chapterTitle: "Beta-Lactam & Other Cell Wall- & Membrane-Active Antibiotics"
  pages: "842–845"
related: ["cefepime", "ceftazidime", "vancomycin", "ampicillin"]
updated: "2026-12-22"
---

## 機轉
- 第三代：G(−) 涵蓋更廣（*Citrobacter*、*Serratia*、*Providencia*、產 β-lactamase 的 *Haemophilus* 與 *Neisseria*），可進入 CSF。
- **對 *P. aeruginosa* 無效**；會被 AmpC 與 ESBL 水解。

## 適應症
- **腦膜炎**（肺炎鏈球菌、腦膜炎雙球菌、*H. influenzae*、易感 G(−) 腸桿菌）；對 penicillin 不敏感的肺炎鏈球菌是最有效的頭孢之一。肺炎鏈球菌 penicillin MIC > 1 時應**加 vancomycin**。**對 Listeria 無效**。
- **淋病**：IM ceftriaxone 為首選。
- 免疫正常或低下病人的敗血症經驗治療。
- *Enterobacter* 感染應避免（治療中會出現抗藥），即使體外敏感。

## 給藥途徑與劑量
{{doses}}

- t½ 7–8 小時；**主要經膽道排除，腎功能不全不需調整**（表 43–2）。

## 主要副作用
- 過敏：過敏性休克、發燒、皮疹、腎炎、顆粒球減少、溶血性貧血。與 penicillin 交叉過敏約 1%，主要發生在側鏈（R1）相似的 penicillin、aminopenicillin 與第一、二代頭孢。
- 肌肉注射疼痛、靜脈注射血栓性靜脈炎；少見間質性腎炎、腎小管壞死。
- 與其他抗生素一樣有 *C. difficile* 腸炎風險。

## 禁忌與注意
> 對 penicillin **曾發生過敏性休克**者：不給第一、二代頭孢；第三、四代需小心，最好在可監測的環境下給（Ch43 p.845）。
- ESBL 菌不敏感。

## 重要交互作用
- 書中未個別列出，需查仿單。

## 監測
- 過敏、CBC、肝膽症狀。<span class="verify">膽泥等副作用書中未載，需查仿單</span>

## 藥師重點
- 是書中少數不需依腎功能調整的頭孢。

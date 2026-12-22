---
name: Ciprofloxacin
aliases: ["Fluoroquinolone", "FQ", "氟喹諾酮"]
class: "Fluoroquinolone"
classZh: "喹諾酮類"
groups: ["喹諾酮類"]
routes: ["PO", "IV"]
doses:
  - { id: sbp, label: "SBP 預防", route: "PO", dose: "500 mg/day", ref: "2021 AASLD" }
  - { id: cystitis, label: "單純性膀胱炎（保留用）", route: "PO", dose: "250 mg q12h", ref: "泌尿道感染講義" }
  - { id: pyelo, label: "腎盂腎炎", route: "PO", dose: "500 mg q12h", ref: "泌尿道感染講義" }
  - { id: book1, label: "一般劑量", route: "PO", dose: "500 mg BID", ref: "Katzung Ch46 p.880–884" }
source:
  chapter: 46
  chapterTitle: "Sulfonamides, Trimethoprim, & Quinolones"
  pages: "880–884"
related: ["levofloxacin", "moxifloxacin", "trimethoprim-sulfamethoxazole"]
updated: "2026-12-22"
---

## 機轉
- 抑制 **DNA gyrase（拓撲異構酶 II）** 與**拓撲異構酶 IV** → 阻斷 DNA 合成，殺菌。G(−) 主要標靶是 gyrase，G(+) 主要是 topo IV。

## 適應症
- 對 **G(−) 最強**的 FQ，特別是 ***P. aeruginosa***。
- UTI（含綠膿桿菌）、細菌性腹瀉（*Shigella*、*Salmonella*、產毒 *E. coli*、*Campylobacter*）、軟組織、骨關節、腹腔內感染。
- **炭疽**預防與治療首選之一；腦膜炎雙球菌帶原清除；化療後嗜中性球低下的預防。
- 對肺炎鏈球菌較弱（不是「呼吸道 FQ」）；**淋病不再建議**（抗藥普遍）。

## 給藥途徑與劑量
{{doses}}

- t½ 3–5 小時，生體可用率 70%，**腎排除**：CrCl < 50 需調整。
- IV 劑量：書中未載，需查仿單。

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
- 與 theophylline、tizanidine 的 CYP1A2 交互作用：書中本章未載，需查證。<span class="verify">需查證</span>

## 監測
- 腎功能（劑量）、肌腱症狀、神經症狀、QTc（高風險）、血糖（糖尿病）。<span class="verify">血糖監測為一般建議</span>

## 藥師重點
- 治療葡萄球菌感染時通常與 rifampin 等併用，避免治療中出現抗藥。

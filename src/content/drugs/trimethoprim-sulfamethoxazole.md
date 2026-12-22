---
name: Trimethoprim/sulfamethoxazole
aliases: ["TMP-SMX", "TMP-SMZ", "Co-trimoxazole", "Bactrim", "Baktar", "Sulfonamide"]
terms: ["SMX-TMP", "SMX/TMP", "TMP/SMX"]
class: "Folate antagonist combination"
classZh: "磺胺類／葉酸拮抗劑"
groups: ["其他抗生素", "抗 MRSA 藥（vancomycin 等）", "抗寄生蟲與抗瘧藥"]
routes: ["PO", "IV"]
doses:
  - { id: cystitis, label: "膀胱炎、複雜性 UTI", route: "PO", dose: "DS 1 錠（160/800 mg）BID", ref: "泌尿道感染講義" }
  - { id: uti-prophylaxis, label: "反覆 UTI 預防", route: "PO", dose: "SS 半錠 QD", ref: "泌尿道感染講義" }
  - { id: book1, label: "UTI、攝護腺炎、皮膚軟組織、Shigella／Salmonella", route: "PO", dose: "DS 錠（160/800 mg）q12h", note: "以 TMP 計", ref: "Katzung Ch46 p.877–880" }
  - { id: book2, label: "骨關節 S. aureus", route: "PO", dose: "8–10 mg/kg/day", note: "以 TMP 計", ref: "Katzung Ch46 p.877–880" }
  - { id: book3, label: "PJP、Nocardia、S. maltophilia 治療", route: "PO／IV", dose: "15–20 mg/kg/day", note: "以 TMP 計", ref: "Katzung Ch46 p.877–880" }
  - { id: book4, label: "PJP 預防", route: "PO", dose: "DS 1 錠 QD 或每週 3 次", note: "以 TMP 計", ref: "Katzung Ch46 p.877–880" }
  - { id: book5, label: "復發性 UTI 預防（女性）", route: "PO", dose: "SS 1 錠（80/400 mg）每週 3 次", note: "以 TMP 計", ref: "Katzung Ch46 p.877–880" }
  - { id: book6, label: "兒童", route: "PO", dose: "TMP 8 mg/kg/day + SMX 40 mg/kg/day，分 q12h", note: "以 TMP 計", ref: "Katzung Ch46 p.877–880" }
  - { id: book7, label: "嚴重 G(−) 菌血症等", route: "IV", dose: "10–20 mg/kg/day", note: "以 TMP 計", ref: "Katzung Ch46 p.877–880" }
  - { id: transplant, label: "移植後肺囊蟲預防", route: "PO", dose: "80/400 mg 每週一、三、五（也有中心每天 1 次）", ref: "UHN 移植感染預防手冊；UNC 移植流程 2017" }
source:
  chapter: 46
  chapterTitle: "Sulfonamides, Trimethoprim, & Quinolones"
  pages: "877–880"
related: ["ciprofloxacin", "fosfomycin"]
updated: "2026-12-22"
---

## 機轉
- **SMX**：PABA 類似物，抑制 dihydropteroate synthase；**TMP**：抑制細菌 dihydrofolate reductase → 葉酸合成**連續兩步阻斷**，合併常為殺菌。
- 劑型比例 TMP:SMX = 1:5，血中峰濃度約 1:20（體外最佳比例）。
- TMP 為弱鹼，在**攝護腺液與陰道液**濃度高。

## 適應症
- 首選：**肺囊蟲肺炎**（PJP）治療與預防、弓漿蟲、Nocardia。
- UTI、攝護腺炎、*Shigella*、*Salmonella*、部分非結核分枝桿菌。
- MSSA 與 **MRSA**（單純性皮膚軟組織感染、骨關節感染）。
- *S. maltophilia*；無法耐受 ampicillin 的 Listeria 替代首選。
- 對黴漿菌無效；*E. coli* 抗藥率可達 30% 以上，經驗治療上泌尿道感染或肺炎前要考慮。

## 給藥途徑與劑量
{{doses}}

- **CrCl 15–30：劑量減半**。

## 主要副作用
- 磺胺類：發燒、皮疹、剝落性皮膚炎、光敏感、**Stevens-Johnson 症候群**（< 1%）、腸胃不適。
- **結晶尿**（酸性尿、高劑量、水分不足時；以碳酸氫鈉鹼化尿液並補水處理）、過敏性腎炎。
- 血液：溶血或再生不良性貧血、顆粒球減少、血小板減少；**G6PD 缺乏**者溶血。
- TMP（抗葉酸）：巨母紅血球貧血、白血球減少。
- **高血鉀**、低血鈉、肝指數上升（AIDS 合併 PJP 病人副作用特別多）。

## 禁忌與注意
- **懷孕末期**使用增加新生兒**核黃疸**風險。
- G6PD 缺乏者小心。
- 對非抗生素磺胺藥（利尿劑、sulfonylurea）過敏者，交叉過敏其實少見。

## 重要交互作用
- 書中本章未列（如 warfarin、methotrexate、ACEI 高血鉀）。<span class="verify">需查 Ch67 或仿單</span>

## 監測
- 血鉀、Cr、CBC、皮疹、尿量。
- **TMP 抑制 creatinine 腎小管分泌** → Cr 輕微上升但 GFR 不變，要與真正腎毒性區分。

## 藥師重點
- 高劑量治療（PJP）時要提醒多喝水，並監測血鉀。

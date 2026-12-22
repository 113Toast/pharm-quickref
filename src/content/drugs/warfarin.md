---
name: Warfarin
aliases: ["Coumarin", "VKA", "Vitamin K antagonist"]
brands: ["Coumadin（美國）"]
class: "Vitamin K antagonist"
classZh: "抗凝血劑（口服）"
groups: ["抗凝血劑"]
routes: ["PO"]
highAlert: true
doses:
  - { id: init, label: "起始", route: "PO", dose: "5–10 mg/day", note: "約需 1 週調整", ref: "Katzung Ch34 p.647" }
  - { id: maint, label: "維持", route: "PO", dose: "約 5–7 mg/day，依 INR 調整", ref: "Katzung Ch34 p.647" }
source:
  chapter: 34
  chapterTitle: "Drugs Used in Disorders of Coagulation"
  pages: "646–648"
related: ["heparin", "apixaban", "rivaroxaban", "chlorthalidone", "spironolactone"]
updated: "2026-12-22"
---

## 機轉
- 阻斷維生素 K 依賴性凝血因子（II、VII、IX、X）及 protein C、S 的 γ-carboxylation。
- 外消旋混合物：S-warfarin 效力約為 R 型 4 倍。蛋白結合 > 99%，半衰期約 36 小時，BA 100%。

## 適應症
- 血栓性疾病的預防與治療（書中提及 VTE 與部分人工瓣膜的 INR 目標）。<span class="verify">各適應症細節需查證</span>

## 給藥途徑與劑量
{{doses}}

- **INR 目標**：大多數 2–3；機械二尖瓣等高風險者 2.5–3.5。
- CYP2C9、VKORC1 多型性影響劑量，但基因演算法在多數大型試驗中不優於臨床演算法。

## 主要副作用
- 出血。
- **皮膚壞死**：治療初期幾週，遺傳性 protein C 缺乏者；罕見乳房、腸道、肢端梗塞。

## 禁忌與注意
> **懷孕禁用**：通過胎盤，造成胎兒出血與骨骼發育異常。

- Warfarin 抗性多見於晚期癌症（尤其腸胃道）；癌症病人預防 VTE 復發 LMWH 優於 warfarin。

## 重要交互作用（表 34–2）
| 效果 | 機轉 | 藥物／因素 |
|---|---|---|
| INR ↑ | 藥動學（抑制代謝） | amiodarone、cimetidine、disulfiram、fluconazole、metronidazole、TMP-SMX |
| INR ↑ | 藥效學 | 高劑量 aspirin、第三代 cephalosporin、heparin、argatroban、DOAC |
| INR ↑ | 身體因素 | 肝病、甲狀腺亢進 |
| INR ↓ | 藥動學 | barbiturates、rifampin（誘導）；cholestyramine（減少吸收） |
| INR ↓ | 藥效學 | 利尿劑（chlorthalidone、spironolactone）、維生素 K 攝取增加 |
| INR ↓ | 身體因素 | 遺傳性抗性、甲狀腺低下 |

- 書中列為無明顯影響：ethanol、phenothiazines、benzodiazepines、acetaminophen、opioids、indomethacin、大多數抗生素。<span class="verify">acetaminophen 長期高劑量的影響需查證</span>

## 監測
- **INR**、出血跡象、飲食維生素 K 變化、新增或停用的藥。

## 藥師重點
- **反轉**：停藥 ± 維生素 K1（phytonadione，PO 或 IV）；嚴重出血時用 4F-PCC（含 II、VII、IX、X）或 rFVIIa 合併 IV 維生素 K；FFP。
- 半衰期長，單次維生素 K 或 rFVIIa 可能不夠。
- 每次新開抗生素、抗黴菌藥、amiodarone 都要想到 INR。

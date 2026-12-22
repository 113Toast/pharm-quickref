---
name: Ustekinumab
aliases: ["Stelara", "Risankizumab", "Skyrizi"]
class: "Anti-IL-12/IL-23 (p40) monoclonal antibody"
classZh: "生物製劑"
groups: ["乾癬用藥", "發炎性腸道疾病用藥", "免疫生物製劑（抗 TNF、IL-6 等）"]
routes: ["IV", "SC"]
doses:
  - { id: induction, label: "誘導", route: "IV", dose: "依體重單次輸注", ref: "Katzung Ch62 p.1178", verify: "體重分級劑量需查仿單" }
  - { id: maint, label: "維持", route: "SC", dose: "90 mg q8 週", ref: "Katzung Ch62 p.1178" }
  - { id: risankizumab, label: "Risankizumab（CD）", route: "IV → SC", start: "600 mg IV 第 0、4、8 週", dose: "第 12 週起 360 mg SC q8 週", ref: "Katzung Ch62 p.1178" }
  - { id: psoriasis, label: "乾癬", route: "SC", start: "同劑量第 0、4 週", dose: "45 mg（>100 kg 用 90 mg）每 12 週", ref: "McMaster Textbook 表 4.5-2" }
source:
  chapter: 62
  chapterTitle: "Drugs Used in the Treatment of Gastrointestinal Diseases"
  pages: "1178"
related: ["vedolizumab", "infliximab"]
updated: "2026-12-22"
---

## 機轉
- 結合 IL-12 與 IL-23 共同的 **p40 次單元** → 抑制 Th1、Th17 反應。
- Risankizumab 只結合 IL-23 的 p19。

## 適應症
- 中重度**克隆氏症**：未用過生物製劑，或類固醇、thiopurine、anti-TNF 失敗者。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- 耐受性好；嚴重不良事件風險低：過敏（含過敏性休克）、感染、潛伏感染再活化（結核、皰疹）。
- 中和抗體 < 3%。

## 禁忌與注意
- 開始前篩檢結核。

## 藥師重點
- 誘導用 IV、維持改皮下，處方轉換時注意劑型。

---
name: Infliximab
aliases: ["Remicade", "Certolizumab", "Golimumab"]
class: "Anti-TNF monoclonal antibody (chimeric IgG1)"
classZh: "生物製劑"
groups: ["免疫生物製劑（抗 TNF、IL-6 等）", "發炎性腸道疾病用藥", "類風濕性關節炎用藥（DMARD）", "乾癬用藥"]
routes: ["IV"]
doses:
  - { id: induction, label: "IBD 誘導", route: "IV", dose: "5 mg/kg 第 0、2、6 週", ref: "Katzung Ch62 p.1176" }
  - { id: maint, label: "IBD 維持", route: "IV", dose: "5 mg/kg q8 週", ref: "Katzung Ch62 p.1176" }
  - { id: certolizumab, label: "Certolizumab（CD）", route: "SC", dose: "400 mg 第 0、2、4 週，之後 q4 週", ref: "Katzung Ch62 p.1176" }
  - { id: psoriasis, label: "乾癬", route: "IV", start: "5 mg/kg 第 0、2、6 週", dose: "5 mg/kg 每 8 週", ref: "AAFP 乾癬綜論 2023" }
  - { id: irae, label: "免疫治療結腸炎，類固醇無效", route: "IV", dose: "5 mg/kg 第 0、2、6 週", note: "先篩 TB、HBV、HIV", ref: "SITC irAE 指引" }
source:
  chapter: 62
  chapterTitle: "Drugs Used in the Treatment of Gastrointestinal Diseases"
  pages: "1175–1177"
related: ["adalimumab", "azathioprine", "vedolizumab", "isoniazid"]
updated: "2026-12-22"
---

## 機轉
- 結合可溶性與膜結合型 **TNF**，阻止與受體結合；Fc 端還能讓活化的 T 細胞與巨噬細胞凋亡。
- 鼠人嵌合抗體（adalimumab、golimumab、certolizumab 是人源化）；certolizumab 沒有 Fc。

## 適應症
- **中重度克隆氏症與潰瘍性結腸炎**（傳統治療反應不佳）；類風濕性關節炎等。
- IV infliximab 在 UC 的效果似乎比皮下 anti-TNF 好。

## 給藥途徑與劑量
{{doses}}

- t½ 8–10 天。**規律維持**比偶爾使用更不易產生抗藥抗體。

## 主要副作用
- **感染**：敗血症、**結核再活化**、侵襲性黴菌、**B 肝再活化**、李斯特菌等。
- **輸注反應**（最多 10%，第二次以後較多）：可預先給 acetaminophen、diphenhydramine 或類固醇。
- 遲發血清病樣反應（1–2 週後）、類狼瘡症候群。
- 罕見：急性肝衰竭、去髓鞘疾病、血球異常、**心衰竭惡化**、乾癬樣皮疹。
- 淋巴瘤；併 thiopurine 的年輕人有肝脾 T 細胞淋巴瘤。
- 抗藥抗體約 10%（併免疫調節劑可減少）。

## 禁忌與注意
- **開始前一定要篩檢結核**（TST 或 IGRA），陽性先治療潛伏結核；也要篩 B 肝。
- 中重度心衰竭避免。<span class="verify">需查仿單</span>

## 監測
- 感染徵象、輸注反應、肝功能；藥物濃度與抗體（失去反應時）。

## 藥師重點
- 開始前確認 TB、HBV 篩檢結果與疫苗（不可打活疫苗）。<span class="verify">疫苗規定需查證</span>

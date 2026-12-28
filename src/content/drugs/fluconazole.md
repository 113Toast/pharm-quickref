---
name: Fluconazole
aliases: ["Azole", "Triazole", "Diflucan"]
class: "Triazole antifungal"
classZh: "抗黴菌藥（azole）"
groups: ["抗黴菌藥"]
routes: ["PO", "IV"]
doses:
  - { id: ie-step, label: "念珠菌心內膜炎術後降階", route: "PO", dose: "400–800 mg/day", ref: "心內膜炎講義" }
  - { id: vvc, label: "陰道念珠菌", route: "PO", dose: "150 mg 單次", note: "孕婦避免口服", ref: "2021 CDC、性病講義" }
  - { id: std, label: "一般範圍", route: "PO 或 IV", dose: "100–800 mg/day", ref: "Katzung Ch48 p.903" }
  - { id: rvvc, label: "復發性陰道念珠菌（併 oteseconazole 療程）", route: "PO", dose: "150 mg 第 1、4、7 天", ref: "Katzung Ch48 p.905" }
  - { id: vvc-severe, label: "陰道念珠菌，嚴重", route: "PO", dose: "150 mg，72 小時後再 1 劑", ref: "2021 CDC" }
  - { id: rvvc-ind, label: "反覆性陰道念珠菌，起始", route: "PO", dose: "100、150 或 200 mg，第 1、4、7 天", ref: "2021 CDC" }
  - { id: rvvc-main, label: "反覆性陰道念珠菌，維持", route: "PO", dose: "100、150 或 200 mg 每週一次 × 6 個月", ref: "2021 CDC" }
  - { id: opc, label: "口咽念珠菌", route: "PO", dose: "100–200 mg QD，共 7–14 天", note: "HHS 第 1 天先給 200 mg", ref: "2016 IDSA、HHS" }
  - { id: epc, label: "食道念珠菌", route: "PO 或 IV", start: "第 1 天 200 mg", dose: "100–200 mg QD，最多 400 mg，共 14–21 天", ref: "HHS" }
  - { id: cystitis, label: "念珠菌膀胱炎（有症狀）", route: "PO", dose: "200 mg QD × 2 週", ref: "2016 IDSA" }
  - { id: candidemia, label: "念珠菌血症（特定病人或降階）", route: "IV 或 PO", start: "800 mg", dose: "400 mg QD", ref: "2016 IDSA（黴菌講義）" }
  - { id: crypto-ind, label: "HIV 合併隱球菌腦膜炎，誘導", route: "PO", dose: "1200 mg QD × 14 天", note: "併用單劑微脂體 amphotericin B 與 flucytosine", ref: "2022 WHO" }
  - { id: crypto-cons, label: "隱球菌腦膜炎，鞏固", route: "PO", dose: "400–800 mg QD × 8 週", note: "WHO 的 HIV 病人用 800 mg", ref: "2024 ECMM/ISHAM/ASM、2022 WHO（黴菌講義）" }
  - { id: crypto-main, label: "隱球菌腦膜炎，維持", route: "PO", dose: "200 mg QD，通常 ≥1 年", ref: "2022 WHO（黴菌講義）" }
  - { id: cocci-cns, label: "球黴菌腦膜炎", route: "PO", dose: "400–1200 mg QD，終身", ref: "2016 IDSA（黴菌講義）" }
  - { id: tinea, label: "體癬、股癬", route: "PO", dose: "150–300 mg 每週一次 × 2–4 週", ref: "黴菌講義" }
  - { id: tinea-pedis, label: "手足癬", route: "PO", dose: "150–300 mg 每週一次 × 2–6 週", ref: "黴菌講義" }
  - { id: versicolor, label: "汗斑", route: "PO", dose: "300 mg 每週一次 × 2 週", ref: "2014 系統性回顧" }
source:
  chapter: 48
  chapterTitle: "Antifungal Agents"
  pages: "901–903, 905"
related: ["itraconazole", "voriconazole", "amphotericin-b", "caspofungin"]
updated: "2026-12-28"
---

## 機轉
- 抑制黴菌 CYP450（lanosterol 14α-demethylase）→ 麥角固醇合成減少。

## 適應症
- **隱球菌腦膜炎**的治療與次級預防（azole 首選）。
- 念珠菌血症（ICU、白血球正常者與 amphotericin B 相當；echinocandin 可能更好）。
- **黏膜皮膚念珠菌症**最常用。
- 球孢子菌（特別是腦膜炎）。
- 骨髓移植、AIDS 病人的預防（但有抗藥疑慮）。
- **對麴菌與其他絲狀黴菌無效**。

## 給藥途徑與劑量
{{doses}}

- 水溶性高、**口服生體可用率高、腦脊髓液濃度好**；吸收不受胃酸影響。
- **腎功能**：多次給藥時，CrCl ≤50 且未透析：負荷劑量照給，之後減半；單次劑量不用調；透析日在透析後給全量〔仿單〕。

## 主要副作用
- 腸胃不適（最常見）；肝指數異常，極少數臨床肝炎。

## 禁忌與注意
- Azole 中治療指數最寬，可高劑量使用。
- **延長 QT**，可能引發 torsades〔講義〕。
- **孕婦避免口服**，包括陰道炎的單次劑量〔2021 CDC〕。
- *C. krusei*（*Pichia kudriavzevii*）天然抗藥；*C. glabrata* 常抗藥〔講義〕。

## 重要交互作用
- 對肝微粒體酵素影響是 azole 中**最小**的，但仍抑制 CYP2C9、2C19、3A4：**warfarin**（INR 上升）、cyclosporine、tacrolimus、midazolam、triazolam、zidovudine 濃度上升；rifampin 降低 fluconazole 濃度〔講義〕。

## 監測
- 肝功能、交互作用藥物。

## 藥師重點
- 口服與 IV 生體可用率相近，病人能吃時可改口服。<span class="verify">換算為一般原則</span>

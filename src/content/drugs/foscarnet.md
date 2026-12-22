---
name: Foscarnet
aliases: ["Foscavir"]
class: "Pyrophosphate analog (DNA polymerase inhibitor)"
classZh: "抗 CMV"
groups: ["抗疱疹與 CMV 藥"]
routes: ["IV"]
highAlert: true
doses:
  - { id: cmv-induction, label: "CMV 視網膜炎誘導", route: "IV", dose: "60 mg/kg q8h 或 90 mg/kg q12h × 14–21 天", ref: "Katzung Ch49 p.915" }
  - { id: cmv-maint, label: "CMV 維持", route: "IV", dose: "90–120 mg/kg/day", ref: "Katzung Ch49 p.915" }
  - { id: acv-resistant, label: "Acyclovir 抗藥 HSV/VZV", route: "IV", dose: "40–60 mg/kg q8h 直到癒合", ref: "Katzung Ch49 p.912" }
source:
  chapter: 49
  chapterTitle: "Antiviral Agents"
  pages: "912、915–916"
related: ["ganciclovir", "acyclovir", "amphotericin-b"]
updated: "2026-12-22"
---

## 機轉
- 無機焦磷酸類似物，**不需磷酸化活化**，直接阻斷皰疹病毒 DNA 聚合酶（也抑制 HIV 反轉錄酶）的焦磷酸結合位。

## 適應症
- CMV 器官疾病（含 **ganciclovir 抗藥**）；**acyclovir 抗藥的 HSV、VZV**。
- 與 ganciclovir 合用延緩視網膜炎惡化，但毒性增加。

## 給藥途徑與劑量
{{doses}}

- **每次輸注前依計算的 CrCl 調整劑量**；用**輸注幫浦**控制速度；溶解度差需大量液體。
- 只有 IV。t½ 3–7 小時，但最多 30% 沉積在骨頭（t½ 數月）。透析約清除 50%。

## 主要副作用
- **腎毒性**：事先**生理食鹽水預先補充**、避免併用腎毒性藥（amphotericin B、pentamidine、aminoglycoside）。
- **電解質**：低或高血鈣、低或高血磷、低血鉀、低血鎂（螯合二價陽離子）；併 pentamidine 時嚴重低血鈣風險升高。
- 生殖器潰瘍、噁心嘔吐、貧血（併 zidovudine 加重）、肝指數上升。
- 中樞：頭痛、幻覺、**抽搐**（併 imipenem 風險增加）。

## 監測
- 腎功能（每次給藥前）、**Ca（含游離鈣）、Mg、K、P**、CBC。

## 藥師重點
- 輸注前確認水分補充與當天 CrCl。
- 病人出現手腳麻、抽搐要想到游離鈣下降。

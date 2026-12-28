---
name: Caspofungin
aliases: ["Echinocandin", "Cancidas"]
class: "Echinocandin"
classZh: "抗黴菌藥（echinocandin）"
groups: ["抗黴菌藥"]
routes: ["IV"]
doses:
  - { id: candidemia, label: "念珠菌血症、侵襲性念珠菌症", route: "IV", start: "負荷 70 mg", dose: "50 mg QD", ref: "2025 ECMM/ISHAM/ASM、Katzung Ch48 p.905" }
  - { id: epc, label: "食道念珠菌", route: "IV", dose: "50 mg QD", note: "2016 IDSA 先給負荷 70 mg", ref: "FDA 仿單（黴菌講義）" }
  - { id: fn, label: "嗜中性球低下發燒的經驗治療、麴菌救援", route: "IV", start: "負荷 70 mg", dose: "50 mg QD", ref: "FDA 仿單（黴菌講義）" }
  - { id: hepatic, label: "Child-Pugh B", route: "IV", dose: "維持劑量 35 mg QD", note: "C 級沒有建議劑量", ref: "FDA 仿單（黴菌講義）" }
  - { id: inducer, label: "併用 rifampin 等強效誘導劑", route: "IV", dose: "70 mg QD", ref: "FDA 仿單（黴菌講義）" }
source:
  chapter: 48
  chapterTitle: "Antifungal Agents"
  pages: "904–906"
related: ["fluconazole", "amphotericin-b", "voriconazole"]
updated: "2026-12-28"
---

## 機轉
- 抑制黴菌細胞壁 **β(1→3)-glucan** 合成 → 細胞壁破壞。

## 適應症
- 念珠菌（含**念珠菌血症**、黏膜念珠菌）、麴菌；**對隱球菌與白黴菌無效**。
- Caspofungin：播散性與黏膜念珠菌、**嗜中性球低下發燒經驗治療**；麴菌只用於救援。
- Micafungin：黏膜念珠菌、念珠菌血症、骨髓移植預防。
- *Candida auris* 嚴重感染首選 echinocandin（已有抗藥報告）。

## 給藥途徑與劑量
{{doses}}

- **只有 IV**。Caspofungin t½ 9–11 小時，**中度肝功能不全就要減量**；micafungin t½ 11–15 小時；anidulafungin t½ 24–48 小時。

## 主要副作用
- **耐受性非常好**：偶有腸胃不適、潮紅。
- Anidulafungin 輸注時可能釋放組織胺。

## 禁忌與注意
- *C. glabrata* 侵襲性感染的抗藥性逐漸增加。

## 重要交互作用
- **Caspofungin + cyclosporine：肝指數上升，避免併用**。
- Micafungin 提高 nifedipine、cyclosporine、sirolimus 濃度。
- Anidulafungin 交互作用少。

## 監測
- 肝功能、療效（血液培養）。

## 藥師重點
- 尿液、腦脊髓液、眼睛濃度低，不適合這些部位的感染〔講義〕。
- 腎功能不全不用調整，是腎功能差病人治念珠菌血症的好選擇。

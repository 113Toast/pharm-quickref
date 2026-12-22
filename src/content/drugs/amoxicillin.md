---
name: Amoxicillin
aliases: ["Aminopenicillin"]
class: "Aminopenicillin"
classZh: "β-lactam：青黴素類"
groups: ["青黴素類"]
routes: ["PO"]
doses:
  - { id: hp, label: "H. pylori，併 vonoprazan", route: "PO", dose: "1 g TID", ref: "2024 ACG" }
  - { id: hp-triple, label: "H. pylori 三合一", route: "PO", dose: "1 g BID", ref: "消化性潰瘍講義" }
  - { id: cap, label: "門診肺炎（美國首選）", route: "PO", dose: "1 g TID", ref: "2019 ATS/IDSA" }
  - { id: aom, label: "急性中耳炎（兒童）", route: "PO", dose: "80–90 mg/kg/day 分 BID", ref: "上呼吸道感染講義" }
  - { id: gas, label: "A 群鏈球菌咽炎", route: "PO", dose: "50 mg/kg QD（最多 1 g）或 25 mg/kg BID（最多 500 mg）", ref: "上呼吸道感染講義" }
  - { id: ie-prophylaxis, label: "牙科處置前預防心內膜炎", route: "PO", dose: "2 g 單次；兒童 50 mg/kg", ref: "2021 AHA" }
  - { id: chlamydia, label: "孕婦披衣菌替代", route: "PO", dose: "500 mg TID × 7 天", ref: "2021 CDC" }
  - { id: book1, label: "一般劑量", route: "PO", dose: "0.25–0.5 g TID", note: "CrCl≈50 用 66%；CrCl≈10 用 33%", ref: "Katzung Ch43 p.838–840" }
  - { id: book2, label: "兒童", route: "PO", dose: "20–40 mg/kg/day 分 3 次", ref: "Katzung Ch43 p.838–840" }
source:
  chapter: 43
  chapterTitle: "Beta-Lactam & Other Cell Wall- & Membrane-Active Antibiotics"
  pages: "838–840"
related: ["amoxicillin-clavulanate", "ampicillin", "penicillin-g"]
updated: "2026-12-22"
---

## 機轉
- 擴大抗菌譜的 penicillin，較易穿過 G(−) 外膜；但會被多種 β-lactamase 破壞。

## 適應症
- 中耳炎、下呼吸道感染。
- 對 penicillin MIC 偏高的肺炎鏈球菌，是**最有效的口服 β-lactam** 之一。
- 心內膜炎預防的第一線（Ch44 p.860 提到）。<span class="verify">預防劑量需查證</span>

## 給藥途徑與劑量
{{doses}}

- 250–500 mg TID 約等於同量 ampicillin QID；吸收較 ampicillin 好。
- **可不受食物影響**（其他口服 penicillin 需空腹）。

## 主要副作用
- Penicillin 類過敏反應、腸胃不適、*C. difficile*。
- 病毒感染（特別是 **EBV**）時用藥易出皮疹（實際發生率可能低於早期報告）。

## 禁忌與注意
- Penicillin 過敏者禁用。

## 重要交互作用
- Probenecid 提高血中濃度。

## 監測
- 過敏、腹瀉。

## 藥師重點
- 對 Shigella 效果不如 ampicillin。

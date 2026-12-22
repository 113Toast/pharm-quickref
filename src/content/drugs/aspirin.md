---
name: Aspirin
aliases: ["Acetylsalicylic acid", "ASA"]
class: "Irreversible COX inhibitor (antiplatelet)"
classZh: "抗血小板藥"
groups: ["抗血小板藥", "NSAID 與 acetaminophen"]
routes: ["PO"]
doses:
  - { id: stroke-load, label: "中風 DAPT", route: "PO", start: "負荷 160–325 mg", dose: "50–100 mg QD", ref: "腦中風講義" }
  - { id: stroke-acute, label: "急性缺血性中風單用", route: "PO", dose: "160–325 mg/day", ref: "腦中風講義" }
  - { id: stroke-prev, label: "非心因性中風次級預防", route: "PO", dose: "50–325 mg QD", ref: "腦中風講義" }
  - { id: primary, label: "初級預防（符合條件者）", route: "PO", dose: "75–100 mg/day", ref: "Katzung Ch34 p.651–652" }
  - { id: cad, label: "合併 rivaroxaban（CAD／PAD）", route: "PO", dose: "70–100 mg/day", ref: "Katzung Ch34 p.651–652" }
  - { id: acs, label: "急性冠心症", route: "PO", start: "負荷 162–325 mg 嚼服", dose: "75–100 mg QD（非腸溶）", note: "併 ticagrelor 時每日不超過 100 mg", ref: "2025 ACC/AHA ACS" }
source:
  chapter: 34
  chapterTitle: "Drugs Used in Disorders of Coagulation"
  pages: "651–652"
related: ["clopidogrel", "rivaroxaban", "warfarin"]
updated: "2026-12-22"
---

## 機轉
- **不可逆**乙醯化血小板 cyclooxygenase → thromboxane A2 合成下降 → 抑制血小板凝集。
- 其他 NSAIDs 為可逆抑制，作用時間較短。

## 適應症
- **次級預防**：已有心血管事件者，降低再發。
- 初級預防：只考慮於 40–70 歲、動脈粥狀硬化風險高、且出血風險不高者（2019 ACC/AHA）；FDA 2014 認為一般初級預防不支持。
- 急性冠心症、支架：與 clopidogrel 等合併（見 Ch12、Ch34）。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- 出血；止痛劑量的其他副作用見 Ch36。<span class="verify">消化道潰瘍風險本章未詳述，需查證</span>

## 禁忌與注意
- 書中本章未列，需查仿單。

## 重要交互作用
- **Warfarin**：高劑量 aspirin 增加出血與 INR（表 34–2）。
- 其他 NSAIDs 與 aspirin 的交互作用見 Ch36。<span class="verify">需查證</span>

## 監測
- 出血跡象、腸胃症狀。

## 藥師重點
- 初級預防不是人人適用，看到「預防性 aspirin」要確認適應症與出血風險。

## 與課本差異
- **急性冠心症合併 P2Y12 抑制劑的維持量**：課本寫 75–325 mg/day，2025 ACC/AHA 為 75–100 mg/day〔Katzung Ch34 p.651–652〕。

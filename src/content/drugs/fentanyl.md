---
name: Fentanyl
aliases: ["Duragesic", "Sublimaze", "Sufentanil", "Remifentanil"]
class: "Potent synthetic μ-opioid agonist"
classZh: "鴉片類止痛藥"
groups: ["鴉片類止痛藥", "全身麻醉與鎮靜藥"]
routes: ["IV", "經皮貼片", "頰黏膜"]
highAlert: true
doses:
  - { id: patch, label: "癌痛穩定後換貼片（口服 morphine 每日總量 → 貼片）", route: "經皮", dose: "30–90 mg → 25 mcg/h；91–150 mg → 50 mcg/h；151–210 mg → 75 mcg/h；211–270 mg → 100 mcg/h，每 72 小時換", note: "不可用這個表把貼片換回其他鴉片類", ref: "MD Anderson 癌痛流程" }
  - { id: acs, label: "急性冠心症持續胸痛", route: IV, dose: "25–50 mcg，必要時重複，最多 100 mcg", ref: "2025 ACC/AHA ACS" }
  - { id: equianalgesic, label: "等效止痛劑量（參考）", route: "注射", dose: "約 0.1 mg（≈ morphine 10 mg），作用 1–1.5 小時", ref: "Katzung Ch31 p.584" }
source:
  chapter: 31
  chapterTitle: "Opioid Agonists & Antagonists"
  pages: "584、597"
related: ["morphine", "naloxone", "midazolam"]
updated: "2026-12-22"
---

## 機轉
- 合成苯基哌啶類 μ 促效劑，效價約 morphine 的 100 倍；脂溶性高、起效快、單次作用短。
- Sufentanil 更強；remifentanil 被血中酯酶分解，作用極短，以輸注給藥。

## 適應症
- 麻醉輔助、加護病房鎮痛；穩定的慢性疼痛可用貼片。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- 呼吸抑制、**胸壁僵硬**（快速大劑量 IV）、心搏過緩、便秘、噁心。<span class="verify">胸壁僵硬需查證</span>

## 禁忌與注意
- 貼片**不可用於未曾用過鴉片類的病人或急性痛**；發燒、熱敷會增加吸收。<span class="verify">需查仿單</span>

## 重要交互作用
- **CYP3A4 抑制劑**升高濃度（貼片病人特別危險）。<span class="verify">需查證</span>

## 監測
- 呼吸、意識、血壓。

## 藥師重點
- 貼片劑量是 mcg/h，換算時別和 morphine mg 混淆。

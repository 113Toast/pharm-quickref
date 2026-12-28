---
name: Atropine
aliases: ["Antimuscarinic", "Anticholinergic", "抗膽鹼藥"]
class: "Muscarinic antagonist (tertiary amine)"
classZh: "抗膽鹼藥"
groups: ["解毒劑", "抗心律不整藥"]
routes: ["IV", "IM", "PO", "眼用"]
doses:
  - { id: brady, label: "有症狀心搏過緩", route: "IV", dose: "1 mg q3–5 min，最多 3 mg", ref: "2025 AHA ACLS" }
  - { id: "d1", label: "有機磷中毒", route: "IV", dose: "1–2 mg 每 5–15 分鐘，直到口乾、瞳孔不再縮小；嚴重時可達 1 g/day、持續數週", ref: "Katzung Ch8 p.130–138" }
  - { id: "d2", label: "蘑菇中毒", route: "注射", dose: "1–2 mg", ref: "Katzung Ch8 p.130–138" }
  - { id: "d3", label: "腸胃或泌尿", route: "PO", dose: "0.4 mg TID–QID（表 8–3）", ref: "Katzung Ch8 p.130–138" }
  - { id: op, label: "有機磷或 carbamate 中毒", route: "IV", dose: "1–2 mg，每 5 分鐘加倍，到分泌物與喘鳴消失", note: "之後每小時輸注有效總量的 10–20%，最多 2 mg/h", ref: "2025 AHA 特殊情況急救（中毒表 4）" }
  - { id: brady-erc, label: "有症狀心搏過緩（ERC）", route: "IV", dose: "500 mcg q3–5 min，最多 3 mg", ref: "ERC 2025（ALS 講義）" }
highAlert: false
source:
  chapter: 8
  chapterTitle: "Cholinoceptor-Blocking Drugs"
  pages: "130–138"
related: ["pralidoxime", "glycopyrrolate", "scopolamine", "physostigmine"]
updated: "2026-12-28"
---

## 機轉
- 競爭性、可逆阻斷**毒蕈鹼受體**；三級胺可入腦。

## 適應症
- **心搏過緩或房室傳導受抑**（如心肌梗塞的迷走反射）。
- **有機磷或膽鹼酯酶抑制劑中毒**、毒蕈鹼型蘑菇中毒（1–2 mg 注射）。
- 眼科散瞳與睫狀肌麻痺（屈光檢查、虹膜炎預防沾黏）。
- 與 diphenoxylate 合併（Lomotil）止瀉，低劑量用來防止濫用。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- 口乾、散瞳、視力模糊、心搏過速、皮膚潮紅、**體溫上升**、便秘、尿滯留、躁動與譫妄（可持續 1 週）。
- **嬰幼兒對高體溫非常敏感**：2 mg 就可能致死。

## 禁忌與注意
- **青光眼**（特別是隅角閉鎖型）。
- 老年男性、攝護腺肥大病史。
- 胃潰瘍（延緩胃排空）。
- **心臟移植病人不要用**：可能引起高度房室阻斷或竇性停止；**高度房室阻斷合併寬 QRS**：無效且可能惡化，直接準備節律器〔ERC 2025，講義〕。
- 禁忌屬相對：膽鹼過量時永遠可以用 atropine。

## 重要交互作用
- 其他具抗膽鹼作用藥物（三環抗憂鬱藥、抗組織胺、部分抗精神病藥）作用相加；老人認知功能下降。

## 監測
- 心跳、體溫、意識、尿量；中毒時以分泌物變乾為目標。

## 藥師重點
- 有機磷中毒需要的劑量可能很大，要確認庫存。

## 與課本差異
- **有機磷中毒**：課本 Ch8 寫每 5–15 分鐘重複、看口乾與瞳孔；2023 AHA 為每 5 分鐘加倍，以分泌物與喘鳴為終點〔Katzung Ch8 p.130–138〕。
- **心搏過緩每次劑量兩份指引不同**：2025 AHA 為 1 mg，ERC 2025 為 0.5 mg；總量上限都是 3 mg。依院內流程。

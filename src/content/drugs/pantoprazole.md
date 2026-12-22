---
name: Pantoprazole
aliases: ["PPI", "Proton pump inhibitor", "Pantoloc", "Protonix"]
class: "Proton pump inhibitor"
classZh: "胃酸抑制劑（PPI）"
groups: ["胃酸抑制劑（PPI、H2 阻斷劑）"]
routes: ["PO", "IV"]
doses:
  - { id: gerd, label: "GERD", route: "PO", dose: "40 mg QD", ref: "GERD 講義" }
  - { id: pud, label: "消化性潰瘍", route: "PO", dose: "40–80 mg/day", ref: "消化性潰瘍講義" }
  - { id: sup, label: "壓力性潰瘍預防", route: "IV／PO", dose: "40 mg IV／PO q24h", ref: "消化性潰瘍講義" }
  - { id: katzung, label: "消化性潰瘍或 GERD（Katzung）", route: "PO", dose: "40 mg QD，早餐前", ref: "Katzung Ch62 p.1158" }
  - { id: bleed, label: "潰瘍出血（高風險潰瘍）", route: "IV", start: "80 mg 推注", dose: "8 mg/h 連續輸注 × 3–5 天", ref: "Katzung Ch62 p.1160" }
source:
  chapter: 62
  chapterTitle: "Drugs Used in the Treatment of Gastrointestinal Diseases"
  pages: "1157–1161"
related: ["omeprazole", "famotidine", "clopidogrel"]
updated: "2026-12-22"
---

## 機轉
- 不可逆抑制質子幫浦（見 omeprazole）。

## 適應症
- 同 PPI 類：GERD、消化性潰瘍、*H. pylori*、NSAID 潰瘍、潰瘍出血、壓力性出血預防。
- **IV 劑型**：無法口服或潰瘍出血時。

## 給藥途徑與劑量
{{doses}}

- 生體可用率 77%，t½ 1–1.9 小時。
- IV 單次推注作用短（休眠的幫浦之後會活化），頭 24–48 小時要**連續輸注或重複推注**才能最大抑酸；潰瘍出血目標胃內 pH > 6。

## 主要副作用
- 腹瀉、頭痛、腹痛（1–5%，僅略高於安慰劑）。
- 長期使用（多為觀察性研究）：**維生素 B12 降低**；**髖、脊椎、腕骨折**（FDA 警語）；**低血鎂**（可致低血鈣）；***C. difficile* 感染**風險增加 2–3 倍、其他腸道感染與肺炎；急性間質性腎炎與慢性腎病。
- 血中 gastrin 上升 → 停藥後**反彈性胃酸過多** 2–4 週；胃底腺小息肉。

## 禁忌與注意
- 同 PPI 類。

## 重要交互作用
- **與 rabeprazole 同屬交互作用最少的 PPI**；對 CYP2C19 抑制最小 → **併用 clopidogrel 時較適合**。
- 胃酸降低影響 itraconazole、ketoconazole、atazanavir 吸收。

## 監測
- 長期使用：鎂（特別是併用利尿劑）、B12、骨密度（有骨鬆風險者）。

## 藥師重點
- 病人能經口或鼻胃管時，PPI 懸液與 IV 效果相當而且便宜。

---
name: Omeprazole
aliases: ["PPI", "Proton pump inhibitor", "氫離子幫浦抑制劑", "Esomeprazole", "Lansoprazole", "Dexlansoprazole", "Rabeprazole", "Losec", "Nexium", "Takepron", "Pariet"]
class: "Proton pump inhibitor"
classZh: "胃酸抑制劑（PPI）"
groups: ["胃酸抑制劑（PPI、H2 阻斷劑）"]
routes: ["PO", "IV"]
doses:
  - { id: gerd, label: "GERD", route: "PO", dose: "20 mg QD", ref: "GERD 講義" }
  - { id: pud, label: "消化性潰瘍", route: "PO", dose: "20–40 mg/day", ref: "消化性潰瘍講義" }
  - { id: sup, label: "壓力性潰瘍預防", route: "IV／PO", dose: "20–40 mg PO/NG q12–24h", ref: "消化性潰瘍講義" }
  - { id: katzung, label: "消化性潰瘍或 GERD（Katzung）", route: "PO", dose: "20–40 mg QD，早餐前 30–60 分鐘", ref: "Katzung Ch62 p.1158" }
  - { id: rebleed, label: "潰瘍出血後預防再出血（口服）", route: "PO", dose: "40 mg BID × 3–5 天", ref: "Katzung Ch62 p.1160" }
  - { id: gastrinoma, label: "胃泌素瘤", route: "PO", dose: "60–120 mg/day（調到基礎胃酸 < 5–10 mEq/h）", ref: "Katzung Ch62 p.1160" }
  - { id: esomeprazole, label: "Esomeprazole", route: "PO", dose: "20–40 mg QD", ref: "Katzung Ch62 p.1158" }
  - { id: esomeprazole-iv, label: "Esomeprazole 潰瘍出血", route: "IV", start: "80 mg 推注", dose: "8 mg/h 連續輸注", ref: "Katzung Ch62 p.1160" }
  - { id: lansoprazole, label: "Lansoprazole", route: "PO", dose: "30 mg QD", ref: "Katzung Ch62 p.1158" }
  - { id: dexlansoprazole, label: "Dexlansoprazole", route: "PO", dose: "30–60 mg QD", ref: "Katzung Ch62 p.1158" }
  - { id: rabeprazole, label: "Rabeprazole", route: "PO", dose: "20 mg QD", ref: "Katzung Ch62 p.1158" }
source:
  chapter: 62
  chapterTitle: "Drugs Used in the Treatment of Gastrointestinal Diseases"
  pages: "1157–1161"
related: ["pantoprazole", "famotidine", "clopidogrel", "bismuth-subsalicylate"]
updated: "2026-12-22"
---

## 機轉
- 前驅藥（弱鹼），在壁細胞酸性小管中被質子化、濃縮並活化 → **不可逆**共價抑制 **H⁺/K⁺-ATPase**（質子幫浦，胃酸分泌最後共同路徑）。
- 標準劑量抑制 24 小時胃酸分泌 **90–98%**；等效劑量下各藥療效差不多。Esomeprazole 是 omeprazole 的 S 異構物，dexlansoprazole 是 lansoprazole 的 R 異構物。

## 適應症
- **GERD**：糜爛性食道炎、狹窄、Barrett 食道、食道外表現（氣喘、慢性咳嗽、喉炎：BID 至少 3 個月）。QD 可使 85–90% 改善。
- **消化性潰瘍**：4 週可癒合 > 90% 十二指腸潰瘍，胃潰瘍需 6–8 週。
- ***H. pylori* 除菌**（PPI BID + 抗生素，見下方）。
- NSAID 潰瘍治療與預防；潰瘍出血後預防再出血。
- 重症病人壓力性出血預防；胃泌素瘤。

## 給藥途徑與劑量
{{doses}}

- **空腹、早餐前 30–60 分鐘**服用（食物使生體可用率降約 50%；要在幫浦活化時給藥）。
- 腸溶劑型：**膠囊可打開**把顆粒拌果汁或軟食，**錠劑不可**。
- t½ 約 1.5 小時但作用 24 小時；需 **3–4 天**才達最大抑酸。腎功能不全不需調整，**嚴重肝病**考慮減量。

## 主要副作用
- 腹瀉、頭痛、腹痛（1–5%，僅略高於安慰劑）。
- 長期使用（多為觀察性研究）：**維生素 B12 降低**；**髖、脊椎、腕骨折**（FDA 警語）；**低血鎂**（可致低血鈣）；***C. difficile* 感染**風險增加 2–3 倍、其他腸道感染與肺炎；急性間質性腎炎與慢性腎病。
- 血中 gastrin 上升 → 停藥後**反彈性胃酸過多** 2–4 週；胃底腺小息肉。

## 禁忌與注意
- 以最低有效劑量、權衡長期使用的風險。輕度間歇症狀可先用 H2 阻斷劑。
- *H. pylori* 除菌後檢測前**停 PPI 2 週**以免偽陰性。

## 重要交互作用
- 胃酸降低影響吸收：**ketoconazole、itraconazole、atazanavir**（↓）、digoxin（↑）。
- **Clopidogrel**：CYP2C19 被抑制（omeprazole、esomeprazole、lansoprazole、dexlansoprazole 較明顯）→ 可能降低抗血小板作用；需要時選 **pantoprazole 或 rabeprazole**。
- Omeprazole 可能抑制 warfarin、diazepam、phenytoin 代謝；esomeprazole 抑制 diazepam；lansoprazole 增加 theophylline 清除。

## 監測
- 長期使用：鎂（特別是併用利尿劑）、B12、骨密度（有骨鬆風險者）。

## 藥師重點
- *H. pylori* 四合一（14 天）：PPI BID + **bismuth subsalicylate 524 mg、metronidazole 500 mg、tetracycline 500 mg 皆 QID**；或 PPI BID + **amoxicillin 1 g、clarithromycin 500 mg、metronidazole 500 mg 皆 BID**。舊的三合一（PPI + clarithromycin + amoxicillin 或 metronidazole）因 clarithromycin 抗藥已不作為首選〔Katzung Ch62 p.1159〕。除菌後 PPI 再續 QD 共 4–6 週；4 週後驗證除菌。
- 長期使用者定期評估能否減量或停藥。

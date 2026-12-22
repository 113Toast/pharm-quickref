---
name: Famotidine
aliases: ["H2 blocker", "H2-receptor antagonist", "H2RA", "Cimetidine", "Nizatidine", "Gaster", "Tagamet"]
class: "H2-receptor antagonist"
classZh: "胃酸抑制劑（H2 阻斷劑）"
groups: ["胃酸抑制劑（PPI、H2 阻斷劑）"]
routes: ["PO", "IV"]
doses:
  - { id: pud, label: "消化性潰瘍", route: "PO", dose: "20 mg BID 或 40 mg HS", ref: "消化性潰瘍講義" }
  - { id: ulcer, label: "急性十二指腸或胃潰瘍", route: "PO", dose: "40 mg HS 或 20 mg BID", ref: "Katzung Ch62 p.1156" }
  - { id: gerd, label: "GERD", route: "PO", dose: "20 mg BID", ref: "Katzung Ch62 p.1156" }
  - { id: sup, label: "壓力性出血預防", route: "IV", dose: "20 mg q12h（IV 輸注 30 分鐘以上）", ref: "Katzung Ch62 p.1156–1157" }
  - { id: cimetidine-ulcer, label: "Cimetidine 潰瘍", route: "PO", dose: "800 mg HS 或 400 mg BID", ref: "Katzung Ch62 p.1156" }
  - { id: cimetidine-gerd, label: "Cimetidine GERD", route: "PO", dose: "800 mg BID", ref: "Katzung Ch62 p.1156" }
  - { id: cimetidine-sup, label: "Cimetidine 壓力性出血預防", route: "IV", dose: "50 mg/h 連續輸注", ref: "Katzung Ch62 p.1156" }
  - { id: nizatidine, label: "Nizatidine 潰瘍或 GERD", route: "PO", dose: "300 mg HS 或 150 mg BID", ref: "Katzung Ch62 p.1156" }
source:
  chapter: 62
  chapterTitle: "Drugs Used in the Treatment of Gastrointestinal Diseases"
  pages: "1155–1157"
related: ["omeprazole", "pantoprazole", "sucralfate"]
updated: "2026-12-22"
---

## 機轉
- 競爭性阻斷壁細胞 **H2 受體**；處方劑量抑制 24 小時胃酸 60–70%。
- **夜間胃酸**（主要靠組織胺）抑制效果好，餐後胃酸抑制較弱。Ranitidine 因 NDMA 汙染已全面下市。

## 適應症
- 偶發胃灼熱（每週 < 3 次）：可飯前預防性服用；頻繁胃灼熱用 BID 或改 PPI。
- 糜爛性食道炎癒合 < 50%，**PPI 較佳**。消化性潰瘍多已由 PPI 取代。
- 重症病人**壓力性出血預防**：無法腸道給藥時，IV H2 阻斷劑或 PPI（**連續輸注**比推注好）。

## 給藥途徑與劑量
{{doses}}

- Cimetidine、famotidine 首渡代謝後生體可用率約 50%；t½ 1.1–4 小時。
- **腎功能不全需減量**。<span class="verify">各藥腎劑量需查仿單</span>

## 主要副作用
- **非常安全**（< 3%）：腹瀉、頭痛、疲倦、肌痛、便秘。
- IV 給藥於 ICU 老人或肝腎功能差者：**意識混亂、幻覺、躁動**（cimetidine 較常見）。
- **Cimetidine**（長期或高劑量）：男性女乳症、陽痿，女性溢乳（抗雄性素、升高泌乳素）。
- 快速 IV 推注：心搏過緩、低血壓 → **IV 輸注至少 30 分鐘**。
- 罕見血球異常、可逆性肝功能異常。

## 禁忌與注意
- 懷孕非必要不用；會進入乳汁。

## 重要交互作用
- **Cimetidine 抑制 CYP1A2、2C9、2D6、3A4** → 多種藥物 t½ 延長；famotidine、nizatidine 幾乎沒有。
- 與 creatinine、procainamide 競爭腎小管分泌。
- 除 famotidine 外，會增加酒精生體可用率。

## 監測
- 腎功能、老人意識狀態。

## 藥師重點
- 需要 H2 阻斷劑時優先 famotidine（交互作用少）；看到 cimetidine 處方要查併用藥。

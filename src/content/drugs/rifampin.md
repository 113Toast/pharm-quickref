---
name: Rifampin
aliases: ["Rifampicin", "RIF", "Rifamycin", "Rifabutin", "Rifapentine", "RPT"]
class: "Rifamycin (RNA polymerase inhibitor)"
classZh: "抗結核藥"
groups: ["抗結核與抗分枝桿菌藥"]
routes: ["PO", "IV"]
terms: ["rifampicin"]
doses:
  - { id: ie, label: "人工瓣膜葡萄球菌心內膜炎", route: "PO／IV", dose: "900 mg/day（通常分 3 次）", ref: "心內膜炎講義" }
  - { id: tb, label: "活動性結核（併其他藥）", route: "PO", dose: "600 mg QD（10 mg/kg/day）；部分療程每週 2 次", ref: "Katzung Ch47 p.889" }
  - { id: ltbi, label: "潛伏結核（單用，優先）", route: "PO", dose: "600 mg QD × 4 個月", ref: "Katzung Ch47 p.889" }
  - { id: meningococcal, label: "腦膜炎雙球菌帶菌清除", route: "PO", dose: "600 mg BID × 2 天", ref: "Katzung Ch47 p.889" }
  - { id: hib, label: "Hib 接觸者預防", route: "PO", dose: "20 mg/kg（最多 600 mg）QD × 4 天", ref: "Katzung Ch47 p.889" }
  - { id: rifabutin, label: "Rifabutin（結核）", route: "PO", dose: "300 mg QD；併 protease inhibitor 或 cobicistat 150 mg/day；併 efavirenz 600 mg/day；CrCl < 30 減半", ref: "Katzung Ch47 p.887, 892" }
  - { id: rifapentine, label: "Rifapentine 4 個月療程", route: "PO", dose: "1200 mg QD（併 INH、PZA、moxifloxacin）", ref: "Katzung Ch47 p.890" }
source:
  chapter: 47
  chapterTitle: "Antimycobacterial Drugs"
  pages: "887, 889–890, 892, 896"
related: ["isoniazid", "pyrazinamide", "ethambutol", "moxifloxacin"]
updated: "2026-12-22"
---

## 機轉
- 結合細菌 **DNA 依賴型 RNA 聚合酶 β 次單元** → 抑制 RNA 合成；對結核菌殺菌。可進入細胞與膿瘍。
- 抗藥：rpoB 點突變；與 rifabutin、rifapentine **完全交叉抗藥**。

## 適應症
- 活動性結核（一定要併用）、潛伏結核（單用 4 個月）。
- 非結核分枝桿菌、**痲瘋**（每天 600 mg，併其他藥）。
- 帶菌清除與預防：腦膜炎雙球菌、Hib。
- 嚴重葡萄球菌感染的**併用藥**（骨髓炎、人工關節、人工瓣膜心內膜炎）。

## 給藥途徑與劑量
{{doses}}

- 主要經膽汁排除、腸肝循環；**腎或肝功能不全不需調整**。腦膜發炎時才有足夠腦脊髓液濃度。

## 主要副作用
- 尿液、汗、淚**變橘紅色**（無害；軟式隱形眼鏡可能永久染色）。
- 皮疹、血小板減少、腎炎、**膽汁滯留性黃疸**、偶有肝炎、輕鏈蛋白尿、急性腎小管壞死。
- 每週給藥少於 2 次時：**類流感症候群**（發燒、寒顫、肌痛、貧血、血小板減少）。
- Rifabutin：另有白血球減少、血小板減少、**視神經炎**。

## 禁忌與注意
- 不可單用於活動性感染（快速產生抗藥）。

## 重要交互作用
> **強力誘導 CYP1A2、2C9、2C19、2D6、3A4**：降低 methadone、抗凝血劑、cyclosporine、部分抗癲癇藥、HIV protease inhibitor、NNRTI、integrase inhibitor、**口服避孕藥**等濃度（Ch47 p.889）。
- HIV 病人用 PI、NNRTI 或 integrase inhibitor 時，常改用誘導較弱的 **rifabutin**（並調整劑量）。

## 監測
- 肝功能、CBC、交互作用藥物的療效或濃度。

## 藥師重點
- 開始或停用 rifampin 時，**逐一檢查併用藥**（warfarin、DOAC、免疫抑制劑、抗病毒藥、避孕藥）。
- 告訴病人體液變橘色是正常的。

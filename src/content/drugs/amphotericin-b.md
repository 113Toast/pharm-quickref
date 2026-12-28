---
name: Amphotericin B
aliases: ["AmB", "Fungizone", "AmBisome", "Liposomal amphotericin B", "Abelcet", "Polyene", "兩性黴素"]
class: "Polyene antifungal"
classZh: "抗黴菌藥（polyene）"
groups: ["抗黴菌藥"]
routes: ["IV", "鞘內", "局部"]
terms: ["amphotericin"]
highAlert: true
doses:
  - { id: ie, label: "念珠菌心內膜炎（脂質劑型）", route: "IV", dose: "3–5 mg/kg/day", ref: "心內膜炎講義" }
  - { id: conventional, label: "傳統劑型（全身性黴菌感染）", route: "IV（緩慢輸注）", dose: "0.5–1 mg/kg/day", ref: "Katzung Ch48 p.899–900" }
  - { id: liposomal, label: "微脂體劑型（AmBisome）", route: "IV", dose: "3–5 mg/kg/day", ref: "Katzung Ch48 p.899" }
  - { id: lipid-complex, label: "脂質複合劑型（Abelcet）", route: "IV", dose: "5 mg/kg/day", ref: "Katzung Ch48 p.899" }
  - { id: candidemia, label: "念珠菌血症（脂質劑型，替代）", route: "IV", dose: "3–5 mg/kg/day", ref: "2025 ECMM/ISHAM/ASM" }
  - { id: ia, label: "侵襲性麴菌症（微脂體，替代）", route: "IV", dose: "3–5 mg/kg/day", ref: "2016 IDSA（黴菌講義）" }
  - { id: crypto, label: "隱球菌腦膜炎誘導（微脂體）", route: "IV", dose: "3–4 mg/kg/day，至少 2 週", note: "併用 flucytosine", ref: "2024 ECMM/ISHAM/ASM（黴菌講義）" }
  - { id: crypto-dc, label: "隱球菌腦膜炎誘導（傳統劑型）", route: "IV", dose: "0.7–1 mg/kg/day，至少 2 週", note: "沒有脂質劑型時", ref: "黴菌講義" }
  - { id: crypto-hiv, label: "HIV 合併隱球菌腦膜炎（微脂體）", route: "IV", dose: "10 mg/kg，只給 1 劑", note: "併用 flucytosine 與 fluconazole 共 14 天", ref: "2022 WHO" }
  - { id: endemic, label: "芽生菌、孢子絲菌重症（脂質劑型）", route: "IV", dose: "3–5 mg/kg/day，芽生菌 1–2 週", note: "改善後接 itraconazole；CNS 需更久", ref: "2007、2008 IDSA（黴菌講義）" }
  - { id: histo, label: "組織漿菌：重度肺部或瀰漫性（微脂體）", route: "IV", dose: "3 mg/kg/day，約 7–14 天", note: "之後接 itraconazole", ref: "2026 IDSA" }
  - { id: histo-cns, label: "組織漿菌：中樞神經（微脂體）", route: "IV", dose: "5 mg/kg/day，約 4–6 週", ref: "2026 IDSA" }
source:
  chapter: 48
  chapterTitle: "Antifungal Agents"
  pages: "898–901"
related: ["flucytosine", "fluconazole", "caspofungin"]
updated: "2026-12-28"
---

## 機轉
- 結合黴菌細胞膜的**麥角固醇**（ergosterol）形成孔洞 → 離子與大分子外漏 → 殺黴菌。也會少量結合人類細胞膜的膽固醇 → 毒性。

## 適應症
- **抗菌譜最廣**：念珠菌、隱球菌、地方性黴菌（組織漿菌、芽生菌、球孢子菌）、麴菌、**白黴菌（mucormycosis）**。
- 危及生命的黴菌感染**誘導治療**（嚴重隱球菌腦膜炎、免疫抑制病人、播散性地方性黴菌病），之後改 azole 維持。
- 局部：黴菌性角膜炎、關節注射、膀胱灌洗治念珠菌尿。
- 天生抗藥：*C. lusitaniae*、*P. boydii*。

## 給藥途徑與劑量
{{doses}}

- **傳統劑型只能用 D5W 稀釋**，用生理食鹽水會沉澱；輸注 2–6 小時。微脂體約 2 小時〔講義〕。
- **各劑型不能 mg 對 mg 互換**〔講義〕。
- 口服幾乎不吸收（只對腸道內黴菌有效）。腦脊髓液濃度只有血中 2–3%，偶需鞘內給藥。腎或肝衰竭不需調整劑量。
- 脂質劑型：腎毒性較低，可給較高劑量，但價格高很多。

## 主要副作用
- **輸注反應**（幾乎都會發生）：發燒、寒顫、肌肉痙攣、嘔吐、頭痛、低血壓。放慢輸注或降低劑量可改善；可預先給退燒藥、抗組織胺或類固醇，寒顫可用 meperidine；1 mg 試驗劑量現在已不常規做〔講義〕。NSAID 會加重腎毒性，不建議拿來退燒〔講義〕。
- **腎毒性**（最重要）：幾乎所有病人都有；可逆的腎前性成分 + 累積劑量 > 4 g 時不可逆的腎小管傷害。
- **腎小管酸中毒、嚴重低血鉀、低血鎂**。
- 貧血（紅血球生成素減少）、肝指數異常。
- 鞘內給藥：抽搐、化學性蜘蛛膜炎。

## 禁忌與注意
> **傳統劑型與脂質劑型劑量差很多（1 vs 3–5 mg/kg）**，開立與調劑時要確認劑型（Ch48 p.899）。
- 與其他腎毒性藥物（如 aminoglycoside、cyclosporine、flucytosine 濃度上升）併用要小心。

## 重要交互作用
- 與 flucytosine 協同；腎功能變差使 flucytosine 濃度上升。

## 監測
- **腎功能、血鉀、血鎂**（每天或頻繁）、CBC、肝功能、輸注反應。

## 藥師重點
- 給藥前先輸注**生理食鹽水**（講義為 250 mL），鈉負荷可減少腎毒性；與 amphotericin B 分開輸注。
- 靜脈炎：優先走中央靜脈〔講義〕。
- 健保：微脂體等脂質劑型限侵襲性黴菌感染合併腎功能不全〔健保 10.6.5〕。
- 多數適應症已被 echinocandin 或抗黴 azole 取代，但仍是重症黴菌感染的重要藥物。

## 與課本差異
- 組織漿菌：Applied Therapeutics 為傳統劑型累積 35 mg/kg〔黴菌講義〕；現依 2026 IDSA 用微脂體。

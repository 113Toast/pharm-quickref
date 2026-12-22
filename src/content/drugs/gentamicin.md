---
name: Gentamicin
aliases: ["Aminoglycoside", "胺基醣苷類"]
class: "Aminoglycoside"
classZh: "胺基醣苷類"
groups: ["胺基醣苷類"]
routes: ["IV", "IM", "外用", "眼用"]
highAlert: true
doses:
  - { id: ie, label: "心內膜炎合併治療", route: "IV", dose: "3 mg/kg QD", note: "AHA 用 1 mg/kg q8h，peak 3–5、trough <1", ref: "2023 ESC（心內膜炎講義）" }
  - { id: daily, label: "每日一次給藥", route: "IV", dose: "5–7 mg/kg q24h", note: "CrCl >60", ref: "Katzung Ch45" }
  - { id: surgical, label: "手術預防（單次）", route: "IV", dose: "5 mg/kg", ref: "2013 ASHP/IDSA" }
  - { id: gonorrhea, label: "淋病，cephalosporin 過敏", route: "IM", dose: "240 mg 單次，併 azithromycin 2 g PO", ref: "2021 CDC" }
  - { id: book1, label: "傳統", route: "IV", dose: "5–7 mg/kg/day 分 3 次，依濃度調整", note: "CrCl < 60、腸球菌或人工瓣膜葡萄球菌心內膜炎", ref: "Katzung Ch45 p.868–873" }
source:
  chapter: 45
  chapterTitle: "Aminoglycosides & Spectinomycin"
  pages: "868–873"
related: ["tobramycin", "amikacin", "vancomycin", "ampicillin"]
updated: "2026-12-22"
---

## 機轉
- 經孔蛋白與**需氧依賴**的主動運輸進入細菌 → 不可逆結合 **30S** → 干擾起始複合體、mRNA 誤讀、多核糖體解體 → **殺菌**。
- **濃度依賴性殺菌** + 明顯**抗生素後效應**，所以可每日一次給藥。
- 厭氧環境與低 pH 會降低藥效 → 對厭氧菌無效、不適合單用於肺炎。

## 適應症
- 可能抗藥的 G(−) 嚴重感染（*P. aeruginosa*、*Enterobacter*、*Serratia*、*Proteus*、*Acinetobacter*、*Klebsiella*），通常**與 β-lactam 併用**。
- 與細胞壁作用藥併用治療 G(+) 心內膜炎（鏈球菌、葡萄球菌、腸球菌）。
- 肺炎不可單用（肺組織穿透差）。

## 給藥途徑與劑量
{{doses}}

- IV 輸注 30–60 分鐘；t½ 2–3 小時（腎衰竭 24–48 小時）；血液透析僅移除 40–60%。
- 外用 0.1–0.3%、眼內注射、鞘內 1–10 mg/day（多已被第三代頭孢取代）。

## 主要副作用
- **腎毒性**（通常可逆）：Cr 上升或 CrCl 下降。neomycin、tobramycin、gentamicin 腎毒性最強。
- **耳毒性**（常不可逆）：聽覺（耳鳴、高頻聽損）或前庭（眩暈、平衡失調）。
- 危險因子：療程 > 5 天、高劑量、老人、腎功能不全、併用環利尿劑或其他腎毒性藥。
- 極高劑量：**神經肌肉阻斷**導致呼吸麻痺（可用 calcium gluconate 或 neostigmine 逆轉）。
- Gentamicin：腎毒性 5–25%（用 > 3–5 天），耳毒性 1–5%（> 5 天，主要前庭；與粒線體 DNA 突變有關）。

## 禁忌與注意
- 腎功能快速變化（AKI）時要特別監測，避免過量或不足。

## 重要交互作用
- **環利尿劑**（furosemide、bumetanide、ethacrynic acid）、**vancomycin**、**amphotericin B**：腎毒性加成，盡量避免併用。
- 與 β-lactam 或 vancomycin 併用有**協同殺菌**作用。

## 監測
- **每日一次給藥**：18–24 小時濃度 **< 1 mcg/mL**；給藥 2–3 天內不必常規抽，通常不需抽峰值（抗藥菌除外）。可用 Hartford 等 nomogram。
- **傳統給藥**：峰值（給藥後 30–60 分鐘）**5–10 mcg/mL**（嚴重感染 8–10）；谷值（下一劑前）**< 2 mcg/mL**（< 1 最好）。
- 腎功能、聽力與前庭症狀。

## 藥師重點
- 谷值 > 2 mcg/mL 可預測毒性；毒性與「超過閾值的時間」有關，所以一天一次反而較安全。

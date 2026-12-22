---
name: Amikacin
aliases: ["Aminoglycoside"]
class: "Aminoglycoside"
classZh: "胺基醣苷類"
groups: ["胺基醣苷類", "抗結核與抗分枝桿菌藥"]
routes: ["IV", "IM"]
highAlert: true
doses:
  - { id: daily, label: "每日一次給藥", route: "IV", dose: "15 mg/kg q24h", note: "CrCl >60", ref: "Katzung Ch45" }
  - { id: book1, label: "傳統", route: "IM/IV", dose: "15 mg/kg/day 分 q12h", ref: "Katzung Ch45 p.871, 873" }
  - { id: book2, label: "結核", route: "IV/IM", dose: "10–15 mg/kg，QD 或每週 2–3 次", ref: "Katzung Ch45 p.871, 873" }
source:
  chapter: 45
  chapterTitle: "Aminoglycosides & Spectinomycin"
  pages: "871, 873"
related: ["gentamicin", "tobramycin"]
updated: "2026-12-22"
---

## 機轉
- Kanamycin 半合成衍生物；能抵抗許多破壞 gentamicin、tobramycin 的修飾酵素 → 可用於對兩者抗藥的菌。
- 多重抗藥結核菌（含 streptomycin 抗藥）通常敏感。

## 適應症
- 對 gentamicin／tobramycin 抗藥的 G(−) 菌（*Proteus*、*Pseudomonas*、*Enterobacter*、*Serratia*）。
- **多重抗藥結核**（必須併用其他有效藥）。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- **腎毒性**（通常可逆）：Cr 上升或 CrCl 下降。neomycin、tobramycin、gentamicin 腎毒性最強。
- **耳毒性**（常不可逆）：聽覺（耳鳴、高頻聽損）或前庭（眩暈、平衡失調）。
- 危險因子：療程 > 5 天、高劑量、老人、腎功能不全、併用環利尿劑或其他腎毒性藥。
- 極高劑量：**神經肌肉阻斷**導致呼吸麻痺（可用 calcium gluconate 或 neostigmine 逆轉）。
- Amikacin 特別容易造成**聽覺**損傷。

## 禁忌與注意
- 同其他 aminoglycoside。

## 重要交互作用
- **環利尿劑**（furosemide、bumetanide、ethacrynic acid）、**vancomycin**、**amphotericin B**：腎毒性加成，盡量避免併用。
- 與 β-lactam 或 vancomycin 併用有**協同殺菌**作用。

## 監測
- q12h 給藥：**峰值 20–40 mcg/mL、谷值 4–8 mcg/mL**（書中數值）。<span class="verify">谷值目標與其他資料常見的 < 5 不同，需查院內規範</span>
- 每日一次給藥：18–24 小時濃度 < 1 mcg/mL。
- 腎功能、聽力。

## 藥師重點
- 院內 TDM 目標可能與教科書不同，以院內規範為準。

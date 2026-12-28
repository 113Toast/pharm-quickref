---
name: Flucytosine
aliases: ["5-FC", "5-Fluorocytosine", "Ancobon"]
class: "Pyrimidine analog antifungal"
classZh: "抗黴菌藥"
groups: ["抗黴菌藥"]
routes: ["PO"]
doses:
  - { id: std, label: "腎功能正常", route: "PO", dose: "100 mg/kg/day 分次", ref: "Katzung Ch48 p.901" }
  - { id: crypto, label: "隱球菌腦膜炎（併 amphotericin B）", route: "PO", dose: "25 mg/kg q6h，至少 2 週", note: "腎功能：eGFR 10–50 改 q12h；<10 改 q24h；透析後給藥", ref: "2024 ECMM/ISHAM/ASM（黴菌講義）", verify: "腎功能調整取自 2026 南非 HIV 學會指引，需對照仿單" }
source:
  chapter: 48
  chapterTitle: "Antifungal Agents"
  pages: "901"
related: ["amphotericin-b"]
updated: "2026-12-28"
---

## 機轉
- 經 cytosine permease 進入黴菌 → 轉成 5-FU → FdUMP（抑制 DNA）與 FUTP（抑制 RNA）。人類細胞無法轉換，所以有選擇性。
- 與 amphotericin B **協同**。

## 適應症
- **隱球菌腦膜炎**（併 amphotericin B）；著色芽生菌病（併 itraconazole）；fluconazole 抗藥念珠菌尿（單用）。
- 很少單用（易抗藥）。

## 給藥途徑與劑量
{{doses}}

- 吸收 > 90%，進入腦脊髓液好；經腎絲球過濾，t½ 3–4 小時，可被透析移除；**腎功能差時濃度快速上升**。

## 主要副作用
- **骨髓抑制**（貧血、白血球與血小板減少，最常見）；肝指數異常；毒性腸炎。
- 治療範圍窄：濃度高易中毒，濃度低易抗藥。

## 禁忌與注意
- 腎功能不全（特別是併用 amphotericin B）要調整並監測濃度。

## 重要交互作用
- Amphotericin B 等腎毒性藥物使其濃度上升。

## 監測
- 腎功能不全時定期測**血中濃度，目標峰濃度 30–80 mcg/mL**〔講義，BSMM〕，>100 易骨髓抑制；CBC、肝功能。

## 藥師重點
- 腎功能變化時重新計算劑量。
- **不可單獨用於隱球菌**（很快抗藥）；對球黴菌無效〔講義〕。
- 孕婦避免。

## 與課本差異
- 血中濃度：課本維持 50–100 mcg/mL〔Katzung Ch48 p.901〕；講義引 BSMM 指引，峰濃度 30–80 mcg/mL。

---
name: Valganciclovir
aliases: ["Valcyte"]
class: "Ganciclovir prodrug (L-valyl ester)"
classZh: "抗 CMV"
groups: ["抗疱疹與 CMV 藥"]
routes: ["PO"]
highAlert: true
doses:
  - { id: retinitis, label: "CMV 視網膜炎", route: "PO", start: "誘導 900 mg BID × 21 天", dose: "維持 900 mg QD", ref: "Katzung Ch49 p.915" }
  - { id: prophylaxis, label: "移植病人 CMV 預防", route: "PO", dose: "900 mg QD", note: "CrCl 40–59 用 450 mg QD；25–39 用 450 mg 隔日；10–24 用 450 mg 每週 2 次。腎功能正常者不要用 450 mg QD", ref: "2025 移植 CMV 國際共識" }
source:
  chapter: 49
  chapterTitle: "Antiviral Agents"
  pages: "915"
related: ["ganciclovir", "foscarnet"]
updated: "2026-12-22"
---

## 機轉
- 在腸壁與肝臟被酯酶水解成 ganciclovir，作用同 ganciclovir。

## 適應症
- **CMV 視網膜炎**（效果與 IV ganciclovir 相當）。
- 高風險實體器官與骨髓移植病人預防 CMV。
- 已取代口服 ganciclovir。

## 給藥途徑與劑量
{{doses}}

- 生體可用率 60%，**隨餐服用**。900 mg QD 的暴露量約等於 IV ganciclovir 5 mg/kg QD。
- 主要經腎排除 → **依腎功能減量**；透析約清除 50%。

## 主要副作用
- 同 ganciclovir：**骨髓抑制**為主。

## 監測
- CBC、腎功能。

## 藥師重點
- 隨餐吃；錠劑不可剝半或磨粉（細胞毒性）。<span class="verify">處理規範需查仿單</span>

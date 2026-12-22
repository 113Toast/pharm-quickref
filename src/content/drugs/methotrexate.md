---
name: Methotrexate
aliases: ["Trexall", "Otrexup"]
terms: ["MTX"]
class: "Antimetabolite / csDMARD"
classZh: "免疫抑制劑"
groups: ["類風濕性關節炎用藥（DMARD）", "發炎性腸道疾病用藥", "化療藥", "免疫抑制劑（移植與自體免疫）", "乾癬用藥"]
routes: ["PO", "SC", "IM"]
highAlert: true
doses:
  - { id: cd, label: "CD 維持", route: "SC／IM", dose: "25 mg/週", ref: "IBD 講義" }
  - { id: ra, label: "類風濕性關節炎", route: "PO", start: "能耐受就 15 mg 每週一次；否則 7.5 mg 起", dose: "6 週內加到至少 15 mg 每週一次，最多 25 mg 每週一次", note: "一定要併葉酸", ref: "2021 ACR、Katzung Ch36 p.688" }
  - { id: sle, label: "紅斑性狼瘡", route: "PO 或 SC", dose: "20–25 mg 每週一次，最多 25 mg/週", ref: "2025 ACR SLE 表 5" }
  - { id: psoriasis, label: "乾癬", route: "PO 或 SC", start: "7.5 mg 每週一次", dose: "15 mg 每週一次，最多 30 mg/週", note: "補 folic acid 1 mg/day，避開當天；腎功能差從 2.5–5 mg 起", ref: "AAFP 乾癬綜論 2023" }
source:
  chapter: 36
  chapterTitle: "Nonsteroidal Anti-Inflammatory Drugs, Disease-Modifying Antirheumatic Drugs, Nonopioid Analgesics, & Drugs Used in Gout"
  pages: "688–689"
related: ["sulfasalazine", "hydroxychloroquine", "trimethoprim-sulfamethoxazole"]
updated: "2026-12-22"
---

## 機轉
- 低劑量抑制 AICAR transformylase 與 thymidylate synthase → **細胞外 adenosine 累積**而抗發炎；抑制增生、促進凋亡。風濕劑量下對二氫葉酸還原酶影響小。
- 高劑量化療用途見 Ch54。

## 適應症
- **類風濕性關節炎**主要 csDMARD（減少新骨侵蝕）；乾癬、乾癬性關節炎、幼年型關節炎、血管炎、肌炎、硬皮症皮膚等。
- 克隆氏症維持。

## 給藥途徑與劑量
{{doses}}

- **每週一次**，不是每天！最多可到 30–35 mg/週但毒性增加。
- 口服吸收約 70%；以 polyglutamate 形式長時間留在細胞內。主要經尿排除（最多 30% 經膽汁）。

## 主要副作用
- 最常見：**噁心、口腔炎**。
- 白血球減少、貧血、腸胃潰瘍、掉髮。
- **肝指數上升**（劑量相關）。
- 補充 **葉酸或 leucovorin** 可減少口腔炎、腸胃與肝毒性（療效約降 10–18%）。

## 禁忌與注意
- **懷孕禁用**。
- 腎功能不全會蓄積。<span class="verify">腎功能劑量需查仿單</span>

## 重要交互作用
- **TMP-SMX**（抑制葉酸、減少排除）、NSAID、PPI 可能增加毒性。<span class="verify">書中此段未列，需查仿單</span>

## 監測
- CBC、肝功能、腎功能。

## 藥師重點
- **最重要：確認每週一次**，處方寫成每天是致命錯誤；衛教病人固定星期幾吃。
- 提醒葉酸補充的日子（通常避開吃 MTX 那天）。<span class="verify">需查證</span>

## 與課本差異
- **類風濕性關節炎起始量**：課本由 7.5 mg/週開始；2021 ACR 建議能耐受就從 15 mg/週開始，較低者 6 週內加到 15 mg/週〔Katzung Ch36 p.688〕。

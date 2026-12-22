---
name: Oseltamivir
aliases: ["Tamiflu", "Zanamivir", "Relenza"]
class: "Neuraminidase inhibitor"
classZh: "抗流感"
groups: ["流感與 RSV 用藥"]
routes: ["PO", "吸入"]
doses:
  - { id: treatment, label: "流感治療（48 小時內開始）", route: "PO", dose: "75 mg BID × 5 天", ref: "Katzung Ch49 p.940" }
  - { id: prophylaxis, label: "流感預防", route: "PO", dose: "75 mg QD", ref: "Katzung Ch49 p.940" }
  - { id: zanamivir, label: "Zanamivir 治療／預防", route: "吸入", dose: "治療 10 mg BID × 5 天；預防 10 mg QD", ref: "Katzung Ch49 p.940" }
source:
  chapter: 49
  chapterTitle: "Antiviral Agents"
  pages: "939–940"
related: []
updated: "2026-12-22"
---

## 機轉
- 唾液酸類似物，抑制 A、B 型流感病毒的**神經胺酸酶** → 新病毒無法從細胞釋出、互相黏在一起，阻止在呼吸道擴散。
- 病毒複製在發病後 24–72 小時達高峰 → **越早給越好**。

## 適應症
- 流感治療（48 小時內開始，症狀緩解約快 17 小時、減少排毒）與預防（每天一次，預防效果 70–90%）。

## 給藥途徑與劑量
{{doses}}

- Oseltamivir：前驅藥，肝酯酶活化；生體可用率約 80%，中耳與鼻竇濃度接近血中；t½ 6–10 小時，經腎排除 → **腎功能不全要減量**。
- Zanamivir：吸入，只有 10–20% 到肺。

## 主要副作用
- Oseltamivir：噁心、嘔吐、頭痛（**隨餐吃**可減少噁心）。<span class="verify">神經精神副作用書中此段截斷，需查仿單</span>
- Zanamivir：咳嗽、**支氣管痙攣**（有時嚴重）、肺功能暫時下降 → 氣喘、COPD 病人避免。

## 抗藥性
- 會出現但比例低且穩定（2019–2021 年 CDC 資料）；與 baloxavir 互不交叉。

## 監測
- 腎功能。

## 藥師重點
- 依 CrCl 調整劑量；隨餐服用減少噁心。

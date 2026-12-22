---
name: Lamotrigine
aliases: ["Lamictal"]
class: "Sodium channel–blocking antiseizure medication (phenyltriazine)"
classZh: "抗癲癇藥"
groups: ["抗癲癇藥", "情緒穩定劑"]
routes: ["PO"]
doses:
  - { id: titrate, label: "一般起始（未併 valproate）", route: "PO", start: "25 mg/day × 2 週 → 50 mg/day × 2 週", dose: "每 1–2 週加 50 mg/day，維持 225–375 mg/day 分 2 次", ref: "Katzung Ch24 p.442" }
  - { id: with-vpa, label: "併用 valproate", route: "PO", start: "12.5–25 mg QOD", dose: "每 2 週加 25–50 mg/day，維持 100–200 mg/day", ref: "Katzung Ch24 p.442" }
  - { id: bipolar, label: "雙極性疾患（未併 valproate）", route: "PO", start: "25 mg/day × 2 週 → 50 mg/day × 2 週", dose: "6 週加到 200 mg/day", note: "併 valproate 時起始與目標都減半", ref: "AAFP 雙極性綜論 2021" }
source:
  chapter: 24
  chapterTitle: "Antiseizure Medications"
  pages: "441–442"
related: ["valproic-acid", "carbamazepine", "levetiracetam"]
updated: "2026-12-22"
---

## 機轉
- 與 carbamazepine 類似的鈉通道阻斷；對失神發作的機轉不明。

## 適應症
- 局部發作（單用或併用）、原發全身性強直陣攣、Lennox-Gastaut 症候群。
- 失神：效果不如 ethosuximide、valproate，但**胎兒風險低於 valproate**，適合育齡女性。
- 雙極性疾患預防復發，也可改善癲癇病人的憂鬱。

## 給藥途徑與劑量
{{doses}}

- 吸收完全，線性動力學，經**葡萄醣醛酸化**代謝。t½ 約 24 小時；併酵素誘導劑降到 13–15 小時。
- 治療濃度未確立；< 10 mcg/mL 少見毒性。

## 主要副作用
- **致命性皮疹（SJS）**：加量太快或併 valproate 時風險升高。
- 頭暈、複視、運動失調等鈉通道阻斷類副作用；**可能失眠**而非嗜睡。
- 認知副作用比 carbamazepine、topiramate 少。
- 心臟：有傳導異常或心室心律不整病史者考慮心電圖監測；**Brugada 症候群禁用**。

## 禁忌與注意
- Brugada 症候群。

## 重要交互作用
- **Valproate 讓 lamotrigine t½ 延長 2–3 倍** → 起始劑量要減半以上。
- 酵素誘導劑（phenytoin、carbamazepine）加速代謝。

## 監測
- 皮疹（特別是前 8 週）。<span class="verify">時間範圍需查仿單</span>

## 藥師重點
- 中斷用藥一段時間後重新開始，要從頭慢慢加量。<span class="verify">需查仿單</span>
- 任何皮疹都要立即回診。

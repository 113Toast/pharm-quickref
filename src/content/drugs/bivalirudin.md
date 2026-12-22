---
name: Bivalirudin
class: "Direct thrombin inhibitor (parenteral)"
classZh: "抗凝血劑（直接凝血酶抑制劑）"
groups: ["抗凝血劑"]
routes: ["IV"]
highAlert: true
doses:
  - { id: hit, label: HIT, route: IV, dose: "0.15 mg/kg/h", ref: "陳佳玲老師 VTE 講義" }
  - { id: pci, label: "PCI", route: IV, start: "0.75 mg/kg 推注", dose: "1.75 mg/kg/h；STEMI 做完 PCI 後續用 2–4 小時（CrCl <30 用 1 mg/kg/h）", ref: "2025 ACC/AHA ACS" }
source:
  chapter: 34
  chapterTitle: "Drugs Used in Disorders of Coagulation"
  pages: "650"
related: ["argatroban", "heparin"]
updated: "2026-12-22"
---
## 機轉
- 合成的 hirudin 類似物，**可逆**結合凝血酶的活性位與受質辨識位 → 抑制游離與血栓上的凝血酶。
- 不需 antithrombin；t½ 約 25 分鐘，部分經腎、部分被蛋白酶分解。

## 適應症
- **PCI** 時的抗凝（可代替 heparin＋GP IIb/IIIa）。
- **HIT** 病人需要 PCI 或抗凝時。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- 出血（比 heparin＋GP IIb/IIIa 少）。

## 禁忌與注意
- 腎功能不全減量。
- **沒有專一解毒劑**；靠停藥後快速清除。

## 監測
- ACT（PCI 中）、aPTT。

## 藥師重點
- 由 bivalirudin 轉 warfarin 時 INR 會被高估，需依流程。<span class="verify">需查仿單</span>

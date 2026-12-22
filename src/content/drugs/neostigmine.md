---
name: Neostigmine
aliases: ["Cholinesterase inhibitor", "Carbamate", "Anticholinesterase", "Edrophonium"]
class: "Cholinesterase inhibitor (carbamate, quaternary)"
classZh: "膽鹼酯酶抑制劑"
groups: ["重症肌無力用藥（膽鹼酯酶抑制劑）", "神經肌肉阻斷劑與反轉劑"]
routes: ["IV", "SC", "PO"]
doses:
  - { id: "d1", label: "腸麻痺、膀胱無力", route: "SC", dose: "0.5–1 mg", ref: "Katzung Ch7 p.120–121, 123–124" }
  - { id: "d2", label: "同上可口服時", route: "PO", dose: "15 mg", ref: "Katzung Ch7 p.120–121, 123–124" }
  - { id: "d3", label: "逆轉肌肉鬆弛劑", route: "IV", dose: "書中未載，需查仿單（常併 glycopyrrolate 或 atropine）", ref: "Katzung Ch7 p.120–121, 123–124", verify: "需查仿單" }
  - { id: "d4", label: "Edrophonium 測試", route: "IV", dose: "2 mg，45 秒無反應再 8 mg", ref: "Katzung Ch7 p.120–121, 123–124" }
source:
  chapter: 7
  chapterTitle: "Cholinoceptor-Activating & Cholinesterase-Inhibiting Drugs"
  pages: "120–121, 123–124"
related: ["pyridostigmine", "physostigmine", "atropine", "glycopyrrolate"]
updated: "2026-12-22"
---

## 機轉
- 可逆抑制乙醯膽鹼酯酶（胺甲酸酯類）→ 乙醯膽鹼增加，作用於毒蕈鹼與菸鹼受體。
- **四級銨**：不入腦。作用 0.5–4 小時。

## 適應症
- **逆轉非去極化神經肌肉阻斷劑**（術後）。
- 重症肌無力（pyridostigmine 的替代，每 4 小時給一次）。
- 術後腸麻痺、膀胱無力。
- **Edrophonium**（作用 5–15 分鐘）：重症肌無力診斷，及區分肌無力危象與膽鹼危象。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- 毒蕈鹼過量：噁心、嘔吐、腹瀉、尿急、流涎、冒汗、皮膚血管擴張、**支氣管收縮**、心搏過緩（atropine 可拮抗）。
- 過量：菸鹼性**去極化阻斷 → 反而更無力**（膽鹼危象）。

## 禁忌與注意
- **機械性阻塞**（腸道或尿路）禁用：會增加壓力，可能逆流或穿孔。

## 重要交互作用
- 抗膽鹼藥可抵消毒蕈鹼副作用。
- 去極化肌肉鬆弛劑（succinylcholine）：作用可能延長。<span class="verify">書中本章未載，需查證</span>

## 監測
- 肌力、心跳、呼吸道分泌物。

## 藥師重點
- 逆轉肌肉鬆弛時通常同時給抗膽鹼藥避免心搏過緩。<span class="verify">需查證</span>

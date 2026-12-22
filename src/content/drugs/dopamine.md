---
name: Dopamine
aliases: ["Inotrope", "Vasopressor"]
class: "Dopamine receptor agonist (β/α at higher doses)"
classZh: "心衰竭用藥（強心劑）"
groups: ["升壓劑", "強心劑與心衰竭用藥"]
routes: ["IV"]
highAlert: true
doses:
  - { id: brady, label: "有症狀心搏過緩", route: "IV", dose: "5–20 mcg/kg/min", ref: "2025 AHA ACLS" }
  - { id: shock, label: "休克", route: "IV", dose: "5–10 mcg/kg/min 以 β1 為主；>10 以 α1 為主", note: "不再是第一線", ref: "休克講義" }
source:
  chapter: 13
  chapterTitle: "Drugs Used in Heart Failure"
  pages: "226, 231, 233"
related: ["dobutamine", "milrinone"]
updated: "2026-12-22"
---

## 機轉
- 活化 dopamine 受體（增加腎血流）；劑量較高時活化 β 與 α 受體 → 增加心肌收縮力與血壓。

## 適應症
- 急性失代償心衰竭，**需要提升血壓時**特別有用；休克。

## 給藥途徑與劑量
{{doses}}

- 只能 IV，作用時間數分鐘。

## 主要副作用
- 心律不整。

## 禁忌與注意
- 書中未載，需查仿單。

## 重要交互作用
- 與其他擬交感神經藥作用加成。

## 監測
- 血壓、心跳、ECG、尿量。<span class="verify">尿量為一般臨床監測，書中未明列</span>

## 藥師重點
- 外滲處理：書中未載，需查證。

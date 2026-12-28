---
name: Sotalol
class: "Class 2 + Class 3 antiarrhythmic"
classZh: "抗心律不整藥"
groups: ["抗心律不整藥"]
routes: ["PO"]
highAlert: true
doses:
  - { id: af, label: "AF 維持竇性節律", route: "PO", start: "80 mg BID", dose: "每 3 天加 80 mg/day，多數 120 mg BID，最多 320 mg/day", note: "CrCl 40–59：改 QD；CrCl <40：禁用；QTc 需 <500 ms 才可加量", ref: "FDA 仿單" }
  - { id: vt, label: "心室性心律不整", route: "PO", start: "80 mg BID", dose: "160–320 mg/day，分 2 次", note: "CrCl 30–59：q24h；10–29：q36–48h；<10：個別調整", ref: "FDA 仿單" }
source:
  chapter: 14
  chapterTitle: "Agents Used in Cardiac Arrhythmias"
  pages: "251–252"
related: ["dofetilide", "amiodarone"]
updated: "2026-12-28"
---

## 機轉
- 外消旋混合物：**l-isomer** 有非選擇性 β 阻斷（第二類）；d、l 兩者都延長動作電位（第三類）。
- β 阻斷在比延長動作電位更低的劑量就達最大。

## 適應症
- 危及生命的心室性心律不整。
- 心房顫動維持竇性節律。
- 兒童的心室上與心室性心律不整。

## 給藥途徑與劑量
{{doses}}

- PO，生體可用率近 100%；不經肝代謝、不與蛋白結合；以原型**由腎排除**，t½ 約 12 小時。

## 主要副作用
- **Torsades de pointes**（劑量相關，最高建議劑量時接近 6%）。
- 明顯心衰竭病人左心功能可能更差。
- β 阻斷的一般副作用（見 β-blocker 相關頁）。

## 禁忌與注意
- 心衰竭、QT 延長、低血鉀時要小心。<span class="verify">完整禁忌需查仿單</span>
- 會降低去顫閾值。

## 重要交互作用
- 藥動單純，直接交互作用少；但與其他 QT 延長藥併用會增加 torsades 風險（如 macrolide、fluoroquinolone）。

## 監測
- **QTc**、心跳、腎功能、血鉀與血鎂。

## 藥師重點
- 腎排除為主：腎功能變差時要主動檢查劑量。

## 與課本差異
- 課本未載劑量〔Katzung Ch14 p.251〕；依仿單補上。
- 心室性心律不整：ESC 2022 列 160–640 mg/day〔ALS 講義〕；現依仿單 160–320 mg/day，更高劑量只用於難治且評估過風險的病人。

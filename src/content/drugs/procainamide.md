---
name: Procainamide
aliases: ["Class Ia antiarrhythmic", "NAPA"]
class: "Class 1A antiarrhythmic"
classZh: "抗心律不整藥"
groups: ["抗心律不整藥"]
routes: ["IV", "IM"]
highAlert: true
doses:
  - { id: af, label: "AF 轉律", route: "IV", start: "1 g 輸注 30 分鐘", dose: "2 mg/min × 1 小時", ref: "2023 ACC/AHA AF" }
  - { id: vt, label: "心室性心律不整", route: "IV", start: "負荷最多 12 mg/kg，速率 ≤0.3 mg/kg/min", dose: "維持 2–5 mg/min", ref: "Katzung Ch14 p.245–247" }
  - { id: vt-erc, label: "有脈搏的寬 QRS 心搏過速、預激性 AF", route: "IV", dose: "10–15 mg/kg 輸注 20 分鐘，最多 1 g", ref: "ERC 2025（ALS 講義）" }
source:
  chapter: 14
  chapterTitle: "Agents Used in Cardiac Arrhythmias"
  pages: "245–247"
related: ["lidocaine", "amiodarone"]
updated: "2026-12-28"
---

## 機轉
- 阻斷鈉通道 → 動作電位上升變慢、傳導變慢、**QRS 變寬**。
- 非特異性阻斷鉀通道 → 動作電位延長（第三類作用）。
- 代謝物 **NAPA** 有第三類作用。

## 適應症
- 對多數心房與心室性心律不整有效；在加護病房治療急性心肌梗塞相關的持續性心室性心律不整，是 lidocaine 或 amiodarone 之後的第二、三線（課本說法）。
- **穩定、原因不明的寬 QRS 心搏過速**：ERC 2025 與 ESC 2022 把 procainamide 排在 amiodarone 前面；PROCAMIO 試驗的重大心臟事件較少〔ALS 講義〕。心跳停止中不建議使用。

## 給藥途徑與劑量
{{doses}}

- 美國目前只有 IV 劑型。t½ 3–4 小時；肝代謝成 NAPA 與腎排除各約一半；NAPA 由腎排除。
- **腎衰竭與心衰竭要減量**。

## 主要副作用
- QT 延長、**torsades de pointes**、傳導過度變慢、新的心律不整。
- 神經節阻斷 → 低血壓（IV 給太快或左心功能差時）。
- **類狼瘡症候群**：長期使用約 1/3 出現（關節痛、關節炎，可能有肋膜炎、心包膜炎），停藥可恢復；ANA 上升幾乎人人有，無症狀時不必停藥。
- 噁心、腹瀉（約 10%）、皮疹、發燒、肝炎（< 5%）、**顆粒性白血球缺乏（約 0.2%）**。

## 禁忌與注意
- 腎功能不全者 NAPA 蓄積易引起 torsades；快速乙醯化者 NAPA 也較高。
- 嚴重左心室功能不良合併低血壓、**Brugada 症候群**：不要用〔ALS 講義〕。

## 重要交互作用
- 與其他 QT 延長藥併用（如 fluoroquinolone，Ch46 p.883）。

## 監測
- **Procainamide 與 NAPA 血中濃度**（循環或腎功能不全時特別重要）：procainamide > 8 mcg/mL 或 NAPA > 20 mcg/mL 時毒性風險上升。
- ECG（QRS、QT）、血壓、CBC。

## 藥師重點
- 兩個濃度都要看：NAPA 半衰期較長、累積較慢。

## 與課本差異
- ESC 2022 藥物表另列分次給法：100 mg，每 5 分鐘可重複，最多 500–750 mg，再 2–6 mg/min〔ALS 講義〕。

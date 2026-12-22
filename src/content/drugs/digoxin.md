---
name: Digoxin
aliases: ["Digitalis", "Cardiac glycoside", "強心配醣體"]
class: "Cardiac glycoside (Na+/K+-ATPase inhibitor)"
classZh: "心衰竭用藥（強心劑）"
groups: ["強心劑與心衰竭用藥", "抗心律不整藥"]
routes: ["PO", "IV"]
highAlert: true
doses:
  - { id: hf, label: "HFrEF（GDMT 下仍有症狀）", route: "PO", dose: "0.125–0.25 mg/day", note: "濃度目標 0.5–0.9 ng/mL（服藥後 6–12 小時抽血）；腎功能差或年長者用低劑量", ref: "2022 AHA/ACC/HFSA" }
  - { id: af, label: "AF 長期速率控制", route: "PO", dose: "0.0625–0.25 mg QD", note: "濃度 >1.2 ng/mL 死亡率上升", ref: "2023 ACC/AHA AF" }
  - { id: af-iv, label: "AF 急性速率控制", route: "IV", start: "0.25–0.5 mg 慢推", dose: "每 6 小時再給 0.25 mg，24 小時最多 1.5 mg", ref: "2023 ACC/AHA AF" }
  - { id: book1, label: "慢速給足（症狀輕微時建議）", route: "PO", dose: "0.125–0.25 mg/day", note: "與快速法一樣有效且較安全", ref: "Katzung Ch13 p.224–226, 230, 232" }
  - { id: book2, label: "快速給足", route: "PO", dose: "0.5–0.75 mg q8h × 3 劑，之後 0.125–0.25 mg/day", ref: "Katzung Ch13 p.224–226, 230, 232" }
source:
  chapter: 13
  chapterTitle: "Drugs Used in Heart Failure"
  pages: "224–226, 230, 232"
related: ["digoxin-immune-fab", "amiodarone", "furosemide", "spironolactone"]
updated: "2026-12-22"
---

## 機轉
- 抑制心肌 **Na⁺/K⁺-ATPase** → 細胞內 Na⁺ 上升 → Na⁺/Ca²⁺ 交換器排鈣減少 → 收縮期鈣增加 → **正性肌力**。
- 治療劑量有心臟副交感作用：竇房結變慢、**房室結傳導變慢**（ECG：PR 延長、QT 縮短）。
- 中毒時細胞內鈣過載產生延遲後去極化（DAD），引起異位節律。

## 適應症
- 有症狀的慢性心衰竭，**特別是合併心房顫動**；通常在利尿劑與 ACEI 仍無法控制症狀時才加。
- 心房顫動或撲動的心室速率控制。
- 可減少住院，但**未證實降低死亡率**。

## 給藥途徑與劑量
{{doses}}

- 口服吸收 65–80%；約 2/3 以原型由腎排除，清除率與 CrCl 成正比；腎功能正常時 t½ 36–40 小時。
- 腎功能不全需調整劑量（書中引用調整公式與 nomogram）。<span class="verify">院內實際調整方式需查證</span>

## 主要副作用
- **腸胃道**（最常見的心外毒性）：厭食、噁心、嘔吐、腹瀉。
- **中樞**：定向感障礙、幻覺（老人較多）、**視覺異常（色覺改變）**。
- **心律不整**：交界性節律、PVC、二聯律、VT、二度房室阻斷；幾乎可引起任何心律不整。
- 少見：男性女乳症。

## 禁忌與注意
> **WPW 症候群合併心房顫動禁用**（Ch13 p.230）。
- 毛地黃中毒引起的心律不整，電擊整流可能使其惡化，只保留給 VF。

## 重要交互作用
- **低血鉀**：增加毒性（K⁺ 與 digoxin 競爭結合 Na⁺/K⁺-ATPase）；高血鉀則降低作用。
- **高血鈣**增加心律不整風險；**鎂**作用與鈣相反，低血鎂也要矯正。
- 排鉀利尿劑（環利尿劑、thiazide）造成低血鉀，合用時特別危險（Ch13 p.229）。
- **Amiodarone** 會升高 digoxin 濃度（Ch14 p.251）。
- **Erythromycin** 增加口服 digoxin 生體可用率（Ch44 p.860）。

## 監測
- 血中濃度：一般目標 **≤ 1 ng/mL**；書中指出 < 0.9 ng/mL 死亡率較低，> 1.5 ng/mL 死亡率上升。心房顫動病人可能需要較高濃度。
- 血鉀、血鎂、血鈣、腎功能、ECG、心跳。
- 抽血時間點：書中未載，需查證。

## 藥師重點
- 治療窗窄，中毒常出現在療效之前；有噁心、視覺改變要先想到 digoxin 中毒。
- 嚴重中毒時血鉀通常已經偏高；處理：暫時性心律調節器 + **digoxin immune fab**。
- 輕微中毒（視覺或腸胃症狀）通常降低劑量即可。

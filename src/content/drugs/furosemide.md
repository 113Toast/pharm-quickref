---
name: Furosemide
aliases: ["Loop diuretic"]
class: "Loop diuretic"
classZh: "環利尿劑"
groups: ["利尿劑"]
routes: ["PO", "IV"]
doses:
  - { id: ascites, label: "肝硬化腹水", route: "PO", start: "40 mg QD", dose: "與 spironolactone 同比例增加，最多 160 mg/day", ref: "2021 AASLD" }
  - { id: htn, label: "高血壓", route: "PO", dose: "20–80 mg/day，分 2 次", ref: "2025 AHA/ACC" }
  - { id: hf, label: "心衰竭水腫", route: "PO", start: "20–40 mg QD 或 BID", dose: "每日最多 600 mg", ref: "2022 VA 心衰竭速查" }
  - { id: adhf, label: "急性失代償（住院）", route: "IV", dose: "原本口服日劑量的 1–2.5 倍", ref: "2022 AHA/ACC/HFSA", verify: "需查證" }
  - { id: equiv, label: "等效口服劑量", route: "PO", dose: "20 mg", ref: "Katzung Ch15 表 15–5" }
source:
  chapter: 15
  chapterTitle: "Diuretic Agents"
  pages: "269–271, 278"
related: ["bumetanide", "torsemide", "hydrochlorothiazide", "metolazone"]
updated: "2026-12-22"
---

## 機轉
- 抑制亨利氏環上升支粗段（TAL）的 Na⁺/K⁺/2Cl⁻ 共同轉運蛋白（NKCC2），利尿效力最強的一類。
- 從管腔側作用，需先經近端小管分泌進入管腔 → 效果與「分泌進管腔的量」相關。

## 適應症
- 急性肺水腫、心衰竭等水腫狀態（心衰竭水腫首選環利尿劑）。
- 腎功能不全合併高血壓或水分過多。
- 高血鈣、高血鉀（輔助）、急性腎衰竭（可增加尿量但無法縮短病程）、溴／氟／碘中毒。

## 給藥途徑與劑量
{{doses}}

- 口服 BA 差異大，等效換算只能當起點。
- 作用 2–3 小時；主要經腎排除，半衰期隨腎功能延長。

## 主要副作用
- **低血鉀代謝性鹼中毒**（常見，與利尿量相關）；低血鎂（長期）；高尿酸、誘發痛風（低血容時）。
- 脫水；低血鈉比 thiazide 少見。
- **耳毒性**（劑量相關、多可逆）：腎功能差或併用 aminoglycoside 等耳毒性藥物時較常見。
- 磺胺類過敏樣反應：皮疹、嗜酸性球增多、間質性腎炎；罕見 DRESS。
- 尿鈣增加 → 輕度低血鈣；長期使用可能加重心衰竭病人的 thiamine 缺乏。

## 禁忌與注意
- 肝硬化、臨界腎衰竭、心衰竭病人過度利尿很危險。
- 與其他磺胺類的交叉過敏非常罕見。

## 重要交互作用
- **NSAIDs、probenecid**：競爭近端小管分泌 → 利尿效果下降。
- **Aminoglycosides** 等耳毒性藥：耳毒性增加。
- Digoxin：利尿劑造成的低血鉀會加重 digitalis 毒性（p.278）。

## 監測
- 尿量、體重、血壓；Na、K、Mg、SCr、尿酸；聽力（高劑量或腎差時）。

## 藥師重點
- 書中提到一研究：開始用環利尿劑時補鉀（不論血鉀值）可能改善存活。<span class="verify">臨床做法需查證</span>
- 高血鉀治療時，若病人低血容或血容正常，要搭配生理食鹽水。

## 與課本差異
- 課本一般劑量為 20–80 mg/day，單次或分 2 次；急性肺水腫的 IV 劑量未載〔Katzung Ch15 p.269〕。

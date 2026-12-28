---
name: Epinephrine
aliases: ["Adrenaline", "腎上腺素", "EpiPen", "Bosmin"]
class: "α and β adrenoceptor agonist (catecholamine)"
classZh: "擬交感藥（升壓劑）"
groups: ["升壓劑", "過敏性休克與血管性水腫用藥"]
routes: ["IM", "IV", "SC", "局部"]
doses:
  - { id: arrest, label: "心搏停止", route: "IV", dose: "1 mg q3–5 min", note: "推完用約 20 mL 輸液沖入；高劑量 5–10 mg 沒有好處", ref: "2025 AHA ACLS、ERC 2025" }
  - { id: brady, label: "有症狀心搏過緩", route: "IV", dose: "2–10 mcg/min", ref: "2025 AHA ACLS" }
  - { id: shock, label: "休克", route: "IV", dose: "0.01–0.05 mcg/kg/min 以 β 為主", ref: "休克講義" }
  - { id: "d2", label: "心血管功能差", route: "IV", dose: "部分病人需要；劑量需查指引", ref: "Katzung Ch9 p.153–154, 157" }
  - { id: anaphylaxis, label: "過敏性休克（1 mg/mL）", route: "IM 大腿外側", dose: "0.01 mg/kg，兒童最多 0.3 mg、成人最多 0.5 mg，每 5 分鐘可重複", note: "英國指引：成人與 >12 歲直接用 0.5 mg", ref: "2023 AAAAI/ACAAI" }
  - { id: autoinjector, label: "過敏性休克自動注射筆", route: "IM 大腿外側", dose: "15–30 kg 用 0.15 mg；≥30 kg 用 0.3 mg", note: "專家意見：25 kg 起可用 0.3 mg", ref: "2023 AAAAI/ACAAI" }
  - { id: anaphylaxis-iv, label: "過敏性休克，兩次 IM 仍無效", route: "IV 輸注", dose: "1 mg 加入 NS 100 mL，0.5–1 mL/kg/h，依反應調整", note: "約 0.08–0.17 mcg/kg/min；要有經驗者並全程監測", ref: "2021 RCUK" }
  - { id: arrest-art, label: "心搏停止，已有動脈導管監測", route: "IV", dose: "50–100 mcg 小劑量遞增，取代 1 mg 推注", note: "累計 1 mg 仍無反應：確認沒有外滲，改回 1 mg 每 3–5 分鐘", ref: "ERC 2025（ALS 講義）" }
highAlert: true
source:
  chapter: 9
  chapterTitle: "Adrenoceptor Agonists & Sympathomimetic Drugs"
  pages: "153–154, 157"
related: ["norepinephrine", "phenylephrine", "dobutamine"]
updated: "2026-12-28"
---

## 機轉
- 活化 **α、β1、β2** 受體：強力血管收縮與心臟興奮；β2 使骨骼肌血管擴張（舒張壓可能下降）、支氣管擴張。

## 適應症
- **過敏性休克首選**（支氣管痙攣、黏膜充血、血管性水腫、嚴重低血壓）。
- **心跳停止急救**（提高恢復自發循環的機會）。
- 局部止血；加在局部麻醉藥中延長作用（1:100,000 或 1:200,000）。

## 給藥途徑與劑量
{{doses}}

- 低血壓時皮膚血流不穩定，**SC 吸收不可靠**，所以選 IM。

## 主要副作用
- 心搏過速、心律不整、高血壓、心肌缺血。<span class="verify">書中本章未列成清單</span>

## 禁忌與注意
- 過敏性休克沒有絕對禁忌。<span class="verify">需查指引</span>
- 指頭、鼻、耳的局部麻醉加 epinephrine：過去不建議，新研究顯示小心使用可行。

## 重要交互作用
- 非選擇性 β 阻斷劑：α 作用無對抗 → 血壓劇升。<span class="verify">書中本章未明列</span>

## 監測
- 血壓、心跳、心電圖。

## 藥師重點
- 過敏高風險病人應隨身攜帶**自動注射筆**，並教會使用。
- 1:1000 = 1 mg/mL，1:10,000 = 0.1 mg/mL：濃度標示是給藥錯誤常見來源。<span class="verify">換算為一般知識</span>

## 與課本差異
- **過敏性休克**：課本寫成人 0.3–0.5 mg IM；2023 實務參數改寫為每公斤 0.01 mg、成人最多 0.5 mg，英國 2021 指引成人直接用 0.5 mg〔Katzung Ch9 p.153–157〕。

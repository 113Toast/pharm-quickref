---
name: Acetylcysteine
terms: ["N-acetylcysteine", "NAC"]
class: "Antidote (glutathione precursor) / mucolytic"
classZh: "解毒劑／化痰"
groups: ["解毒劑", "咳嗽、化痰與鼻塞用藥"]
routes: ["IV", "PO", "Inhalation"]
doses:
  - { id: iv, label: "Acetaminophen 中毒，21 小時方案", route: "IV", start: "150 mg/kg 輸注 60 分鐘", dose: "再 50 mg/kg 輸注 4 小時 → 100 mg/kg 輸注 16 小時", note: "體重以 100 kg 為上限計算（15 g → 5 g → 10 g）", ref: "FDA 仿單" }
  - { id: po, label: "Acetaminophen 中毒", route: "PO", start: "140 mg/kg", dose: "70 mg/kg q4h × 17 次", note: "1 小時內吐掉要重給", ref: "UCSF Hospital Handbook" }
source:
  chapter: 58
  chapterTitle: "Management of the Poisoned Patient"
  pages: "1103"
related: ["acetaminophen"]
updated: "2026-12-22"
---
## 機轉
- 提供 cysteine 補充**肝臟 glutathione**，結合 acetaminophen 的毒性代謝物 **NAPQI**；也可能直接還原 NAPQI。
- 吸入劑型打斷痰液中的雙硫鍵 → 化痰。

## 適應症
- **Acetaminophen 過量**：依攝入後時間與血中濃度（Rumack-Matthew 列線圖）決定；**8 小時內開始**幾乎可完全預防肝損傷，晚來也仍有益。
- 化痰（吸入）；顯影劑腎病變預防證據不足。

## 給藥途徑與劑量
{{doses}}

## 主要副作用
- IV：**類過敏反應**（潮紅、皮疹、支氣管痙攣、低血壓），多在負荷劑量時，減慢速率或給抗組織胺後通常可繼續。
- 口服：噁心嘔吐（硫磺味）。

## 禁忌與注意
- 類過敏反應**不是**停用的理由，處理後繼續。

## 監測
- AST/ALT、INR、acetaminophen 濃度、腎功能，決定療程是否延長。

## 藥師重點
- 多段 IV 方案容易配錯，計算體重與每袋濃度要雙人核對。

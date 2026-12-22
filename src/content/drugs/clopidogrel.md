---
name: Clopidogrel
aliases: ["P2Y12 inhibitor", "Thienopyridine"]
class: "P2Y12 receptor antagonist (thienopyridine)"
classZh: "抗血小板藥（P2Y12 抑制劑）"
groups: ["抗血小板藥"]
routes: ["PO"]
doses:
  - { id: stroke-load, label: "中風 DAPT", route: "PO", start: "負荷 300–600 mg", dose: "75 mg QD", ref: "腦中風講義" }
  - { id: stroke-prev, label: "中風次級預防", route: "PO", dose: "75 mg QD", ref: "腦中風講義" }
  - { id: mi-pad, label: "近期 MI、PAD", route: "PO", dose: "75 mg QD", ref: "Katzung Ch34 p.652" }
  - { id: acs, label: "急性冠心症，合併 aspirin", route: "PO", start: "負荷 300 或 600 mg", dose: "75 mg QD", note: "PCI 前後常用 600 mg", ref: "2025 ACC/AHA ACS" }
  - { id: acs-lysis, label: "STEMI 打血栓溶解劑時", route: "PO", start: "≤75 歲負荷 300 mg；>75 歲不給負荷，直接 75 mg", dose: "75 mg QD", ref: "2025 ACC/AHA ACS" }
source:
  chapter: 34
  chapterTitle: "Drugs Used in Disorders of Coagulation"
  pages: "652"
related: ["aspirin"]
updated: "2026-12-22"
---

## 機轉
- 前驅藥，經 **CYP2C19** 活化，**不可逆**阻斷血小板 ADP P2Y12 受體。
- 抗血小板作用持續 7–10 天（血小板壽命）。

## 適應症
- 不穩定型心絞痛、NSTEMI（合併 aspirin）、STEMI。
- 近期心肌梗塞、中風、周邊動脈疾病。
- 冠狀動脈支架後預防支架血栓（P2Y12 抑制劑為標準治療）。

## 給藥途徑與劑量
{{doses}}

- 300 mg 負荷後 5 小時內抑制約 80% 血小板活性。

## 主要副作用
- 出血；罕見嗜中性球低下、TTP（血栓性血小板減少紫斑症）。

## 禁忌與注意
- **CYP2C19 弱代謝者**活化不足、心血管事件風險增加；FDA 建議可考慮基因檢測，弱代謝者考慮其他藥。

## 重要交互作用
- **抑制 CYP2C19 的藥（如 omeprazole）**：降低活化，需謹慎併用。

## 監測
- 出血跡象、CBC（罕見 TTP）。

## 藥師重點
- 同類 prasugrel：60 mg 負荷、10 mg/day；有 TIA 或中風病史者**禁用**（出血風險）。
- 看到 clopidogrel + omeprazole，評估是否換其他胃藥。<span class="verify">替代 PPI 選擇需查證</span>

## 與課本差異
- **急性冠心症負荷劑量**：課本寫 NSTEMI 負荷 300 mg、STEMI 直接 75 mg/day；2025 ACC/AHA 為 300 或 600 mg，只有用血栓溶解劑且 >75 歲者不給負荷〔Katzung Ch34 p.652〕。

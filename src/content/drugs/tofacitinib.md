---
name: Tofacitinib
aliases: ["Xeljanz", "Upadacitinib", "Rinvoq"]
class: "Janus kinase (JAK) inhibitor"
classZh: "免疫抑制劑"
groups: ["類風濕性關節炎用藥（DMARD）", "發炎性腸道疾病用藥"]
routes: ["PO"]
doses:
  - { id: uc-induction, label: "UC 誘導", route: "PO", dose: "10 mg BID × 8 週", ref: "Katzung Ch62 p.1178" }
  - { id: uc-maint, label: "UC 維持", route: "PO", dose: "5–10 mg BID", ref: "Katzung Ch62 p.1178" }
  - { id: upadacitinib, label: "Upadacitinib（UC）", route: "PO", start: "45 mg QD × 8 週", dose: "維持 15 mg QD", ref: "Katzung Ch62 p.1178" }
  - { id: ra, label: "類風濕性關節炎", route: "PO", dose: "5 mg BID", note: "不要用 10 mg BID", ref: "Katzung Ch36 p.687" }
  - { id: upa-ra, label: "Upadacitinib（類風濕）", route: "PO", dose: "15 mg QD", ref: "Katzung Ch36 p.687" }
source:
  chapter: 62
  chapterTitle: "Drugs Used in the Treatment of Gastrointestinal Diseases"
  pages: "1178"
related: ["infliximab", "vedolizumab"]
updated: "2026-12-22"
---

## 機轉
- 抑制 **JAK**（tofacitinib 主要 JAK1、JAK3；upadacitinib 選擇性 JAK1）→ 阻斷 JAK-STAT 訊息，減少調控淋巴球的介白素。

## 適應症
- 中重度潰瘍性結腸炎：anti-TNF 無效或不能耐受；類風濕性關節炎等（見 Ch36）。

## 給藥途徑與劑量
{{doses}}

- 小分子口服，吸收快，t½ 約 3 小時；腎排除加肝臟 CYP3A4 代謝 → **腎或肝功能不全要減量**，注意 CYP3A4 交互作用。

## 主要副作用
- 感染（上呼吸道、泌尿道、嚴重感染、結核再活化）。
- **帶狀皰疹風險約 4 倍** → 可考慮開始前 3–4 週接種非活性重組疫苗（Shingrix）。
- 總膽固醇上升（HDL、LDL 都升）→ 開始後 8 週驗血脂。
- **FDA 加框警語**：心肌梗塞、中風等心血管事件、**血栓**、惡性腫瘤、死亡風險增加。

## 重要交互作用
- CYP3A4 抑制劑或誘導劑影響濃度。

## 監測
- 血脂、CBC、肝功能、感染、血栓徵象。

## 藥師重點
- 高齡、心血管或血栓高風險者要特別評估。

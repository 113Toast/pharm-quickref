---
name: Lidocaine
aliases: ["Lignocaine", "Class Ib antiarrhythmic"]
class: "Class 1B antiarrhythmic"
classZh: "抗心律不整藥"
groups: ["抗心律不整藥", "局部麻醉劑"]
routes: ["IV"]
highAlert: true
doses:
  - { id: arrest, label: "VF／無脈 VT，電擊無效", route: "IV", start: "1–1.5 mg/kg", dose: "第二劑 0.5–0.75 mg/kg", ref: "2025 AHA ACLS" }
  - { id: vt, label: "心室性心律不整", route: "IV", start: "負荷 150–200 mg，約 15 分鐘內給完", dose: "維持 2–4 mg/min", ref: "Katzung Ch14 p.248–249" }
  - { id: arrest-erc, label: "VF／無脈 VT，amiodarone 的替代", route: "IV", start: "第 3 次電擊後 100 mg", dose: "第 5 次電擊後再給 50 mg", ref: "ERC 2025（ALS 講義）" }
  - { id: vt-esc, label: "穩定的 VT、ACS 反覆 VT／VF", route: "IV", start: "50–200 mg 推注", dose: "2–4 mg/min 輸注", note: "休克、肝血流下降時減量", ref: "ESC 2022（ALS 講義）" }
source:
  chapter: 14
  chapterTitle: "Agents Used in Cardiac Arrhythmias"
  pages: "248–249"
related: ["mexiletine", "amiodarone", "procainamide"]
updated: "2026-12-28"
---

## 機轉
- 快速結合與解離活化態及不活化態鈉通道；正常組織在舒張期就恢復，**選擇性抑制去極化（缺血）組織**。
- 對正常竇性節律的 ECG 影響很小。

## 適應症
- 急性缺血時**終止 VT、電擊後預防 VF** 的首選。
- 不建議急性心肌梗塞時常規預防性使用（可能增加死亡率）。

## 給藥途徑與劑量
{{doses}}

- 目標血中濃度 **2–6 mcg/mL**；首渡效應大，口服只有 3% 進入血中，所以只能注射。t½ 1–2 小時。
- **心衰竭**：分布體積與清除率都下降 → 負荷與維持劑量都要減。
- **肝病**：清除率大降、t½ 可延長 3 倍以上 → 維持劑量減少，負荷劑量可照常。
- 輸注超過 24 小時清除率下降，濃度會上升。腎病影響不大。

## 主要副作用
- 最常見為**神經症狀**：感覺異常、顫抖、噁心、頭暈、聽覺障礙、口齒不清、**抽搐**（老人或推太快時較多；抽搐可用 IV diazepam）。
- 是較不具心毒性的鈉通道阻斷劑；大劑量合併心衰竭時可能低血壓。

## 禁忌與注意
- 濃度 > 9 mcg/mL 時毒性明顯。
- 高血鉀時抗心律不整效果較強〔ALS 講義〕。

## 重要交互作用
- 降低肝血流的藥（**propranolol、cimetidine**）會減少 lidocaine 清除。

## 監測
- **血中濃度**（調整輸注速率很有用）、神經症狀、ECG、血壓。

## 藥師重點
- 急性病人 α1-acid glycoprotein 上升會結合 lidocaine，有些病人需要（也能耐受）較高總濃度。

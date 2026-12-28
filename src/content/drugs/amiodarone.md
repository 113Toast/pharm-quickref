---
name: Amiodarone
aliases: ["Class III antiarrhythmic", "第三類抗心律不整藥"]
class: "Class 3 antiarrhythmic (multichannel blocker)"
classZh: "抗心律不整藥"
groups: ["抗心律不整藥"]
routes: ["PO", "IV"]
highAlert: true
doses:
  - { id: af-load, label: "AF 口服負荷", route: "PO", dose: "分次給，2–4 週內累積 6–10 g", note: "可併計靜脈劑量", ref: "2023 ACC/AHA AF" }
  - { id: af, label: "AF 維持", route: "PO", dose: "100–200 mg QD", ref: "2023 ACC/AHA AF" }
  - { id: af-rate, label: "AF 急性速率控制", route: "IV", start: "150–300 mg 輸注 1 小時", dose: "10–50 mg/h，輸注 24 小時", ref: "2023 ACC/AHA AF" }
  - { id: af-cv, label: "AF 藥物轉律", route: "IV", start: "5–7 mg/kg 或 300 mg", dose: "24 小時輸注 1200–3000 mg", ref: "2023 ACC/AHA AF" }
  - { id: vt, label: "危及生命的心室性心律不整", route: "PO", start: "800–1600 mg/day × 1–3 週", dose: "600–800 mg/day × 1 個月，之後約 400 mg/day", ref: "FDA 仿單" }
  - { id: vt-iv, label: "反覆 VF／不穩定 VT", route: "IV", start: "150 mg 輸注 10 分鐘", dose: "1 mg/min × 6 小時，再 0.5 mg/min", ref: "FDA 仿單" }
  - { id: arrest, label: "VF／無脈 VT，電擊無效", route: "IV", start: "300 mg 推注", dose: "第二劑 150 mg", note: "ERC：第 3 次電擊後給第一劑，第 5 次後給第二劑", ref: "2025 AHA ACLS、ERC 2025" }
  - { id: vt-erc, label: "有脈搏的 VT（穩定，或電擊 3 次無效）", route: "IV", start: "300 mg 輸注 10–60 分鐘；不穩定時 10–20 分鐘", dose: "之後 900 mg/24 h", ref: "ERC 2025（ALS 講義）" }
  - { id: va-esc, label: "心室性心律不整長期輔助", route: "PO", start: "600–1200 mg/day × 8–10 天", dose: "200–400 mg/day", ref: "ESC 2022（ALS 講義）" }
source:
  chapter: 14
  chapterTitle: "Agents Used in Cardiac Arrhythmias"
  pages: "250–251"
related: ["dronedarone", "sotalol", "digoxin", "warfarin", "lidocaine"]
updated: "2026-12-28"
---

## 機轉
- 主要阻斷 **IKr**（長期也阻斷 IKs）→ 動作電位與 QT 延長，且**沒有逆向使用依賴性**。
- 同時阻斷不活化態鈉通道，並有弱 β 阻斷與鈣通道阻斷作用 → 四類作用都有，心跳與房室傳導變慢。
- 雖然 QT 明顯延長，torsades 發生率低。

## 適應症
- 嚴重心室性心律不整（美國核准 PO 與 IV）；預防 VT 復發。
- **心房顫動**維持竇性節律最常用的藥（低劑量 100–200 mg/day 有效）。
- AF 合併快心室反應**且有心衰竭**時，IV amiodarone 可控制心室速率（此時 CCB 常耐受不佳）。
- 有 ICD 的病人可作輔助，減少電擊次數（會提高節律與去顫閾值，需重新測試裝置）。

## 給藥途徑與劑量
{{doses}}

- 生體可用率 35–65%，CYP3A4 代謝，活性代謝物 desethylamiodarone。
- t½ 複雜：快相 3–10 天、慢相數週；停藥後作用持續 1–3 個月，組織中可測到達 1 年。
- IV 給藥 QT 延長較輕，但**心搏過緩與房室阻斷**較明顯。

## 主要副作用
- **肺毒性**（最重要，劑量相關）：即使 ≤ 200 mg/day，約 1% 可發生致命性肺纖維化。
- **肝**：肝功能異常、過敏性肝炎。
- **甲狀腺**：阻斷 T4 → T3 轉換，且含大量碘 → 甲狀腺低下或亢進。Type 1 甲亢用 thionamide；Type 2（破壞性甲狀腺炎）用 prednisolone。
- **皮膚**：光敏感、日曬部位灰藍色變色。
- **眼**：幾乎所有人有角膜微沉積（通常無症狀）；少數視野光暈；罕見視神經炎甚至失明。
- 心搏過緩、房室阻斷（原有竇房或房室結疾病者）。
- 周邊血管擴張（IV 明顯）。

## 禁忌與注意
- 原有竇房結或房室結疾病者需注意心搏過緩與阻斷。
- 出現任何新症狀（包括心律不整惡化）都要重新評估是否與 amiodarone 有關。
- **預激性 AF（AF 合併 WPW）不要用**〔ERC 2025，講義〕。

## 重要交互作用
- 本身是 CYP3A4 受質：cimetidine 等抑制劑使濃度上升；rifampin 等誘導劑使濃度下降。
- 抑制多種 CYP，升高 **statin、digoxin、warfarin** 濃度。
- **Warfarin 劑量在開始 amiodarone 後應減 1/3 到 1/2**，並密切追蹤 PT/INR。
- 開始或調整劑量時要重新檢視全部用藥。

## 監測
- **甲狀腺功能**：治療前與定期。
- **肝功能**：定期。
- 肺部症狀與胸部影像、眼科檢查、ECG（心跳、PR、QT）。<span class="verify">肺與眼的追蹤頻率需查證</span>

## 藥師重點
- 半衰期極長，交互作用與副作用在停藥後仍會持續數週到數月。
- 書中提到藥物併用策略：amiodarone 加鈉通道阻斷劑（如 flecainide）效果最好，但研究有限。

## 與課本差異
- 口服負荷：課本為 0.8–1.2 g/day、累積約 10 g，維持 200–400 mg/day〔Katzung Ch14 p.250–251〕；AF 依指引用較低的維持量。
- AF 急性速率控制：心律不整講義為 150 mg 推 10 分鐘（或 300 mg 推 30 分鐘），再 900–1200 mg/24 h〔講義〕；現依指引。
- 有脈搏 VT 的靜脈負荷：FDA 仿單為 150 mg 輸注 10 分鐘，ERC 2025 為 300 mg；兩者都列在劑量表，依院內流程選一種〔ALS 講義〕。

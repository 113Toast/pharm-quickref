---
name: Phenytoin
aliases: ["Dilantin", "Diphenylhydantoin", "Fosphenytoin", "Cerebyx"]
class: "Sodium channel–blocking antiseizure medication (hydantoin)"
classZh: "抗癲癇藥"
groups: ["抗癲癇藥"]
routes: ["PO", "IV"]
highAlert: true
doses:
  - { id: adult, label: "成人口服維持", route: "PO", start: "常用 300 mg/day（常不足 10 mcg/mL）", dose: "依濃度調整，每次只加 25–30 mg/day", ref: "Katzung Ch24 p.438" }
  - { id: peds, label: "兒童", route: "PO", dose: "5 mg/kg/day，穩定後依濃度調整", ref: "Katzung Ch24 p.438" }
  - { id: loading, label: "癲癇重積第二線（fosphenytoin）", route: "IV", dose: "20 mg PE/kg 單次，最多 1500 mg PE", note: "PE＝phenytoin 當量；要監測心電圖與血壓", ref: "AES 2016、ESETT（2025 急診綜論）", verify: "台灣若只有 phenytoin，輸注速率上限需查仿單" }
source:
  chapter: 24
  chapterTitle: "Antiseizure Medications"
  pages: "437–439、455–456"
related: ["carbamazepine", "valproic-acid", "levetiracetam", "warfarin"]
updated: "2026-12-22"
---

## 機轉
- 與 carbamazepine 相同：使用依賴性阻斷電壓門控鈉通道。

## 適應症
- 局部發作、強直陣攣發作（含原發全身性）。
- **癲癇重積**：benzodiazepine 無效後的第二線（與 levetiracetam、valproate 效果相近）。
- 因副作用與交互作用多，**已非長期治療首選**；會惡化失神與肌躍型發作。

## 給藥途徑與劑量
{{doses}}

- 治療濃度 **10–20 mcg/mL**。
- **飽和（非線性）動力學**：治療範圍內肝代謝接近飽和，小幅加量可能讓濃度大增。常見錯誤：從 300 直接加到 400 mg/day → 之後中毒。
- t½ 平均 24 小時（12–36），濃度高時更長；低濃度 5–7 天達穩定，高濃度可能要 4–6 週。
- **蛋白結合約 90%**：低白蛋白（肝病、腎病症候群）、新生兒、老人、高膽紅素，或併用 valproate、sulfonamide 時游離型增加 → **總濃度正常也可能中毒**。
- 經 **CYP2C9、CYP2C19** 代謝。
- 口服劑型差異大（長效 sodium 膠囊 vs 速效、懸液、咀嚼錠），換劑型要追蹤濃度。
- IV 溶液 pH 12（含 propylene glycol、酒精）：**紫手套症候群**；fosphenytoin 是水溶性前驅藥，IV 首選，也可 IM。

## 主要副作用
- 早期：眼振（不必減量）。
- 劑量相關：**複視、運動失調**需調整；高濃度才鎮靜。
- 長期：**牙齦增生**、多毛、臉部變粗、輕微周邊神經病變、**維生素 D 代謝異常 → 骨軟化**、葉酸低與巨母紅血球貧血。
- 特異反應：皮疹（嚴重可脫皮）、發燒、淋巴結腫大。

## 禁忌與注意
- 失神、肌躍型癲癇避免。

## 重要交互作用
- **強效酵素誘導**：降低 valproate、lamotrigine、topiramate、oxcarbazepine、ethosuximide、tiagabine、zonisamide、benzodiazepine 等濃度。
- **Valproate**：置換蛋白結合並抑制代謝 → 游離 phenytoin 明顯上升。
- Warfarin 置換蛋白結合。

## 監測
- 血中濃度（低白蛋白時看游離濃度或校正）、牙齦、皮疹、長期骨健康。

## 藥師重點
- 調整劑量一次只加一點，等穩定再抽濃度。
- 低白蛋白病人別只看總濃度。<span class="verify">校正公式需查證</span>

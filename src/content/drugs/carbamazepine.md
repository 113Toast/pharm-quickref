---
name: Carbamazepine
aliases: ["Tegretol", "Oxcarbazepine", "Trileptal", "Eslicarbazepine"]
class: "Sodium channel–blocking antiseizure medication (iminostilbene)"
classZh: "抗癲癇藥"
groups: ["抗癲癇藥", "情緒穩定劑", "神經痛用藥"]
routes: ["PO"]
highAlert: false
doses:
  - { id: adult, label: "成人維持", route: "PO", start: "低劑量起始、慢慢加量", dose: "800–1200 mg/day 分次（上限 1600 mg/day）", ref: "Katzung Ch24 p.435" }
  - { id: peds, label: "兒童", route: "PO", dose: "15–25 mg/kg/day", ref: "Katzung Ch24 p.435" }
  - { id: oxcarbazepine, label: "Oxcarbazepine", route: "PO", start: "300–600 mg/day", dose: "900–2400 mg/day", ref: "Katzung Ch24 p.436" }
  - { id: eslicarbazepine, label: "Eslicarbazepine acetate", route: "PO", dose: "400–1600 mg/day（腎功能不全需調整）", ref: "Katzung Ch24 p.436" }
  - { id: bipolar, label: "躁期（第二線）", route: "PO", start: "100–200 mg BID", dose: "200–1600 mg/day，依濃度調整", ref: "AAFP 雙極性綜論 2021" }
source:
  chapter: 24
  chapterTitle: "Antiseizure Medications"
  pages: "433–436"
related: ["phenytoin", "lamotrigine", "valproic-acid"]
updated: "2026-12-22"
---

## 機轉
- 與鈉離子通道**不活化態**結合、延長其不活化 → **使用依賴性**阻斷：高頻放電（癲癇）時阻斷較強，一般放電影響小。

## 適應症
- **局部發作**與局部轉雙側強直陣攣發作。
- **三叉神經痛**首選；舌咽神經痛。
- 雙極性疾患躁期。
- 會**惡化失神與肌躍型發作**。

## 給藥途徑與劑量
{{doses}}

- 治療濃度（給藥前谷值）**4–8 mcg/mL**；> 7 mcg/mL 常見複視。
- 口服幾乎完全吸收但速度個體差異大；飯後服用可降低高峰、改善耐受；長效劑型每天 2 次。
- **自我誘導代謝**：單次 t½ 約 36 小時，連續使用後降到 8–12 小時 → 開始幾週內常需調高劑量。
- 經 CYP3A4 代謝成有活性的 10,11-epoxide。
- Oxcarbazepine：前驅藥，轉成活性 MHD 經腎排除；效價較低（劑量約多 50%）、交互作用少、**低血鈉更常見**、與 carbamazepine 不一定交叉過敏。

## 主要副作用
- 劑量相關：腸胃不適、頭暈、視力模糊、**複視**（常先出現，可調整分次時間改善）、運動失調；高劑量才鎮靜。
- 良性白血球減少常見（嗜中性球 < 1000/mm³ 才處理）。
- **皮疹、低血鈉**是最常見停藥原因。
- **SJS/TEN**：帶 **HLA-B\*1502** 者風險高；亞洲人 SJS 發生率約高 10 倍，**用藥前應檢測**。

## 禁忌與注意
- 帶 HLA-B\*1502 者避免使用。
- 失神或肌躍型癲癇避免。

## 重要交互作用
- **強效誘導 CYP3A4、CYP2B6**：降低 phenytoin、valproate、ethosuximide、clonazepam、primidone 等濃度，也影響許多非抗癲癇藥（如口服避孕藥、warfarin）。<span class="verify">非抗癲癇藥清單需查仿單</span>
- Valproate 會升高 carbamazepine-epoxide；phenytoin、phenobarbital 降低 carbamazepine 濃度。

## 監測
- 血中濃度（開始幾週、加減併用藥時）、血鈉、CBC、皮疹。

## 藥師重點
- 台灣病人開始前確認 **HLA-B\*1502** 檢測結果。<span class="verify">健保給付規定需查證</span>
- 自我誘導：起始後幾週濃度下降是預期的，不一定是沒吃藥。

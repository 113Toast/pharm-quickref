---
title: "心跳停止與心室性心律不整（ALS）"
titleEn: "Cardiac arrest, peri-arrest & ventricular arrhythmias"
system: "心血管"
singleSource: true
order: 42
summary: "不可電擊心律：epinephrine 越早越好。可電擊心律：先電擊；ERC 2025 在第 3 次電擊後才給 epinephrine 與 amiodarone，AHA 2025 為電擊失敗後給。有脈搏但不穩定就同步電擊；穩定的寬 QRS 用 procainamide 優先，機轉不明時禁用 verapamil。電風暴用非選擇性 β 阻斷劑加 IV amiodarone。QTc >500 ms 要換藥或減量。鈣、碳酸氫鈉、鎂不常規給。"
aliases: ["ALS", "ACLS", "CPR", "OHCA", "IHCA", "PEA", "Asystole", "pVT", "SCD", "猝死", "急救", "電風暴", "Electrical storm", "ROSC", "4H4T", "LQTS", "長 QT 症候群", "CPVT", "Brugada", "BrS", "PVC", "ICD", "寬 QRS", "Wide QRS", "去顫"]
terms: ["心跳停止", "心搏停止", "無脈 VT", "電風暴#電風暴", "長 QT 症候群#遺傳性與特發性心律不整", "CPVT#遺傳性與特發性心律不整", "Brugada 症候群#遺傳性與特發性心律不整", "有症狀心搏過緩#有症狀的心搏過緩"]
lecture:
  - lecturer: "Sheng-da Wang"
    title: "Adult Advanced Life Support（ERC 2025 成人高級生命支持 藥物治療學）"
    note: "主要依 ERC 2025 ALS 指引與 ESC 2022 心室性心律不整指引"
guidelines:
  - name: "ERC 成人高級生命支持指引"
    year: 2025
    note: "依講義，並以英國復甦協會 2025 版網頁核對急救劑量"
  - name: "AHA 心肺復甦與緊急心血管照護指引（成人 ALS）"
    year: 2025
  - name: "ESC 心室性心律不整與心因性猝死預防指引"
    year: 2022
    note: "依講義整理"
drugs: ["epinephrine", "amiodarone", "lidocaine", "procainamide", "atropine", "isoproterenol", "magnesium-sulfate", "adenosine", "verapamil", "diltiazem", "esmolol", "landiolol", "metoprolol", "propranolol", "nadolol", "sotalol", "flecainide", "propafenone", "mexiletine", "quinidine", "glucagon", "vernakalant", "ibutilide"]
related: ["arrhythmia", "antiarrhythmic-classes", "acs", "electrolytes", "poisoning", "shock"]
updated: "2026-12-28"
---

## 心跳停止：用藥時機
| | 可電擊：VF、無脈 VT | 不可電擊：PEA、asystole |
|---|---|---|
| 先做 | 電擊 1 次 → CPR 2 分鐘 → 再評估 | CPR 2 分鐘 → 再評估 |
| Epinephrine {{epinephrine.arrest}} | ERC：**第 3 次電擊後**開始 | **取得管路就給** |
| Amiodarone | 第 3 次電擊後 {{amiodarone.arrest.start}}；第 5 次後 {{amiodarone.arrest.dose}} | 不給 |
| Lidocaine（替代） | {{lidocaine.arrest-erc}} | 不給 |

〔ERC 2025，講義〕
- **AHA 2025 的不同**：可電擊心律在「初次電擊失敗後」給 epinephrine，沒有指定第 3 次；lidocaine 依體重 {{lidocaine.arrest}}〔2025 AHA〕。急救車與流程依院內採用的版本。
- 持續或復發的 VF 都**累計**電擊次數；監測下目擊 VF 連續快速電擊 3 次，給藥時算「第 1 次」〔講義〕。
- 不可電擊轉成可電擊時改走電擊流程，依累計次數給 amiodarone〔講義〕。
- 先建 IV，失敗再用 IO。每次給藥後用約 20 mL 輸液沖入〔講義〕。
- 已有動脈導管時：epinephrine {{epinephrine.arrest-art}}；CPR 中務實目標為舒張壓 ≥30 mmHg、ETCO₂ ≥25 mmHg〔ERC 2025，講義〕。

## 可逆原因 4H4T
| 4H | 4T |
|---|---|
| 缺氧 | 血栓（冠狀動脈、肺栓塞） |
| 低血容 | 心包填塞 |
| 高低血鉀、其他代謝異常 | 毒物 |
| 低體溫或高體溫 | 張力性氣胸 |

〔講義〕
- **疑似或確診 PE**：立即考慮血栓溶解，之後 CPR 持續 60–90 分鐘；其他原因不常規溶栓〔ERC 2025，講義〕。急救中的溶栓藥劑量講義未列 <span class="verify">需查院內流程</span>。
- 超音波只看到右心室變大不能診斷 PE，任何心跳停止幾分鐘後都可能出現〔講義〕。
- 中毒引起的心跳停止見〈中毒〉頁。

## 不常規給的藥
| 藥物 | 為什麼 | 例外 |
|---|---|---|
| 鈣 | 院外試驗因傷害訊號提前終止，神經預後較差 | 高血鉀、鈣離子阻斷劑中毒（證據有限） |
| 碳酸氫鈉 | 存活與神經預後都沒有改善 | 高血鉀、TCA 中毒等 |
| 鎂 | 不改善預後 | torsades |
| 類固醇 | 單用無益；併 vasopressin 只增加 ROSC | 臨床試驗 |
| Vasopressin | 取代或加上 epinephrine 都沒有好處 | — |
| 高劑量 epinephrine | 長期存活沒有改善 | — |
| Procainamide、sotalol、β 阻斷劑 | 心跳停止中證據不足 | — |

〔ERC 2025，講義〕〔2025 AHA〕
- 證據強度要知道：epinephrine 提高存活，但**良好神經預後不確定**；amiodarone 與 lidocaine 提高存活到入院，整體出院存活沒有差異〔講義〕。
- 輸液只用在低血容；不要在 CPR 中快速灌冰冷輸液〔講義〕。
- CPR 中病人有意識：小劑量 fentanyl、ketamine 或 midazolam；**不可單獨給神經肌肉阻斷劑**〔講義〕。

## 有脈搏但不穩定：同步電擊
- 任一項就算不穩定：休克（SBP <90 加灌流不足）、昏厥、心衰竭、心肌缺血〔講義〕。

| 心律 | ERC 2025 起始能量 | AHA 2025 |
|---|---|---|
| AF | 最大輸出 | ≥200 J |
| 心房撲動 | 70–120 J，逐步增加 | 200 J |
| PSVT | 70–120 J，逐步增加 | — |
| 有脈搏 VT | 120–150 J，逐步增加 | — |

〔講義〕〔2025 AHA〕
- 電擊 3 次仍不穩定：amiodarone {{amiodarone.vt-erc}}；或 procainamide {{procainamide.vt-erc}}；再電擊一次〔ERC 2025，講義〕。

## 穩定的寬 QRS 心搏過速
> **機轉不明的寬 QRS 心搏過速，禁用 verapamil 與 diltiazem**〔2025 AHA：有害〕〔ESC 2022，講義〕。

| 情況 | 首選 | 其次 |
|---|---|---|
| 結構性心臟病 | **同步電擊**（鎮靜風險低時）；procainamide | amiodarone |
| 類型不明 | procainamide {{procainamide.vt-erc}} | amiodarone {{amiodarone.vt-erc}} |
| 束支型 VT（已確診） | verapamil {{verapamil.svt}} | — |
| 出口型 VT（已確診） | β 阻斷劑 | — |
| 預激性 AF | procainamide 或電擊 | **amiodarone 禁用** |
| QT 延長的多形性 VT | 鎂 {{magnesium-sulfate.tdp-erc}} | isoproterenol 或節律器；**避免 amiodarone** |

〔ERC 2025、ESC 2022，講義〕
- lidocaine 為後備：{{lidocaine.vt-esc}}〔講義〕。
- 疑似上心室來源、QRS 規則時可試 adenosine 或迷走刺激；不規則或不穩定時**不要用 adenosine**〔2025 AHA〕。

## PSVT
順序：迷走刺激 → adenosine → CCB 或 β 阻斷劑 → 同步電擊〔講義〕。

| 藥物 | 劑量 | 注意 |
|---|---|---|
| Adenosine | {{adenosine.svt-erc}} | 有預激時不用 |
| Verapamil | {{verapamil.svt}} | LVEF <40% 或不穩定避免 |
| Diltiazem | {{diltiazem.svt}} | 同上 |
| Esmolol | {{esmolol.af}} | 半衰期約 9 分鐘 |
| Landiolol | {{landiolol.svt}} | 左心室差：{{landiolol.svt-lv}} |
| Metoprolol | {{metoprolol.svt}} | 沒有前兩者時 |

〔ERC 2025，講義〕
- AF 的速率控制、轉律與抗凝見〈心律不整〉頁。轉律另可用 vernakalant {{vernakalant.af}}〔講義〕。

## 有症狀的心搏過緩
| 順序 | 藥物 |
|---|---|
| 第一線 | atropine：AHA {{atropine.brady}}；ERC {{atropine.brady-erc}} |
| 第二線 | isoproterenol {{isoproterenol.brady}}；epinephrine {{epinephrine.brady}}；AHA 另列 dopamine {{dopamine.brady}} |
| β 阻斷劑或 CCB 引起 | glucagon {{glucagon.bb-brady}} |
| 心臟移植、脊髓損傷 | aminophylline {{theophylline.aminophylline-brady}} |
| 準備 | 經皮節律 → 經靜脈節律 |

〔2025 AHA〕〔ERC 2025，講義〕
> **Atropine 兩種情況不要用**：心臟移植病人（可能引起高度房室阻斷或竇性停止）、高度房室阻斷合併寬 QRS〔ERC 2025，講義〕。

## ACS 與心肌梗塞後
- ACS 反覆 VT／VF：**IV β 阻斷劑** → IV amiodarone → IV lidocaine {{lidocaine.vt-esc}}〔ESC 2022，講義〕。
- 冠狀動脈痙攣：用 CCB；**β 阻斷劑可能誘發心律不整**〔講義〕。
- **β 阻斷劑以外的抗心律不整藥不做預防**（Class III）〔ESC 2022，講義〕。
- 出院前測 LVEF；≤40% 者 6–12 週後再評估 ICD。梗塞 40 天內常規植入沒有好處〔講義〕。

## 電風暴
- 定義：24 小時內 ≥3 次持續性心室性心律不整，每次間隔 ≥5 分鐘，需要電擊或 ATP 終止〔ESC 2022，講義〕。
- 先判讀 ICD：不適當放電就重新設定，沒有程式儀時用磁鐵暫停〔講義〕。

**單形性 VT**〔ESC 2022，講義〕
1. 鎮靜 + β 阻斷劑，**非選擇性優先**：propranolol {{propranolol.va}}。
2. IV amiodarone。
3. amiodarone 無效且血行動力不耐受：landiolol {{landiolol.storm}}。
4. 仍反覆：導管電燒；深度鎮靜插管；機械循環支持。

**多形性 VT／VF：依病因**
| 病因 | 處置 |
|---|---|
| 急性缺血 | 再灌流 |
| 後天性 QT 延長 | 停誘因藥、補鎂鉀、isoproterenol {{isoproterenol.va}}、節律器 |
| 先天性 LQTS、CPVT | β 阻斷劑、補鎂鉀、節律器；**先天性 LQTS 不用 isoproterenol** |
| Brugada、早期再極化 | isoproterenol、quinidine {{quinidine.va}} |
| 特發性 VF | isoproterenol、quinidine、verapamil |

〔ESC 2022，講義〕

## ROSC 之後
- 目標：SpO₂ 94–98%、PaCO₂ 正常、SBP >100 mmHg；做 12 導程 ECG；體溫控制〔ERC 2025，講義〕。
- 找原因：低血鉀、缺血、延長 QRS 或 QT 的藥、利尿劑造成的電解質異常〔講義〕。
- 沒有復發時，預防性抗心律不整藥證據不足〔講義〕。
- 次級預防核心是 **ICD**（總死亡約降 28%），條件是沒有可逆原因、預期有品質存活 >1 年〔ESC 2022，講義〕。
- 無法裝 ICD：可考慮 amiodarone {{amiodarone.va-esc}}〔講義〕。
- 冠心病用了 β 阻斷劑仍反覆放電：加口服 amiodarone，或改 sotalol {{sotalol.vt}}〔講義〕。

## 遺傳性與特發性心律不整
| 疾病 | 用 | 避免 |
|---|---|---|
| 長 QT 症候群 | nadolol {{nadolol.va}} 或 propranolol {{propranolol.va}}；LQT3 加 mexiletine | 延長 QT 的藥、低血鉀與低血鎂 |
| CPVT | nadolol 或 propranolol；仍有症狀加 flecainide | 劇烈運動、壓力 |
| Brugada | 發燒立刻退燒；quinidine {{quinidine.va}}（不能裝 ICD 或反覆放電） | **β 阻斷劑、flecainide、propafenone、procainamide**；古柯鹼、過量酒精 |
| 特發性 PVC／VT（出口型、束支型） | 電燒第一線；不能電燒用 β 阻斷劑、非 DHP 類 CCB 或 flecainide | amiodarone 不作第一線 |

〔ESC 2022，講義〕
- PVC 負荷 ≥10% 又有 LVEF 下降，考慮是 PVC 引起的心肌病變，首選電燒〔講義〕。
- 查藥：Brugada 用 brugadadrugs.org，QT 用 crediblemeds.org〔講義〕。

## 猝死風險與 ICD 初級預防
- 約 80% 心因性猝死來自冠心病；約一半心跳停止者的冠心病事前沒有診斷〔講義〕。
- HFrEF 四大類藥物是基礎，用藥見〈心衰竭〉頁；β 阻斷劑是唯一降低總死亡的抗心律不整藥〔講義〕。

| 情況（最佳藥物治療 ≥3 個月後） | ICD |
|---|---|
| NYHA II–III、LVEF ≤35% | 建議 |
| NYHA I、LVEF ≤30% | 考慮 |
| 冠心病、LVEF ≤40% 加 NSVT，且電生理檢查可誘發 | 考慮 |

〔ESC 2022，講義〕

## 藥師監測：QT 與 QRS
| 情況 | 處置 |
|---|---|
| 基礎 QTc >500 ms 或長 QT 症候群 | 不要開始延長 QT 的藥 |
| 低血鉀、低血鎂、肝腎衰竭、心肥厚、心衰竭、併用其他延長 QT 藥 | 只在強烈適應症下用，密切追蹤 |
| 治療中 QTc >500 ms | 換藥；非用不可就減量並考慮測濃度 |
| 鈉通道阻斷劑：QRS 增加 >25%、QRS >130 ms 或新的束支阻滯 | 換藥、減量或測濃度 |

〔ESC 2022，講義〕
- ECG 時機：延長 QT 的藥在開始前、第 1 天、1–2 週後；鈉通道阻斷劑在開始或加量後 1–2 週〔講義〕。
- flecainide、propafenone：**心肌梗塞病史、明顯結構性心臟病、Brugada 禁用**；AF 或心房撲動要併用房室結阻斷藥〔講義〕。
- 藥物引起的 torsades：停藥、補鉀、IV 鎂（血鎂正常也有效）〔講義〕。

## 懷孕
| 分級 | 抗心律不整藥 |
|---|---|
| 耐受良好 | sotalol、口服 verapamil |
| 效益大於風險才用 | bisoprolol、carvedilol、metoprolol、propranolol、nadolol、digoxin、diltiazem、IV verapamil、flecainide、lidocaine、quinidine、disopyramide |
| 資料不足 | ivabradine、mexiletine、propafenone、vernakalant |
| 禁用 | **amiodarone、atenolol、dronedarone** |

〔ESC 2022，講義〕
- 長 QT 症候群、CPVT：懷孕與產後都要繼續 β 阻斷劑；持續性 VT 以電擊為主〔講義〕。

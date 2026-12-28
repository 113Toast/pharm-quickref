---
title: "心律不整"
titleEn: "Arrhythmia & atrial fibrillation"
system: "心血管"
singleSource: true
order: 40
summary: "AF 先算 CHA₂DS₂-VASc（ESC 2024 改用不計性別的 CHA₂DS₂-VA）決定抗凝，DOAC 為一線並依 CrCl 調劑量。選抗心律不整藥先問兩件事：作用在結（速率）還是心肌（節律）？心室結構與 LVEF 如何？結構越差只剩 amiodarone、dofetilide。ECG 警戒：QRS 增 >25%、QTc >500 或 QT 增 >60 ms 要調整。"
aliases: ["AF", "Af", "心房顫動", "AFL", "心房撲動", "PSVT", "VT", "TdP", "Torsades", "QT 延長", "CHA2DS2-VASc", "CHA2DS2-VA", "Pill-in-the-pocket", "AAD", "抗心律不整", "Vaughan Williams", "Amiodarone 監測"]
terms: ["心律不整", "心房顫動", "心房撲動", "AF", "PSVT", "torsades de pointes", "torsades", "TdP", "VT", "VF"]
lecture:
  - lecturer: "Sheng-da Wang"
    title: "Arrhythmia v.1"
    note: "依 EHRA AAD Compendium 2025、2023 ACC/AHA/ACCP/HRS AF 指引、2024 ESC AF 指引"
guidelines:
  - name: "ACC/AHA/ACCP/HRS 心房顫動指引"
    year: 2023
  - name: "ESC 心房顫動指引"
    year: 2024
  - name: "AHA 心肺復甦與緊急心血管照護指引（ACLS）"
    year: 2025
    note: "急救劑量一節"
drugs: ["warfarin", "rivaroxaban", "apixaban", "dabigatran", "diltiazem", "verapamil", "esmolol", "carvedilol", "ivabradine", "heparin", "enoxaparin"]
related: ["cardiac-arrest", "heart-failure", "stroke", "vte"]
updated: "2026-12-28"
---

## 先看藥物的定位與分類
- 電燒普及後，抗心律不整藥（AAD）仍是主力。定位分三種〔講義〕：
  - **適當治療**：藥物是最佳選擇。
  - **後備**：電燒或植入裝置不可行時。
  - **輔助**：與電燒並用。
- **作用位置決定用途**〔講義〕：
  - Class II、IV（與 0）作用在竇房結、房室結 → **速率控制**。
  - Class I、III 作用在心房、心室肌 → **節律控制**。

| 類別 | 標的 | 代表藥物 | ECG／重點 |
|---|---|---|---|
| 0 | If（HCN） | ivabradine | 只降竇性心率 |
| Ia | Na⁺，中速解離 | quinidine、procainamide、disopyramide | QRS↑、QT↑；TdP 風險高，住院起始 |
| Ib | Na⁺，快速解離 | lidocaine、mexiletine | ECG 幾乎不變；對缺血組織作用強；mexiletine 用於 LQT3 |
| Ic | Na⁺，慢速解離 | flecainide、propafenone | QRS↑；無結構性心臟病的 AF 首選之一；CAD、HF、LVEF 下降禁用 |
| Id | 晚期 Na⁺ 電流 | ranolazine | QT 輕度↑ |
| II | β 受體 | bisoprolol、metoprolol、nadolol、propranolol、esmolol | 速率控制 |
| II 其他 | M2、迷走、A1 | atropine、digoxin、adenosine | — |
| III | K⁺（IKr 等） | amiodarone、dronedarone、sotalol、dofetilide、ibutilide、vernakalant | 延長 APD 與 QT |
| IV | L-type Ca²⁺ | verapamil、diltiazem | 速率控制 |
| VII | 上游重塑 | ACEI、ARNI、MRA、SGLT2i、statin | — |

〔講義〕

- **Use dependence**（flecainide）：心跳越快阻斷越強，適合終止 AF；但運動時 QRS 過寬、可能 1:1 心房撲動〔講義〕。
- **Reverse use dependence**（sotalol、dofetilide）：心跳越慢作用越強，停頓後 QT 延長 → TdP〔講義〕。
- amiodarone 是多通道阻斷，TdP 少見〔講義〕。

## AF 分期與整體照護
- AF 是會進展的病〔2023 ACC/AHA〕〔講義〕：
  - 1 高風險期。
  - 2 AF 前期。
  - 3 AF：
    - 3A 陣發性：7 天內自行終止。
    - 3B 持續性：>7 天。
    - 3C 長期持續：>12 個月。
    - 3D 電燒成功後。
  - 4 永久性。
- 每一期都要處理可改變的危險因子：肥胖、運動、HTN、DM、酒精、睡眠呼吸中止〔講義〕。
- **ESC 2024 AF-CARE**〔講義〕：
  - **C** 共病與危險因子。
  - **A** 避免中風。
  - **R** 減少症狀（速率或節律控制）。
  - **E** 評估與再評估。

## 預防中風：要不要抗凝
| 字母 | 危險因子 | 分數 |
|---|---|---|
| C | 心衰竭／左心室功能不全 | 1 |
| H | 高血壓 | 1 |
| A₂ | ≥75 歲 | 2 |
| D | 糖尿病 | 1 |
| S₂ | 中風、TIA、血栓栓塞史 | 2 |
| V | 血管疾病（MI、PAD、主動脈斑塊） | 1 |
| A | 65–74 歲 | 1 |
| Sc | 女性 | 1 |

| 指引 | 建議抗凝 | 可考慮 |
|---|---|---|
| 2023 ACC/AHA（CHA₂DS₂-VASc） | 男 ≥2、女 ≥3 | 男 1、女 2 |
| 2024 ESC（CHA₂DS₂-VA，不計性別） | ≥2 | 1 |

〔講義〕
- HCM 或心臟類澱粉沉積症：不論分數都抗凝〔講義〕。
- 其他增加風險的因素：AF 負擔、持續或永久性、肥胖、血壓控制差、eGFR <45、蛋白尿、左心房擴大〔講義〕。
- 出血風險：ESC 2024 不建議用出血分數決定是否抗凝，改為找出並處理可改變的出血因子（血壓、併用 NSAID 或抗血小板藥、酒精）〔2024 ESC〕。

## 抗凝藥怎麼選
- **DOAC 為第一線**：預防中風不劣於 warfarin，顱內出血明顯較少；部分 DOAC 腸胃道出血較多〔講義〕。
- **Warfarin**：機械瓣膜、中重度風濕性二尖瓣狹窄的首選；INR 2–3、TTR ≥70%〔講義〕。
- **單用 aspirin 或 DAPT 不能預防 AF 中風**，也不要為此加在 OAC 上〔講義〕。

| CrCl（mL/min） | Dabigatran | Rivaroxaban | Apixaban | Edoxaban |
|---|---|---|---|---|
| >95 | {{dabigatran.af}} | {{rivaroxaban.af}} | {{apixaban.af}} | 避免（療效較差） |
| 51–95 | {{dabigatran.af}} | {{rivaroxaban.af}} | {{apixaban.af}} | {{edoxaban.af}} |
| 31–50 | {{dabigatran.af}} | {{rivaroxaban.af-ckd}} | {{apixaban.af}} | {{edoxaban.af-ckd}} |
| 15–30 | {{dabigatran.af-ckd}} | {{rivaroxaban.af-ckd}} | {{apixaban.af}} | {{edoxaban.af-ckd}} |
| <15 或透析 | 禁用 | 禁用 | 資料有限，依仿單 | 禁用 |

〔講義〕
- **Apixaban 減為 {{apixaban.af-low}}**：≥80 歲、≤60 kg、SCr ≥1.5 三項符合兩項〔講義〕。
- 台灣的 dabigatran 另有較低劑量的用法，依台灣仿單與健保，見藥物頁〔講義〕。
- 腎功能用 **Cockcroft-Gault CrCl**，不是 eGFR〔講義〕。
- 交互作用〔講義〕：
  - 強效 CYP3A4 + P-gp 抑制劑或誘導劑（如 rifampin）避免。
  - dabigatran 在 CrCl 30–50 併用 dronedarone 或 ketoconazole 時要減量，見藥物頁。
- 監測：開始前與每年至少一次腎肝功能、CBC；腎功能差者更頻繁〔講義〕。

## 手術前停藥時間
| 藥物 | 低至中出血風險 | 高出血風險 |
|---|---|---|
| Dabigatran | CrCl ≥80：≥24 h；50–79：≥36 h；30–49：≥48 h | CrCl ≥80：≥48 h；50–79：≥72 h；30–49：≥96 h |
| Rivaroxaban、apixaban、edoxaban | CrCl ≥30：≥24 h；15–29：≥36 h | ≥48 h |
| Warfarin | 術前約 5 天停（INR 越高停越久）；術前 24 h 驗 INR，<1.5 再手術 | 同左 |

〔講義〕（依 2021 EHRA NOAC 實用指引）
- 術後止血良好再恢復：低至中風險 24 h，高風險 48–72 h〔講義〕。
- 白內障、小型牙科、皮膚科處置、節律器植入：通常不中斷，排在谷濃度時做〔講義〕。

## 出血與反轉
- 輕微出血：支持性處置，暫停 OAC〔講義〕。
- 致命或無法控制的大出血〔講義〕：
  - Xa 抑制劑：**4 因子 PCC**；andexanet alfa 已於 2025 年 12 月停止在美國銷售（陳佳玲老師 VTE 講義）。
  - Dabigatran：**idarucizumab**。
  - Warfarin：**4 因子 PCC + IV vitamin K**。
- 細節與劑量見〈VTE〉頁「出血與解毒」。

## 速率控制還是節律控制
- 傾向**節律控制**：較年輕、AF 病史短、症狀多、心率難控制、左心房小、左心室功能差〔講義〕。
- ESC 2024：診斷 12 個月內對合適病人考慮**早期節律控制**；AF 合併 HFrEF 時節律控制（含電燒）可改善預後〔講義〕。

## 急性快速心室反應
- **血行不穩 → 同步電擊**〔講義〕。
- 初期目標靜息心率 **<110**（寬鬆控制）〔講義〕。
- 穩定、無失代償 HF〔講義〕：
  - 首選：β-blocker、verapamil、diltiazem。
  - 其次：digoxin。
  - 再其次：amiodarone。
  - 可加 IV 鎂。
- **失代償 HF**：IV amiodarone 或 digoxin；**verapamil、diltiazem 有害**〔講義〕。
- 靜脈劑量〔2023 ACC/AHA AF〕：
  - verapamil：{{verapamil.iv}}。
  - diltiazem：{{diltiazem.iv}}。
  - esmolol：{{esmolol.af}}。
  - digoxin：{{digoxin.af-iv}}。
  - amiodarone：{{amiodarone.af-rate}}。

## 長期速率控制
| LVEF | 第一線 | 其次 | 有害 |
|---|---|---|---|
| ≤40% | β-blocker | digoxin | non-DHP CCB |
| >40% | β-blocker 或 non-DHP CCB | digoxin | — |

〔講義〕
- Digoxin 目標血中濃度 **<1.2 ng/mL**〔講義〕。
- digoxin 腎排除 70–80%；併用 amiodarone、dronedarone 要減量〔講義〕。
- **永久性 AF 用 dronedarone 有害**〔講義〕。

## 長期節律控制：先看結構
| 心臟狀況 | 可用藥物 |
|---|---|
| 無結構性心臟病 | Class Ic（flecainide、propafenone）、dronedarone |
| 結構性心臟病，LVEF >40% | dronedarone |
| 結構性心臟病，LVEF ≤40% 或 HF NYHA III–IV | amiodarone、dofetilide |

〔講義〕
- 安全優先於療效〔講義〕。
- Ic 類要併用 β-blocker 或 verapamil／diltiazem，防止轉成 1:1 心房撲動〔講義〕。
- 突破性發作不等於治療失敗：先查誘因、TSH、劑量〔講義〕。
- 禁忌與限制〔講義〕：
  - dronedarone：症狀性 HF 或 LVEF <40% 不建議。
  - sotalol：晚期 HF 或 LVEF <35% 不建議；CrCl <50、低血鉀不建議（美國仿單：AF 用途 CrCl <40 禁用）。

## 急性藥物轉律
| 藥物 | 無 SHD，AF ≤7 天 | 無 SHD，AF >7 天 | SHD NYHA I–II，≤7 天 | HF NYHA III–IV |
|---|---|---|---|---|
| Vernakalant IV | 首選 | — | 首選 | 禁用 |
| Flecainide／propafenone | 次選 | 首選 | 禁用 | 禁用 |
| Ibutilide IV | 第三 | 次選 | 次選 | 次選 |
| Amiodarone IV | 第三 | 次選 | 次選 | 首選 |

〔講義〕
- 轉律前確認已抗凝或排除左心房血栓；血行不穩直接電擊〔講義〕。
- vernakalant 劑量：{{vernakalant.af}}；台灣是否上市 <span class="verify">需查證</span>。
- ibutilide 劑量：{{ibutilide.af}}〔2023 ACC/AHA AF〕。

## Pill-in-the-pocket
- 條件〔講義〕：
  - 近期發作（<7 天），已適當抗凝。
  - 無竇房結或房室結功能不良、BrS、缺血或血行不穩。
  - **第一次要在監測下試用**。
- 劑量〔2023 ACC/AHA AF〕〔講義〕：
  - flecainide {{flecainide.pitp}}。
  - propafenone {{propafenone.pitp}}。
- 服藥前 0.5–1 小時先吃 β-blocker 或 CCB；服藥後休息 ≥3 小時〔講義〕。
- 約 70–80% 在 8 小時內轉律〔講義〕。
- amiodarone 太慢、sotalol 無效且不安全，都不適合〔講義〕。

## 常用口服劑量
| 藥物 | 起始或負荷 | 維持 |
|---|---|---|
| Flecainide | {{flecainide.af.start}} | {{flecainide.af.dose}} |
| Propafenone | {{propafenone.af.start}} | {{propafenone.af.dose}} |
| Amiodarone（AF） | {{amiodarone.af-load}} | {{amiodarone.af}} |
| Dronedarone | — | {{dronedarone.af}} |
| Sotalol（AF） | {{sotalol.af.start}} | {{sotalol.af.dose}} |
| Dofetilide | — | {{dofetilide.af}} |
| Mexiletine | {{mexiletine.vt.start}} | {{mexiletine.vt.dose}} |

- 出處與腎功能調整見各藥物頁；實際劑量依台灣仿單。

## 心房撲動、PSVT、VT
- **AFL**〔講義〕：
  - 根治首選電燒。
  - 急性終止：ibutilide、dofetilide 或電擊；Ic 類無效且可能造成 1:1 傳導。
- **PSVT**〔講義〕：
  - 不穩定時同步電擊。
  - 穩定時依序：迷走刺激 → IV adenosine → diltiazem、verapamil 或 β-blocker。
  - **預激症候群避免房室結阻斷藥與 digoxin**。
- **Adenosine**：{{adenosine.psvt}}；推完立刻沖生理食鹽水〔2025 AHA ACLS〕。
- **穩定的單形性 VT**〔講義〕：
  - 有結構性心臟病或不明：**procainamide 優先**；結構性心臟病且鎮靜風險低時可直接同步電擊〔ESC 2022，ALS 講義〕。
  - amiodarone 用於嚴重 HF、急性 MI、電風暴；lidocaine 為後備。
  - 特發性 RVOT VT 用 adenosine；fascicular VT 用 IV verapamil。
- **TdP**：停所有延長 QT 的藥，IV magnesium sulfate {{magnesium-sulfate.tdp}}，補鉀與鎂；isoprenaline 或臨時節律器避免停頓〔講義〕。

## 急救劑量（ACLS）
| 情境 | 藥物 |
|---|---|
| VF／無脈 VT | epinephrine {{epinephrine.arrest}}；電擊無效時 amiodarone {{amiodarone.arrest}}；或 lidocaine {{lidocaine.arrest}} |
| 無脈電氣活動、心搏停止 | 儘早 epinephrine {{epinephrine.arrest}} |
| 有症狀心搏過緩 | atropine {{atropine.brady}}；無效改 dopamine {{dopamine.brady}} 或 epinephrine {{epinephrine.brady}} 滴注、經皮節律 |

〔2025 AHA ACLS〕
- 給藥時機、ERC 2025 的不同劑量、不穩定心律的電擊能量與電風暴，見〈心跳停止與心室性心律不整〉頁。

## 起始地點與 ECG 停藥門檻
- **住院起始**〔講義〕：
  - Class Ia、sotalol、dofetilide。
  - 竇房結功能不明或有 1:1 AFL 風險時的 Ic 與 amiodarone。
  - FDA：sotalol 起始需住院 ≥3 天。
- 門診可起始：無 SHD 的 Ic、dronedarone、低風險者的 amiodarone〔講義〕。
- 減量或停藥門檻〔講義〕：
  - **QRS 增加 >25%**（Ic）。
  - **QTc >500 ms 或 >基準 125%**（amiodarone 上限 550）。
  - **QT 增加 >60 ms**。
- ECG 追蹤：Ia、sotalol、dofetilide 起始 1–2 天內；其他約 1 週；之後每 6–12 個月〔講義〕。
- TdP 危險因子：>65 歲、女性、LQTS、HF、腎肝衰竭、**K <3.5、低鎂**、利尿劑、併用延長 QT 藥〔講義〕。

## Amiodarone 毒性監測
| 器官 | 毒性 | 監測 |
|---|---|---|
| 肺 | 間質性肺炎、纖維化（1–2%） | 基準與每年胸部 X 光 + PFT |
| 肝 | 肝酵素上升 | 基準、每 6 個月肝功能 |
| 甲狀腺 | 低下或亢進（含碘） | 基準、每 6 個月 TSH、fT4 |
| 皮膚 | 光敏感、藍灰色沉著 | 衛教防曬 |
| 眼 | 角膜沉積、視神經病變 | 基準、每年眼科 |
| 心臟 | 心搏過緩、QT 延長 | ECG 基準、1–3 個月、每年 |

〔講義〕 長期使用約 20% 因毒性停藥〔講義〕。

## 交互作用（藥師必查）
- **Amiodarone**〔講義〕：
  - 抑制 P-gp 與 CYP1A2、2C9、2D6、3A4。
  - digoxin、warfarin、flecainide 要減量並監測。
  - 與 sofosbuvir 併用曾致嚴重心搏過緩。
- **Dronedarone**：避免強效 CYP3A4 抑制劑；併用 digoxin、dabigatran 要注意〔講義〕。
- **Quinidine**：併用 digoxin 時 digoxin 減半〔講義〕。
- **Flecainide**：經 CYP2D6，fluoxetine、paroxetine 會升高濃度〔講義〕。
- **Dofetilide**：不可併用 verapamil、cimetidine、trimethoprim、HCTZ〔講義〕。
- 所有 Class I、III：避免其他延長 QT 的藥（查 CredibleMeds）〔講義〕。

## 特殊族群
- **HFrEF**〔講義〕：
  - 心室性心律不整：β-blocker 一線、amiodarone 次選。
  - AF 轉律：電擊最安全，避免 Ic。
- **腎功能不全**：sotalol、dofetilide、flecainide、procainamide、digoxin 要減量〔講義〕。
- **老人**：≥65 歲低劑量起始，≥75 歲劑量減半再調〔講義〕。
- **懷孕**〔講義〕：
  - 避開第一孕期。
  - PSVT 依序：迷走刺激 → adenosine → β1 選擇性阻斷劑（非 atenolol）或 verapamil。
  - 避免 amiodarone、dronedarone。

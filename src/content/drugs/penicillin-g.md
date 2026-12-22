---
name: Penicillin G
aliases: ["Benzylpenicillin", "Benzathine penicillin G", "Procaine penicillin G", "Penicillin V", "盤尼西林"]
class: "Natural penicillin (β-lactam)"
classZh: "β-lactam：青黴素類"
groups: ["青黴素類"]
routes: ["IV", "IM", "PO"]
doses:
  - { id: meningitis, label: "細菌性腦膜炎", route: "IV", dose: "400 萬單位 q4h", ref: "2004 IDSA" }
  - { id: ie, label: "鏈球菌心內膜炎", route: "IV", dose: "1200–1800 萬單位/day，分 4–6 次或連續輸注", ref: "心內膜炎講義" }
  - { id: ie-r, label: "相對抗藥鏈球菌心內膜炎", route: "IV", dose: "2400 萬單位/day", ref: "心內膜炎講義" }
  - { id: neurosyphilis, label: "神經梅毒", route: "IV", dose: "1800–2400 萬單位/day（300–400 萬單位 q4h 或連續輸注）× 10–14 天", ref: "2021 CDC" }
  - { id: syphilis, label: "早期梅毒（benzathine）", route: "IM", dose: "240 萬單位單次", ref: "2021 CDC" }
  - { id: syphilis-late, label: "晚期潛伏、時間不明（benzathine）", route: "IM", dose: "240 萬單位，每週 1 次 × 3 週", ref: "2021 CDC" }
  - { id: gas, label: "A 群鏈球菌咽炎（benzathine）", route: "IM", dose: "≥27 kg 120 萬單位；<27 kg 60 萬單位，單次", ref: "上呼吸道感染講義" }
  - { id: gas-v, label: "A 群鏈球菌咽炎（penicillin V）", route: "PO", dose: "成人 250 mg q6h 或 500 mg BID；兒童 250 mg BID–TID", ref: "上呼吸道感染講義" }
  - { id: book1, label: "Penicillin G", route: "IV", dose: "400–2400 萬單位/day，分 4–6 次（或連續輸注）", note: "依菌種、部位、嚴重度", ref: "Katzung Ch43 p.836–840" }
  - { id: book2, label: "Penicillin G", route: "IV", dose: "100–400 萬單位 q4–6h", note: "成人一般劑量（表 43–1）", ref: "Katzung Ch43 p.836–840" }
  - { id: book3, label: "Penicillin V", route: "PO", dose: "0.25–0.5 g QID", note: "輕微感染", ref: "Katzung Ch43 p.836–840" }
  - { id: book4, label: "Benzathine penicillin G", route: "IM", dose: "120 萬單位，每 3–4 週一次", note: "預防 A 群鏈球菌再感染", ref: "Katzung Ch43 p.836–840" }
source:
  chapter: 43
  chapterTitle: "Beta-Lactam & Other Cell Wall- & Membrane-Active Antibiotics"
  pages: "836–840"
related: ["amoxicillin", "oxacillin", "ceftriaxone"]
updated: "2026-12-22"
---

## 機轉
- β-lactam 與 **PBP** 共價結合，抑制細胞壁轉肽反應 → 細菌溶解；只對**正在生長**的細菌有殺菌作用。
- 抗藥機轉：β-lactamase（最常見）、PBP 改變（MRSA、抗藥肺炎鏈球菌）、孔蛋白減少、外排幫浦。

## 適應症
- 首選：鏈球菌、腦膜炎雙球菌、部分腸球菌、對 penicillin 敏感的肺炎鏈球菌、確認不產 β-lactamase 的葡萄球菌、**梅毒（T. pallidum）**、部分梭菌、放線菌、不產 β-lactamase 的 G(−) 厭氧菌。
- Penicillin V（口服）只用於輕微感染（吸收差、需 QID、抗菌譜窄），多以 amoxicillin 取代。

## 給藥途徑與劑量
{{doses}}

- **腎功能調整**（表 43–1）：CrCl ≈ 50 → 50–75%；CrCl ≈ 10 → 25%。
- t½ 約 30 分鐘（腎衰竭可達 10 小時）；約 90% 經腎小管分泌排除。
- 鉀鹽每百萬單位含 K⁺ 約 1.7 mEq。
- 腦膜發炎時，每日 18–24 百萬單位可在 CSF 達有效濃度。
- 口服 penicillin（amoxicillin 除外）應在飯前或飯後 1–2 小時服用。

## 主要副作用
- **過敏**：過敏性休克（約 0.05%）、血清病樣反應（暴露後 7–12 天）、皮疹、間質性腎炎、嗜酸性球增多、溶血性貧血、血管炎。
- 腎衰竭病人高劑量可能**抽搐**。
- 腸胃不適、*C. difficile* 腸炎、念珠菌感染。

## 禁忌與注意
- 自述 penicillin 過敏約 5–8%，但真正嚴重反應者很少；可做皮膚試驗，陰性多數可安全使用。
- 嚴重過敏但必須使用時（如腸球菌心內膜炎、神經梅毒）可做**減敏**。

## 重要交互作用
- **Probenecid** 抑制腎小管分泌，可提高血中濃度。

## 監測
- 過敏反應、腎功能（劑量調整）、高劑量鉀鹽注意血鉀。<span class="verify">血鉀監測為一般建議</span>

## 藥師重點
- 溶液在室溫 24 小時內失效，需新鮮配製。
- Benzathine／procaine 劑型**只能 IM**。<span class="verify">誤 IV 的風險需查仿單</span>

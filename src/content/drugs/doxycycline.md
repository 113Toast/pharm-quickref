---
name: Doxycycline
aliases: ["Tetracycline", "四環黴素類"]
class: "Tetracycline"
classZh: "四環黴素類"
groups: ["四環黴素類", "抗 MRSA 藥（vancomycin 等）", "抗寄生蟲與抗瘧藥"]
routes: ["PO", "IV"]
doses:
  - { id: chlamydia, label: "披衣菌、淋病併用", route: "PO", dose: "100 mg BID × 7 天", ref: "2021 CDC" }
  - { id: pid, label: "PID", route: "PO／IV", dose: "100 mg q12h，共 14 天", ref: "2021 CDC" }
  - { id: sinusitis, label: "鼻竇炎（成人替代）", route: "PO", dose: "100 mg q12h", ref: "上呼吸道感染講義" }
  - { id: pep, label: "Doxy-PEP", route: "PO", dose: "200 mg 單次，72 小時內", ref: "2024 CDC" }
  - { id: book1, label: "一般劑量", route: "PO／IV", dose: "100 mg QD–BID", ref: "Katzung Ch44 p.856–859" }
source:
  chapter: 44
  chapterTitle: "Tetracyclines, Macrolides, Clindamycin, Chloramphenicol, Streptogramins, Oxazolidinones, & Pleuromutilins"
  pages: "856–859"
related: ["minocycline", "tigecycline", "azithromycin"]
updated: "2026-12-22"
---

## 機轉
- 可逆結合 **30S** 次單元，阻止 aminoacyl-tRNA 進入 A site → 抑菌。
- 對 Tet(K) 外排幫浦的受質性差，部分對 tetracycline 抗藥的菌仍敏感。

## 適應症
- 立克次體、*Borrelia*（萊姆病）、*Anaplasma*、*Ehrlichia* 的首選。
- 黴漿菌、**披衣菌**（披衣菌子宮頸炎與尿道炎首選 7 天療程）。
- Penicillin 過敏者的一、二期梅毒替代。
- 幽門桿菌合併療法、痤瘡、支氣管炎急性惡化、社區型肺炎、鉤端螺旋體病、瘧疾預防等。

## 給藥途徑與劑量
{{doses}}

- 生體可用率 95–100%，**不受食物影響**；t½ 16–18 小時。
- **非腎排除，腎衰竭不需調整**。

## 主要副作用
- **腸胃**：噁心、嘔吐、腹瀉（最常見的停藥原因）；罕見**食道潰瘍**。
- 菌叢改變：念珠菌、*C. difficile*（風險可能較其他抗生素低）。
- **骨骼與牙齒**：沉積於生長中的骨骼與牙齒 → 牙齒變色、琺瑯質發育不全、骨骼生長受影響。
- **光敏感**、肝毒性（懷孕、肝病、高劑量 IV）、頭暈耳鳴（minocycline 較多）。

## 禁忌與注意
> **孕婦與 8 歲以下兒童避免使用**（特殊情況如疑似洛磯山斑疹熱除外）（Ch44 p.859）。

## 重要交互作用
- **多價陽離子**（Ca²⁺、Mg²⁺、Fe²⁺、Al³⁺、乳製品、制酸劑、鐵劑）螯合 → 吸收下降，不可同時服用。
- **Carbamazepine、phenytoin、barbiturate、長期飲酒**：酵素誘導，t½ 縮短約 50%。

## 監測
- 腸胃症狀、皮膚（光敏感）、肝功能（高風險者）。

## 藥師重點
- 用藥指導：配 **一大杯水（約 240 mL）**，服藥後**保持直立至少 30 分鐘**，避免食道潰瘍；避免曝曬。
- 口服四環黴素類的首選（耐受性好、BID、不受食物影響）。

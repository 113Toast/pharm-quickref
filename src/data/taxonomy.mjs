// 網站導覽的兩層分類：科別 → 臨床藥類。首頁、側欄、藥物列表、治療學列表共用。
// 藥物 frontmatter 的 groups 要用這裡的藥類名稱（第一個是主要分類，其餘為同時列出的位置）；
// 治療學頁 frontmatter 的 system 要用這裡的科別名稱。顯示順序就是下面的順序。
export const TAXONOMY = [
  { system: '心血管', groups: [
    'RAAS 抑制劑（ACEI、ARB、ARNI）',
    'β 阻斷劑',
    '鈣離子阻斷劑',
    '利尿劑',
    '其他降血壓藥',
    '硝酸鹽與抗心絞痛藥',
    '強心劑與心衰竭用藥',
    '升壓劑',
    '抗心律不整藥',
    '降血脂藥',
    '肺動脈高壓用藥',
  ] },
  { system: '血液與凝血', groups: [
    '抗凝血劑',
    '抗血小板藥',
    '血栓溶解劑',
    '抗凝血反轉劑',
    '貧血用藥（鐵劑、B12、葉酸、ESA）',
  ] },
  { system: '內分泌與代謝', groups: [
    '胰島素與升糖素',
    '口服降血糖藥',
    'GLP-1 受體致效劑',
    '甲狀腺用藥',
    '全身性類固醇',
    '骨質疏鬆用藥',
    '維生素 D 與副甲狀腺用藥',
    '垂體荷爾蒙與雄性素',
    '維生素與保健品',
  ] },
  { system: '感染症', groups: [
    '青黴素類',
    '頭孢菌素',
    'Carbapenem 與 monobactam',
    '抗 MRSA 藥（vancomycin 等）',
    '胺基醣苷類',
    '巨環內酯類與 clindamycin',
    '四環黴素類',
    '喹諾酮類',
    '其他抗生素',
    '抗結核與抗分枝桿菌藥',
    '抗黴菌藥',
    '抗 HIV 藥',
    '抗 B 肝與 C 肝藥',
    '抗疱疹與 CMV 藥',
    '流感與 RSV 用藥',
    '抗寄生蟲與抗瘧藥',
    '消毒劑',
  ] },
  { system: '呼吸與過敏', groups: [
    '支氣管擴張劑',
    '吸入類固醇與抗發炎藥',
    '氣喘生物製劑',
    '抗組織胺',
    '咳嗽、化痰與鼻塞用藥',
    '過敏性休克與血管性水腫用藥',
  ] },
  { system: '消化與肝膽', groups: [
    '胃酸抑制劑（PPI、H2 阻斷劑）',
    '胃黏膜保護劑',
    '止吐與促蠕動藥',
    '便秘用藥',
    '止瀉藥',
    '發炎性腸道疾病用藥',
    '肝膽與胰臟用藥',
  ] },
  { system: '腎臟與電解質', groups: [
    '電解質補充劑',
    '降鉀劑與降磷劑',
    '低血鈉用藥（vaptan）',
    '輸液與酸鹼製劑',
  ] },
  { system: '神經', groups: [
    '抗癲癇藥',
    '巴金森病用藥',
    '失智症用藥',
    '偏頭痛急性治療',
    '偏頭痛預防',
    '解痙與肌肉鬆弛劑',
    '重症肌無力用藥（膽鹼酯酶抑制劑）',
  ] },
  { system: '精神與睡眠', groups: [
    '抗憂鬱藥',
    '抗精神病藥',
    '情緒穩定劑',
    '抗焦慮藥與 benzodiazepine',
    '安眠藥',
    '戒菸、戒酒與成癮治療',
  ] },
  { system: '疼痛與麻醉', groups: [
    'NSAID 與 acetaminophen',
    '鴉片類止痛藥',
    '神經痛用藥',
    '全身麻醉與鎮靜藥',
    '局部麻醉劑',
    '神經肌肉阻斷劑與反轉劑',
  ] },
  { system: '腫瘤', groups: [
    '化療藥',
    '標靶與免疫治療',
    '荷爾蒙治療',
    '化療輔助與保護藥',
  ] },
  { system: '免疫與風濕', groups: [
    '類風濕性關節炎用藥（DMARD）',
    '免疫抑制劑（移植與自體免疫）',
    '免疫生物製劑（抗 TNF、IL-6 等）',
    '痛風藥',
  ] },
  { system: '泌尿與生殖', groups: [
    '攝護腺肥大用藥',
    '膀胱過動與尿滯留用藥',
    '勃起功能障礙用藥',
    '女性荷爾蒙與更年期用藥',
    '避孕藥',
    '引產、產後出血與流產用藥',
    '不孕與子宮內膜異位用藥',
  ] },
  { system: '皮膚與眼科', groups: [
    '乾癬用藥',
    '外用抗感染藥',
    '青光眼用藥',
  ] },
  { system: '中毒與解毒', groups: [
    '解毒劑',
    '重金屬螯合劑',
  ] },
];

// 藥多、需要在藥類內再分小標的藥類：依藥物的 classZh 分，只有一個藥的 classZh 併到「其他」。
const WITH_SUBHEADS = new Set(['RAAS 抑制劑（ACEI、ARB、ARNI）', '利尿劑', '降血脂藥', '口服降血糖藥', '抗憂鬱藥']);

export const SYSTEMS = TAXONOMY.map((t) => t.system);
export const GROUPS = TAXONOMY.flatMap((t) => t.groups);

const systemOf = new Map(TAXONOMY.flatMap((t) => t.groups.map((g) => [g, t.system])));
export const groupSystem = (g) => systemOf.get(g);

// 藥物列表頁的錨點
export const systemAnchor = (s) => `s${SYSTEMS.indexOf(s) + 1}`;
export const groupAnchor = (g) => `g${GROUPS.indexOf(g) + 1}`;

// 藥類內的小標：回傳 [{ label, drugs }]；不分小標時只有一組，label 為空
function subheads(name, drugs) {
  if (!WITH_SUBHEADS.has(name)) return [{ label: '', drugs }];
  const by = Map.groupBy(drugs, (d) => d.data.classZh);
  const parts = [...by].filter(([, l]) => l.length > 1).map(([label, l]) => ({ label, drugs: l }));
  const rest = [...by].filter(([, l]) => l.length === 1).flatMap(([, l]) => l);
  return rest.length ? [...parts, { label: '其他', drugs: rest }] : parts;
}

// 把藥物與治療學頁排進兩層分類；total 為該科別不重複的藥數
export function buildTree(drugs, diseases = []) {
  const byName = [...drugs].sort((a, b) => a.data.name.localeCompare(b.data.name));
  const byOrder = [...diseases].sort((a, b) => a.data.order - b.data.order);
  return TAXONOMY.map(({ system, groups }) => {
    const list = groups.map((name) => {
      const inGroup = byName.filter((d) => d.data.groups.includes(name));
      return { name, drugs: inGroup, parts: subheads(name, inGroup) };
    });
    return {
      system,
      groups: list,
      total: new Set(list.flatMap((g) => g.drugs.map((d) => d.id))).size,
      diseases: byOrder.filter((d) => d.data.system === system),
    };
  });
}

// 內容檢查用：回傳錯誤訊息
export function taxonomyErrors(drugs, diseases) {
  const errors = [];
  for (const d of drugs) {
    const g = d.data.groups;
    if (!Array.isArray(g) || !g.length) errors.push(`drugs/${d.id}.md 沒有 groups（導覽分類），請從 src/data/taxonomy.mjs 選一個藥類填入`);
    else {
      for (const x of g) if (!systemOf.has(x)) errors.push(`drugs/${d.id}.md 的 groups「${x}」不在 src/data/taxonomy.mjs`);
      if (new Set(g).size !== g.length) errors.push(`drugs/${d.id}.md 的 groups 重複`);
    }
  }
  for (const d of diseases) if (!SYSTEMS.includes(d.data.system)) errors.push(`diseases/${d.id}.md 的 system「${d.data.system}」不在 src/data/taxonomy.mjs`);
  for (const g of GROUPS) if (!drugs.some((d) => d.data.groups?.includes(g))) errors.push(`src/data/taxonomy.mjs 的藥類「${g}」沒有任何藥`);
  return errors;
}

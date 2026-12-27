// The first JSFiddle color for China also represented mainland China itself.
export const categories = {
  visa_free:     { title: '免签', color: '#39AC69' },
  on_arrival:    { title: '落地签', color: '#1C4FAF' },
  evisa:         { title: '简单电子签', color: '#52B9F4' },
  us_visa:       { title: '持美签免签', color: '#F2C333', optional: true },
  us_green_card: { title: '持美国绿卡免签', color: '#005B5C', optional: true },
  ca_visa:       { title: '持加签免签', color: '#D84E46', optional: true },
  schengen_visa: { title: '持申根签免签', color: '#8856C6', optional: true }
};

export const defaultConditions = ['us_visa'];
const defaults = new Set(defaultConditions);
// Keep both the SVG fragment and the import used by existing map.js clients.
export const limitedUsVisaPatternId = 'ar-us-visa';
export { limitedUsVisaPatternId as argentinaPatternId };

// Keep route priority independent of legend order, data order and click order.
export const priority = [
  'visa_free', 'us_green_card', 'us_visa', 'ca_visa', 'schengen_visa', 'evisa', 'on_arrival'
];

export function appearance(id, policies, selected=defaults, labels={}, limitedUsVisa=false) {
  const matches=priority.filter(key=>policies.includes(key) &&
    (!categories[key].optional || selected.has(key)));
  const display=matches[0] ?? null;
  // Only some US visa classes qualify. Use a visual cue without a blanket
  // visa label, and let a matching green card take its normal priority.
  let color=categories[display]?.color ?? (id==='AQ'?'#EBEDEF':'#DDE1E5');
  if (limitedUsVisa && !display && selected.has('us_visa')) {
    color='url(#'+limitedUsVisaPatternId+')';
  }
  return {display,color,detail:matches.map(key=>labels[key] || categories[key].title).join('、')};
}

function checkText(value,id) {
  if (typeof value!=='string' || !value.trim() || /[<>\r\n]/.test(value)) {
    throw Error('Check label for '+id);
  }
}

// A caution without a classification can be attached to a gray destination.
// Review both sides of a scheduled rule before it is allowed into a release.
function rule(id,source) {
  const {policies,labels={},note='',fallbackNote='',limitedUsVisa=false}=source;
  if (Object.hasOwn(source,'display') || Object.hasOwn(source,'also')) {
    throw Error('Use policies instead of display/also for '+id);
  }
  if (!Array.isArray(policies) || new Set(policies).size!==policies.length ||
      policies.some(key=>typeof key!=='string'||!Object.hasOwn(categories,key))) {
    throw Error('Check policies for '+id);
  }
  if (!policies.length && limitedUsVisa && !note) throw Error('Missing note for '+id);
  if (typeof limitedUsVisa!=='boolean') throw Error('Check limitedUsVisa for '+id);
  if (!labels || typeof labels!=='object' || Array.isArray(labels)) throw Error('Check labels for '+id);
  if (note!=='') checkText(note,id);
  if (fallbackNote!=='') checkText(fallbackNote,id);
  for (const [key,value] of Object.entries(labels)) {
    if (!policies.includes(key)) throw Error('Unexpected label for '+id);
    checkText(value,id);
  }
  return {policies,labels,note,fallbackNote,limitedUsVisa};
}

export function toAreas(records, ids, now=Date.now()) {
  if (!Array.isArray(records) || !records.length) throw Error('Missing country list');
  const seen=new Set();
  return records.map(record=>{
    const {id,zh,en,regionLabel,next}=record;
    if (!/^[A-Z]{2}$/.test(id) || !ids.has(id) || seen.has(id)) {
      throw Error('Unknown or duplicate area '+id);
    }
    seen.add(id);
    checkText(zh,id);
    checkText(en,id);
    if (regionLabel!==undefined) checkText(regionLabel,id);
    let current=rule(id,record);
    if (next) {
      const after=rule(id,next);
      const from=Date.parse(next.from);
      if (!Number.isFinite(from) || !/(?:Z|[+-]\d\d:\d\d)$/.test(next.from)) {
        throw Error('Missing effective date or time zone for '+id);
      }
      if (now>=from) current=after;
    }
    const view=appearance(id,current.policies,defaults,current.labels,current.limitedUsVisa);
    return {id,title:en,customData:zh,regionLabel,...current,...view};
  });
}

export function tooltipNote(a) {
  return (a.display || !a.policies.length) ? a.note || '' : a.fallbackNote || '';
}

// Wikimedia supplies locator positions in its 2754 × 1398 Robinson projection.
// Space nearby marks in display pixels, without moving the underlying shapes.
export function layoutDots(source, width, scale, offsetX, offsetY, zoom) {
  const t=Math.max(0,Math.min(1,(width-320)/420));
  const dots=source.map(({id,point:[u,v,r],bounds})=>{
    const [cx,cy,size]=bounds;
    const blend=Math.min(1,(zoom-1)/3);
    const x=offsetX+scale*(u+blend*(cx-u));
    const y=offsetY+scale*(v+blend*(cy-v));
    return {id,x,y,small:r<6,diameter:size*scale};
  }).filter(d=>zoom<=1.2 || d.diameter<10);
  for (const a of dots) {
    let nearest=Infinity;
    for (const b of dots) if (a!==b) nearest=Math.min(nearest,Math.hypot(a.x-b.x,a.y-b.y));
    a.r=Math.min(3.05+t*1.15,Math.max(2.08+t*.73,nearest*.48))*(a.small?.93:1);
  }
  // Split the gap in each colliding pair until no more adjustments are needed.
  for (let pass=0;pass<60;pass++) {
    let moved=0;
    for (let i=0;i<dots.length;i++) for (let j=i+1;j<dots.length;j++) {
      const a=dots[i], b=dots[j], dx=b.x-a.x, dy=b.y-a.y;
      const d=Math.hypot(dx,dy), gap=a.r+b.r+.24-d;
      if (gap<=0) continue;
      const sx=d?dx*gap/(2*d):gap/2, sy=d?dy*gap/(2*d):0;
      a.x-=sx; a.y-=sy; b.x+=sx; b.y+=sy;
      moved=Math.max(moved,gap);
    }
    if (moved<.001) break;
  }
  return dots;
}

// Keep names available offline even in WebViews without Chinese locale data.
// Named visa records take precedence over these neutral labels.
const regionNames = {
  AD: ["安道尔","Andorra"],
  AF: ["阿富汗","Afghanistan"],
  AI: ["安圭拉","Anguilla"],
  AQ: ["南极洲","Antarctica"],
  AR: ["阿根廷","Argentina"],
  AS: ["美属萨摩亚","American Samoa"],
  AT: ["奥地利","Austria"],
  AU: ["澳大利亚","Australia"],
  BE: ["比利时","Belgium"],
  BF: ["布基纳法索","Burkina Faso"],
  BG: ["保加利亚","Bulgaria"],
  BL: ["圣巴泰勒米","Saint Barthélemy"],
  CA: ["加拿大","Canada"],
  CC: ["科科斯（基林）群岛","Cocos (Keeling) Islands"],
  CF: ["中非共和国","Central African Republic"],
  CG: ["刚果（布）","Republic of the Congo"],
  CH: ["瑞士","Switzerland"],
  CX: ["圣诞岛","Christmas Island"],
  CY: ["塞浦路斯","Cyprus"],
  CZ: ["捷克","Czechia"],
  DE: ["德国","Germany"],
  DK: ["丹麦","Denmark"],
  DZ: ["阿尔及利亚","Algeria"],
  EC: ["厄瓜多尔","Ecuador"],
  EE: ["爱沙尼亚","Estonia"],
  EH: ["西撒哈拉","Western Sahara"],
  ER: ["厄立特里亚","Eritrea"],
  ES: ["西班牙","Spain"],
  FI: ["芬兰","Finland"],
  FK: ["福克兰群岛","Falkland Islands"],
  FM: ["密克罗尼西亚联邦","Federated States of Micronesia"],
  FO: ["法罗群岛","Faroe Islands"],
  FR: ["法国","France"],
  GB: ["英国","United Kingdom"],
  GF: ["法属圭亚那","French Guiana"],
  GG: ["根西岛","Guernsey"],
  GH: ["加纳","Ghana"],
  GI: ["直布罗陀","Gibraltar"],
  GL: ["格陵兰","Greenland"],
  GM: ["冈比亚","Gambia"],
  GP: ["瓜德罗普","Guadeloupe"],
  GR: ["希腊","Greece"],
  GT: ["危地马拉","Guatemala"],
  GY: ["圭亚那","Guyana"],
  HK: ["香港","Hong Kong"],
  HM: ["赫德岛和麦克唐纳群岛","Heard & McDonald Islands"],
  HR: ["克罗地亚","Croatia"],
  HU: ["匈牙利","Hungary"],
  IE: ["爱尔兰","Ireland"],
  IL: ["以色列","Israel"],
  IM: ["马恩岛","Isle of Man"],
  IN: ["印度","India"],
  IO: ["英属印度洋领地","British Indian Ocean Territory"],
  IS: ["冰岛","Iceland"],
  IT: ["意大利","Italy"],
  JE: ["泽西岛","Jersey"],
  JP: ["日本","Japan"],
  KI: ["基里巴斯","Kiribati"],
  KP: ["朝鲜","North Korea"],
  KR: ["韩国","South Korea"],
  KW: ["科威特","Kuwait"],
  LI: ["列支敦士登","Liechtenstein"],
  LR: ["利比里亚","Liberia"],
  LT: ["立陶宛","Lithuania"],
  LU: ["卢森堡","Luxembourg"],
  LV: ["拉脱维亚","Latvia"],
  LY: ["利比亚","Libya"],
  MC: ["摩纳哥","Monaco"],
  MF: ["法属圣马丁","Saint Martin"],
  MH: ["马绍尔群岛","Marshall Islands"],
  ML: ["马里","Mali"],
  MO: ["澳门","Macao"],
  MQ: ["马提尼克","Martinique"],
  MT: ["马耳他","Malta"],
  NA: ["纳米比亚","Namibia"],
  NC: ["新喀里多尼亚","New Caledonia"],
  NE: ["尼日尔","Niger"],
  NF: ["诺福克岛","Norfolk Island"],
  NI: ["尼加拉瓜","Nicaragua"],
  NL: ["荷兰","Netherlands"],
  NO: ["挪威","Norway"],
  NZ: ["新西兰","New Zealand"],
  PL: ["波兰","Poland"],
  PM: ["圣皮埃尔和密克隆群岛","Saint Pierre and Miquelon"],
  PN: ["皮特凯恩群岛","Pitcairn Islands"],
  PT: ["葡萄牙","Portugal"],
  PY: ["巴拉圭","Paraguay"],
  RO: ["罗马尼亚","Romania"],
  SD: ["苏丹","Sudan"],
  SE: ["瑞典","Sweden"],
  SI: ["斯洛文尼亚","Slovenia"],
  SK: ["斯洛伐克","Slovakia"],
  SY: ["叙利亚","Syria"],
  SZ: ["斯威士兰","Eswatini"],
  TD: ["乍得","Chad"],
  TF: ["法属南部领地","French Southern Territories"],
  TK: ["托克劳","Tokelau"],
  TM: ["土库曼斯坦","Turkmenistan"],
  TT: ["特立尼达和多巴哥","Trinidad and Tobago"],
  TW: ["台湾","Taiwan"],
  VA: ["梵蒂冈","Vatican City"],
  VC: ["圣文森特和格林纳丁斯","Saint Vincent and the Grenadines"],
  VE: ["委内瑞拉","Venezuela"],
  WF: ["瓦利斯和富图纳","Wallis & Futuna"],
  XK: ["科索沃","Kosovo"],
  YE: ["也门","Yemen"],
  YT: ["马约特","Mayotte"]
};

// A policy may be removed in a data-only update. Keep its name and hit target.
export function mapRegions(records, ids, now=Date.now()) {
  const listed=new Map(toAreas(records,ids,now).map(a=>[a.id,a]));
  let zh,en;
  return Array.from(ids,id=>{
    if (listed.has(id)) return listed.get(id);
    let name=regionNames[id];
    if (!name && typeof Intl.DisplayNames==='function') {
      zh ??= new Intl.DisplayNames('zh-CN',{type:'region'});
      en ??= new Intl.DisplayNames('en',{type:'region'});
      name=[zh.of(id),en.of(id)];
    }
    return {
      id, customData:name?.[0] || id, title:name?.[1] || id,
      policies:[], ...appearance(id,[])
    };
  });
}

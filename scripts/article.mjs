import { appearance, categories, priority, tooltipNote } from '../categories.js';

export const continents = {
  asia: ['亚洲','Asia'], europe: ['欧洲','Europe'],
  'north-america': ['北美洲','North America'], 'south-america': ['南美洲','South America'],
  africa: ['非洲','Africa'], oceania: ['大洋洲','Oceania']
};

// The plugin ships only the vocabulary and base-map names. Policies, including
// scheduled replacements, always come from the map's live countries.json.
export function articleData(records, rows) {
  const legend=Object.fromEntries(priority.map(k=>[k,[categories[k].title,categories[k].color]]));
  const names=Object.fromEntries(rows.map(r=>[r.id,[r.customData,r.title]]).sort());
  const index={continents,legend,names};
  const regions=new Map(rows.map(r=>[r.id,r]));
  const sections=new Map(Object.keys(continents).map(c=>[c,[]]));
  for (const {id,continent} of records) {
    if (!sections.has(continent)) throw Error('Check continent for '+id);
    if (id!=='CN') sections.get(continent).push(regions.get(id));
    regions.delete(id);
  }
  const collator=new Intl.Collator('en',{sensitivity:'base'});
  const compare=(a,b)=>collator.compare(a.title,b.title)||a.id.localeCompare(b.id);
  const all=new Set(priority);
  const md=s=>s.replace(/[\\`*_\[\]<>]/g,'\\$&');
  const lines=['# 中国普通护照入境政策一览',''];
  for (const [key,list] of sections) {
    if (!list.length) continue;
    lines.push('## '+continents[key][0],'');
    for (const r of list.sort(compare)) {
      const view=appearance(r.id,r.policies,all,r.labels,r.limitedUsVisa);
      const info=[r.regionLabel,view.detail,tooltipNote({...r,...view})].filter(Boolean);
      lines.push('- **'+md(r.customData)+'** '+md(r.title)+'　'+info.map(md).join(' · '));
    }
    lines.push('');
  }
  if (regions.size) {
    lines.push('## 暂未收录政策的地图区域','');
    for (const r of [...regions.values()].sort(compare)) lines.push('- '+md(r.customData)+' '+md(r.title));
  }
  return {index,markdown:lines.join('\n')+'\n'};
}

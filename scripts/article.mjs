import { appearance, categories, priority, tooltipNote } from '../categories.js';

export const continents = {
  asia: ['亚洲','Asia'], europe: ['欧洲','Europe'],
  'north-america': ['北美洲','North America'], 'south-america': ['南美洲','South America'],
  africa: ['非洲','Africa'], oceania: ['大洋洲','Oceania'],
  antarctica: ['南极洲','Antarctica']
};
const noPolicy='暂无已知的签证减免政策。';

// The plugin ships only the vocabulary and base-map names. Policies, including
// scheduled replacements, always come from the map's live countries.json.
export function articleData(records, rows) {
  const legend=Object.fromEntries(priority.map(k=>[k,[categories[k].title,categories[k].color]]));
  const geography=new Map(records.map(r=>[r.id,r.continent]));
  const sections=new Map(Object.keys(continents).map(c=>[c,[]]));
  const names={};
  for (const row of rows) {
    const group=geography.get(row.id);
    if (!sections.has(group)) throw Error('Check continent for '+row.id);
    names[row.id]=[row.customData,row.title,group];
    if (row.id!=='CN') sections.get(group).push(row);
  }
  const index={continents,legend,noPolicy,names:Object.fromEntries(Object.entries(names).sort())};
  const collator=new Intl.Collator('en',{sensitivity:'base'});
  const compare=(a,b)=>collator.compare(a.title,b.title)||a.id.localeCompare(b.id);
  const all=new Set(priority);
  const md=s=>s.replace(/[\\`*_\[\]<>]/g,'\\$&');
  const lines=['# 中国普通护照入境政策一览','','本文只列出地图涵盖的签证减免政策，不受地图勾选项影响。',''];
  for (const [key,list] of sections) {
    if (!list.length) continue;
    lines.push('## '+continents[key][0],'');
    for (const r of list.sort(compare)) {
      const view=appearance(r.id,r.policies,all,r.labels,r.limitedUsVisa);
      const note=tooltipNote({...r,...view}) || (r.policies.length ? '' : noPolicy);
      const info=[r.regionLabel,view.detail,note].filter(Boolean);
      lines.push('- **'+md(r.customData)+'** '+md(r.title)+'　'+info.map(md).join(' · '));
    }
    lines.push('');
  }
  return {index,markdown:lines.join('\n')+'\n'};
}

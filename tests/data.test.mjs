import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { appearance, categories, limitedUsVisaPatternId, toAreas, tooltipNote } from '../categories.js';

// These examples exercise the rules independently of current entry requirements.
const ids=new Set(['XA','XB','XC','XD']);
const sample={id:'XA',zh:'示例甲',en:'Example A',policies:['on_arrival','evisa']};
const keys=['us_green_card','us_visa','ca_visa','schengen_visa'];
const order=['visa_free',...keys,'evisa','on_arrival'];
const choices=Array.from({length:1<<keys.length},(_,mask)=>
  new Set(keys.filter((_,i)=>mask & (1<<i)).reverse()));
const view=(area,selected)=>({
  ...area,...appearance(area.id,area.policies,selected,area.labels,area.limitedUsVisa)
});

test('one fill per region, independent of the order in the data',()=>{
  const areas=toAreas([sample,
    {id:'XB',zh:'示例乙',en:'Example B',policies:['evisa','us_visa']},
    {id:'XC',zh:'示例丙',en:'Example C',policies:['visa_free']},
    {id:'XD',zh:'示例丁',en:'Example D',policies:['on_arrival']}],ids);
  assert.deepEqual(areas.map(a=>a.color),['#52B9F4','#F2C333','#39AC69','#1C4FAF']);
  assert.equal(areas[0].detail,'简单电子签、落地签');
  assert.equal(areas[0].customData,sample.zh);
  assert.equal(areas[0].title,sample.en);
});

test('reject unknown areas, duplicate rows and invalid names',()=>{
  for (const change of [{id:'ZZ'},{en:''},{zh:'<script>'},{regionLabel:'<b>'}]) {
    assert.throws(()=>toAreas([{...sample,...change}],ids));
  }
  assert.throws(()=>toAreas([sample,sample],ids));
  assert.throws(()=>toAreas([],ids));
});

test('validate current and future rules even before the transition',()=>{
  const from='2030-01-01T00:00:00Z';
  const {id,zh,en}=sample;
  for (const bad of [
    {}, {policies:null}, {policies:'evisa'}, {policies:['typo']}, {policies:[null]},
    {policies:['evisa','evisa']}, {policies:['evisa'],labels:{us_visa:'oops'}},
    {policies:[],limitedUsVisa:true}, {policies:[],note:'<oops>'}, {policies:['evisa'],fallbackNote:'<oops>'},
    {policies:['evisa'],labels:[]}, {policies:['evisa'],labels:{evisa:' '}},
    {policies:['evisa'],limitedUsVisa:'false'},
    {policies:['evisa'],display:'visa_free'}, {policies:['evisa'],also:['on_arrival']}
  ]) {
    assert.throws(()=>toAreas([{id,zh,en,...bad}],ids,0));
    assert.throws(()=>toAreas([{...sample,next:{from,...bad}}],ids,0));
  }
  for (const invalid of ['2030-01-01','2030-01-01T00:00:00','invalidZ',undefined]) {
    assert.throws(()=>toAreas([{...sample,next:{from:invalid,policies:['visa_free']}}],ids,0));
  }
});

test('all combinations of routes and credentials respect the same priority',()=>{
  assert.deepEqual(new Set(Object.keys(categories)),new Set(order));
  assert.equal(new Set(Object.values(categories).map(c=>c.color)).size,order.length);
  assert.equal(appearance('XA',keys).display,'us_visa');
  for (const enabled of choices) {
    for (let subset=0;subset<(1<<order.length);subset++) {
      const policies=order.filter((_,i)=>subset & (1<<i));
      const routes=policies.filter(k=>!keys.includes(k)||enabled.has(k));
      const expected={
        display:routes[0] ?? null,
        color:categories[routes[0]]?.color ?? '#DDE1E5',
        detail:routes.map(k=>categories[k].title).join('、')
      };
      assert.deepEqual(appearance('XA',policies,enabled),expected);
      assert.deepEqual(appearance('XA',policies.reverse(),enabled),expected);
    }
  }
});

test('optional credentials retain custom labels, geographic labels and fallback notes',()=>{
  const [area]=toAreas([{...sample,regionLabel:'示例地区',policies:['us_visa','us_green_card'],
    labels:{us_visa:'凭签证入境',us_green_card:'凭居留证入境'},
    note:'已匹配',fallbackNote:'未匹配'}],ids);
  for (const enabled of choices) {
    const shown=view(area,enabled);
    const labels=[];
    if (enabled.has('us_green_card')) labels.push('凭居留证入境');
    if (enabled.has('us_visa')) labels.push('凭签证入境');
    assert.equal(shown.detail,labels.join('、'));
    assert.equal(shown.regionLabel,'示例地区');
    assert.equal(tooltipNote(shown),labels.length?'已匹配':'未匹配');
  }
});

test('unconditional routes keep their own notes and can override a label',()=>{
  const [free,gray]=toAreas([
    {...sample,policies:['evisa','visa_free'],labels:{evisa:'电子旅行授权'},note:'出发前办理'},
    {...sample,id:'XB',policies:[],note:'请提前确认'}
  ],ids);
  for (const enabled of choices) {
    const shown=view(free,enabled);
    assert.equal(shown.display,'visa_free');
    assert.equal(shown.detail,'免签、电子旅行授权');
    assert.equal(tooltipNote(shown),'出发前办理');
    assert.equal(view(gray,enabled).display,null);
    assert.equal(tooltipNote(view(gray,enabled)),'请提前确认');
  }
});

test('partial eligibility is a visual hint only, independent of the area code',()=>{
  const [marked,plain]=toAreas([
    {...sample,policies:['us_green_card'],limitedUsVisa:true,note:'条件甲',fallbackNote:'条件乙'},
    {...sample,id:'XB',policies:['us_green_card']}
  ],ids);
  for (const enabled of choices) {
    const shown=view(marked,enabled);
    const green=enabled.has('us_green_card');
    assert.equal(shown.display,green?'us_green_card':null);
    assert.equal(shown.detail,green?categories.us_green_card.title:'');
    assert.equal(shown.color,green?categories.us_green_card.color:
      enabled.has('us_visa')?'url(#'+limitedUsVisaPatternId+')':'#DDE1E5');
    assert.equal(tooltipNote(shown),green?'条件甲':'条件乙');
    assert.equal(view(plain,enabled).color,green?categories.us_green_card.color:'#DDE1E5');
  }
});

test('zone-aware transitions replace routes, custom labels, fallback and stripes',()=>{
  const next={from:'2030-01-01T00:00:00-03:00',policies:['evisa','visa_free'],note:'新说明'};
  const row={...sample,regionLabel:'示例地区',policies:['us_green_card'],limitedUsVisa:true,
    note:'原说明',fallbackNote:'原提醒',labels:{us_green_card:'指定证件'},next};
  const when=Date.parse('2030-01-01T03:00:00Z');
  const [before]=toAreas([row],ids,when-1);
  const [after]=toAreas([row],ids,when);
  assert.equal(tooltipNote(before),'原提醒');
  assert.equal(view(before,new Set(keys)).detail,'指定证件');
  assert.equal(after.detail,'免签、简单电子签');
  assert.equal(tooltipNote(after),'新说明');
  assert.equal(after.regionLabel,row.regionLabel);
  assert.deepEqual(after.labels,{});
  assert.equal(after.fallbackNote,'');
  assert.equal(after.limitedUsVisa,false);
});

test('a timed rule can expire to gray or activate with a new credential',()=>{
  const from='2030-01-01T00:00:00+01:00';
  const when=Date.parse('2029-12-31T23:00:00Z');
  const rows=[
    {...sample,next:{from,policies:[],note:'已到期'}},
    {...sample,id:'XB',policies:[],note:'尚未生效',next:{from,policies:['ca_visa'],fallbackNote:'需证件'}}
  ];
  const before=toAreas(rows,ids,when-1);
  const after=toAreas(rows,ids,when);
  assert.equal(before[0].display,'evisa');
  assert.equal(tooltipNote(before[1]),'尚未生效');
  assert.equal(after[0].display,null);
  assert.equal(tooltipNote(after[0]),'已到期');
  assert.equal(tooltipNote(after[1]),'需证件');
  assert.equal(view(after[1],new Set(['ca_visa'])).display,'ca_visa');
});

// Check the published input against structural invariants, never an independent
// country list, a policy date, a duration or the wording of a particular note.
test('each configured rule renders its own routes and text under all selections',()=>{
  const rows=JSON.parse(readFileSync('countries.json','utf8'));
  const codes=new Set(rows.map(r=>r.id));
  for (const row of rows) {
    const transitions=row.next ? [[Date.parse(row.next.from)-1,row],[Date.parse(row.next.from),row.next]] : [[0,row]];
    for (const [time,rule] of transitions) {
      const [area]=toAreas([row],codes,time);
      assert.deepEqual(area.policies,rule.policies,row.id);
      assert.equal(area.limitedUsVisa,rule.limitedUsVisa??false,row.id);
      for (const enabled of choices) {
        const shown=view(area,enabled);
        const routes=order.filter(k=>rule.policies.includes(k) && (!keys.includes(k)||enabled.has(k)));
        assert.equal(shown.display,routes[0]??null,row.id);
        assert.equal(shown.detail,routes.map(k=>rule.labels?.[k]??categories[k].title).join('、'),row.id);
        const note=routes.length || !rule.policies.length ? rule.note : rule.fallbackNote;
        assert.equal(tooltipNote(shown),note??'',row.id);
      }
    }
  }
});

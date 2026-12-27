import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { appearance, categories, toAreas, tooltipNote } from '../categories.js';
const ids = new Set(['KH', 'CO', 'BR', 'UY']);
const sample = {id:'KH', zh:'柬埔寨', en:'Cambodia', policies:['on_arrival','evisa']};
test('one fill per region, independent of alternative categories', () => {
  const areas = toAreas([sample,
    {id:'CO', zh:'哥伦比亚', en:'Colombia', policies:['evisa','us_visa']},
    {id:'BR', zh:'巴西', en:'Brazil', policies:['visa_free']},
    {...sample,id:'UY',policies:['on_arrival']}], ids);
  assert.deepEqual(areas.map(a => a.color), ['#52B9F4','#F2C333','#39AC69','#1C4FAF']);
  assert.equal(areas[0].detail,'简单电子签、落地签');
  assert.equal(areas[0].customData, '柬埔寨');
  assert.equal(areas[0].title, 'Cambodia');
});
test('invalid data stops deployment', () => {
  for (const change of [{id:'ZZ'},{en:''},{zh:'<script>'},{regionLabel:'<b>'}]) {
    assert.throws(() => toAreas([{...sample,...change}], ids));
  }
  assert.throws(() => toAreas([sample,sample], ids));
  assert.throws(() => toAreas([], ids));
});

test('the first available route sets the fill and all routes appear in priority order', () => {
  const keys=['us_green_card','us_visa','ca_visa','schengen_visa'];
  const order=['visa_free',...keys,'evisa','on_arrival'];
  assert.deepEqual(new Set(Object.keys(categories)),new Set(order));
  assert.equal(new Set(Object.values(categories).map(c=>c.color)).size,7);
  assert.equal(appearance('XX',keys).display,'us_visa');
  for (let mask=0;mask<16;mask++) {
    const enabled=new Set(keys.filter((_,i)=>mask & (1<<i)).reverse());
    for (let subset=0;subset<(1<<order.length);subset++) {
      const policies=order.filter((_,i)=>subset & (1<<i));
      const routes=policies.filter(k=>!keys.includes(k)||enabled.has(k));
      const expected={
        display:routes[0] ?? null,
        color:categories[routes[0]]?.color ?? '#DDE1E5',
        detail:routes.map(k=>categories[k].title).join('、')
      };
      assert.deepEqual(appearance('XX',policies,enabled),expected);
      assert.deepEqual(appearance('XX',policies.reverse(),enabled),expected);
    }
  }
});

const records=JSON.parse(readFileSync('countries.json','utf8'));
const codes=new Set(records.map(r=>r.id));
const at=(code,when)=>toAreas([records.find(r=>r.id===code)],codes,Date.parse(when))[0];

test('scheduled rules follow the date at the destination, including a return to gray',()=>{
  const old=at('UY','2027-01-01T02:59:59Z');
  assert.equal(old.display,'us_visa');
  assert.equal(old.policies.includes('us_green_card'),false);
  assert.match(tooltipNote({...old,display:null}),/2027/);
  const current=at('UY','2027-01-01T03:00:00Z');
  assert.deepEqual(current.policies,['visa_free']);
  assert.match(tooltipNote(current),/电子芯片/);
  assert.match(current.note,/限旅游或商务，不含参会.*90天.*再延90天/);
  for (const note of [old.note,old.fallbackNote,current.note]) {
    assert.match(note,/卡拉斯科.*拉古纳-德尔绍斯.*蒙得维的亚.*科洛尼亚.*卡梅洛/);
  }
  assert.equal(at('MK','2026-12-31T22:59:59Z').display,'us_visa');
  const expired=at('MK','2026-12-31T23:00:00Z');
  assert.equal(expired.display,null);
  assert.match(tooltipNote(expired),/到期/);
});

test('current and scheduled rules use the same policies array and reject legacy fields',()=>{
  const from='2027-01-01T00:00:00Z';
  const {id,zh,en}=sample;
  for (const bad of [
    {}, {policies:null}, {policies:'evisa'}, {policies:['typo']}, {policies:[null]},
    {policies:['evisa','evisa']}, {policies:['evisa'],labels:{us_visa:'oops'}},
    {policies:[]}, {policies:[],note:'<oops>'},
    {policies:['evisa'],display:'visa_free'}, {policies:['evisa'],also:['on_arrival']}
  ]) {
    assert.throws(()=>toAreas([{id,zh,en,...bad}],ids,0));
    assert.throws(()=>toAreas([{...sample,next:{from,...bad}}],ids,0));
  }
  assert.throws(()=>toAreas([{...sample,next:{from:'2027-01-01',policies:['visa_free']}}],ids,0));
});

test('a scheduled change replaces all policies and notes at the effective time',()=>{
  const next={from:'2027-01-01T00:00:00+08:00',policies:['evisa','visa_free'],note:'新说明'};
  const row={...sample,note:'原说明',labels:{on_arrival:'指定口岸落地签'},next};
  const when=Date.parse(next.from);
  const [before]=toAreas([row],ids,when-1);
  const [after]=toAreas([row],ids,when);
  assert.equal(before.detail,'简单电子签、指定口岸落地签');
  assert.equal(tooltipNote(before),'原说明');
  assert.equal(after.detail,'免签、简单电子签');
  assert.equal(tooltipNote(after),'新说明');
  assert.deepEqual(after.labels,{});
});

test('the four eligibility lists are independent and direct entry is labeled separately',()=>{
  const entries=toAreas(records,codes,Date.parse('2026-12-27T00:00Z'));
  const rules=new Map(entries.map(a=>[a.id,a]));
  const view=(id,...keys)=>{
    const r=rules.get(id);
    return appearance(id,r.policies,new Set(keys),r.labels);
  };
  assert.equal(view('VG').display,'visa_free');
  const ar=rules.get('AR');
  assert.equal(ar.display,null);
  assert.equal(view('AR','us_visa').display,null);
  for (const display of [null,'us_green_card']) {
    const note=tooltipNote({...ar,display});
    assert.match(note,/B1\/B2、H-1B、O-1、O-3、J-1、J-2 等美签和美国绿卡免签/);
    assert.match(note,/F-1、F-2、H-4 等美签不免签/);
    assert.match(note,/最多30天/);
    assert.doesNotMatch(note,/配偶/);
  }
  assert.equal(view('AR','us_visa','us_green_card').display,'us_green_card');
  assert.equal(view('AR','us_green_card').display,'us_green_card');
  assert.equal(view('AR','ca_visa','schengen_visa').display,null);
  assert.equal(view('CA','us_visa').display,null);
  assert.equal(view('CA','us_green_card').display,'us_green_card');
  assert.equal(view('KG','us_green_card','ca_visa').display,'evisa');
  assert.equal(view('KG','schengen_visa').display,'schengen_visa');
  assert.equal(view('CL','ca_visa').display,'ca_visa');
  assert.equal(view('CL','schengen_visa').display,null);
  assert.equal(view('CO','ca_visa').display,null);
  assert.equal(view('CO','schengen_visa').display,'schengen_visa');
  assert.equal(view('MX','ca_visa','schengen_visa').display,'ca_visa');
  assert.match(view('DE','schengen_visa').detail,/凭申根签入境/);
  assert.match(tooltipNote(rules.get('PF')),/旅行社/);
  assert.equal(view('KR','us_visa').display,null);
  assert.equal(view('SN').display,null);
  assert.equal(view('IQ').display,'evisa');
});

test('Argentina signals limited US visa eligibility with a fill only',()=>{
  const ar=at('AR','2026-12-27T00:00Z');
  const keys=['us_visa','us_green_card','ca_visa','schengen_visa'];
  for (let mask=0;mask<16;mask++) {
    const enabled=new Set(keys.filter((_,i)=>mask & (1<<i)));
    const shown=appearance(ar.id,ar.policies,enabled,ar.labels);
    const green=enabled.has('us_green_card');
    assert.equal(shown.display,green?'us_green_card':null);
    assert.equal(shown.detail,green?categories.us_green_card.title:'');
    assert.equal(shown.color,green?categories.us_green_card.color:
      enabled.has('us_visa')?'url(#ar-us-visa)':'#DDE1E5');
    assert.match(tooltipNote({...ar,...shown}),/B1\/B2.*F-1.*不免签/);
  }
});

test('additional routes keep visa-free priority and show the right conditions',()=>{
  const keys=['us_green_card','us_visa','ca_visa','schengen_visa'];
  for (const [id,other] of Object.entries({
    GE:keys, RS:['us_green_card','us_visa','schengen_visa'], PH:['us_visa','ca_visa','schengen_visa']
  })) {
    const a=at(id,'2026-12-27T00:00Z');
    assert.deepEqual(new Set(a.policies),new Set(['visa_free',...other]),id);
    assert.equal(appearance(id,a.policies,new Set()).detail,'免签',id);
    const all=appearance(id,a.policies,new Set(keys),a.labels);
    assert.equal(all.display,'visa_free',id);
    assert.equal(all.detail,['visa_free',...other].map(k=>categories[k].title).join('、'),id);
    assert.match(a.note,id==='PH'?/7天免签.*再延14天.*不可叠加/:/30天.*180天.*90天/,id);
  }
  const ke=at('KE','2026-12-27T00:00Z');
  assert.equal(ke.display,'visa_free');
  assert.equal(ke.detail,'免签、电子旅行授权（eTA）');
  assert.match(ke.note,/出发前.*获批/);
  const gt=at('GT','2026-12-27T00:00Z');
  assert.deepEqual(gt.policies,[]);
  assert.match(tooltipNote(gt),/绿卡.*连续居住满3年.*仍须提前办签/);
  const pn=at('PN','2026-12-27T00:00Z');
  assert.deepEqual(pn.policies,['on_arrival']);
  assert.match(pn.note,/同一艘船.*14天/);
  const no=at('NO','2026-12-27T00:00Z');
  assert.deepEqual(no.policies,['schengen_visa']);
  for (const note of [no.note,no.fallbackNote]) assert.match(note,/斯瓦尔巴.*申根入境次数/);
});

test('simple e-visas follow the reviewed list, including alternate routes',()=>{
  const simple=toAreas(records,codes,Date.parse('2026-12-27T00:00Z'))
    .filter(r=>r.policies.includes('evisa')).map(r=>r.id).sort();
  assert.deepEqual(simple,'BH BJ BT BW CI CM DJ EG ET GA GN GQ ID IQ JO KE KG KH LA LK MD MG MM MN MS MW MZ NG NP OM PG PK RW SA SL ST TG TH TJ TZ UA UG VN ZA ZW'.split(' '));
  assert.equal(categories.evisa.title,'简单电子签');
  assert.match(at('BH','2026-12-27T00:00Z').note,/巴林国际机场.*14天或30天/);
});

test('longer stays add a separate e-visa option without changing the visa-free fill',()=>{
  const limits={
    TH:/免签.*30天.*180天.*90天.*电子签.*TR.*60天/,
    OM:/免签.*14天.*返程机票.*住宿.*医疗保险.*旅费证明.*30天电子签.*26B/,
    BJ:/首次入境.*90天内.*免签累计最多30天.*90天多次入境电子签/,
    MZ:/免签.*30天.*至少提前48小时.*eTA.*60天或90天电子签/
  };
  for (const [id,pattern] of Object.entries(limits)) {
    const a=at(id,'2026-12-27T00:00Z');
    assert.deepEqual(new Set(a.policies),new Set(['visa_free','evisa']),id);
    assert.equal(a.color,categories.visa_free.color,id);
    assert.equal(a.detail,'免签、简单电子签',id);
    assert.match(tooltipNote(a),pattern,id);
  }
});

test('restored e-visas follow selected exemptions and precede visas on arrival',()=>{
  const keys=['us_green_card','us_visa','ca_visa','schengen_visa'];
  const previous={
    BH:['on_arrival'], NP:['on_arrival'], ZW:['on_arrival'],
    KG:['us_visa','schengen_visa'], MD:keys,
    BW:[], GQ:[], NG:[], PG:[], UA:[]
  };
  for (const [id,prior] of Object.entries(previous)) {
    const area=at(id,'2026-12-27T00:00Z');
    assert.deepEqual(new Set(area.policies),new Set([...prior,'evisa']),id);
    for (let mask=0;mask<16;mask++) {
      const enabled=new Set(keys.filter((_,i)=>mask & (1<<i)));
      const shown=appearance(id,area.policies,enabled,area.labels);
      const preferred=prior.find(key=>enabled.has(key));
      assert.equal(shown.display,preferred??'evisa',id);
      assert.ok(shown.detail.includes('简单电子签'),id);
      if (prior.includes('on_arrival')) assert.equal(shown.detail,'简单电子签、落地签',id);
      assert.match(tooltipNote({...area,...shown}),/电子签/,id);
    }
  }
});

test('e-visa notes explain document and application requirements even on gray destinations',()=>{
  const notes={
    BW:/认证.*护照.*合并.*PDF/, ZW:/电子签.*落地签/,
    CD:/邀请函.*身份证明.*口岸.*7天/, LS:/暂停.*邮件.*体检/,
    SH:/医疗转运.*48小时.*无犯罪记录.*旧护照/, SS:/黄热病.*担保人.*邀请函/
  };
  for (const [id,pattern] of Object.entries(notes)) {
    const area=at(id,'2026-12-27T00:00Z');
    if (id!=='BW' && id!=='ZW') assert.deepEqual(area.policies,[],id);
    assert.match(tooltipNote(area),pattern,id);
  }
});

test('substantive review stays visible in gray and Colombia still follows the selected credentials',()=>{
  const rules=toAreas(records,codes,Date.parse('2026-12-27T00:00Z'));
  const byId=new Map(rules.map(r=>[r.id,r]));
  const keys=['us_visa','us_green_card','ca_visa','schengen_visa'];
  for (const id of ['AU','NZ','CC','CX','NF','JP']) {
    assert.deepEqual(byId.get(id).policies,[],id);
    assert.ok(tooltipNote(byId.get(id)),id);
  }
  for (const id of ['AU','NZ']) assert.match(tooltipNote(byId.get(id)),/电子签.*实质审核/);
  assert.match(tooltipNote(byId.get('NZ')),/澳大利亚出发.*NZeTA/);
  const co=byId.get('CO');
  for (let mask=0;mask<16;mask++) {
    const enabled=new Set(keys.filter((_,i)=>mask & (1<<i)));
    const shown=appearance(co.id,co.policies,enabled,co.labels);
    assert.equal(shown.display,['us_green_card','us_visa','schengen_visa'].find(k=>enabled.has(k))??null);
    assert.match(tooltipNote({...co,...shown}),/停留90天.*入境时.*180天.*电子签.*6个月.*最低月薪.*10倍.*医疗保险.*数据点.*难/);
  }
});

test('only the five US territories have the label and American Samoa keeps its separate entry rules',()=>{
  const rows=toAreas(records,codes);
  assert.deepEqual(rows.filter(a=>a.regionLabel==='美国属地').map(a=>a.id).sort(),['AS','GU','MP','PR','VI']);
  const samoa=rows.find(a=>a.id==='AS');
  assert.deepEqual(samoa.policies,[]);
  assert.match(tooltipNote(samoa),/入境许可/);
});

test('US destinations keep the EVUS reminder without repeating the green card label',()=>{
  const byId=new Map(records.map(r=>[r.id,r]));
  for (const code of ['US','GU','PR','VI','MP']) {
    const record=byId.get(code);
    assert.match(record.note,/十年期? B1、B2 或 B1\/B2 美签.*事先完成 EVUS 登记/,code);
    assert.doesNotMatch(record.note,/按永久居民返美规定办理/,code);
    assert.ok(record.policies.includes('us_green_card'),code);
  }
  assert.match(byId.get('MP').fallbackNote,/EVS-TAP.*暂停/);
});

test('short notes keep alternate routes and requirements beyond the map label',()=>{
  const byId=new Map(records.map(r=>[r.id,r]));
  assert.match(byId.get('AD').labels.schengen_visa,/再次入境申根区/);
  assert.match(byId.get('DE').note,/全申根区每180天累计最多90天/);
  assert.match(byId.get('GP').note,/法国领馆签发.*多次入境.*6个月至5年/);
  assert.match(byId.get('BI').note,/出发前.*在线申请落地签/);
  assert.match(byId.get('LA').note,/电子签和落地签.*口岸不同/);
  assert.match(byId.get('KE').labels.evisa,/eTA/);
  assert.match(byId.get('SG').note,/30天.*SG Arrival Card/);
});

test('destination notes preserve stay limits, entry points and document requirements',()=>{
  const byId=new Map(records.map(r=>[r.id,r]));
  assert.match(byId.get('AO').note,/每次最多30天，每年累计最多90天/);
  assert.match(byId.get('TR').note,/每180天内累计不超过90天/);
  assert.match(byId.get('PH').note,/14天.*马尼拉和宿务指定机场.*2028年1月15日/);
  assert.match(byId.get('HN').note,/^即使免签.*报备并获批。.*联系人.*邀请函.*至少还有效6个月/);
  assert.match(byId.get('WS').note,/30天.*90天访客许可.*不叠加/);
  assert.match(byId.get('EG').note,/落地签.*2,000美元现金.*往返机票.*酒店订单/);
  assert.match(byId.get('BO').note,/行程单.*财力证明.*全程酒店订单.*备案.*邀请函.*黄热病/);
  assert.match(byId.get('MZ').note,/30天.*至少提前48小时/);
  assert.match(byId.get('PG').note,/落地签仅限.*旅行社团队/);
  assert.match(byId.get('DO').note,/旅游卡/);
  assert.match(byId.get('CL').note,/不含 C 类过境签/);
});

test('notes retain specific validity and entry restrictions',()=>{
  const notes=new Map(records.map(r=>[r.id,r.note]));
  assert.match(notes.get('MX'),/多次入境/);
  assert.doesNotMatch(notes.get('MX'),/延期信|有效期内/);
  assert.match(notes.get('CL'),/剩余有效期至少6个月/);
  assert.match(notes.get('CO'),/入境时.*180天/);
  assert.match(notes.get('CY'),/两次或多次入境.*剩余有效期.*可用天数/);
  assert.match(notes.get('KG'),/3年.*过期护照.*玛纳斯机场.*7天.*21天/);
  assert.match(notes.get('ME'),/30天.*不得超过.*有效期/);
});

test('the travel scope is shared, including when a filter is off or a new rule takes effect',()=>{
  for (const record of records) {
    for (const rule of [record,record.next].filter(Boolean)) {
      for (const note of [rule.note,rule.fallbackNote].filter(Boolean)) {
        // Uruguay explicitly excludes conferences from the new business exemption.
        const shared=record.id==='UY' && rule===record.next ? note.replace('限旅游或商务，不含参会。','') : note;
        assert.doesNotMatch(shared,/旅游(?!卡)|商务|受雇|参会|研讨会|工作签证|旅行目的|访洪目的/,record.id);
      }
    }
  }
});

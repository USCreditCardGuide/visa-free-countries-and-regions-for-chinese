import test from 'node:test';
import assert from 'node:assert/strict';
import { mapRegions } from '../categories.js';
import { articleData } from '../scripts/article.mjs';

const ids=new Set(['XA','XB','XC','XD']);
const data=[
  {id:'XA',continent:'asia',zh:'甲地',en:'Zulu',policies:['ca_visa','evisa'],labels:{ca_visa:'指定证件'},
    next:{from:'2031-01-01T00:00:00+01:00',policies:['visa_free'],note:'新规'}},
  {id:'XB',continent:'asia',zh:'乙地',en:'Alpha',policies:[],note:'入境条件'},
  {id:'XC',continent:'africa',zh:'丙地',en:'Able',policies:['on_arrival']}
];
test('article groups by continent, sorts English names and exposes every route',()=>{
  const time=Date.parse(data[0].next.from);
  const {index,markdown}=articleData(data,mapRegions(data,ids,time-1));
  assert.match(markdown,/亚洲.*Alpha.*入境条件.*Zulu.*指定证件、简单电子签.*非洲.*Able.*暂未收录/s);
  assert.doesNotMatch(markdown,/新规/);
  assert.deepEqual(Object.keys(index.names),[...ids]);
  const after=articleData(data,mapRegions(data,ids,time));
  assert.deepEqual(after.index,index);
  assert.match(after.markdown,/Zulu.*免签.*新规/);
  assert.doesNotMatch(after.markdown,/指定证件/);
});
test('article rejects an absent or unsupported continent',()=>{
  for(const continent of [undefined,'typo','constructor']){
    const input=[{...data[0],continent}];
    assert.throws(()=>articleData(input,mapRegions(input,ids)),/continent/);
  }
});

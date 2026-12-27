import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { world } from '../scripts/world.mjs';
import { layoutDots,toAreas,mapRegions } from '../categories.js';

const {areas,points}=world();
const rows=JSON.parse(readFileSync('countries.json','utf8'));

test('all current destinations map to real shapes, with overseas regions separate',()=>{
  assert.equal(toAreas(rows,new Set(Object.keys(areas))).length,rows.length);
  for (const id of ['SG','SM','MV','TV','NR','VG','VI','BQ','RE','SX']) {
    assert.ok(areas[id] && points[id]);
  }
  for (const [a,b] of [['CN','MO'],['CN','HK'],['CN','TW'],['US','VI'],['FR','RE'],['NL','BQ']]) {
    assert.ok(areas[b] && !areas[a].includes(areas[b]));
  }
  assert.notDeepEqual(points.VG,points.VI);
});

test('every region has a Chinese and English name, independent of its policy',()=>{
  const now=Date.now();
  const all=mapRegions(rows,new Set(Object.keys(areas)),now);
  assert.equal(all.length,Object.keys(areas).length);
  const known=new Map(rows.map(r=>[r.id,r]));
  for (const a of all) {
    assert.match(a.customData,/\p{Script=Han}/u,a.id);
    assert.match(a.title,/[a-z]/i,a.id);
    assert.notEqual(a.title,a.id);
    const row=known.get(a.id);
    if (row) {
      const rule=row.next && now>=Date.parse(row.next.from) ? row.next : row;
      assert.deepEqual(a.policies,rule.policies);
      assert.equal(a.title,row.en);
      assert.equal(a.customData,row.zh);
    } else assert.equal(a.display,null);
  }
});
test('adding or removing a policy changes the classification without orphaning a region',()=>{
  const ids=new Set(Object.keys(areas).slice(0,2));
  const [first,second]=ids;
  const base={id:first,zh:'示例甲',en:'Example A',policies:['visa_free']};
  const added={id:second,zh:'示例乙',en:'Example B',policies:['evisa']};
  const initial=mapRegions([base],ids);
  const expanded=mapRegions([base,added],ids);
  assert.deepEqual(initial.map(r=>r.display),['visa_free',null]);
  assert.deepEqual(expanded.map(r=>r.display),['visa_free','evisa']);
  assert.deepEqual(mapRegions([base],ids),initial);
  assert.match(initial[1].customData,/\p{Script=Han}/u);
  assert.match(initial[1].title,/[a-z]/i);
});
test('one independent, non-overlapping marker per small region at overview',()=>{
  const locators=Object.entries(points).map(([id,point])=>({id,point,bounds:[0,0,1]}));
  for (const w of [280,312,352,382,520,728,1140,2200]) {
    const dots=layoutDots(locators,w,w/2754,4,4,1);
    assert.equal(new Set(dots.map(d=>d.id)).size,locators.length);
    for (const a of dots) {
      assert.ok(a.x>a.r && a.x<w+8-a.r && a.y>a.r && a.y<w*1398/2754+8-a.r);
      for (const b of dots) if (b!==a) {
        assert.ok(Math.hypot(b.x-a.x,b.y-a.y)>=a.r+b.r,a.id+' touches '+b.id);
      }
    }
  }
});
test('the locator yields to a readable island at high zoom',()=>{
  const island={id:'A',point:[12,42,6],bounds:[10,40,2]};
  assert.equal(layoutDots([island],730,1,0,0,1).length,1);
  assert.equal(layoutDots([island],730,8,0,0,8).length,0);
});

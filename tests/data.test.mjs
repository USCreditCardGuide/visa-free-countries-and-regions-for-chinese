import { test } from 'node:test';
import assert from 'node:assert/strict';
import { appearance, categories, toAreas } from '../categories.js';
const ids = new Set(['KH', 'CO', 'BR', 'UY']);
const sample = {id:'KH', zh:'柬埔寨', en:'Cambodia', display:'evisa', also:['on_arrival']};
test('one fill per region, independent of alternative categories', () => {
  const areas = toAreas([sample,
    {id:'CO', zh:'哥伦比亚', en:'Colombia', display:'us_visa', also:['evisa']},
    {id:'BR', zh:'巴西', en:'Brazil', display:'visa_free'},
    {...sample,id:'UY',display:'on_arrival',also:[]}], ids);
  assert.deepEqual(areas.map(a => a.color), ['#52B9F4','#F2C333','#39AC69','#1C4FAF']);
  assert.equal(areas[0].customData, '柬埔寨');
  assert.equal(areas[0].title, 'Cambodia');
});
test('invalid data stops deployment', () => {
  for (const change of [{id:'ZZ'},{en:''},{zh:'<script>'},{display:'visa'},{also:['evisa']},{also:['na']}]) {
    assert.throws(() => toAreas([{...sample,...change}], ids));
  }
  assert.throws(() => toAreas([sample,sample], ids));
  assert.throws(() => toAreas([], ids));
});

test('conditions are independent, with a stable fill and all matching labels', () => {
  const keys=['us_visa','us_green_card','ca_visa','schengen_visa'];
  assert.equal(new Set(Object.values(categories).map(c=>c.color)).size,7);
  const policies=['evisa',...keys];
  assert.equal(appearance('XX',policies).display,'us_visa');
  for (let mask=0;mask<16;mask++) {
    const active=keys.filter((_,i)=>mask & (1<<i));
    const enabled=new Set([...active].reverse());
    const result=appearance('XX',policies,enabled);
    assert.equal(result.display,active[0] ?? 'evisa');
    assert.equal(result.detail,(active.length ? active : ['evisa']).map(k=>categories[k].title).join('、'));
    assert.equal(appearance('XX',['visa_free',...keys],enabled).display,'visa_free');
    for (const key of keys) {
      const one=appearance('XX',[key],enabled);
      assert.equal(one.color,enabled.has(key) ? categories[key].color : '#DDE1E5');
      assert.equal(one.detail,enabled.has(key) ? categories[key].title : '');
    }
  }
  assert.equal(appearance('XX',['us_visa','evisa'],new Set()).display,'evisa');
  assert.equal(appearance('XX',['us_green_card','on_arrival']).display,'on_arrival');
});

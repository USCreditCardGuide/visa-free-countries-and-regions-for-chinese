import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toAreas } from '../categories.js';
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

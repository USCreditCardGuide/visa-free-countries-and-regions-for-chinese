import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { strict as assert } from 'node:assert';
import { categories,defaultConditions,limitedUsVisaPatternId,mapRegions,appearance,tooltipNote } from '../categories.js';

async function until(test) {
  for (let i=0;i<100;i++) {
    if (await test()) return;
    await delay(50);
  }
  throw Error('Map did not settle: ' + test);
}
const records = JSON.parse(readFileSync('countries.json'));
const asset=readFileSync('map.js','utf8').match(/assets\/world-[a-f0-9]+\.json/)[0];
const world=JSON.parse(readFileSync(resolve('dist',asset)));
assert.deepEqual(JSON.parse(readFileSync('dist/countries.json')),records);
const now=Date.now();
const regions=mapRegions(records,new Set(Object.keys(world.areas)),now);
const fills=Object.fromEntries(regions.map(r=>[r.id,r.color]));
const caption=a=>[[a.customData,a.regionLabel,a.detail].filter(Boolean).join(' · '),a.title,tooltipNote(a)].filter(Boolean);
const csp = readFileSync('_headers','utf8').match(/Content-Security-Policy: (.*)/)[1];
const root = resolve('dist');
const types = {'.js':'application/javascript','.html':'text/html; charset=utf-8','.json':'application/json','.css':'text/css','.svg':'image/svg+xml'};
const server = createServer((req, res) => {
  const path = new URL(req.url,'http://localhost').pathname;
  const file = resolve(root, '.' + (path === '/' ? '/index.html' : path));
  try {
    if (!file.startsWith(root+sep)) throw Error();
    const data=readFileSync(file);
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Content-Security-Policy':csp});
    res.end(data);
  } catch { res.writeHead(404); res.end(); }
});
server.listen(0, '127.0.0.1');
await once(server,'listening');
const url='http://127.0.0.1:'+server.address().port+'/';
const patternFill='url(#'+limitedUsVisaPatternId+')';
const dotFill=a=>a.display || a.color===patternFill ? a.color : '#B7C1CB';

// Only this final iframe load receives examples. Use real shapes as a canvas
// for invented rules so the coverage survives any change in the live data.
async function checkExamples(page,frame,toggle,touch) {
  const [marked,combo,territory,gray,arrival,free]=Object.keys(world.areas)
    .filter(id=>!world.points[id] && id!=='AQ');
  const change=now+60000;
  const cases=[
    {id:marked,zh:'甲地',en:'Alpha',policies:['us_green_card'],limitedUsVisa:true,
     note:'持证说明',fallbackNote:'签证类型有限制',
     next:{from:new Date(change).toISOString(),policies:[],note:'已到期'}},
    {id:combo,zh:'乙地',en:'Beta',policies:['evisa','schengen_visa','us_visa','ca_visa','us_green_card'],
     labels:{us_visa:'指定美签'},note:'多种方式同时适用'},
    {id:territory,zh:'丙地',en:'Gamma',regionLabel:'示例属地',policies:['us_visa','us_green_card'],
     labels:{us_green_card:'凭居留证入境',us_visa:'凭签证入境'},fallbackNote:'请确认所持证件'},
    {id:gray,zh:'丁地',en:'Delta',policies:[],note:'需提前办理'},
    {id:arrival,zh:'戊地',en:'Epsilon',policies:['on_arrival','evisa']},
    {id:free,zh:'己地',en:'Zeta',policies:['evisa','visa_free'],labels:{evisa:'电子旅行授权'}}
  ];
  await page.route(url+'countries.json',route=>route.fulfill({json:cases}));
  await frame.goto(url);
  const country=frame.locator('#country'),tip=frame.locator('#tooltip');
  const select=id=>country.selectOption(id);
  const expect=async (id,heading,fill,note='')=>{
    assert.equal(await country.inputValue(),id);
    assert.equal(await tip.locator('strong').textContent(),heading);
    assert.deepEqual(await tip.locator('small').allTextContents(),note?[note]:[]);
    assert.equal(await frame.locator('path[data-id='+id+']').getAttribute('fill'),fill);
  };
  const svg=async()=>{
    await frame.locator('#download').click();
    const download=page.waitForEvent('download');
    await frame.locator('[data-action=svg]').click();
    return readFileSync(await (await download).path(),'utf8');
  };
  const neutral='#DDE1E5';
  await select(marked);
  await expect(marked,'甲地',patternFill,'签证类型有限制');
  assert.deepEqual(await frame.locator('#chartdiv pattern#'+limitedUsVisaPatternId+' rect')
    .evaluateAll(rects=>rects.map(r=>r.getAttribute('fill'))),['#fff',categories.us_visa.color]);
  await toggle('us_green_card');
  await expect(marked,'甲地 · 持美国绿卡免签',categories.us_green_card.color,'持证说明');
  await toggle('us_green_card');
  await expect(marked,'甲地',patternFill,'签证类型有限制');
  if (!touch) {
    const exported=await svg();
    assert.ok(exported.includes('id="'+limitedUsVisaPatternId+'"'));
    assert.ok(exported.includes('fill="'+patternFill+'"'));
    await frame.evaluate(()=>{window.print=()=>{}});
    await frame.locator('#download').click();
    await frame.locator('[data-action=print]').click();
    await page.emulateMedia({media:'print'});
    const printed=frame.locator('#printed path[data-id='+marked+']');
    await printed.waitFor();
    assert.equal(await printed.getAttribute('fill'),'url(#printed-'+limitedUsVisaPatternId+')');
    assert.equal(await frame.locator('#printed pattern#printed-'+limitedUsVisaPatternId).count(),1);
    await frame.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
    await page.emulateMedia({media:'screen'});
    assert.equal(await frame.locator('#printed').count(),0);
  }
  await toggle('us_visa');
  await select(marked);
  await expect(marked,'甲地',neutral,'签证类型有限制');
  await select(gray);
  await expect(gray,'丁地',neutral,'需提前办理');
  await select(arrival);
  await expect(arrival,'戊地 · 简单电子签、落地签',categories.evisa.color);
  await select(free);
  await expect(free,'己地 · 免签、电子旅行授权',categories.visa_free.color);
  if (!touch) {
    const exported=await svg();
    assert.ok(!exported.includes(patternFill));
    assert.ok(exported.includes('简单电子签'));
    for (const c of Object.values(categories)) if (c.optional) assert.ok(!exported.includes(c.title));
  }
  await select(territory);
  await expect(territory,'丙地 · 示例属地',neutral,'请确认所持证件');
  for (const key of ['schengen_visa','ca_visa','us_visa','us_green_card']) await toggle(key);
  await expect(territory,'丙地 · 示例属地 · 凭居留证入境、凭签证入境',categories.us_green_card.color);
  await select(combo);
  await expect(combo,'乙地 · 持美国绿卡免签、指定美签、持加签免签、持申根签免签、简单电子签',
    categories.us_green_card.color,'多种方式同时适用');
  const box=await tip.boundingBox(),map=await frame.locator('#chartdiv').boundingBox();
  assert.ok(box.x>=map.x && box.x+box.width<=map.x+map.width);
  assert.ok(box.y>=map.y && box.y+box.height<=map.y+map.height);
  await toggle('us_green_card');
  await expect(combo,'乙地 · 指定美签、持加签免签、持申根签免签、简单电子签',
    categories.us_visa.color,'多种方式同时适用');
  await select(marked);
  await expect(marked,'甲地',patternFill,'签证类型有限制');
  await page.clock.setFixedTime(new Date(change));
  await frame.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
  await expect(marked,'甲地',neutral,'已到期');
}

let browser;
try {
  browser=await chromium.launch({executablePath:process.env.CHROME_BIN || '/usr/bin/google-chrome', headless:true});
  for (const touch of [false,true]) {
    const page=await browser.newPage({viewport:{width:touch?390:844,height:680},hasTouch:touch,isMobile:touch,acceptDownloads:true});
    page.setDefaultTimeout(12000);
    await page.clock.setFixedTime(new Date(now));
    const problems=[];
    page.on('pageerror', e=>problems.push(e.message));
    page.on('response', r=>{if(!r.ok()) problems.push(r.status()+' '+r.url())});
    await page.route('**/*',route=>{
      const target=route.request().url();
      if (target.startsWith('http') && !target.startsWith(url)) {
        problems.push(target);
        return route.abort();
      }
      return route.continue();
    });
    await page.setContent('<meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0"><iframe width="100%" height="570" style="border:0" allowfullscreen src="'+url+'"></iframe>');
    const frame=page.frames()[1];
    const areas=frame.locator('path[data-id]');
    const markers=frame.locator('circle[data-id]');
    await areas.first().waitFor();
    // Unlisted destinations can use Intl.DisplayNames, whose translations
    // may differ between the browser and Node's version of ICU.
    const localized=await frame.evaluate(async ({records,ids,now})=>{
      const {mapRegions}=await import('./categories.js');
      return mapRegions(records,new Set(ids),now);
    },{records,ids:Object.keys(world.areas),now});
    const names=new Map(localized.map(a=>[a.id,caption(a)]));
    const tooltip=frame.locator('#tooltip');
    const readTip=()=>tooltip.evaluate(el=>Array.from(el.children,n=>n.textContent));
    assert.ok((await frame.locator('#legend .base-keys span').allTextContents()).includes('简单电子签'));
    assert.equal(await areas.count(),regions.length);
    assert.equal(await frame.locator('#country option').count(),regions.length+1);
    assert.deepEqual(await areas.evaluateAll(nodes=>Object.fromEntries(nodes.map(n=>[
      n.dataset.id,n.getAttribute('fill')
    ]))),fills);
    const expected=Object.keys(world.points);
    assert.equal(await markers.count(),expected.length);
    assert.equal(await frame.locator('[src*="vendor"],[href*="vendor"],#chartdiv line,#chartdiv polyline').count(),0);
    const checks=await markers.evaluateAll(nodes=>nodes.map(el=>{
      const r=el.getBoundingClientRect();
      const x=r.left+r.width/2,y=r.top+r.height/2;
      return [el.dataset.id,document.elementFromPoint(x,y)?.dataset.id,el.getAttribute('fill'),x,y];
    }));
    for (const [id,hit,fill,x,y] of checks) {
      assert.equal(hit,id);
      assert.equal(fill,dotFill(regions.find(a=>a.id===id)));
      if (touch) {
        await page.touchscreen.tap(x,y);
        assert.equal(await frame.locator('#country').inputValue(),id);
        assert.deepEqual(await readTip(),names.get(id),id);
      }
    }
    if (!touch && checks.length) {
      const [id,,,x,y]=checks[0];
      await page.mouse.move(x,y);
      assert.deepEqual(await readTip(),names.get(id),id);
    }
    // These large land shapes are hit targets only. Their policies can change.
    for (const id of ['AU','BR','CA']) {
      const pos=await frame.locator('path[data-id='+id+']').evaluate(n=>{
        const b=n.getBoundingClientRect();
        for (let j=1;j<10;j++) for (let i=1;i<10;i++) {
          const x=Math.round(b.x+b.width*i/10),y=Math.round(b.y+b.height*j/10);
          if (document.elementFromPoint(x,y)===n) return [x,y];
        }
      });
      assert.ok(pos,id);
      if (touch) await page.touchscreen.tap(...pos);
      else await page.mouse.move(...pos);
      assert.deepEqual(await readTip(),names.get(id),id);
    }

    const filters=frame.locator('.filters input[type=checkbox]');
    const keys=['us_visa','us_green_card','ca_visa','schengen_visa'];
    const checked=()=>filters.evaluateAll(inputs=>inputs.filter(i=>i.checked).map(i=>i.value));
    assert.deepEqual(await filters.evaluateAll(inputs=>inputs.map(i=>i.value)),keys);
    assert.deepEqual(await checked(),defaultConditions);
    const available=new Set(regions.flatMap(r=>r.policies));
    if (regions.some(r=>r.limitedUsVisa)) available.add('us_visa');
    assert.equal(await frame.locator('.filters small').count(),keys.filter(k=>!available.has(k)).length);
    const toggle=async key=>{
      const box=frame.locator('.filters input[value='+key+']');
      if (touch) await box.tap();
      else await box.click();
    };
    const verifySelection=async enabled=>{
      assert.deepEqual(await checked(),enabled);
      const selection=new Set(enabled);
      const wanted=Object.fromEntries(regions.map(r=>[r.id,appearance(r.id,r.policies,selection,r.labels,r.limitedUsVisa)]));
      const actual=await frame.locator('#chartdiv [data-id]').evaluateAll(nodes=>
        nodes.map(n=>[n.dataset.id,n.tagName,n.getAttribute('fill')]));
      for (const [id,tag,color] of actual) {
        assert.equal(color,tag==='circle' ? dotFill(wanted[id]) : wanted[id].color,id);
      }
    };
    // Read every real tooltip using the same selection path as the keyboard.
    // Compare DOM text nodes so ordinary whitespace edits remain valid.
    const tips=await frame.evaluate(()=>{
      const country=document.getElementById('country'),tip=document.getElementById('tooltip');
      const values={};
      for (const {value} of country.options) {
        if (!value) continue;
        country.value=value;
        country.dispatchEvent(new Event('change'));
        values[value]=Array.from(tip.children,node=>node.textContent);
      }
      country.value='';
      country.dispatchEvent(new Event('change'));
      return values;
    });
    assert.deepEqual(tips,Object.fromEntries(names));

    // Traverse every selection by toggling one credential at a time, then
    // restore the initial state for real-data export and layout checks.
    const enabled=new Set(defaultConditions);
    const combinations=1<<keys.length;
    for (let step=1;step<=combinations;step++) {
      // In cyclic Gray code, flip the lowest set bit, or the top bit to close the loop.
      const bit=step===combinations ? keys.length-1 : Math.log2(step & -step);
      const key=keys[bit];
      await toggle(key);
      if (enabled.has(key)) enabled.delete(key);
      else enabled.add(key);
      await verifySelection(keys.filter(k=>enabled.has(k)));
    }

    const first=areas.first();
    const width=(await first.boundingBox()).width;
    if (touch) await frame.locator('#plus').tap();
    else await frame.locator('#plus').click();
    await until(async () => (await first.boundingBox()).width > width * 1.9);
    await frame.locator('#reset').click();
    await until(async () => Math.abs((await first.boundingBox()).width - width) < width * .01);
    if (!touch) {
      for (const [type,header] of [['png','89504e47'],['jpg','ffd8ff'],['pdf','25504446'],['svg','3c737667']]) {
        await frame.locator('#download').click();
        const download=page.waitForEvent('download');
        await frame.locator('[data-action='+type+']').click();
        const bytes=readFileSync(await (await download).path());
        assert.ok(bytes.toString('hex',0,4).startsWith(header));
        if (type==='svg') {
          const exported=bytes.toString();
          const used=new Set(regions.map(r=>r.display));
          for (const [key,c] of Object.entries(categories)) {
            assert.equal(exported.includes('>'+(c.legend||c.title)+'</text>'),used.has(key),key);
          }
        }
      }
      await frame.locator('#download').click();
      await frame.locator('[data-action=draw]').click();
      await page.mouse.move(160,210);
      await page.mouse.down();
      await page.mouse.move(260,240,{steps:8});
      await page.mouse.up();
      assert.equal(await frame.locator('#chartdiv path[stroke-linecap=round]').count(),1);
      await frame.locator('#undo').click();
      assert.equal(await frame.locator('#chartdiv path[stroke-linecap=round]').count(),0);
      await frame.locator('#done').click();
    } else {
      for (const w of [320,360,390,650,680,844,390]) {
        await page.setViewportSize({width:w,height:650});
        await until(()=>frame.evaluate(w=>{
          const box=document.getElementById('legend').getBoundingClientRect();
          const labels=[...document.querySelectorAll('#legend span,#legend label')];
          return innerWidth===w && document.documentElement.scrollWidth===w && labels.length===7 && labels.every(t=>{
            const r=t.getBoundingClientRect();
            const target=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
            return r.left>=0&&r.right<=w&&r.top>=box.top&&r.bottom<=innerHeight &&
              (t.tagName!=='LABEL' || t.contains(target));
          });
        },w));
      }
    }
    await checkExamples(page,frame,toggle,touch);
    assert.deepEqual(problems,[]);
    console.log(touch?'Touch':'Desktop',regions.length,'areas and',checks.length,'dots passed');
    await page.close();
  }
} finally {
  await browser?.close();
  server.close();
}

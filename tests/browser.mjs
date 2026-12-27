import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { strict as assert } from 'node:assert';
import { categories,mapRegions,appearance,tooltipNote } from '../categories.js';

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
const regions=mapRegions(records,new Set(Object.keys(world.areas)));
const fills=Object.fromEntries(regions.map(r=>[r.id,r.color]));
const caption=a=>[[a.customData,a.regionLabel,a.detail].filter(Boolean).join(' · '),a.title,tooltipNote(a)].filter(Boolean).join('\n');
const names=new Map(regions.map(a=>[a.id,caption(a)]));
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
let browser;
try {
  browser=await chromium.launch({executablePath:process.env.CHROME_BIN || '/usr/bin/google-chrome', headless:true});
  for (const touch of [false,true]) {
    const page=await browser.newPage({viewport:{width:touch?390:844,height:680},hasTouch:touch,isMobile:touch,acceptDownloads:true});
    page.setDefaultTimeout(12000);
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
      assert.equal(fill,regions.find(a=>a.id===id).display?fills[id]:'#B7C1CB');
      if (touch) {
        await page.touchscreen.tap(x,y);
        assert.equal(await frame.locator('#country').inputValue(),id);
        assert.equal(await frame.locator('#tooltip').innerText(),names.get(id));
      }
    }
    if (!touch && checks.length) {
      const [id,,,x,y]=checks[0];
      await page.mouse.move(x,y);
      assert.equal(await frame.locator('#tooltip').innerText(),names.get(id));
    }
    // Verify actual land targets separately from island dots, including
    // a gray region and a colored one. The iframe starts at (0, 0).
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
      assert.equal(await frame.locator('#tooltip').innerText(),names.get(id));
    }

    const filters=frame.locator('.filters input[type=checkbox]');
    const keys=['us_visa','us_green_card','ca_visa','schengen_visa'];
    const checked=()=>filters.evaluateAll(inputs=>inputs.filter(i=>i.checked).map(i=>i.value));
    assert.deepEqual(await filters.evaluateAll(inputs=>inputs.map(i=>i.value)),keys);
    assert.deepEqual(await checked(),['us_visa']);
    const available=new Set(regions.flatMap(r=>r.policies));
    assert.equal(await frame.locator('.filters small').count(),keys.filter(k=>!available.has(k)).length);
    const toggle=async key=>{
      const box=frame.locator('.filters input[value='+key+']');
      if (touch) await box.tap();
      else await box.click();
    };
    const verifySelection=async enabled=>{
      assert.deepEqual(await checked(),enabled);
      const selection=new Set(enabled);
      const wanted=Object.fromEntries(regions.map(r=>[r.id,appearance(r.id,r.policies,selection,r.labels)]));
      const actual=await frame.locator('#chartdiv [data-id]').evaluateAll(nodes=>
        nodes.map(n=>[n.dataset.id,n.tagName,n.getAttribute('fill')]));
      for (const [id,tag,color] of actual) {
        assert.equal(color,tag==='circle' && !wanted[id].display ? '#B7C1CB' : wanted[id].color,id);
      }
    };
    await frame.locator('#country').selectOption('AR');
    const argentina=frame.locator('path[data-id=AR]');
    const tooltip=frame.locator('#tooltip');
    const heading=tooltip.locator('strong');
    assert.equal(await argentina.getAttribute('fill'),'url(#ar-us-visa)');
    assert.deepEqual(await frame.locator('#chartdiv pattern#ar-us-visa rect').evaluateAll(
      rects=>rects.map(r=>r.getAttribute('fill'))),['#fff',categories.us_visa.color]);
    assert.equal(await heading.textContent(),'阿根廷');
    const ar=regions.find(a=>a.id==='AR');
    assert.equal(await tooltip.innerText(),caption(ar));
    await toggle('us_green_card');
    assert.equal(await argentina.getAttribute('fill'),categories.us_green_card.color);
    assert.equal(await tooltip.innerText(),
      caption({...ar,...appearance('AR',ar.policies,new Set(['us_visa','us_green_card']),ar.labels)}));
    await toggle('us_green_card');
    assert.equal(await argentina.getAttribute('fill'),'url(#ar-us-visa)');
    assert.equal(await tooltip.innerText(),caption(ar));
    await frame.locator('#country').selectOption('CO');
    await toggle('us_visa');
    await verifySelection([]);
    assert.equal(await argentina.getAttribute('fill'),'#DDE1E5');
    const co=regions.find(a=>a.id==='CO');
    const after={...co,...appearance(co.id,co.policies,new Set(),co.labels)};
    assert.equal(await frame.locator('#tooltip').innerText(),caption(after));
    assert.equal(await frame.locator('path[data-id=CO]').getAttribute('fill'),'#DDE1E5');
    assert.match(await tooltip.innerText(),/电子签.*数据点.*难/);
    for (const id of ['BW','CD','LS','SH','SS']) {
      await frame.locator('#country').selectOption(id);
      const area=regions.find(r=>r.id===id);
      assert.equal(await tooltip.innerText(),caption(area),id);
      assert.equal(await frame.locator('path[data-id='+id+']').getAttribute('fill'),
        id==='BW'?categories.evisa.color:'#DDE1E5',id);
    }
    for (const [id,name] of [['BH','巴林'],['NP','尼泊尔'],['ZW','津巴布韦']]) {
      await frame.locator('#country').selectOption(id);
      assert.equal(await heading.textContent(),name+' · 简单电子签、落地签');
      assert.equal(await frame.locator('path[data-id='+id+']').getAttribute('fill'),categories.evisa.color);
    }
    if (!touch) {
      await frame.locator('#download').click();
      const download=page.waitForEvent('download');
      await frame.locator('[data-action=svg]').click();
      const exported=readFileSync(await (await download).path(),'utf8');
      assert.ok(!exported.includes('url(#ar-us-visa)'));
      assert.ok(exported.includes('简单电子签'));
      assert.ok(!exported.includes('电子签 / ETA'));
      for (const k of keys) assert.ok(!exported.includes(categories[k].title));
    }
    await frame.locator('#country').selectOption('GU');
    assert.equal(await heading.textContent(),'关岛 · 美国属地');
    for (const k of keys) {
      await toggle(k);
      await verifySelection([k]);
      const route={us_visa:' · 凭美签入境',us_green_card:' · 凭绿卡返美'}[k] || '';
      assert.equal(await heading.textContent(),'关岛 · 美国属地'+route);
      await toggle(k);
    }
    for (const k of keys) await toggle(k);
    await verifySelection(keys);
    await frame.locator('#country').selectOption('PR');
    assert.equal(await heading.textContent(),'波多黎各 · 美国属地 · 凭绿卡返美、凭美签入境');
    await frame.locator('#country').selectOption('AS');
    assert.equal(await heading.textContent(),'美属萨摩亚 · 美国属地');
    assert.equal(await frame.locator('path[data-id=AS]').getAttribute('fill'),'#DDE1E5');
    await frame.locator('#country').selectOption('DE');
    assert.equal(await heading.textContent(),'德国 · 申根区 · 凭申根签入境');
    for (const id of ['AU','NZ']) {
      await frame.locator('#country').selectOption(id);
      assert.equal(await frame.locator('path[data-id='+id+']').getAttribute('fill'),'#DDE1E5');
      assert.match(await tooltip.innerText(),/电子签.*实质审核/);
    }
    await frame.locator('#country').selectOption('KG');
    assert.equal(await heading.textContent(),'吉尔吉斯斯坦 · 持长期美签免签、持长期申根签免签、简单电子签');
    await frame.locator('#country').selectOption('MD');
    const moldova=frame.locator('path[data-id=MD]');
    assert.equal(await moldova.getAttribute('fill'),categories.us_green_card.color);
    assert.equal(await heading.textContent(),'摩尔多瓦 · 持美国绿卡免签、持美签免签、持加签免签、持申根签免签、简单电子签');
    await toggle('us_green_card');
    assert.equal(await moldova.getAttribute('fill'),categories.us_visa.color);
    assert.equal(await heading.textContent(),'摩尔多瓦 · 持美签免签、持加签免签、持申根签免签、简单电子签');
    await toggle('us_green_card');
    await frame.locator('#country').selectOption('MX');
    const mx=regions.find(a=>a.id==='MX');
    assert.equal(await frame.locator('#tooltip').innerText(),
      caption({...mx,...appearance('MX',mx.policies,new Set(keys),mx.labels)}));
    const tip=await frame.locator('#tooltip').boundingBox();
    const map=await frame.locator('#chartdiv').boundingBox();
    assert.ok(tip.x>=map.x && tip.x+tip.width<=map.x+map.width);
    assert.ok(tip.y>=map.y && tip.y+tip.height<=map.y+map.height);
    for (const k of keys.slice(1)) await toggle(k);
    await verifySelection(['us_visa']);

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
          assert.ok(exported.includes(categories.visa_free.title));
          assert.ok(exported.includes('id="ar-us-visa"'));
          assert.ok(exported.includes('fill="url(#ar-us-visa)"'));
        }
      }
      await frame.evaluate(()=>{window.print=()=>{}});
      await frame.locator('#download').click();
      await frame.locator('[data-action=print]').click();
      await page.emulateMedia({media:'print'});
      const printed=frame.locator('#printed path[data-id=AR]');
      await printed.waitFor();
      assert.equal(await printed.evaluate(path=>{
        const id=path.getAttribute('fill').match(/^url\(#(.+)\)$/)[1];
        return document.getElementById('printed').contains(document.getElementById(id));
      }),true);
      await frame.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
      await page.emulateMedia({media:'screen'});
      assert.equal(await frame.locator('#printed').count(),0);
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
    assert.deepEqual(problems,[]);
    console.log(touch?'Touch':'Desktop',regions.length,'areas and',checks.length,'dots passed');
    await page.close();
  }
} finally {
  await browser?.close();
  server.close();
}

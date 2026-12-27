import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { strict as assert } from 'node:assert';
import { categories } from '../categories.js';

async function until(test) {
  for (let i=0;i<100;i++) {
    if (await test()) return;
    await delay(50);
  }
  throw Error('Map did not settle: ' + test);
}
const records = JSON.parse(readFileSync('countries.json'));
const fills = Object.fromEntries(records.map(r=>[r.id,categories[r.display].color]));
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
    assert.equal(await areas.count(),records.length);
    assert.deepEqual(await areas.evaluateAll(nodes=>Object.fromEntries(nodes.map(n=>[
      n.dataset.id,n.getAttribute('fill')
    ]))),fills);
    const locations=JSON.parse(readFileSync(resolve(root,(readFileSync('map.js','utf8').match(/assets\/world-[a-f0-9]+\.json/))[0]))).points;
    const expected=records.filter(r=>locations[r.id]).map(r=>r.id);
    assert.equal(await markers.count(),expected.length);
    assert.equal(await frame.locator('[src*="vendor"],[href*="vendor"],#chartdiv line,#chartdiv polyline').count(),0);
    const checks=await markers.evaluateAll(nodes=>nodes.map(el=>{
      const r=el.getBoundingClientRect();
      const x=r.left+r.width/2,y=r.top+r.height/2;
      return [el.dataset.id,document.elementFromPoint(x,y)?.dataset.id,el.getAttribute('fill'),x,y];
    }));
    for (const [id,hit,fill,x,y] of checks) {
      assert.equal(hit,id);
      assert.equal(fill,fills[id]);
      if (touch) {
        await page.touchscreen.tap(x,y);
        assert.equal(await frame.locator('#country').inputValue(),id);
      }
    }
    if (!touch && checks.length) {
      const [id,,,x,y]=checks[0];
      await page.mouse.move(x,y);
      assert.ok((await frame.locator('#tooltip').textContent()).includes(records.find(r=>r.id===id).zh));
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
        if (type==='svg') assert.ok(bytes.toString().includes(categories.visa_free.title));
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
      for (const w of [320,360,844,390]) {
        await page.setViewportSize({width:w,height:650});
        await until(()=>frame.evaluate(w=>{
          const box=document.getElementById('legend').getBoundingClientRect();
          const labels=[...document.querySelectorAll('#legend span')];
          return innerWidth===w && document.documentElement.scrollWidth===w && labels.length===4 && labels.every(t=>{
            const r=t.getBoundingClientRect();
            return r.left>=0&&r.right<=w&&r.top>=box.top&&r.bottom<=innerHeight;
          });
        },w));
      }
    }
    assert.deepEqual(problems,[]);
    console.log(touch?'Touch':'Desktop',records.length,'areas and',checks.length,'dots passed');
    await page.close();
  }
} finally {
  await browser?.close();
  server.close();
}

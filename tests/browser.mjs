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
    const areas=frame.locator('path.amcharts-map-area');
    await areas.first().waitFor();
    assert.equal(await areas.count(),records.length);
    assert.deepEqual(await areas.evaluateAll(nodes=>Object.fromEntries(nodes.map(n=>[
      n.getAttribute('class').split('amcharts-map-area-').pop(),n.getAttribute('fill').toUpperCase()
    ]))),fills);
    assert.ok(await frame.getByText('JS map by amCharts').isVisible());
    await frame.waitForTimeout(450);
    const first=frame.locator('.amcharts-map-area-'+records[0].id);
    const width=(await first.boundingBox()).width;
    if (touch) await frame.locator('#plus').tap();
    else await frame.locator('#plus').click();
    await until(async () => (await first.boundingBox()).width > width * 1.5);
    await frame.locator('#reset').click();
    await until(async () => Math.abs((await first.boundingBox()).width - width) < width * .05);
    if (!touch) {
      await frame.locator('#download').click();
      const download=page.waitForEvent('download');
      await frame.getByText('PNG',{exact:true}).first().click();
      assert.equal(readFileSync(await (await download).path()).subarray(1,4).toString(),'PNG');
    } else {
      for (const w of [320,360,844,390]) {
        await page.setViewportSize({width:w,height:650});
        await until(()=>frame.evaluate(w=>{
          const box=document.getElementById('legend').getBoundingClientRect();
          const labels=[...document.querySelectorAll('#legend text')];
          return innerWidth===w && document.documentElement.scrollWidth===w && labels.length===4 && labels.every(t=>{
            const r=t.getBoundingClientRect();
            return r.left>=0 && r.right<=w && r.top>=box.top && r.bottom<=innerHeight;
          });
        },w));
      }
    }
    assert.deepEqual(problems,[]);
    console.log(touch?'Touch':'Desktop',records.length,'areas passed');
    await page.close();
  }
} finally {
  await browser?.close();
  server.close();
}

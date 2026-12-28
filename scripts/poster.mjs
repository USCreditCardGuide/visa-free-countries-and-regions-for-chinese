// Use the actual map export, including its legend, dots and limited-visa stripes.
// All requests are fulfilled from the same verified build, with a fixed clock.
import sharp from 'sharp';
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { contentTypes, mapAssets } from '../release.js';
import { defaultConditions, mapRegions } from '../categories.js';
import { imageBudget, imageHeight, imageWidth, unpackPosters } from '../posters.js';

const local = 'https://map.test/';
const read = name=>readFileSync('dist/'+name);
const files = new Map(Object.entries(contentTypes));
for (const {path} of mapAssets(read('map.js').toString())) {
  files.set(path,path.endsWith('.js') ? 'application/javascript' : 'application/json');
}
const records = JSON.parse(read('countries.json'));
const world = JSON.parse(read([...files.keys()].find(n=>n.startsWith('assets/world-'))));
const ids = new Set(Object.keys(world.areas));
const now = Date.now();
const times = new Set(records.filter(r=>r.next).map(r=>Date.parse(r.next.from)).filter(t=>t>now));
const posters = [];
const browser = await chromium.launch({executablePath:process.env.CHROME_BIN || '/usr/bin/google-chrome'});
try {
  const page = await browser.newPage({viewport:{width:880,height:700},locale:'zh-CN',serviceWorkers:'block'});
  await page.route('**/*',route=>{
    const url = route.request().url();
    const name = url.slice(local.length) || 'index.html';
    if (!url.startsWith(local) || !files.has(name)) return route.abort();
    return route.fulfill({body:read(name),contentType:files.get(name)});
  });
  let previous;
  for (const t of [now,...[...times].sort((a,b)=>a-b)]) {
    const rows = mapRegions(records,ids,t);
    const signature = JSON.stringify(rows.map(a=>[a.color,a.display]));
    if (signature===previous) continue; // For instance, a note may be the only change.
    previous = signature;
    await page.clock.setFixedTime(t);
    await page.goto(local);
    await page.locator('#chartdiv.home').waitFor();
    const colors = await page.locator('#chartdiv path[data-id]').evaluateAll(nodes=>
      Object.fromEntries(nodes.map(n=>[n.dataset.id,n.getAttribute('fill')])));
    assert.deepEqual(colors,Object.fromEntries(rows.map(a=>[a.id,a.color])));
    assert.deepEqual(await page.locator('#legend :checked').evaluateAll(els=>els.map(e=>e.value)),defaultConditions);
    await page.locator('#download').click();
    const ready = page.waitForEvent('download');
    await page.locator('[data-action="svg"]').click();
    const source = readFileSync(await (await ready).path(),'utf8');
    const svg = await page.evaluate(raw=>{
      // Enlarge only the exported legend for thumbnails. Do not redraw the map.
      const root = new DOMParser().parseFromString(raw,'image/svg+xml').documentElement;
      const keys = [...root.querySelectorAll(':scope > circle,:scope > text')];
      if (!keys.length) return raw;
      const x=Number(root.getAttribute('width'))/2, y=Number(keys[0].getAttribute('cy'));
      const scale=Math.min(1.55,0.89*x/(x-Number(keys[0].getAttribute('cx'))+24));
      for (const key of keys) {
        key.setAttribute('transform',`translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`);
        if (key.localName==='text') key.setAttribute('font-family','Noto Sans CJK SC, sans-serif');
      }
      return new XMLSerializer().serializeToString(root);
    },source);
    // Keep the whole legend in a widescreen preview, even if it is center-cropped to 1.91:1.
    const bytes = await sharp(Buffer.from(svg))
      .resize(imageWidth-48,imageHeight-56,{fit:'contain',background:'#fff'})
      .extend({top:28,bottom:28,left:24,right:24,background:'#fff'})
      .flatten({background:'#fff'})
      .png({palette:true,dither:0,effort:7,compressionLevel:9}).toBuffer();
    const png=bytes.toString('base64');
    posters.push({from:t===now ? 0 : t,png});
    console.log('Rendered',new Date(t).toISOString(),Buffer.from(png,'base64').length,'bytes');
  }
} finally {
  await browser.close();
}
const json=JSON.stringify(posters);
assert.ok(json.length<imageBudget,'Map PNG payload too large');
await unpackPosters(posters,records);
writeFileSync('build/posters.json',json);
writeFileSync('dist/map.png',Buffer.from(posters[0].png,'base64'));

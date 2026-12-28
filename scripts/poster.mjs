// Render the actual interactive map and controls, including unchecked options.
// All requests are fulfilled from the same verified build, with a fixed clock.
import sharp from 'sharp';
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { contentTypes, mapAssets } from '../release.js';
import { categories, defaultConditions, mapRegions } from '../categories.js';
import { imageBudget, imageHeight, imageWidth, unpackPosters } from '../posters.js';

const local = 'https://map.test/';
const font = readFileSync('node_modules/@fontsource-variable/noto-sans-sc/files/noto-sans-sc-chinese-simplified-wght-normal.woff2');
// Only the offline renderer sees this layout. Retain the site's own checkboxes,
// swatches, labels and selected styles. Leave room for 1.91:1 center crops.
const posterStyle = `
  @font-face { font-family:MapLegend; src:url('/legend.woff2'); font-weight:100 900 }
  header, footer, .filters small { display:none }
  body { grid-template-rows:minmax(0,1fr) auto; padding:10px 0 17px }
  #legend { zoom:1.3; font:500 16px/1.4 MapLegend; padding:4px 0 0; gap:2px; flex-direction:column }
  .base-keys i { width:13px; height:13px }
  .filters label { padding-inline:8px; gap:6px }
`;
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
  const page = await browser.newPage({
    viewport:{width:imageWidth/2,height:imageHeight/2},deviceScaleFactor:4,
    locale:'zh-CN',serviceWorkers:'block'
  });
  await page.route('**/*',route=>{
    const url = route.request().url();
    if (url===local+'legend.woff2') return route.fulfill({body:font,contentType:'font/woff2'});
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
    await page.addStyleTag({content:posterStyle});
    await page.locator('#chartdiv.home').waitFor();
    // Wait for the bundled Chinese font and the map's ResizeObserver.
    assert.ok(await page.evaluate(async ()=>(await document.fonts.load('500 16px MapLegend')).length));
    await page.waitForFunction(()=>{
      const svg=document.querySelector('#chartdiv');
      return svg.viewBox.baseVal.width===svg.clientWidth && svg.viewBox.baseVal.height===svg.clientHeight;
    });
    const colors = await page.locator('#chartdiv path[data-id]').evaluateAll(nodes=>
      Object.fromEntries(nodes.map(n=>[n.dataset.id,n.getAttribute('fill')])));
    assert.deepEqual(colors,Object.fromEntries(rows.map(a=>[a.id,a.color])));
    const legend=await page.locator('#legend .base-keys span, #legend .filters label').evaluateAll(nodes=>{
      const bottom=(innerHeight+innerWidth/1.91)/2;
      return nodes.map(node=>{
        const box=node.querySelector('input');
        const marker=box || node.querySelector('i');
        const rect=node.getBoundingClientRect();
        if (!marker?.checkVisibility() || rect.left<0 || rect.right>innerWidth || rect.bottom>bottom) {
          throw Error('Hidden or cropped legend entry: '+node.textContent);
        }
        return [node.innerText.trim(),box?.value ?? null,box?.checked ?? null];
      });
    });
    assert.deepEqual(legend,[
      ...Object.values(categories).filter(c=>!c.optional).map(c=>[c.legend || c.title,null,null]),
      ...Object.entries(categories).filter(([,c])=>c.optional).map(([key,c])=>[c.title,key,defaultConditions.includes(key)])
    ]);
    const raster=await page.screenshot({animations:'disabled'});
    const bytes = await sharp(raster)
      .resize(imageWidth,imageHeight)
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

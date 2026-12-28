import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import { audience, contentTypes, maxBytes, ref, repo, route, mapAssets } from '../release.js';
import { digest, frameAt, imageBudget, imagePath, unpackPosters } from '../posters.js';

const env = process.env;
if (env.GITHUB_REPOSITORY !== repo || env.GITHUB_REF !== ref || env.GITHUB_EVENT_NAME !== 'push') {
  throw Error('Only master pushes can publish');
}
const files = Object.fromEntries(Object.keys(contentTypes).map(f => [f,readFileSync(f,'utf8')]));
const posters=JSON.parse(readFileSync('build/posters.json','utf8'));
const {frames}=await unpackPosters(posters,JSON.parse(files['countries.json']));
const body = JSON.stringify({sha:env.GITHUB_SHA,run:env.GITHUB_RUN_ID,number:env.GITHUB_RUN_NUMBER,files,posters});
const bytes=new TextEncoder().encode(body);
if (bytes.length>maxBytes+imageBudget) throw Error('Release too large');
// Don't switch readers to a build whose immutable basemap or zoom library
// hasn't been staged on the same origin yet.
for (const {path,hash} of mapAssets(files['map.js'])) {
  const r=await fetch(new URL('/'+path,route),{redirect:'error',signal:AbortSignal.timeout(20000)});
  if (!r.ok || !createHash('sha256').update(new Uint8Array(await r.arrayBuffer())).digest('hex').startsWith(hash)) {
    throw Error('Missing or outdated map asset '+path);
  }
}
const url=new URL(env.ACTIONS_ID_TOKEN_REQUEST_URL);
url.searchParams.set('audience',await audience(bytes));
const token=await fetch(url,{headers:{Authorization:'Bearer '+env.ACTIONS_ID_TOKEN_REQUEST_TOKEN},redirect:'error'});
if (!token.ok) throw Error('GitHub identity unavailable: '+token.status);
const { value }=await token.json();
if (!value) throw Error('Missing identity');
for (let attempt=1;attempt<=3;attempt++) {
  const result=await fetch(route,{method:'POST',redirect:'error',body:bytes,
    headers:{'Content-Type':'application/json',Authorization:'Bearer '+value},signal:AbortSignal.timeout(15000)});
  if (result.ok && (await result.json()).sha === env.GITHUB_SHA) break;
  if (attempt===3 || result.status===409) throw Error('Release failed: '+result.status);
  await delay(3000*attempt);
}
const origin = new URL(route).origin;
for(let attempt=0; attempt<25; attempt++) {
  const v=await fetch(origin+'/version',{signal:AbortSignal.timeout(8000)});
  if (v.ok && (await v.json()).sha === env.GITHUB_SHA) {
    const checks=await Promise.all(Object.keys(files).map(async f=>{
      const res=await fetch(origin+'/'+(f==='index.html'?'':f), {signal:AbortSignal.timeout(8000)});
      return res.ok && res.headers.get('X-Map-Revision')===env.GITHUB_SHA && (await res.text())===files[f];
    }));
    const png=await fetch(origin+imagePath,{redirect:'error',signal:AbortSignal.timeout(12000)});
    if (checks.every(Boolean) && png.ok && png.headers.get('Content-Type')==='image/png' &&
        png.headers.get('X-Map-Revision')===env.GITHUB_SHA &&
        await digest(await png.arrayBuffer())===frameAt(frames).hash) {
      console.log('Verified published version '+env.GITHUB_SHA);
      process.exit(0);
    }
  }
  await delay(5000);
}
throw Error('The published files have not converged yet');

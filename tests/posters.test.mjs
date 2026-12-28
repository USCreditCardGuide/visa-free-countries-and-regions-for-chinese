import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { frameAt, imageHeight, imagePath, imageWidth, posterResponse, unpackPosters } from '../posters.js';

const url='https://map.test'+imagePath;
const countries=[{next:{from:'2035-01-01T00:00:00+01:00'}},{next:{from:'2035-01-01T00:00:00-03:00'}}];
const [first,second]=countries.map(c=>Date.parse(c.next.from));
const png=async background=>(await sharp({create:{width:imageWidth,height:imageHeight,channels:3,background}})
  .png().toBuffer()).toString('base64');
const a=await png('blue'), b=await png('green');
const posters=[{from:0,png:a},{from:first,png:b},{from:second,png:a}];

test('only valid maps at signed policy boundaries can be staged',async()=>{
  const {frames,blobs}=await unpackPosters(posters,countries);
  assert.equal(blobs.size,2);
  assert.equal(frameAt(frames,first-1),frames[0]);
  assert.equal(frameAt(frames,first),frames[1]);
  assert.equal(frameAt(frames,second-1),frames[1]);
  assert.equal(frameAt(frames,second),frames[2]);
  assert.equal(frames[2].hash,frames[0].hash);
  for (const invalid of [undefined,[],posters.slice(1),[posters[0],posters[0]],
      [posters[0],posters[2],posters[1]],[posters[0],{from:first+1,png:b}],
      [{from:0,png:'YWJj'}],[{from:0,png:a.slice(0,-16)}]]) {
    await assert.rejects(unpackPosters(invalid,countries));
  }
});

test('a single public URL revalidates across scheduled changes, including HEAD and fallback',async()=>{
  const {frames,blobs}=await unpackPosters(posters,countries);
  const active={sha:'a'.repeat(40),frames};
  const env={RELEASES:{get:async k=>blobs.get(k)?.buffer},ASSETS:{fetch:()=>new Response('backup')}};
  const fetch=(time,etag='',method='GET')=>posterResponse(
    new Request(url,{method,headers:{'If-None-Match':etag}}),env,active,time);
  const before=await fetch(first-1);
  assert.equal(before.status,200);
  assert.equal(before.headers.get('Content-Type'),'image/png');
  assert.match(before.headers.get('Cache-Control'),/no-cache/);
  assert.equal(before.headers.get('X-Map-Revision'),active.sha);
  const etag=before.headers.get('ETag');
  assert.equal(Buffer.from(await before.arrayBuffer()).toString('base64'),a);
  assert.equal((await fetch(first-1,etag)).status,304);
  const after=await fetch(first,etag);
  assert.equal(after.status,200);
  assert.equal(Buffer.from(await after.arrayBuffer()).toString('base64'),b);
  assert.notEqual(after.headers.get('ETag'),etag);
  assert.equal((await fetch(second,etag)).status,304);
  const head=await fetch(second,'','HEAD');
  assert.equal(Number(head.headers.get('Content-Length')),Buffer.from(a,'base64').length);
  assert.equal(head.body,null);
  blobs.clear();
  const missing=await fetch(second);
  assert.equal(missing.headers.get('Cache-Control'),'no-store');
  assert.equal(await missing.text(),'backup');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { allowed, ref, repo, contentTypes, audience, mapAssets } from '../release.js';
const sha='a'.repeat(40);
const job = {repository:repo, repository_id:'194535620',repository_owner_id:'63688128',event_name:'push',
  workflow_ref:repo+'/.github/workflows/map.yml@'+ref,ref,sha,run_id:'1000',run_number:'20'};
const release={sha,run:'1000',number:'20',files:Object.fromEntries(Object.keys(contentTypes).map(name=>[name,'ok']))};
test('publish only an exact release from the map workflow',async()=>{
  assert.ok(allowed(job,release));
  for(const delta of [{repository:'other'},{repository_id:'000'},{event_name:'pull_request'},{ref:'refs/heads/dev'},
      {sha:'b'.repeat(40)},{workflow_ref:'other'},{repository_owner_id:'0'},{run_number:'21'}]){
    assert.equal(allowed({...job,...delta},release),false);
  }
  assert.equal(allowed(job,{...release,files:{...release.files,'worker.js':'x'}}),false);
  assert.notEqual(await audience(Uint8Array.of(1)),await audience(Uint8Array.of(2)));
});

test('static asset verification uses complete JS and JSON paths',()=>{
  const paths=['assets/zoom-0123456789ab.js','assets/world-fedcba987654.json'];
  const source=paths.map(path=>"'./"+path+"'").join(' ');
  assert.deepEqual(mapAssets(source).map(a=>a.path),paths);
  assert.throws(()=>mapAssets(source.replace('.json','.jsonx')));
  assert.throws(()=>mapAssets(source.replace('./assets/','https://example.org/assets/')));
});

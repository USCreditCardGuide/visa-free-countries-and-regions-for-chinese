import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { build } from 'esbuild';
import { contentTypes, maxBytes, mapAssets } from '../release.js';
import { toAreas } from '../categories.js';
import { world } from './world.mjs';

const read=f=>readFileSync(f,'utf8');
const files=Object.fromEntries(Object.keys(contentTypes).map(f=>[f,read(f)]));
if (Buffer.byteLength(JSON.stringify(files))+512>maxBytes) throw Error('Release too large');
const {areas,points}=world();
const rows=toAreas(JSON.parse(files['countries.json']),new Set(Object.keys(areas)));
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist/assets',{recursive:true});
for (const file of [...Object.keys(files),'_headers']) copyFileSync(file,'dist/'+file);

// Static assets are deployed before app code. A changed asset needs a new URL.
const paths=mapAssets(files['map.js']).map(a=>a.path);
function asset(prefix,body,extension){
  const tag=createHash('sha256').update(body).digest('hex').slice(0,12);
  const path='assets/'+prefix+'-'+tag+'.'+extension;
  writeFileSync('dist/'+path,body);
  console.log(path,Buffer.byteLength(body),'bytes');
  if (!paths.includes(path)) process.exitCode=1;
}
asset('world',JSON.stringify({areas,points}),'json');
const bundle=await build({
  stdin:{contents:"export {select} from 'd3-selection'; export {zoom,zoomIdentity} from 'd3-zoom'; import 'd3-transition';",resolveDir:process.cwd()},
  platform:'browser',format:'esm',target:'es2020',minify:true,bundle:true,
  write:false,metafile:true
});
const deps=[...new Set(Object.keys(bundle.metafile.inputs).filter(p=>p.startsWith('node_modules/')).map(p=>p.split('/')[1]))].sort();
const notices=deps.map(pkg=>pkg+'\n'+read('node_modules/'+pkg+'/LICENSE')).join('\n');
asset('zoom','/*!\n'+notices+'*/\n'+bundle.outputFiles[0].text,'js');
if (process.exitCode) console.error('Update the asset URLs in map.js, then deploy the new static assets before publishing.');
console.log(rows.length,'colored regions,',rows.filter(r=>points[r.id]).length,'small-country markers.');

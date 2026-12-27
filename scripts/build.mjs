import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { toAreas } from '../categories.js';

const pkg = 'node_modules/ammap3/';
const vendor = 'dist/vendor/3.21.15/';
const read = path => readFileSync(path, 'utf8');
const copy = (src, dest) => {
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(src, dest);
};

// The installed world file differs from the original hosted map in one label.
// Reproduce the hosted file exactly, including its map geometry.
const world = read(pkg + 'ammap/maps/js/worldHigh.js').replace('"title":"Macedonia"', '"title":"North Macedonia"');
if (createHash('sha256').update(world).digest('hex') !==
    '35d85108cb6bf5cf575747960f41c1fb212cc3b513f3ee8aa68d27b3ec7e111a') {
  throw Error('The basemap has changed. Review it before publishing.');
}
const ids = new Set([...world.matchAll(/"id"\s*:\s*"([A-Z]{2})"/g)].map(m => m[1]));
const rows = JSON.parse(read('countries.json'));
const areas = toAreas(rows, ids);
rmSync('dist', { recursive: true, force: true });
for (const file of ['index.html','style.css','map.js','categories.js','countries.json','_headers']) {
  copy(file, 'dist/' + file);
}
copy(pkg + 'licence.txt', vendor + 'licence.txt');
const assets = ['ammap.js', 'themes/light.js', 'plugins/export/LICENSE', 'plugins/export/export.min.js',
  'plugins/export/export.css','plugins/export/libs/fabric.js/fabric.min.js',
  'plugins/export/libs/FileSaver.js/FileSaver.min.js', 'plugins/export/libs/pdfmake/pdfmake.min.js',
  'plugins/export/libs/pdfmake/vfs_fonts.js'];
for (const dir of ['images','plugins/export/shapes']) {
  for (const name of readdirSync(pkg + 'ammap/' + dir)) {
    if (/\.(gif|png|svg)$/.test(name)) assets.push(dir + '/' + name);
  }
}
for (const file of assets) copy(pkg + 'ammap/' + file, vendor + file);
writeFileSync(vendor + 'worldHigh.js', world);
console.log('Built', areas.length, 'unique areas,', rows.filter(r => r.also?.length).length, 'with multiple categories.');

// Fabric 1.x and pdfmake bundled by the export plugin synthesize property
// accessors with new Function. Keep script-src 'self' by using closures.
function adapt(path, replacements) {
  const file = vendor + 'plugins/export/libs/' + path;
  let source = read(file);
  for (const [before, after] of replacements) {
    if (source.split(before).length !== 2) throw Error('Unexpected vendor code: ' + path);
    source = source.replace(before, after);
  }
  writeFileSync(file, source);
}
adapt('fabric.js/fabric.min.js', [
  [`new Function('return this.get("'+t+'")')`, 'function(){return this.get(t)}'],
  [`new Function("value",'return this.set("'+t+'", value)')`, 'function(v){return this.set(t,v)}']
]);
adapt('pdfmake/pdfmake.min.js', [
  ['new Function("parent","return parent."+this.type)', 'p=>this.type.split(".").reduce((o,k)=>o[k],p)'],
  ['new Function("parent","version","return parent."+this.type+" = version")',
    '(p,v)=>{const a=this.type.split("."),k=a.pop();return a.reduce((o,s)=>o[s],p)[k]=v}'],
  ['new Function("ctx","return ctx."+this.options.relativeTo)',
    'c=>this.options.relativeTo.split(".").reduce((o,k)=>o[k],c)']
]);

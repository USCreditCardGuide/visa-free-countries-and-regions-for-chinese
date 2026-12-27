// Offline conversion. Import geometry only, never the SVG markup or its styles.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { SaxesParser } from 'saxes';
import svgpath from 'svgpath';

export function world() {
  const xml = gunzipSync(readFileSync('data/BlankMap-World.svg.gz'));
  if (createHash('sha256').update(xml).digest('hex') !==
      '319517c2c5eb575a060487f2af3f04d274ebb348b6a874345a22c7103018cccf') {
    throw Error('Review the upstream BlankMap-World.svg revision first');
  }
  const areas = {}, points = {}, stack = [];
  const parser = new SaxesParser();
  parser.on('opentag', ({name,attributes:a}) => {
    const id = (a.id || '').toUpperCase();
    let {code, skip} = stack.at(-1) || {};
    // Match the original visa map: separate ISO territories (including BQ,
    // RE, HK, MO, TW) and XK. Ignore invisible duplicate boundary overlays.
    if (/^[A-WYZ][A-Z]$/.test(id)) code = id;
    if (id === 'XK-') code='XK';
    else if ((a.class || '').split(/\s+/).includes('limitxx')) skip=true;
    stack.push({code,skip});
    if (skip || !code) return;
    if (name === 'path') {
      const p=svgpath(a.d).abs().round(1).rel().round(1);
      const d=p.toString();
      if (p.err || !d.startsWith('M')) throw Error('Invalid path '+id);
      areas[code]=(areas[code] || '') + d + (d.endsWith('z') ? '' : 'z');
    }
    if (name === "circle" && !id.endsWith("_")) {
      // A few islands in the source are themselves tiny circles.
      const r=+a.r, arc="a"+r+" "+r+" 0 1 0 ";
      areas[code]=(areas[code] || "")+"M"+(+a.cx-r)+" "+(+a.cy)+arc+(2*r)+" 0"+arc+(-2*r)+" 0z";
    }
    if (name === 'circle' && id === code+'_') {
      points[code]=[+a.cx,+a.cy,+a.r];
    }
  });
  parser.on('closetag',()=>stack.pop());
  parser.write(xml.toString()).close();
  for (const [id,[x,y,r]] of Object.entries(points)) {
    if (!areas[id] || !(x>0 && x<2754 && y>0 && y<1398 && r>0)) throw Error('Invalid locator '+id);
  }
  return {areas,points};
}

// The first JSFiddle color for China also represented mainland China itself.
export const categories = {
  visa_free:  { title: '免签', color: '#39AC69' },
  on_arrival: { title: '落地签', color: '#1C4FAF' },
  evisa:      { title: '电子签', color: '#52B9F4' },
  us_visa:    { title: '持有美签可以免签', color: '#F2C333' }
};

export function toAreas(records, ids) {
  if (!Array.isArray(records) || records.length === 0) throw Error('Missing country list');
  const seen = new Set();
  return records.map(({ id, zh, en, display, also = [] }) => {
    if (!/^[A-Z]{2}$/.test(id) || !ids.has(id) || seen.has(id)) {
      throw Error('Unknown or duplicate area ' + id);
    }
    seen.add(id);
    for (const label of [zh, en]) {
      if (typeof label !== 'string' || !label.trim() || /[<>\r\n]/.test(label)) {
        throw Error('Check label for ' + id);
      }
    }
    if (!Array.isArray(also) || new Set([display, ...also]).size !== also.length + 1 ||
        [display, ...also].some(key => typeof key !== 'string' || !Object.hasOwn(categories, key))) {
      throw Error('Check categories for ' + id);
    }
    return { id, title: en, customData: zh, color: categories[display].color };
  });
}

// Wikimedia supplies locator positions in its 2754 × 1398 Robinson projection.
// Space nearby marks in display pixels, without moving the underlying shapes.
export function layoutDots(source, width, scale, offsetX, offsetY, zoom) {
  const t=Math.max(0,Math.min(1,(width-320)/420));
  const dots=source.map(({id,point:[u,v,r],bounds})=>{
    const [cx,cy,size]=bounds;
    const blend=Math.min(1,(zoom-1)/3);
    const x=offsetX+scale*(u+blend*(cx-u));
    const y=offsetY+scale*(v+blend*(cy-v));
    return {id,x,y,small:r<6,diameter:size*scale};
  }).filter(d=>zoom<=1.2 || d.diameter<10);
  for (const a of dots) {
    let nearest=Infinity;
    for (const b of dots) if (a!==b) nearest=Math.min(nearest,Math.hypot(a.x-b.x,a.y-b.y));
    a.r=Math.min(3.05+t*1.15,Math.max(2.08+t*.73,nearest*.48))*(a.small?.93:1);
  }
  // Split the gap in each colliding pair until no more adjustments are needed.
  for (let pass=0;pass<60;pass++) {
    let moved=0;
    for (let i=0;i<dots.length;i++) for (let j=i+1;j<dots.length;j++) {
      const a=dots[i], b=dots[j], dx=b.x-a.x, dy=b.y-a.y;
      const d=Math.hypot(dx,dy), gap=a.r+b.r+.24-d;
      if (gap<=0) continue;
      const sx=d?dx*gap/(2*d):gap/2, sy=d?dy*gap/(2*d):0;
      a.x-=sx; a.y-=sy; b.x+=sx; b.y+=sy;
      moved=Math.max(moved,gap);
    }
    if (moved<.001) break;
  }
  return dots;
}

import { categories, defaultConditions, appearance, argentinaPatternId as limitedUsVisaPatternId, tooltipNote, toAreas, mapRegions, layoutDots } from './categories.js';
import { select, zoom, zoomIdentity } from './assets/zoom-0ee65e2e168d.js';

const worldUrl = './assets/world-ba4bd075dcc3.json';
const byId = id => document.getElementById(id);
const embedded = window.top !== window;
const full = byId('full');
const status = byId('status');
document.body.classList.toggle('embedded', embedded);

function fullLabel() {
  const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  const standalone = !(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  const title = active ? '退出全屏' : standalone ? '在新窗口查看地图' : '全屏查看';
  full.hidden = standalone && !embedded;
  full.style.display = full.hidden ? 'none' : '';
  full.setAttribute('aria-label', title);
  full.title = title;
  full.querySelector('span').textContent = active ? '退出' : '全屏';
  full.classList.toggle('is-full', active);
}
fullLabel();
for (const name of ['fullscreenchange','webkitfullscreenchange']) {
  document.addEventListener(name, fullLabel);
}
full.onclick = async () => {
  const root = document.documentElement;
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    return;
  }
  // iPhone Safari and WebViews may only support fullscreen for video.
  if (document.fullscreenEnabled || document.webkitFullscreenEnabled) {
    try {
      await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
      return;
    } catch { /* The embedding application may block fullscreen. */ }
  }
  window.open(new URL('./', location.href).href, '_blank', 'noopener,noreferrer');
};

const svg=byId('chartdiv');
const ns='http://www.w3.org/2000/svg';
function add(parent, name, props={}) {
  const node=document.createElementNS(ns,name);
  for (const [k,v] of Object.entries(props)) node.setAttribute(k,v);
  parent.appendChild(node);
  return node;
}
const data=async path=>{
  const r=await fetch(path);
  if (!r.ok) throw Error('Could not load '+path);
  return r.json();
};

// Use the nearest real island when zoomed in. The published overview circles
// can be offset by several kilometers and island groups can span whole oceans.
function islandBounds(layer,path,[u,v]) {
  const probe=add(layer,'path');
  let best=Infinity, bounds;
  for (const part of path.split('M').slice(1)) {
    probe.setAttribute('d','M'+part);
    const {x,y,width,height}=probe.getBBox();
    const cx=x+width/2, cy=y+height/2;
    const score=Math.hypot(u-cx,v-cy);
    if (score<best) {
      bounds=[cx,cy,Math.sqrt(width*height)];
      best=score;
    }
  }
  probe.remove();
  return bounds;
}

function createLegend(legend,rows,onChange) {
  const available=new Set(rows.flatMap(a=>a.policies));
  if (rows.some(a=>a.limitedUsVisa)) available.add('us_visa');
  const base=document.createElement('div'), filters=document.createElement('div');
  base.className='base-keys';
  filters.className='filters';
  filters.setAttribute('role','group');
  filters.setAttribute('aria-label','免签条件，可多选');
  const selected=new Set(defaultConditions);
  for (const [key,{title,legend:caption,color,optional}] of Object.entries(categories)) {
    if (!optional) {
      const label=document.createElement('span'), swatch=document.createElement('i');
      swatch.style.background=color;
      label.append(swatch,caption || title);
      base.append(label);
      continue;
    }
    const label=document.createElement('label'), box=document.createElement('input');
    box.type='checkbox';
    box.value=key;
    box.checked=selected.has(key);
    box.setAttribute('aria-label',title);
    box.setAttribute('aria-controls','chartdiv');
    label.style.setProperty('--tone',color);
    label.append(box,title);
    if (!available.has(key)) {
      const pending=document.createElement('small');
      pending.id='pending-'+key;
      pending.textContent='数据待补';
      box.setAttribute('aria-describedby',pending.id);
      label.append(pending);
      label.title='暂未收录相关数据，勾选后地图颜色暂不变化';
    }
    box.addEventListener('change',()=>{
      if (box.checked) selected.add(key);
      else selected.delete(key);
      onChange(selected);
    });
    filters.append(label);
  }
  legend.append(base,filters);
}

const dotColor=a=>a.display || a.color.startsWith('url(') ? a.color : '#B7C1CB';

async function init() {
  const [world,records]=await Promise.all([data(worldUrl),data('./countries.json')]);
  const loadedAt=Date.now();
  const rows=mapRegions(records,new Set(Object.keys(world.areas)),loadedAt);
  const areas=new Map(rows.map(a=>[a.id,a]));
  const stripes=add(add(svg,'defs'),'pattern',{
    id:limitedUsVisaPatternId,patternUnits:'userSpaceOnUse',width:2,height:2
  });
  add(stripes,'rect',{width:2,height:2,fill:'#fff'});
  add(stripes,'rect',{width:1,height:2,fill:categories.us_visa.color});
  const land=add(svg,'g',{'fill-rule':'evenodd','stroke-linejoin':'round',stroke:'white'});
  const markers=add(svg,'g',{stroke:'white'}), drawing=add(svg,'g',{'pointer-events':'none'});
  const locators=[];
  for (const [id,d] of Object.entries(world.areas)) {
    const a=areas.get(id);
    const node=add(land,'path',{d,fill:a.color,'data-id':id,
      'vector-effect':'non-scaling-stroke'});
    a.node=node;
    if (world.points[id]) {
      const point=world.points[id];
      locators.push({id,point,bounds:islandBounds(land,d,point)});
      a.dot=add(markers,'circle',{'data-id':id,fill:dotColor(a)});
    }
  }
  const country=byId('country'),tip=byId('tooltip');
  for (const a of rows.slice().sort((a,b)=>a.customData.localeCompare(b.customData,'zh-CN'))) {
    country.add(new Option(a.customData+' · '+a.title,a.id));
  }

  const legend=byId('legend');
  let width,height,s,x0,y0,dots=[],transform=zoomIdentity;
  let drawingMode=false, stroke=null, tap=null, active, pinned=null;
  function dismiss() {
    if (active) active.classList.remove('active');
    active=null;
    tip.hidden=true;
    pinned=null;
    country.value='';
  }
  function show(id,x,y,pin=false) {
    const a=areas.get(id);
    if (!a) return dismiss();
    const node=a.dot && !a.dot.hasAttribute('display') ? a.dot : a.node;
    if (active!==node) {
      dismiss();
      active=node;
      node.classList.add('active');
      const zh=document.createElement('strong'), en=document.createElement('span');
      zh.textContent=[a.customData,a.regionLabel,a.detail].filter(Boolean).join(' · ');
      en.textContent=a.title;
      tip.replaceChildren(zh,en);
      const note=tooltipNote(a);
      if (note) {
        const caveat=document.createElement('small');
        caveat.textContent=note;
        tip.append(caveat);
      }
      tip.hidden=false;
    }
    pinned=pin ? [id,x,y] : null;
    if (pin) country.value=id;
    const offset=pin?30:15;
    tip.style.left=Math.max(6,Math.min(width-tip.offsetWidth-6,x-tip.offsetWidth/2))+'px';
    tip.style.top=Math.max(3,Math.min(height-tip.offsetHeight-3,
      y>tip.offsetHeight+offset+4 ? y-offset-tip.offsetHeight : y+offset))+'px';
  }

  // Recolor existing geometry in place, preserving zoom, annotations and pin.
  let currentSelection=new Set(defaultConditions);
  function recolor(selected) {
    currentSelection=selected;
    const saved=pinned;
    dismiss();
    for (const a of rows) {
      Object.assign(a,appearance(a.id,a.policies,selected,a.labels,a.limitedUsVisa));
      a.node.setAttribute('fill',a.color);
      a.dot?.setAttribute('fill',dotColor(a));
    }
    if (saved) show(...saved,true);
  }
  createLegend(legend,rows,recolor);
  // Also update a tab kept open across a change in the destination's time zone.
  const pending=records.filter(r=>r.next && Date.parse(r.next.from)>loadedAt);
  function refreshRules() {
    const now=Date.now();
    for (let i=pending.length-1;i>=0;i--) {
      if (Date.parse(pending[i].next.from)>now) continue;
      const [record]=pending.splice(i,1);
      const [updated]=toAreas([record],areas,now);
      Object.assign(areas.get(record.id),updated);
      recolor(currentSelection);
    }
    if (!pending.length) {
      clearInterval(timer);
      document.removeEventListener('visibilitychange',refreshRules);
    }
  }
  if (pending.length) document.addEventListener('visibilitychange',refreshRules);
  const timer=pending.length ? setInterval(refreshRules,60000) : null;

  const viewport=select(svg);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function paint({transform:t}) {
    transform=t;
    dismiss();
    const scale=t.k*s,x=t.applyX(x0),y=t.applyY(y0);
    // Keep each band readable at phone size and narrow when zoomed in.
    const band=Math.max(2,Math.min(5,12*scale));
    stripes.setAttribute('patternTransform','rotate(45) scale('+band/scale+')');
    for (const layer of [land,drawing]) layer.setAttribute('transform','translate('+x+' '+y+') scale('+scale+')');
    land.setAttribute('stroke-width',Math.min(1.15,width/960*Math.sqrt(t.k)));
    dots=layoutDots(locators,2754*s,scale,x,y,t.k);
    for (const {id} of locators) areas.get(id).dot.setAttribute('display','none');
    for (const {id,x,y,r} of dots) {
      const dot=areas.get(id).dot;
      dot.removeAttribute('display');
      dot.setAttribute('cx',x);
      dot.setAttribute('cy',y);
      dot.setAttribute('r',r);
      dot.setAttribute('stroke-width',r*.24);
    }
    // Keep the key near the overview on portrait phones without taking away pan space.
    const lift=Math.max(0,(height-1398*scale)/2-14);
    legend.style.transform='translateY(-'+lift+'px)';
    legend.style.borderColor=lift>0?'transparent':'';
    svg.classList.toggle('home',t.k===1);
    byId('minus').disabled=t.k<=1;
    byId('plus').disabled=t.k>=64;
  }
  // Browsers can emit a native dblclick when two nearby islands are tapped.
  let lastTouch=-Infinity;
  const panZoom=zoom().scaleExtent([1,64]).duration(reduce?0:240).clickDistance(5).tapDistance(0)
    .filter(e=>{
      if (drawingMode || e.button) return false;
      if (e.type==='dblclick' && performance.now()-lastTouch<800) return false;
      if (embedded && !document.fullscreenElement && transform.k===1 &&
          e.type==='touchstart' && e.touches.length===1) return false;
      if (e.type==='wheel') return !embedded || document.fullscreenElement || e.ctrlKey || transform.k>1;
      return !e.ctrlKey;
    }).on('zoom',paint);
  viewport.call(panZoom);
  function resize() {
    const w=svg.clientWidth,h=svg.clientHeight;
    if (w<10 || h<10 || (w===width && h===height)) return;
    width=w; height=h;
    svg.setAttribute('viewBox','0 0 '+w+' '+h);
    s=Math.min((w-8)/2754,(h-8)/1398);
    x0=(w-2754*s)/2; y0=(h-1398*s)/2;
    panZoom.translateExtent([[x0,y0],[w-x0,h-y0]]);
    viewport.interrupt().call(panZoom.transform,zoomIdentity);
  }
  resize();
  new ResizeObserver(resize).observe(svg);
  function animate(){
    viewport.interrupt();
    return reduce?viewport:viewport.transition().duration(240);
  }
  function zoomBy(factor) {
    const box=pinned && active?.getBoundingClientRect(), outer=svg.getBoundingClientRect();
    const focus=box?[box.x+box.width/2-outer.x,box.y+box.height/2-outer.y]:[width/2,height/2];
    animate().call(panZoom.scaleBy,factor,focus);
  }
  byId('plus').onclick=()=>zoomBy(2);
  byId('minus').onclick=()=>zoomBy(.5);
  byId('reset').onclick=()=>{dismiss();animate().call(panZoom.transform,zoomIdentity)};

  // Use pointer coordinates, not the browser's snapped click target, on small islands.
  function point(e) {
    const b=svg.getBoundingClientRect();
    return [e.clientX-b.left,e.clientY-b.top];
  }
  function pick(e,x,y) {
    const target=document.elementFromPoint(e.clientX,e.clientY);
    // Give actual land and dots priority. Only expand targets over water.
    if (target?.dataset.id) return target.dataset.id;
    let id,distance=e.pointerType==='mouse'?10:22;
    for (const dot of dots) {
      const d=Math.hypot(x-dot.x,y-dot.y);
      if (d<distance) {
        id=dot.id; distance=d;
      }
    }
    return id;
  }
  const worldPoint=(x,y)=>[(transform.invertX(x)-x0)/s,(transform.invertY(y)-y0)/s];
  svg.addEventListener('pointerdown',e=>{
    if (e.pointerType==='touch') lastTouch=performance.now();
    if (!e.isPrimary || e.button) { tap=null; return; }
    const [x,y]=point(e);
    if (drawingMode) {
      svg.setPointerCapture(e.pointerId);
      const start=worldPoint(x,y);
      stroke=add(drawing,'path',{d:'M'+start+'L'+start,stroke:byId('ink').value,
        'stroke-linecap':'round','stroke-linejoin':'round','stroke-width':3/(s*transform.k),fill:'none'});
    } else tap={x,y,id:pick(e,x,y)};
  });
  svg.addEventListener('pointermove',e=>{
    const [x,y]=point(e);
    if (tap && Math.hypot(tap.x-x,tap.y-y)>5) tap=null;
    if (drawingMode) {
      if (stroke && e.isPrimary) stroke.setAttribute('d',stroke.getAttribute('d')+'L'+worldPoint(x,y));
    } else if (e.pointerType==='mouse' && !e.buttons && !pinned) show(pick(e,x,y),x,y);
  });
  svg.addEventListener('pointerup',e=>{
    stroke=null;
    if (!tap) return;
    const {x,y,id}=tap; tap=null;
    if (!id || (pinned && country.value===id)) dismiss();
    else show(id,x,y,true);
  });
  svg.addEventListener('pointercancel',()=>{tap=null;stroke=null});
  svg.addEventListener('pointerleave',()=>{if (!pinned) dismiss()});
  document.addEventListener('pointerdown',e=>{
    if (!svg.contains(e.target) && !legend.contains(e.target) && !e.target.closest('nav') && e.target!==country) dismiss();
  });
  country.onchange=()=>{
    const id=country.value;
    viewport.interrupt().call(panZoom.transform,zoomIdentity);
    if (!id) return;
    const a=areas.get(id),box=(a.dot||a.node).getBoundingClientRect(), outer=svg.getBoundingClientRect();
    show(id,box.x+box.width/2-outer.x,box.y+box.height/2-outer.y,true);
  };

  function draw(on) {
    drawingMode=on;
    stroke=null;
    dismiss();
    svg.classList.toggle('drawing',on);
    byId('drawTools').hidden=!on;
  }
  byId('undo').onclick=()=>drawing.lastElementChild?.remove();
  byId('clear').onclick=()=>drawing.replaceChildren();
  byId('done').onclick=()=>draw(false);
  const menu=byId('exports'), toggle=byId('download');
  function openMenu(on) {
    menu.hidden=!on;
    toggle.setAttribute('aria-expanded',String(on));
  }
  toggle.onclick=()=>openMenu(menu.hidden);
  document.addEventListener('pointerdown',e=>{
    if (!menu.contains(e.target) && !toggle.contains(e.target)) openMenu(false);
  });
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape') {openMenu(false);draw(false)}
  });
  menu.onclick=async e=>{
    const action=e.target.dataset.action;
    if (!action) return;
    openMenu(false);
    if (action==='draw') return draw(true);
    dismiss();
    toggle.disabled=true;
    try {
      // Trim only the unused space around the map, including on portrait screens.
      const dx=Math.max(0,(width-2754*s*transform.k)/2-4);
      const dy=Math.max(0,(height-1398*s*transform.k)/2-4);
      const used=new Set(rows.map(a=>a.display));
      const entries=Object.entries(categories).filter(([key])=>used.has(key))
        .map(([,c])=>({...c,title:c.legend || c.title}));
      await exportMap(action,dx,dy,width-2*dx,height-2*dy,entries);
    } catch (err) {
      console.error(err);
      status.textContent='导出未完成，请重试';
      status.hidden=false;
      setTimeout(()=>status.hidden=true,3000);
    } finally {toggle.disabled=false}
  };
  status.hidden=true;
}

// Self-contained vector output. The legend remains readable even in a narrow iframe.
function snapshot(x,y,w,h,entries) {
  const scale=2560/Math.max(w,h);
  const width=Math.round(w*scale), height=Math.round(h*scale);
  const lines=entries.length>5 ? [entries.filter(c=>!c.optional),entries.filter(c=>c.optional)] : [entries];
  const units=line=>line.reduce((sum,c)=>sum+c.title.length+2.4,0);
  const unit=Math.min(44,width/Math.max(39,...lines.map(line=>units(line)+1)));
  const total=Math.round(height+(1.5+1.5*lines.length)*unit);
  const image=document.createElementNS(ns,'svg');
  image.setAttribute('width',width);
  image.setAttribute('height',total);
  image.setAttribute('viewBox','0 0 '+width+' '+total);
  add(image,'title').textContent='中国护照免签落地签地图 · 美国信用卡指南';
  add(image,'rect',{width,height:total,fill:'white'});
  const content=add(image,'svg',{width,height,viewBox:[x,y,w,h].join(' '),overflow:'hidden'});
  for (const layer of svg.children) content.appendChild(layer.cloneNode(true));
  for (const node of content.querySelectorAll('[vector-effect]')) node.removeAttribute('vector-effect');
  for (const [index,line] of lines.entries()) {
    let pos=(width-units(line)*unit+unit)/2;
    const baseline=height+(1.42+index*1.5)*unit;
    for (const c of line) {
      add(image,'circle',{cx:pos+.41*unit,cy:baseline,r:.41*unit,fill:c.color});
      add(image,'text',{x:pos+1.15*unit,y:baseline+.35*unit,'font-size':unit,
        'font-family':'system-ui, sans-serif',fill:'#192b40'}).textContent=c.title;
      pos+=(c.title.length+2.4)*unit;
    }
  }
  return {image,width,height:total};
}

function save(blob,type) {
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='china-visa-free-map.'+type;
  document.body.append(a);
  a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}

async function exportMap(type,x,y,w,h,entries) {
  const {image,width,height}=snapshot(x,y,w,h,entries);
  if (type==='print') {
    byId('printed')?.remove();
    // The hidden live map still owns its IDs in print media. Reference the
    // printed copy's pattern so that browsers can paint the stripes.
    for (const pattern of image.querySelectorAll('pattern[id]')) {
      const fill='url(#'+pattern.id+')';
      pattern.id='printed-'+pattern.id;
      for (const node of image.querySelectorAll('[fill="'+fill+'"]')) {
        node.setAttribute('fill','url(#'+pattern.id+')');
      }
    }
    image.id='printed';
    image.style.display='none';
    image.style.height='auto';
    document.body.append(image);
    window.addEventListener('afterprint',()=>image.remove(),{once:true});
    window.print();
    return;
  }
  const source=new Blob([new XMLSerializer().serializeToString(image)],{type:'image/svg+xml;charset=utf-8'});
  if (type==='svg') return save(source,type);
  const photo=new Image(), url=URL.createObjectURL(source);
  try {
    photo.src=url;
    await photo.decode();
    const canvas=document.createElement('canvas');
    canvas.width=width;
    canvas.height=height;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='white';
    ctx.fillRect(0,0,width,height);
    ctx.drawImage(photo,0,0);
    const bitmap=await new Promise(resolve=>canvas.toBlob(resolve,type==='png'?'image/png':'image/jpeg',.96));
    if (!bitmap) throw Error('Image encoding failed');
    save(type==='pdf'?pdf(bitmap,width,height):bitmap,type);
  } finally {URL.revokeObjectURL(url)}
}

// A single JPEG on a single page. Keep the rendered Chinese legend and colors
// even on systems without CJK fonts. No font downloads or external PDF service.
function pdf(jpg,width,height) {
  const w=Math.round(width/3), h=Math.round(height/3);
  const parts=[], offsets=[0];
  let size=0;
  function append(part) {parts.push(part);size+=typeof part==='string'?part.length:part.size}
  function object(text,stream) {
    offsets.push(size);
    append((offsets.length-1)+' 0 obj\n<< '+text);
    if (stream) {
      append(' /Length '+stream.size+' >>\nstream\n');
      append(stream);
      append('\nendstream');
    } else append(' >>');
    append('\nendobj\n');
  }
  append('%PDF-1.4\n');
  object('/Type /Catalog /Pages 2 0 R');
  object('/Type /Pages /Count 1 /Kids [3 0 R]');
  object('/Type /Page /Parent 2 0 R /MediaBox [0 0 '+w+' '+h+'] /Resources << /XObject << /Map 4 0 R >> >> /Contents 5 0 R');
  object('/Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode',jpg);
  object('',new Blob(['q '+w+' 0 0 '+h+' 0 0 cm /Map Do Q']));
  const xref=size;
  append('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  for(const pos of offsets.slice(1)) append(String(pos).padStart(10,'0')+' 00000 n \n');
  append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
  return new Blob(parts,{type:'application/pdf'});
}

init().catch(error=>{
  console.error(error);
  status.innerHTML='地图加载失败，<a href="./">重新加载</a>';
});

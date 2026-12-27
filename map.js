import { categories, toAreas } from './categories.js';

const byId = id => document.getElementById(id);
const embedded = window.top !== window;
const vendor = './vendor/3.21.15/';
const exportRoot = vendor + 'plugins/export/';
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

function loadScript(file) {
  return new Promise((resolve, reject) => {
    const tag = document.createElement('script');
    tag.src = exportRoot + 'libs/' + file;
    tag.onload = resolve;
    tag.onerror = reject;
    document.head.append(tag);
  });
}

// The v3 exporter otherwise downloads PDF fonts and spreadsheet code on every visit.
function enableExport(map) {
  const panel = byId('exports');
  const toggle = byId('download');
  const close = () => { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); };
  let tools;
  const initTools = async () => {
    await Promise.all([
      loadScript('FileSaver.js/FileSaver.min.js'), loadScript('fabric.js/fabric.min.js'),
      loadScript('pdfmake/pdfmake.min.js').then(() => loadScript('pdfmake/vfs_fonts.js'))
    ]);
    panel.replaceChildren();
    new AmCharts.export(map, {
      enabled: true, divId: 'exports', fileName: 'china-visa-free-map', path: exportRoot,
      libs: { autoLoad: false }, fileListener: false, legend: {position:'bottom'},
      menu: ['PNG','JPG','SVG','PDF', {label: '标注', action: 'draw'}, {label: '打印', format:'PRINT'}]
    });
  };
  toggle.onclick = async () => {
    if (!panel.hidden) return close();
    panel.hidden = false;
    toggle.setAttribute('aria-expanded','true');
    if (!tools) {
      panel.innerHTML = '<p>正在加载导出工具…</p>';
      tools = initTools().catch(() => {
        tools = null;
        panel.innerHTML = '<p>导出工具加载失败，请重新打开。</p>';
      });
    }
    await tools;
  };
  panel.addEventListener('click', event => {
    const a = event.target.closest('a');
    if (a && !a.nextElementSibling && a.textContent !== '标注') close();
  });
  document.addEventListener('pointerdown', e => {
    if (!toggle.contains(e.target) && !panel.contains(e.target)) close();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) { close(); toggle.focus(); }
  });
}

async function init() {
  const response = await fetch('./countries.json');
  if (!response.ok) throw Error('Could not load country list');
  const ids = new Set(AmCharts.maps.worldHigh.svg.g.path.map(p => p.id));
  const areas = toAreas(await response.json(), ids);
  const map = AmCharts.makeChart('chartdiv', {
    type: 'map', theme: 'light', addClassNames: true,
    path: vendor, pathToImages: vendor + 'images/',
    creditsPosition: 'bottom-right', fontFamily: 'system-ui, sans-serif',
    dataProvider: {
      map: 'worldHigh', zoomLevel: 1, areas
    },
    zoomControl: { zoomControlEnabled:false, homeButtonEnabled:false, panControlEnabled:false },
    zoomDuration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.35,
    areasSettings: {
      rollOverOutlineColor:'#FFFFFF', rollOverColor:'#000000', alpha:0.8,
      unlistedAreasAlpha:0.1, balloonText:'[[customData]] [[title]]'
    },
    legend: {
      divId:'legend', position:'bottom', align:'center', equalWidths:false, marginLeft:6, marginRight:6,
      markerSize:12, markerType:'square', fontSize:12, horizontalGap:7, spacing:8,
      color:'#192b40', backgroundColor:'#FFFFFF', backgroundAlpha:1,
      data:Object.values(categories).map(item => ({...item}))
    }
  });
  byId('plus').onclick = () => map.zoomIn();
  byId('minus').onclick = () => map.zoomOut();
  byId('reset').onclick = () => map.goHome();
  enableExport(map);
  status.hidden = true;
}
init().catch(error => {
  console.error(error);
  status.innerHTML = '地图加载失败，<a href="./">重新加载</a>';
});

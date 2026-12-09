import {taskbar} from './workshop-windows.mjs?v=class4';
import {svg as screenSVG} from './workshop-svg.mjs';
// World coordinates are in centimetres, with +Y pointing up. SVG text stays upright.
import {newDrawingDiagram,saveDrawingDiagram} from './new-drawing.mjs?v=save-pair1';
import {layerManager,layerMenu} from './layers.mjs?v=short3';
import {mountRibbon} from './ribbon.mjs?v=practice';
import {updateStatus} from './status.mjs?v=dyn-full3';
import {doorNames,windowNames,templateName} from './timeline.mjs?v=lesson3';
import {frames,command,sourceName} from './recording.mjs?v=class4';
import {timing,TRAVEL,FADE,TEXT,lerp,within,smooth} from './motion.mjs?v=short3';
const colors={wall:'#e1eaf0',window:'#ffcf76',door:'#7fceff',dim:'#c8a1e4'};
const miniColors={wall:'#263d51',window:'#ac6216',door:'#1075a3',dim:'#7d548e'};
import {escapeText, pos, svg, shape} from './geometry.mjs?v=practice';
import {coordinateGuideMarkup} from './dynamic-input-example.mjs?v=dyn-full3';
// Every change inside a step is a tween: an element, its window in the step and how it looks at a point of that window.
// The markup holds the finished step; progress() draws the in-between states over it.
let pending=[];
function tw(start,end,apply,ease=true){pending.push({start,end,apply,ease});return ' data-tw="'+(pending.length-1)+'"';}
function attach(markup,attr){const end=markup.indexOf('>');return markup.slice(0,end)+attr+markup.slice(end);}
function bind(root){return [...root.querySelectorAll('[data-tw]')].map(el=>({...pending[el.getAttribute('data-tw')],el}));}
const mix=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
const mixAll=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
const fadeIn=(el,k)=>el.setAttribute('opacity',k), fadeOut=(el,k)=>el.setAttribute('opacity',1-k);
const showFrom=time=>tw(time,time,(el,k)=>{el.style.display=k?'':'none';},false);
const hideFrom=time=>tw(time,time,(el,k)=>{el.style.display=k?'none':'';},false);
const lineData=s=>'M'+pos(s.a)+' L'+pos(s.b);
function paint(s,f){
  const chosen=(f.selected||[]).includes(s.id), fresh=(f.recent||[]).includes(s.id);
  return [chosen?(f.grips?'#89b9ff':'#ffcf70'):fresh?'#83f7cd':colors[s.color],chosen||fresh?2.5:1.5,fresh];
}
function edges(s){
  if(s.type==='line')return [[s.a,s.b]];
  if(s.type==='rect'){
    const [x0,y0]=s.a,[x1,y1]=s.b;
    return [[[x0,y0],[x1,y0]],[[x1,y0],[x1,y1]],[[x1,y1],[x0,y1]],[[x0,y1],[x0,y0]]];
  }
  if(s.type==='block')return s.parts.flatMap(edges);
  return [];
}
function onSegment(p,[a,b]){
  const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy)||1;
  const off=Math.abs((p[0]-a[0])*dy-(p[1]-a[1])*dx)/length;
  const along=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(length*length);
  return off<.5 && along>-.001 && along<1.001;
}
// What remains of a trimmed or exploded shape lies on the shape it replaces.
function remains(s,removed){
  const own=edges(s);
  if(!own.length)return false;
  const old=removed.flatMap(edges);
  return own.every(([a,b])=>old.some(segment=>onSegment(a,segment)&&onSegment(b,segment)));
}
// A shape that is new in this step, or changed since the step before it.
// A line drawn with the Line tool grows from its fixed end to the crosshair. Other new lines, such as an offset copy, fade in at the click.
function growth(s,cursor){
  const [from,to]=cursor.map(pos), a=pos(s.a), b=pos(s.b);
  if(a===from||b===to)return [s.a,s.b];
  if(b===from||a===to)return [s.b,s.a];
  return null;
}
function entering(s,old,element,T,removed,before,cursor){
  if(old){
    if(old.type==='line'&&s.type==='line'&&lineData(old)!==lineData(s))
      return attach(element,tw(T.drawAt,T.drawEnd,(el,k)=>el.setAttribute('d','M'+pos(mix(old.a,s.a,k))+' L'+pos(mix(old.b,s.b,k)))));
    const [color,width]=paint(old,before);
    return '<g'+hideFrom(T.action)+'>'+shape(old,color,width)+'</g><g'+showFrom(T.action)+'>'+element+'</g>';
  }
  // The trimmed parts take over from the whole shape at the click, while the cut part fades.
  if(remains(s,removed))return '<g'+showFrom(T.action)+'>'+element+'</g>';
  const ends=s.type==='line'||s.type==='rect'?growth(s,cursor):null;
  if(s.type==='line'&&ends){
    const [fixed,free]=ends;
    return attach(element,tw(T.drawAt,T.drawEnd,(el,k)=>el.setAttribute('d','M'+pos(fixed)+' L'+pos(mix(fixed,free,k)))));
  }
  if(s.type==='rect'&&ends){
    const [a,b]=ends, to=[Math.min(a[0],b[0]),-Math.max(a[1],b[1]),Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])];
    return attach(element,tw(T.drawAt,T.drawEnd,(el,k)=>{
      const [x,y,w,h]=mixAll([a[0],-a[1],0,0],to,k);
      el.setAttribute('x',x);el.setAttribute('y',y);el.setAttribute('width',w);el.setAttribute('height',h);
    }));
  }
  return '<g opacity="1"'+tw(T.action,T.action+FADE,fadeIn)+'>'+element+'</g>';
}
const find=id=>document.getElementById(id);
const ribbon=mountRibbon(find('cadRibbon'));
const menus={
  insertMenu:['Insert','Recent Blocks…','Favorite Blocks…','Blocks from Libraries…'],

  styles:['Dimension Style','my dim 1-100','my dim 1-20','my dim 1-5','my dim 1-50']
};
function blockTile(name,choice){
  let art;
  if(name.startsWith('door')){
    const mirror=name.endsWith(' r')?'translate(60 0) scale(-1 1)':'';
    art='<g transform="'+mirror+'"><path d="M10 35V5h2v30 M10 5a30 30 0 0 1 30 30 M7 35h3v3H7 M40 35h3v3h-3"/></g>';
  }else if(name.startsWith('win')){
    art='<path d="M2 14v-3h56v3 M6 23h48v4H6z M3 22h54m-54 6h54"/><path d="M4 13h52" stroke="#e597a8"/>';
  }else if(name==='uk-ok'){
    art='<text x="2" y="16">U.K=</text><text x="2" y="35">O.K=</text>';
  }else{
    art='<path d="'+gallerySymbols[name]+'"/>';
  }
  const label=name==='door 70 r'?'doot 70 r':name;
  return '<div class="block-tile '+(choice===name?'chosen':'')+'" data-block="'+name+'" title="'+label+'"><svg viewBox="0 0 60 40" aria-hidden="true">'+art+'</svg><bdi>'+label+'</bdi></div>';
}
// Additional thumbnails visible between the door and window families in the course DWG.
const gallerySymbols={
  '11111':'M4 15h52v12H4z M9 21h42',
  'מאז_דינאמי':'M27 2v10l-4 5 8 5-5 5v11m-8-19 17-6',
  'מאז_תלת_פאזי':'M30 1v12l-4 4 6 4-3 3v15m-7-20 14-5m-13 8 13-5',
  'A$C40b91a32':'M14 35l10-12 9 3 9-21m-23 20-5-4',
  'A$C9136a7dc':'M6 32V8h9m-9 10h8m5 13 7-23 8 23m-12-9h9',
  'A$Cf76429bd':'M14 18h32v5H14z M17 20h26',
  MCCB:'M28 2v36m-9-28h15v9H19zm5 13h12v10H24z',
  'miflas H-T':'M3 24 29 6l28 18z','miflas T':'M6 22h48 M18 10v24 M8 22a10 10 0 1 1 20 0a10 10 0 1 1-20 0',
  tick:'M10 21h40M30 1v38m-9-8 18-19',tik1:'M10 21h40M30 1v38m-9-8 18-19',
  'uk-ok': ''
};
function courseTiles(frame){
  const symbols=Object.keys(gallerySymbols);
  const names=[...symbols.slice(0,6),...doorNames,...symbols.slice(6),...windowNames];
  if(frame.windowExercise)names.push('win 120','win-80');
  return names.map(name=>blockTile(name,frame.choice)).join('');
}
function insertGallery(frame){
  return '<div class="insert-tiles" tabindex="0" aria-label="גלריית בלוקים">'+courseTiles(frame)+'</div><footer>'+
    menus.insertMenu.slice(1).map(name=>'<div class="'+(frame.choice===name?'chosen':'')+'">'+name+'</div>').join('')+'</footer>';
}
function blockPanel(frame){
  const chosen=name=>frame.choice===name?'chosen':'';
  const tabs=['Current Drawing','Recent','Favorites','Libraries'].map(name=>'<div class="'+chosen(name)+'">'+name+'</div>').join('');
  const scaleFields='<div class="scale-fields">'+['X','Y','Z'].map(axis=>'<small>'+axis+':</small><i>1</i>').join('')+'</div>';
  const scaleMenu='<bdi class="scale-mode">Scale　▾</bdi>';
  const settings=[['Insertion Point',true],['Scale',frame.requestScale],['Rotation',!frame.fixedRotation],['Auto-Placement',!frame.fixedRotation],['Repeat Placement',!!frame.repeat],['Explode',false]];
  const rows=settings.map(([name,checked])=>'<div class="block-setting '+chosen(name)+'"><i class="block-check" aria-label="'+(checked?'מסומן':'ריק')+'">'+(checked?'✓':'')+'</i>'+(name==='Scale'?scaleMenu+(checked?'':scaleFields):'<bdi>'+name+'</bdi>')+'</div>').join('');
  return '<div class="block-tabs">'+tabs+'</div><div class="block-content">'+
    '<div class="block-filter"><i>Filter…</i><small aria-hidden="true">▾　▧</small></div><strong>Current Drawing Blocks</strong>'+
    '<div class="block-grid" tabindex="0" aria-label="בלוקים בשרטוט הנוכחי">'+courseTiles(frame)+'</div>'+
    '<details class="block-options" '+(frame.paletteOptionsOpen?'open':'')+'><summary class="'+chosen('Options')+'">Options<i aria-hidden="true">⚙</i></summary>'+rows+'</details></div>'+
    '<div class="block-rail" aria-hidden="true">×<i>⚙</i><small>BLOCKS</small></div>';
}
export function positionBlockGrid(popup,frame){
  const grid=popup?.querySelector('.block-grid');
  if(!grid)return;
  const family=frame.popup==='doors'?'door 80 l':'win 100';
  const name=frame.paletteFocus||(frame.choice!=='Current Drawing' && frame.paletteOptionsOpen?family:'');
  const focus=grid.querySelector('.chosen')||grid.querySelector('[data-block="'+name+'"]');
  if(focus)grid.scrollTop=focus.offsetTop-(grid.clientHeight-focus.offsetHeight)/2;
}
const fileLocations={
  thisPC: {path:'שולחן העבודה',entries:[['מסמכים','folder'],['הורדות','folder'],['מחשב זה','computer'],['BLOCKS','folder'],['Fonts','folder'],['טמפלט חשמל.dwg','dwg']]},
  drives: {path:'מחשב זה',entries:[['Local Disk (C:)','drive'],['Shared (Y:)','drive']]},
  shared: {path:'Shared (Y:)',entries:[['תיקיית הקורס','folder']]},
  courseFiles: {path:'תיקיית הקורס',entries:[['טמפלט חשמל.dwg','dwg']]}
};
const fileIcons={
  computer:'<rect x="2" y="3" width="20" height="14" rx="1" fill="#a6d6ee"/><path d="M8 21h8m-4-4v4"/>',
  drive:'<path d="M5 5h14l3 10v4H2v-4z" fill="#c8d2da"/><path d="M2 15h20m-5 2h2"/>',
  folder:'<path d="M2 5h8l2 3h10v12H2z" fill="#f1ca72"/>',
  dwg:'<path d="M5 2h10l4 4v16H5z" fill="#fff"/><path d="m8 17 3-9h2l3 9m-7-3h6" stroke="#ab2738" stroke-width="2"/>'
};
function filePicker(menu,choice){
  const {path,entries}=fileLocations[menu],file=menu==='courseFiles'?entries[0][0]:'';
  const mark=type=>'<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4">'+fileIcons[type]+'</g></svg>';
  const list=entries.map(([name,type])=>'<div class="picker-item '+(name===choice?'chosen':file===name?'picked-file':'')+'">'+mark(type)+'<bdi dir="auto">'+name+'</bdi></div>').join('');
  const places=[['History','folder'],['Documents','folder'],['Desktop','computer'],['OneDrive','drive']];
  return '<header>Select File</header><div class="picker-path">Look in <bdi dir="auto">'+path+'</bdi> ▾</div>'+
    '<div class="picker-main"><aside>'+places.map(([name,type])=>'<div>'+mark(type)+name+'</div>').join('')+'</aside>'+
    '<div class="picker-list"><div class="picker-caption">שם</div>'+list+'</div><div class="picker-preview">Preview</div></div>'+
    '<div class="picker-footer">File name <bdi dir="auto">'+file+'</bdi><strong class="'+(choice==='Open'?'chosen':'')+'">Open</strong></div>'+
    '<div class="picker-footer">Files of type <bdi>Drawing (*.dwg)</bdi><strong>Cancel</strong></div>';
}
function blockDefinition(frame){
  const field=(item,value,cls='')=>'<span class="'+cls+(frame.choice===item?' chosen':'')+'">'+value+'</span>';
  return '<header>Block Definition</header><label>Name '+field('Name',frame.blockName||'&nbsp;','name-field')+'</label>'+
    '<div class="definition-fields"><fieldset><legend>Base point</legend>'+field('Pick point','Pick point')+'</fieldset>'+
    '<fieldset><legend>Objects</legend>'+field('Select objects','Select objects')+
    '<small>'+ (frame.objectCount||0)+' objects selected</small>'+field('Convert to block','◉ Convert to block')+'</fieldset></div>'+
    '<footer>'+field('OK','OK')+'</footer>';
}
const snaps=[
  ['Endpoint','M2 14L14 2 M1 12h4v4H1z M12 1h4v4h-4z'],['Midpoint','M1 16L15 2 M8 5l4 7H4Z'],
  ['Center','M8 1a7 7 0 1 0 .1 0 M6 6h4v4H6z'],['Geometric Center','M1 1h14v14H1z M6 6h4v4H6z'],
  ['Node','M2 2l12 12 M2 14L14 2 M8 5a3 3 0 1 0 .1 0'],['Quadrant','M8 1a7 7 0 1 0 .1 0 M6 1h4v3H6z'],
  ['Intersection','M1 1l14 14 M1 15L15 1 M6 6h4v4H6z'],['Extension','M0 8h8m2 0h3m1 0h2'],
  ['Insertion','M2 4h9v9H2z M9 9h6v6H9z'],['Perpendicular','M8 1v12 M1 13h14 M8 9h4v4'],
  ['Tangent','M8 5a5 5 0 1 0 .1 0 M1 5h14'],['Nearest','M1 15L15 1 M6 6h5v5H6z'],
  ['Apparent Intersection','M1 2l12 12 M3 15l12-12'],['Parallel','M1 13L12 2 M5 15L16 4']
];
function snapMenu(choice,temporary=false){
  const commands=temporary?['Temporary track point','From','Mid Between 2 Points','Point Filters ▸','3D Osnap ▸']:[];
  const shortcuts=commands.map(name=>'<div class="snap-row '+(choice===name?'chosen':'')+'">'+name+'</div>').join('');
  return shortcuts+snaps.map(([name,path],i)=>'<div class="snap-row '+(choice===name?'chosen':'')+'"><i>'+(!temporary&&!['Insertion','Tangent','Nearest','Apparent Intersection','Parallel'].includes(name)?'✓':'')+'</i><svg viewBox="0 0 17 17" aria-hidden="true"><path d="'+path+'"/></svg>'+name+'</div>').join('')+(temporary?'<div class="snap-row">None</div>':'')+'<div class="snap-settings">'+(temporary?'Osnap Settings…':'Object Snap Settings…')+'</div>';
}
function utilitiesMenu(frame){
  const paths={Quick:'',Distance:'M3 6h20m-17-3L3 6l3 3m14-6 3 3-3 3',Radius:'M7 9a6 6 0 1 0 12 0a6 6 0 1 0-12 0m6 0-5-4',Angle:'M4 14V2m0 2q9 0 12 10',Area:'M3 14V2l18 12z',Volume:'M6 4c0-4 12-4 12 0s-12 4-12 0v9c0 4 12 4 12 0V4'};
  const icon=name=>'<svg viewBox="0 0 26 21" aria-hidden="true"><path d="'+paths[name]+'" fill="none" stroke="#e0ebf7"/><path d="M2 15h22v5H2z" fill="#eac486"/><path d="M5 15v3m3-3v2m3-2v3m3-3v2m3-2v3m3-3v2" stroke="#86704c"/></svg>';
  const header='<div class="measure-head"><div class="'+(frame.popup==='utilities'?'chosen':'')+'">'+icon('Quick')+'Measure ▾</div><small>▧<br>▣<br>▦</small></div>';
  if(frame.popup==='utilities')return header+'<div>◎ ID Point</div><div>✎ Point Style…</div><small>Utilities</small>';
  return header+Object.keys(paths).map(name=>'<div class="measure-row '+(name===frame.choice?'chosen':'')+'">'+icon(name)+name+'</div>').join('');
}
function menuOf(frame){
  if(frame.newDrawing||frame.saveDialog)return 'drawing-dialog';
  if(frame.panel)return 'guide-panel';
  const menu=frame.popup||(frame.target==='layer'?'layers':'');
  return !menu || (frame.mouse && frame.point && menu!=='from') ? '' : menu;
}
function circleIcon(i){
  const path=['M12 12l6-6','M6 18L18 6','','','M3 1v20h20','M3 1v20h20M1 3h22'][i];
  const dots=[[[12,12]],[[12,12]],[[6,18],[18,6]],[[3,12],[12,3],[21,12]],[[3,12],[12,21]],[[3,12],[12,21],[12,3]]][i];
  if(!dots)return '';
  return '<svg width="20" height="20" style="vertical-align:middle;margin-right:7px" aria-hidden="true" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><path d="'+path+'"/></g>'+
    dots.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="2.1" fill="#087fac"/>').join('')+'</svg>';
}
function panel(frame,index) {
  const pop=find('pop'),choice=frame.choice,menu=menuOf(frame);
  pop.style.cssText='';
  if(menu==='drawing-dialog'){
    const host=find('cadRibbon').parentElement;
    if(pop.parentElement!==host)host.append(pop);
    const application=['application','drawing'].includes(frame.newDrawing);
    pop.className='cad-popup new-guide '+(application?'new-guide-menu':'new-guide-template');
    if(frame.saveDialog)pop.classList.add('save-guide');
    pop.hidden=false;
    pop.innerHTML=frame.saveDialog?saveDrawingDiagram(frame.saveDialog,frame.filename):newDrawingDiagram(frame.newDrawing);
    return;
  }
  pop.style.removeProperty('opacity');pop.style.removeProperty('translate');
  if(!menu){pop.hidden=true;return;}
  const blocks=menu==='doors'||menu==='windows';
  const files=Object.hasOwn(fileLocations,menu);
  const utilities=menu==='utilities'||menu==='measure';
  const host=(utilities||menu==='manager'||menu==='layers'||menu==='insertMenu'||blocks)?find('cadRibbon').parentElement:canvas.parentElement;
  if(pop.parentElement!==host)host.append(pop);
  pop.className='cad-popup '+(utilities?'utilities-menu':menu==='insertMenu'?'insert-gallery':menu==='manager'?'layer-manager':menu==='layers'?'layer-menu':files?'file-picker':menu==='definition'?'block-definition':blocks?'block-palette':menu==='from'?'snap-menu temporary-snaps':menu==='osnap'?'snap-menu':menu==='styles'?'style-gallery':'');
  if(menu==='guide-panel'){
    const {title,rows,active}=frame.panel;
    pop.classList.add('guide-panel');
    const tile=frame.tile?'<svg viewBox="-65 -160 530 176" width="106" height="36" aria-hidden="true">'+shape(frame.tile,'#20354a',1)+'</svg> ':'';
    pop.innerHTML='<b dir="auto">'+escapeText(title)+'</b>'+rows.map((row,i)=>
      '<span dir="auto" class="'+(active===i?'chosen':'')+'">'+(title==='Circle'?circleIcon(i):i===0?tile:'')+escapeText(row)+'</span>').join('');
  }
  else if(menu==='osnap'||menu==='from')pop.innerHTML=snapMenu(choice,menu==='from');
  else if(menu==='insertMenu')pop.innerHTML=insertGallery(frame);
  else if(utilities)pop.innerHTML=utilitiesMenu(frame);
  else if(files)pop.innerHTML=filePicker(menu,choice);
  else if(menu==='manager')pop.innerHTML=layerManager(frame);
  else if(menu==='layers')pop.innerHTML=layerMenu(frame);
  else if(menu==='definition')pop.innerHTML=blockDefinition(frame);
  else if(blocks)pop.innerHTML=blockPanel(frame);
  else if(menu==='styles')pop.innerHTML='<b>Dimension Style</b><div>'+menus.styles.slice(1).map(name=>'<span class="'+(name===choice?'chosen':'')+'"><i>╱　1.78　╱</i>'+name+'</span>').join('')+'</div>';
  else{
    const [title,...items]=menus[menu];
    pop.innerHTML='<b>'+title+'</b>'+items.map(item=>'<span class="'+(choice===item?'chosen':'')+'">'+item+'</span>').join('');
  }
  pop.hidden=false;
  if(menu==='manager'&&frame.focusPlan){
    const grid=pop.querySelector('.layer-grid');
    if(grid)grid.scrollTop=grid.scrollHeight;
  }
  if(menu==='guide-panel'||menu==='osnap'||menu==='from'){
    const row=pop.querySelector('.chosen');
    pop.scrollTop=row?Math.max(0,row.offsetTop-(pop.clientHeight-row.offsetHeight)/2):0;
  }
  if(blocks)positionBlockGrid(pop,frame);
  if(menu==='insertMenu'||utilities)positionRibbonMenu();
  if(menu==='layers'){
    positionRibbonMenu();
    const item=pop.querySelector('.chosen');
    pop.scrollTop=item?Math.max(0,item.offsetTop-(pop.clientHeight-item.offsetHeight)/2):0;
  }
  if(menu==='from'){
    const base=frame.point||frames[index-1].point, origin=canvas.createSVGPoint();
    origin.x=base[0];origin.y=-base[1];
    const cursor=origin.matrixTransform(canvas.getScreenCTM()),area=canvas.parentElement.getBoundingClientRect();
    pop.style.left=Math.max(0,Math.min(area.width-pop.offsetWidth,cursor.x-area.left+5))+'px';
    pop.style.top=Math.max(0,Math.min(area.height-pop.offsetHeight,cursor.y-area.top))+'px';
  }else{
    pop.style.removeProperty('left');pop.style.removeProperty('top');
    if(frame.panel?.dock){
      Object.assign(pop.style,{left:'1%',transform:'none',minWidth:'0',maxWidth:'46%'});
    }
  }
}
function positionRibbonMenu(){
  const menu=find('pop');
  const insert=menu.classList.contains('insert-gallery');
  const utilities=menu.classList.contains('utilities-menu');
  if(menu.hidden||(!utilities&&!insert&&!menu.classList.contains('layer-menu')))return;
  const host=menu.parentElement, bounds=host.getBoundingClientRect();
  // A closing menu may outlive its ribbon tab: it then keeps its last place.
  const button=find('cadRibbon').querySelector('.cad-ribbon-overview [data-command="'+(utilities?'Utilities':insert?'Insert':'Layers')+'"]');
  if(!button)return;
  const field=button.getBoundingClientRect();
  host.style.setProperty('--layer-left',Math.max(0,Math.min(host.clientWidth-menu.offsetWidth,field.left-bounds.left-host.clientLeft))+'px');
  host.style.setProperty('--layer-top',(field.bottom-bounds.top-host.clientTop)+'px');
}
new ResizeObserver(positionRibbonMenu).observe(find('cadRibbon'));
const targetSketch=command?.number>=2?(await import('./second-lesson.mjs')).secondSketch:command?.lesson?(await import('./first-lesson.mjs?v=lesson1b'))[command.goal?'constructionSketch':'targetSketch']:null;
const map=find('map'), canvas=find('canvas');
find('sourceTab').textContent=sourceName;
map.setAttribute('viewBox','-120 -720 1160 840');
const goal=frames.at(-1).scene.filter(s=>s.type!=='dim').map(s=>shape(s,miniColors[s.color],1)).join('');
// The split view: the small plan with a ring on the left, the work area on the right.
const SPLIT=[181,28,310,190];
function split(f){
  // A single command's recording frames its own small drawing: it never splits.
  if(command||f.studyGoal)return false;
  const [cx,cy,w,h]=f.camera;
  const whole=cx-w/2<=0 && cx+w/2>=700 && cy-h/2<=0 && cy+h/2>=600;
  return !whole && !f.windowExercise && !f.desktop && !f.practice;
}
const boxOf=f=>{const [cx,cy,w,h]=f.camera;return [cx-w/2,-cy-h/2,w,h];};
const placeOf=f=>f.point||f.camera;
// The whole canvas in the split view's units, so the work area can grow to fill it exactly.
function fullRect(){
  const r=canvas.getBoundingClientRect();
  if(!r.width||!r.height)return [0,0,494,221];
  const scale=Math.min(r.width/494,r.height/221), w=r.width/scale, h=r.height/scale;
  return [(494-w)/2,(221-h)/2,w,h];
}
// The crosshair stays where the last point of this view was placed.
function cursorPoint(index){
  const f=frames[index];
  if(f.point)return f.point;
  for(let j=index-1;j>=0&&frames[j].camera===f.camera;j--)if(frames[j].point)return frames[j].point;
  return [f.camera[0],f.camera[1]];
}
function setView(el,rect,box){
  if(rect){el.setAttribute('x',rect[0]);el.setAttribute('y',rect[1]);el.setAttribute('width',rect[2]);el.setAttribute('height',rect[3]);}
  el.setAttribute('viewBox',box.join(' '));
  el.querySelector('#cross > g')?.setAttribute('transform','scale('+box[3]/280+')');
}
function snapMark(kind) {
  const marks={
    mid:'M0 -8L8 6H-8Z',center:'M7 0a7 7 0 1 0-14 0a7 7 0 1 0 14 0',
    quadrant:'M0 -8L8 0 0 8 -8 0Z',intersection:'M-7 -7L7 7M-7 7L7 -7',
    geometric:'M0 -8V8M-8 0H8M-6 -6L6 6M6 -6L-6 6',
    perpendicular:'M-7 -7V7H7M-7 0H0V7',extension:'M-9 0H9',
    tangent:'M-8 -6H8M6 0a6 6 0 1 0-12 0a6 6 0 1 0 12 0',
    insertion:'M-8 -8H2V2H-8Z M-2 -2H8V8H-2Z',node:'M-6 -6L6 6M6 -6L-6 6M5 0a5 5 0 1 0-10 0a5 5 0 1 0 10 0'
  };
  return kind?'<path d="'+(marks[kind]||'M-6 -6H6V6H-6Z')+'" stroke="#80ff9c" stroke-width="2" fill="none"/>':'<rect x="-3" y="-3" width="6" height="6" fill="none" stroke="#e5f4ff"/>';
}
function gripLocations(s){
  if(s.type==='block')return [s.a||s.parts[0]?.a].filter(Boolean);
  if(s.type==='circle')return [s.c,...[[1,0],[-1,0],[0,1],[0,-1]].map(([x,y])=>[s.c[0]+x*s.r,s.c[1]+y*s.r])];
  if(s.type==='rect')return [s.a,s.b,[s.a[0],s.b[1]],[s.b[0],s.a[1]]];
  if(s.type==='line')return [s.a,mix(s.a,s.b,.5),s.b];
  return [s.a,s.b].filter(Boolean);
}
function drawingMarkup(index,move){
  const f=frames[index], T=move&&timing(f), prev=move&&frames[index-1];
  const selected=new Set(f.selected||[]);
  const ordinary=[],changed=[],fading=[];
  // From the step before: new lines are drawn, moved ends slide, removed parts fade, and a new selection lights at the click.
  const before=move&&!f.motion?prev:null;
  const earlier=new Map(before?before.scene.map(s=>[s.id,s]):[]);
  const present=new Set(f.scene.map(s=>s.id));
  const removed=before?before.scene.filter(s=>!present.has(s.id)):[];
  const ends=move?[cursorPoint(index-1),cursorPoint(index)]:null;
  for(const s of removed){
    const [color,width]=paint(s,before);
    fading.push('<g opacity="0"'+tw(T.action,T.action+FADE,fadeOut)+'>'+shape(s,color,width)+'</g>');
  }
  for(const s of f.scene){
    const [color,width,fresh]=paint(s,f);
    let element=shape(s,color,width);
    if(before){
      const old=earlier.get(s.id), [oldColor,oldWidth]=old?paint(old,before):[];
      const same=old&&(old===s||shape(old,'')===shape(s,''))&&oldColor===color&&oldWidth===width;
      if(f.stretchParts&&old?.c&&s.c&&(old.c[0]!==s.c[0]||old.c[1]!==s.c[1])){
        const dx=old.c[0]-s.c[0],dy=s.c[1]-old.c[1];
        element='<g'+tw(T.drawAt,T.drawEnd,(el,k)=>el.setAttribute('transform','translate('+lerp(dx,0,k)+' '+lerp(dy,0,k)+')'))+'>'+element+'</g>';
      }else if(!same)element=entering(s,old,element,T,removed,before,ends);
    }
    (fresh?changed:ordinary).push(element);
  }
  let moving=changed.join('');
  if(move&&f.motion){
    const m=f.motion, start=T.action, end=T.action+TRAVEL;
    if(m.type==='rotate'){
      moving='<g'+tw(start,end,(el,k)=>el.setAttribute('transform','rotate('+lerp(m.angle,0,k)+' '+pos(m.origin)+')'))+'>'+moving+'</g>';
    }else if(m.type==='align'){
      // Render the final geometry in its original pose, then align both reference points together.
      const dx=m.from[0]-m.to[0],dy=m.to[1]-m.from[1];
      moving='<g'+tw(start,end,(el,k)=>el.setAttribute('transform','translate('+lerp(dx,0,k)+' '+lerp(dy,0,k)+') rotate('+lerp(m.angle,0,k)+' '+pos(m.to)+')'))+'>'+moving+'</g>';
    }else if(m.type==='mirror'){
      moving='<g transform="translate('+pos(m.origin)+')"><g'+tw(start,end,(el,k)=>el.setAttribute('transform','scale('+lerp(-1,1,k)+' 1)'))+'><g transform="translate('+(-m.origin[0])+' '+m.origin[1]+')">'+moving+'</g></g></g>';
    }else if(m.type==='move'){
      const dx=m.from[0]-m.to[0], dy=m.to[1]-m.from[1];
      moving='<g'+tw(start,end,(el,k)=>el.setAttribute('transform','translate('+lerp(dx,0,k)+' '+lerp(dy,0,k)+')'))+'>'+moving+'</g>';
    }
  }
  let image=coordinateGuideMarkup(f.coordinateGuide)+fading.join('')+ordinary.join('')+moving;
  if(f.grips || f.gripPoints){
    const corners=new Set(f.gripPoints?f.gripPoints.map(pos):f.scene.filter(s=>selected.has(s.id)).flatMap(gripLocations).map(pos));
    for(const corner of corners)image+=svg('rect','transform="translate('+corner+')" x="-4" y="-4" width="8" height="8" fill="#538dff" stroke="#b4d5ff"');
  }
  if(f.hotGrip)image+=svg('rect','transform="translate('+pos(f.hotGrip)+')" x="-5" y="-5" width="10" height="10" fill="#ef5252" stroke="#ffd0c9"');
  // Guides and previews that are new in this step fade in.
  const appear=(key,markup)=>move&&JSON.stringify(prev[key])!==JSON.stringify(f[key])?'<g opacity="1"'+tw(0,TEXT,fadeIn)+'>'+markup+'</g>':markup;
  if(f.preview)image+=appear('preview','<g stroke-dasharray="4 2">'+f.preview.map(s=>shape(s,'#8de3cf')).join('')+'</g>');
  if(f.crossing){
    const [a,b]=f.crossing, crossing=a[0]>b[0], color=crossing?'#72efaa':'#6fbaff';
    image+=appear('crossing',svg('rect','x="'+Math.min(a[0],b[0])+'" y="'+(-Math.max(a[1],b[1]))+'" width="'+Math.abs(a[0]-b[0])+'" height="'+Math.abs(a[1]-b[1])+'" fill="'+color+'" fill-opacity=".16" stroke="'+color+'" stroke-dasharray="'+(crossing?'4 3':'none')+'" vector-effect="non-scaling-stroke"'));
  }
  if(f.guide)image+=appear('guide','<g stroke-dasharray="5 4" opacity=".85">'+shape(f.guide,'#99edce')+'</g>');
  const unit=f.camera[3]/280, p=cursorPoint(index);
  for(const point of f.trackingPoints||[])image+='<g transform="translate('+pos(point)+') scale('+unit+')"><path d="M-5 0H5M0 -5V5" stroke="#80ff9c" stroke-width="1.7"/></g>';
  if(f.hotPoint)image+='<rect transform="translate('+pos(f.hotPoint)+') scale('+unit+')" x="-5" y="-5" width="10" height="10" fill="#ff564f"/>';
  // Number the precise snap points without putting the labels over the cursor.
  for(const [i,point] of (f.pins||[]).entries()){
    if(!point)continue;
    const dx=i%2?23:-23,dy=i<2?19:-19;
    image+='<g transform="translate('+pos(point)+') scale('+unit+')" stroke="#ffce6a" fill="none"><circle r="6"/><path d="M0 0L'+dx+' '+dy+'"/><circle cx="'+dx+'" cy="'+dy+'" r="10" fill="#ffce6a"/><text x="'+dx+'" y="'+(dy+4)+'" text-anchor="middle" stroke="none" fill="#101c2a" font-size="13" font-weight="bold">'+(i+1)+'</text></g>';
  }
  let travel='';
  if(move){
    // The crosshair moves in drawing units, so a line being placed stays attached to it.
    const from=cursorPoint(index-1);
    if(pos(from)!==pos(p))travel=tw(0,T.pointer?TRAVEL:Math.max(T.action,400),(el,k)=>el.setAttribute('transform','translate('+pos(mix(from,p,k))+')'));
  }
  const cursor='<g id="cross" transform="translate('+pos(p)+')"'+travel+'><g transform="scale('+unit+')"><path d="M-13 0h10m6 0h10M0 -13v10m0 6v10" fill="none" stroke="#edf6ff" stroke-width="1"/>' + snapMark(f.snap)+(f.mouse==='left'&&f.point?'<circle r="9" fill="none" stroke="#ffd17c" stroke-width="1.5"/>':'')+'</g></g>';
  if(f.dynamicText){
    const focus=f.inputFocus==='dynamic';
    if(f.dynamicCoordinates){
      const values=String(f.dynamicText).split(',');
      image+='<g data-aim="dynamicInput" transform="translate('+pos(p)+') scale('+unit+') translate(12 28)" direction="ltr">'+values.map((value,i)=>
        '<g transform="translate('+(i*46)+' 0)"><rect width="40" height="24" fill="#dce8f4" stroke="'+(focus?'#ffd27b':'none')+'" stroke-width="2"/><text data-dynamic-coordinate="'+i+'" x="7" y="17" fill="#10283d" font-size="13">'+escapeText(value)+'</text></g>').join('')+'</g>';
    }else{
      const w=String(f.dynamicText).length*8+16;
      image+='<g transform="translate('+pos(p)+') scale('+unit+') translate('+(p[0]>f.camera[0]?-w-12:12)+' -38)" direction="ltr"><rect data-aim="dynamicInput" width="'+w+'" height="24" fill="#dce8f4" stroke="'+(focus?'#ffd27b':'none')+'" stroke-width="2"/><text data-dynamic-input-value x="7" y="17" fill="#10283d" font-size="13">'+escapeText(f.dynamicText)+'</text></g>';
    }
  }
  let gripMenu='';
  if(f.gripMenu){
    const rows=['Stretch','Continue Dimension','Baseline Dimension'];
    gripMenu='<g transform="translate('+pos(p)+') scale('+unit+') translate(10 -62)" font-family="Arial,sans-serif" font-size="13" text-anchor="start" direction="ltr">'+
      '<rect width="133" height="61" rx="2" fill="#e9edf2" stroke="#4b6276"/>'+
      rows.map((row,i)=>(i===1?'<rect data-aim="gripContinue" x="2" y="21" width="129" height="19" fill="'+(f.target==='gripContinue'?'#a6cdee':'#dbe6f0')+'"/>':'')+
        '<text x="7" y="'+(15+i*19)+'" fill="#162634">'+row+'</text>').join('')+'</g>';
    gripMenu=appear('gripMenu',gripMenu);
  }
  // The teaching pointer aims at the final point while the crosshair travels.
  const pointAnchor=f.mouse?'<circle data-aim="drawing" cx="'+p[0]+'" cy="'+(-p[1])+'" r=".1" fill="none"/>':'';
  if(f.cut)image+=appear('cut',shape(f.cut,'#ffab5b',4));
  return image+cursor+gripMenu+pointAnchor;
}
// The split view. Between the whole apartment and a close-up, the work area grows or shrinks while the plan fades.
function splitView(index,drawing,move){
  const f=frames[index], prev=move&&frames[index-1], box=boxOf(f), here=split(f);
  const lead=move&&!here?prev:f, at=placeOf(lead);
  const walls=f.scene.filter(s=>s.type==='line' || s.type==='rect').map(s=>shape(s,'#d6e1eb',1)).join('');
  let ring='',area='',fade='',rect=here?SPLIT:fullRect();
  if(move){
    const was=split(prev), from=placeOf(prev), rectFrom=was?SPLIT:fullRect(), rectTo=rect, boxFrom=boxOf(prev);
    if(was&&here&&pos(from)!==pos(at))ring=tw(0,TRAVEL,(el,k)=>{const [x,y]=mix(from,at,k);el.setAttribute('cx',x);el.setAttribute('cy',-y);});
    area=tw(0,TRAVEL,(el,k)=>setView(el,mixAll(rectFrom,rectTo,k),mixAll(boxFrom,box,k)));
    if(was!==here)fade=tw(here?TRAVEL*.35:0,here?TRAVEL:TRAVEL*.65,here?fadeIn:fadeOut);
  }
  const locator=svg('circle','cx="'+at[0]+'" cy="'+(-at[1])+'" r="37" fill="none" stroke="#ffac61" stroke-width="3" vector-effect="non-scaling-stroke"'+ring);
  const plan=svg('svg','x="5" y="30" width="161" height="184" viewBox="-60 -660 820 720"',walls+locator);
  const labels=svg('g','fill="#ffe4c6" font-size="15" text-anchor="middle" font-family="Arial" direction="rtl"',
    svg('text','x="85" y="21"','מיקום בדירה')+svg('text','x="337" y="21"',lead.cut?'הקטע לחיתוך':'אזור העבודה'));
  const closeup=svg('svg','data-closeup x="'+rect[0]+'" y="'+rect[1]+'" width="'+rect[2]+'" height="'+rect[3]+'" viewBox="'+box.join(' ')+'"'+area,drawing);
  const side='<g opacity="'+(here?1:0)+'"'+fade+'>'+svg('rect','x="2" y="4" width="166" height="211" rx="5" fill="#172937" stroke="#506777"')+plan+labels+'</g>';
  return closeup+side;
}
function mapMarkup(index,move){
  const frame=f=>{const [cx,cy,w,h]=f.camera;return w<560?[cx-w/2,-cy-h/2,w,h]:null;};
  const now=frame(frames[index]), then=move?frame(frames[index-1]):null;
  const rect=(r,extra='')=>'<rect x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[3]+'" rx="5" fill="#11857b" fill-opacity=".14" stroke="#12766c" stroke-width="1.5" stroke-dasharray="5 3"'+extra+'/>';
  if(!move||(!now&&!then))return now?rect(now):'';
  if(now&&then)return rect(now,pos(now)===pos(then)&&now[2]===then[2]&&now[3]===then[3]?'':tw(0,TRAVEL,(el,k)=>{
    const [x,y,w,h]=mixAll(then,now,k);
    el.setAttribute('x',x);el.setAttribute('y',y);el.setAttribute('width',w);el.setAttribute('height',h);
  }));
  return now?rect(now,' opacity="1"'+tw(0,TRAVEL,fadeIn)):rect(then,' opacity="0"'+tw(0,TRAVEL,fadeOut));
}
// The step on screen: its frame, whether it moves in from the step before, and the tweens of the current layout.
let step=null;
// Dialogs float over the same AutoCAD workstation used by the earlier commands.
// The detail strip crops a second copy of the active control, never the pointer target.
function workshopScreen(f,moving){
  step.layout=moving?'moving':'still';
  if(step.screen)return;
  const {body,view,overlay:o}=f.workshop,host=canvas.closest('.software');
  document.body.classList.add('workshop');
  if(!host.querySelector('.ws-taskbar'))host.insertAdjacentHTML('beforeend',screenSVG([0,0,1365,36],taskbar(),'class="ws-taskbar" aria-hidden="true"'));
  host.querySelector('.ws-window')?.remove();
  document.querySelector('.ws-detail')?.remove();
  host.classList.toggle('ws-full',o?.kind==='full');
  host.classList.toggle('ws-modal',!!o);
  canvas.setAttribute('viewBox',view.join(' '));
  canvas.innerHTML=body;
  if(o){
    const layer=document.createElement('div');
    layer.className='ws-window ws-'+o.kind;
    layer.innerHTML=screenSVG(o.view,o.body);
    host.append(layer);
    if(o.body.includes('data-ws-target')){
      const detail=document.createElement('div');
      detail.className='ws-detail';detail.dir='ltr';detail.setAttribute('aria-hidden','true');
      detail.innerHTML=screenSVG(o.close,o.body.replace('data-ws-target','data-detail-pin').replaceAll('id="wall"','id="wall-detail"').replaceAll('url(#wall)','url(#wall-detail)'));
      host.parentNode.after(detail);
    }
  }
  step.screen=true;
  step.rubber=canvas.querySelector('[data-rubber]');
  step.guides=canvas.querySelector('[data-board-guides]');
  step.untilAction=canvas.querySelector('[data-ws-until-action]');
  step.old=[...canvas.querySelectorAll('[data-ws-old]')];
  step.growing=[...canvas.querySelectorAll('[data-ws-grow]')].map(el=>[el,el.getTotalLength()]);
  step.reveal=[...canvas.querySelectorAll('[data-ws-add]')];
  step.writing=[...document.querySelectorAll('.work [data-ws-type]')].map(el=>[el,el.textContent]);
}
function render(moving){
  const {index}=step, f=frames[index], prev=moving&&frames[index-1];
  if(f.workshop)return workshopScreen(f,moving);
  pending=[];
  const drawing=drawingMarkup(index,moving);
  const here=split(f), box=boxOf(f);
  let camera=null;
  if(moving&&!here&&!split(prev)){
    canvas.setAttribute('viewBox',box.join(' '));
    canvas.innerHTML=drawing;
    const from=boxOf(prev);
    camera={el:canvas,start:0,end:TRAVEL,ease:true,apply:(el,k)=>setView(el,null,mixAll(from,box,k))};
  }else if(moving||here){
    canvas.setAttribute('viewBox','0 0 494 221');
    canvas.innerHTML=splitView(index,drawing,moving);
  }else{
    canvas.setAttribute('viewBox',box.join(' '));
    canvas.innerHTML=drawing;
  }
  // The drawing is replaced for moving/still layouts; typing must follow its current text node.
  if(f.inputFocus==='dynamic'&&f.typed){
    step.typed=canvas.querySelector('[data-dynamic-input-value]');
    step.coordinates=[...canvas.querySelectorAll('[data-dynamic-coordinate]')];
  }
  if(targetSketch){
    targetSketch(map,command.goal??command.points,f,command.bounds);
    const small=find('edgePreview');
    small.setAttribute('viewBox',map.getAttribute('viewBox'));
    small.innerHTML=map.innerHTML;
  }
  else if(f.studyGoal){
    const [cx,cy,w,h]=f.studyGoal.camera;
    map.setAttribute('viewBox',[cx-w/2,-cy-h/2,w,h].join(' '));
    map.innerHTML=f.studyGoal.scene.map(g=>shape(g,'#435972',1.5)).join('');
  }else{
    map.setAttribute('viewBox','-120 -720 1160 840');
    map.innerHTML=goal+mapMarkup(index,moving);
  }
  step.tweens=[...bind(canvas),...bind(map),...(camera?[camera]:[])];
  step.layout=moving?'moving':'still';
}
function applyTween(t,ms){
  const k=within(ms,t.start,t.end);
  if(t.k===k)return;
  t.k=k;t.apply(t.el,t.ease?smooth(k):k,ms);
}
// The ribbon close-up on phones: the group that is left fades out over the one that is chosen.
function ribbonFade(index,moving){
  const detail=find('cadRibbon').querySelector('.cad-ribbon-detail');
  const area=detail.getBoundingClientRect(), rail=detail.parentElement.getBoundingClientRect();
  const old=!detail.hidden&&area.width?detail.cloneNode(true):null;
  ribbon(frames[index]);
  detail.style.removeProperty('opacity');
  if(moving&&!old&&!detail.hidden)return {el:detail,start:0,end:TEXT,ease:true,apply:(el,k)=>{el.style.opacity=k<1?k:'';}};
  if(!moving||!old||old.innerHTML===detail.innerHTML)return null;
  old.classList.add('ribbon-ghost');old.setAttribute('aria-hidden','true');old.removeAttribute('hidden');
  Object.assign(old.style,{left:area.left-rail.left+'px',top:area.top-rail.top+'px',width:area.width+'px',height:area.height+'px'});
  detail.parentElement.append(old);
  return {el:old,start:0,end:TEXT,ease:true,apply:(el,k)=>{el.style.opacity=1-k;if(k>=1)el.remove();}};
}
const commandText=find('command').querySelector('span');
export function display(index,animate) {
  const f=frames[index], moving=Boolean(animate&&index>0), prev=moving?frames[index-1]:null;
  find('cadRibbon').querySelectorAll('.ribbon-ghost').forEach(g=>g.remove());
  const extra=[];
  if(moving){ribbon(prev);}
  const ghost=ribbonFade(index,moving);
  if(ghost)extra.push(ghost);
  updateStatus(f);
  canvas.parentElement.classList.toggle('no-grid',f.grid===false||!!f.layout);
  find('command').parentElement.hidden=Boolean(f.hideCommand);
  find('command').classList.toggle('input-focus',f.inputFocus==='command');
  const newTab=command?.id==='new'&&f.documentName!==sourceName;
  const twoTabs=f.templateOpen||newTab;
  const secondName=newTab?f.documentName:templateName;
  find('sourceTab').textContent=twoTabs?sourceName:(f.documentName||sourceName)+(f.modified?'*':'');
  find('templateTab').hidden=!twoTabs;
  find('templateTab').textContent=secondName;
  for(const [id,name] of [['sourceTab',sourceName],['templateTab',secondName]]){
    const tab=find(id);
    const current=f.documentName===name||(id==='sourceTab'&&!twoTabs);
    tab.classList.toggle('current-file',!!current);
    if(current)tab.setAttribute('aria-current','true');
    else tab.removeAttribute('aria-current');
  }
  step={index,moving,time:timing(f),layout:'',tweens:[],extra,closing:null};
  render(false);
  panel(f,index);
  if(moving){
    const was=menuOf(prev), now=menuOf(f), pop=find('pop');
    // A menu that opens unfolds; one that closes fades away, except the block palette that resizes the drawing.
    if(now&&now!==was)extra.push({el:pop,start:0,end:TEXT,ease:true,apply:(el,k)=>{
      el.style.opacity=k<1?k:'';el.style.translate=k<1?'0 '+(-6*(1-k))+'px':'';
    }});
    else if(!now&&was&&!['doors','windows','from'].includes(was))step.closing={start:0,end:TEXT,shown:false};
  }
  canvas.setAttribute('aria-label',f.section+' — '+f.title);
  commandText.textContent=f.prompt+' ';
  if(f.option){
    const at=f.prompt.toLowerCase().indexOf(f.option.toLowerCase());
    if(at>=0){
      const mark=document.createElement('mark');
      mark.dataset.aim='promptOption';
      mark.textContent=f.prompt.slice(at,at+f.option.length);
      commandText.replaceChildren(f.prompt.slice(0,at),mark,f.prompt.slice(at+f.option.length)+' ');
    }
  }
  if(f.saveDialog==='type')step.typed=find('pop').querySelector('[data-save-name]');
  if(f.typed&&f.inputFocus!=='dynamic'){step.typed=document.createElement('em');commandText.append(step.typed);step.typed.textContent=f.typed;}
  const detail=f.camera[2]<560;
  find('mapNote').textContent=f.studyGoal?'משווים לתוצאה בסוף התרגיל. במסך העבודה רואים רק את מה שכבר בוצע ואת התצוגה המקדימה.':command?.goal?'כאן רואים את התוצאה הסופית. במסך העבודה התוספת האחרונה מודגשת בירוק. קו מקווקו מציג את הפעולה לפני האישור.':targetSketch?'זהו השרטוט הגמור להשוואה. במסך המחשב הקטע המקווקו זמני והקטע הירוק הרציף כבר אושר.':detail?'המסגרת הירוקה מראה איזה אזור בדירה מוגדל כרגע על המסך.':'כך תיראה החלוקה בסוף הבנייה. במסך המחשב רואים מה כבר שורטט.';
}
// The picture at a time inside the current step, in milliseconds at the normal speed.
export function progress(ms) {
  if(!step)return;
  const moving=step.moving&&ms<step.time.end;
  if((moving?'moving':'still')!==step.layout)render(moving);
  if(step.screen){
    for(const [el,length] of step.growing){
      const fraction=within(ms,step.time.action,step.time.action+620);
      el.style.strokeDasharray=length+' '+length;
      el.style.strokeDashoffset=String((1-fraction)*length);
    }
    const f=frames[step.index],ws=f.workshop,acted=ms>=step.time.action;
    if(ws.after!==undefined && step.acted!==acted){
      step.acted=acted;
      commandText.textContent=(acted?ws.after:f.prompt)+' ';
      if(!acted&&step.typed)commandText.append(step.typed);
    }
    if(step.rubber){
      // The temporary outline follows the pointer. Only the endpoint click commits it.
      const k=smooth(within(ms,0,step.time.action)),[x,y]=ws.origin;
      const pin=step.guides.querySelector('[data-ws-target]');
      const dx=(+pin.getAttribute('cx')-x)*k,dy=(+pin.getAttribute('cy')-y)*k;
      step.rubber.setAttribute('visibility',acted?'hidden':'visible');
      const window=step.guides.querySelector('[data-selection]');
      if(window){
        window.setAttribute('x',x+Math.min(0,dx));window.setAttribute('y',y+Math.min(0,dy));
        window.setAttribute('width',Math.abs(dx));window.setAttribute('height',Math.abs(dy));
      }
      const d=ws.op==='rectangle'?'h'+dx+'v'+dy+'h'+(-dx)+'Z':'l'+dx+' '+dy;
      step.rubber.querySelector('path').setAttribute('d',window?'':'M'+x+' '+y+d);
      const circle=step.rubber.querySelector('circle');
      if(circle){
        circle.setAttribute('cx',x);circle.setAttribute('cy',y);
        circle.setAttribute('r',Math.hypot(dx,dy));
      }
    }
    if(step.guides&&ws.op==='text')step.guides.style.opacity=acted?'0':'1';
    if(step.guides&&ws.added.length&&f.mouse)step.guides.style.opacity=String(1-.85*within(ms,step.time.action+300,step.time.action+700));
    if(step.untilAction)step.untilAction.style.display=acted?'none':'';
    for(const el of step.old)el.style.display=ms>0?'none':'';
    for(const el of step.reveal)el.style.opacity=String(ws.op==='edit'?Number(ms>0):ws.origin||ws.op==='text'?Number(acted):within(ms,step.time.action,step.time.action+450));
    const n=Math.floor(ms/(step.time.perKey||1));
    for(const [el,text] of step.writing)if(el.isConnected&&el.textContent!==text.slice(0,n))el.textContent=text.slice(0,n);
  }
  if(moving)for(const t of step.tweens)applyTween(t,ms);
  for(const t of step.extra)if(t.el.isConnected)applyTween(t,ms);
  const close=step.closing;
  if(close){
    const k=within(ms,close.start,close.end), pop=find('pop');
    if(k<1&&!close.shown){panel(frames[step.index-1],step.index-1);close.shown=true;}
    if(k>=1&&close.shown){panel(frames[step.index],step.index);close.shown=false;}
    if(close.shown)pop.style.opacity=1-smooth(k);
  }
  if(step.typed||step.coordinates?.length){
    const frame=frames[step.index];
    const text=frame.typed||frame.filename, shown=step.moving?text.slice(0,Math.ceil(text.length*within(ms,0,step.time.typing))):text;
    if(step.coordinates?.length){
      const values=shown.split(',');
      step.coordinates.forEach((node,i)=>{if(node.textContent!==(values[i]||''))node.textContent=values[i]||'';});
    }else if(step.typed.textContent!==shown)step.typed.textContent=shown;
  }
}
// A copy of the drawing as it is now, for the enlarged view.
export function drawingCopy(){
  const picture=canvas.cloneNode(true);
  picture.removeAttribute('id');
  picture.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
  picture.querySelectorAll('[data-tw]').forEach(n=>n.removeAttribute('data-tw'));
  return picture;
}

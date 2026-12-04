// World coordinates are in centimetres, with +Y pointing up. SVG text stays upright.
import {layerManager,layerMenu} from './layers.mjs?v=template2';
import {mountRibbon} from './ribbon.mjs?v=measure2';
import {updateStatus} from './status.mjs';
import {frames,doorNames,windowNames,sourceName,templateName} from './timeline.mjs?v=measure2';
const colors={wall:'#e1eaf0',window:'#ffcf76',door:'#7fceff',dim:'#c8a1e4'};
const miniColors={wall:'#263d51',window:'#ac6216',door:'#1075a3',dim:'#7d548e'};
const pos=p=>p[0]+' '+(-p[1]);
function svg(tag,attrs,body=''){return '<'+tag+' '+attrs+'>'+body+'</'+tag+'>';}
function shape(s,color,width=1.6) {
  const att='fill="none" vector-effect="non-scaling-stroke" stroke="'+color+'" stroke-width="'+width+'"';
  if(s.type==='dim')return dimension(s,color);
  if(s.type==='block')return s.parts.map(part=>shape(part,color,width)).join('');
  const {a,b}=s;
  if(s.type==='rect')return svg('rect','x="'+Math.min(a[0],b[0])+'" y="'+(-Math.max(a[1],b[1]))+'" width="'+Math.abs(b[0]-a[0])+'" height="'+Math.abs(b[1]-a[1])+'" '+att);
  if(s.type==='arc'){
    const radius=Math.hypot(a[0]-s.c[0],a[1]-s.c[1]);
    return svg('path','d="M'+pos(a)+' A'+radius+' '+radius+' 0 0 '+(s.cw?1:0)+' '+pos(b)+'" '+att);
  }
  return svg('path','d="M'+pos(a)+' L'+pos(b)+'" '+att);
}
function dimension(s,color) {
  const {a,b,at}=s,h=s.orientation==='h';
  const p=h?[a[0],at]:[at,a[1]], q=h?[b[0],at]:[at,b[1]];
  const distance=Math.abs(h?q[0]-p[0]:q[1]-p[1]);
  let lines='M'+pos(a)+' L'+pos(p)+' L'+pos(q)+' L'+pos(b);
  for(const pt of [p,q])lines+=' M'+(pt[0]-3)+' '+(-pt[1]+4)+' l6 -8';
  const x=(p[0]+q[0])/2-(h?0:5),y=-(p[1]+q[1])/2-(h?5:0);
  return svg('path','d="'+lines+'" fill="none" stroke="'+color+'" vector-effect="non-scaling-stroke" stroke-width="1"')+
    svg('text','x="'+x+'" y="'+y+'" transform="rotate('+(h?0:-90)+' '+x+' '+y+')" fill="'+color+'" font-family="Arial" font-size="'+(distance<=20?10:15)+'" text-anchor="middle" paint-order="stroke" stroke="#152331" stroke-width="2"',distance);
}
// Transitions between adjacent steps, in milliseconds at the default pace.
const MOVE=480, CAMERA=650, FADE=380, POPUP=200;
const easing='calcMode="spline" keyTimes="0;1" keySplines=".4 0 .2 1"';
function tween(attr,from,to,dur){
  return '<animate attributeName="'+attr+'" values="'+from+';'+to+'" dur="'+Math.round(dur)+'ms" begin="indefinite" fill="freeze" '+easing+'/>';
}
// The static attributes keep the final state, so a copy without the animations shows the finished step.
function animated(markup,animation){const end=markup.indexOf('>')+1;return markup.slice(0,end)+animation+markup.slice(end);}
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
// What remains of a trimmed or exploded shape lies on the shape it replaces: it stays in place while the cut part fades.
function remains(s,removed){
  const own=edges(s);
  if(!own.length)return false;
  const old=removed.flatMap(edges);
  return own.every(([a,b])=>old.some(segment=>onSegment(a,segment)&&onSegment(b,segment)));
}
function entering(s,old,element,{draw,removed,move,fade}){
  if(old){
    if(old.type==='line'&&s.type==='line'&&lineData(old)!==lineData(s))return animated(element,tween('d',lineData(old),lineData(s),move));
    return element;
  }
  if(remains(s,removed))return element;
  if(draw&&s.type==='line')return animated(element,tween('d','M'+pos(s.a)+' L'+pos(s.a),lineData(s),move));
  if(draw&&s.type==='rect'){
    const [a,b]=[s.a,s.b];
    return animated(element,tween('x',a[0],Math.min(a[0],b[0]),move)+tween('y',-a[1],-Math.max(a[1],b[1]),move)+
      tween('width',0,Math.abs(b[0]-a[0]),move)+tween('height',0,Math.abs(b[1]-a[1]),move));
  }
  return '<g>'+tween('opacity',0,1,fade)+element+'</g>';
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
  const settings=[['Insertion Point',true],['Scale',frame.requestScale],['Rotation',true],['Auto-Placement',true],['Repeat Placement',false],['Explode',false]];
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
  ['Endpoint','M2 14L14 2 M1 12h4v4H1z M12 1h4v4h-4z'],['Midpoint','M1 16L15 2 M6 7h5v5H6z'],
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
  return shortcuts+snaps.map(([name,path],i)=>'<div class="snap-row '+(choice===name?'chosen':'')+'"><i>'+(!temporary&&i<10?'✓':'')+'</i><svg viewBox="0 0 17 17" aria-hidden="true"><path d="'+path+'"/></svg>'+name+'</div>').join('')+(temporary?'<div class="snap-row">None</div>':'')+'<div class="snap-settings">'+(temporary?'Osnap Settings…':'Object Snap Settings…')+'</div>';
}
function utilitiesMenu(frame){
  const paths={Quick:'',Distance:'M3 6h20m-17-3L3 6l3 3m14-6 3 3-3 3',Radius:'M7 9a6 6 0 1 0 12 0a6 6 0 1 0-12 0m6 0-5-4',Angle:'M4 14V2m0 2q9 0 12 10',Area:'M3 14V2l18 12z',Volume:'M6 4c0-4 12-4 12 0s-12 4-12 0v9c0 4 12 4 12 0V4'};
  const icon=name=>'<svg viewBox="0 0 26 21" aria-hidden="true"><path d="'+paths[name]+'" fill="none" stroke="#e0ebf7"/><path d="M2 15h22v5H2z" fill="#eac486"/><path d="M5 15v3m3-3v2m3-2v3m3-3v2m3-2v3m3-3v2" stroke="#86704c"/></svg>';
  const header='<div class="measure-head"><div class="'+(frame.popup==='utilities'?'chosen':'')+'">'+icon('Quick')+'Measure ▾</div><small>▧<br>▣<br>▦</small></div>';
  if(frame.popup==='utilities')return header+'<div>◎ ID Point</div><div>✎ Point Style…</div><small>Utilities</small>';
  return header+Object.keys(paths).map(name=>'<div class="measure-row '+(name===frame.choice?'chosen':'')+'">'+icon(name)+name+'</div>').join('');
}
let shownMenu='';
function panel(frame,animate=false,durationScale=1) {
  const pop=find('pop'),choice=frame.choice;
  let menu=frame.popup;
  if(!menu && frame.target==='layer')menu='layers';
  if(!menu || (frame.mouse && frame.point && menu!=='from')){pop.hidden=true;shownMenu='';return;}
  const blocks=menu==='doors'||menu==='windows';
  const files=Object.hasOwn(fileLocations,menu);
  const utilities=menu==='utilities'||menu==='measure';
  const host=(utilities||menu==='manager'||menu==='layers'||menu==='insertMenu'||blocks)?find('cadRibbon').parentElement:canvas.parentElement;
  if(pop.parentElement!==host)host.append(pop);
  pop.className='cad-popup '+(utilities?'utilities-menu':menu==='insertMenu'?'insert-gallery':menu==='manager'?'layer-manager':menu==='layers'?'layer-menu':files?'file-picker':menu==='definition'?'block-definition':blocks?'block-palette':menu==='from'?'snap-menu temporary-snaps':menu==='osnap'?'snap-menu':menu==='styles'?'style-gallery':'');
  if(menu==='osnap'||menu==='from')pop.innerHTML=snapMenu(choice,menu==='from');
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
  // A menu that opens in this step unfolds; one that stays open only updates its choice.
  if(animate&&menu!==shownMenu)pop.animate([{opacity:0,translate:'0 -6px'},{opacity:1,translate:'0 0'}],{duration:POPUP*durationScale,easing:'ease-out'});
  shownMenu=menu;
  if(blocks)positionBlockGrid(pop,frame);
  if(menu==='insertMenu'||utilities)positionRibbonMenu();
  if(menu==='layers'){
    positionRibbonMenu();
    const item=pop.querySelector('.chosen');
    pop.scrollTop=item?Math.max(0,item.offsetTop-(pop.clientHeight-item.offsetHeight)/2):0;
  }
}
function positionRibbonMenu(){
  const menu=find('pop');
  const insert=menu.classList.contains('insert-gallery');
  const utilities=menu.classList.contains('utilities-menu');
  if(menu.hidden||(!utilities&&!insert&&!menu.classList.contains('layer-menu')))return;
  const host=menu.parentElement, bounds=host.getBoundingClientRect();
  const field=find('cadRibbon').querySelector('.cad-ribbon-overview [data-command="'+(utilities?'Utilities':insert?'Insert':'Layers')+'"]').getBoundingClientRect();
  host.style.setProperty('--layer-left',Math.max(0,Math.min(host.clientWidth-menu.offsetWidth,field.left-bounds.left-host.clientLeft))+'px');
  host.style.setProperty('--layer-top',(field.bottom-bounds.top-host.clientTop)+'px');
}
new ResizeObserver(positionRibbonMenu).observe(find('cadRibbon'));
const map=find('map'), canvas=find('canvas');
map.setAttribute('viewBox','-120 -720 1160 840');
const goal=frames.at(-1).scene.filter(s=>s.type!=='dim').map(s=>shape(s,miniColors[s.color],1)).join('');
// Show the same cut in apartment coordinates and in the detailed work area.
function cutViews(frame, drawing, cameraBox, from=null, dur=0){
  const [x,y]=frame.point||frame.camera;
  const walls=frame.scene.filter(s=>s.type==='line' || s.type==='rect')
    .map(s=>shape(s,'#d6e1eb',1)).join('');
  // The ring slides across the small plan together with the work area.
  const slide=from&&(from[0]!==x||from[1]!==y)?tween('cx',from[0],x,dur)+tween('cy',-from[1],-y,dur):'';
  const locator=svg('circle','cx="'+x+'" cy="'+(-y)+'" r="37" fill="none" stroke="#ffac61" stroke-width="3" vector-effect="non-scaling-stroke"',slide);
  const plan=svg('svg','x="5" y="30" width="161" height="184" viewBox="-60 -660 820 720"',walls+locator);
  const closeup=svg('svg','data-closeup x="181" y="28" width="310" height="190" viewBox="'+cameraBox+'"',drawing);
  const labels=svg('g','fill="#ffe4c6" font-size="15" text-anchor="middle" font-family="Arial" direction="rtl"',
    svg('text','x="85" y="21"','מיקום בדירה')+svg('text','x="337" y="21"',frame.cut?'הקטע לחיתוך':'אזור העבודה'));
  return svg('rect','x="2" y="4" width="166" height="211" rx="5" fill="#172937" stroke="#506777"')+plan+closeup+labels;
}
let lastPoint=null,lastIndex=-1,lastLocator=null,lastMap=null;
let typingTimer=0;
// The view box on screen, mid-glide included, and whether the split view with the small plan was shown.
let shownBox=null,shownSplit=null,cameraFrame=0;
const smooth=t=>t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2;
function glideCamera(target,from,to,dur){
  const cross=target.querySelector('#cross > g'), start=performance.now();
  // The first step runs before the next paint, so the final view is never shown ahead of the glide.
  const step=now=>{
    const t=Math.min(1,Math.max(0,(now-start)/dur)), k=smooth(t);
    shownBox=from.map((v,i)=>v+(to[i]-v)*k);
    target.setAttribute('viewBox',shownBox.join(' '));
    cross?.setAttribute('transform','scale('+shownBox[3]/280+')');
    if(t<1)cameraFrame=requestAnimationFrame(step);
  };
  cameraFrame=requestAnimationFrame(step);
}
// When the screen switches between the whole apartment and the split view, the old picture fades out over the new one.
function crossfade(dur){
  const outer=canvas.getBoundingClientRect(), area=canvas.parentElement.getBoundingClientRect();
  if(!outer.width)return;
  const ghost=canvas.cloneNode(true);
  for(const name of ['id','role','aria-label'])ghost.removeAttribute(name);
  ghost.setAttribute('aria-hidden','true');
  ghost.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
  ghost.querySelectorAll('animate,animateTransform').forEach(a=>a.remove());
  ghost.classList.add('canvas-ghost');
  Object.assign(ghost.style,{left:outer.left-area.left+'px',top:outer.top-area.top+'px',width:outer.width+'px',height:outer.height+'px'});
  canvas.after(ghost);
  const done=()=>ghost.remove();
  ghost.animate([{opacity:1},{opacity:0}],{duration:dur,easing:'ease-in-out',fill:'forwards'}).finished.then(done,done);
  canvas.animate([{opacity:0},{opacity:1}],{duration:dur,easing:'ease-in-out'});
}
export function display(index,animate,forward=false,durationScale=1) {
  const f=frames[index];ribbon(f);panel(f,animate,durationScale);updateStatus(f);
  find('templateTab').hidden=!f.templateOpen;
  for(const [id,name] of [['sourceTab',sourceName],['templateTab',templateName]]){
    const tab=find(id);
    tab.classList.toggle('current-file',f.documentName===name);
    if(f.documentName===name)tab.setAttribute('aria-current','true');
    else tab.removeAttribute('aria-current');
  }
  const [cx,cy,w,h]=f.camera;const cameraBox=[cx-w/2,-cy-h/2,w,h].join(' ');
  const wholeApartmentVisible=cx-w/2<=0 && cx+w/2>=700 && cy-h/2<=0 && cy+h/2>=600;
  const showLocator=!wholeApartmentVisible && !f.windowExercise && !f.desktop && !f.practice;
  const box=[cx-w/2,-cy-h/2,w,h], sameView=animate&&shownSplit===showLocator&&shownBox!==null;
  cancelAnimationFrame(cameraFrame);
  canvas.parentElement.querySelectorAll('.canvas-ghost').forEach(ghost=>ghost.remove());
  if(animate&&shownSplit!==null&&shownSplit!==showLocator)crossfade(FADE*durationScale);
  canvas.setAttribute('viewBox',showLocator?'0 0 494 221':cameraBox);
  const selected=new Set(f.selected||[]);
  const ordinary=[],changed=[],fading=[];
  // From the step shown before: new lines are drawn from their first point, moved ends slide and removed parts fade.
  const before=animate&&!f.motion&&lastIndex>=0?frames[lastIndex]:null;
  const earlier=new Map(before?before.scene.map(s=>[s.id,s]):[]);
  const present=new Set(f.scene.map(s=>s.id));
  const removed=before?before.scene.filter(s=>!present.has(s.id)):[];
  const timing={draw:forward,removed,move:MOVE*durationScale,fade:FADE*durationScale};
  for(const s of removed){
    const [color,width]=paint(s,before);
    fading.push('<g opacity="0">'+tween('opacity',1,0,timing.fade)+shape(s,color,width)+'</g>');
  }
  for(const s of f.scene){
    const [color,width,fresh]=paint(s,f);
    let element=shape(s,color,width);
    if(before&&earlier.get(s.id)!==s)element=entering(s,earlier.get(s.id),element,timing);
    (fresh?changed:ordinary).push(element);
  }
  let moving=changed.join('');
  if(forward&&animate&&f.motion){
    const m=f.motion;
    const anim=(type,from,to)=>'<animateTransform attributeName="transform" type="'+type+'" from="'+from+'" to="'+to+'" dur="'+(650*durationScale)+'ms" begin="indefinite"/>';
    if(m.type==='rotate'){
      moving='<g>'+anim('rotate',m.angle+' '+pos(m.origin),'0 '+pos(m.origin))+moving+'</g>';
    }else if(m.type==='mirror'){
      moving='<g transform="translate('+pos(m.origin)+')"><g>'+anim('scale','-1 1','1 1')+'<g transform="translate('+(-m.origin[0])+' '+m.origin[1]+')">'+moving+'</g></g></g>';
    }else if(m.type==='move'){
      moving='<g>'+anim('translate',(m.from[0]-m.to[0])+' '+(m.to[1]-m.from[1]),'0 0')+moving+'</g>';
    }
  }
  let image=fading.join('')+ordinary.join('')+moving;
  if(f.grips || f.gripPoints){
    const corners=new Set(f.gripPoints?f.gripPoints.map(pos):f.scene.filter(s=>selected.has(s.id)).flatMap(s=>[pos(s.a),pos(s.b)]));
    for(const corner of corners)image+=svg('rect','transform="translate('+corner+')" x="-4" y="-4" width="8" height="8" fill="#538dff" stroke="#b4d5ff"');
  }
  if(f.preview)image+='<g stroke-dasharray="4 2">'+f.preview.map(s=>shape(s,'#8de3cf')).join('')+'</g>';
  if(f.crossing){
    const [a,b]=f.crossing;
    image+=svg('rect','x="'+b[0]+'" y="'+(-a[1])+'" width="'+(a[0]-b[0])+'" height="'+(a[1]-b[1])+'" fill="#72efaa" fill-opacity=".16" stroke="#7ce6ab" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"');
  }
  if(f.guide)image+='<g stroke-dasharray="5 4" opacity=".85">'+shape(f.guide,'#99edce')+'</g>';
  const unit=h/280;
  // Retain the last drawing cursor from this view even when stepping back or jumping chapters.
  let p=f.point;
  if(!p){for(let j=index-1;j>=0&&frames[j].camera===f.camera;j--){if(frames[j].point){p=frames[j].point;break;}}}
  if(!p)p=[cx,cy];
  const cursor='<g id="cross" transform="translate('+pos(p)+')"><g transform="scale('+unit+')"><path d="M-13 0h10m6 0h10M0 -13v10m0 6v10" fill="none" stroke="#edf6ff" stroke-width="1"/><rect x="-3" y="-3" width="6" height="6" fill="none" stroke="'+(f.snap?'#80ff9c':'#e5f4ff')+'" stroke-width="'+(f.snap?2:1)+'"/>'+(f.mouse==='left'&&f.point?'<circle r="9" fill="none" stroke="#ffd17c" stroke-width="1.5"/>':'')+'</g></g>';
  // Keep the teaching pointer on the final click point while the CAD crosshair travels.
  let gripMenu='';
  if(f.gripMenu){
    const rows=['Stretch','Continue Dimension','Baseline Dimension'];
    gripMenu='<g transform="translate('+pos(p)+') scale('+unit+') translate(10 -62)" font-family="Arial,sans-serif" font-size="13" text-anchor="start" direction="ltr">'+
      '<rect width="133" height="61" rx="2" fill="#e9edf2" stroke="#4b6276"/>'+
      rows.map((row,i)=>(i===1?'<rect data-aim="gripContinue" x="2" y="21" width="129" height="19" fill="'+(f.target==='gripContinue'?'#a6cdee':'#dbe6f0')+'"/>':'')+
        '<text x="7" y="'+(15+i*19)+'" fill="#162634">'+row+'</text>').join('')+'</g>';
  }
  const pointAnchor=f.mouse?'<circle data-aim="drawing" cx="'+p[0]+'" cy="'+(-p[1])+'" r=".1" fill="none"/>':'';
  if(f.cut)image+=shape(f.cut,'#ffab5b',4);
  const drawing=image+cursor+gripMenu+pointAnchor;
  const locatorFrom=animate&&shownSplit===true&&showLocator?lastLocator:null;
  canvas.innerHTML=showLocator?cutViews(f,drawing,cameraBox,locatorFrom,CAMERA*durationScale):drawing;
  lastLocator=showLocator?f.point||f.camera:null;
  if(f.popup==='from'){
    const base=f.point||frames[index-1].point, origin=canvas.createSVGPoint();
    origin.x=base[0];origin.y=-base[1];
    const cursor=origin.matrixTransform(canvas.getScreenCTM()),area=canvas.parentElement.getBoundingClientRect();
    const menu=find('pop');
    menu.style.left=Math.max(0,Math.min(area.width-menu.offsetWidth,cursor.x-area.left+5))+'px';
    menu.style.top=Math.max(0,Math.min(area.height-menu.offsetHeight,cursor.y-area.top))+'px';
  }else{
    find('pop').style.removeProperty('left');find('pop').style.removeProperty('top');
  }
  canvas.querySelectorAll('animate,animateTransform').forEach(a=>a.beginElement());
  if(sameView&&lastPoint&&pos(lastPoint)!==pos(p)){
    // The crosshair moves in drawing units, so a line being drawn stays attached to it.
    const el=canvas.querySelector('#cross'), animation=document.createElementNS('http://www.w3.org/2000/svg','animateTransform');
    for(const [name,value] of [['attributeName','transform'],['type','translate'],['values',pos(lastPoint)+';'+pos(p)],['dur',Math.round(MOVE*durationScale)+'ms'],
      ['calcMode','spline'],['keyTimes','0;1'],['keySplines','.4 0 .2 1']])animation.setAttribute(name,value);
    el.append(animation);animation.beginElement();
  }
  const view=showLocator?canvas.querySelector('[data-closeup]'):canvas;
  if(sameView&&box.some((v,i)=>Math.abs(v-shownBox[i])>.01))glideCamera(view,shownBox,box,CAMERA*durationScale);
  else shownBox=box;
  shownSplit=showLocator;lastPoint=p;lastIndex=index;
  canvas.setAttribute('aria-label',f.section+' — '+f.title);
  const label=find('command').querySelector('span');label.textContent=f.prompt+' ';
  clearTimeout(typingTimer);
  if(f.typed){
    const em=document.createElement('em');label.append(em);
    if(!animate){em.textContent=f.typed;}else{
      let length=0;
      function typeNext(){em.textContent=f.typed.slice(0,++length);if(length<f.typed.length)typingTimer=setTimeout(typeNext,Math.min(180,1800/f.typed.length)*durationScale);}
      typeNext();
    }
  }
  const detail=w<560, frame=[cx-w/2,-cy-h/2,w,h];
  const glide=animate&&detail&&lastMap&&frame.some((v,i)=>v!==lastMap[i])?
    ['x','y','width','height'].map((name,i)=>tween(name,lastMap[i],frame[i],CAMERA*durationScale)).join(''):'';
  map.innerHTML=goal+(detail?'<rect x="'+frame[0]+'" y="'+frame[1]+'" width="'+w+'" height="'+h+'" rx="5" fill="#11857b" fill-opacity=".14" stroke="#12766c" stroke-width="1.5" stroke-dasharray="5 3">'+glide+'</rect>':'');
  map.querySelectorAll('animate').forEach(a=>a.beginElement());
  lastMap=detail?frame:null;
  find('mapNote').textContent=detail?'המסגרת הירוקה מראה איזה אזור בדירה מוגדל כרגע על המסך.':'כך תיראה החלוקה בסוף הבנייה. במסך המחשב רואים מה כבר שורטט.';
}

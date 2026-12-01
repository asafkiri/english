// World coordinates are in centimetres, with +Y pointing up. SVG text stays upright.
import {mountRibbon} from './ribbon.mjs';
import {updateStatus} from './status.mjs';
import {frames} from './timeline.mjs';
const colors={wall:'#e1eaf0',window:'#ffcf76',door:'#7fceff',dim:'#c8a1e4'};
const miniColors={wall:'#263d51',window:'#ac6216',door:'#1075a3',dim:'#7d548e'};
const pos=p=>p[0]+' '+(-p[1]);
function svg(tag,attrs,body=''){return '<'+tag+' '+attrs+'>'+body+'</'+tag+'>';}
function shape(s,color,width=1.6) {
  const att='fill="none" vector-effect="non-scaling-stroke" stroke="'+color+'" stroke-width="'+width+'"';
  if(s.type==='dim')return dimension(s,color);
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
const find=id=>document.getElementById(id);
const ribbon=mountRibbon(find('cadRibbon'));
const menus={new:['Select template','acadiso.dwt','Open'],osnap:['Object Snap','Endpoint','Midpoint','Center','Intersection'],arc:['Arc','3-Point','Start, Center, End'],layers:['Layers','0','Walls','Windows','Doors','dim'],
    block:['Block Definition','Name','Pick point','Select objects','Delete','OK'],insert:['Current Drawing','Insertion Point ✓','Scale 1 · Rotation 0°','DOOR90','DOOR80']};
function panel(frame) {
  const pop=find('pop'),choice=frame.choice;
  let menu=frame.popup;
  if(!menu&&choice)menu=choice==='Open'?'new':choice.startsWith('DOOR')?'insert':choice==='Start, Center, End'?'arc':['Walls','Windows','Doors','dim'].includes(choice)?'layers':'block';
  if(frame.tool==='Create'&&frame.prompt==='Block Definition')menu='block';
  if(!menu || (frame.mouse && frame.point)){pop.hidden=true;return;}
  pop.className=menu==='osnap'?'snap-menu':'';
  let [title,...items]=menus[menu];
  if(menu==='insert' && !frame.available80)items=items.filter(x=>x!=='DOOR80');
  pop.innerHTML='<b>'+title+'</b>'+items.map(item=>'<span class="'+(choice===item?'chosen':'')+'">'+item+(item==='Name'&&frame.typed?'　'+frame.typed:'')+'</span>').join('');
  pop.hidden=false;
}
const map=find('map'), canvas=find('canvas');
map.setAttribute('viewBox','-120 -720 1160 840');
const goal=frames.at(-1).scene.filter(s=>s.type!=='dim').map(s=>shape(s,miniColors[s.color],1)).join('');
let lastPoint=null,lastCamera=null;
let typingTimer=0;
export function display(index,animate,forward=false) {
  const f=frames[index];ribbon(f);panel(f);updateStatus(f);
  const [cx,cy,w,h]=f.camera;canvas.setAttribute('viewBox',[cx-w/2,-cy-h/2,w,h].join(' '));
  const selected=new Set(f.selected||[]), recent=new Set(f.recent||[]);
  const ordinary=[],changed=[];
  for(const s of f.scene){
    const fresh=recent.has(s.id), chosen=selected.has(s.id);
    const element=shape(s,chosen?'#ffcf70':fresh?'#83f7cd':colors[s.color],chosen||fresh?2.5:1.5);
    (fresh?changed:ordinary).push(element);
  }
  let moving=changed.join('');
  if(forward&&animate&&f.motion){
    const m=f.motion;
    const anim=(type,from,to)=>'<animateTransform attributeName="transform" type="'+type+'" from="'+from+'" to="'+to+'" dur="0.65s" begin="indefinite"/>';
    if(m.type==='rotate'){
      moving='<g>'+anim('rotate',m.angle+' '+pos(m.origin),'0 '+pos(m.origin))+moving+'</g>';
    }else if(m.type==='mirror'){
      moving='<g transform="translate('+pos(m.origin)+')"><g>'+anim('scale','-1 1','1 1')+'<g transform="translate('+(-m.origin[0])+' '+m.origin[1]+')">'+moving+'</g></g></g>';
    }else if(m.type==='move'){
      moving='<g>'+anim('translate',(m.from[0]-m.to[0])+' '+(m.to[1]-m.from[1]),'0 0')+moving+'</g>';
    }
  }
  let image=ordinary.join('')+moving;
  if(f.guide)image+='<g stroke-dasharray="5 4" opacity=".85">'+shape(f.guide,'#99edce')+'</g>';
  const unit=h/280;
  // Retain the last drawing cursor from this view even when stepping back or jumping chapters.
  let p=f.point;
  if(!p){for(let j=index-1;j>=0&&frames[j].camera===f.camera;j--){if(frames[j].point){p=frames[j].point;break;}}}
  if(!p)p=[cx,cy];
  const cursor='<g id="cross" transform="translate('+pos(p)+')"><g transform="scale('+unit+')"><path d="M-13 0h10m6 0h10M0 -13v10m0 6v10" fill="none" stroke="#edf6ff" stroke-width="1"/><rect x="-3" y="-3" width="6" height="6" fill="none" stroke="'+(f.snap?'#80ff9c':'#e5f4ff')+'" stroke-width="'+(f.snap?2:1)+'"/>'+(f.mouse==='left'&&f.point?'<circle r="9" fill="none" stroke="#ffd17c" stroke-width="1.5"/>':'')+'</g></g>';
  // Keep the teaching pointer on the final click point while the CAD crosshair travels.
  const pointAnchor=f.mouse?'<circle data-aim="drawing" cx="'+p[0]+'" cy="'+(-p[1])+'" r=".1" fill="none"/>':'';
  canvas.innerHTML=image+cursor+pointAnchor;
  canvas.querySelectorAll('animateTransform').forEach(a=>a.beginElement());
  if(animate&&lastPoint&&lastCamera===f.camera&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const el=canvas.querySelector('#cross'), animation=document.createElementNS('http://www.w3.org/2000/svg','animateTransform');
    animation.setAttribute('attributeName','transform');animation.setAttribute('type','translate');animation.setAttribute('from',pos(lastPoint));animation.setAttribute('to',pos(p));animation.setAttribute('dur','0.32s');el.append(animation);animation.beginElement();
  }
  lastPoint=p;lastCamera=f.camera;
  canvas.setAttribute('aria-label',f.section+' — '+f.title);
  const label=find('command').querySelector('span');label.textContent=f.prompt+' ';
  clearTimeout(typingTimer);
  if(f.typed){
    const em=document.createElement('em');label.append(em);
    if(!animate){em.textContent=f.typed;}else{
      let length=0;
      function typeNext(){em.textContent=f.typed.slice(0,++length);if(length<f.typed.length)typingTimer=setTimeout(typeNext,Math.min(180,1800/f.typed.length));}
      typeNext();
    }
  }
  const detail=w<560;
  map.innerHTML=goal+(detail?'<rect x="'+(cx-w/2)+'" y="'+(-cy-h/2)+'" width="'+w+'" height="'+h+'" rx="5" fill="#11857b" fill-opacity=".14" stroke="#12766c" stroke-width="1.5" stroke-dasharray="5 3"/>':'');
  find('mapNote').textContent=detail?(cx>720?'המסגרת הירוקה מראה את שטח העבודה לדלתות, מימין לדירה.':'המסגרת הירוקה מראה איזה אזור בדירה מוגדל כרגע על המסך.'):'כך תיראה החלוקה בסוף הבנייה. במסך המחשב רואים מה כבר שורטט.';
}

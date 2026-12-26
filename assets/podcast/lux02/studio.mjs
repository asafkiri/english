// One workbench throughout the lesson. Distances here are drawing units.
// Sample the same two broad, equal point sources on the horizontal workplane.
// No measured lux values are inferred from the illustration.
import {B,C,G,O,PG,V,W,box,dot,label,line,path,ramp,wave} from '../busbars/ink.mjs';

const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const layer=(a,s)=>a>0?'<g opacity="'+a+'">'+s+'</g>':'';
const move=(x,y,s,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>';
const oval=(x,y,a,b,color)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+color+'"/>';
const blend=(a,b,k)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')';
const stroke=(a,b,...style)=>line(...a,...b,...style);
const title=s=>label(360,32,s,28,C);
const note=s=>box(15,370,690,54,PG,12)+label(360,406,s,27,G);
const sources=[-72,72], height=155, edge=224, depth=32;
const light=(x,y)=>sources.reduce((sum,lx)=>sum+(1+((x-lx)**2+y*y)/height**2)**-1.5,0);
const peak=light(0,0);
const amount=(x,y)=>Math.min(1,light(x,y)/peak);

// Orthographic projection of the room. x follows the long side of the bench,
// y runs towards the viewer, and z is the height ABOVE the bench.
const yaw=-.12, tilt=1.2;
const c=Math.cos(yaw),s=Math.sin(yaw),d=Math.cos(tilt),h=Math.sin(tilt);
const xyz=(x,y,z=0)=>[360+x*c-y*s,256+(x*s+y*c)*d-z*h];
const polygon=(points,fill,edge='none',weight=1.6)=>path('M'+points.map(a=>xyz(...a)).join('L')+'Z',edge,weight,fill);
const onBench=svg=>'<g transform="matrix('+[c,s*d,-s,c*d,360,256].join(' ')+')">'+svg+'</g>';
const defs=`<defs>
  <linearGradient id="lx2-wall" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="#1d344b"/><stop offset="1" stop-color="#426071"/>
  </linearGradient>
  <linearGradient id="lx2-metal">
    <stop stop-color="#14283b"/><stop offset=".25" stop-color="#49718a"/>
    <stop offset=".46" stop-color="#2b5369"/><stop offset="1" stop-color="#14263a"/>
  </linearGradient>
  <linearGradient id="lx2-air" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="#ffdc78" stop-opacity=".64"/><stop offset="1" stop-color="#ffebad" stop-opacity=".045"/>
  </linearGradient>
  <radialGradient id="lx2-pool">
    <stop stop-color="#fffbd7"/><stop offset=".26" stop-color="#ffe2a6" stop-opacity=".9"/>
    <stop offset=".64" stop-color="#ffd279" stop-opacity=".5"/><stop offset="1" stop-color="#ffc871" stop-opacity="0"/>
  </radialGradient>
</defs>`;

// The unchanging equipment is built once, to keep seeking cheap on mobile.
function furniture() {
  const room=polygon([[-320,-130,155],[320,-130,155],[320,-130,-48],[-320,-130,-48]],'url(#lx2-wall)')+
    polygon([[320,-130,155],[320,130,155],[320,130,-48],[320,-130,-48]],'#567585')+
    polygon([[-320,-130,-48],[320,-130,-48],[320,130,-48],[-320,130,-48]],'#b6ccd3')+
    repeat(8,i=>stroke(xyz(320-80*i,-130,-48),xyz(320-80*i,130,-48),'#97b3bf',1.3))+
    stroke(xyz(-320,-130,155),xyz(320,-130,155),'#7294a7',5)+
    repeat(6,i=>stroke(xyz(-240+96*i,-130,155),xyz(-240+96*i,-130,-46),'#496679',1.2));
  const timber=[-255,255].map(x=>[-80,80].map(y=>
    stroke(xyz(x,y,-48),xyz(x,y,-8),C,16)+stroke(xyz(x-4,y,-44),xyz(x-4,y,-12),'#5b8194',4)
  ).join('')).join('')+
    polygon([[-290,105,0],[290,105,0],[290,105,-12],[-290,105,-12]],'#283e54')+
    polygon([[-290,-105,0],[-290,105,0],[-290,105,-12],[-290,-105,-12]],'#567689');
  const top=onBench(box(-290,-105,580,210,'#687b80',3)+
    '<svg x="-290" y="-105" width="580" height="210" viewBox="-290 -105 580 210" overflow="hidden">'+
    sources.map(x=>oval(x,0,203,203,'url(#lx2-pool)')).join('')+'</svg>'+
    layer(.15,repeat(5,i=>line(-289,-80+i*40,289,-80+i*40,C,2)))+
    box(-290,-105,580,210,'none',3,'#f6d493',3));
  return defs+room+timber+top;
}
const surroundings=furniture();

function pendant(x,y,k=1,color='#8db4c6') {
  return move(x,y,box(-13,-38,26,16,'url(#lx2-metal)',5)+
    path('M-43 -4Q-39 -26 -12 -29H12Q39 -26 43 -4Z','#90adbc',1.4,'url(#lx2-metal)')+
    path('M-31 -9Q-26 -21 -12 -23','#83adbf',2.5)+
    oval(0,-4,44,8,color)+oval(0,-3,41,7,C)+oval(0,0,36,5,'#fff4af')+
    oval(-1,-1,27,3,'#fffde4'),k);
}
function shaft(a,b,width,k=1) {
  const [x,y]=a,[X,Y]=b;
  return path('M'+[x-32*k,y]+'L'+[X-width,Y]+'Q'+[X,Y+width*.48]+' '+[X+width,Y]+'L'+[x+32*k,y]+'Z','none',0,'url(#lx2-air)');
}
function beam(a,b,t,color='#ffdb67',weight=3) {
  const u=(t/2.25)%1;
  return stroke(a,b,'#6d431e',weight+2)+stroke(a,b,color,weight)+
    dot(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,6,W,color,2);
}
function fixedLights(t,trace) {
  return sources.map((x,i)=>{
    const a=xyz(x,0,height);
    return shaft(a,xyz(x,0),119)+
      layer(trace?.1:.53,repeat(3,j=>beam([a[0]+(j-1)*19,a[1]],xyz(x+(j-1)*81,0),t+.61*j+.28*i,'#ffe69d',1)))+
      line(a[0],a[1]-46,a[0],a[1]-30,'#142637',4)+pendant(...a);
  }).join('');
}
function ruler(bright,close=false) {
  // Identical markings under both lighting conditions.
  const face=blend([72,87,95],[255,236,162],bright);
  return box(-60,-20,120,40,face,4,C,2.5)+
    repeat(21,i=>line(-54+5.4*i,-18,-54+5.4*i,i%5?-7:close?2:10,C,i%5?1:2))+
    (close?'':dot(0,13,3,V))+
    (close?repeat(5,i=>label(-54+27*i,16,i+1,10,C)):'');
}
function compare(scene,t) {
  const lens=(x,caption,level,focus)=>move(x,259,
    box(-152,-75,304,150,W,14,focus?'#159782':'#90a7b2',focus?5:2)+
    label(0,-37,caption,27,C)+move(0,19,ruler(level,true),2.12)+
    (focus?line(-114+228*wave(t,6),-24,-114+228*wave(t,6),62,G,4):''));
  return lens(193,'במרכז',amount(0,depth),scene!=='dark')+
    lens(527,'בקצה',amount(edge,depth),scene!=='bright');
}
const headings={
  desk:'שני גופי תאורה מעל שולחן אחד',move:'רק הסרגל זז',edge:'כמה אור מגיע לקצה?',
  bright:'אותן שנתות בשני מקומות',dark:'אותן שנתות בשני מקומות',compare:'אותן שנתות בשני מקומות',
  goal:'הארה על כל משטח העבודה',gap:'ומה קורה בקצה?',local:'הארה במקום אחד',
  point:'נקודת הבדיקה על הסרגל',path:'מסלול האור',ray:'קרן אחת פוגעת בסרגל',
  station:'אור ישיר ואור מוחזר',geometry:'הקרן, הגובה והמרחק האופקי',zero:'מהיכן מתחיל התהליך?',
  ruler:'בחזרה לקצה השולחן',zoom:'מבודדים את נקודת הבדיקה',relit:'גוף נוסף מאיר את הקצה',
  ticks:'כעת הסרגל מואר גם בקצה',room:'שולחן אחד, שתי בדיקות',
  final:'שולחן אחד, שתי בדיקות',last:'שולחן אחד, שתי בדיקות'
};
const notes={
  desk:'שימו לב לשנתות שעל הסרגל',move:'הגופים נשארים במקומם ודולקים',edge:'בקצה מגיע פחות אור לסרגל',
  goal:'בודקים את הממוצע על כל השטח',gap:'ממוצע טוב יכול להסתיר פינה חשוכה',
  local:'נבדוק כמה אור מגיע לסימון הסגול',point:'P מסמנת נקודה על משטח העבודה',
  path:'מהמנורה אל הסימון שעל הסרגל',ray:'הכיוון והמרחק תלויים במיקום הנקודה',
  station:'חלק מהאור מגיע דרך הקיר',geometry:'הגובה נמדד עד השולחן',zero:'נחזור אל מקור האנרגיה',
  ruler:'בודקים את ההארה בסימון הסגול',zoom:'עוקבים מהגוף אל הסימון הסגול',
  relit:'הגוף הנוסף משלים את האור החסר',ticks:'שני הגופים המקוריים עדיין דולקים',
  room:'ממוצע לשולחן ובדיקה נפרדת בקצה',final:'ממוצע לשולחן ובדיקה נפרדת בקצה',
  last:'בדיקה מקומית מתייחסת לנקודה אחת'
};

export function workshop(scene,p,t,closing=false) {
  const close=['bright','dark','compare'].includes(scene);
  const extras=['relit','ticks','room','final','last'].includes(scene);
  const extra=scene==='relit'?ramp(p,.08,.63):Number(extras);
  const trace=['path','ray','station','geometry','zero','zoom','ruler'].includes(scene);
  const shift=scene==='move'||(scene==='ruler'&&!closing)?ramp(p,.08,.76):Number(!['desk','goal','bright'].includes(scene));
  const x=shift*edge, a=xyz(72,0,height), b=xyz(x,depth), origin=xyz(72,0);
  const both=['goal','room','final','last'].includes(scene);
  let drawing=surroundings+fixedLights(t,trace);
  if(close)return title(headings[scene])+drawing+compare(scene,t)+note('רק כמות האור על הסרגל משתנה');
  if(extras) {
    const mobile=xyz(195,depth,106), support=xyz(273,depth+31);
    drawing+=stroke(support,[support[0],mobile[1]-34],C,9)+
      line(support[0],mobile[1]-34,mobile[0],mobile[1]-25,C,9)+
      oval(...support,21,8,C)+dot(support[0],mobile[1]-34,8,'#73b89d',C,3)+
      layer(extra,shaft(mobile,b,68,.69)+oval(...b,68,24,'url(#lx2-pool)')+beam(mobile,b,t,'#b6ffe4',4))+
      pendant(...mobile,.68,'#5df7bd');
  }
  if(both)drawing+=onBench(box(-289,-104,578,208,'none',3,'#8fffe2',6));
  if(trace)drawing+=beam(a,b,t);
  if(closing&&scene==='edge')drawing+=beam(a,b,t)+beam(xyz(-72,0,height),b,t,'#fff8bc');
  if(scene==='station') {
    const touch=xyz(320,depth,67);
    const u=t%3;
    drawing+=stroke(a,touch,'#9bfad7',3)+stroke(touch,b,'#9bfad7',3)+dot(...touch,7,W)+
      (u<2?beam(a,touch,u*1.125,'#99fce0'):beam(touch,b,(u-2)*2.25,'#99fce0'));
  }
  if(scene==='geometry')drawing+=stroke(a,origin,'#2544a0',5,'8 5')+
    stroke(origin,b,G,6)+dot(...origin,7,B,W,2)+
    label(a[0]-28,(a[1]+origin[1])/2,'h',33,W)+
    dot((origin[0]+b[0])/2,b[1]+45,21,G,W,2)+label((origin[0]+b[0])/2,b[1]+55,'ℓ',30,W);
  drawing+=onBench(move(x,depth,ruler(Math.min(1,amount(x,depth)+.7*extra))));
  if(!['desk','move','goal'].includes(scene)) {
    drawing+=dot(...b,13+5*wave(t,2.6),'none',W,2.8)+dot(...b,8,V,W,2.4)+
      line(b[0],b[1]+12,b[0],b[1]+47,V,4)+dot(b[0],b[1]+62,20,V,W,2)+label(b[0],b[1]+71,'P',26,W);
  }else if(scene!=='goal') {
    drawing+=line(b[0],b[1]+19,b[0],b[1]+52,V,4)+
      box(b[0]-53,b[1]+45,106,40,V,9)+label(b[0],b[1]+74,'סרגל',26,W);
  }
  const summary=closing&&scene==='edge'?'הקרניים מגיעות לקצה בזווית גדולה יותר':notes[scene];
  return title(headings[scene])+drawing+note(summary);
}

// Equal-area samples share the same scale. The horizontal mean is computed
// over all cells, not just the row visited by the marker.
const cols=23,rows=7,dx=28,dy=26;
const values=Array.from({length:cols},(_,i)=>Array.from({length:rows},(_,j)=>
  amount(580*((i+.5)/cols-.5),210*((j+.5)/rows-.5))));
const levels=values.map(col=>col.reduce((a,b)=>a+b,0)/rows);
const average=levels.reduce((a,b)=>a+b,0)/cols;
const cells=repeat(cols,i=>repeat(rows,j=>box(38+i*dx,64+j*dy,dx-.9,dy-.9,
  blend([35,68,94],[255,218,122],values[i][j]),2)));

export function illuminationMap(scene,t,p) {
  const mean=scene==='mean', u=scene==='scan'?ramp(p,.05,.82):0;
  const x=360+edge*(cols*dx/580)*u, y=155+depth*(rows*dy/210);
  const background=title('אותו שולחן במבט מלמעלה')+box(29,55,662,199,C,12)+cells;
  if(mean) {
    const k=ramp(p,.12,.72);
    return background+box(32,58,656,193,'none',10,G,4)+
      repeat(cols,i=>{
        const bar=88*(levels[i]*(1-k)+average*k);
        return box(38+i*dx,355-bar,dx-2,bar,G,2);
      })+line(36,355-88*average,684,355-88*average,O,3,'7 5')+
      note('מחלקים את כל השטף הפוגע בשטח השולחן');
  }
  const level=amount(edge*u,depth);
  return background+dot(x,y,13+6*wave(t,2.4),'none',W,3)+dot(x,y,10,V,W,3)+
    line(x,y-14,x,y-46,V,4)+dot(x,y-61,20,V,W,2)+label(x,y-52,'P',26,W)+
    label(360,294,'הארה מקומית',26,V)+box(112,312,496,25,'#e4ebf2',9)+box(112,312,496*level,25,V,9)+
    note(scene==='scan'?'ההארה יורדת בדרך מהמרכז לקצה':'צבע בהיר מסמן יותר אור על השטח');
}

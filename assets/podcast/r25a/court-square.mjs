// 97162, page 9. Unlike the circular field in 90624, B and the feed
// entrance are adjacent vertices. Each is half a diagonal from the pole.
import {arrow,bars,box,dim,dot,gold,lerp,line,mint,pale,path,sky,text} from './board.mjs';
import {draw as shared} from '../a25/q8.mjs?v=court8-refs';
import {trench as section} from '../a25/court-light.mjs';

const ink='#0e2235',ground='#153d3e',slate='#18374f',dash='stroke-dasharray="9 9"';
const has=(id,words)=>words.split(' ').includes(id);
const pulse=(x,y,c,t,r=18)=>`<circle cx="${x}" cy="${y}" r="${r+3*Math.sin(3*t)}" stroke="${c}" stroke-width="4" fill="none"/>`;
function square(x,y,r,v=r,fill=ground,c=mint,w=4){
 return `<path d="M${x-r} ${y}L${x} ${y-v}L${x+r} ${y}L${x} ${y+v}Z" stroke-linejoin="round" stroke="${c}" fill="${fill}" stroke-width="${w}"/>`;
}
const lamps=[[-1,-1],[1,-1],[1,1],[-1,1]];

// Only the half-diagonal from the pole to B is given explicitly. The
// right-angle turn shows why that same length appears in the cable run.
function route(t,id){
 const first=has(id,'panel path90'),equal=id==='equal',total=has(id,'length extra distance');
 const x=501,y=224,r=172,b=x-r,n=y-r,k=lerp(t,.35,2.25);
 let s=square(x,y,r)
  +path(`M164 ${n}H${x}V${y}`,dim,7)
  +box(11,18,153,68,slate,sky)+text(87,63,'לוח הזנה',pale,28)
  +arrow(164,n,x-3,n,sky,first?t:60,0,7)+text(318,31,'90 m',sky,29)
  +text(134,143,equal?'חצאי אלכסונים':'תוואי הכבל',pale,31)
  +text(134,185,equal?'שווים באורכם':'מבט על סכמטי',mint,29)
  +line(b,y,x,y,gold,4,dash)+dot(b,y,gold)+text(b-32,y+11,'B',gold,32)
  +text(x-r/2+9,y+46,'10 m',gold,30)
  +text(x+50,n+123,first||equal?'?':'10 m',mint,30);
 if(equal){
  const a=Math.PI/2*k;
  s+=path(`M${b} ${y}A${r} ${r} 0 0 1 ${x} ${n}`,dim,3,dash)
   +arrow(x,y,x-r*Math.cos(a),y-r*Math.sin(a),mint,60,0,7);
 }else if(!first){
  s+=arrow(x,n,x,y-25,mint,id==='path10'?t:60,0,8);
 }
 for(const [dx,dy] of lamps)s+=dot(x+dx*11,y+dy*11,gold,9);
 if(total||id==='route'){
  // Follow the surveyed path once. The plan, like the scan, is schematic.
  const u=164+(x-164)*lerp(t,0,1.55),v=n+r*lerp(t,1.55,1.1);
  s+=pulse(u,v,pale,t,11+18*lerp(t,2.43,.42));
 }
 s+=text(x,y+90,'מרכז',pale,28);
 const value=total?'90 + 10 = 100 m':first||equal?'90 m + ?':'90 m + 10 m';
 return s+box(10,295,307,111,slate,total?mint:dim)
  +text(164,337,'אורך באדמה',pale,28)+text(164,382,value,mint,32);
}

// A separate, optional check. The vertical extension is not part of
// the length measured in plan. The segment lengths are schematic.
function rise(t){
 let s=box(10,286,700,49,'#4b4031','none',5)+line(10,286,710,286,mint,4)
  +line(506,286,506,74,dim,21)+box(416,31,180,45,slate,dim);
 for(let i=0;i<4;i++)s+=box(427+i*42,42,32,22,gold,'none',5);
 return s+box(32,178,135,103,slate,sky)+text(99,239,'לוח',sky,33)
  +path('M99 281V310H506V76',dim,7)
  +arrow(99,310,506,310,sky,t,0,7)+arrow(506,310,506,80,gold,t,1.15,6)
  +text(260,72,'בדיקה נוספת',pale,32)+text(251,128,'כוללים גם את העלייה',gold,28)
  +text(296,231,'תוואי באדמה',sky,28)+text(296,270,'100 m',sky,32)
  +text(612,161,'גובה',pale,29)+text(612,205,'≈ 6.31 m',gold,30)
  +box(12,349,696,70,slate)+text(360,395,'100 m + h ≈ 106.31 m',pale,32);
}

// Rotate around the diagonal through B. Keep the vertical-to-horizontal
// scale of the final triangle consistent with the side view in court-light.
export function plan(t,id){
 if(id==='rise')return rise(t);
 if(has(id,'panel path90 equal path10 route length extra distance'))return route(t,id);
 const pole=id==='pole',whole=id==='average',tilt=id==='turn',summary=id==='summary';
 const a=tilt?Math.PI/2*lerp(t,.4,3):0;
 const x=494,r=185,b=x-r,y=213+83*Math.sin(a);
 let s=square(x,y,r,Math.max(1,r*Math.cos(a)));
 if(pole){
  for(const [j,[dx,dy]] of lamps.entries()){
   const c=t<j*.47?dim:gold;
   s+=dot(x+dx*33,y+dy*33,c,27)+text(x+dx*33,y+dy*33+11,j+1,ink,31);
  }
  s+=pulse(x,y,gold,t,89);
 }else if(whole){
  const w=180*lerp(t,0,2.2);
  s+=square(x,y,w,w,'#ffcf7326',gold)
   +pulse(x,y,sky,t)+dot(x,y,sky)+text(x,y+75,'מרכז',sky,29);
 }else{
  s+=line(b,y,x,y,dim,4,dash)+arrow(x,y,b+9,y,mint,tilt?60:t)
   +text(b-36,y+11,'B',gold,31)+dot(b,y,gold,9)+pulse(b,y,gold,t);
  if(tilt){
   const h=Math.sqrt(4*5000/(2*Math.PI*80)),z=y-r*h/10*Math.sin(a);
   s+=line(x,y,x,z,sky,9)+line(x,z,b,y,gold,4,dash)+dot(x,z,gold,10);
   if(a>1.45)s+=path(`M${x-23} ${y}v-23h23`,pale,3)+text(x+32,z+65,'h',sky,34);
  }
  const labelY=tilt?y+42+138*Math.cos(a):y-19;
  s+=dot(x,y,sky,9)
   +text(x-r/2,labelY,'10 m',mint,31)
   +text(x+(tilt?76:0),tilt?labelY:y+55,'מרכז',sky,29);
 }
 s+=text(133,68,tilt&&a>1.2?'מבט מהצד':'מבט על',pale,35);
 if(id==='trap'){
  s+=line(17,272,199,272,mint,6)+line(199,272,199,157,sky,7)
   +line(17,272,199,157,gold,4,dash)+dot(199,157,gold)
   +path('M176 272v-23h23',pale,3)+text(226,219,'h',sky,33)
   +text(120,315,'10 m',mint,31)+text(132,382,'הגובה אנכי',sky,30);
 }else if(summary){
  s+=text(131,152,'במרכז',sky,30)+text(131,198,'80 lx',sky,36)
   +text(131,287,'בקודקוד',gold,30)+text(131,333,'12.15 lx',gold,36);
 }else{
  const labels=pole?['ארבע נורות','על עמוד אחד']:whole?['הארה ממוצעת','על כל השטח']:tilt?['חתך לאורך','האלכסון']:['חצי אלכסון','מרחק אופקי'];
  s+=text(132,171,labels[0],pale,31)+text(132,219,labels[1],pole?gold:mint,29);
 }
 return s;
}

// The two papers share the single-phase load, soil and protection data.
// Reuse only the matching drawings, never the timestamps or scan marks.
export function trench(t,id){
 return section(t,id==='measure'?'reg':id==='depth'?'minimum':id);
}
export function loop(t,id){
 return shared(id==='trip'?'trip':'estimate',t,[]);
}
// Keep the printed order of all five columns of table 3 (p. 381).
// Emphasise the reference value, independently of the temperature factor.
export function table(t,id){
 if(!has(id,'soilTable thermal'))return shared(id,t,[]);
 const factors=['0.96',id==='soilTable'?'?':'1.00','1.05','1.10','1.18'];
 let s=text(360,55,'טבלה 3 · התנגדות תרמית סגולית של הקרקע',pale,31)
  +box(546,109,160,95,slate,sky,7)+text(626,168,'K·m/W',sky,31)
  +box(546,207,160,96,slate,sky,7)+text(626,266,'מקדם',sky,29);
 for(const [j,v] of ['3.0','2.5','2.0','1.5','1.0'].entries()){
  const x=13+106.5*j,c=j===1?gold:dim,fg=j===1?gold:pale;
  s+=box(x,109,105,95,slate,c,7)+text(x+52,168,v,fg,31)
   +box(x,207,105,96,j===1?'#433620':ink,c,7)+text(x+52,266,factors[j],fg,31);
 }
 return s+arrow(171.5,185,171.5,226,gold,t,0,6)
  +text(360,377,'תנאי הייחוס של טבלה 70.6',mint,31);
}
export function rating(t,id){
 if(id==='capOnly'){
  return bars([['מא״ז לדוגמה',6,'A',gold],['תקרת מבטח לחתך זה',10,'A',mint]],t,10)
   +text(360,367,'Cu   ·   1.5 mm²   ·   70 °C',sky,31);
 }
 if(has(id,'conditions overload product corrected cap second'))return shared(id,t,[]);
 const trip=has(id,'example breaker protection check'),limit=has(id,'protection check');
 const lines=[['זרם עבודה משוער',.87,'A',sky]];
 if(trip)lines.push(['מא״ז לדוגמה',6,'A',gold]);
 if(limit)lines.push(['זרם מותר מתוקן',17.4,'A',mint]);
 if(!trip)return bars(lines,t,1)+box(32,161,656,222,slate)
  +text(360,222,'לפי ההנחה בתרגיל',pale,31)+text(360,288,'cos φ = 1',gold,34)
  +text(360,349,'200 W   ·   230 V',mint,34);
 return bars(lines,t,limit?18:6.5);
}

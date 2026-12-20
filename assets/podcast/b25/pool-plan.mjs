import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

// One metre is 19 units in both directions. Use the stated dimensions, not
// distances measured on the exam scan. The origin is the centre of the pool.
const X=200, A=215, metre=19;
const left=X-4*metre, right=X+4*metre, top=A-8.5*metre, B=A+8.5*metre;
const north=top-2*metre, south=B+2*metre, east=right+4*metre;
const row=north+3.5*metre, last=south-3.5*metre, column=east-2*metre;
const lights=[row,A,last].flatMap(y=>[[X-6*metre,y],[column,y]]);
const ink='#0b2032', water='#164567', dashed='stroke-dasharray="6 7"';
const near=[3,4], far=[1,2,5,6], pair=[5,6], all=[1,2,3,4,5,6];

function badge(x,y,s,c,r=18){
 return dot(x,y,c,r)+text(x,y+8,s,ink,24);
}
function trace(t,x,y,u,v,c,delay=0){
 const k=lerp(t,delay,1.05);
 return !k?'':line(x,y,x+(u-x)*k,y+(v-y)*k,c,5);
}
// Ticks sit exactly on the two measured edges, including very short spans.
function measure(t,x,y,u,v,c){
 const dx=x===u?9:0,dy=y===v?9:0;
 return line(x-dx,y-dy,x+dx,y+dy,c,3)+line(u-dx,v-dy,u+dx,v+dy,c,3)+trace(t,x,y,u,v,c);
}
function legend(title,items){
 const h=318/items.length;
 return text(549,55,title,pale,30)+items.map(([label,value,c],i)=>{
  const y=82+i*h;
  return box(392,y,314,h-10,'#152d42')+line(696,y+13,696,y+h-23,c,5)
    +text(545,y+(h-10)*.39,label,pale,25)+text(545,y+(h-10)*.77,value,c,30);
 }).join('');
}
const horizontal=['לרוחב','x = 6 m',sky], vertical=['לאורך','y = 7 m',mint];
const atB=['לאורך','1.5 m',mint], long=['אורך הבריכה','17 m',pale];
const width=['רוחב הבריכה','8 m',sky], gap=['מהשפה לקיר','2 m',sky];
const setback=['מהקיר עד השורה','3.5 m',gold];
const halfWidth=['חצי רוחב','8 / 2 = 4 m',pale], rest=['מהשפה לטור','4 − 2 = 2 m',gold];
const centreToWall=['מהמרכז לקיר','8.5 + 2 = 10.5 m',sky];
const measured=['מדידה במרכז','200 lx',gold];
const indexB='<tspan baseline-shift="sub" font-size="70%">B</tspan>';
const both=[['שני הקרובים','3, 4',mint],['ארבעת הרחוקים','1, 2, 5, 6',gold]];
const twoB=['שני הקרובים','5, 6',gold];
const labels={
 intro:['מבט על',measured,['מקורות האור','שישה גופים',mint]],
 contrast:['מרחקים שונים',...both],
 safety:['סביב הבריכה',['בתוך האגן','מים',sky],['בין השפה לקיר','C',gold]],
 basin:['מידות האגן',width,long],
 lamps:['מבט על',['בתקרה','שישה גופים',gold],['מספרי הגופים','1 – 6',pale]],
 columns:['שני טורים',['טור שמאל','1, 3, 5',mint],['טור ימין','2, 4, 6',gold]],
 pointA:['מרכז הבריכה',['בגובה הרצפה','A',gold]],
 pointB:['השפה התחתונה',['באמצע השפה','B',gold]],
 pointC:['מחוץ לאגן',['בין השפה לקיר','C',gold],['גובה מעל הרצפה','0.8 m',mint]],
 schematic:['קריאת המידות',width,long,['מקור הנתונים','המידות הכתובות',gold]],
 total:['כל ששת הגופים',measured,['מספר התורמים','6',mint]],
 groups:['שתי קבוצות',...both],
 axes:['מבט על',['ציר הרוחב','x',sky],['ציר האורך','y',mint]],
 width:['ציר הרוחב',width],
 wallX:['ציר הרוחב',width,['מהשפה לקיר','4 m',mint]],
 lampX:['ציר הרוחב',width,['מהשפה לקיר','4 m',mint],['מהקיר לטור','2 m',gold]],
 xSetup:['מהמרכז לטור',halfWidth,rest,['לרוחב','x = ?',sky]],
 x:['מהמרכז לטור',halfWidth,rest,horizontal],
 length:['ציר האורך',long],
 wallY:['ציר האורך',long,gap],
 lampY:['ציר האורך',long,gap,setback],
 ySetup:['מהמרכז לשורה',long,centreToWall,['לאורך','y = ?',mint]],
 y:['מהמרכז לשורה',long,centreToWall,vertical],
 xy:['מבט על',horizontal,vertical],
 two:['מול המרכז',['גופי תאורה','3, 4',mint],['מרחק אופקי','d₁ = 6 m',sky]],
 four:['ארבעת הרחוקים',['גופי תאורה','1, 2, 5, 6',gold],horizontal,vertical],
 diagonal:['משפט פיתגורס',horizontal,vertical,['האלכסון','d₂ = ?',gold]],
 distance:['משפט פיתגורס',horizontal,vertical,['האלכסון','d₂ ≈ 9.21954 m',gold]],
 moveB:['נקודת המדידה',['ממרכז הבריכה','A',pale],['לאמצע השפה','B',gold]],
 pair:['על השפה',twoB,['יתר הגופים','מחוץ לחישוב',pale]],
 raysB:['המסלול לשפה',twoB,['נקודת המדידה','B',mint]],
 xB:['אותו ציר מרכזי',horizontal,['נקודת המדידה','B',gold]],
 wallB:['הקיר התחתון',setback,gap],
 offset:['הפרש המרחקים',setback,gap,atB],
 triB:['משפט פיתגורס',horizontal,atB,['האלכסון','d'+indexB+' = ?',gold]],
 db:['משפט פיתגורס',horizontal,atB,['האלכסון','d'+indexB+' ≈ 6.18466 m',gold]],
 summary:['שאלת מחשבה',twoB,['מה יקרה אם נוסיף','עוד ארבעה?',sky]],
 allB:['כל ששת הגופים',twoB,['תרומה נוספת','1, 2, 3, 4',sky]],
 recap:['לפי סעיף ג׳',twoB,['הארה חלקית','99.57 lx',mint]]
};

function plan(t,id){
 const [title,...items]=labels[id];
 const stage=id==='xSetup'?'x':id==='ySetup'?'y':id;
 const is=(...keys)=>keys.includes(stage);
 let art=box(2*X-east,north,2*(east-X),south-north,'#162e41',dim,3)
        +box(left,top,right-left,B-top,water,sky,2);
 const shore=is('pointC','safety');
 const below=is('moveB','pair','raysB','xB','wallB','offset','triB','db','summary','allB','recap');
 const central=is('intro','total','groups','contrast');
 const triangle=is('axes','xy','diagonal','distance','triB','db');
 const split=is('groups','contrast');
 let active=[],rays=[];
 if(central)active=rays=all;
 if(is('lamps','columns','schematic'))active=all;
 if(is('two'))active=rays=near;
 if(is('four'))active=rays=far;
 if(is('wallX','lampX','x'))active=[2,4,6];
 if(is('lampY','y'))active=[1,2];
 if(triangle)active=[below?6:2];
 if(below&&!triangle&&!is('moveB'))active=pair;
 if(is('raysB','summary','recap'))rays=pair;
 if(is('allB'))active=rays=all;

 if(shore){
  art+=box(left,north+1,72,top-north-2,'#5c4b2c',gold,3)
      +trace(t,left,top,left+72,top,gold)+text(left+36,north+28,'C',gold,27);
 }
 if(is('columns','lamps','lampX','x')){
  for(const [k,x] of [2*X-column,column].entries()){
   if(!k&&is('lampX','x'))continue;
   art+=trace(t,x,row,x,last,!k&&is('columns')?mint:gold,.25*k);
  }
 }
 for(const n of rays){
  const [x,y]=lights[n-1];
  const c=split&&near.includes(n)?mint:id==='allB'&&!pair.includes(n)?sky:gold;
  art+=trace(t,x,y,X,below?B:A,c,.13*rays.indexOf(n));
 }
 if(is('moveB','xB'))art+=arrow(X,A,X,B-19,mint,t,0,5);
 if(is('pointA','pointB')){
  const y=is('pointA')?A:B;
  art+=line(left,y,right,y,gold,3,dashed)+line(X,top,X,B,gold,3,dashed);
  art+='<circle cx="'+X+'" cy="'+y+'" r="'+(34-10*lerp(t))+'" fill="none" stroke="'+gold+'" stroke-width="3"/>';
 }
 if(is('width','wallX','lampX','basin','schematic')){
  art+=measure(t,left,131,right,131,sky);
  if(is('wallX','lampX'))art+=measure(t,right,131,east,131,mint);
  if(is('lampX'))art+=measure(t,east,174,column,174,gold);
 }
 if(is('x'))art+=measure(t,X,155,column,155,sky)+line(X,155,X,A,pale,2,dashed)
       +measure(t,X,120,right,120,pale)+measure(t,right,120,column,120,gold);
 if(is('basin','schematic','length','wallY','lampY','y')){
  art+=measure(t,25,top,25,B,pale)+line(25,top,left,top,pale,2,dashed)+line(25,B,left,B,pale,2,dashed);
  if(is('wallY','lampY','y'))art+=measure(t,149,top,149,north,sky);
  if(is('lampY','y'))art+=measure(t,346,north,346,row,gold)+line(column,row,346,row,gold,2,dashed);
  if(is('y'))art+=line(100,row,298,row,mint,3,dashed)+measure(t,X,A,X,row,mint)
      +text(245,163,id==='y'?'7 m':'y',mint,25);
 }
 if(is('wallB','offset')){
  art+=measure(t,346,south,346,last,gold)+line(column,last,346,last,gold,2,dashed)
      +measure(t,151,south,151,B,sky);
  if(is('offset'))art+=line(102,last,column,last,mint,2,dashed)+measure(t,248,last,248,B,mint);
 }
 if(is('xB'))art+=measure(t,X,last,column,last,sky);
 if(triangle){
  const origin=below?B:A, y=below?last:row;
  art+=measure(t,X,origin,X,y,mint)+measure(t,X,y,column,y,sky)
      +path('M200 '+(y+12)+' h12 v-12',pale,2);
  if(!is('axes','xy'))art+=trace(t,column,y,X,origin,gold,.45);
  if(!below)art+=text(251,44,'x',sky,25)+text(180,155,'y',mint,25);
 }
 art+=badge(X,A,'A',below||shore||is('pointB')?pale:gold);
 if(below&&triangle)art+=dot(X,B,gold,6)+text(X-16,B+28,'B',gold,26);
 else if(below||is('pointB'))art+=badge(X,B,'B',gold);
 lights.forEach(([x,y],i)=>{
  const n=i+1, on=active.includes(n);
  const c=split&&near.includes(n)||is('two')||is('columns')&&i%2===0?mint:
   is('allB')&&!pair.includes(n)?sky:gold;
  if(on)art+=dot(x,y,c,20+4*(1-lerp(t,i*.065,.65)));
  art+=badge(x,y,n,on?c:'#9aadc2',17);
 });
 return art+legend(title,items);
}

function section(t,id){
 const b=id==='sideB'||id==='ab', second=id==='far'||id==='alpha2';
 const heightOnly=id==='heightOnly', focusHeight=id==='height'||heightOnly;
 const solved=id==='alpha1'||id==='alpha2'||id==='ab';
 const d=b?Math.hypot(6,1.5):second?Math.hypot(6,7):6;
 const h=252, start=heightOnly?360:170, end=start+d*h/6, floor=336, y=floor-h;
 const c=focusHeight?gold:mint;
 let art=text(360,39,heightOnly?'גובה ההתקנה':b?'חתך מהצד • גופים 5 ו־6':
  second?'חתך מהצד • גופים 1, 2, 5 ו־6':'חתך מהצד • גופים 3 ו־4',pale,29)
  +line(54,65,666,65,dim,5)+box(start-38,65,76,18,gold,gold,4)
  +line(54,floor,666,floor,dim,5)+line(start,y,start,floor,c,3,dashed)
  +trace(t,start,y,start,floor,c)+text(start-74,222,'h = 6 m',c,27);
 if(heightOnly)return art+text(520,109,'תקרה',pale,28)+text(520,377,'רצפה',pale,28);
 art+=trace(t,start,floor,end,floor,sky)+path('M'+start+' 317h19v19',pale,3)
     +trace(t,start,y,end,floor,gold,.22)+badge(end,floor,b?'B':'A',gold,19)
     +text((start+end)/2,393,b?'d'+indexB+' ≈ 6.18466 m':second?'d₂ ≈ 9.21954 m':'d₁ = 6 m',sky,29);
 if(id==='near'||id==='height')return art;
 const angle=Math.atan2(d,6), r=68, sweep=angle*lerp(t,.2,.9);
 const alpha=b?'α'+indexB:second?'α₂':'α₁';
 const value=solved?(second?'≈ 56.94427°':b?'≈ 45.86825°':'= 45°'):'= ?';
 return art+path('M'+start+' '+(y+r)+' A'+r+' '+r+' 0 0 0 '+(start+r*Math.sin(sweep))+' '+(y+r*Math.cos(sweep)),pink,6)
  +text(start+120*Math.sin(angle/2),y+120*Math.cos(angle/2)+8,'α',pink,29)
  +text(507,130,alpha+' '+value,pink,30);
}
export const planArt={plan,section};

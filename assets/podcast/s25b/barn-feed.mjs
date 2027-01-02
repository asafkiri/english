// Two feeders, then the thermal checks for the first one. A diagram is
// reconstructed from its narrated stage even after seeking backwards.
import {mint,sky,pink,gold,pale,dim,path,line,box,dot,arrow,lerp,text} from '../s26/board.mjs';

const dark='#091c2d',tile='#16354b',muted='#b3cadc',copper='#ffa85e';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const wash=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const ring=(x,y,r,c,w=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const fade=(s,a)=>`<g opacity="${a}">${s}</g>`;
const strip=(label,c=pale)=>box(10,360,700,62,tile)+text(360,401,label,c,31);
const trace=(d,t,c,delay=0,w=5)=>path(d,c,w,`pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-lerp(t,delay,.9)}"`);
const sub=(name,ix)=>name+'<tspan dy="7" font-size="72%">'+ix+'</tspan>';
const Ib=sub('I','b'),In=sub('I','n'),Iz=sub('I′','z');
const load=65000/(Math.sqrt(3)*400),factor=.70,small=134*factor,large=166*factor;

// Line colours represent power delivery towards each load. The rest of the
// farm branches at the main board; only the right-hand feeder serves the barn.
function link(x,u,y,t,c,delay){
 const extent=lerp(t,delay,.75)*(u-x);
 return line(x,y,u,y,dim,5)+line(x,y,x+extent,y,c,7)+repeat(2,i=>{
  const off=(t*.33+i*.5)%1*(u-x-23);
  return off+16<extent?path(`M${x+off+6} ${y-10}l10 10-10 10`,pale,5):'';
 });
}
function map(t,stage){
 const a=stage==='map'||stage==='farm',b=stage==='map'||stage==='barn';
 const left=a?sky:dim,right=b?mint:dim;
 let s=text(86,44,'רשת',a?sky:muted)+text(360,44,'לוח החווה',sky)+text(619,44,'רפת',b?mint:muted);
 s+=path('M35 198L81 74H91L137 198M37 193L111 129H61L134 193M48 101H124M37 129H135M57 160H115M75 102L102 129M98 102L70 129',left,5)
   +line(21,200,148,200,left,6)+path('M123 101v13m12 15v12m-98-12v12m11-40v13',left,4);
 s+=box(297,73,126,132,tile,sky,7)+box(309,89,102,26,dark)
   +repeat(3,i=>box(314+i*34,127,24,51,pale,'none',3)+box(316+i*34,135,20,15,sky,'none',2)+dot(326+i*34,168,dark,3))
   +repeat(3,i=>dot(331+i*29,102,i===1?mint:sky,5));
 s+=wash('M551 201V128L572 97L618 72L666 97L686 128V201Z',tile)
   +path('M551 201V128M686 128V201M541 132L568 95L618 67L670 95L696 132M539 201H698',right,6)
   +box(586,137,66,63,dark,right,1)+path('M588 139L650 199M588 199L650 139',right,4)
   +box(601,98,34,22,right,'none',2);
 s+=path('M86 200V243H360V205M360 243H618V203',dim,5);
 if(a)s+=path('M86 201V243M360 243V205',left,7)+link(86,360,243,t,left,0);
 if(b)s+=path('M360 205V243M618 243V203',right,7)+link(360,618,243,t,right,a ? .68 : 0);
 s+=dot(360,243,gold,9)+line(360,250,360,301,a?sky:dim,4)+box(241,301,238,46,tile)+text(360,333,'יתר הצרכנים',pale,28);
 if(stage==='meter'){
  return s+line(421,144,458,144,gold,4)+box(458,111,65,70,dark,gold)+text(491,158,'Ω',gold,34)
    +ring(491,146,44+3*Math.sin(3*t),gold,3)+strip('Z₀ = 1.7∠17° Ω',gold);
 }
 if(stage==='farm')return s+text(215,162,'400 V',sky,33)+strip('65∠37° kVA',sky);
 if(stage==='barn')return s+text(486,180,'150 m',mint,31)+strip('12∠30° kVA',mint);
 return s+strip('הזנה ראשית ויציאה נפרדת לרפת');
}

function triangle(t,stage){
 const va=stage==='va';
 const p=va?1:lerp(t,0,.9);
 const x=67,y=300,a=37*Math.PI/180,r=359,X=x+r*Math.cos(a),Y=y-r*Math.sin(a);
 return line(x,44,x,333,dim,4)+line(39,y,393,y,dim,4)+text(27,56,'Q',muted,30)+text(407,312,'P',muted,30)
  +wash(`M${x} ${y}L${X} ${Y}V${y}Z`,'#10364a')+line(X,Y,X,y,dim,4,'stroke-dasharray="8 8"')
  +line(x,y,X,y,sky,5)+line(X,y,X,Y,gold,5)+arrow(x,y,X,Y,mint,va?3:t*1.3)
  +dot(x,y,pale,6)+fade(path('M153 300A86 86 0 0 0 135.68 248.24',pale,3)+text(203,279,'37°',pale,31),p)
  +text(141,144,'|S|',mint,36)+box(442,41,268,283,tile)
  +text(576,88,'הספק מדומה',pale,31)+text(576,143,'65 kVA',mint,40)
  +(va?arrow(501,177,501,236,gold,t*1.5)+text(597,219,'× 1,000',gold,30)
    +fade(text(576,296,'65,000 VA',mint,38),lerp(t,.45,.42)):text(576,223,'זווית ההספק',pale,29)+text(576,277,'37°',gold,40))
  +strip(va?'מקילו־וולט־אמפר לוולט־אמפר':'מציבים את גודל ההספק המדומה',mint);
}
function currents(t,stage){
 let s=text(357,44,'עומס תלת־מופעי מאוזן')+box(24,74,98,255,tile,sky)+box(575,74,130,255,tile,mint)+text(644,147,'3~',mint,38)+text(644,209,'65',pale,41)+text(644,254,'kVA',pale,31);
 for(let i=0;i<3;i++){
  const y=124+i*80;
  s+=text(71,y+10,'L'+(i+1),sky,31)+link(121,575,y,t,sky,i*.16)
   +dot(575,y,mint,7)+text(342,y-19,load.toFixed(stage==='currentFull'?4:2)+' A',pale,33);
 }
 return s+strip('אותו גודל זרם בכל מוליך מופע',sky);
}

// Schematic current order. Check the numeric spacing separately in reject().
function limits(t,stage){
 const set=stage!=='limits',ok=stage==='fits';
 const labels=[['עומס',Ib,'93.82 A',sky],['מבטח',In,set?'100 A':'?',gold],['כבל מתוקן',Iz,ok?'116.20 A':'?',mint]];
 let s=text(360,49,'התנאי הראשון להגנת הכבל')+line(50,265,672,265,dim,5)+arrow(50,265,680,265,pale,t*1.4,0,4);
 for(const [i,[name,symbol,val,c]] of labels.entries()){
  const x=125+i*235;
  s+=box(x-105,87,210,126,tile,c)+text(x,127,name,pale,30)+text(x,190,symbol,c,41)
   +line(x,213,x,265,c,4)+dot(x,265,c,10)+text(x,325,val,c,36);
  if(i<2)s+=text(x+117.5,188,'≤',pale,28);
 }
 return s+strip(ok?'זרם העבודה והכוונון בתחום המותר':set?'הכוונון הוא בחירה בתרגיל':'סדר הזרמים הנדרש',ok?mint:gold);
}

function cable(x,y,r,t,c=sky){
 let s=dot(x,y,dark,r)+ring(x,y,r,c,5);
 for(let i=0;i<4;i++){
  const cx=x+(.5-i%2)*r*.85,cy=y+(.5-Math.floor(i/2))*r*.85;
  s+=dot(cx,cy,'#2a5670',r*.365)+ring(cx,cy,r*.365,pale,2)+dot(cx,cy,copper,r*.238)
   +dot(cx-r*.05,cy-r*.08,'#ffdfb1',r*.085)
   +fade(ring(cx,cy,r*.29,gold,3),Math.max(0,1-Math.abs(t*2.1-i-.35)));
 }
 return s;
}
function section(t,final){
 const s=final?'4 × 70 mm²':'ארבעה גידי נחושת';
 return text(360,48,s,final?mint:pale,37)+cable(185,212,134,t,final?mint:sky)
  +trace('M243 155L325 107H403',t,copper)+dot(243,155,dark,6)
  +text(551,118,final?'70 mm²':'נחושת',copper,35)
  +trace('M284 267H403',t,sky,.25)+dot(284,267,pale,6)+text(551,279,'XLPE',sky,35)
  +strip(final?'שטח החתך נבחר לכל גיד בנפרד':'חתך רוחב של הכבל הראשי');
}
function burial(t,stage){
 const method=stage==='methodL',exclude=stage==='exclude';
 let s='';
 for(const duct of [false,true]){
  const x=duct?536:184,col=duct?mint:muted;
  s+=box(x-166,11,332,333,tile,duct?mint:dim)+text(x,53,duct?'שיטה ל׳':'שיטה ל״א',col,32)
   +box(x-161,89,322,193,'#543e35','none',3)+line(x-161,88,x+161,88,'#9cbf84',5)
   +repeat(6,j=>repeat(9,i=>{
    const xx=x-144+35*i+j%2*9,yy=103+32*j;
    return Math.hypot(xx-x,yy-184)>98?line(xx,yy,xx+6,yy-3,'#99715b',3):'';
   }));
  if(duct)s+=dot(x,184,dark,82)+ring(x,184,87,mint,11)+ring(x,184,94,pale,2);
  s+=cable(x,184,62,3,duct?sky:muted)+text(x,324,duct?'בצינור באדמה':'הטמנה ישירה',col,29);
  if(duct)s+=trace('M590 113L625 72H678',t,gold,.1,5)+dot(590,113,gold,7);
 }
 if(exclude)return s+strip('הערה 4  ·  טבלה 3 אינה חלה בשיטה ל׳',gold);
 return s+strip(method?'XLPE    ·    90°C    →    90.6':'בשאלה הכבל עובר בתוך צינור',mint);
}

// Excerpts mirror the printed column order. Reveal only the chosen cell
// when its value is pronounced. The thermal resistivity lookup is separate.
function grid(t,heading,cells,row,foot,col=0){
 const x=17,y=72,w=228,h=65;
 let s=text(360,45,heading,pale,31);
 cells.forEach((group,j)=>group.forEach((value,i)=>{
  const active=j===row,focus=i===col,cross=active&&focus;
  const bg=cross?'#13453e':active?'#493b26':focus?'#1c425f':tile;
  const c=cross?mint:active?gold:focus?sky:muted;
  const u=x+i*w,v=y+j*h;
  s+=box(u,v,w-4,h-4,bg,cross?mint:'none',6)+text(u+w/2-2,v+42,value,c,cross?35:29);
 }));
 s+=trace(`M${x+col*w+12} ${y+10}h${w-28}`,t,sky,0,4)
   +trace(`M${x+3*w-13} ${y+(row+1)*h-13}H${x+col*w+12}`,t,gold,.2,4);
 return s+strip(foot);
}
function temperature(t,stage){
 const read=stage==='factor';
 return grid(t,'טבלה 2  ·  תיקון טמפרטורת הקרקע',[
  ['90°C  ·  XLPE','70°C','קרקע'],
  ['1.00','1.00','30°C'],['0.76','0.61','55°C'],[read?'0.70':'?','0.51','60°C']
 ],3,read?'c = 0.70':'שורת הקרקע ועמודת הבידוד');
}
function soil(t){
 return text(360,45,'טבלה 3  ·  התנגדות תרמית של הקרקע')+
  text(360,107,'K·m/W',muted,31)+repeat(3,i=>{
   const x=132+i*228,col=i===1?gold:muted;
   return box(x-110,132,220,88,tile,col)+text(x,190,['2.5','1.5','1.0'][i],col,34)
    +box(x-110,247,220,88,tile,col)+text(x,305,['1.00','1.10','1.18'][i],col,34);
  })+arrow(360,213,360,255,gold,t*2,0,6)+strip('האם התיקון חל גם בצינור?',gold);
}
function target(t,stage){
 const read=stage==='need';
 let s=text(360,43,'איזה זרם לחפש בטבלה?');
 for(const [i,[label,value,c]] of [['זרם בטבלה',read?'142.86 A':'?',sky],['כוונון','100 A',gold]].entries()){
  const x=147+426*i;
  s+=box(x-126,123,252,151,tile,c)+text(x,171,label,pale,30)+text(x,235,value,c,39);
 }
 return s+text(360,157,'÷ 0.70',mint,33)+arrow(440,198,282,198,mint,t*1.35)
  +strip('חיפוש ערך סף לפני התיקון');
}
function capacity(t,stage){
 const next=stage==='row70'||stage==='row70Q';
 return grid(t,'טבלה 90.6  ·  נחושת',[
  ['תלת־מופעי','חד־מופעי','חתך בממ״ר'],['113 A','136 A','35'],
  [stage==='table'?'?':'134 A','161 A','50'],[stage==='row70'?'166 A':'?','198 A','70']
 ],next?3:2,'זרם מתמיד מרבי לפני התיקון');
}

function corrected(t,largeCable){
 const rating=largeCable?166:134,actual=rating*factor;
 const k=602/180,top=rating*k,bottom=actual*k;
 const c=largeCable?mint:pink;
 return text(360,48,(largeCable?'70':'50')+' mm²',pale,35)
  +text(150,110,'זרם בטבלה',sky,29)+text(559,110,rating+' A',sky,35)
  +box(58,129,602,32,tile)+box(58,129,top,32,sky)
  +path(`M${58+top} 165L${58+bottom} 241`,c,4,'stroke-dasharray="8 9"')
  +text(244,213,'× 0.70',gold,34)
  +box(58,246,602,32,tile)+box(58,246,top-(top-bottom)*lerp(t,0,.85),32,c)
  +text(150,327,'זרם מתוקן',c,29)+text(559,327,actual.toFixed(2)+' A',c,35)
  +strip('השוואה באותו קנה מידה');
}
function reject(t){
 // Expand just 40 milliamps on the scale. Use the unrounded current to
 // position the demand marker; 93.8 A and 93.8194 A would round alike.
 const x=a=>60+600*(a-93.79)/.04;
 let s=text(360,43,'חתך של 50 ממ״ר  ·  השוואה לפני עיגול',pale,30)
  +line(60,224,660,224,muted,4)+line(x(small),224,x(load),224,pink,9);
 s+=repeat(5,i=>line(60+i*150,211,60+i*150,237,muted,3));
 s+=text(x(small),99,'מותר בכבל',gold,30)+text(x(small),155,'93.80 A',gold,36)
   +line(x(small),175,x(small),224,gold,4)+dot(x(small),224,gold,10)
   +text(x(load),99,'זרם העבודה',sky,30)+text(x(load),155,'93.8194 A',sky,36)
   +line(x(load),175,x(load),224,sky,4)+dot(x(load),224,sky,10)
   +arrow(x(small),271,x(load),271,pink,t*1.4,0,5)+text(360,330,(load-small).toFixed(4)+' A',pink,35);
 return s+strip('גם זרם העבודה גבוה מהמותר',pink);
}
function testCurrent(t,stage){
 if(stage==='type')return text(360,47,'זרם הבדיקה לפי סוג המבטח')+
   box(21,86,678,102,tile)+text(497,149,'מא״ז',muted,31)+text(173,149,'1.45 × Iₙ',muted,32)+
   box(21,215,678,102,'#144542',mint)+text(496,277,'מפסק ניתן לכוונון',mint,31)+text(173,277,'1.3 × Iₙ',mint,34)
   +trace('M677 302H44',t,mint,.15,4)+strip('תקנה 6  ·  טבלת המבטחים  ·  עמ׳ 373');
 const done=stage==='boundary',limit=1.45*large;
 const x=a=>54+609*a/190;
 return text(360,45,'התנאי השני  ·  זרם הבדיקה הגבוה')+
   text(170,124,'מפסק מתכוונן',sky,29)+text(170,177,'130 A',sky,36)+
   text(547,124,'גבול לבדיקה',mint,29)+text(547,177,done?limit.toFixed(2)+' A':'?',mint,36)+
   box(54,238,609,32,tile)+box(54,238,(x(130)-54)*lerp(t,0,.8),32,sky)+
   (done?line(x(limit),215,x(limit),292,mint,6)+dot(x(limit),215,mint,7):'')+
   strip(done?'130 A ≤ 168.49 A':'I₂ = 1.3 × Iₙ',done?mint:sky);
}

export function feed(t,stage){
 switch(stage){
  case 'map':case 'farm':case 'barn':case 'meter':return map(t,stage);
  case 'power':case 'va':return triangle(t,stage);
  case 'current':case 'currentFull':return currents(t,stage);
  case 'limits':case 'setting':case 'fits':return limits(t,stage);
  case 'duct':case 'final':return section(t,stage==='final');
  case 'methods':case 'methodL':case 'exclude':return burial(t,stage);
  case 'temp':case 'factor':return temperature(t,stage);
  case 'soil':return soil(t);
  case 'target':case 'need':return target(t,stage);
  case 'table':case 'row50':case 'row70Q':case 'row70':return capacity(t,stage);
  case 'check50':case 'check70':return corrected(t,stage==='check70');
  case 'reject':return reject(t);
  case 'type':case 'i2':case 'boundary':return testCurrent(t,stage);
  default:throw new Error('Unknown farm feeder illustration: '+stage);
 }
}

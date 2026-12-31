import {box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

// 90624, spring A 2025, question 3. Arrows on the one-line diagram
// indicate the reference direction into each load, including the bank.
// Moving beads follow that direction, not the instantaneous AC polarity.
const bg='#0e2235',panel='#19364f',quiet='#8098ae';
const has=(id,keys)=>keys.split(' ').includes(id);
const sub=value=>'<tspan font-size="72%" baseline-shift="-22%">'+value+'</tspan>';
const current=(name,prime=false)=>'<tspan text-decoration="overline">I</tspan>'+(prime?'′':'')+sub(name);
const dcSum=current('DC')+' = '+current('B')+' + '+current('C');
const ring=(x,y,r,c,w=3,fill='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const head=(x,y,angle,c,size=10)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')">'
  +path('M-'+size+' -'+size+'L0 0L-'+size+' '+size,c,5)+'</g>';
const footer=(value,c=pale)=>box(7,369,706,56,panel)+text(360,406,value,c,29);
const route=(d,c,t,focus=false)=> (focus?path(d,c,21,'opacity=".18"'):'')
  +path(d,c,focus?9:6)+path(d,pale,focus?4.5:3,'stroke-dasharray="5 38" stroke-dashoffset="'+(-t*70%43)+'"');

// All blades pivot about the first contact. No route or arrow bridges an open gap.
function blade(x,y,span,closed,color,k=1,horizontal=false){
 const c=closed?color:pink,angle=.76*(1-k);
 const u=horizontal?span:0,v=horizontal?0:span;
 const dx=u*Math.cos(angle)-v*Math.sin(angle),dy=v*Math.cos(angle)-u*Math.sin(angle);
 return (closed?line(x,y,x+u,y+v,c,7):line(x,y,x+dx,y+dy,c,5))
   +ring(x,y,5,c,3,bg)+ring(x+u,y+v,5,c,3,bg);
}
function source(x,t,gen,active,isolate,measure=false){
 const c=active?(gen?gold:sky):quiet,labelX=x+(gen?92:-92);
 const lead=active?route('M'+x+' 57V177',c,t):path('M'+x+' 57V73M'+x+' 112V177',dim);
 return box(x-58,7,116,49,panel,c)+text(x,41,gen?'גנרטור':'רשת',active?c:pale,27)
  +lead+(active&&!measure?head(x,138,90,c):'')
  +(isolate?ring(x,93,31+3*Math.sin(4*t),pink):'')
  +blade(x,73,39,active,c,Number(active))
  +text(labelX,85,gen?'SW3':'SW1',pale,26)
  +text(labelX,112,active?'סגור':'פתוח',active?c:pink,24);
}
function bank(t,id,connected){
 // SW2 is a separate branch. Opening it never breaks the C load circuit.
 const k=id==='b'?lerp(t,.12,1.05):Number(connected);
 const on=k===1,c=on?mint:quiet;
 const d='M439 236H313V317';
 const branch=on?route(d,mint,t,has(id,'b capI capQ capResult capPath'))+head(354,236,180,mint,9)
   :path('M439 236H313V254M313 293V317',dim);
 return branch+blade(313,254,39,on,c,k)+dot(439,236,pale,6)
  +path('M289 317H337M289 330H337M313 330V348',c,6)
  +text(371,272,'SW2',pale,25)+text(371,301,on?'סגור':k?'נסגר':'פתוח',on?mint:k?pale:pink,24);
}
function segmentLabels(id){
 if(id==='ba')return ['0 A','',''];
 if(id==='cb')return ['0 A','77 A',''];
 if(has(id,'dc local'))return ['0 A','77 A','B + C'];
 if(has(id,'currents before full oneA oneR subA subR sumDrop'))return ['0 A','77 A','196.04 A'];
 if(has(id,'capDC capTerms'))return ['0 A','77 A','172.50 A'];
 if(has(id,'capCB capCBend'))return ['0 A','77 A',''];
 if(has(id,'genAB genAdd genFirst'))return ['B + C + D','',''];
 if(has(id,'genBC genPair genSecond genDrop genA genR'))return ['B + C + D','C + D','D'];
 return [];
}
function caption(id,gen,cap){
 const captions={
  intro:'SW1  →  D',genIntro:'SW3  →  A  →  B  →  C  →  D',
  supply:'D  →  C  →  B',ba:'אין צרכן בקצה השמאלי של הקו',
  cb:current('CB')+' = '+current('B'),dc:dcSum,
  local:'הצרכן הימני מסתעף בנקודת ההזנה',
  currents:'גדלי הזרמים בקטעי הקו',
  b:'סוללת הקבלים בענף נפרד',before:'D  →  C',full:'D  →  C',
  oneA:'הדרך עד היעד כוללת קטע אחד',oneR:'הדרך עד היעד כוללת קטע אחד',
  subA:'I'+sub('a,DC')+' ≈ 157.44 A',subR:'I'+sub('r,DC')+' ≈ 116.81 A',
  sumDrop:'המפל הפעיל והמפל ההיגבי מצטברים',
  capEq:'בגבול הדרישה מותר לאבד תשעה וולט',capDelta:'הקיזוז מקטין את המפל ההיגבי',
  capI:'I'+sub('cap')+' ≈ 46.3164 A',capQ:'הזרם בסוללה שונה מזרם הצרכן',
  capMul:'מחשבים את ההספק של ענף הקבלים',
  capVA:'המתח הנקוב משמש לחישוב ההספק',
  capResult:'Q'+sub('c')+' ≈ 32.089 kvar',
  capPath:'הקיזוז משפיע על הקטע שמימין לסוללה',
  capCB:'I'+sub('CB')+' = I'+sub('B')+' = 77 A',capCBend:'I'+sub('CB')+' = I'+sub('B')+' = 77 A',
  heat:'הזרם מחמם את מוליכי הקו',capLoss:'סוכמים לפי זרמי הקטעים ואורכיהם',
  capQuestion:'מה השתנה בקטע שמשמאל לסוללה?',
  capDC:'DC   ·   110 m   ·   172.502 A',capTerms:'שלושה קטעים, שניים מהם נושאים זרם',
  genStart:'A  →  B  →  C  →  D',genTarget:'U'+sub('C')+' ≥ 410 V',
  genD:'A  →  B  →  C  →  D',genStop:'מודדים את המפל עד נקודת היעד',
  genUntil:'הצרכן הימני מעמיס גם את שני הקטעים הראשונים',
  genLast:'המפל בקטע האחרון משפיע על המתח בקצה',
  genSave:'שלושת הצרכנים מחוברים, הקבלים מנותקים',
  genAB:'A  →  B',genAdd:'A  →  B',genFirst:'A  →  B',
  genBC:'B  →  C',genPair:'B  →  C',genSecond:'B  →  C',
  genDrop:'A  →  B  →  C',genA:'AB   ·   25 m          BC   ·   53 m',genR:'AB   ·   25 m          BC   ·   53 m',
  genIsolation:'המפסק הפתוח מפריד בין המקורות',book:'הגנרטור מספק הזנה חלופית'
 };
 return captions[id]||(gen?'A  →  B  →  C  →  D':cap?'רשת וסוללת קבלים':'D  →  C  →  B');
}
const points=[68,222,439,651];
export function network(t,id){
 const gen=id.startsWith('gen')||id==='book',cap=id.startsWith('cap')||has(id,'b heat');
 const intro=has(id,'intro genIntro'),followD=intro||has(id,'local genD genSave');
 const toC=has(id,'genTarget genStop genUntil genDrop genA genR');
 const heat=has(id,'heat capLoss capDC capTerms'),base=gen?gold:sky;
 const first=has(id,'genAB genFirst genAdd'),second=has(id,'genBC genSecond genPair');
 const focus=first||id==='ba'?0:second||has(id,'cb capCB capCBend capQuestion')?1:
  has(id,'dc before full oneA oneR subA subR sumDrop capPath capDC genLast')?2:-1;
 const labels=segmentLabels(id);
 let g=source(68,t,true,gen,false,toC)+source(651,t,false,!gen,id==='genIsolation')
  +text(360,42,gen?'הזנה מהגנרטור':cap&&id!=='b'?'רשת וקבלים':'הזנה מהרשת',base,30);
 // A measuring arrow ends at C even though D continues receiving power.
 if(toC){
  const u=68+(439-68)*lerp(t,0,1.1);
  g+=(u>80?line(68,124,u,124,mint,4)+head(u,124,0,mint,8):'')
    +line(439,108,439,151,mint,3,'stroke-dasharray="6 6"')+text(353,100,'A → C',mint,26);
 }else if(!intro){
  const tag=gen?(id==='genIsolation'?'הפרדה מהרשת':'A → D'):focus===1?'C → B':focus===2?'D → C':'D → C → B';
  g+=text(360,95,tag,base,27);
 }
 for(let i=0;i<3;i++){
  const l=points[i],r=points[i+1],m=(l+r)/2,zero=!gen&&!i;
  const active=focus===i||followD&&gen||toC&&i<2;
  const muted=focus!==-1&&focus!==i||!gen&&followD||toC&&i===2;
  const c=zero?quiet:muted?quiet:base,d=gen?'M'+l+' 177H'+r:'M'+r+' 177H'+l;
  if(heat&&!zero)g+=path(d,pink,21,'opacity="'+(.16+.1*Math.sin(t*4))+'"');
  if(zero){
   if(active)g+=path(d,pink,22,'opacity=".22"');
   g+=path(d,dim,5);
  }else{
   g+=route(d,c,t,active)+head(m,177,gen?0:180,c);
  }
  if(!intro)g+=text(m,154,[25,53,110][i]+' m',active&&!zero?base:pale,26);
  if(labels[i])g+=text(m,217,labels[i],zero&&active?pink:muted?pale:c,25);
 }
 // The load at D never disappears. With SW1 closed it taps the source
 // directly. With SW3 closed it also loads AB and BC, even for a C target.
 for(let i=1;i<4;i++){
  const x=points[i],d=i===3,lit=followD&&d||id==='cb'&&i===1||id==='dc'&&!d;
  const muted=followD&&!d||focus===0&&!gen||!gen&&focus===1&&i!==1||id==='dc'&&d||second&&i===1;
  const c=muted?quiet:lit&&d?gold:base;
  g+=route('M'+x+' 177V296',c,t,lit)+head(x,296,90,c,11);
  if(intro)g+=text(x,335,'צרכן '+('ABCD'[i]),muted?pale:c,26);
  else g+=text(x,337,['','77 A','60 kW','25 kVA'][i],muted?pale:c,26);
 }
 g+=bank(t,id,cap);
 for(const [i,x] of points.entries()){
  const c=i===3&&followD?gold:!i&&!gen?quiet:toC&&i===2?mint:base;
  if(i===3&&followD||i===2&&toC||i===0&&id==='ba')g+=ring(x,177,27+Math.sin(4*t)*3,c);
  g+=ring(x,177,20,c,3,bg)+text(x,186,'ABCD'[i],pale,26);
 }
 return g+footer(caption(id,gen,cap),cap?mint:followD?gold:pale);
}

// In the overview the inactive source is still drawn, behind its open switch.
// The isolated bank is shown too, on the tap of C rather than in series.
export function compare(t,id){
 return [false,true].map((gen,i)=>{
  const y=102+i*212,a=176,b=262,c=421,d=536,color=gen?gold:sky;
  const focus=has(id,'puzzle summary'),other=focus?quiet:color;
  const left='M85 '+y+'H'+a,right='M635 '+y+'H'+d;
  let g=box(6,y-96,708,205,'#112b42',gen?gold:sky,17)
    +text(360,y-61,gen?'הגנרטור מזין משמאל':'הרשת מזינה מימין',color,28);
  for(const [x,label,on] of [[52,'G',gen],[668,'רשת',!gen]]){
   g+=ring(x,y,33,on?color:quiet,3,bg)+text(x,y+9,label,on?color:pale,label==='G'?28:24);
  }
  g+=gen?route(left,gold,t)+line(d,y,559,y,dim)+line(609,y,635,y,dim)
    :route(right,sky,t)+line(85,y,106,y,dim)+line(156,y,a,y,dim);
  g+=blade(106,y,50,gen,gold,Number(gen),true)+blade(559,y,50,!gen,sky,Number(!gen),true)
    +text(124,y-47,'SW3',gen?gold:pink,24)+text(596,y-47,'SW1',gen?pink:sky,24);
  if(gen)g+=route('M'+a+' '+y+'H'+d,gold,t,focus)+head(216,y,0,gold,8);
  else g+=route('M'+d+' '+y+'H'+b,other,t)+line(a,y,b,y,dim);
  for(const x of [338,479])g+=head(x,y,gen?0:180,gen?gold:other,8);
  for(const [j,x] of [a,b,c,d].entries()){
   const tone=j===3?gold:!j&&!gen?quiet:other;
   if(j)g+=route('M'+x+' '+y+'v54',tone,t,j===3)+head(x,y+54,90,tone);
   g+=dot(x,y,pale,6)+text(x,y-14,'ABCD'[j],j===3?gold:pale,26);
  }
  g+=path('M421 '+(y+19)+'H350v9m0 30v13m-19 0h38m-38 11h38m-19 0v9',dim,4)
    +blade(350,y+28,30,false,dim,0)+dot(421,y+19,pale,5)
    +text(294,y+88,'SW2',pink,23)+text(d,y+90,'צרכן D',gold,25);
  return g;
 }).join('');
}

const loads={
 B:[70.84,30.177713631,77],C:[86.602540378,86.628698296,122.49298498],
 D:[33.919328315,12.311072252,36.084391824]
};
const ia=loads.B[0]+loads.C[0],ir=loads.B[1]+loads.C[1],icap=46.316424717;
const ox=65,oy=83;
const guide=(x,y,u,v,c=dim)=>line(x,y,u,v,c,2.5,'stroke-dasharray="6 7"');
const amps=(v,n=5)=>v.toFixed(n).replace(/0+$/,'').replace(/\.$/,'')+' A';
function axes(){
 return path('M19 83H691M65 347V20',dim,3)+head(691,83,0,quiet,8)+head(65,20,-90,quiet,8)
  +text(29,45,'Im',pale,24)+text(666,60,'Re',pale,25);
}
// Where several arrows end together, draw one head back along its shaft.
function vector(x,y,u,v,c,t=60,delay=0,span=.84,w=6,inset=0){
 const k=lerp(t,delay,span),dx=(u-x)*k,dy=(v-y)*k,len=Math.hypot(dx,dy);
 if(!len)return '';
 const angle=Math.atan2(dy,dx)*180/Math.PI,h=Math.min(16,len),tip=len-k*inset;
 return '<g transform="translate('+x+' '+y+') rotate('+angle+')">'
  +line(0,0,Math.max(0,inset?len:len-h*.8),0,c,w)
  +'<path d="M'+tip+' 0l-'+h+' -'+h*.54+'v'+h*1.08+'Z" fill="'+c+'"/></g>';
}
function angle(phi,t){
 const k=lerp(t,.1,.75),u=ox+84*Math.cos(phi*k),v=oy+84*Math.sin(phi*k);
 return path('M'+(ox+84)+' '+oy+'A84 84 0 0 1 '+u+' '+v,pink,3)
  +text(ox+154*Math.cos(phi/2),oy+9+154*Math.sin(phi/2),'−φ',pink,25);
}
function sum(t,id){
 const s=247/ir,u=ox+s*loads.B[0],v=oy+s*loads.B[1],x=ox+ia*s,y=oy+s*ir;
 const active=has(id,'activeWork activeSum'),react=has(id,'reactSum reactValue');
 const k=id==='add'?lerp(t,.65,1.2):1,fromX=ox+(u-ox)*k,fromY=oy+(v-oy)*k;
 const mark=active||react?quiet:mint;
 let g=axes();
 if(id==='add'){
  g+=guide(ox,oy,ox+x-u,oy+y-v,gold)+guide(ox+x-u,oy+y-v,x,y);
 }
 if(active){
  g+=guide(u,oy,u,v)+guide(x,oy,x,y)
    +vector(ox,oy,u,oy,sky,t,0,.65)+vector(u,oy,x,oy,gold,t,.65,.75)
    +text((ox+u)/2,53,'70.84',sky,26)+text((u+x)/2,53,'86.60254',gold,26);
 }else if(react){
  g+=guide(u,v,x,v)+vector(x,oy,x,v,sky,t,0,.52)
    +vector(x,v,x,y,gold,t,.52,.9,6,24)
    +text(560,131,'−j 30.17771 A',sky,27)+text(560,236,'−j 86.62870 A',gold,27);
 }else{
  g+=text(275,51,'חיבור וקטורי',pale,28);
 }
 g+=vector(ox,oy,u,v,sky,t,0,.62)
   +vector(fromX,fromY,fromX+x-u,fromY+y-v,gold,t,0,.62)
   +vector(ox,oy,x,y,mark,id==='add'?t:60,1.96,.92,5,64)
   +text(191,117,'I'+sub('B'),sky,27);
 if(k===1)g+=text(348,237,'I'+sub('C'),gold,27);
 if(id!=='add'||t>=2.8)g+=text(162,249,'I'+sub('DC'),mark,28);
 if(active)g+=text(554,174,'רכיב ממשי',pale,27)+text(554,220,'כיוון חיובי',sky,26);
 if(id==='add')g+=text(552,170,'מצמידים את',pale,27)+text(552,208,'החצים זה לזה',pale,27);
 const legend={add:dcSum,activeWork:'70.84 A + 86.60254 A',
  activeSum:'I'+sub('a,DC')+' ≈ 157.44254 A',reactSum:'שני הרכיבים המדומים פונים מטה',
  reactValue:'Im('+current('DC')+') ≈ −116.80641 A'};
 return g+dot(ox,oy,pale,5)+footer(legend[id]);
}
function compensated(t,id){
 const s=247/ir,x=ox+s*ia,y=oy+s*ir,after=y-s*icap;
 const start=id==='comp',k=start?lerp(t,.15,2.2):1,Y=y-(y-after)*k;
 // A separate, parallel arrow for the bank makes both the sign and the
 // old endpoint visible. The two arrows would hide each other on one line.
 let g=axes()+text(270,51,'157.44254 A',sky,28)+vector(ox,oy,x,oy,sky)
  +guide(x,oy,x,y)+guide(ox,oy,x,y,quiet)
  +vector(x,oy,x,Y,gold,60,0,.84,6,23)+vector(ox,oy,x,Y,mint)
  +line(x,y,x+37,y,quiet,2)+line(x,Y,x+37,Y,mint,2)
  +vector(x+37,y,x+37,Y,mint)+dot(ox,oy,pale,6)+dot(x,y,quiet,5)
  +text(568,184,start?'פיגור מצומצם':'−j 70.48999 A',gold,26)
  +text(575,286,start?'+j I'+sub('cap'):'+j 46.31642 A',mint,26)
  +text(565,346,'−j 116.80641 A',pale,26);
 if(k>.75)g+=text(290,151,'אחרי',mint,25)+text(199,237,'לפני',pale,25);
 const value={comp:'הרכיב הממשי נשאר קבוע',capcheck:'רכיב הפיגור שנותר קטן יותר',
  new:current('DC',true)+' ≈ (157.44254 − j 70.48999) A',
  normCalc:'מחשבים את אורך החץ הירוק',norm:'|'+current('DC',true)+'| ≈ 172.502 A'};
 return g+footer(value[id],mint);
}
export function phasor(t,id){
 if(has(id,'add activeWork activeSum reactSum reactValue'))return sum(t,id);
 if(has(id,'comp capcheck new normCalc norm'))return compensated(t,id);
 const name=has(id,'bdeg bsub brect')?'B':has(id,'cdeg csub crect')?'C':
  has(id,'ddeg dsub drect')?'D':has(id,'complex lag')?'':'DC';
 const [a,b]=loads[name]||[ia,ir];
 const s=Math.min(410/a,247/b),x=ox+a*s,y=oy+b*s,phi=Math.atan2(b,a);
 const n=name==='DC'||id.endsWith('rect'),deg=id.endsWith('deg');
 const r=id==='dropR'||id==='positive'||id==='sign',active=id==='dropA';
 const showAngle=deg||has(id,'lag tan theta'),imag=n?'−j '+amps(b):'−j I'+sub('r');
 const I='I'+(name?sub(name):'');
 let g=axes()+text((ox+x)/2,51,n?amps(a):'I'+sub('a'),sky,28);
 if(showAngle)g+=angle(phi,t);
 const vectorFirst=deg||has(id,'lag complex');
 g+=vector(ox,oy,x,oy,r?quiet:sky,t,vectorFirst?.86:0,.62,active?10:6)
   +vector(x,oy,x,y,active?quiet:gold,t,vectorFirst?1.48:.62,.63,r?10:6,23)
   +vector(ox,oy,x,y,r||active?quiet:mint,t,vectorFirst?0:1.22,.78)
   +dot(ox,oy,pale,6)
   +text((x+706)/2,oy+(y-oy)*.54,imag,gold,26);
 const count=id==='mag'||id==='theta';
 const label=count?'196.04 A':I;
 g+=text(ox+(x-ox)*.4,oy+(y-oy)*.4+(count?94:57),label,mint,29);
 const legend={complex:'גודל הזרם הוא אורך החץ הירוק',lag:'הזרם מפגר אחרי מתח הייחוס',
  joint:current('DC')+' ≈ (157.44254 − j 116.80641) A',
  tan:'זווית הזרם שלילית',mag:'אורך החץ הוא גודל הזרם',theta:current('DC')+' ≈ 196.04 ∠ −36.57° A',
  dropA:'הרכיב הממשי משתתף במפל הפעיל',dropR:'רכיב הפיגור משתתף במפל ההיגבי',
  sign:'הרכיב המדומה בזרם שלילי',positive:'I'+sub('r,DC')+' ≈ +116.80641 A'};
 const component=deg?'∠ '+I+' ≈ −'+(phi*180/Math.PI).toFixed(5)+'°':
  id.endsWith('sub')?'מפרקים לשני רכיבים ניצבים':'זרם הצרכן בכתיב מלבני';
 return g+footer(legend[id]||component);
}

// Summer B 2025 Q7(b). The clock restarts at each cue, including on seek.
import {mint,sky,gold,pink,pale,dim,text,box,dot,line,path,lerp,arrow,flow,ground} from '../s26/board.mjs';
import {keys} from './tap-loads.mjs';
const tile='#14334c',grey='#bfd2e4',violet='#d1b4ff',dash='stroke-dasharray="6 7"';
const title=(s,n=31)=>text(360,39,s,pale,n);
const note=(s,c=mint,n=29)=>box(10,356,700,66,tile)+text(360,399,s,c,n);
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="5"/>';
const frac=(x,y,w,a,b,c,n=31)=>text(x,y-16,a,c,n)+line(x-w/2,y,x+w/2,y,c,3)+text(x,y+42,b,c,n);
const sub=(s,i,v='')=>s+'<tspan dy="7" font-size="70%">'+i+'</tspan>'+(v?'<tspan dy="-7">'+v+'</tspan>':'');
const qc=sub('Q','C',' = '),phaseSquared=sub('U','ph','²');
const sum=f=>rows.reduce((v,r)=>v+f(r),0);
const U=22000,omega=2*Math.PI*50;
const rows=[[9,3,12,sky],[7,0,14,mint],[10,12,4,gold]].map(([s,air,cable,color])=>({
 s,air,cable,color,length:air+cable,i:s*1e6/(Math.sqrt(3)*U)
}));
const S=sum(r=>r.s),P=S*.8,Q=S*.6,C=sum(r=>r.air*.01+r.cable*.18);
const heat=3*.15*sum(r=>r.i**2*r.length)/1e6,X=3*.4*sum(r=>r.i**2*r.air)/1e6;
const Qc=omega*C*1e-6*U**2/1e6,Pa=P+heat,Qa=Q+X-Qc,Sa=Math.hypot(Pa,Qa);
const angle=Math.atan2(Qa,Pa)*180/Math.PI;
const grid=['normal','separate','model','parallel','split'];
const loads=['values','angle','sum','total','polar','active','reactive'];
const currents=['line','apparent','units','keys1','first','second','third'];
const losses=['losses','heat','length','all','square','weighted','times3','r','mw','lossP'];
const reactance=['inductive','overhead','cable','no2','x','lossQ'];
const capacitance=['cap','capLength','micro','capacitance','qc','reduce','lossC'];
const balance=['opposite','sign','subtract','pa','qa','rectangular','result','degrees','rating','check'];
const steps=['phaseU','capKeys','magnitude'];
const extension=['grow','increase','tune','inverse'];
export const powerStages=[...grid,...loads,...currents,...losses,...reactance,...capacitance,...balance,...steps,...extension];

function keypad(t,buttons,left,top,width,interval){
 const active=Math.min(buttons.flat().length-1,Math.floor(t/interval));
 let i=0,art='';
 for(const [j,row] of buttons.entries()){
  const span=width/row.length;
  for(const [k,key] of row.entries()){
   const x=left+span*k,y=top+70*j+(i===active?4:0);
   art+=box(x+4,y,span-8,56,i===active?gold:tile,i<active?mint:dim)
    +text(x+span/2,y+38,key,i===active?'#081d30':pale,28);
   i++;
  }
 }
 return art;
}

function network(t,id){
 const k=grid.indexOf(id);
 if(k===4||id==='phaseU'){
  const ph=sub('U','ph');
  return title('מתח שלוב ומתח מופעי במערכת מאוזנת')
   +arrow(153,205,153,91,sky,60)+arrow(153,205,54,262,mint,60)+arrow(153,205,252,262,gold,60)
   +dot(153,205,pale,7)+text(153,247,'N',grey,25)
   +text(153,77,'L1',sky,25)+text(51,300,'L2',mint,25)+text(259,300,'L3',gold,25)
   +arrow(54,262,153,91,pink,t,0,5)+text(61,151,sub('U','line'),pink,31)+text(216,157,ph,sky,31)
   +text(493,137,sub('U','line',' = √3 · ')+ph,pale,34)
   +text(394,230,sub('U','ph',' ='),sky,32)+frac(557,218,180,sub('U','line'),'√3',sky)
   +note(id==='phaseU'?'ω = 2πf':sub('U','line',' = 22 kV'),mint,34);
 }
 let art=title(['רשת תקינה · שלושת העומסים מחוברים','כל זרם שייך למעגל שלו','מתח שלוב נקוב בכל קצה','שלושה מסלולים במקביל'][k])
  +circle(72,197,40,sky)+circle(124,197,40,sky)+text(101,113,'22 kV',sky,32)
  +text(102,288,'שנאי',grey,29)+flow('M164 197H270',t,gold)
  +dot(213,197,gold,9)+text(213,158,'A',gold,34)+line(270,100,270,294,pale,7);
 for(const [i,r] of rows.entries()){
  const y=100+97*i,on=k!==1||Math.floor(t/2)%3===i,c=on?r.color:dim;
  art+=(on?flow('M270 '+y+'H529',t,c):line(270,y,529,y,c,6))+dot(270,y,c)
   +text(394,y-14,k===1||k===3?sub('I',i+1):'מעגל '+(i+1),on?pale:grey,27)
   +box(529,y-33,166,66,tile,c)+text(612,y+10,k===2?'22 kV':'עומס '+(i+1),c,29);
  if(k===3)art+=arrow(373,y,496,y,c,t,i*.4,5);
 }
 return art+note(['אין תקלה לאדמה בזמן חישוב ההספק','אורכי הקווים נמדדים בכל ענף בנפרד','מניחים עומסים תלת־מופעיים מאוזנים','אומדים את זרמי הקווים לפי העומסים'][k]);
}

// Equal power factors make the three vectors parallel. Move each tail to
// the preceding tip, then resolve the sum on the two perpendicular axes.
function loadSum(t,id){
 const k=loads.indexOf(id);
 let art=title(['שלושת ההספקים בקצות המעגלים','אותו מקדם הספק מפגר בכל מעגל','מחברים את הווקטורים בזה אחר זה','הגדלים מצטרפים באותה זווית','מצורה קוטבית לרכיבים','ההיטל על הציר הפעיל','ההיטל על הציר התגובתי'][k]);
 if(k<=3){
  const a=k<2?0:k===2?lerp(t,0,1.8):1;
  let prev=0;
  for(const [i,r] of rows.entries()){
   const x=(1-a)*(64+i*221)+a*(176+prev*12),y=(1-a)*237+a*(320-prev*9);
   const w=r.s*12,h=r.s*9;
   if(k<2)art+=line(x,y,x+137,y,dim,3,dash)+text(x+60,100,'מעגל '+(i+1),grey,27);
   art+=arrow(x,y,x+w,y-h,r.color,k===0?t:60,.24*i,7)+dot(x,y,r.color,5);
   if(k===1)art+=path('M'+(x+42)+' '+y+'a42 42 0 0 0 -8.4 -25.2',pale,3)
    +dot(x+42*Math.cos(.644*lerp(t)),y-42*Math.sin(.644*lerp(t)),pale,5);
   if(k<2)art+=text(x+59,303,r.s+' MVA',r.color,32);
   else art+=text(x+w/2-26,y-h/2-28,String(r.s),r.color,32);
   prev+=r.s;
  }
  if(k===3)art+=arrow(209,339,521,105,pale,t,0,4)+text(542,222,S+' MVA',pale,35);
  return art+note(['9 MVA     ·     7 MVA     ·     10 MVA','cos φ = 0.8','9 + 7 + 10','9 + 7 + 10 = 26 MVA'][k]);
 }
 if(k===4){
  art+=text(534,117,'cos⁻¹(0.8)',pale,31);
  art+=keypad(t,[['SHIFT','cos'],['0.8',')','=']],386,151,300,.33);
 }
 return art+triangle(t,k-5,P,Q,S,36.87)
  +note(k===4?'26 ∠ 36.87° MVA':k===5?'26 × 0.8 = 20.8 MW':'26 × sin(36.87°) ≈ 15.6 Mvar');
}

function triangle(t,k,p,q,s,deg,atA=false){
 const x=55,y=286,u=x+p*13,v=y-q*13;
 const showP=k>=0,showQ=k>=1,showS=!atA||k>=3,showAngle=!atA||k>=4;
 let art=line(x,y,u+36,y,dim,3,dash)+line(u,v,u,y,dim,3,dash);
 if(showP)art+=arrow(x,y,u,y,mint,k===0?t:60)
  +text((x+u)/2,335,p.toFixed(atA?3:1)+' MW',mint,30);
 if(showQ)art+=arrow(u,y,u,v,gold,k===1?t:60)+path('M'+(u-20)+' '+y+'v-20h20',pale,3)
  +text(529,210,q.toFixed(atA?3:1)+' Mvar',gold,30);
 if(showS||k===2){
  art+=arrow(x,y,u,v,sky,k===2||k===3||k===-1?t:60)
    +text(156,104,showS?s.toFixed(atA?2:0)+' MVA':'S',sky,32);
  if(showAngle){
   const a=deg*Math.PI/180*(k===4?lerp(t,0,1.1):1);
   art+=path('M'+(x+66)+' '+y+'A66 66 0 0 0 '+(x+66*Math.cos(a))+' '+(y-66*Math.sin(a)),pale,4)
    +text(233,259,deg.toFixed(2)+'°',pale,29);
  }
 }
 return art+dot(x,y,pale,6);
}

function current(t,id){
 const k=currents.indexOf(id);
 if(k<3){
  const c=k?mint:pale;
  return title(['זרם הקו בכל מעגל','בטבלה נתון הספק מדומה','ממירים לוולט ולוולט־אמפר'][k])
   +text(75,151,sub('I','max',' ='),pale,36)+frac(275,140,268,sub('P','max'),'√3 · Uₙ · cos φ',k?grey:pale,33)
   +text(449,151,'=',pale,38)+frac(577,140,172,sub('S','max'),'√3 · Uₙ',c,33)
   +line(k?492:141,211,k?492+170*lerp(t):141+268*lerp(t),211,gold,5)
   +text(360,267,k===2?'1 MVA = 10⁶ VA':'9 MVA  ·  7 MVA  ·  10 MVA',c,34)
   +text(360,325,k===2?'22 kV = 22,000 V':'Uₙ = 22 kV',sky,32)
   +note(k===0?'נוסחאון מה״ט · פברואר 2026 · עמ׳ 20':k===1?'מקדם ההספק כלול בהספק המדומה':'מציבים את המתח השלוב במכנה',mint,28);
 }
 const n=Math.max(0,k-4),r=rows[n];
 let art=title('מעגל '+(n+1)+' · מחלקים את ההספק במכנה כולו',29)
   +keys(k===4?60:t,[String(r.s),'×10⁶','÷','(','√3','×','22000',')','='],61,.26);
 for(const [i,row] of rows.entries()){
  const y=164+i*70,known=i<k-3,c=known?row.color:dim;
  art+=text(83,y+9,row.s+' MVA',known?c:grey,28)+box(166,y-15,265,28,tile)
    +text(570,y+10,known?row.i.toFixed(5)+' A':'?',known?c:grey,30);
  if(known)art+=box(166,y-15,265*row.i/rows[2].i*(i===n?lerp(t,0,.85):1),28,c);
 }
 return art+note(r.s+' × 10⁶ ÷ (√3 × 22000)',r.color,33);
}

// Pink indicates heating in both series resistances. For the reactive
// calculation the underground part is muted, then removed from the sum.
function distances(t,id){
 const air=reactance.includes(id),k=(air?reactance:losses).indexOf(id);
 const top=air?['ההספק התגובתי של היגב הקווים','בודקים את הקטעים העיליים','מזניחים את ההיגב הטורי של הכבל','במעגל 2 אין קטע עילי']:
  ['הפסדים בקווים בדרך לעומסים','הזרם מחמם את המוליכים','אורך הקו העילי ואורך הכבל בק״מ','לכל זרם מצמידים את האורך שלו'];
 const bottom=air?[sub('ΔQ','L',' = 3 × I² × x₀ × L'),sub('X','l',' = x₀ · l'),'ההתנגדות והקיבול של הכבל עדיין קיימים','באיבר השני מכפילים באורך אפס']:
  [sub('ΔP','L',' = 3 × I² × R₀ × L'),'החימום נוצר לאורך שני סוגי המוליכים',sub('R','l',' = r₀ · l'),'15 km    ·    14 km    ·    16 km'];
 let art=title(top[k])+box(168,60,36,20,sky)+text(265,81,'עילי',sky,28)
   +box(386,60,36,20,violet)+text(476,81,'כבל',violet,28);
 for(const [i,r] of rows.entries()){
  const x=167,y=138+89*i,w=24*r.air,z=24*r.cable;
  const fade=air?(k===1?1-lerp(t):k>=2?0:1):1;
  art+=text(79,y+9,'מעגל '+(i+1),pale,27);
  if(w)art+=box(x,y-21,w,42,sky,'none',4)
    +text(x+w/2,y+10,r.air,'#081d30',28);
  if(fade>0)art+='<g opacity="'+fade+'">'+box(x+w,y-21,z,42,violet,'none',4)
    +text(x+w+z/2,y+10,r.cable,'#081d30',28)+'</g>';
  if(air&&k>=2)art+=box(x+w+3,y-21,z-4,42,'none',dim,4).replace('stroke-width="2"','stroke-width="2" '+dash)
    +text(x+w+z/2,y+10,'×',grey,28);
  if(air&&k>=1)art+=text(626,y+10,r.air+' km',i===1?pink:sky,29);
  if(!air&&k===3)art+=text(626,y+10,r.length+' km',mint,29);
  if(!air&&k===1){
   const rise=7+4*Math.sin(t*4+i);
   for(let j=x+16;j<x+w+z;j+=47)art+=path('M'+j+' '+(y-25)+'q-8 -5 0 -10t0 -'+rise,pink,4);
  }else{
   const track=air&&k>=1?w:w+z;
   if(track)art+=line(x,y+27,x+track*lerp(t,.18*i),y+27,air?gold:pink,4);
   else if(k===3)art+=circle(626,y,38+2*Math.sin(4*t),pink);
  }
 }
 return art+note(bottom[k],air?gold:mint,28);
}

function weighted(t,id){
 const air=reactance.includes(id),k=air?(id==='x'?6:9):losses.indexOf(id);
 const done=k===9,unit=air?'Mvar':'MW',c=air?gold:pink;
 const top=air?(done?'מחברים את התרומות ההשראיות':'היגב לכל קילומטר עילי'):
  ['מעלים כל זרם בריבוע','כופלים כל ריבוע באורך הקו שלו','שלושה מופעים בכל מעגל','התנגדות של כל קילומטר','מוואט למגה־ואט','מחברים את הפסדי שלושת המעגלים'][k-4];
 const term=r=>r.i**2*(air?r.air:r.length);
 const largest=Math.max(...rows.map(term));
 let art=title(top)+text(191,91,k===4?'I²':'I² × L',grey,28)
   +text(548,91,k===4?'A²':k===5?'A² · km':k===6&&!air?'3 × I² × L':air?'3 × 0.4 × I² × L':'3 × 0.15 × I² × L',c,27);
 for(const [i,r] of rows.entries()){
  const y=142+i*84,l=air?r.air:r.length;
  const pow=r.i**2/rows[2].i**2;
  const width=280*(k===4?pow*lerp(t,.19*i):k===5?pow+(term(r)/largest-pow)*lerp(t,.2*i):term(r)/largest);
  const value=3*(air?.4:.15)*term(r)/1e6;
  art+=text(46,y+10,i+1,r.color,28)
    +text(217,y+10,r.i.toFixed(5)+'²'+(k===4?'':' × '+l),pale,28);
  if(done){
   art+=text(552,y+8,value.toFixed(6)+' '+unit,c,28);
   if(width)art+=line(409,y+25,409+width*lerp(t,i*.2),y+25,c,7);
  }else{
   art+=box(409,y-19,280,38,tile,'none',4);
   if(k<6)art+=box(409,y-19,width,38,r.color,'none',4);
   else for(let j=0;j<3;j++)art+=box(409,y-20+j*15,width*lerp(t,.17*j,.88),11,k===6&&!air?r.color:c,'none',3);
   if(!l)art+=text(552,y+10,'0',pale,28);
  }
 }
 const footer=air?(done?sub('Q','X',' ≈ ')+X.toFixed(5)+' Mvar':'3 × 0.4 × Σ(I² × L)'):
  ['I × I = I²','Σ(I² × L)','3 × Σ(I² × L)','3 × 0.15 × Σ(I² × L)','1 MW = 1,000,000 W','ΔP ≈ '+heat.toFixed(5)+' MW'][k-4];
 return art+note(footer,c,33);
}

function capacitanceSum(t,id){
 const k=capacitance.indexOf(id);
 if(id==='capKeys'){
  return title('מציבים מתח בוולט וקיבול בפאראד')
   +text(360,107,qc+'2π · 50 · 5.55 · 10⁻⁶ · 22000²',pale,32)
   +keypad(t,[['2π','×','50','×','5.55'],['×10⁻⁶','×','22000','x²','=']],20,158,680,.13)
   +note('C = 5.55 × 10⁻⁶ F',mint,32);
 }
 if(k<=3){
  const top=['קיבול בין כל מופע לאדמה','סוכמים אורכים לפי סוג המוליך','קיבול למופע לפי אורך המוליכים','שתי התרומות מחוברות במקביל'][k];
  let art=title(top)+flow('M56 90H664',t,sky);
  for(const [j,c] of [violet,sky].entries()){
   const x=185+j*350;
   art+=dot(x,90,c)+path('M'+x+' 90V148m-42 0h84m-84 22h84m-42 0v37',c,5)
    +ground(x,207).replaceAll(sky,c)
    +text(x,271,j?'קטעים עיליים':'כבלים',c,28);
   const data=j?['0.01 μF/km','3 + 0 + 12 = 15 km','15 × 0.01 μF','0.15 μF']:['0.18 μF/km','12 + 14 + 4 = 30 km','30 × 0.18 μF','5.40 μF'];
   art+=text(x,321,data[k],pale,29);
   for(let h=0;h<3;h++)art+=dot(x-27+h*27,148-40*(1-lerp(t,h*.25)),gold,5);
  }
  return art+note(['הקיבול של כבל לק״מ גדול יותר','לכל סוג מוליך קיבול משלו לק״מ','1 μF = 10⁻⁶ F','C = 5.40 + 0.15 = '+C.toFixed(2)+' μF'][k]);
 }
 let art=title(k===4?'שלושה מופעים באותו מתח מופעי':k===5?'מציבים מתח שלוב ומצמצמים':'ההספק התגובתי של הקיבולים');
 if(k===4){
  for(let m=0;m<3;m++){
   const x=116+244*m,c=rows[m].color;
   art+=text(x,103,'L'+(m+1),c,31)+path('M'+x+' 124v46m-44 0h88m-88 25h88m-44 0v39',c,6)
    +ground(x,234).replaceAll(sky,c)
    +arrow(x-73,123,x-73,234,c,t,.3*m,5)+text(x,319,phaseSquared+' · ω · C',c,30);
  }
  return art+note(qc+'3 · '+phaseSquared+' · ω · C',mint,35);
 }
 art+=text(178,131,qc+'3 ×',pale,34)+frac(351,119,126,'U²','3',pale,36)+text(518,131,'× ω · C',pale,34);
 for(const [x,y] of [[206,120],[351,149]]){
  const a=lerp(t,0,.82);
  art+=line(x-16,y+19,x-16+32*a,y+19-38*a,pink,5);
 }
 art+=text(360,223,qc+'U² · 2πf · C',mint,34);
 if(k===6)art+=text(360,302,'22000² × 2π × 50 × 5.55 × 10⁻⁶',sky,31);
 else art+=text(360,310,phaseSquared+' = U² ÷ 3',sky,33);
 return art+note(k===6?sub('Q','C',' ≈ ')+Qc.toFixed(5)+' Mvar':'המתח בריבוע מבטל את הגורם שלוש',mint,30);
}

// One scale for the opposing var contributions. The supply covers only
// the difference. The full triangle below is drawn at the load's true PF.
function opposite(t,id){
 const k=balance.indexOf(id),x=261,y=297,h=183,q=h*Qc/X;
 const shift=k===2?lerp(t,0,1.35):0;
 const a=x+210*(1-shift),b=y-h;
 let art=title(['כיווני ההספק התגובתי','הסימן נקבע לפי כיוון התרומה','מחסרים את התמיכה הקיבולית'][k])
  +line(27,y,693,y,dim,3,dash)+arrow(x,y,x,b,gold,k?60:t)
  +arrow(a,b,a,b+q,sky,k?60:t,.35)
  +text(132,119,'היגב טורי',gold,28)+text(132,171,(k?'+':'')+X.toFixed(5),gold,31)
  +text(579,119,'קיבול',sky,28)+text(579,171,(k?'−':'')+Qc.toFixed(5),sky,31);
 if(k===1){
  for(const [start,c] of [[44,gold],[495,sky]])art+=line(start,197,start+167*lerp(t),197,c,4);
 }
 if(k===2){
  art+=arrow(320,y,320,b+q,mint,t,1.2,7)+line(x,b+q,334,b+q,mint,3,dash)
   +text(512,278,'+'+(X-Qc).toFixed(5)+' Mvar',mint,28);
 }
 return art+note(['הקיבול מספק חלק מהדרישה ההשראית',sub('Q','A',' = ')+sub('Q','L',' + ')+sub('Q','X',' − ')+sub('Q','C'),'15.6 + 1.19256 − 0.84389'][k]);
}

function supply(t,id){
 if(id==='magnitude'){
  return title('מחשבים את אורך היתר')
   +triangle(t*1.6,2,Pa,Qa,Sa,angle,true)
   +note('√(21.88502² + 15.94867²)',sky,31);
 }
 const k=balance.indexOf(id)-3;
 if(k<5){
  const top=['רכיב פעיל בנקודה A','רכיב תגובתי בנקודה A','מחברים את שני הרכיבים','אורך היתר הוא ההספק המדומה','הזווית בין ההספק המדומה לציר הפעיל'][k];
  const foot=['20.8 + 1.08502 ≈ '+Pa.toFixed(5)+' MW','15.6 + 1.19256 − 0.84389 ≈ '+Qa.toFixed(5)+' Mvar',
   Pa.toFixed(5)+' + j'+Qa.toFixed(5)+' MVA',Sa.toFixed(2)+' MVA',Sa.toFixed(2)+' ∠ '+angle.toFixed(2)+'° MVA'][k];
  let art=title(top,29)+triangle(t,k,Pa,Qa,Sa,angle,true);
  if(k===4){
   art+=text(526,105,'tan⁻¹(Q ÷ P)',sky,30);
   art+=keypad(t,[['SHIFT','tan']],399,270,260,.47);
  }
  return art+note(foot,mint,k===1?27:31);
 }
 const ratio=Sa/35,extent=570*ratio;
 let art=title(k===5?'השוואה להספק הנקוב של השנאי':'בדיקת היגיון · רשת תקינה')
  +text(183,103,'ההספק בנקודה A',mint,28)+text(540,103,Sa.toFixed(2)+' MVA',mint,34)
  +box(75,135,570,46,tile)+box(75,135,extent*(k===5?lerp(t,0,2.1):1),46,mint)
  +text(183,249,'ההספק הנקוב',gold,28)+text(540,249,'35 MVA',gold,34)
  +box(75,276,570,46,tile)+box(75,276,570,46,gold);
 if(k===6)art+=path('M'+(75+extent)+' 181v22M'+(75+extent)+' 264v66',pale,3,dash)
   +line(75+extent,335,75+extent+(570-extent)*lerp(t),335,sky,4);
 return art+note(k===5?'27.08 MVA &lt; 35 MVA':'ההספק בנקודה A גדול מעט מסכום העומסים',mint,k===5?32:27);
}

function change(t,id){
 const k=extension.indexOf(id);
 if(k<2){
  const shift=k===0?lerp(t,.4,3):1;
  let art=title(k===0?'מה יקרה בהחלפת קו עילי בכבל?':'אותו אורך · קיבול גדול יותר')
   +text(121,95,'קו עילי',sky,29)+text(537,95,'כבל',violet,29)
   +path('M55 192L113 116L171 192M76 158H149M63 137H163',sky,5)
   +path('M552 192L610 116L668 192M573 158H646M560 137H660',sky,5);
  if(shift<1)art+='<g opacity="'+(1-shift)+'">'+path('M163 137Q359 193 560 137',sky,6)+'</g>';
  art+=line(23,201,697,201,grey,3)+path('M113 193V237H'+(113+497*shift)+(shift===1?'V193':''),violet,8)
   +text(152,292,'0.01 μF/km',sky,29)+text(538,292,'0.18 μF/km',violet,29);
  if(k===1)art+=box(44,315,247/18,16,sky)+box(420,315,247*lerp(t),16,violet);
  return art+note(k===0?'לקילומטר כבל יש כאן פי 18 קיבול':'הקיבול גדל ואיתו זרם הטעינה');
 }
 const a=lerp(t,0,2.6),span=173+91*a;
 return title(k===2?'נדרש זרם גדול יותר בסליל':'מתח ותדר קבועים · שינוי ההשראות')
  +text(515,98,'התרומה הקיבולית',sky,29)+arrow(360,145,360+span,145,sky,60,0,9)
  +arrow(360,145,360-span,145,gold,60,0,9)
  +line(360,117,360,173,pale,3)+text(201,211,'זרם הסליל',gold,29)
  +text(135,295,k===2?'C ↑':sub('I','L',' ↑'),mint,39)
  +text(551,295,k===2?sub('I','L',' ↑'):sub('L','P',' ↓'),gold,39)
  +arrow(233,281,482,281,pale,t,0,5)
  +note(k===2?'לקיזוז מלא מגדילים גם את זרם הסליל':'להגדלת הזרם מקטינים את ההשראות');
}

export function power(t,id){
 if(grid.includes(id)||id==='phaseU')return network(t,id);
 if(loads.includes(id))return loadSum(t,id);
 if(currents.includes(id))return current(t,id);
 if(losses.includes(id)||reactance.includes(id)){
  return Math.max(losses.indexOf(id),reactance.indexOf(id))<4?distances(t,id):weighted(t,id);
 }
 if(capacitance.includes(id)||id==='capKeys')return capacitanceSum(t,id);
 if(id==='magnitude')return supply(t,id);
 if(balance.includes(id))return balance.indexOf(id)<3?opposite(t,id):supply(t,id);
 if(extension.includes(id))return change(t,id);
 throw Error('Unknown Q7 power illustration '+id);
}

// Summer B 2025, Q4, figures 05–08. All animation time is relative to a cue.
// P is electrical input in this pass. Round for display only, never between steps.
import {mint,sky,gold,pink,pale,dim,text,box,dot,line,path,lerp,arrow} from '../s26/board.mjs';

const violet='#ccafff',tile='#14334c',ink='#081d30';
const title=s=>text(360,41,s,pale,33);
const note=(s,c=mint,size=31)=>box(10,358,700,65,tile)+text(360,401,s,c,size);
const sub=(a,b,tail='')=>a+'<tspan dy="7" font-size="70%">'+b+'</tspan>'+(tail?'<tspan dy="-7">'+tail+'</tspan>':'');
const frac=(x,y,w,num,den,c)=>text(x,y-14,num,c,34)+line(x-w/2,y,x+w/2,y,c,3)+text(x,y+40,den,c,34);
const bar=(x,y,w,c,t,d=0,h=18)=>box(x,y,w*lerp(t,d,.8),h,c,'none',5);
const groups=[['דירות','D',425,.95],['לוחות קומתיים','F',35,.94],['מנועים','M',105,.84]]
 .map(([name,id,p,pf])=>({name,id,p,pf,q:p*Math.tan(Math.acos(pf))}));
const P=groups.reduce((sum,g)=>sum+g.p,0),Q=groups.reduce((sum,g)=>sum+g.q,0);
const S=Math.hypot(P,Q),U=400,Ib=S*1000/(Math.sqrt(3)*U),In=15000/(Math.sqrt(3)*U*groups[2].pf);
const active=['triP','triQ','triS','triPhi'];
const derivation=['triBook','triBookP','triBookQ','triEqual','triSin','triTan','triInv'];
const keys=['deg','acosKeys','acosValue','qdP','qdTan','qdCos','qdClose','qd','qfKeys','qf','qmKeys','qm'];
const vector=['gridPQ','gridHyp','gridKeys','gridS'];
const book=['gridBook','gridBookP','gridBookS','gridRight','motorBook'];
const current=['gridVA','gridDiv','gridI','motorW','motorKeys','motorIn'];
export const powerStages=['pfGroups',...active,...derivation,...keys,'qsumKeys','qsum',...vector,...book,...current,
 'gridRounding','grid800','grid1000','motorSeven','motorStart'];

function factors(t){
 let s=title('איזה מקדם הספק מתאים לכל עומס?');
 for(const [i,{name,p,pf,q}] of groups.entries()){
  const y=119+84*i;
  s+=box(12,y-56,696,76,tile)+text(580,y-8,name,pale,29)+text(370,y-8,p+' kW',mint,30)
    +text(193,y-8,pf,sky,31)+path('M28 '+y+'h90v-'+90*q/p,dim,3)
    +arrow(28,y,118,y-90*q/p,gold,t*1.4,i*.35,5);
 }
 return s+box(10,358,700,65,tile)+text(480,401,'דירוג הגנרטור בלבד',gold,31)+text(171,401,'cos φ = 0.80',gold,30);
}

// The relative positions of P, Q, S and the angle stay fixed as each edge is added.
function triangle(t,id){
 const k=active.indexOf(id);
 let s=title(['הספק פעיל · הבסיס','הספק תגובתי · הניצב האנכי','הספק מדומה · אורך היתר','הזווית שבין הבסיס ליתר'][k])
  +path('M70 290H500V75Z',dim,3,'stroke-dasharray="8 10"')
  +arrow(70,290,500,290,mint,k===0?t:60)+dot(70,290,mint)+text(285,336,'P  ·  kW',mint,36);
 if(k>0)s+=path('M474 290v-26h26',pale,3)+arrow(500,290,500,75,violet,k===1?t:60)+text(605,192,'Q  ·  kvar',violet,33);
 if(k>1)s+=arrow(70,290,500,75,gold,k===2?t:60)
   +'<g transform="translate(270 165) rotate(-26.565)">'+text(0,0,'S  ·  kVA',gold,35)+'</g>';
 if(k===3){
  const a=Math.atan(.5)*lerp(t,0,.9);
  s+=path('M175 290A105 105 0 0 0 '+(70+105*Math.cos(a))+' '+(290-105*Math.sin(a)),sky,6)+text(213,268,'φ',sky,37);
 }
 return s+note(['מתחילים בפינה השמאלית','הניצבים מאונכים זה לזה','מחברים את ראשית החץ לקצה העליון','PF = cos φ'][k],[mint,violet,gold,sky][k]);
}

function derive(t,id){
 const a=id==='triBookP',b=id==='triBookQ',source=id.startsWith('triBook');
 const c=a?mint:b?violet:gold;
 const y=source?140:126;
 let s=title(source?'נוסחאון מה״ט · פברואר 2026 · עמ׳ 6':'מהספק פעיל להספק תגובתי');
 if(source){
  if(a||b)s+=box(a?131:430,65,250,143,tile,c);
  s+=text(79,y+12,'S =',gold,38)+frac(208,y,124,'P','cos φ',mint)+text(325,y+12,'∠φ°',sky,35)
    +text(405,y+12,'=',pale,37)+frac(508,y,124,'Q','sin φ',violet)+text(625,y+12,'∠φ°',sky,35);
  s+=arrow(47,320,294,320,mint,a?t:60,0,5)+arrow(294,320,294,223,violet,b?t:60,0,5)
    +arrow(47,320,294,223,gold,t,0,5)+path('M124 320A77 77 0 0 0 118.7 291.9',sky,4)+text(166,309,'φ',sky,28)
    +text(505,286,'אותו חץ, אותה זווית',pale,30);
  return s+note('שני ביטויים לאותו הספק מרוכב',c);
 }
 const equal=id==='triEqual',sin=id==='triSin',tan=id==='triTan';
 if(equal||sin){
  s+=frac(225,y,142,'P','cos φ',mint)+text(359,y+12,'=',pale,38)+frac(492,y,142,'Q','sin φ',violet);
  if(equal)return s+arrow(150,319,355,220,gold,t)+text(477,277,'|S|',gold,44)+note('משווים את אורכי החצים',gold);
  s+=text(87,y+10,'sin φ ×',gold,29)+text(631,y+10,'× sin φ',gold,29)
    +line(445,y+47,445+96*lerp(t),y+47-39*lerp(t),gold,4)+line(603,y+16,603+76*lerp(t),y+16-31*lerp(t),gold,4);
 }else if(tan){
  s+=text(264,y+12,'Q = P ×',pale,37)+frac(466,y,142,'sin φ','cos φ',sky);
 }else{
  s+=text(176,127,'PF = cos φ',sky,34)+arrow(295,116,389,116,sky,t)+text(540,127,'φ = cos⁻¹(PF)',gold,34);
 }
 s+=arrow(360,188,360,235,sky,t*1.4,.32,5);
 if(sin)s+=text(265,299,'Q = P ×',pale,37)+frac(466,287,142,'sin φ','cos φ',sky);
 else s+=text(360,300,tan?'Q = P × tan φ':'Q = P × tan(cos⁻¹(PF))',gold,39);
 return s+note(sin?'כופלים את שני האגפים בסינוס הזווית':tan?'היחס בין הסינוס לקוסינוס הוא טנגנס':'בעומס השראתי ההספק התגובתי חיובי',mint,29);
}

// Each key row represents consecutive operations, read from left to right.
// An accent follows the next key and stays on the last key after playback.
function keypad(t,labels,y=248,step=.41){
 const widths=labels.map(k=>Math.max(50,k.length*18+20));
 const n=labels.length,w=widths.reduce((a,b)=>a+b,0)+7*(n-1);
 const k=Math.min(n-1,Math.floor(Math.max(0,t)/step));
 let s='',x=(720-w)/2;
 for(let i=0;i<n;i++){
  const c=i===k?gold:i<k?mint:dim,h=i===k?5*lerp(t,i*step,step*.64):0;
  s+=box(x,y+6,widths[i],60,ink)+box(x,y+h,widths[i],57,i===k?gold:tile,c)
    +text(x+widths[i]/2,y+39+h,labels[i],i===k?ink:pale,28);
  x+=widths[i]+7;
 }
 return s;
}
function calculator(t,id){
 if(id==='deg')return title('מכוונים את המחשבון למעלות')
  +text(360,121,'cos φ = 0.95',sky,35)
  +box(60,194,180,79,tile,gold)+text(150,246,'DEG',gold,39)
  +box(270,194,180,79,tile)+text(360,246,'RAD',pale,36)
  +box(480,194,180,79,tile)+text(570,246,'GRA',pale,36)
  +arrow(150,339,150,285,gold,t*1.6)+note('התוצאה תתקבל במעלות',gold);
 const angle=id.startsWith('acos'),row=id.startsWith('qf')?1:id.startsWith('qm')?2:0;
 const {name,id:letter,p,pf,q}=groups[row];
 const done=['qd','qf','qm'].includes(id),result=angle?id==='acosValue':done;
 const partial={
  acosKeys:['cos⁻¹(0.95)',['SHIFT','cos','0.95',')','='],'ממקדם ההספק מקבלים זווית'],
  acosValue:['cos⁻¹(0.95)',['SHIFT','cos','0.95',')','='],'φ ≈ 18.19°'],
  qdP:['425 ×',['425','×'],'מקלידים את ההספק הפעיל של הדירות'],
  qdTan:['425 × tan(',['tan'],'הטנגנס פותח את הסוגריים החיצוניים'],
  qdCos:['425 × tan(cos⁻¹(0.95',['SHIFT','cos','0.95'],'מוצאים את הזווית בלי לעגל'],
  qdClose:['425 × tan(cos⁻¹(0.95))',[')',')','='],'סוגרים את הקוסינוס ההפוך ואז את הטנגנס']};
 const [expr,press,caption]=partial[id]||[p+' × tan(cos⁻¹('+pf+'))',[String(p),'×','tan','SHIFT','cos',String(pf),')',')','='],
  done?sub('Q',letter,' ≈ '+q.toFixed(3)+' kvar'):'מחליפים גם את ההספק וגם את המקדם'];
 return title(name+' · '+(angle?'מציאת הזווית':'חישוב ההספק התגובתי'))
  +box(18,72,684,146,ink,dim)+text(85,117,'DEG',sky,28)
  +text(664,117,angle?'cos φ = 0.95':p+' kW    ·    cos φ = '+pf,mint,29,'end')
  +text(360,183,expr,pale,38)+keypad(result?(press.length-1)*.41+t:t,press)
  +note(caption,result?gold:mint,result?35:28);
}

function sumQ(t,id){
 let s=title('מחברים את שלושת הרכיבים התגובתיים');
 let x=38;
 for(const [i,{id:letter,q}] of groups.entries()){
  const w=640*q/Q,c=[violet,sky,mint][i],y=101+i*64;
  s+=text(91,y,sub('Q',letter),c,32)+text(260,y,q.toFixed(3)+' kvar',c,29)
   +bar(412,y-20,264*q/groups[0].q,c,t,i*.2)+bar(x,266,w-3,c,t,i*.45);
  x+=w;
 }
 return s+text(360,332,sub('Q','D',' + ')+sub('Q','F',' + ')+sub('Q','M'),pale,31)
  +note(id==='qsum'?sub('Q','Σ',' ≈ '+Q.toFixed(3)+' kvar'):'מחברים את הערכים המלאים מהזיכרון',gold);
}

// Head-to-tail addition, with both axes drawn to the same scale.
function resultant(t,id){
 const combine=id==='gridPQ',hyp=id==='gridHyp',answer=id==='gridS';
 const scale=420/P,y=263,h=Q*scale;
 let s=title(combine?'חיבור וקטורים · כל ציר בנפרד':'אורך החץ הכולל לפי פיתגורס');
 let x=65,v=y;
 s+=arrow(x,y,485,y,mint,combine?t:60)+text(275,307,'565 kW',mint,32)
   +arrow(485,y,485,y-h,violet,combine?t:60,.65)+text(595,201,'220.217…',violet,29)+text(595,235,'kvar',violet,29)
   +path('M462 263v-23h23',dim,3);
 if(combine){
  for(const [i,{p,q}] of groups.entries()){
   const u=x+p*scale,r=v-q*scale;
   s+=arrow(x,v,u,r,[sky,pale,gold][i],t*1.1,i*1.15,5);
   x=u;v=r;
  }
  return s+note(sub('S','Σ',' ≈ (565 + j220.217) kVA'),gold);
 }
 s+=arrow(65,y,485,y-h,gold,hyp||answer?t:60)+
  '<g transform="translate(245 157) rotate(-21.294)">'+text(0,0,answer?'606.40 kVA':sub('|S','Σ','| = ?'),gold,31)+'</g>';
 if(hyp)return s+note(sub('|S','Σ','| = √(')+sub('P','Σ','² + ')+sub('Q','Σ','²)'),gold,34);
 if(answer)return s+note(sub('|S','Σ','| ≈ '+S.toFixed(2)+' kVA'),gold,35);
 return s+text(360,346,'√(565² + Ans²)',pale,30)+keypad(t,['√','565','x²','+','Ans','x²','→','='],357);
}

function currentFormula(t,id){
 const motor=id==='motorBook',left=motor||id==='gridBookP',right=id==='gridRight'||id==='gridBookS';
 const a=left?mint:pale,b=right?gold:pale;
 let s=title('נוסחאון מה״ט · פברואר 2026 · עמ׳ 20');
 if(left||right)s+=box(left?137:478,78,left?278:214,135,tile,left?mint:gold);
 s+=text(77,164,sub('I','max',' ='),pale,35)
   +frac(276,151,247,sub('P','max'),'√3 · '+sub('U','n',' · cos φ'),a)
   +text(445,164,'=',pale,35)+frac(585,151,165,sub('S','max'),'√3 · '+sub('U','n'),b);
 if(left||right)s+=arrow(left?276:585,225,left?276:585,268,left?mint:gold,t,0,5);
 if(!left&&!right){
  s+=dot(90,240,mint)+dot(90,323,violet)+text(137,248,sub('L','1'),mint,28)+text(137,331,sub('L','2'),violet,28)
   +arrow(90,310,90,253,sky,t,0,5)+arrow(90,253,90,310,sky,t,0,5);
 }
 s+=text(360,319,motor?'P = 15 kW      ·      cos φ = 0.84':right?'S ≈ 606.40 kVA':sub('U','n',' = 400 V'),left?mint:right?gold:sky,35);
 return s+note(motor?'למנוע אחד ידועים ההספק הפעיל והמקדם':right?'מציבים ישירות את ההספק המדומה':'מתח שלוב נקוב בין שני מופעים',left?mint:right?gold:sky,29);
}

function substitute(t,id){
 const motor=id.startsWith('motor'),convert=id==='gridVA'||id==='motorW',done=id==='gridI'||id==='motorIn';
 const num=motor?'15,000':'606.399769… × 1,000',den=motor?'√3 × 400 × 0.84':'√3 × 400';
 const symbol=sub('I',motor?'n':'b',' =');
 let s=title(motor?'זרם נקוב של מנוע יחיד':'זרם העבודה בחיבור לבניין אחד');
 if(convert){
  s+=text(158,148,motor?'15 kW':'606.399… kVA',gold,34)+text(363,108,'× 1,000',sky,28)
   +arrow(296,135,415,135,sky,t)+text(566,148,motor?'15,000 W':'606,399.769… VA',mint,30)
   +keypad(t,[motor?'15':'Ans','×','1,000'],231);
  return s+note(motor?'מציבים את הספק הכניסה בוואט':'משתמשים בתוצאה המלאה שבמחשבון',mint,29);
 }
 s+=text(108,154,symbol,sky,38)+frac(413,139,445,num,den,pale);
 if(done){
  s+=text(360,276,motor?'15,000 ÷ (√3 × 400 × 0.84)':'Ans × 1,000 ÷ (√3 × 400)',sky,33)
   +arrow(360,295,360,342,gold,t*2,0,5);
  return s+note(sub('I',motor?'n':'b',' ≈ '+(motor?In:Ib).toFixed(2)+' A'),gold,36);
 }
 return s+keypad(t,['÷','(','√3','→','×','400',...(motor?['×','0.84']:[]),')','='],243)
  +note('יוצאים מהשורש וסוגרים את כל המכנה',mint,29);
}

function connection(t,id){
 if(id==='gridRounding'){
  return title('השוואת התוצאות · זרם למופע')
   +text(182,118,'פתרון אורט, עמ׳ 9',sky,29)+text(538,118,'בחישוב מלא',mint,29)
   +box(31,148,302,89,tile,sky)+box(387,148,302,89,tile,mint)
   +text(182,208,'875.25 A',sky,40)+text(538,208,'875.26 A',mint,40)
   +arrow(182,253,282,306,sky,t)+arrow(538,253,438,306,mint,t)+text(360,318,'0.01 A',gold,34)
   +note('שומרים על הדיוק עד סוף החישוב');
 }
 const full=id==='grid1000',c=full?mint:pink;
 let s=title('בדיקת גודל החיבור לכל מופע');
 const max=full?1000:800;
 s+=text(370,106,'875.26 A',gold,34)+bar(60,126,600*Ib/1000,gold,t)
   +bar(60,212,600*max/1000,c,t,.3)+text(370,282,max.toLocaleString('en-US')+' A',c,36)
   +line(60+600*Ib/1000,110,60+600*Ib/1000,247,gold,3,'stroke-dasharray="6 7"');
 return s+text(360,334,full?'אלף אמפר לכל אחד משלושת המופעים':'הזרם המחושב גבוה מגודל החיבור',pale,28)
  +note(full?'3 × 1,000 A':'800 A &lt; 875.26 A',c,36);
}

function starting(t,id){
 const answer=id==='motorStart';
 let s=title('מנוע אחד · זרם עבודה מול זרם התנעה')
  +text(540,101,'בעבודה רגילה',mint,30)+text(178,101,'25.77 A',mint,31)
  +bar(48,123,84,mint,60,0,33)
  +text(540,218,'ברגע ההתנעה',gold,30)+text(178,218,sub('7 × I','n'),gold,32);
 for(let i=0;i<7;i++)s+=bar(48+90*i,239,84,gold,answer?60:t*2,i*.48,33);
 if(answer)s+=bar(48,277,624,gold,t,0,4);
 return s+text(360,332,sub('I','start',' = 7 × ')+sub('I','n'),pale,35)
  +note(answer?sub('I','start',' ≈ '+(7*In).toFixed(2)+' A'):'מכפילים בשבע את הזרם המלא שבזיכרון',gold,answer?36:29);
}

export function power(t,id){
 if(id==='pfGroups')return factors(t);
 if(active.includes(id))return triangle(t,id);
 if(derivation.includes(id))return derive(t,id);
 if(keys.includes(id))return calculator(t,id);
 if(id==='qsum'||id==='qsumKeys')return sumQ(t,id);
 if(vector.includes(id))return resultant(t,id);
 if(book.includes(id))return currentFormula(t,id);
 if(current.includes(id))return substitute(t,id);
 if(['gridRounding','grid800','grid1000'].includes(id))return connection(t,id);
 if(id==='motorSeven'||id==='motorStart')return starting(t,id);
 throw Error('Unknown power cue '+id);
}

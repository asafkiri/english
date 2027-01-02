// Summer B 2025 Q2. Time is local to the narrated step, including after a seek.
import {mint,sky,gold,pink,pale,dim,text,box,dot,line,path,lerp,arrow,polar,flow} from '../s26/board.mjs';

const ink='#091d2e',tile='#15334b',muted='#b5cbe1',violet='#c6aeff';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const ring=(x,y,r,c,w=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const title=s=>text(360,43,s,pale,33);
const note=(s,c=mint)=>box(10,360,700,62,tile)+text(360,402,s,c,31);
const trace=(d,c,t,delay=0,w=5)=>path(d,c,w,`pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-lerp(t,delay,.78)}"`);
const dash='stroke-dasharray="8 10"';
const grow=(x,y,width,h,c,t,delay=0)=>box(x,y,width*lerp(t,delay,.8),h,c,'none',4);

// Symbols in the same groups and order as the source table.
const appliances=[
 ['דוד','2.5','M-22 15v-30a22 11 0 0 1 44 0v30a22 11 0 0 1-44 0M-22 -15a22 11 0 0 0 44 0M-10 25v6M10 25v6M-10 11h20'],
 ['תנור','3','M-27 -27h54v54h-54ZM-27 -10h54M-17 0h34v17h-34ZM-16 -19h1M-5 -19h1M14 -19h1'],
 ['כביסה','2','M-26 -30h52v60h-52ZM-26 -14h52M-15 -22h8M14 -22h1M-16 7a16 16 0 1 0 32 0a16 16 0 1 0-32 0M-15 7q8 -7 15 0t15 0'],
 ['מיזוג','1.5','M-34 -22h68v25h-68ZM-25 -5h50M17 -14h8M-17 12q0 12 -10 12M0 12v16M17 12q0 12 10 12'],
 ['עמדת טעינה','11','M-27 26v-52h36v52M-32 26h46M-18 -17h18v12h-18ZM9 -4q7 0 7 8v7a7 7 0 0 0 14 0v-21M23 -14h14v6h-14ZM26 -14v-10M34 -14v-10'],
 ['בתי תקע','15 × 1','M-28 -28h56v56h-56ZM-20 0a20 20 0 1 0 40 0a20 20 0 1 0-40 0M-9 -7l3 3M9 -7l-3 3M0 7v5']
];
function symbol(i,x,y,s,c){
 const d=i===6?'M-9 10l-5 -9a17 17 0 1 1 28 0l-5 9ZM-8 19h16M-4 26h8':appliances[i][2];
 return `<g transform="translate(${x} ${y}) scale(${s})">${path(d,c,4)}</g>`;
}
function groups(t,stage){
 const k=stage==='factor';
 const rows=[['מכשירים',0,4,sky],['טעינה ושקעים',4,2,violet],['תאורה',6,1,gold]];
 return title(k?'מקדם התלכדות לכל קבוצה':'צרכנים במבנה אחד')
  +rows.map(([label,first,n,c],i)=>{
   const y=66+96*i;
   return box(12,y,696,85,tile)+text(579,y+53,label,pale,29)
    +repeat(n,j=>symbol(first+j,401-j*74,y+42,.86,c))
    +trace(`M446 ${y+8}v68`,c,t,i*.32,6)
    +(k?text(71,y+53,'k'+['₁','₂','₃'][i],c,35):dot(64,y+42,c,6+5*lerp(t,i*.32,.6)));
  }).join('')+note(k?'מכפילים במקדם פעם אחת בכל קבוצה':'לכל מבנה אותה טבלת צרכנים',sky);
}
function applianceSum(t,stage,second){
 const n=second?2:4,w=688/n,c=second?violet:sky;
 const show=stage==='sum9'||stage==='sum26';
 let s=title(second?'קבוצה שנייה  ·  טעינה ובתי תקע':'קבוצה ראשונה  ·  ארבעה מכשירים');
 for(let i=0;i<n;i++){
  const x=360+((n-1)/2-i)*w,index=i+(second?4:0);
  const [name,val]=appliances[index];
  s+=box(x-w/2+5,68,w-10,170,tile)+symbol(index,x,111,1,c)
    +text(x,175,name,pale,29)+text(x,220,val,c,35)
    +trace(`M${x} 241V274H360`,c,t,i*.17,4);
 }
 return s+dot(360,274,c,7)+text(360,334,show?(second?'26 kW':'9 kW'):'Σ = ?',c,39)
  +note(show?'הספק מותקן לפני מקדם ההתלכדות':second?'סופרים חמישה עשר בתי תקע':'ההספק לכל מכשיר בקילוואט',c);
}
function weighted(t,stage,second){
 const answer=stage==='firstLoad'||stage==='secondLoad';
 const [installed,k,used,c]=second?[26,.2,5.2,violet]:[9,.3,2.7,sky];
 return title(second?'ההספק לחישוב  ·  טעינה ובתי תקע':'ההספק לחישוב  ·  מכשירים')
  +text(360,106,'הספק מותקן',pale,30)+text(360,155,installed+' kW',c,39)
  +repeat(10,i=>box(42+64*i,187,59,59,tile,dim,5)+(i<k*10?grow(42+64*i,187,59,59,c,t,i*.22):''))
  +text(360,319,'× '+k+'   →   '+(answer?used+' kW':'?'),c,39)
  +note(second?'לוקחים שתי עשיריות מהסכום':'לוקחים שלוש עשיריות מהסכום',c);
}
function lights(t,stage){
 const show=stage==='thirdLoad';
 return title('קבוצה שלישית  ·  תאורה')
  +repeat(10,i=>{
   const x=122+i%5*119,y=i<5?111:202;
   return symbol(6,x,y,1.22,gold)+dot(x,y-8,gold,12*lerp(t,i*.12,.3));
  })
  +text(360,312,'10 × 0.1 × 1'+(show?' = 1 kW':' = ? kW'),gold,35)
  +note('מקדם אחד משאיר את ההספק במלואו',gold);
}
function sum(t,stage){
 const items=[[2.7,sky,'מכשירים'],[5.2,violet,'טעינה ושקעים'],[1,gold,'תאורה']];
 let x=672;
 return title('מחברים את תוצאות שלוש הקבוצות')
  +items.map(([value,c,name],i)=>{
   const u=587-i*227,w=624*value/8.9;
   x-=w;
   return box(u-108,72,216,116,tile)+text(u,113,name,pale,28)+text(u,162,value+' kW',c,32)
    +grow(x,246,w-3,61,c,t,.34*i);
  }).join('')+line(48,327,672,327,muted,3)+line(48,318,48,336,muted,3)+line(672,318,672,336,muted,3)
  +note(stage==='add'?'2.7 + 5.2 + 1 = ?':'8.9 kW');
}
function comparison(t,stage){
 if(stage==='installed')return title('אותו מבנה  ·  שני נתונים')
  +text(681,109,'כל ההספק המותקן',pale,30,'start')+text(41,109,'36 kW',sky,33,'start')
  +grow(41,136,638,50,sky,t)
  +text(681,258,'אחרי התלכדות',pale,30,'start')+text(41,258,'8.9 kW',mint,33,'start')
  +grow(41,282,638*8.9/36,50,mint,t,.25)+note('לזרם העבודה משתמשים בהספק המחושב');
 if(stage==='double')return title('סעיף א׳  ·  רק מבנה א׳')
  +[0,1].map(i=>{
   const x=i?195:525,c=i?muted:mint;
   return box(x-118,134,236,132,tile,c,3)+path(`M${x-136} 134l136 -66 136 66`,c,6)
     +text(x,184,i?'מבנה ב׳':'מבנה א׳',pale,31)+text(x,239,'8.9 kW',c,36)
     +(i?trace('M74 91L318 280M316 91L74 280',pink,t,0,8):'');
  }).join('')+text(360,333,'8.9 + 8.9 = 17.8 kW',pink,33)
  +note('סכום שני המבנים אינו נדרש כאן',pink);
 return title('ממירים קילוואט לוואט')
  +box(19,121,235,133,tile,sky)+text(136,201,'8.9 kW',sky,39)
  +arrow(266,188,449,188,gold,t*1.4)+text(355,145,'× 1,000',gold,31)
  +box(463,121,238,133,tile,mint)+text(582,201,'8,900 W',mint,39)
  +note('ליד מתח בוולטים מציבים הספק בוואטים');
}

// The same symmetric source provides both the line-to-line and phase voltages.
function supply(t,stage){
 const between=stage==='line',nominal=stage==='nominal';
 const x=196,y=222,r=144;
 const [a,b,c]=[90,-30,-150].map(d=>polar(x,y,r,d));
 let s=title(between?'בין שני מופעים':'בין מופע לאפס');
 for(const [i,[u,v]] of [a,b,c].entries()){
  s+=line(x,y,u,v,dim,6)+dot(u,v,i===0||i===1&&between?sky:dim,8);
 }
 const start=between?b:[x,y];
 s+=line(...start,...a,gold,4,dash)+arrow(...start,...a,gold,t,0,5)
   +dot(x,y,mint,8)+text(166,225,'N',mint,29)+text(147,87,'L1',sky,28)
   +text(354,312,'L2',between?sky:muted,28)+text(36,312,'L3',muted,28);
 const value=nominal?'230 V':between?'400 V':'230.94 V';
 return s+box(392,77,315,252,tile)
  +text(549,138,between?'L1 – L2':'L1 – N',gold,38)
  +text(549,207,nominal?'ערך נקוב מקובל':between?'מתח קווי':'400 ÷ √3',pale,31)
  +text(549,282,value,sky,41)
  +note(nominal?'משתמשים בערך הנקוב לאורך התרגיל':between?'זה המתח הנתון בשאלה':'זה המתח המחושב לפי הרשת',sky);
}
function branch(t,stage){
 const rated=stage==='current';
 return title('מעגל חד־מופעי במבנה א׳')
  +box(42,84,119,244,tile,muted)+text(101,184,'230',pale,35)+text(101,236,'V',pale,35)
  +box(486,84,216,244,tile,mint)+text(594,156,'העומס',pale,32)
  +text(594,211,'8,900 W',mint,35)+text(594,273,'cos φ = 0.95',gold,29)
  +flow('M161 138H486',t,sky)+flow('M486 275H161',t,mint)
  +arrow(368,138,436,138,sky,60)+arrow(243,275,176,275,mint,60)
  +text(101,135,'L',sky,29)+text(101,296,'N',mint,29)
  +text(320,104,rated?'40.73 A':'I = ?',sky,34)
  +text(320,329,rated?'40.73 A':'I = ?',mint,34)
  +note(rated?'אותו גודל זרם במופע ובאפס':'מקדם ההספק מופיע בטבלה',rated?mint:gold);
}
function split(t,stage){
 const assumed=stage==='different';
 let s=title(assumed?'הנחה  ·  חיבור למופעים שונים':'שני מבנים עם דרישה זהה')
  +box(17,78,156,255,tile,sky)+text(95,190,'לוח',pale,30)+text(95,231,'ראשי',pale,30);
 for(const i of [0,1]){
  // Both return conductors face the centre, avoiding a crossing at L2.
  const y=104+i*146,L=i?y+56:y,N=i?y:y+56,c=i?mint:sky;
  s+=box(503,y-40,201,127,tile,c)+text(604,y+12,i?'מבנה ב׳':'מבנה א׳',pale,32)
   +text(604,y+60,'40.73 A',c,32)
   +flow(`M173 ${L}H503`,t,c)+arrow(410,L,478,L,c,60)
   +text(131,L+9,assumed?'L'+(i+1):'L',c,28)
   +line(503,N,292,N,gold,5)+arrow(447,N,392,N,gold,t,0,5);
 }
 return s+line(292,160,292,250,gold,5)+dot(292,205,gold,8)
  +arrow(292,205,173,205,gold,60)+text(233,185,'N',gold,30)
  +note(assumed?'ההפרש בין המופעים הוא 120°':'מה יזרום באפס המשותף?',gold);
}
// Screen y increases downwards. For the two assumed phases, the relative
// reference is the current of building A. Construction stays to scale.
function vectors(t,stage){
 const base=stage==='vectors',tip=stage==='tip',angle=stage==='angle';
 const x=350,y=103,r=246,[a,b]=polar(x,y,r,0),[u,v]=polar(x,y,r,-120);
 const end=a+u-x;
 const [h,k]=polar(x,y,72,angle?-60:-120);
 let s=title(angle?'זווית ביחס לזרם מבנה א׳':tip?'משלימים מקבילית':base?'זרם מבנה א׳ הוא הייחוס':'האלכסון הוא זרם האפס')
  +text(497,85,'א׳',sky,31)+text(196,239,'ב׳',mint,31)
  +text(651,112,'0°',sky,31)
  +arrow(x,y,a,b,sky,base?t*1.5:60)
  +arrow(x,y,u,v,mint,base?t*1.5:60,.35)
  +(stage==='result'?'':trace(`M${x+72} ${y}A72 72 0 0 1 ${h} ${k}`,pale,angle?t:60,0,3)
  +text(angle?487:409,angle?180:212,angle?'−60°':'−120°',pale,28));
 if(!base){
  s+=line(u,v,end,v,dim,4,dash)+line(a,b,end,v,dim,4,dash);
  if(tip){
   s+=arrow(u,v,end,v,sky,t*1.3,0,5)+arrow(a,b,end,v,mint,t*1.3,.27,5);
  }else{
   s+=arrow(x,y,end,v,gold,angle?60:t*1.3)+text(594,319,'N',gold,32);
  }
 }
 return s+dot(x,y,pale,7)
  +note(base?'שני חצים באורך שווה':tip?'מזיזים כל חץ בלי לשנות כיוון':angle?'40.73 ∠ −60° A':'40.73 A',gold);
}
function setting(t,stage){
 const ratio=stage==='ratio',whole=stage==='whole';
 const current=8900/(230*.95);
 if(whole){
  const x=84+552*(current-40);
  return title('דוגמה  ·  כוונון באמפרים שלמים')
   +line(84,206,636,206,muted,5)
   +repeat(11,i=>line(84+55.2*i,187,84+55.2*i,225,i===0?pink:i===10?mint:dim,4))
   +line(x,142,x,241,gold,5)+dot(x,206,gold,8)
   +text(x,119,'40.73 A',gold,36)+arrow(x,166,636,166,mint,t,0,5)
   +text(84,273,'40 A',pink,34)+text(636,273,'41 A',mint,34)
   +text(84,317,'נמוך מדי',pink,28)+text(626,317,'מעל העומס',mint,28)
   +note('רק אם המפסק והמוליך מתאימים',mint);
 }
 const end=49+622*current/50;
 if(stage==='options')return title('דוגמה  ·  שתי דרגות כוונון בלבד')
  +[.5,1].map((k,i)=>{
   const y=113+i*124,c=i?mint:pink;
   return text(49,y-22,(100*k)+'%   ·   '+(50*k)+' A',c,33,'start')
    +box(49,y,622,39,tile)+grow(49,y,622*k,39,c,t,.25*i);
  }).join('')
  +line(end,104,end,297,gold,4,dash)+text(end,87,'40.73 A',gold,31)
  +note('בודקים אם האפס מתאים ל־50 אמפר',gold);
 return title('הזרם הצפוי ביחס לדירוג שנבחר')
   +text(360,112,'מפסק לדוגמה',pale,30)+text(360,159,'50 A',sky,37)
   +box(49,186,622,62,tile,sky,7)+grow(49,186,end-49,62,mint,t)
   +line(end,177,end,267,gold,4)+text(end,319,'40.73 A',mint,37)
   +note(ratio?'מהו החלק מתוך חמישים אמפר?':'81.5%   ·   40.73 A',gold);
}
function onePhase(t,stage){
 const over=stage==='over';
 return title('חלופה  ·  שני המבנים באותו מופע')
  +text(202,111,'מבנה א׳',sky,32)+text(518,111,'מבנה ב׳',mint,32)
  +arrow(44,154,360,154,sky,over?60:t*1.45)
  +arrow(360,154,676,154,mint,over?60:t*1.45,.9)
  +text(202,213,'40.73 A',sky,33)+text(518,213,'40.73 A',mint,33)
  +arrow(44,275,676,275,gold,over?t:0,0,8)
  +text(360,332,over?'81.46 A':'?',gold,38)
  +note(over?'צריך לבדוק מחדש את המפסק והמוליכים':'שני החצים פונים לאותו כיוון',over?pink:gold);
}

export function loadScene(t,stage){
 switch(stage){
  case 'table':case 'factor':return groups(t,stage);
  case 'first':case 'sum9':return applianceSum(t,stage,false);
  case 'second':case 'sum26':return applianceSum(t,stage,true);
  case 'times3':case 'firstLoad':return weighted(t,stage,false);
  case 'times2':case 'secondLoad':return weighted(t,stage,true);
  case 'lights':case 'thirdLoad':return lights(t,stage);
  case 'add':case 'total':return sum(t,stage);
  case 'installed':case 'double':case 'watts':return comparison(t,stage);
  case 'line':case 'phase':case 'nominal':return supply(t,stage);
  case 'pf':case 'current':return branch(t,stage);
  case 'same':case 'different':return split(t,stage);
  case 'vectors':case 'tip':case 'result':case 'angle':return vectors(t,stage);
  case 'ratio':case 'minimum':case 'whole':case 'options':return setting(t,stage);
  case 'both':case 'over':return onePhase(t,stage);
  default:throw Error('Unknown load illustration '+stage);
 }
}

// Summer B 2025, Q5 · One plant, three inductive load panels.
// All motion uses the current cue's elapsed time, including after a seek.
import {mint,sky,gold,pink,pale,dim,text,box,dot,line,path,lerp,arrow,flow,ground} from '../s26/board.mjs';
const ink='#081d30',tile='#14334c',grey='#b9ccdc',violet='#ccafff';
const title=(s,n=32)=>text(360,40,s,pale,n);
const note=(s,c=mint,n=30)=>box(10,358,700,65,tile)+text(360,401,s,c,n);
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const circle=(x,y,r,c,w=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const sub=(s,i,v='')=>s+'<tspan dy="7" font-size="70%">'+i+'</tspan>'+(v?'<tspan dy="-7">'+v+'</tspan>':'');
const dash='stroke-dasharray="7 9"';
const site=['factory','nominal','puzzle','innerDrop','overview','gridS','transformer','nameplate'];
const plate=['iron','copper','dyn','uk','neutral'];
const consumers=['panels','panel1','panel2','panel3','parallel'];
const table=['taps','secondary','primary','tap1','tap2','tap3','tap4','tap5'];
const volts=['voltages','phase','line','rated'];
const hydraulic=['pipe','pressure','friction'];
const power=['book','inductive','polar','calc','polarKeys','phiKeys','keys1','angle1','cos1'];
const panelS=['rect1','p1','q1','rect2','rect3','sumKeys','totalP','totalQ','pq'];
export const loadStages=[...site,...plate,...consumers,...table,...volts,...hydraulic,...power,...panelS];
const panels=[[400,.82],[210,.90],[360,.78]].map(([s,pf])=>{
 const phi=Math.acos(pf);
 return {s,pf,phi,p:s*pf,q:s*Math.sin(phi)};
});
const P=panels.reduce((acc,r)=>acc+r.p,0),Q=panels.reduce((acc,r)=>acc+r.q,0);
const taps=['23.10','22.55','22.00','21.45','20.90'];

function plant(t,id){
 const k=site.indexOf(id),puzzle=k===2,drop=k===3;
 const top=['מפעל גבס · הזנה תלת־מופעית','המתח הנקוב של רשת החשמל','מה הקשר בין שני המתחים?','עומס במפעל ומפל מתח בשנאי','מהרשת ועד לוחות המפעל','הספק הקצר של הרשת','ההספק הנקוב של השנאי','המתחים הנקובים של השנאי'][k];
 const bottom=['רשת, שנאי ומפעל','22 kV = 22,000 V','למה לבחור בדרגה נמוכה מהמתח הנקוב?','זרם בעכבת השנאי גורם למפל מתח','הדרגה קובעת את יחס ההשנאה','250 MVA = 250,000,000 VA','1,600 kVA = 1,600,000 VA','22 kV / 0.4 kV'][k];
 let s=title(top)+text(104,99,k===5?'250 MVA':'22 kV',sky,34)
  +text(351,99,puzzle?'20.90 kV ?':drop?'ΔU = ?':k===6?'1,600 kVA':'שנאי',gold,33)
  +text(604,99,k===7?'400 V':'מפעל',mint,34);
 // Single-line supply. Movement denotes the active feed, not AC polarity.
 s+=path('M34 272L106 129L178 272M51 237H161L77 183H135L51 237M66 205H146M39 156H173M62 156V177M150 156V177M20 274H192',sky,6)
  +dot(150,178,gold,7)+flow('M150 178H209V214H261',t,sky)
  +circle(318,214,57,sky)+circle(384,214,57,mint)
  +flow('M441 214H497V252H519',t,mint);
 if(drop||puzzle)s+=arrow(303,273,383,140,gold,t,0,6);
 s+=path('M516 279V184L571 149V184L626 149V184H680V279ZM647 184V120H670V184',mint,5)
  +repeat(6,i=>box(530+i%3*47,202+35*Math.floor(i/3),32,22,t>i*.18?gold:dim,'none',3));
 s+=text(104,330,k===5?'קצר ברשת':'מתח נקוב',grey,27)
  +text(351,330,k===6?'הספק נקוב':puzzle?'מתח בדרגה':drop?'עכבה פנימית':'שינוי מתח',grey,27)
  +text(604,330,'צרכנים',grey,27);
 return s+note(bottom,puzzle||drop?gold:mint,puzzle?28:31);
}

function equipment(t,id){
 if(id==='neutral'){
  return title('המשני מחובר בכוכב עם אפס נגיש')
   +path('M204 83L148 180L204 277M148 180H32',sky,6)
   +dot(148,180,mint)+text(123,141,'N',mint,34)
   +line(148,180,413,180,mint,7)+dot(295,180,mint)
   +line(295,180,295,286,mint,9)
   +line(295,180,295,180+106*lerp(t),gold,4,dash)
   +line(200,286,415,286,gold,15)+ground(308,304)
   +line(308,286,308,304,sky,4)+text(490,135,'פס האפסים',sky,29)
   +text(542,233,'הארקת שיטה',mint,29)+text(533,302,'פה״פ ראשי',gold,30)
   +note('פס השוואת הפוטנציאלים מחובר לאדמה',mint,28);
 }
 if(id==='dyn'){
  return title('קבוצת החיבורים של השנאי')
   +path('M143 107L42 282H244Z',sky,6)+text(142,240,'D',sky,44)
   +path('M503 95V211L395 281M503 211L610 281',mint,6)
   +dot(503,211,mint)+arrow(503,211,645,211,gold,t,0,5)
   +text(674,220,'N',gold,30)+text(453,168,'yn',mint,37)
   +text(143,330,'משולש בראשוני',sky,26)+text(534,330,'כוכב ואפס במשני',mint,26)
   +note('Dyn11',gold,38);
 }
 if(id==='uk'){
  return title('מתח הקצר באחוזים')
   +text(360,106,'מתח נקוב · בסיס ההשוואה',grey,27)
   +box(55,132,610,38,tile)+box(55,132,610*lerp(t,0,.72),38,sky)
   +text(360,212,'100%',sky,32)+box(55,240,610,38,tile)
   +box(55,240,610*.078*lerp(t,.44,.56),38,gold)
   +text(360,326,sub('U','k',' = 7.8%'),gold,34)
   +note('הנתון ישמש למציאת גודל העכבה');
 }
 const fe=id==='iron',c=fe?sky:gold;
 let s=title(fe?'הפסדים בריקם · בעיקר בליבה':'הפסדי נחושת בזרם נקוב')
  +box(85,91,305,211,'none',fe?sky:dim,18).replace('stroke-width="2"','stroke-width="32"');
 for(const x of [85,390]){
  s+=repeat(6,i=>box(x-42,128+23*i,84,17,fe?'#aa7642':gold,ink,6));
 }
 const glow=.2+.65*(1+Math.sin(t*2.25))/2;
 s+='<g opacity="'+glow+'">'+(fe?line(137,92,335,92,gold,9)+line(137,302,335,302,gold,9)
  :line(85,134,85,258,pink,13,dash)+line(390,134,390,258,pink,13,dash))+'</g>';
 return s+text(559,162,fe?'ריקם':'נחושת',c,30)+text(560,217,fe?'2,600 W':'12,500 W',pale,34)
   +text(556,273,fe?'ליבה':'סלילים',grey,28)
   +note(fe?'גם כשהמשני אינו מזין עומס':'הזרם מחמם את סלילי השנאי',c);
}

function branches(t,id){
 const j=consumers.indexOf(id)-1,all=j<0||j>2;
 let s=title(id==='parallel'?'שלושה לוחות במקביל':'טבלת העומסים של המפעל')
  +circle(78,206,43,sky)+circle(130,206,43,mint)+flow('M173 206H230',t,mint)
  +line(230,98,230,314,sky,7)+text(101,303,'שנאי',pale,30);
 for(const [i,r] of panels.entries()){
  const y=101+i*105,on=all||j===i,c=on?mint:dim;
  const show=j===3||(j>=i&&j<3);
  s+=dot(230,y,c,7)+(on?flow('M230 '+y+'H306',t,c):line(230,y,306,y,c,5))
   +box(306,y-43,391,86,tile,c)+text(630,y+11,'לוח '+(i+1),on?pale:grey,31)
   +text(435,y-7,show?r.s+' kVA':'S',on?gold:grey,30)
   +text(435,y+30,show?'PF = '+r.pf.toFixed(2):'PF',on?sky:grey,28);
 }
 return s+note(id==='parallel'?'נניח שכל הלוחות עובדים יחד':'כל שלושת העומסים השראתיים');
}

export function tapTable(t,id){
 const row=table.indexOf(id)-3,sec=id==='secondary',pri=id==='primary';
 let s=title('חמש דרגות · מתח משני נקוב משותף')
  +text(624,91,'דרגה',grey,26)+text(376,91,'ראשוני',sky,26)+text(135,91,'משני',mint,26);
 const y=sec?0:row>=0?row:pri?Math.floor(lerp(t,0,3.2)*4.99):-1;
 for(let i=0;i<5;i++){
  const rowY=104+49*i,on=!sec&&i===y,c=on?gold:pale;
  s+=box(265,rowY,430,44,on?'#5d4627':tile,on?gold:'none',5)
   +text(624,rowY+32,String(i+1),c,28)+text(390,rowY+32,taps[i]+' kV',on?gold:sky,29);
 }
 s+=box(24,104,201,240,tile,sec?mint:dim)+text(124,238,'400 V',mint,37);
 if(sec)s+=line(42,263,42+165*lerp(t),263,mint,5);
 if(!sec&&y>=0)s+=arrow(263,126+y*49,224,126+y*49,gold,t*2,0,4);
 if(id==='taps')s+=line(279,103,279+399*lerp(t),103,sky,3);
 return s+note(row>=0?taps[row]+' kV / 400 V':sec?'בכל הדרגות אותו מתח משני נקוב':pri?'בוחרים את מספר הליפופים בראשוני':'כל שורה קובעת יחס השנאה',row>=0?gold:mint);
}

export function voltage(t,id){
 if(id==='rated'||id==='voltages'){
  const rated=id==='rated';
  const items=[['מתח מופע בפועל','12.38 kV'],['מתח שלוב בפועל','√3 × 12.38 kV'],['מתח נקוב בדרגה','? / 400 V']];
  return title('מבחינים בין שלושה מתחים')+
   items.map(([name,value],i)=>{
    const c=[sky,violet,gold][i],y=68+95*i;
    return box(16,y,688,81,tile,rated&&i===2?gold:'none')
     +box(682,y+6,11,68*lerp(t,.36*i,.9),c,'none',4)
     +text(532,y+51,name,c,29)+text(188,y+51,value,pale,31);
   }).join('')+note(rated?'המתח הנקוב נלקח מטבלת הדרגות':'את הערך בפועל נשווה לערכי הטבלה');
 }
 const same=id==='phase',x=153,a=126*Math.sqrt(3)/2;
 const tips=[[x+189,204],[x,204-a],[x,204+a]];
 let s=title(same?'מתח מופע ברשת':'מתח שלוב ברשת');
 for(const [i,[px,py]] of tips.entries()){
  const c=i===0?grey:sky;
  s+=arrow(x+63,204,px,py,c,same?t:60,.13*i,6)+text(i?201:382,py+9,'L'+(i+1),c,27);
 }
 s+=dot(x+63,204,pale,6)+text(246,248,'N',pale,29);
 if(!same)s+=path('M153 '+(204+a)+'H58V'+(204-a)+'H153',dim,3,dash)
   +arrow(58,204+a,58,204-a,violet,t,0,6);
 return s+text(548,149,same?'ממופע לאפס':'בין שני מופעים',pale,29)
  +text(548,214,same?sub('U','ph'):sub('U','line'),same?sky:violet,37)
  +text(548,282,same?'12.38 kV':'√3 × 12.38 kV',same?sky:violet,31)
  +note(same?'המתח הנתון מתייחס למופע אחד':'בטבלת הדרגות מופיעים מתחים שלובים',same?sky:violet,28);
}

function pipe(t,id){
 const k=hydraulic.indexOf(id),rate=[.32,.45,.75][k],f=lerp(t,0,2.8);
 const water=.2+.65*f;
 let s=title(['משל · צינור ממלא דלי','לחץ בתחילת הצינור','בעת זרימה יש ירידת לחץ'][k]);
 s+=path('M36 209H592Q633 209 633 250',grey,42)
  +path('M36 209H592Q633 209 633 250',ink,31)
  +flow('M36 209H592Q633 209 633 250',t*(1+rate),sky)
  +line(633,249,633,333-58*water,sky,rate*17)
  +box(575,333-58*water,114,58*water,sky,'none',0)
  +path('M572 272V336H692V272',grey,7);
 if(k>0){
  for(let i=0;i<=+(k===2);i++){
   const x=123+i*348,c=i?gold:mint,angle=(-145+112*(i ? .42 : .91))*Math.PI/180;
   s+=line(x,154,x,187,grey,8)+circle(x,113,48,c,5)
    +line(x,113,x+35*Math.cos(angle),113+35*Math.sin(angle),c,6)+dot(x,113,c,7)
    +text(x,283,i?'בהמשך הדרך':'בכניסה',c,27);
  }
  if(k===2)s+=arrow(202,110,388,110,gold,t,0,5);
 }
 return s+note(['מים זורמים בצינור','הלחץ בכניסה דומה למתח המקור','גם בשנאי יש מפל מתח תחת עומס'][k]);
}
export function keys(t,buttons,y,step=.36){
 const gap=6,w=Math.min(157,(671-(buttons.length-1)*gap)/buttons.length);
 const active=Math.min(buttons.length-1,Math.floor(t/step));
 return buttons.map((k,i)=>{
  const x=360+(i-buttons.length/2)*(w+gap)+gap/2,a=active===i;
  const top=y+(a?5*lerp(t,step*i,.23):0);
  return box(x,y+6,w,61,ink)+box(x,top,w,58,a?gold:tile,a?gold:i<active?mint:dim,8)
   +text(x+w/2,top+40,k,a?ink:pale,Math.min(31,(w-8)/(k.length*.61)));
 }).join('');
}

function calc(t,id){
 const k=power.indexOf(id);
 if(k<3){
  const theta=panels[0].phi,a=theta*lerp(t,0,1.4);
  const x=65,y=291,w=300,h=w*Math.tan(theta);
  let s=title(['הספק של לוח אחד','עומס השראתי · זווית הספק חיובית','מהצגה קוטבית למלבנית'][k]);
  s+=arrow(x,y,x+w,y,mint,k===0?t:60,0,6)+arrow(x+w,y,x+w,y-h,violet,t,.3,6)
   +arrow(x,y,x+w,y-h,gold,k===1?60:t,0,6)
   +path('M155 291A90 90 0 0 0 '+(x+90*Math.cos(a))+' '+(y-90*Math.sin(a)),sky,4)
   +text(191,267,'φ',sky,31)+text(201,336,'P  ·  kW',mint,31)+text(500,205,'+ Q  ·  kvar',violet,31)
   +text(151,145,'S  ·  kVA',gold,31)
   +text(538,110,k===0?'PF = cos φ':k===1?'φ &gt; 0':'S ∠ φ',pale,33)
   +text(523,294,k===2?'P + jQ':'Q &gt; 0',violet,34);
  return s+note(k===0?'מפרקים את ההספק לשני רכיבים':k===1?'ההספק התגובתי פונה כלפי מעלה':'גודל וזווית הופכים לרכיב ממשי ומדומה',mint,28);
 }
 if(id==='calc'){
  return title('הגדרות המחשבון')
   +box(59,74,602,93,tile,sky)+text(206,134,'CMPLX',mint,38)+text(510,134,'DEG',gold,38)
   +keys(t,['MODE','2'],215,.65)+text(360,332,'מספרים מרוכבים וזווית במעלות',pale,30)
   +note('SHIFT   →   MODE (SETUP)   →   3',gold,31);
 }
 const line1=['S ∠ φ','φ = cos⁻¹(PF)','400','400 ∠','400 ∠ cos⁻¹(0.82)'][k-4];
 const pad=[['S','SHIFT','(−)','φ'],['SHIFT','cos','PF',')'],['400'],['SHIFT','(−)'],['SHIFT','cos','0.82',')']][k-4];
 return title(k>=6?'לוח 1 · מקלידים את הנתונים':'מגודל ומקדם הספק לזווית')
  +box(30,82,660,102,tile,sky)+text(360,149,line1,sky,40)
  +keys(t,pad,217,.36)
  +text(360,334,['מקלידים את הגודל ואז את סימן הזווית','מוצאים את הזווית מהקוסינוס שלה','הספק מדומה בקילו־וולט־אמפר','סימן הזווית נמצא מעל מקש המינוס','הזווית חיובית בעומס השראתי'][k-4],pale,27)
  +note(k===8?'SHIFT  →  2  →  4  →  =':k===6?'400 kVA':k===7?'∠':'CMPLX   ·   DEG',mint,33);
}

const fixedP=p=>String(+p.toFixed(1));
function rectangular(t,id){
 const k=panelS.indexOf(id),idx=k<3?0:k-2;
 if(idx<3){
  const r=panels[idx],real=id==='p1',imag=id==='q1';
  return title('לוח '+(idx+1)+' · תצוגה מלבנית')
   +text(360,99,r.s+' ∠ cos⁻¹('+r.pf.toFixed(2)+')',gold,35)
   +keys(t,['SHIFT','2','4','='],125,.32)
   +box(25,221,257,89,tile,real?mint:dim)+box(342,221,351,89,tile,imag?violet:dim)
   +text(154,278,fixedP(r.p),mint,38)+text(312,276,'+',pale,36)+text(518,278,r.q.toFixed(3)+' i',violet,38)
   +text(155,343,'P  ·  kW',mint,28)+text(518,343,'Q  ·  kvar',violet,28)
   +note(real?'ההספק הפעיל הוא החלק הממשי':imag?'ההספק התגובתי הוא המקדם של היחידה המדומה':'במחשבון האות i מייצגת את j',real?mint:imag?violet:pale,imag?25:29);
 }
 const showP=k>=6,showQ=k>=7;
 return title('מחברים כל רכיב בנפרד')
  +text(186,91,'P  ·  kW',mint,29)+text(517,91,'Q  ·  kvar',violet,29)
  +panels.map((r,i)=>{
   const y=103+i*66,c=[sky,gold,pink][i],u=lerp(t,.18*i,.7);
   return box(28,y,286,55,tile)+box(396,y,286,55,tile)
    +box(36,y+45,270*r.p/330*u,6,mint,'none',3)+box(404,y+45,270*r.q/230*u,6,violet,'none',3)
    +text(172,y+36,fixedP(r.p),pale,30)+text(538,y+36,r.q.toFixed(3),pale,30)
    +dot(354,y+26,c,21)+text(354,y+35,String(i+1),ink,24);
  }).join('')+line(30,324,682,324,dim,4)
  +box(16,355,310,68,tile)+box(384,355,310,68,tile)
  +text(172,401,showP?fixedP(P)+' kW':'Σ P = ?',mint,32)
  +text(538,401,showQ?Q.toFixed(3)+' kvar':'Σ Q = ?',violet,32);
}

export function loads(t,id){
 if(site.includes(id))return plant(t,id);
 if(plate.includes(id))return equipment(t,id);
 if(consumers.includes(id))return branches(t,id);
 if(table.includes(id))return tapTable(t,id);
 if(volts.includes(id))return voltage(t,id);
 if(hydraulic.includes(id))return pipe(t,id);
 if(power.includes(id))return calc(t,id);
 if(panelS.includes(id))return rectangular(t,id);
 throw Error('Unknown plant load cue '+id);
}

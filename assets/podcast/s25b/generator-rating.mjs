// Summer B 2025 Q4 · generator rating and the separate mechanical-output case.
// kW and kvar values retain full precision through every subsequent calculation.
import {mint,sky,gold,pale,dim,text,box,dot,line,path,lerp,arrow} from '../s26/board.mjs';
const ink='#071e30',tile='#14334c',violet='#ccafff',grey='#bbd3e8';
const title=(s,n=32)=>text(360,41,s,pale,n);
const note=(s,c=mint,n=30)=>box(10,358,700,65,tile)+text(360,401,s,c,n);
const sub=(v,i,s='')=>v+'<tspan dy="7" font-size="70%">'+i+'</tspan>'+(s?'<tspan dy="-7">'+s+'</tspan>':'');
const frac=(x,y,w,a,b,c)=>text(x,y-14,a,c,33)+line(x-w/2,y,x+w/2,y,c,3)+text(x,y+38,b,c,33);
const bar=(x,y,w,c,t,d=0,h=23)=>box(x,y,w*lerp(t,d,.86),h,c,'none',4);
const range=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const boards=35,full=15,eta=.90,pf=.8,alt=full/eta;
const peak=boards+13*full,required=peak/pf,altPeak=boards+13*alt,altSize=altPeak/pf;
const qFloor=boards*Math.tan(Math.acos(.94)),qMotor=full*Math.tan(Math.acos(.84));
const qRun=qFloor+7*qMotor,qPeak=qFloor+13*qMotor,sPeak=Math.hypot(peak,qPeak);
const ratingIds=['rating','genKeys','gen','reverse'];
const reactiveIds=['qAsk','qRun','qKeys','qPeak'];
const shaftIds=['altShaft','altKeys','altInput'];
const startIds=['altStart','altFirst','altLast','altPeak'];
export const ratingStages=[...ratingIds,...reactiveIds,'hyp','hypValue','limit',...shaftIds,...startIds,
 'altDivide','altGen','alternatives','grid'];

function book(t){
 // Full polar equation, February 2026, p. 6. The first fraction gives magnitude.
 return title('נוסחאון מה״ט · פברואר 2026 · עמ׳ 6')
  +box(138,68,231,130,tile,mint)+text(79,150,'S =',gold,37)
  +frac(209,137,118,'P','cos φ',mint)+text(320,149,'∠φ°',sky,34)
  +text(406,149,'=',pale,37)+frac(501,137,118,'Q','sin φ',violet)+text(615,149,'∠φ°',sky,34)
  +arrow(251,208,251,247,mint,t,0,5)
  +text(123,302,'|S| =',pale,33)+frac(251,290,118,'P','cos φ',mint)
  +arrow(335,289,401,289,mint,t,.46,5)
  +text(474,302,sub('S','G,req',' ='),pale,29)+frac(612,290,135,sub('P','peak'),sub('PF','G'),gold)
  +note('דירוג הגנרטור לפי ההספק הפעיל בשיא',gold,29);
}

function keys(t,labels,step=1.13){
 const n=labels.length,w=142;
 return labels.map((value,i)=>{
  const x=360+(i-(n-1)/2)*w,k=Math.min(n-1,Math.floor(t/step)),a=i===k;
  const y=246+(a?5*lerp(t,i*step,.37):0);
  return box(x-64,252,128,65,ink)+box(x-64,y,128,61,a?gold:tile,a?gold:i<k?mint:dim)
   +text(x,y+42,value,a?ink:pale,32);
 }).join('');
}

function size(t,id){
 if(id==='rating')return book(t);
 const shaft=id.startsWith('alt'),answer=id==='gen'||id==='altGen',back=id==='reverse';
 const left=back?'287.5 kVA':shaft?'251.666… kW':'230 kW',c=shaft?violet:mint;
 const right=back?'230 kW':answer?(shaft?altSize.toFixed(2):required.toFixed(1))+' kVA':'? kVA';
 let s=title(back?'בדיקה חוזרת · הספק פעיל זמין':shaft?'חלופת הציר · דירוג הגנרטור':'דירוג הגנרטור · לפי פתרון אורט');
 s+=box(13,92,251,96,tile,c)+text(138,152,left,c,shaft?30:34)
  +text(360,107,back?'× 0.8':'÷ 0.8',gold,31)+arrow(279,140,441,140,gold,t)
  +box(456,92,251,96,tile,gold)+text(582,152,right,gold,32);
 if(back)return s+text(360,282,'287.5 × 0.8 = 230 kW',pale,39)+note('מתקבל שוב ההספק הפעיל הדרוש בשיא');
 if(!answer)return s+keys(t,[shaft?'Ans':'230','÷','0.8','='],shaft?1.65:1.35)
   +note(shaft?'מחלקים את התוצאה המלאה שבמחשבון':'משתמשים במקדם הדירוג של הגנרטור',gold,29);
 return s+text(360,276,sub('S','G,req',' ≈ '+right),gold,41)
   +note(shaft?'האומדן מתאים לחלופת הציר בלבד':'אומדן לפי הנחות ההתנעה בתרגיל',c,30);
}

// Each cell represents the reactive demand of one motor at nominal operation.
// During startup, seven cells represent one starting motor in the assumed model.
function reactive(t,id){
 const run=id==='qRun',ask=id==='qAsk',answer=id==='qPeak';
 let s=title(ask?'כיצד משתנה ההספק התגובתי?':run?'עבודה רגילה · שבעה מנועים':'שישה עובדים והשביעי מתניע');
 if(ask){
  for(const [i,caption] of ['עבודה רגילה','התנעה שביעית'].entries()){
   const y=92+125*i;
   s+=text(513,y,caption,pale,29)+text(166,y,sub('Q','F',' + '+(i?'13':'7')+' × ')+sub('Q','1'),sky,29)
    +units(t,y+24,!!i);
  }
  return s+note('הלוחות נשארים מחוברים בשני המצבים',sky,29);
 }
 s+=text(360,103,sub('Q','F',' ≈ '+qFloor.toFixed(3)+' kvar'),sky,31)
  +text(360,153,sub('Q','1',' = 15 × tan(cos⁻¹(0.84))'),mint,30)
  +units(t,183,!run)+text(360,279,sub('Q','F',' + '+(run?'7':'(6 + 7)')+' × ')+sub('Q','1'),pale,35);
 if(run)return s+text(360,330,'באורט מופיע הקירוב 80.52',grey,27)
    +note(sub('Q','run',' ≈ '+qRun.toFixed(3)+' kvar'),mint,35);
 if(answer)return s+note(sub('Q','peak',' ≈ '+qPeak.toFixed(2)+' kvar'),gold,35);
 return s+note('המנוע המתניע נספר כשבע יחידות',gold,29);
}

function units(t,y,starting){
 const w=644/(qFloor+13*qMotor),left=w*qFloor;
 return bar(38,y,left-4,sky,t,0,36)+range(starting?13:7,i=>
  bar(38+left+i*w*qMotor,y,w*qMotor-4,starting&&i>=6?gold:mint,t,.14*(i+1),36));
}

function triangle(t,id){
 const answer=id==='hypValue',h=352*qPeak/peak,angle=Math.atan2(qPeak,peak)*180/Math.PI;
 return title('משולש הספקים · רגע ההתנעה השביעית')
  +path('M429 287v-23h23',dim,3)+arrow(100,287,452,287,mint,answer?60:t)
  +arrow(452,287,452,287-h,violet,answer?60:t,.36)
  +text(276,335,'230 kW',mint,34)+text(580,192,qPeak.toFixed(2)+' kvar',violet,29)
  +arrow(100,287,452,287-h,gold,t,answer?0:.9)
  +'<g transform="translate(250 162) rotate(-'+angle+')">'+text(0,0,answer?sPeak.toFixed(2)+' kVA':'? kVA',gold,35)+'</g>'
  +note(answer?sub('|S','peak','| ≈ '+sPeak.toFixed(2)+' kVA'):'√(230² + 138.66086…²)',gold,34);
}

function limit(t){
 let s=title('איזו דרישה קובעת את דירוג הגנרטור?');
 for(const [i,label] of ['העומס המדומה בשיא','לפי ההספק הפעיל'].entries()){
  const y=109+i*119,c=i?gold:mint,amount=i?required:sPeak;
  s+=text(505,y,label,c,28)+text(172,y,amount.toFixed(i?1:2)+' kVA',c,32)
   +bar(44,y+23,632*amount/required,c,t,i*.48,30);
 }
 return s+line(676,116,676,304,gold,3,'stroke-dasharray="6 8"')
  +text(360,332,'230 ÷ 0.8 = 287.5 kVA',pale,32)+note('הדרישה הגבוהה קובעת את סף הדירוג',gold,29);
}

function motor(t,id){
 const ask=id==='altShaft',answer=id==='altInput';
 let s=title('חלופה · ההספק הנתון הוא הספק הציר');
 s+=text(131,99,'כניסה חשמלית',sky,28)+text(590,99,'יציאה מכנית',gold,28)
  +arrow(35,138,270,138,sky,t,0,9)+arrow(447,138,686,138,gold,t,.56,8)
  +dot(359,138,violet,65)+dot(359,138,ink,61)
  +text(359,127,'η',violet,32)+text(359,168,'0.90',violet,31)
  +text(141,192,answer?alt.toFixed(3)+' kW':'? kW',sky,32)+text(582,192,'15 kW',gold,34);
 if(ask)return s+text(82,288,'η =',pale,33)+frac(191,276,120,sub('P','shaft'),sub('P','in'),violet)
   +arrow(280,276,381,276,violet,t,.71,5)+text(460,288,sub('P','in',' ='),sky,32)
   +frac(597,276,125,sub('P','shaft'),'η',gold)+note('הכניסה מספקת גם את הפסדי המנוע',violet);
 if(!answer)return s+keys(t,['15','÷','0.90','='])+note('ממירים את הנצילות לשבר עשרוני',violet);
 return s+text(360,285,'15 ÷ 0.90 ≈ '+alt.toFixed(3)+' kW',pale,35)
  +note('שומרים את התוצאה המלאה לכל מנוע',sky,29);
}

function start(t,id){
 const single=id==='altStart',first=id==='altFirst',last=!single&&!first,answer=id==='altPeak';
 let s=title('חלופת הציר · '+(single?'מנוע יחיד בהתנעה':first?'ההתנעה הראשונה':'ההתנעה השביעית'));
 const scale=625/altPeak;
 let x=47;
 const parts=[];
 if(!single)parts.push(['לוחות',boards,sky]);
 if(last)parts.push(['שישה בעבודה',6*alt,mint]);
 parts.push(['מנוע מתניע',7*alt,gold]);
 for(const [i,[name,p,c]] of parts.entries()){
  const mid=360+228*(i-(parts.length-1)/2);
  s+=text(mid,105,name,c,28)+text(mid,153,Number(p.toFixed(2))+' kW',c,29);
  const w=p*scale;
  s+=bar(x,189,w-3,c,t,i*.48,46);
  if(p>boards)s+=range(Math.round(p/alt)-1,j=>line(x+scale*alt*(j+1),189,x+scale*alt*(j+1),235,ink,3));
  x+=w;
 }
 const expr=(single?'':'35 + ')+(last?'(6 + 7)':'7')+' × (15 ÷ 0.90)';
 const result=single?7*alt:first?boards+7*alt:altPeak;
 return s+text(360,308,expr,pale,34)+note(last&&!answer?'מחברים את שלושת רכיבי העומס':
  sub('P',single?'start':first?'first':'peak',' ≈ '+result.toFixed(2)+' kW'),answer?violet:gold,last&&!answer?30:35);
}

function comparison(t){
 let s=title('שני פירושים להספק המנוע שבטבלה');
 for(const [i,label] of ['נתון בכניסה','נתון בציר'].entries()){
  const y=95+i*145,c=i?violet:mint;
  s+=text(550,y,label,c,28)+text(194,y,sub('P','in',i?' = (15 ÷ 0.90) kW':' = 15 kW'),c,28)
   +bar(40,y+23,640*(i?altSize:required)/altSize,c,t,.45*i,27)
   +text(360,y+88,i?'251.666… ÷ 0.8 ≈ 314.58 kVA':'230 ÷ 0.8 = 287.5 kVA',pale,31);
 }
 return s+note('כל תוצאה שייכת לפירוש אחר של הנתון',gold,29);
}

function recap(t){
 let s=title('סעיף א׳ · תוצאות לבניין אחד');
 for(const [i,name] of ['חיבור הרשת','דירוג הגנרטור'].entries()){
  const x=187+346*i,c=i?gold:mint;
  s+=box(x-160,78,320,255,tile,c)+text(x,125,name,c,30)
   +text(x,180,i?'230 kW':'875.26 A',pale,34)+arrow(x,200,x,247,c,t,.45*i,5)
   +text(x,300,i?'≈ 287.5 kVA':'3 × 1,000 A',c,36);
 }
 return s+note('לפי אורט · 15 קילוואט בכניסה לכל מנוע',mint,28);
}

export function rating(t,id){
 if(ratingIds.includes(id)||id==='altDivide'||id==='altGen')return size(t,id);
 if(reactiveIds.includes(id))return reactive(t,id);
 if(id==='hyp'||id==='hypValue')return triangle(t,id);
 if(id==='limit')return limit(t);
 if(shaftIds.includes(id))return motor(t,id);
 if(startIds.includes(id))return start(t,id);
 if(id==='alternatives')return comparison(t);
 if(id==='grid')return recap(t);
 throw Error('Unknown generator rating cue '+id);
}

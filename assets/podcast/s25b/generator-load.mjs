// Q4 · summer B 2025, figures 01–04. Cue-local time keeps the board seekable.
import {mint,sky,gold,pink,pale,dim,text,box,dot,line,path,lerp,arrow,flow} from '../s26/board.mjs';

const tile='#14334c',ink='#081d30',grey='#b9ccdc',violet='#ccafff';
const title=(s,size=33)=>text(360,41,s,pale,size);
const note=(s,c=mint,size=30)=>box(10,358,700,65,tile)+text(360,401,s,c,size);
const sub=(a,b,tail='')=>a+'<tspan dy="7" font-size="70%">'+b+'</tspan>'+(tail?'<tspan dy="-7">'+tail+'</tspan>':'');
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const transform=(tr,s)=>'<g transform="'+tr+'">'+s+'</g>';
const bar=(x,y,w,h,c,t,delay=0)=>box(x,y,w*lerp(t,delay,.83),h,c,'none',4);
const dashed='stroke-dasharray="8 9"';
const site=['complex','outage','foundation','transformer','generators'];
const table=['ratings','homes','floors','motors'];
const efficiency=['rating','input','shaft','included'];
const demand=['homeKeys','homeP','floorP','motorP'];
export const loadStages=[...site,'delayed','guess','network','emergency','assumptions',...table,...efficiency,
 'truck','losses','count',...demand,'totalKeys','totalP','needS'];

function buildings(t,id){
 const k=site.indexOf(id),blackout=k===1;
 let s=title(['שלושה בניינים רבי־קומות','הזנת הרשת נפסקת','הארקת יסוד משותפת','חדר השנאי בבניין הראשון','גנרטור נפרד בכל בניין'][k]);
 s+=line(18,300,702,300,dim,4);
 for(let i=0;i<3;i++){
  const x=128+i*232;
  s+=box(x-49,65,98,22,tile,dim,3)+box(x-90,82,180,218,tile,sky,5)
   +text(x,118,'בניין '+(i+1),pale,28);
  for(let j=0;j<12;j++){
   const lit=blackout?t<.14+i*.08:k===0?t>(j%4)*.12+i*.16:true;
   s+=box(x-74+39*(j%4),134+29*Math.floor(j/4),29,19,lit?gold:ink,'none',2);
  }
  if(k===4){
   s+=box(x-74,221,148,32,ink)+bar(x-74,221,148,32,mint,t,i*.28)+text(x,246,'גנרטור',t>.45+i*.28?ink:pale,25);
  }
  if(i===0&&k>=3){
   s+=box(x-74,258,148,34,ink)+bar(x-74,258,148,34,gold,k===3?t:60)+text(x,284,'שנאי',k===4||t>.45?ink:pale,25);
  }else s+=box(x-22,260,44,40,ink,dim,2);
  if(blackout&&t>=.14+i*.08)s+=path('M'+(x-24)+' 224l48 48m0-48l-48 48',pink,7);
  if(k>=2)s+=line(x,300,x,327,mint,5)+dot(x,327,mint,7);
 }
 if(k>=2)s+=line(43,327,43+634*lerp(k===2?t:60),327,mint,6);
 return s+note(['מתחם אחד · שלושה בניינים','איך יפעלו צרכני החירום?','שלושת הבניינים מחוברים לאותה הארקה','השנאי מזין את שלושת הבניינים','כל גנרטור מזין את צרכני החירום בבניין שלו'][k],blackout?pink:mint,28);
}

// The rotor accelerates on start. Its colour denotes status, never current magnitude.
function rotor(x,y,r,f,c){
 const blades=repeat(3,i=>transform('rotate('+120*i+')',path('M0 0 Q-10 -10 0 -24 Q10 -18 0 0',c,4)));
 return dot(x,y,c,r)+dot(x,y,ink,r-3)
  +transform('translate('+x+' '+y+') scale('+r/33+') rotate('+f%360+')',blades+dot(0,0,c,5));
}
function starts(t,id){
 const guess=id==='guess';
 let s=title(guess?'מתי העומס על הגנרטור גדול ביותר?':'מנועי החירום מתניעים בזה אחר זה',32);
 if(guess){
  for(let j=0;j<3;j++){
   const y=107+90*j,now=[0,6,7][j];
   s+=box(12,y-37,696,74,tile)+text(568,y+10,['בהתנעה הראשונה','בהתנעה השביעית','בעבודה רציפה'][j],pale,26);
   for(let i=0;i<7;i++)s+=rotor(48+56*i,y,22,i<=now?t*(i===now?125:215):0,i===now?gold:i<now?mint:dim);
  }
 }else{
  s+=box(265,65,190,62,tile,gold)+text(360,106,'גנרטור',gold,32)
   +flow('M360 127V163M63 163H657',t,gold);
  for(let i=0;i<7;i++){
   const x=63+99*i,elapsed=t-.77*i,run=elapsed>.7,c=run?mint:elapsed>=0?gold:dim;
   const angle=elapsed<=0?0:elapsed<.7?150*elapsed**2:73.5+(elapsed-.7)*210;
   s+=(elapsed>=0?flow('M'+x+' 163V210',t,c):line(x,163,x,210,c,4,dashed))
    +rotor(x,248,37,angle,c)+text(x,328,'M'+(i+1),c===dim?grey:c,29);
  }
 }
 return s+box(10,358,700,65,tile)+repeat(3,i=>dot(65+i*227,390,[dim,gold,mint][i],11)
  +text(151+227*i,401,['ממתין','מתניע','עובד'][i],[grey,gold,mint][i],28));
}

function source(t,id){
 const emergency=id==='emergency',c=emergency?gold:mint;
 let s=title(emergency?'בחירום · גנרטור של בניין אחד':'בשגרה · הזנת הרשת לבניין אחד');
 s+=box(17,122,196,160,tile,c)+text(115,165,emergency?'גנרטור':'שנאי',c,31);
 if(emergency)s+=dot(115,224,gold,41)+dot(115,224,ink,37)+text(115,236,'G',gold,34);
 else s+=[91,138].map((x,i)=>'<circle cx="'+x+'" cy="223" r="35" fill="none" stroke="'+[sky,mint][i]+'" stroke-width="4"/>').join('');
 s+=flow('M213 202H316V306',t,c);
 if(!emergency)s+=flow('M316 202V98',t,c);
 for(let i=0;i<3;i++){
  const y=98+i*104,off=emergency&&i===0,label=['דירות','לוחות קומתיים','מנועי חירום'][i];
  if(off)s+=path('M316 202V98H340L386 72M392 98H426',dim,4)+dot(340,98,grey,6)+dot(392,98,grey,6);
  else s+=flow('M316 '+y+'H426',t,c)+dot(316,y,c);
  s+=box(426,y-38,275,76,off?ink:tile,off?dim:c)+text(565,y+10,label,off?grey:pale,29);
  if(off)s+=path('M452 86l24 24m0-24l-24 24',pink,5);
 }
 return s+note(emergency?'הדירות מחוץ לחישוב עומס הגנרטור':'שלוש קבוצות העומס נכללות בחיבור',c);
}

function assumptions(t){
 // Phase-to-phase voltage is a difference between two phase vectors.
 const a=135*Math.sqrt(3)/2;
 let s=title('הנחות החישוב · רשת תלת־מופעית מאוזנת',30);
 const tips=[[411,202],[208.5,202-a],[208.5,202+a]];
 s+=dot(276,202,pale,6)+text(309,249,'N',pale,28);
 for(const [i,[x,y]] of tips.entries()){
  s+=arrow(276,202,x,y,[gold,mint,sky][i],t*1.55,i*.2,6)
    +text(i===0?443:245,y+(i===0?10:8),sub('L',i+1),[gold,mint,sky][i],29);
 }
 s+=path('M208.5 '+(202-a)+'H94V'+(202+a)+'H208.5',dim,3,dashed)
  +arrow(94,202+a,94,202-a,violet,t,.32,5)+arrow(94,202-a,94,202+a,violet,t,.32,5)
  +box(19,177,150,51,ink)+text(94,214,'400 V',violet,33);
 return s+text(580,113,'מתח שלוב',violet,31)+text(580,151,'בין שני מופעים',pale,27)
   +text(580,254,'מקדמי הספק',sky,27)+text(580,293,'מפגרים',sky,29)
   +note('המתח הוא הנחת חישוב בתרגיל',gold);
}

// The two rows of homes share both factors, as in the actual question table.
function ratings(t,id){
 const k=table.indexOf(id),c=[sky,mint,gold,violet][k];
 const xs=[88,234,367,482,620];
 let s=title('נתוני הצרכנים בבניין אחד');
 for(const [i,label] of ['התלכדות','cos φ','kW','כמות','קבוצה'].entries())s+=text(xs[i],95,label,grey,26);
 for(const [j,row] of [[.5,.95,8,50,'4 חדרים'],[null,null,9,50,'5 חדרים'],[.7,.94,2,25,'לוח קומתי'],[1,.84,15,7,'מנוע חירום']].entries()){
  const y=143+60*j,selected=k===[1,1,2,3][j],col=selected?c:pale;
  if(j!==1){
   s+=box(13,y-30,694,j===0?112:54,tile,selected?col:'none',9);
   if(selected||k===0)s+=bar(684,y-25,12,j===0?102:44,selected?col:sky,t,.11*j);
  }else s+=line(308,y-33,671,y-33,dim,2);
  for(const [i,v] of row.entries())if(v!==null)s+=text(xs[i],y+7+(j===0&&i<2?30:0),v,col,i===4?26:30);
 }
 return s+note(['ההספק בטבלה נתון ליחידה אחת','לשתי שורות הדירות מקדמים משותפים','עשרים וחמישה לוחות, שני קילוואט ללוח','שבעה מנועים · זו הכמות בטבלה'][k],c,28);
}

// A mechanical analogy, deliberately separate from the motor data in the question.
function truck(t,id){
 const losses=id==='losses';
 let s=title('דוגמה · הספק מכני בגלגלי משאית');
 s+=box(152,103,268,125,tile,sky,6)
  +path('M429 228V122H513L566 184V228Z',mint,5)
  +path('M446 139H504L536 178H446Z',sky,4)+box(439,195,116,26,gold,'none',5)
  +line(142,230,578,230,grey,7)+line(39,297,681,297,dim,4);
 for(const x of [206,345,501]){
  const spokes=repeat(3,i=>transform('rotate('+i*60+')',line(0,-20,0,20,sky,4)));
  s+=dot(x,259,grey,37)+dot(x,259,ink,32)+transform('translate('+x+' 259) rotate('+(t*168)%360+')',spokes)+dot(x,259,mint,7);
 }
 s+=text(281,153,'100 hp',gold,37)+text(281,195,'בגלגלים',pale,28)
  +arrow(548,259,682,259,gold,t)+text(623,222,'יציאה',gold,26);
 if(losses){
  s+=text(78,149,'דלק',mint,27)+arrow(20,175,143,175,mint,t)
   +text(608,99,'הפסדים',pink,25);
  for(let i=0;i<3;i++){
   const x=450+i*24,y=111-6*Math.sin(4*t+i);
   s+=path('M'+x+' '+y+'q-9 -10 0 -20t0 -20',pink,4);
  }
 }
 return s+note(losses?'חלק מהאנרגיה אובד כחום ובחיכוך':'כמה הספק נדרש בכניסה?',losses?pink:gold);
}

function motorPower(t,id){
 const known=id==='input'||id==='included',balance=id==='included',generic=id==='shaft';
 const pin=sub('P','in'),pout=sub('P','shaft');
 let s=title({rating:'איפה נמדד ההספק שבטבלה?',input:'הפירוש בפתרון אורט · עמ׳ 8',shaft:'כאשר נתון ההספק המכני בציר',included:'הפסדי המנוע כבר כלולים בכניסה'}[id]);
 s+=text(138,102,'כניסה חשמלית',sky,28)+text(580,102,'יציאה מכנית',gold,28)
  +arrow(45,159,281,159,sky,t*1.5,0,10)+arrow(442,159,675,159,gold,t*1.5,.45,9)
  +rotor(360,159,68,t*115,mint)
  +text(144,208,known?'15 kW':generic?pin:'15 kW ?',sky,33)
  +text(579,208,balance?'13.5 kW':known||generic?pout:'15 kW ?',gold,33);
 if(generic){
  s+=text(360,289,'η = '+sub('P','shaft',' / ')+pin,mint,34);
  return s+note(sub('P','in',' = ')+sub('P','shaft',' / η'),gold,36);
 }
 if(balance){
  s+=arrow(360,229,360,279,pink,t,0,5)+text(231,318,'הפסדים',pink,28)+text(430,318,'1.5 kW',pink,31);
  return s+note('15 × 0.90 = 13.5 kW',gold,34);
 }
 return s+text(360,305,'η ≈ 90%',mint,35)
   +note(known?'נשתמש בהספק הכניסה כפי שהוא':'בשורת המנוע כתוב ״הספק״',known?sky:gold,30);
}

function count(t){
 let s=title('איך עוברים מהספק מותקן לביקוש?');
 const names=['כמות','הספק ליחידה','מקדם התלכדות'];
 for(let i=0;i<3;i++){
  const x=115+i*245;
  s+=box(x-100,79,200,102,tile,[sky,gold,mint][i])+text(x,140,names[i],[sky,gold,mint][i],25);
  if(i<2)s+=text(x+123,141,'×',pale,36);
 }
 s+=path('M67 195v13H414v-13',sky,4)+text(240,253,'הספק מותקן',sky,30)
  +arrow(240,266,299,302,sky,t,0,5)+arrow(605,191,424,302,mint,t,0,5)
  +text(360,334,'ביקוש',mint,33);
 return s+note('מפעילים את מקדם ההתלכדות פעם אחת',mint,28);
}

const data=[
 {name:'דירות',key:'D',num:'(50 × 8 + 50 × 9)',installed:850,factor:.5,c:sky},
 {name:'לוחות קומתיים',key:'F',num:'25 × 2',installed:50,factor:.7,c:mint},
 {name:'מנועי חירום',key:'M',num:'7 × 15',installed:105,factor:1,c:gold}
];
function calculation(t,id){
 const row=id==='floorP'?1:id==='motorP'?2:0;
 const {name,key,num,installed,factor,c}=data[row],answer=id!=='homeKeys';
 let s=title(name+' · הספק פעיל');
 if(!answer){
  const labels=['(','50','×','8','+','50','×','9',')','×','0.5','='];
  const idx=Math.min(labels.length-1,Math.floor(t/.28));
  s+=text(360,127,num+' × 0.5',sky,38);
  for(const [i,k] of labels.entries()){
   const x=27+i*56;
   s+=box(x,166,50,59,i===idx?gold:tile,i===idx?gold:i<idx?mint:dim,7)+text(x+25,205,k,i===idx?ink:pale,25);
  }
  return s+text(360,306,'400 + 450 = 850 kW',pale,32)+note('המקדם חל על שתי שורות הדירות יחד',sky,29);
 }
 s+=text(360,107,num+' × '+factor,pale,35)
  +text(167,173,installed+' kW',grey,31)+text(528,173,'הספק מותקן',grey,29)
  +bar(42,192,636,21,dim,t*1.7)+text(167,273,'× '+factor,c,32)
  +text(528,273,'אחרי התלכדות',c,29)+bar(42,291,636*factor,21,c,t*1.7,.56);
 return s+note(sub('P',key,' = '+installed*factor+' kW'),c,36);
}

function total(t,id){
 const answer=id==='totalP';
 const amounts=data.map(d=>d.installed*d.factor),sum=amounts.reduce((a,b)=>a+b);
 let s=title('ביקוש פעיל לבניין אחד'),x=38;
 for(let i=0;i<3;i++){
  const {name,c}=data[i],y=100+i*60,w=644*amounts[i]/sum;
  s+=text(580,y,name,c,28)+text(364,y,amounts[i]+' kW',c,30)
    +bar(38,y-19,222*amounts[i]/425,19,c,t,i*.18)
    +bar(x,253,w-3,20,c,t,i*.38);
  x+=w;
 }
 s+=text(360,332,amounts.join(' + ')+(answer?' = '+sum:''),pale,34);
 return s+note(answer?sub('P','Σ',' = '+sum+' kW'):'מחברים את הביקושים של שלוש הקבוצות',mint,answer?36:28);
}

function next(t){
 let s=title('מה עוד צריך כדי לבחור חיבור?');
 for(const [i,label] of ['הספק פעיל','הספק מדומה','זרם למופע'].entries()){
  const x=116+i*244,c=[mint,gold,sky][i];
  s+=box(x-99,102,198,171,tile,c)+text(x,156,label,c,27)+text(x,225,['565 kW','? kVA','? A'][i],pale,34);
  if(i<2)s+=arrow(x+103,188,x+140,188,grey,t*1.5,i*.97,4);
 }
 return s+note('ההספק הפעיל לבדו אינו קובע את הזרם',gold,29);
}

export function load(t,id){
 if(site.includes(id))return buildings(t,id);
 if(id==='delayed'||id==='guess')return starts(t,id);
 if(id==='network'||id==='emergency')return source(t,id);
 if(id==='assumptions')return assumptions(t);
 if(table.includes(id))return ratings(t,id);
 if(id==='truck'||id==='losses')return truck(t,id);
 if(efficiency.includes(id))return motorPower(t,id);
 if(id==='count')return count(t);
 if(demand.includes(id))return calculation(t,id);
 if(id==='totalKeys'||id==='totalP')return total(t,id);
 if(id==='needS')return next(t);
 throw Error('Unknown load cue '+id);
}

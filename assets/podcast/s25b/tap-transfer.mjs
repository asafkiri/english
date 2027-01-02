// Summer 2025 B, Q5. One-line view, four linked contacts, then a close-up
// of N. The PE conductor bypasses the switch in every contact position.
import {box,dim,dot,gold,ground,lerp,line,mint,pale,path,pink,sky,text} from '../s26/board.mjs';

const ink='#0b1d2c',tile='#163447',steel='#b9cfe1';
const title=(label,size=32)=>text(360,38,label,pale,size);
const note=(label,c=mint,size=29)=>box(10,362,700,61,tile)+text(360,403,label,c,size);
const pulse=(x,y,r,c,t)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(r+2.5*Math.sin(5*t))+'" fill="none" stroke="'+c+'" stroke-width="4"/>';
const earth=(x,y)=>ground(x,y).replaceAll(sky,mint);
const contact=(x,y,c)=>dot(x,y,c,10)+dot(x,y,ink,4);
const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const trace=(d,t,c,delay=0)=>path(d,c,4,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,delay,1.1))+'"');
const gridIds=['grid','outage','backup','full','partial','critical'];
const poleIds=['four','count','fourth','breaking','change','fourGen'];
const neutralIds=['trStar','bondAsk','neutralGrid','neutralOpen','neutralGen','genBond','bars','pe'];
export const transferStages=[...gridIds,...poleIds,...neutralIds];

// An interlocked blade rotates between distinct fixed contacts. The pause
// midway illustrates break-before-make, without specifying switching times.
function blade(x,y,dx,dy,pos,c){
 const angle=pos*Math.atan2(dx,Math.abs(dy)),len=Math.hypot(dx,dy);
 const endX=x+len*Math.sin(angle),endY=y+Math.sign(dy)*len*Math.cos(angle);
 return line(x,y,endX,endY,c,8)+dot(x,y,pale,8);
}
function source(x,y,isGen,active){
 const c=active?(isGen?gold:sky):dim;
 return dot(x,y,c,31)+dot(x,y,ink,27)
  +(isGen?text(x,y+11,'G',c,31):path('M'+(x-18)+' '+y+'q9-24 18 0t18 0',c,4));
}

// The lower feeders show only the extent of backup, not a design for a
// particular distribution board. The two partial views are examples.
function supply(t,id){
 const grid=id==='grid',off=id==='outage',switching=id==='backup',partial=id==='partial'||id==='critical';
 const pos=grid?-1:off?0:switching?lerp(t,.12,.72):1;
 const active=pos===1||pos===-1,c=grid?sky:active?gold:dim;
 const names=id==='critical'?['משאבת חירום','ציוד חיוני','עומס רגיל']:partial?['חיוני','חיוני','רגיל']:['לוח 1','לוח 2','לוח 3'];
 const heads={grid:'הזנה רגילה למפעל',outage:'האספקה מהרשת נפסקה',backup:'הגנרטור מחליף את הרשת',full:'במפעל הגיבוי מלא',partial:'דוגמה לגיבוי חלקי',critical:'דוגמאות לעומסים חיוניים'};
 const message={grid:'הגנרטור ממתין',outage:'מנתקים לפני שמחברים מקור חלופי',backup:'אספקה חלופית מגנרטור',full:'כל שלושת הלוחות מקבלים הזנה',partial:'מגבים רק חלק מהצרכנים',critical:'לדוגמה · ציוד חיוני בבית חולים'};
 let s=title(heads[id])+text(116,87,'רשת דרך שנאי',grid?sky:steel,27)+text(604,87,'גנרטור',grid?steel:gold,28)
   +source(116,135,false,grid)+source(604,135,true,!grid)
   +text(360,91,'מחלף',pale,27)
   +line(147,135,293,135,grid?sky:dim,5)+line(427,135,573,135,!grid?gold:dim,5)
   +blade(360,196,67,-61,pos,active?c:pale)
   +contact(293,135,grid?sky:dim)+contact(427,135,!grid?gold:dim)
   +line(360,196,360,229,c,6)+line(124,229,partial?360:596,229,c,6);
 if(!grid)s+=path('M184 122l26 26m0-26l-26 26',pink,6);
 if(off)s+=pulse(197,135,25,pink,t);
 const delay=switching ? .84 : 0;
 if(active){
  const from=grid?147:573,via=grid?293:427;
  s+=trace('M'+from+' 135H'+via+'L360 196V229',t,pale,delay);
 }
 if(partial)s+=line(360,229,436,229,gold,6)+line(436,229,498,201,pale,6)
  +line(509,229,596,229,dim,5)+contact(436,229,gold)+contact(509,229,dim);
 s+=each(3,i=>{
  const x=124+i*236,on=active&&(!partial||i!==2),col=on?c:dim;
  return line(x,229,x,274,col,5)+dot(x,229,col,7)
    +box(x-105,274,210,72,tile,col)+text(x,310,names[i],on?pale:steel,28)
    +each(3,j=>box(x-59+j*43,322,32,10,on&&t>delay+.14*i+.09*j?col:dim,'none',3));
 });
 return s+note(message[id],off?pink:c);
}

// Each tile is one pole. The four common terminals lead to the load;
// colored fixed terminals are always on the same source side in each tile.
function poles(t,id){
 const breaking=id==='breaking',change=id==='change'||breaking,count=id==='count',fourth=id==='fourth';
 const pos=change?-1+lerp(t,.22,.65)+(breaking?0:lerp(t,1.44,.65)):id==='fourGen'?1:-1;
 const selected=pos===-1?sky:pos===1?gold:steel;
 const focus=count?Math.min(3,Math.floor(t/.84)):fourth?3:-1;
 const head=breaking?'פותחים את כל ארבעת המגעים':change?'מנתקים ואז מחברים':fourth?'הקוטב הרביעי מעביר את האפס':count?'עוקבים אחרי ארבעת הקטבים':'מחלף ארבעה קטבים';
 let s=title(head)+dot(150,78,sky,10)+text(224,87,'שנאי',sky,28)
  +dot(392,78,gold,10)+text(483,87,'גנרטור',gold,28);
 s+=each(4,i=>{
  const x=85+152*i,active=i===focus;
  return box(x-70,109,140,218,active?'#24445c':tile,active?pale:dim)
   +line(x-42,129,x-42,162,sky,5)+line(x+42,129,x+42,162,gold,5)
   +line(x,218,x,265,selected,6)
   +blade(x,218,42,-56,pos,selected)
   +contact(x-42,162,sky)+contact(x+42,162,gold)
   +(!change&&(focus<0||active)?trace('M'+(x+42*pos)+' 129V162L'+x+' 218V265',count?(t-.84*i)*1.5:t,pale):'')
   +text(x,307,i===3?'N':'L'+(i+1),active?pale:selected,36)
   +(active?pulse(x,294,27,gold,t):'');
 });
 s+=line(655,119,655,263,mint,7)+dot(655,119,mint,9)+dot(655,263,mint,9)
   +text(655,307,'PE',mint,32)
   +path('M85 336v8h456v-8',steel,3);
 if(fourth||id==='fourGen')s+=trace('M655 119V263',t,pale);
 const state=pos===1?'העומס מחובר לגנרטור':pos===-1?'העומס מחובר לשנאי':'מצב ביניים · שני הצדדים פתוחים';
 const label=count?['מופע ראשון','מופע שני','מופע שלישי','מוליך האפס'][focus]:fourth?'מוליך ההגנה עוקף את המחלף':state;
 return s+note(label,fourth?mint:selected);
}

// Tracing the neutral means tracing the switched working conductor only.
// The transformer and generator have their own source-side bonds. The
// bonding bars are part of one system in the common-building illustration.
function neutral(t,id){
 const ask=id==='bondAsk',tr=id==='trStar',gen=id==='neutralGen',off=id==='neutralOpen',earthOnly=id==='pe';
 const showBond=['genBond','bars','pe'].includes(id);
 const left=id==='neutralGrid'||tr||ask;
 const titles={trStar:'נקודת הכוכב של השנאי',bondAsk:'האם נדרש חיבור נוסף במקור?',neutralGrid:'מסלול האפס בהזנת השנאי',neutralOpen:'מגע האפס נפתח',neutralGen:'מסלול האפס בהזנת הגנרטור',genBond:'הארקת שיטה לגנרטור',bars:'שני מקורות במבנה אחד',pe:'הארקת הגנה של גוף הגנרטור'};
 const notes={trStar:'נתון · האפס של השנאי מוארק',bondAsk:'בוחנים את נקודת האפס של הגנרטור',neutralGrid:'אפס העומס מחובר לאפס השנאי',neutralOpen:'מגע האפס נפרד מצד השנאי',neutralGen:'אפס העומס עובר לצד הגנרטור',genBond:'כן · מחברים את נקודת הכוכב לפה״פ בחדר',bars:'שני הפסים שייכים למערך הארקה משותף',pe:'מוליך ההגנה רציף בשני המצבים'};
 const pos=earthOnly?-1+lerp(t,.2,.72)+lerp(t,1.65,.72):off?0:gen?lerp(t,.1,.68):left?-1:1;
 const c=pos===-1?sky:pos===1?gold:steel;
 let s=title(titles[id])+box(248,58,224,51,tile,c)+text(360,93,'אפס העומס',pale,27)
   +line(360,109,360,142,c,6)+blade(360,142,56,55,pos,c)
   +text(360,252,'מגע האפס',steel,25);
 s+=each(2,i=>{
  const x=i?603:117,dir=i?-1:1,tip=i?416:304,col=i?gold:sky;
  const wire=x+dir*73,bond='M'+x+' 197V218H'+wire+'V307';
  let a=text(x,94,i?'גנרטור':'שנאי',col,28)
   +box(x-89,112,178,119,tile,earthOnly&&i?mint:steel)
   +path('M'+(x-dir*47)+' 139L'+x+' 197V132M'+x+' 197L'+(x+dir*46)+' 139',steel,5)
   +text(x-dir*53,211,'N',col,25)
   +line(x,197,tip,197,col,6)+dot(x,197,col,8)+contact(tip,197,col)
   +line(x-79,307,x+79,307,mint,12)
   +text(x,286,i?'פה״פ בחדר':'פה״פ ראשי',mint,24);
  if(!i||showBond){
   a+=path(bond,mint,5)+dot(x,197,col,8)+dot(wire,307,mint,8);
   if(tr&&!i||i&&id==='genBond')a+=trace(bond,t,pale)+pulse(x,197,16,col,t);
  }else if(ask||gen){
   a+=path(bond,steel,4,'stroke-dasharray="7 7"')+dot(x,197,col,8)
    +dot(wire,253,ink,18)+text(wire,264,'?',gold,30)
    +(ask?pulse(x,197,16,col,t):'');
  }
  if(i){
   a+=line(x+73,231,x+73,307,mint,6)+dot(x+73,231,mint,7)+dot(x+73,307,mint,7)
    +text(x+90,273,'PE',mint,20)
    +(earthOnly?pulse(x+73,231,14,mint,t)+trace('M'+(x+73)+' 231V307',t,pale):'');
  }
  return a;
 });
 s+=line(196,307,524,307,mint,5)+line(360,307,360,326,mint,5)+earth(360,326);
 if(id==='neutralGrid'||gen&&pos===1){
  const tip=left?304:416,x=left?117:603;
  s+=trace('M360 109V142L'+tip+' 197H'+x,t,pale,gen ? .78 : 0)+pulse(tip,197,18,c,t);
 }
 if(off)s+=pulse(304,197,17,pink,t);
 if(id==='bars')s+=trace('M190 307H530',t,pale);
 return s+note(notes[id],off?pink:ask?gold:mint,28);
}
export function transfer(t,id){
 if(gridIds.includes(id))return supply(t,id);
 if(poleIds.includes(id))return poles(t,id);
 if(neutralIds.includes(id))return neutral(t,id);
 throw Error('Unknown changeover scene '+id);
}

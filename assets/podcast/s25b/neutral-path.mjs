// Summer B 2025 Q2. All positions and highlights are functions of the local cue time.
import {mint,sky,gold,pink,pale,dim,text,box,dot,path,line,lerp,ground} from '../s26/board.mjs';

const ink='#0a1c2b',tile='#17354b',quiet='#b7ccde';
const heading=s=>text(360,40,s,pale,33);
const strip=(s,c=mint)=>box(10,365,700,57,tile)+text(360,404,s,c,30);
const ring=(x,y,r,c,w=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const pulse=(x,y,r,c,t)=>ring(x,y,r+3*Math.sin(4*t),c,3);
const trace=(d,c,t,delay=0,span=.85,w=7)=>path(d,c,w,`pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-lerp(t,delay,span)}"`);
const earth=(x,y,c=mint)=>ground(x,y).replaceAll(sky,c);
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const slashes=(x,y,n,c)=>each(n,i=>line(x+i*12-9,y+14,x+i*12+9,y-14,c,4));
const tag=(x,y,s,c=pale)=>text(x,y,s,c,28);

// The overview uses bundled, single-line feeders as on the exam sheet.
// The local electrodes are specified in the question text.
function overview(t,stage){
 const [title,note]={
  map:['מהשנאי לשני מבנים','עוקבים אחרי קווי ההזנה משמאל לימין'],
  main:['ההזנה ללוח הראשי','שלושה מוליכי מופע ומוליך אפס אחד'],
  two:['שתי יציאות מהלוח הראשי','כל מבנה מקבל מופע אחד ואפס'],
  local:['אלקטרודות ההארקה לפי נתוני השאלה','לכל מבנה אלקטרודה מקומית משלו'],
  source:['נקודת האפס של השנאי','הארקת השיטה בצד המקור']
 }[stage];
 const main=stage==='main',two=stage==='two',both=stage==='map';
 const local=stage==='local',source=stage==='source';
 const a=both||main?gold:dim,b=both||two?sky:dim;
 let s=heading(title)+tag(100,104,'שנאי',source?mint:pale)
  +line(10,175,29,175,quiet)+ring(74,175,45,quiet)+ring(130,175,45,source?mint:quiet)
  +line(175,175,310,175,a)+slashes(218,175,4,a)
  +box(310,113,122,125,tile,main?gold:quiet)+text(371,163,'לוח',pale,29)+text(371,204,'ראשי',pale,29);
 if(main||both)s+=trace('M175 175H310',gold,t);
 if(main)s+=tag(237,134,'3L + N',gold);
 for(let i=0;i<2;i++){
  const y=99+161*i,d=`M371 ${i?238:113}V${y}H554`;
  s+=path(d,b)+slashes(448,y,2,b)
   +box(554,y-38,151,77,tile,b)+tag(629,y+10,i?'מבנה ב׳':'מבנה א׳');
  if(two||both)s+=trace(d,sky,t,(both ? .65 : 0)+i*.4);
  if(two)s+=tag(491,y+53,'L + N',sky);
  if(local||source){
   const c=local?mint:dim;
   s+=line(632,y+39,632,y+70,c)+earth(632,y+70,c);
   if(local)s+=pulse(632,y+77,31,c,t+i*.6);
  }
 }
 if(source||local){
  const c=source?mint:dim;
  s+=dot(130,197,c,7)+tag(160,254,'N',c)+line(130,197,130,316,c)
    +box(119,260,22,39,ink,c,1)+earth(130,316,c);
  if(source)s+=pulse(130,197,17,mint,t)+text(189,281,'R',mint,31)+text(207,289,'E',mint,23);
 }
 return s+strip(note,main?gold:two?sky:mint);
}

const branchNotes={
 single:['מבט פנימה  ·  מבנה א׳','מוליך מופע ומוליך אפס מזינים את העומס'],
 point:['מיקום הנקודה A','במוליך האפס של א׳ לפני מפסק המגן'],
 load:['העומס מחובר בין מופע לאפס','החצים מציינים כיווני ייחוס לזרם'],
 out:['הדרך אל העומס','יוצאים מהמקור במוליך המופע'],
 back:['הדרך חזרה למקור','חוזרים מהעומס דרך מוליך האפס'],
 equal:['אותו זרם בשני המוליכים','בהזנחת זליגה, הגדלים שווים'],
 before:['לפני הנתק בענף א׳','פס האפס מחובר לנקודת האפס של המקור'],
 cut:['נתק באפס בנקודה A','המופע נשאר מחובר'],
 stopped:['מעגל פתוח','אין מסלול חזרה לזרם העבודה'],
 bridge:['הצרכן עדיין מחובר','הקשר בין המופע לפס האפס עובר דרך העומס'],
 noDrop:['המפל על העומס כמעט אפס','שני קצות העומס כמעט באותו פוטנציאל'],
 meter:['מתח בין פס האפס המקומי להארקה','מד מתח בעל התנגדות כניסה גבוהה'],
 potential:['פס האפס אחרי הנתק','בין פס האפס להארקה המקומית'],
 danger:['אין זרם עבודה והפס עדיין מסוכן','סכנת חישמול גם כשהצרכן אינו פועל'],
 touch:['מגע בפס האפס המנותק','סכנת חישמול · הזרם עלול לעבור בגוף'],
 empty:['כל הצרכנים מנותקים','מתח הפס הצף אינו נקבע מהנתונים']
};

// A possible fault path in the instant of contact. The current returns via
// the soil to the source electrode, independently of the enclosure's PE.
function contact(t){
 const body='M479 240L459 279H433V307L411 344';
 const flow=d=>path(d,pale,4,`stroke-dasharray="5 31" stroke-dashoffset="${(-t*61)%36}"`);
 return flow('M67 316V200M67 142V111H609V144M609 198V240H479')
  +path('M175 100L194 111L175 122',gold)
  +path('M558 229L539 240L558 251',pink)
  +ring(433,261,11,pale)+path('M433 272V279L413 283L401 306M433 307L454 344',pale,6)
  +path(body,pink,7)+pulse(479,240,14,pink,t)+flow(body)
  +path('M393 345H465',quiet,4)
  +path('M411 345H67V338',pink,6,'stroke-dasharray="12 8"')
  +flow('M411 345H67V338')+path('M232 334L213 345L232 356',pink)
  +tag(223,315,'דרך האדמה',pink);
}

// The neutral is broken upstream of the still-closed RCD. During measurement
// a high impedance voltmeter spans local N and PE. PE never goes through the RCD.
function branch(t,stage){
 const [title,note]=branchNotes[stage];
 const touch=stage==='touch';
 const open=touch||['cut','stopped','bridge','noDrop','meter','potential','danger','empty'].includes(stage);
 const known=['potential','danger'].includes(stage),empty=stage==='empty';
 const measure=known||empty||stage==='meter',spread=stage==='bridge';
 const live=known||touch||(spread&&t>=1.9)||stage==='noDrop'||stage==='meter';
 const point=open||stage==='before'||stage==='point';
 const ret=open?(empty?quiet:live?pink:dim):sky;
 const body=stage==='load'?gold:quiet;
 const active=!open&&stage!=='point',y=240;
 let s=heading(title)
  +box(287,69,122,196,tile,dim,15)+text(348,180,'פחת',pale,28)
  +tag(67,91,'מקור')+line(67,111,67,142,pale)+ring(67,171,29,pale)
  +path('M48 171Q57 149 67 171T86 171',gold,4)+line(67,200,67,y,pale)
  +line(67,y,67,316,mint)+earth(67,316)+dot(67,y,sky,7)
  +tag(139,95,'L',gold)+tag(139,225,'N',sky)
  +path('M67 111H500',gold,6)+path('M211 240H67',sky,6)
  +path('M609 240H257',ret,6)
  +box(543,130,133,88,ink,quiet)
  +path('M599 130h20M599 218h20',ink,7)+tag(646,183,'Z',body)
  +line(609,111,609,144,empty?dim:gold)+box(596,144,26,54,ink,body,1)
  +line(609,198,609,y,ret)
  +path('M676 177H690V316H'+(measure?469:572),mint,5)+earth(572,316)+tag(643,303,'PE',mint);
 if(empty){
  s+=line(500,111,550,78,gold)+line(562,111,609,111,dim)
   +dot(500,111,gold,6)+ring(562,111,6,dim,4)+pulse(562,111,13,quiet,t);
 }else s+=line(500,111,609,111,gold,6);
 if(active){
  // A complete AC path is always present. Highlight one leg or both.
  const out=stage!=='back',back=stage!=='out';
  const arrows=(d,c)=>path(d,c,7)+path(d,pale,4,`stroke-dasharray="6 44" stroke-dashoffset="${(-t*65)%50}"`);
  if(out)s+=arrows('M67 111H609V144',gold)+path('M182 100L201 111L182 122',gold,6);
  if(back)s+=arrows('M609 198V240H67',sky)+path('M456 229L437 240L456 251',sky,6);
  if(!back)s+=line(211,y,257,y,sky,6);
 }else if(!open)s+=line(211,y,257,y,sky,6);
 if(open){
  s+=dot(211,y,sky,8)+dot(257,y,ret,8)
   +path('M225 231l18 18m0-18l-18 18',pink,5);
  if(stage==='cut'||stage==='stopped')s+=pulse(234,y,34,pink,t);
 }else if(point)s+=dot(234,y,sky,9)+pulse(234,y,20,sky,t);
 if(point)s+=text(234,195,'A',open?pink:sky,32);
 if(spread){
  // Highlight common potential, not moving charges or a current through the break.
  s+=trace('M609 111V144',pink,t,0,.35)+trace('M596 144H622V198H596Z',pink,t,.25,.55,4)
   +trace('M609 198V240H257',pink,t,.7,1.2);
 }
 const bus=spread&&t>=1.23?pink:ret;
 s+=dot(479,y,bus,9)+tag(474,215,'פס אפס',bus);
 if(stage==='point')s+=trace('M210 270H259',sky,t);
 if(stage==='equal')s+=text(184,175,'|I<tspan dy="6" font-size="22">L</tspan><tspan dy="-6">| = |I</tspan><tspan dy="6" font-size="22">N</tspan><tspan dy="-6">|</tspan>',mint,29);
 if(stage==='stopped')s+=text(463,158,'I ≈ 0',pale,27);
 if(stage==='noDrop')s+=text(473,157,'U<tspan dy="6" font-size="20">Z</tspan><tspan dy="-6"> ≈ 0</tspan>',pink,27)
  +trace('M588 144H569V198H588',pink,t,0,.7,4);
 if(stage==='danger')s+=pulse(438,y,15,pink,t);
 if(touch)s+=contact(t);
 if(stage==='load')s+=pulse(609,171,36,gold,t);
 if(measure){
  s+=line(479,y,479,252,ret,4)+ring(479,278,26,pale)
    +tag(479,288,'V')+line(479,304,479,316,mint,4)+dot(479,316,mint,6)
    +box(207,282,204,62,tile,known?pink:quiet)+text(309,325,known?'≈ 230 V':'?',known?pink:pale,37)
    +trace('M223 338H395',known?pink:quiet,t,0,1,3);
 }
 return s+strip(note,known||touch?pink:open?gold:mint);
}

// Single-line diagram for part E. This is circuit tracing, not current into
// an unloaded outlet. The two board symbols indicate independent isolation.
function socket(t,stage){
 const foreign=stage==='cross'||stage==='off',off=stage==='off';
 const [title,note]={
  separate:['שני מתקנים ביתיים נפרדים','כל לוח מזין את המתקן שלו'],
  cross:['ההצעה  ·  שקע במבנה ב׳ מלוח א׳','עוקבים אחרי מקור הזינה של השקע'],
  off:['לוח ב׳ מנותק','השקע בב׳ עדיין מקבל מתח מלוח א׳'],
  safe:['השקע הפרטי שייך למבנה ב׳','במקרה המתואר מזינים אותו מהלוח של ב׳']
 }[stage];
 const c=foreign?pink:mint;
 let s=heading(title);
 for(let i=0;i<2;i++){
  const x=21+361*i,wire=i&&off?dim:sky;
  s+=box(x,64,317,279,tile,dim,13)
   +text(x+159,103,i?'מבנה ב׳':'מבנה א׳',pale,31)
   +line(x+40,160,x+90,160,gold)
   +box(x+90,124,137,72,ink,wire)
   +line(x+90,160,x+124,160,gold)+dot(x+124,160,gold,6)
   +line(x+124,160,x+186,i&&off?134:160,gold,6)+dot(x+186,160,wire,6)
   +line(x+186,160,x+267,160,wire)+line(x+267,160,x+267,209,wire)
   +dot(x+267,160,wire,7)+ring(x+267,229,20,wire)
   +path(`M${x+253} 215l28 28m0-28l-28 28`,wire,4)
   +tag(x+152,231,i?'לוח ב׳':'לוח א׳',i&&off?pink:pale);
 }
 if(stage==='separate')return s+trace('M207 160H288V209',sky,t)+trace('M568 160H649V209',sky,t,.45)+strip(note);
 const d=foreign?'M263 160V292H493':'M616 160V292H555';
 s+=path(d,dim,5)+trace(d,c,t,0,.85,7)
   +dot(foreign?263:616,160,c,7)
   +ring(524,292,31,c,5)+dot(513,286,c,5)+dot(535,286,c,5)+dot(524,304,c,5)
   +tag(433,330,'שקע',c);
 if(off)s+=pulse(524,292,41,pink,t);
 return s+strip(note,c);
}

export function pathScene(t,stage){
 switch(stage){
  case 'map':case 'main':case 'two':case 'local':case 'source':return overview(t,stage);
  case 'separate':case 'cross':case 'off':case 'safe':return socket(t,stage);
  default:
   if(Object.hasOwn(branchNotes,stage))return branch(t,stage);
   throw Error('Unknown neutral conductor scene '+stage);
 }
}

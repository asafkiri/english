// Summer B 2025 Q1, parts B–C. All motion follows the local cue clock.
// Each scene stands alone, including after a seek or a change of speed.
import {mint,sky,gold,pink,pale,dim,text,box,dot,path,line,arrow,lerp,ground} from '../s26/board.mjs';

const ink='#091827', tile='#17364d', steel='#adc9df', copper='#d99b68';
const title=s=>text(360,40,s,pale,33);
const note=(s,c=mint)=>box(10,368,700,54,tile)+text(360,405,s,c,30);
const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const fill=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const ring=(x,y,r,c,w=4)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" fill="none" stroke-width="${w}"/>`;
const pulse=(x,y,r,c,t)=>ring(x,y,r+3*Math.sin(4*t),c,3);
const trace=(d,c,t,delay=0,span=1,w=7)=>path(d,c,w,`pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-lerp(t,delay,span)}"`);
const flow=(d,c,t,w=7)=>path(d,c,w)+path(d,pale,3,`stroke-dasharray="6 36" stroke-dashoffset="${(-t*68)%42}"`);
const tip=(x,y,c,turn=0)=>`<path transform="translate(${x} ${y}) rotate(${turn})" d="M10 0L-9 -11V11Z" fill="${c}"/>`;
const earth=(x,y)=>ground(x,y).replaceAll(sky,mint);
const tag=(x,y,w,s,c=sky)=>box(x,y,w,61,tile,c)+text(x+w/2,y+41,s,c,30);

// One representative AC phase. The load has a normal L–N circuit;
// the L–case fault is a separate branch. Only L and N traverse the RCD.
function circuit(t,stage){
 const [heading,caption]={
  case:['מכשיר בעל מעטפת מתכת','בידוד תקין מפריד בין המופע לגוף'],
  fault:['מופע נוגע במעטפת','על גוף המתכת עלול להופיע מתח מסוכן'],
  tn:['איפוס  ·  TN','חזרה במוליך מתכתי אל נקודת המקור'],
  tt:['הארקת הגנה  ·  TT','חזרה דרך שתי אלקטרודות והאדמה'],
  rcd:['הפחת משווה את הזרמים','בפעולה תקינה הזרמים מתקזזים'],
  leak:['זליגה מחוץ למוליכים הפעילים','חלק מהזרם עוקף את הפחת בדרך חזרה'],
  trip:['הפחת מנתק את הזינה','המגעים נפתחים ומוליך ההגנה רציף']
 }[stage];
 const rcd=['rcd','leak','trip'].includes(stage);
 const bare=['case','fault'].includes(stage);
 const tt=stage==='tt',trip=stage==='trip',broken=!['case','rcd'].includes(stage);
 const live=!trip||t<=0,highlight=broken&&live;
 const faultColor=highlight?pink:steel;
 const a=trip?lerp(t,0,.32):0;
 const L=live?(highlight?pink:gold):dim;
 const N=live?sky:dim;
 let s=title(heading)
  +text(79,83,'מקור',steel,27)
  +box(490,65,187,218,tile,faultColor,17)
  +text(584,262,'גוף מתכת',faultColor,27)
  +path('M80 109V136M80 196V226',pale,5)+ring(80,166,30,pale)
  +path('M61 166Q70 142 80 166T99 166',gold,4)
  +text(153,94,'L',gold,29)+text(153,211,'N',sky,29)
  +path('M556 109V139M556 195V226',steel,5)
  +box(539,139,34,56,ink,steel,2)+text(612,177,'עומס',pale,27);
 if(rcd){
  s+=box(234,66,205,210,'none',dim,16)+text(337,261,'פחת',pale,26)
   +text(337,168,highlight?'ΔI ≠ 0':'ΔI = 0',highlight?pink:mint,29);
 }
 const outgoing=rcd?'M80 109H290M372 109H556':'M80 109H556';
 const neutral=rcd?'M556 226H372M290 226H80':'M556 226H80';
 s+=live?flow(outgoing,L,t)+flow(neutral,N,t,highlight?4:7)
  :path(outgoing,dim,5)+path(neutral,dim,5)+line(80,109,290,109,gold,6)+line(80,226,290,226,sky,6);
 if(rcd){
  for(const [y,c] of [[109,gold],[226,sky]]){
   s+=line(290,y,372-10*a,y-31*a,c,6)+dot(290,y,c,7)+dot(372,y,live?c:dim,7);
  }
 }
 if(live)s+=tip(197,109,L)+tip(467,226,sky,180);
 // The break in the conductor disappears only in the fault scenes.
 s+=line(556,109,621,109,L,6);
 if(broken){
  s+=(highlight&&!bare?flow('M621 109H677V283',pink,t):path('M621 109H677V283',highlight?pink:dim,5))
   +dot(677,109,faultColor,8);
  if(highlight)s+=pulse(677,109,21,pink,t);
 }else s+=box(617,94,26,31,sky,'none',4);
 if(bare){
  s+=path('M80 226V315',steel,5)+earth(80,315)
   +text(392,332,broken?'פגיעה בבידוד':'בידוד שלם',broken?pink:sky,29)
   +(broken?'':pulse(630,109,22,sky,t));
 }else{
  const back=tt?'M677 283V311H80V226':'M677 283V317H80V226';
  if(tt){
   s+=box(22,295,676,62,'#4b382b','none',5)
    +each(2,i=>box((i?677:80)-7,283,14,64,copper,'none',2))
    +path('M677 283V311M80 311V226',mint,5);
  }else s+=path('M80 226V330',mint,5)+earth(80,330);
  s+=tt?trace('M677 311H80',gold,t,.1,.8,4)+path('M677 311H80',pale,4,`stroke-dasharray="4 21" stroke-dashoffset="${-t*58%25}"`)
   :highlight?flow(back,mint,t):path(back,mint,6);
  s+=dot(80,226,sky,8)+dot(677,283,mint,7);
  if(highlight)s+=tip(255,tt?311:317,tt?gold:mint,180)+tip(562,tt?311:317,tt?gold:mint,180);
  s+=text(367,350,tt?'אדמה':'PE',mint,28);
 }
 return s+note(caption,stage==='fault'||stage==='leak'?pink:mint);
}

function methods(t,stage){
 const known=stage!=='choose',extra=stage==='elv';
 let s=title('בחירת ההגנה לפי תוכנית המתקן')
  +box(229,64,262,61,tile,sky)+text(360,106,'הזנת החווה',pale,31)
  +path('M360 125V156H125V201M360 156V201M360 156H595V201',dim,5);
 for(const [i,[abbr,name]] of [['TN','איפוס'],['TT','הארקת הגנה'],['ELV','מתח נמוך מאוד']].entries()){
  const x=125+235*i;
  const c=extra&&i===2?pink:mint;
  s+=trace(`M360 125V156H${x}V201`,c,t,.16*i,.65,5)
   +box(x-109,201,218,121,tile,c)+text(x,247,known?name:'?',pale,28)
   +text(x,298,known?(i===2&&extra?'≤ 24 V':abbr):'·',c,33);
 }
 if(extra)s+=path('M583 340l24 20m-24 0 24 -20',pink,5)+path('M112 350l9 9 17 -20M347 350l9 9 17 -20',mint,5);
 return s+note(extra?'הזנה של 400 וולט חורגת ממתח נמוך מאוד':known?'שלוש שיטות בתקנות החצרים החקלאיים':'איזו שיטה מתאימה למתח הנתון?',extra?gold:sky);
}

function protectiveWire(t){
 return title('מתקן קבוע באיפוס או בהארקת הגנה')
  +box(24,72,131,262,tile,steel)+text(89,121,'לוח',pale,30)
  +box(438,77,248,173,tile,sky)+box(455,93,214,141,ink,sky)
  +text(562,143,'מכשיר',pale,29)+text(562,193,'סוג II',sky,32)
  +text(199,103,'L',gold,27)+flow('M126 121H438',gold,t)
  +text(199,191,'N',sky,27)+flow('M438 209H126',sky,t)
  +box(74,273,54,22,copper)+line(128,284,389,284,dim,5)
  +trace('M128 284H389',mint,t)+dot(389,284,mint,9)
  +text(197,270,'PE',mint,28)+text(532,293,'מוליך הארקה',mint,28)
  +note('נדרש מוליך הארקה גם כשכל המכשירים מסוג II');
}

function panel(x,y,c){
 return box(x,y,128,122,ink,c)+each(3,i=>box(x+18+34*i,y+19,24,58,steel,'none',3)
  +box(x+21+34*i,y+32,18,24,ink,'none',3))+line(x+21,y+97,x+108,y+97,c,5);
}
function socket(x,y,c){
 return box(x,y,128,122,ink,c)+ring(x+64,y+61,48,c)
  +dot(x+47,y+48,steel,8)+dot(x+81,y+48,steel,8)+dot(x+64,y+82,steel,8);
}
const limits=[
 ['קו המזין לוח','0.30 A','300 mA'],
 ['בית תקע עד 32 אמפר כולל','0.03 A','30 mA'],
 ['בית תקע מעל 32 אמפר','0.10 A','100 mA']
];
function sensitivity(t,stage){
 const known=!stage.endsWith('Q');
 const index=['board','socket32','socketOver'].indexOf(stage.replace(/Q$/,''));
 if(index<0){
  return title('זרם הפעלה מרבי לפי יעד המעגל')+limits.map(([label,v,ma],i)=>{
   const y=69+96*i;
   return box(10,y,700,82,tile)+text(697,y+52,label,pale,28,'start')
    +text(278,y+52,v,sky,28)+text(106,y+52,ma,mint,31)
    +line(24,y+69,24+164*lerp(t,.16*i,.6),y+69,mint,4);
  }).join('')+note('הסף של 32 אמפר מתייחס לבית התקע',gold);
 }
 const [label,v,ma]=limits[index];
 return title(label)+box(34,85,166,127,tile,sky)
  +text(117,133,'מפסק',pale,29)+text(117,176,'פחת',sky,34)
  +arrow(203,149,539,149,sky,t,0,7)+text(372,116,index?'מעגל סופי':'קו ללוח',pale,28)
  +(index?socket:panel)(556,86,gold)
  +text(360,260,'זרם הפעלה מרבי',steel,29)
  +(known?text(360,319,v+'  =  '+ma,mint,42):text(360,319,'?',gold,42))
  +note(known?'כופלים באלף כדי לעבור למיליאמפר':'בוחרים לפי מה שהמעגל מזין',sky);
}

// The drinking trough, water pipe, railing, drain and reinforcing mesh are
// independent conductors. The bonding lines are connections, not load current.
function cow(){
 return `<g stroke="#17364d" stroke-width="3" stroke-linejoin="round">
  <path d="M240 156Q262 143 284 177L294 212 276 246H260L267 231 268 212 250 192ZM374 174L407 179 409 210 422 241 407 248 384 212Z" fill="#c7d8e1"/>
  <path d="M358 165Q387 149 402 174L395 193Q370 205 357 185Z" fill="#efb5a4"/>
  <path d="M215 119Q246 86 299 93L367 97Q424 85 436 122L440 163 438 201 446 251H425L415 210 390 174Q337 194 273 181L258 213 251 252H231L234 186Q203 178 194 152Z" fill="#fff"/>
  <path d="M221 105L207 102Q191 90 178 103L161 127 146 142Q140 159 160 162L202 149 222 154Q237 141 234 125Z" fill="#fff"/>
  <path d="M428 111Q454 112 454 149L462 182" fill="none" stroke="#adc9df" stroke-width="4"/>
  <path d="M462 178Q450 191 472 200L468 184Z" fill="#adc9df"/>
  <path d="M229 245H252L250 253H229ZM424 245H446L447 253H426ZM261 243H278L276 250H256ZM404 244L422 238 425 248 405 251Z" fill="#17364d"/>
  <path d="M206 107Q230 83 242 97Q236 113 206 113Z" fill="#68839a"/>
  <path d="M182 102Q171 96 176 84Q182 95 192 96Z" fill="#f2d6a9"/>
  <path d="M253 99Q282 89 317 95L341 97Q326 104 326 119Q321 137 294 131Q272 130 272 116ZM375 99Q421 90 430 113Q412 110 417 129Q414 155 391 147Q377 144 378 127Q378 114 366 109ZM304 184Q324 148 342 162Q346 171 361 179Q341 187 304 184ZM232 185L239 217 255 219 266 187ZM408 189L423 167 438 172 436 200 421 211ZM191 107Q174 107 173 126Q172 137 186 135Q204 129 191 107Z" stroke="none" fill="#24465f"/>
  <path d="M151 139Q163 139 169 155L160 161Q141 160 145 144Z" fill="#eeb9a8"/>
 </g>`+dot(182,121,'white',5)+dot(181,121,ink,2.8)+dot(152,145,ink,2.7);
}
function barn(t,stage){
 const joined=stage==='bond';
 const c=joined?mint:pink;
 let room=box(36,253,584,25,'#536e86',dim,2)
  +path('M146 261H556M146 271H556',steel,3)
  +each(12,i=>line(150+i*36,257,150+i*36,275,steel,2))
  +path('M59 157V133Q59 116 76 116H90Q107 116 107 133V139',steel,11)
  +path('M107 141v16',sky,4,`stroke-dasharray="4 6" stroke-dashoffset="${-t*32%10}"`)
  +path('M488 251V119H600V251M488 171H600M488 218H600',steel,11)
  +path('M56 205V251M148 205V251',steel,11)
  +fill('M37 163H166L148 209H55Z',steel)+box(34,155,134,13,sky,'none',3)
  +path('M79 253V277H124V253',copper,5)
  +path('M84 267H119',sky,10)
  +text(110,101,'צינור',pale,27)+text(549,101,'מעקה',pale,27)+text(102,199,'שוקת',ink,26)
  +text(122,312,'תעלת נוזלים',steel,27)+text(424,312,'רשת מתכת ברצפה',steel,27)+cow();
 if(joined){
  const wires=[
   ['M206 42H14V189H49',49,189],
   ['M257 42V62H38V132H59',59,132],
   ['M389 42V62H488V119',488,119],
   ['M440 42V54H634V266H555',555,266],
   ['M169 42H4V265H79',79,265]
  ];
  room+=box(150,34,315,16,copper,'none',4)+path('M465 42H610',mint,6)+text(644,50,'PE',mint,28);
  wires.forEach(([d,x,y],i)=>{
   room+=trace(d,mint,t,i*.22,.65,5);
   if(t>i*.22+.6)room+=dot(x,y,ink,8)+dot(x,y,mint,5);
  });
 }else{
  room+=pulse(153,157,20,pink,t)+pulse(241,249,20,pink,t)
   +path('M160 157L221 138Q258 135 241 249',ink,7)
   +trace('M160 157L221 138Q258 135 241 249',pink,t,0,1,4)
   +text(337,55,'הפרש מתח אפשרי',pink,30);
 }
 return title(joined?'פס השוואת פוטנציאלים':'שתי נקודות מגע בו־זמנית')
  +`<g transform="translate(20 42)">${room}</g>`
  +note(joined?'מחברים את חלקי המתכת ואת תעלות הנוזלים':'בין השוקת לרצפה עלול לזרום זרם דרך הגוף',c);
}

// Regulation 68: the number strip progresses without disclosing later cases.
function construction(t){
 const swing=6*Math.sin(t*1.7);
 return path('M50 267H669',dim,6)
  +path('M70 264V152H202V264M136 153V263M70 210H202',steel,8)
  +path('M15 150H236M30 206H224',steel,6)
  +path('M274 263V91H304V263M182 126H468V113H182Z',gold,6)
  +path('M274 101L196 112M302 100L453 112M274 138L304 167 274 196 304 225 274 254',gold,4)
  +line(373,126,373+swing,196,pale,4)
  +box(336+swing,193,74,42,tile,sky,2)
  +box(490,145,179,101,sky,pale,12)+box(506,160,46,38,ink)
  +box(568,160,47,86,ink,'none',4)+dot(577,199,steel,4)
  +dot(528,251,ink,18)+ring(528,251,14,steel)+dot(632,251,ink,18)+ring(632,251,14,steel)
  +text(150,310,'אתר בנייה',gold,30)+text(567,310,'קרון מגורים',sky,30);
}
function building(t,foundation){
 const options=foundation?['TN-C-S','TT']:['TT','TN-C-S','TN-S'];
 return path('M23 160L163 88 303 160M53 144V277H273V144',steel,8)
  +box(132,181,62,95,tile,steel,2)
  +each(2,i=>box(75+139*i,183,36,49,sky,'none',3))
  +(foundation?
    box(37,273,252,28,'#5a705e',dim,3)+trace('M55 198V287H273V198',mint,t)
    +text(164,342,'הארקת יסוד',mint,30)
    :line(53,243,53,283,mint,5)+earth(53,283)+text(169,342,'הארקת הגנה קיימת',mint,28))
  +options.map((v,i)=>{
   const y=(foundation?114:82)+(foundation?117:91)*i;
   const what=foundation?(i?'לולאה או התנגדות':'אי אפשר לאפס'):(i?'אינו אפשרי':'אינה תקינה');
   return box(330,y,378,77,tile)+text(623,y+49,v,sky,29)
    +text(446,y+47,what,pale,26)+trace(`M564 ${y+63}l118 -49`,pink,t,.32*i,.56,6);
  }).join('');
}
function lamp(t){
 const light=.18+.07*Math.sin(t*2);
 return path('M49 298H663',dim,6)
  +fill('M166 142H277L337 294H63Z',`rgba(255,207,115,${light})`)
  +box(421,102,32,194,steel,'none',4)
  +box(350,277,174,18,steel,'none',3)
  +path('M437 110H210',steel,18)+box(154,106,134,39,sky)
  +box(166,135,110,12,gold)+text(222,86,'גוף תאורה',sky,30)
  +arrow(571,194,459,194,mint,t)+text(587,155,'עמוד מוליך',mint,30)
  +text(342,344,'החלופה חלה על גוף התאורה',pale,29);
}
function permit(t){
 return box(47,87,202,254,pale,steel)+fill('M191 87H249V145H191Z',sky)
  +line(77,131,161,131,ink,9)+each(3,i=>line(77,171+i*31,218,171+i*31,dim,6))
  +trace('M71 301Q139 214 115 310Q136 255 150 304L215 271',ink,t,0,1.6,5)
  +text(483,147,'היתר מאת המנהל',sky,32)
  +text(483,220,'במתקן אחר',pale,30)
  +text(483,277,'בהתאם לתנאי ההיתר',mint,31);
}
function exception(t,n){
 const [heading,caption]=[
  ['מתי מותרת הגנה בלעדית?','נדרשת התאמה מלאה לאחת החלופות'],
  ['אתר בנייה, קרון מגורים או מבנה ארעי','החלופה כוללת גם כל מתקן ארעי אחר'],
  ['הארקת ההגנה אינה עומדת בדרישות','וגם שתי צורות האיפוס אינן אפשריות'],
  ['במבנה קיימת הארקת יסוד','עכבת הלולאה או ההתנגדות לאדמה מונעת TT'],
  ['גופי תאורה על עמודים מחומר מוליך','בודקים את חומר העמוד ואת ייעודו'],
  ['מתקנים אחרים שהמנהל התיר','רק בהתאם לתנאים שבהיתר']
 ][n];
 const art=n===0?text(360,116,'תקנה 68',sky,44)+text(360,196,'מפסק מגן כהגנה בלעדית',pale,33)
  +text(360,270,'בפני חישמול',pale,33)
  :n===1?construction(t):n<4?building(t,n===3):n===4?lamp(t):permit(t);
 const strip=each(5,i=>{
  const x=607-124*i,y=345,j=i+1,c=j<n?mint:j===n?gold:dim;
  return (i?line(x+21,y,x+103,y,c,4):'')+dot(x,y,c,20)+text(x,y+10,j,ink,28);
 });
 return title(heading)+'<g transform="translate(28 0) scale(.92 .87)">'+art+'</g>'+strip+note(caption,n?sky:gold);
}

function mainSwitch(t){
 return title('תקנה 69  ·  מיקום מפסק המגן')
  +text(360,100,'מפסק המגן משמש כמפסק ראשי',pale,30)
  +tag(231,119,258,'מפסק מגן',mint)+arrow(48,149,222,149,sky,t)+arrow(498,149,672,149,sky,t,.3)
  +text(360,230,'או בטור עם המפסק הראשי',pale,30)
  +tag(110,252,216,'מפסק ראשי',sky)+tag(409,252,202,'מפסק מגן',mint)
  +line(48,282,110,282,steel,6)+arrow(330,282,404,282,sky,t,.3)+line(611,282,672,282,steel,6)
  +note('זרם הפעלה נומינלי של 30 מיליאמפר לפחות',gold);
}
function thresholds(t){
 return title('תקנה 70  ·  שתי חלופות')
  +box(387,70,323,275,tile)+box(10,70,323,275,tile)
  +text(549,122,'זרם תקלה מזערי',pale,29)+text(171,122,'התנגדות מרבית',pale,29)
  +text(360,213,'או',gold,27)
  +each(10,i=>box(405+i*29,175,24,55,ink)+box(405+i*29,175,24*lerp(t,i*.09,.24),55,mint))
  +text(548,300,'I ≥ 10 × IΔn',mint,33)
  +line(171,152,171,196,sky,6)+box(161,196,20,50,copper,'none',2)
  +each(3,i=>trace(`M${151-i*26} 193v22a${20+i*26} ${26+i*6} 0 0 0 ${40+i*52} 0v-22`,gold,t,.15*i,.57,4))
  +text(171,300,'Rᴇ ≤ U / IΔn',sky,33)
  +note('סכנה מוגברת  ·  24 וולט     אחרת  ·  50 וולט',gold);
}
function disconnect(t,stage){
 const cable=stage==='line';
 let s=title('תקנה 71  ·  '+(cable?'קו ללוח':stage==='final'?'מעגל סופי':'רציפות מוליך ההארקה'))
  +box(207,65,307,231,tile,dim)+text(360,95,'מפסק מגן',pale,27);
 for(const [i,label] of ['L1','L2','L3','N','PE'].entries()){
  const y=132+47*i, c=i===4?mint:i===3?sky:gold;
  const bypass=i===4||i===3&&cable;
  const k=stage==='continuous'?1:lerp(t,0,.61);
  s+=text(65,y+10,label,c,30);
  if(bypass)s+=line(117,y,629,y,dim,6)+trace(`M117 ${y}H629`,c,t,.2,.65,7);
  else s+=line(117,y,309,y,c,6)+line(309,y,407-8*k,y-23*k,c,6)
   +line(407,y,629,y,k===0?c:dim,6)+dot(309,y,c,7)+dot(407,y,steel,7);
  s+=dot(117,y,c,7)+dot(629,y,c,7);
 }
 return s+note(cable?'בקו מותר להשאיר את מוליך האפס מחובר':stage==='final'?'כל המופעים והאפס מופסקים יחד':'מוליך ההארקה נשאר רציף תמיד');
}


function dates(t){
 return title('תיקון תשפ״ה בחצרים חקלאיים')
  +text(360,102,'תכנון המתקן או תכנון שינוי יסודי בו',pale,29)
  +text(140,178,'פרסום',sky,30)+text(571,178,'תחילה',mint,30)
  +path('M135 216H678',dim,5)+trace('M135 216H572',sky,t,0,.95)
  +arrow(572,216,678,216,mint,t,.9)+dot(135,216,sky,11)+dot(572,216,mint,11)
  +text(135,275,'20.1.2025',sky,34)+text(572,275,'20.4.2025',mint,34)
  +text(354,204,'שלושה חודשים',steel,26)
  +text(360,337,'נניח שהתכנון החל ביום התחילה או אחריו',gold,30)
  +note('מועד תחילת התכנון אינו מצוין בשאלה',sky);
}

function paired(t){
 return title('הגנה נוספת בחווה')
  +['איפוס','הארקת הגנה'].map((name,i)=>{
   const y=74+144*i;
   return box(423,y,255,114,tile,sky)+text(551,y+48,name,pale,32)+text(551,y+92,i?'TT':'TN',sky,31)
    +line(326,y+57,376,y+57,gold,7)+trace(`M351 ${y+32}v50`,gold,t,.18*i,.41)
    +box(42,y,237,114,tile,mint)+text(160,y+69,'מפסק פחת',mint,32);
  }).join('')
  +note('לפי התוכנית מתקינים מפסק פחת אחד או יותר');
}

function roles(t){
 return title('מה תפקידו של מפסק המגן?')
  +text(360,99,'בחווה  ·  הגנה נוספת',mint,31)
  +tag(384,120,326,'איפוס או הארקת הגנה',sky)
  +line(293,150,357,150,gold,6)+trace('M325 128V172',gold,t,0,.36)
  +tag(23,120,241,'מפסק פחת',mint)
  +line(39,210,681,210,dim,3)
  +text(360,259,'מתי אפשר להסתמך עליו לבדו?',pale,31)
  +tag(231,280,258,'מפסק מגן',gold)
  +pulse(448,310,10,gold,t)
  +note('השאלה עוסקת בהגנה בפני חישמול',sky);
}

function overview(t,review){
 const labels=review?[
  ['אתר בנייה, קרון מגורים או מתקן ארעי','1'],
  ['הארקת הגנה קיימת שאינה תקינה','2'],
  ['מבנה עם הארקת יסוד','3'],
  ['גופי תאורה על עמודים מוליכים','4'],
  ['היתר מאת המנהל','5']
 ]:[['מיקום וזרם הפעלה נומינלי','69'],['לולאת תקלה או התנגדות האלקטרודה','70'],['אילו מוליכים מפסיקים','71']];
 const step=review?59:93;
 return title(review?'תקנה 68  ·  חמש חלופות':'תקנות משלימות להגנה בלעדית')
  +labels.map(([label,n],i)=>{
   const y=65+step*i,c=i%2?sky:mint;
   return box(28,y,663,step-7,tile)
    +text(352,y+step/2+7,label,pale,29)
    +dot(647,y+step/2-3,c,review?21:30)
    +text(647,y+step/2+7,n,ink,28)
    +trace(`M52 ${y+step/2-1}h34`,c,t,i*.19,.3,5);
  }).join('')+note(review?'צריך לקיים את כל תנאי החלופה שנבחרה':'תקנה 68 קובעת מתי השיטה מותרת',gold);
}

export function protect(t,stage){
 switch(stage){
  case 'date':return dates(t);
  case 'paired':return paired(t);
  case 'steps': case 'check':return overview(t,stage==='check');
  case 'case': case 'fault': case 'tn': case 'tt': case 'rcd': case 'leak': case 'trip':return circuit(t,stage);
  case 'only':return roles(t);
  case 'choose': case 'methods': case 'elv':return methods(t,stage);
  case 'pe':return protectiveWire(t);
  case 'boardQ': case 'socket32Q': case 'socketOverQ':
  case 'board': case 'socket32': case 'socketOver': case 'limits':return sensitivity(t,stage);
  case 'touch': case 'bond':return barn(t,stage);
  case 'conditions':return exception(t,0);
  case 'case1': case 'case2': case 'case3': case 'case4': case 'case5':return exception(t,Number(stage.at(-1)));
  case 'main':return mainSwitch(t);
  case 'thresholds':return thresholds(t);
  case 'final': case 'line': case 'continuous':return disconnect(t,stage);
  default:throw Error('Missing farm protection scene '+stage);
 }
}

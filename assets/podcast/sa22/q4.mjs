import {build,path,line,text,box,flow,ground,arrow,lerp,dot,mint,gold,pink,sky,pale,dim} from './board.mjs';

const areas={
 title:[715,8,93,35],opening:[273,42,536,35],a:[196,75,614,32],b:[106,63],c:[180,168,630,32],
 diagram:[22,220,713,469],all:[23,70,787,127],arrows:[51,613,658,73],in:[398,618,309,66],out:[48,617,188,66],
 bay:[27,236,142,449],end:[39,518,109,160],top:[27,226,149,192],join:[46,322,113,98],
 buses:[24,230,707,98],dots:[58,232,79,102],cross:[62,292,40,42],selectors:[30,306,120,94],
 earth3:[66,367,103,50],breaker:[31,411,79,65],ct:[23,470,100,44],sense:[20,419,117,98],
 earth6:[63,500,81,44],earth7:[34,566,112,45],split:[40,498,112,118],switch:[51,530,56,53],
 transformer:[31,599,105,56],coupler:[265,226,149,406],loop:[300,240,93,369]
};
const has=(id,ids)=>ids.split(' ').includes(id);
const dark='#11283c',dash='stroke-dasharray="10 9"';
const ring=(x,y,r,c,w=4)=>dot(x,y,c,r)+dot(x,y,dark,r-w);
const trace=(d,t,c,w=7)=>path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,0,2.7))+'"');
const label=(x,y,s,c=pale)=>text(x,y,s,c,25);
function metro(t,id){
 const u=t;
 let s=label(360,39,'מפת רכבת • מחפשים תחנות מעבר');
 const route=['M45 277H176L312 141H666','M50 92H215L403 280H670','M312 336V93H500L645 238'];
 for(const [i,d] of route.entries())s+=flow(d,u*.65,[sky,gold,mint][i]);
 for(const [x,y] of [[95,277],[176,277],[475,141],[652,141],[151,92],[403,280],[564,280],[312,310],[490,93],[634,227]])s+=ring(x,y,11,pale);
 const k=lerp(u,18,3);
 for(const [x,y] of [[312,141],[312,189]])s+=ring(x,y,14,pale,6)+dot(x,y,pink,7*k);
 if(k)s+='<g opacity="'+k+'">'+line(332,168,438,210,pink,3)+label(505,216,'צומת',pink)+'</g>';
 return s+label(360,395,'החיבורים קובעים לאן אפשר להגיע',sky);
}
function single(t,id){
 const k=has(id,'abstract structure')?1:id==='merge'?lerp(t,.3,2.8):0;
 let s=label(360,40,'מעגל תלת־מופעי אחד');
 for(const [i,c] of [sky,gold,mint].entries()){
  const y=216+(i-1)*95*(1-k);
  s+=flow('M125 '+y+'H653',t,c);
  if(k<.95)s+='<g opacity="'+(1-k)+'">'+text(78,y+9,['R','S','T'][i],c,30)+'</g>';
 }
 if(k)s+='<g opacity="'+k+'">'+text(360,171,'R  ·  S  ·  T',pale,32)+arrow(640,216,675,216,mint)+'</g>';
 return s+label(360,393,k===1?'בתרשים חד־קווי • קו אחד מייצג את שלושתם':'שלושה מוליכי מופע במעגל',pale);
}
// As in the scan, six bays in order. This is a reduced connectivity map.
// At a crossing the arch explicitly denotes that the two lines do not join.
function overview(t,id){
 const fault=has(id,'fault outage'),one=has(id,'repair reserve capacity'),
  focus=has(id,'identify field chain'),incoming=has(id,'entry feed'),outgoing=has(id,'exit exitFlow'),
  mark9=has(id,'inside frame'),upper=fault?pink:one?dim:sky;
 let s=line(23,63,696,63,upper,7)+line(23,128,696,128,mint,7)
   +label(142,38,one?'פס מחוץ לשירות':fault?'תקלה בפס':'פס עליון',upper)+text(490,108,'פס תחתון',mint,22)
   +path('M243 46V315H356V46',mark9?gold:dim,3,dash)
   +path('M273 63V115Q299 128 273 141V289H330V128',dim,5)
   +dot(273,63,upper,8)+dot(330,128,mint,8)+box(260,192,26,26,dark,dim,2)+text(300,343,'9',mark9?gold:dim,26);
 if(mark9)s+=trace('M273 63V115Q299 128 273 141V289H330V128',t,gold,6);
 else s+=line(273,218,256,196,dim,4);
 if(focus)s+=box(26,151,83,212,'#88c4ff18',gold);
 for(const [i,x] of [65,172,427,545,653].entries()){
  const enter=i===2||i===4,up=!one&&(i===0||i===2||i===3),c=up?upper:mint;
  const y=up?63:128;
  const route='M'+x+' '+y+(up?'v52q22 13 0 26':'')+'V314';
  const active=(!incoming||enter)&&(!outgoing||!enter)&&(!focus||i===0)&&!mark9;
  const ink=active?c:dim;
  s+=path(route,ink,5)+dot(x,y,ink);
  if(active&&!(up&&fault))s+=flow(route,enter?-t:t,ink);
  s+=box(x-13,191,26,26,dark,ink,1)+arrow(x,enter?319:287,x,enter?286:319,ink,active?t:60)+label(x,353,enter?'כניסה':'יציאה',ink);
 }
 return s+label(360,410,focus?'מסגרת אחת • מעגל יציאה אחד':mark9?'שדה 9 נשאר בתוך התחנה':'סכמה מפושטת • שתי כניסות ושלוש יציאות');
}
function choose(t,id){
 const top=has(id,'first upper upperAgain selector'),bottom=has(id,'lower'),tie=has(id,'tie traceTie bridge inner recapTie'),open=!top&&!bottom;
 const left='M232 73V128Q262 144 232 160V198',right='M487 144V198';
 let s=line(54,73,668,73,sky,7)+line(54,144,668,144,mint,7)
  +label(360,44,'פס עליון',sky)+label(603,121,'פס תחתון',mint)
  +path(left,sky,6)+path(right,mint,6)+dot(232,73,sky,10)+dot(487,144,mint,10);
 if(tie){
  const d=left+'V275H487V144';
  s+=path(d,dim,5)+trace(d,t,gold,7)+box(217,225,30,30,dark,gold,1)
    +path('M193 54V314H526V54',gold,3,dash)+text(360,248,'9',gold,34)+label(360,382,'שדה מקשר • שני הקצוות בפסים',gold);
 }else{
  s+=path('M232 253V285H487V253M360 285V354',dim,6);
  for(const [x,closed,c] of [[232,top,sky],[487,bottom,mint]]){
   s+=dot(x,198,pale)+dot(x,253,pale)+line(x,253,x+(closed?0:40),closed?198:211,closed?c:dim,6);
   if(!open)s+=label(x+(x===232?-72:92),231,closed?'סגור':'פתוח',closed?c:pale);
  }
  if(!open)s+=flow((top?left:right)+'V285H360V355',t,top?sky:mint);
  else s+=trace('M360 353V285H232V253M360 285H487V253',t,gold,6);
  s+=dot(360,285,pale)+arrow(360,335,360,364,pale)+label(360,403,'שדה יציאה אחד');
 }
 return s;
}
function crossing(t,id){
 let s='';
 for(const [x,c,joined] of [[184,sky,false],[538,mint,true]]){
  const focus=has(id,'junction contact')===joined;
  s+=box(x-157,36,314,351,dark,focus?gold:dim)+label(x,87,joined?'נקודת חיבור':'חצייה',c)
   +line(x-124,210,x+124,210,pale,6)+line(x,123,x,296,c,6);
  if(joined)s+=flow('M'+x+' 123V210h124',t,mint)+dot(x,210,mint,14);
  else s+=flow('M'+x+' 123V296',t,sky);
  s+=label(x,354,joined?'יש חיבור':'אין חיבור',pale);
 }
 return s;
}
function devices(t,id){
 const n={third:3,sixth:6,seventh:7,above:6,below:7}[id],lineSwitch=has(id,'isolator split gap'),chosen=n||lineSwitch;
 let s=line(276,19,276,228,sky,6)+line(276,286,276,399,mint,6)+box(256,84,40,40,dark,sky,2)
 +label(164,112,'מפסק 4',sky)+dot(276,151,sky,20)+dot(276,151,dark,15)+line(276,130,276,172,sky,5)
 +label(159,159,'שנאי זרם 5',sky)+dot(276,228,pale)+dot(276,286,pale)
 +line(276,286,232,236,lineSwitch?gold:pale,6)+label(134,263,'מנתק קו',lineSwitch?gold:pale)+arrow(276,366,276,407,mint)+label(190,396,'לקו',mint);
 for(const [v,y,name] of [[3,40,'צד הפסים'],[6,192,'צד המפסק'],[7,324,'צד הקו']]){
  const focus=n===v||!chosen,c=focus?gold:dim;
  s+=dot(276,y,c)+line(276,y,359,y,c,5)+line(359,y,412,y-25,c,5)+dot(359,y,c,6)+dot(428,y,c,6)
   +path('M428 '+y+'h34v24',c,5)+ground(462,y+24)+text(584,y+6,String(v),c,28)+label(584,y+40,name,c);
  if(focus)s+=trace('M276 '+y+'H359l53 -25',t,mint,5);
 }
 if(lineSwitch)s+=box(207,214,101,86,'#ffcf7315',gold);
 return s;
}
function transform(t,id){
 const ct=has(id,'meter ct ctSmall primary recapCT'),possible=has(id,'likely maybe recapVT');
 let s=label(360,37,ct?'שנאי זרם • בטור':'שנאי בענף צדדי')+flow('M147 77V347',t,sky)+arrow(147,324,147,367,sky)+label(147,406,'קו ראשי',sky);
 if(ct){
  s+=path('M147 154a55 55 0 1 0 .01 0',mint,10)+text(60,219,'5',mint,32)
   +flow('M207 209H430',t,mint)+box(430,155,225,110,dark,mint)+label(542,201,'ממסר',mint)+label(542,237,'הגנה')
   +label(334,179,'אות מוקטן',mint);
 }else{
  s+=dot(147,206,gold,10)+line(147,206,292,206,gold,6)+trace('M147 206H292',t,pale,6)
   +text(235,183,'8',gold,34);
  for(const x of [336,397])s+=path('M'+x+' 162a44 44 0 1 0 .01 0',gold,6);
  s+=label(545,199,'שנאי',gold)+text(544,237,possible?'VT / PT ?':'?',pale,31)+label(455,348,'חסר מקרא לאימות הייעוד',pale);
 }
 return s;
}
function contacts(t,id){
 const arc=has(id,'arc spark pressure'),breaker=has(id,'breakerRole trip rating recapBreaker'),gap=breaker?lerp(t,.5,.6):1;
 let s=label(360,50,breaker?'מפסק זרם 4':arc?'קשת חשמלית בין מגעים':'מנתק ריקם 2')
  +line(64,212,298,212,sky,11)+line(427,212,662,212,sky,11)+line(298,212,427-43*gap,212-89*gap,pale,10)
  +dot(298,212,gold,13)+dot(427,212,gold,13);
 if(arc||(breaker&&t<1.35)){
  const x=427-43*gap,y=212-89*gap;
  s+=path('M'+x+' '+y+'q40 35 '+(426-x)+' '+(212-y),pink,9+Math.sin(t*13)*2)
    +flow('M64 212H298',t,gold)+flow('M427 212H662',t,gold);
 }
 if(breaker)s+=box(260,87,216,209,'#59efd211',mint,10);
 return s+label(360,361,breaker?'קוטע זרם בתחום כושר ההפסקה':arc?'הזרם עשוי להימשך גם דרך מרווח':'תפקידו ליצור הפרדה חשמלית',breaker?mint:arc?pink:sky);
}
function relay(t,id){
 const order=['read','decide','interrupt'].indexOf(id);
 let s=label(360,47,'מהמדידה ועד לקטיעת הזרם');
 for(const [i,x] of [586,360,134].entries()){
  const active=order<0||i===order,c=active?[sky,gold,mint][i]:dim;
  s+=box(x-93,115,186,176,dark,c)+text(x,160,['5','ממסר','4'][i],c,27)+label(x,211,['שנאי זרם','הגנה','מפסק זרם'][i],pale)
   +label(x,263,['מודד','מחליט','מנתק'][i],c);
  if(i<2)s+=arrow(x-94,202,x-132,202,pale,t,i*.8,5);
 }
 return s+label(360,377,'הממסר נמצא במעגל ההגנה ואינו מסומן באיור');
}
function neutral(t,id){
 const coil=has(id,'coil watt cancel residual'),z=['Z = 0','Z = R','Z = XL'];
 let s=label(360,44,'נקודת האפס של המקור ביחס לאדמה');
 for(const [i,x] of [130,360,590].entries()){
  const c=coil&&i!==2?dim:[sky,gold,mint][i];
  s+=dot(x,109,c,8)+line(x,109,x,161,c,6)+label(x,93,'N',c)+line(x,235,x,277,c,6)+ground(x,277)
   +label(x,351,['ישירה','נגד','סליל כיבוי'][i],c)+text(x,395,z[i],c,27);
  if(i===0)s+=line(x,161,x,235,c,6);
  if(i===1)s+=box(x-14,161,28,74,dark,c,1);
  if(i===2)s+=path('M590 161'+(' c40 0 40 18.5 0 18.5').repeat(4),c,5);
  if(!coil||i===2)s+=trace('M'+x+' 109V161',t,pale,4);
 }
 return s;
}
function direction(t,id){
 const back=id==='inward';
 return label(360,51,'דוגמה • שני מקורות מזינים תקלה')+line(90,136,90,279,sky,10)+line(630,136,630,279,mint,10)
  +label(90,102,'תחנה א׳',sky)+label(630,102,'תחנה ב׳',mint)
  +flow('M90 209H360',t,sky)+flow('M630 209H360',t,mint)
  +arrow(163,209,285,209,back?dim:pale,t)+arrow(557,209,435,209,back?pale:mint,t)
  +path('M391 134L334 214H372L340 278',pink,7)+label(360,324,'קטע תקול',pink)
  +label(360,392,'בודקים את הכיוון ביחס לנקודת המדידה');
}
function response(t,id){
 const shorted=has(id,'short quick'),end=shorted?215:498,high=shorted?74:162,
  graph='M82 308H152V'+high+'H'+end+'V332H662';
 return label(360,39,shorted?'קצר בין מופעים • תגובה מהירה':'עומס יתר • תגובה מושהית')+
  path('M82 79V333H660',dim,4)+text(45,89,'I',pale,28)+label(632,384,'זמן')
  +line(82,220,653,220,gold,3,dash)+label(568,255,'סף לדוגמה',gold)
  +path(graph,dim,3)+trace(graph,t,shorted?pink:sky)+line(end,high,end,333,mint,5,dash)
  +label(360,420,'המחשה בלבד • אין ערכי כוונון בשאלה',pale);
}
// Extend motion across cue boundaries inside one scene. Rewinding restores
// the same absolute phase, independent of playback rate or frame count.
const offsets=new Map();
const keepClock=fn=>(t,id)=>fn(t+offsets.get(id),id);
const art={metro:keepClock(metro),single,overview:keepClock(overview),choose,crossing,devices,transform:keepClock(transform),contacts,relay,neutral,direction:keepClock(direction),response};
export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=build(4,areas,String.raw`
0|intro|metro|diagram|||איך קוראים מפת רכבת?|נתחיל באנלוגיה. כל צבע מייצג קו אחר שעובר בעיר.
6|lines|metro|diagram|||המסלולים חוצים זה את זה|כדי לתכנן נסיעה מחפשים היכן אפשר לעבור מקו לקו.
15|scale|metro|diagram|||מפת הקשרים|המרחק בדף אינו מלמד כמה רחוקות שתי התחנות זו מזו.
19.7|meet|metro|dots|||מחפשים צומת|שתי תחנות המעבר במרכז מאפשרות להחליף קו.
26|change|metro|cross|||ומה בחצייה בלי תחנה?|שני המסלולים עוברים באותו אזור אך אין מעבר ביניהם.
30|electrical|overview|diagram|||ממפת הרכבת למסדר חשמלי|גם כאן נעקוב אחרי מסלולים ונזהה נקודות חיבור.
38|paper|scan|title|||קיץ 2022 מועד א׳ • שאלה 4|שאלון 90624 במערכות הספק ומתקני חשמל.
48|station|scan|diagram|||מבט על איור 4|זהו מסדר בתחנת השנאה, כפי שכתוב בשאלה.
54|language|overview|diagram|||קוראים את החיבורים|נסתכל על הפסים, על השדות המחוברים אליהם ועל כיוון החצים.
62.3|source|scan|opening|||עמ׳ 5 בשאלון|קוראים תחילה מה מייצג האיור.
73|three|single|opening|||מהו תרשים חד־קווי?|במערכת תלת־מופעית יש שלושה מופעים במעגל.
81.5|phases|single|bay|||שלושת המופעים באותה יציאה|כל מוליך מופע מסומן כאן בצבע משלו.
85.3|merge|single|bay|||מייצגים את שלושתם בקו אחד|הקווים מתלכדים בשרטוט בלבד. המוליכים נשארים נפרדים בפועל.
89.5|abstract|single|bay|||קו יחיד בתרשים|כך אפשר לראות לאיזה פס מחובר כל מעגל.
94.3|structure|overview|diagram|||מסתכלים על המבנה|כל קו אנכי שיוצא מן התחנה מייצג מעגל שלם.
98.6|theory|scan|all|||שאלה עיונית|מזהים את המסדר, מסבירים את הציוד ומונים הגנות.
106.5|limits|scan|c|||מה אי אפשר להסיק מהאיור?|אין נתונים לכוונון ממסרים או לקביעת סדר פעולות מיתוג.
111.1|identify|overview|bay|||מבודדים בדמיון שדה אחד|מחפשים את נקודת החיבור למעלה ואת החץ בקצה למטה.
117.1|look|scan|arrows|||סריקה משמאל לימין|מסתכלים קודם על השורה התחתונה של האיור המקורי.
120.7|arrows|scan|in|||שני חצים כלפי מעלה|שתי הכניסות מסומנות גם במילים ״קו כניסה״.
125.4|entry|overview|in|||שתי כניסות לתחנה|החצים עולים לעבר הפסים. הצבעים מדגימים חלוקת הזנות אפשרית.
128.5|exit|overview|arrows|||שלושה חצים כלפי מטה|שתי יציאות משמאל ואחת בין שתי הכניסות.
131.6|exitFlow|overview|out|||שלוש יציאות|עוקבים אחר ההזנה מהפס אל הקו היוצא.
134.7|nine|scan|coupler|||באמצע יש מסגרת בקו מקווקו|מאתרים את המספר 9 בתחתית המסגרת.
141|inside|overview|coupler|||כאן אין חץ החוצה|שני הקצוות של שדה 9 נשארים בתוך התחנה.
148.2|a|scan|a|||א׳ • סוג המסדר ויתרונותיו|הדרך לזיהוי מתחילה בקו היוצא השמאלי ביותר.
150.1|left|scan|end|||מתחילים בחץ השמאלי|נעקוב במבט במעלה הקו, מהיציאה לכיוון הפסים.
153|up|scan|bay|||עולים עד גובה מספר 3|מעל המפסק הקו מסתעף לכיוון שני בוררים.
157.2|two|scan|selectors|||רכיב 2 • שני מנתקים|החיבור התחתון משותף לשניהם. לאן מגיע כל ענף למעלה?
162|horizontal|scan|buses|||מאתרים את שני הפסים|אלה שני הקווים האופקיים הארוכים.
165.8|connections|scan|dots|||נקודה אחת לכל ענף|השמאלי מחובר לפס העליון והימני לתחתון.
171|contrast|crossing|dots|||חיבור לעומת חצייה|באופן הסימון של איור 4, הנקודה היא שמכריעה.
176.7|missingDot|scan|cross|||איפה חסרה נקודה?|הענף שיורד מהפס העליון חוצה את הפס התחתון בלי להתחבר אליו.
181.1|crossing|crossing|cross|||חצייה ללא מגע חשמלי|משמאל המסלול האנכי ממשיך ישר גם כשהוא חוצה קו אחר.
191|junction|crossing|dots|||נקודה מלאה מסמנת צומת|מימין הזרם יכול לעבור מהענף האנכי לקו האופקי.
198.5|pair|choose|selectors|||יציאה אחת ושתי אפשרויות|באיור המפושט קשת בחצייה מדגישה שאין שם חיבור.
205|upper|choose|selectors|||דוגמה א׳ • הזנה מהפס העליון|במצב המוצג רק הבורר השמאלי סגור.
208.7|lower|choose|selectors|||דוגמה ב׳ • הזנה מהפס התחתון|כאן רק הבורר הימני סגור. אלו שני מצבים נפרדים.
211.5|whyTwo|overview|buses|||מדוע להתקין שני פסים?|אפשר לבחור לאיזה פס ישתייך כל שדה.
223.2|answerA|overview|a|||מסדר מתח גבוה בעל פס צבירה כפול|לכל יציאה זוג מנתקי בחירה, אחד לכל פס.
229.4|sharing|overview|diagram|||יתרון ראשון • חלוקת עומסים|בתצורה לדוגמה חלק מהשדות משויכים לפס הכחול וחלק לירוק.
237.2|repair|overview|buses|||יתרון שני • גמישות בתחזוקה|בתנאים מתאימים אפשר להמשיך להזין שדות מהפס הזמין. תיתכן הפסקה במעבר.
248.9|fault|overview|buses|||ומה קורה בתקלה באחד הפסים?|בוורוד הפס שנפגע. שדות המחוברים לפס הבריא עשויים להישאר בשירות.
255.1|reserve|overview|diagram|||יתרון שלישי • שיפור רציפות האספקה|אפשרות להזנת שדות חיוניים מהפס הזמין בכפוף לבידוד התקלה ולכושר ההזנה.
262|guarantee|scan|a|||האם המעבר תמיד רציף?|התרשים מתאר את אפשרויות החיבור בלבד.
267.5|outage|overview|buses|||התנאי הראשון • הפרדת התקלה|אין להניח שהפס הבריא ימשיך להזין כשהתקלה עדיין מחוברת אליו.
276.8|capacity|overview|buses|||התנאי השני • כושר הזנה|הפס והמקור הזמינים צריכים לשאת את העומס הנוסף.
281.8|b|scan|b|||ב׳ • שדה ותפקידי הציוד|בשאלה כתוב במפורש 1 עד 9. נכלול גם את פסי הצבירה.
289|chain|overview|bay|||מה משותף לציוד שבמסגרת?|כולם שייכים לאותו מעגל יציאה.
293.2|field|overview|bay|||שדה חשמלי|מכלול הציוד השייך למעגל כניסה, יציאה או קישור בתחנה.
299|down|scan|bay|||קוראים מלמעלה למטה|נחזור לתרשים המקורי ונתמקד בכל פעם ברכיב אחר.
302|one|scan|buses|||1 • פסי הצבירה|הם מרכזים את ההזנות ומחלקים אותן לשדות.
306.7|select|scan|selectors|||2 • זוג מנתקים|כל אחד מחובר לפס אחר.
311.5|selector|choose|selectors|||מנתקי בחירת פס|מנתקי ריקם מאפשרים בחירה ובידוד. בדוגמה ההזנה מהפס העליון.
316|name|contacts|selectors|||למה נקראים מנתקי ריקם?|תפקידם ליצור הפרדה לאחר הפסקת הזרם.
319.4|arc|contacts|selectors|||היווצרות קשת|בין מגעים שנפרדים תחת זרם עלולה להיווצר קשת חשמלית.
325|spark|contacts|selectors|||הקשת מוליכה זרם|הפרדה מכנית של המגעים לבדה אינה מבטיחה את קטיעת הזרם.
330|pressure|contacts|selectors|||כמו לחץ בצינור • המחשה בלבד|כאן הזרם נמשך דרך הקשת שבמרווח.
336.6|isolate|contacts|selectors|||מנתק ריקם מיועד לבידוד|הוא אינו מיועד לקטיעת זרם עומס או זרם קצר.
345.8|who|scan|breaker|||מי קוטע את זרם התקלה?|מאתרים את רכיב 4 על הנתיב הראשי.
349.4|breakerRole|contacts|breaker|||4 • מפסק זרם|המפסק מסוגל לקטוע זרם בתחום כושר ההפסקה שלו ולכבות את הקשת.
355.5|five|scan|ct|||5 • שנאי זרם|הקו עובר דרך העיגול שמצויר מתחת למפסק.
360|ct|transform|ct|||שנאי הזרם מחובר בטור|הזרם בקו הראשי הוא הזרם הנמדד.
364.2|ctSmall|transform|ct|||אות מוקטן לממסר|שנאי הזרם מספק זרם משני ביחס ידוע למדידה ולהגנה.
372.6|earths|devices|bay|||3, 6 ו־7 • מנתקי הארקה|שלוש הסתעפויות מסתיימות בסמל אדמה. כל אחת שייכת לקטע אחר.
380.2|location|devices|split|||מדוע יש שלוש נקודות הארקה?|מפסק ומנתק קו עשויים להפריד בין חלקי השדה.
386.4|induction|devices|split|||מפסק פתוח אינו הוכחה להיעדר מתח|מטען שיורי או השראה מקו סמוך עלולים להשאיר מתח בקטע מבודד.
396|third|devices|earth3|||3 • צד הפסים|בין בוררי הפס לבין המפסק.
398.2|sixth|devices|earth6|||6 • צד המפסק|מתחת לשנאי הזרם ומעל למנתק הקו.
399.8|seventh|devices|earth7|||7 • צד הקו|מתחת למנתק הקו, בכיוון היציאה.
402|zoomGap|scan|split|||בין 6 ל־7 יש עוד סמל|מנתק הקו עצמו אינו ממוספר באיור.
409|isolator|devices|switch|||מנתק הקו מפריד בין שני קטעים|המרווח במסגרת הצהובה נמצא בין הסתעפויות 6 ו־7.
413.6|above|devices|earth6|||6 • הארקת הקטע שמעל למנתק|הוא מחובר לקטע המבודד שבצד המפסק.
417.8|below|devices|earth7|||7 • הארקת הקטע שמתחת למנתק|הוא מחובר לקטע המבודד שבצד היציאה.
421.8|split|devices|split|||שני קטעים נפרדים|כשמנתק הקו פתוח, הארקה בצד אחד אינה מאריקה דרך המרווח את הצד השני.
427|eight|scan|transformer|||8 • יוצאים הצידה מהקו|מאתרים את הסמל הזעיר ליד החץ השמאלי.
429.8|primary|transform|ct|||נזכרים ברכיב 5|שנאי הזרם נמצא במסלול הראשי.
433.3|side|transform|transformer|||שני עיגולים בענף צדדי|הנתיב הראשי ממשיך לכיוון היציאה.
439.7|parallel|transform|transformer|||מה אפשר להסיק מצורת החיבור?|ענף במקביל מתאים למדידת מתח.
446.4|likely|transform|transformer|||אפשרות סבירה • שנאי מתח|הסימונים המקובלים הם VT או PT. באיור חסר מקרא לאימות.
451.9|maybe|transform|transformer|||מה נרשום בוודאות?|רכיב 8 הוא שנאי בענף צדדי. ייעודו למדידת מתח הוא השערה.
457.3|source8|scan|transformer|||בפתרון המוצע של אורט • תא שנאי|לא נתון יחס השנאה או חיבור משני שמכריע את הייעוד.
462|compare|transform|transformer|||מפרידים בין זיהוי להשערה|אפשר לציין שהחיבור מתאים לשנאי מתח ולסייג שחסר מקרא.
469.7|frame|scan|coupler|||9 • המסגרת בקו מקווקו|אין בקצה התחתון חץ אל קו חיצוני.
475|traceTie|choose|loop|||עוקבים מהפס העליון לתחתון|לשם הבהירות מוצג נתיב הקישור במצב מחובר.
482.3|bridge|choose|coupler|||9 • שדה מקשר|הוא מאפשר לחבר את שני הפסים זה לזה או להפריד ביניהם.
487.4|same|scan|selectors|||האם זו אותה פעולה כמו רכיב 2?|נבדוק היכן מסתיים כל מסלול.
494.4|upperAgain|choose|selectors|||2 • בחירת פס עבור קו|הנתיב מסתיים בחץ שיוצא מהתחנה.
500.3|inner|choose|coupler|||9 • קישור פנימי בין פסים|הנתיב מסתיים בפס השני ללא חץ יציאה.
509|c|scan|c|||ג׳ • הגנות לקווים היוצאים|מונים את סוגי ההגנה ומתאימים כל אחד מהם לסוג התקלה.
518.4|protection|b50|c|||מה צריכה ההגנה לזהות?|נסתכל על גודל הזרם, משך החריגה ונתיב זרם התקלה.
524.8|overload|response|c|||עומס יתר • חימום לאורך זמן|הזרם עלה מעל הסף ונשאר שם. הצירים להמחשה בלבד.
529.2|delay|response|c|||הגנת זרם יתר מושהית|משך החריגה מסייע להבחין בין אירוע חולף לעומס ממושך.
537|short|response|c|||קצר בין מופעים|כאן העלייה בזרם גדולה ופתאומית.
541|quick|response|c|||דרגת זרם יתר מהירה|זמן התגובה נבחר גם לפי התיאום עם יתר ההגנות.
545.4|earthFault|b51|c|||תקלה לאדמה|בוחנים זרם שיורי ומתאימים את ההגנה למשטר נקודת האפס.
552|regime|neutral|c||22|משטר נקודת האפס • עמ׳ 22|מסתכלים באיור על הרכיב המחבר את נקודת האפס לאדמה.
562|choices|neutral|c||22|שלוש אפשרויות להארקה|חיבור ישיר, דרך נגד או דרך סליל כיבוי. לא נאמר איזו שיטה קיימת כאן.
569.4|watt|neutral|c|||דוגמה • הגנה ואטמטרית כיוונית|ברשת מפוצה מתאימה אפשר לבחון את כיוון ההספק הפעיל השיורי.
578.8|coil|neutral|c||22|מה עושה סליל הכיבוי?|הזרם ההשראי של הסליל מקזז את רכיב זרם התקלה הקיבולי.
582.7|cancel|neutral|c||22|דיוק • קיזוז מלא הוא מצב אידאלי|בפועל עשוי להישאר זרם פעיל או קיזוז חלקי בלבד.
587.2|residual|neutral|c||22|מחפשים את ההספק הפעיל השיורי|בוחנים יחד את המתח והזרם השיוריים ואת הפרש המופע ביניהם.
593.1|whyDirection|direction|c|||מתי חשוב לזהות כיוון?|כעת נבחן שיקול כללי בבחירת הגנות כיווניות.
596.2|sources|direction|c|||תקלה עם הזנה משני קצוות|בדוגמה שני המקורות יכולים לתרום זרם לאותו קצר.
600.5|selectivity|direction|c|||סלקטיביות • זיהוי הקטע התקול|המטרה היא לצמצם את ההפסקה למעגל שנפגע.
605|inward|direction|c|||הכיוון נקבע ביחס למקום המדידה|בקצות אותו קו הזרמים משני המקורות מתקדמים לעבר התקלה בכיוונים הפוכים.
613.6|challenge|relay|sense|||שאלת הבנה|מי מודד את הזרם, מי מקבל החלטה ומי קוטע את הזרם?
622.3|read|relay|ct|||רכיב 5 מודד|שנאי הזרם מספק לממסר אות מוקטן ביחס ידוע.
626|decide|relay|sense|||ממסר ההגנה מחליט|הממסר אינו מצויר באיור. הוא בודק את תנאי ההגנה ושולח פקודה.
629.4|interrupt|relay|breaker|||רכיב 4 מנתק|המפסק מקבל את הפקודה וקוטע את הזרם בתחום כושר ההפסקה שלו.
634.6|summary|overview|diagram|||סיכום למבחן • מסדר בעל פס צבירה כפול|חלוקת עומסים, גמישות בתחזוקה ושיפור רציפות האספקה בתנאים מתאימים.
639|recapBus|scan|buses|||1 • פסי צבירה|מרכזים ומחלקים את ההזנה.
641.2|recapSelection|scan|selectors|||2 • מנתקי ריקם|שניים לכל שדה יציאה לצורך בחירת הפס.
643.4|recapEarth|devices|split|||דיוק • 3, 6 ו־7 הם מנתקי הארקה|המנתקים המבודדים מפרידים בין הקטעים. מנתקי ההארקה מאריקים את הקטעים המבודדים.
648.5|recapBreaker|contacts|breaker|||4 • מפסק זרם|קוטע זרם עבודה או תקלה בתחום כושרו.
650.8|recapCT|transform|ct|||5 • שנאי זרם|מספק אות למדידה ולהגנה.
652.9|recapVT|transform|transformer|||8 • תא שנאי|שנאי מתח הוא זיהוי אפשרי בלבד. אין מקרא מאמת.
655.4|recapTie|choose|coupler|||9 • שדה מקשר|מחבר בין הפסים או מפריד ביניהם.
657.6|recapDelay|response|c|||עומס יתר וקצר|דרגה מושהית לעומס יתר ודרגה מהירה לקצר.
662.1|neutralReview|neutral|c||22|הגנה בפני תקלה לאדמה|מתאימים למשטר נקודת האפס ובוחנים צורך בכיווניות.
667.2|static|scan|diagram|||מה מראה התרשים?|את הציוד ואת אפשרויות החיבור בין חלקי המסדר.
675.6|states|choose|selectors|||מצב חיבור אפשרי|אין באיור הוראות לביצוע מיתוג במתקן מתח גבוה.
685.3|last|overview|diagram|||קוראים מה מחובר למה|שדה יציאה מוביל לקו חיצוני. בשדה המקשר שני הקצוות בתוך המסדר.
695.6|close|scan|diagram|||סיום • איור 4|נסו לזהות שוב את תשעת הרכיבים באיור המקורי.
`,[
 'מסדר מתח גבוה בעל פס צבירה כפול מאפשר חלוקת עומסים וגמישות בתחזוקה. רציפות ההזנה תלויה בזמינות ובכושר נשיאת העומס.',
 'שדה מרכז את הציוד של מעגל אחד. 2 בוחר פס, 9 מקשר פסים. 5 מודד, הממסר מחליט ו־4 קוטע את הזרם.',
 'הגנה מושהית לעומס יתר, דרגה מהירה לקצר והגנת אדמה לפי משטר נקודת האפס. בוחנים צורך בכיווניות.'
],{
 missingDot:['האם יש חיבור לפס התחתון בחצייה המסומנת?','כן','לא','באיור הזה החיבור מסומן בנקודה מלאה. כאן היא חסרה.',1],
 guarantee:['האם שני הפסים מבטיחים העברה רצופה בכל מצב?','לא','כן','העברה תלויה במצב התקלה, בזמינות הפס ובכושר ההזנה.'],
 isolate:['מה תפקידו של מנתק ריקם?','קטיעת קצר','בידוד ובחירת פס','קטיעת זרם תקלה בתחום הכושר היא תפקיד מפסק הזרם.',1],
 zoomGap:['מה מפריד בין נקודות 6 ו־7?','מנתק הקו','שנאי הזרם','שנאי הזרם מעל שתיהן. מנתק הקו נמצא ביניהן.'],
 maybe:['האם הייעוד המדויק של רכיב 8 ודאי?','לא','כן','רואים שנאי בענף צדדי אך אין מקרא שמאשר את ייעודו.'],
 same:['מה מחבר בין שני פסי הצבירה בתוך התחנה?','רכיב 2','שדה 9','המקשר מסתיים בשני פסים. בוררי 2 שייכים לקו היוצא.',1],
 challenge:['מי שולח את פקודת הניתוק?','ממסר ההגנה','שנאי הזרם','שנאי הזרם מספק את המדידה. הממסר משווה לתנאי ההגנה ומורה למפסק לנתק.']
},art);

let began=0;
for(const [i,row] of rows.entries()){
 if(row[6]!==rows[i-1]?.[6])began=row[0];
 offsets.set(row[1],row[0]-began);
}

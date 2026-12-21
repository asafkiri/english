import {build,keys,box,text,line,arrow,path,dot,flow,sky,mint,gold,pink,pale,dim,lerp} from './board.mjs';

const regions={
 title:[732,9,73,30],supply:[422,39,380,29],lag:[95,68,224,31],chart:[33,112,636,358],
 heights:[31,204,57,200],hours:[75,434,680,34],early:[78,226,320,242],late:[384,277,239,191],first:[78,382,127,86],second:[192,226,206,242],
 third:[384,277,141,191],fourth:[513,355,110,113],pair:[189,224,337,245],a:[320,538,490,34],
 b:[336,573,473,29],c:[354,602,454,29],d:[9,631,801,55],target:[205,634,126,27],e:[9,689,801,61]
};
const hours=[0,6,14,18,24],power=[400,1560,1200,560],pf=[.75,.93,.70,.80];
const dt=power.map((_,i)=>hours[i+1]-hours[i]);
const apparent=power.map((p,i)=>p/pf[i]),reactive=power.map((p,i)=>p*Math.tan(Math.acos(pf[i])));
const total=v=>v.reduce((n,y,i)=>n+y*dt[i],0);
const wp=total(power),wq=total(reactive),qc=(wq-wp*Math.tan(Math.acos(.92)))/24;
const after=power.map((p,i)=>Math.hypot(p,reactive[i]-qc));
const clock=h=>String(h).padStart(2,'0');
const range=i=>clock(hours[i])+':00–'+clock(hours[i+1])+':00';
const includes=(id,s)=>s.split(' ').includes(id);
const shift=id=>['first night firstDiv firstResult qFirst inverse qType qClose qValue polar polarKeys complex nightNew',
 'second morning morningValue answerE secondDiv secondValue qSecond morningNew morningWhy share',
 'third afternoon thirdDiv thirdValue answerA heavy qThird noonNew why peak',
 'fourth lastDiv lastValue qFourth eveningNew'].findIndex(s=>includes(id,s));

// The plotted widths are proportional to duration. During energy addition the
// fill advances horizontally so that the area swept is the sum of P·t (or Q·t).
function chart(t,id){
 const energy=includes(id,'area sumP activeInputs activeResult share sumQ qInputs qLate qResult');
 const q=includes(id,'sumQ qInputs qLate qResult');
 const newS=includes(id,'newProfile peakNew answerE overview morningValue');
 const s=includes(id,'apparent answerA heavy peak diagram');
 const vals=q?reactive:newS?after:s?apparent:power,focus=shift(id);
 const factor=includes(id,'ratios');
 const unit=factor?'cos φ′':q?'Q   [kvar]':s||newS?'S   [kVA]':'P   [kW]';
 let out=text(359,38,unit,pale,29)+path('M53 77V352H678',dim,3);
 const speed=energy?Math.min(7,id==='qLate'?3.7:6):2.4;
 for(let i=0;i<4;i++){
  const x=54+25.5*hours[i],w=25.5*dt[i],h=factor?243*power[i]/after[i]:vals[i]*.144,y=352-h;
  const active=focus===i||focus<0;
  const c=active?(focus===i?gold:q?pink:factor||s||newS?mint:sky):dim;
  const a=id==='qLate'?lerp(t,(hours[i]-14)*speed/10,dt[i]*speed/10):lerp(t,hours[i]*speed/24,dt[i]*speed/24);
  out+=box(x+1,y,w-2,h,'#132d42',dim,3)+box(x+1,y,(w-2)*a,h,c+'42','none',2)
   +line(x,y,x+w*a,y,c,5)+text(x,391,clock(hours[i]),pale,25)
   +text(x+w/2,y-14,factor?(power[i]/after[i]).toFixed(3):vals[i].toFixed(vals===power?0:2),c,24);
  if(energy||id==='width'||id==='day')out+=text(x+w/2,338,dt[i]+' h',pale,24);
  else if(vals===power&&!factor)out+=text(x+w/2,338,pf[i].toFixed(2),id==='cosine'?gold:pale,24);
 }
 out+=text(666,391,'24',pale,25)+text(362,421,'שעות היממה',dim,21);
 if(factor)out+=line(53,352-243*.92,667,352-243*.92,gold,3,'stroke-dasharray="8 9"')+text(361,77,'0.92',gold,24);
 return out;
}
function triangle(t,id){
 const i=shift(id)<0?2:shift(id),p=power[i],q=reactive[i];
 const scale=Math.min(410/p,232/q),x=88+scale*p,y=331-scale*q;
 const cut=includes(id,'nightNew eveningNew noonNew morningNew why morningWhy corrected subtract root square');
 const newY=cut?y+qc*scale*lerp(t,0,2.3):y;
 const active=id==='work',onlyQ=id==='field'||id==='magnet';
 let out=text(360,41,range(i),pale,30)+arrow(88,331,x,331,sky,t)
  +text((88+x)/2,385,'P = '+p+' kW',sky,28);
 if(active)return out;
 out+=arrow(x,331,x,y,cut?dim:pink,t,.25)+text(602,220,cut?'Q′':'Q',pink,30);
 if(includes(id,'qValue qSecond qThird qFourth complex')||cut)
  out+=text(602,260,(cut?q-qc:q).toFixed(2),pink,25)+text(602,292,'kvar',dim,23);
 if(onlyQ)return out;
 if(cut)out+=line(88,331,x,y,dim,4,'stroke-dasharray="8 8"')+arrow(x,331,x,newY,pink,t)
  +arrow(x+16,y,x+16,newY,gold,t)+text(602,117,'− Qc',gold,27);
 out+=arrow(88,331,x,newY,mint,t,.45)+text(65+.39*(x-88),267-(331-y)*.39,cut?'S′':'S',mint,32);
 if(x-88>110)out+=path('M170 331A82 82 0 0 0 '+(88+82*p/Math.hypot(p,(331-newY)/scale))+' '+(331-82*(331-newY)/scale/Math.hypot(p,(331-newY)/scale)),gold,3)
  +text(207,315,'φ',gold,22);
 return out;
}
function network(t,id){
 const off=includes(id,'closed excess export switchOff'),cap=includes(id,'bank fixed qDay changed closed excess export switchOff');
 let out=box(21,115,170,120,'#152f46',sky)+text(106,185,'רשת',sky,32)
  +box(530,115,170,120,'#152f46',off?dim:pale)+text(615,184,off?'כבוי':'מפעל',off?dim:pale,31);
 if(!off)out+=flow('M191 148H530',t,sky)+text(360,108,'P',sky,30)
   +flow('M191 206H530',t,pink)+text(265,254,cap?'Q − Qc':'Q',pink,26);
 else out+=path('M191 206H455M455 206L500 172M508 206H530',dim);
 if(cap){
  const inactive=id==='switchOff';
  out+=path('M315 335H405M315 352H405M360 352V386',inactive?dim:gold,7)
   +text(494,354,'Qc',inactive?dim:gold,28)+text(360,421,inactive?'הדרגה מנותקת':'סוללת קבלים',pale,23);
  if(inactive)out+=path('M360 335V293L393 257M360 248V206',dim);
  else out+=flow('M360 335V206H'+(off?191:530),t,gold)+dot(360,206,gold);
 }
 return out;
}
function energy(t,id){
 const cut=includes(id,'dailyGoal saved check');
 const top=321-wq/70+(cut?24*qc/70*lerp(t,0,2.2):0);
 return text(360,42,'אנרגיה ביממה',pale,29)+arrow(68,321,68+wp/70,321,sky,t)
  +arrow(68+wp/70,321,68+wp/70,top,pink,t,.3)+arrow(68,321,68+wp/70,top,mint,t,.7)
  +text(231,376,'23,040 kWh',sky,27)+text(553,237,cut?'9,815.00':'14,465.99',pink,30)
  +text(553,279,'kvarh',pink,24)+text(206,302,'φ',gold,28)
  +(cut?arrow(418,114,418,top,gold,t)+text(550,90,'−4,650.99',gold,26):'');
}
const art={chart,triangle,network,energy,
 calc:(t,id)=>({
  deg:()=>keys(t,['SETUP','Angle Unit → Degree'],'DEG'),
  qType:()=>keys(t,['400 × tan ('],'…'),
  qClose:()=>keys(t,['400 × tan (','SHIFT → cos ( 0.75 )',')  ='],''),
  polarKeys:()=>keys(t,['CMPLX  ·  DEG','(400 ÷ 0.75) ∠ cos⁻¹(0.75)','SHIFT → 2 → 4 → ='],''),
  angleKey:()=>keys(t,['SHIFT → tan (','14465.992 ÷ 23040 )  ='],'32.12324°'),
  parentheses:()=>keys(t,['( 14465.992 − 23040 ×','tan ( cos⁻¹(0.92) ) )','÷ 24  ='],'')
 })[id]()};

export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=build(5,regions,String.raw`
0|intro|chart|pair|||שני שיאים באותה יממה|בגרף רואים מתי המפעל צורך הכי הרבה הספק פעיל. האם זה גם הרגע שבו העומס על הרשת הכי גדול?
8.6|morning|chart|second|P_2=1560\,\mathrm{kW}||בבוקר המכונות עובדות קשה יותר|המדרגה הגבוהה נמשכת משש בבוקר עד שתיים בצהריים.
16|afternoon|chart|third|P_3=1200\,\mathrm{kW}||אחר הצהריים גובה המדרגה יורד|שימו לב גם למספר שבתוך המדרגה. הוא משפיע על הזרם שהרשת מספקת.
23.1|network|network|supply|||מה מעמיס את הרשת?|נעקוב בנפרד אחרי ההספק הפעיל וההספק העיוור של המפעל.
31.8|plan|chart|chart|||מסדרים את הנתונים לפי משמרות|נעבור מההספק בכל רגע לאנרגיה ביממה, ונבדוק את ההשפעה של סוללת קבלים.
39.3|question|scan|title|||שאלה 5 · עמוד 6|מערכות הספק ומתקני חשמל, קיץ 2024 מועד ב׳, גרסת הרפורמה.
45.4|paper|scan|supply|||שאלון 97162|המתקן מקבל הזנה תלת־מופעית. הגרף מתאר יום עבודה אחד.
51.7|book|scan|chart|||נוסחאון מה״ט · פברואר 2026|נעבוד עם נוסחאון 90624. עמוד 6 להספקים, עמוד 20 לאנרגיה יומית ועמוד 16 לקבלים.
63.3|data|scan|supply|||קוראים את נתוני הפתיחה|מאתרים בשורה העליונה את המתח ואת סוג ההזנה.
69.4|supply|network|supply|U=400\,\mathrm{V}||המתח השלוב נתון|הגרף נותן את ההספק הכולל בשלושת המופעים. אין לכפול אותו בשלוש.
73.1|lag|scan|lag|Q>0||עומס השראי|השאלה קובעת שמקדם ההספק השראי. מנועים הם דוגמה לצרכן כזה.
78.1|axis|scan|chart|||קוראים את הגרף משמאל לימין|בכל מעבר בין משמרות משתנים גם ההספק וגם מקדם ההספק.
84.5|day|chart|hours|0\le t\le24\,\mathrm{h}||ציר הזמן|ארבעה פרקי זמן רצופים מכסים יממה.
90.2|height|chart|heights|P\ [\mathrm{kW}]||הגובה הוא ההספק הפעיל|קוראים את גובה המדרגה מול הציר האנכי בקילוואט.
97.5|cosine|chart|chart|\cos\varphi=\frac{P}{\lvert S\rvert}|6|המספר בתוך המדרגה|מקדם ההספק הוא היחס בין ההספק הפעיל לגודל ההספק המדומה.
105.8|width|chart|hours|t_i=t_{\rm end}-t_{\rm start}||רוחב המדרגה הוא משך הזמן|נעזר בשעות הרשומות על הציר. הציור המקורי סכמטי.
112|first|chart|first|6-0=6\,\mathrm{h}||מחצות עד שש בבוקר|ההספק הפעיל הוא 400 קילוואט ומקדם ההספק 0.75.
122.6|second|chart|second|14-6=8\,\mathrm{h}||משמרת הבוקר|ההספק הפעיל עולה ל־1,560 קילוואט ומקדם ההספק הוא 0.93.
134.1|third|chart|third|18-14=4\,\mathrm{h}||משמרת אחר הצהריים|ההספק הפעיל יורד ל־1,200 קילוואט ומקדם ההספק יורד ל־0.70.
145.1|fourth|chart|fourth|24-18=6\,\mathrm{h}||משמרת הערב|ההספק הפעיל הוא 560 קילוואט ומקדם ההספק 0.80.
155|timeCheck|chart|hours|6+8+4+6=24\,\mathrm h||בודקים שהיממה שלמה|כל שעה נכללה פעם אחת.
159.3|deg|calc|chart|||מחשבון במצב מעלות|בודקים שמופיע DEG לפני שמחלצים זוויות.
166.1|memory|chart|chart|||שומרים את ספרות הביניים|הערכים שיוצגו מעוגלים לקריאה. בחישוב הבא משתמשים בערכים המלאים.
174.2|a|scan|a|||סעיף א׳ · ההספק המדומה המרבי|נשווה את הגדלים בארבע המדרגות. משך המשמרת אינו משנה את השיא הרגעי.
182.6|work|triangle|third|P=\lvert S\rvert\cos\varphi|6|הניצב האופקי|ההספק הפעיל מבטא את קצב העברת האנרגיה נטו לצרכן.
187.1|field|triangle|lag|Q=\lvert S\rvert\sin\varphi|6|הניצב האנכי|ברכיבים השראיים אנרגיה עוברת הלוך וחזור בין המקור לשדה המגנטי.
196.2|combine|triangle|a|\lvert S\rvert=\sqrt{P^2+Q^2}|6|היתר הוא גודל ההספק המדומה|עבור מתח שלוב קבוע, זרם הקו גדל ביחס ישר לגודל הזה בעומס תלת־מופעי מאוזן.
200.5|bookPower|triangle|a||6|עמוד 6 · שתי דרכים לאותו הספק|בצורה הקוטבית מופיעים הגודל והזווית. נזהה מה נתון לנו בכל מדרגה.
207.1|activeForm|triangle|chart|\underline S=\frac{P}{\cos\varphi}\angle\varphi^\circ|6|החלופה עם ההספק הפעיל|המונה הוא הגובה בגרף, והמכנה הוא המספר שבתוך המלבן.
214.3|reactiveForm|triangle|chart|\underline S=\frac{Q}{\sin\varphi}\angle\varphi^\circ|6|החלופה עם ההספק העיוור|ניעזר בה בסעיף ג׳ כדי למצוא את ההספק העיוור מכל מדרגה.
220.4|readP|scan|chart|||חוזרים לגרף|את הגובה ואת מקדם ההספק אפשר לקרוא ישירות. אין נתון ישיר של ההספק העיוור.
227.5|size|triangle|a|0|6|משווים גדלים בלבד|לצורך הדירוג לוקחים את הגודל של הביטוי הקוטבי הראשון.
235.4|trap|chart|first|\cos\varphi_1=0.75|6|המספר הוא כבר קוסינוס|מחלקים בגורם הנתון במדרגה. לחיצה על מקש קוסינוס פעם נוספת תשנה אותו.
247.4|firstDiv|chart|first|\lvert S_1\rvert=\frac{400}{0.75}|6|מחצות עד שש|מקלידים את גובה המדרגה הראשונה חלקי מקדם ההספק שלה.
253.8|firstResult|chart|first|\lvert S_1\rvert=\frac{400}{0.75}\approx533.33\,\mathrm{kVA}|6|תוצאת הלילה|היחידה היא קילו־וולט־אמפר. את ההספק הפעיל קיבלנו בקילוואט.
263.7|secondDiv|chart|second|\lvert S_2\rvert=\frac{1560}{0.93}\approx1677.42\,\mathrm{kVA}|6|מדרגת הבוקר|מקדם ההספק קרוב לאחד. ההספק המדומה גדול במעט מהפעיל.
271.1|thirdDiv|chart|third|0:2|6|מדרגת אחר הצהריים|מכנה קטן יותר מגדיל את המנה. כאן מתקבל ערך גבוה מזה של הבוקר.
278|lastDiv|chart|fourth|\lvert S_4\rvert=\frac{560}{0.80}=700\,\mathrm{kVA}|6|מדרגת הערב|משווים את התוצאה באותן יחידות כמו בשלוש המדרגות הקודמות.
286|answerA|chart|third|2|6|שיא של 1,714.29 קילו־וולט־אמפר|השיא מתקבל בין 14:00 ל־18:00. בגרף החדש מוצג ההספק המדומה בכל מדרגה.
297.8|heavy|chart|pair|\frac{1200}{0.70}>\frac{1560}{0.93}|6|מדוע השיא עבר לאחר הצהריים?|למרות ההספק הפעיל הנמוך יותר, ההספק העיוור הגדול מעלה את ההספק המדומה.
307.9|current|triangle|third|I=\frac{\lvert S\rvert}{\sqrt3\,U}||הזרם שהרשת מספקת|לעומס מאוזן במתח קבוע, הזרם גדל עם ההספק המדומה. לזרם יש רכיב פעיל ורכיב עיוור.
314.1|compare|chart|chart|||מגודל רגעי לצריכה מצטברת|כדי לדעת כמה אנרגיה נצרכה צריך להתחשב גם במשך הפעולה.
321.1|b|scan|b|||סעיף ב׳ · האנרגיה היומית|נחשב את האנרגיה הפעילה של המתקן.
327.2|area|chart|chart|W_{P,i}=P_i\cdot t_i|20|השטח מתחת לגרף|גובה המלבן הוא הספק, ורוחבו הוא מספר שעות. מכפלתם היא אנרגיה.
337.9|sumP|chart|chart|3|20|עמוד 20 · סכום של מכפלות|כל מדרגה נכנסת לסכום עם משך הזמן שלה.
347.2|daily|chart|hours|W_P=\sum_{i=1}^4 P_i\cdot t_i|20|מתאימים את התקופה ליממה|אותה נוסחה שנתית משמשת כאן ליממה אחת בלבד.
356.1|activeInputs|chart|chart|4|20|פותחים את ארבע המכפלות|הכפילו לפי הסדר ב־6, ב־8, ב־4 וב־6 שעות.
368.2|precedence|chart|hours|4|20|מקלידים ברצף|מחשבון מדעי מבצע כל כפל לפני החיבור. אפשר ללחוץ שווה פעם אחת בסוף.
373.9|activeResult|chart|b|W_P=23040\,\mathrm{kWh}|20|תשובה ב׳ · 23,040 קוט״ש|שומרים את האנרגיה הפעילה לחישוב מקדם ההספק של היום כולו.
386.1|estimate|chart|heights|400<P_{AV}<1560||בדיקת סבירות|ההספק הממוצע צריך להיות בין המדרגה הנמוכה לגבוהה.
391|mean|chart|hours|P_{AV}=\frac{W_P}{24}|20|עמוד 20 · הספק ממוצע|במכנה מופיע משך המחזור בשעות.
398.4|meanValue|chart|chart|P_{AV}=\frac{23040}{24}=960\,\mathrm{kW}|20|הממוצע מתאים לטווח|960 קילוואט נמצאים בין 400 לבין 1,560 קילוואט.
406.3|share|chart|second|\frac{1560\cdot8}{23040}\approx54.17\%|20|יותר מחצי מהצריכה בבוקר|משמרת הבוקר גם ארוכה וגם בעלת ההספק הפעיל הגבוה ביותר.
412.2|c|scan|c|||סעיף ג׳ · מקדם ההספק היומי|מחפשים ערך יחיד לכל היממה.
417.5|weights|chart|chart|||למה ממוצע רגיל יטעה?|בכל משמרת יש משך אחר והספק אחר. השפעתן על סך האנרגיה שונה.
423.8|mirror|chart|c|W_Q=\sum_{i=1}^4 Q_i\cdot t_i|20|נדרשת גם האנרגיה העיוורת|כדי לשקלל אותה בזמן צריך למצוא את ההספק העיוור בכל משמרת.
430.7|missing|scan|chart|||מה חסר בגרף?|נתונים ההספק הפעיל ומקדם ההספק. נחלץ מהם את ההספק העיוור.
435|equal|triangle|lag|\frac{P}{\cos\varphi}=\frac{Q}{\sin\varphi}|6|עמוד 6 · משווים את הגדלים|הזווית בשתי ההצגות זהה, לכן גם הגדלים שווים.
442.6|isolate|triangle|lag|Q=P\cdot\frac{\sin\varphi}{\cos\varphi}|6|מבודדים את הנעלם|כופלים את שני האגפים בסינוס הזווית.
447.6|tangent|triangle|lag|Q=P\cdot\tan\varphi|6|עוברים לטנגנס|היחס בין סינוס לקוסינוס שווה לטנגנס של אותה זווית.
453.2|inverse|triangle|first|\varphi_1=\cos^{-1}(0.75)\approx41.40962^\circ|6|מחלצים את הזווית|במצב מעלות לוחצים שיפט ואז קוסינוס. הפעולה מחזירה את הזווית שמקדם ההספק שלה נתון.
462|qFirst|triangle|first|Q_1=400\cdot\tan(\cos^{-1}(0.75))|6|מדרגה ראשונה · שני זוגות סוגריים|המחשבון מחשב קודם את הזווית ורק אחר כך את הטנגנס.
468.4|qType|calc|first|Q_1=400\cdot\tan(\cos^{-1}(0.75))|6|פותחים את הטנגנס|מקלידים 400 כפול טנגנס. שימו לב לסוגר שנפתח.
474.2|qClose|calc|first|Q_1=400\cdot\tan(\cos^{-1}(0.75))|6|בתוך הסוגריים מחלצים זווית|סוגרים פעם אחת לקוסינוס ההפוך ופעם נוספת לטנגנס.
484.2|qValue|triangle|first|Q_1\approx352.76684\,\mathrm{kvar}|6|דיוק בתוצאת הלילה|בקריינות נשמע 352.76 בקיטום. בעיגול לשתי ספרות מתקבלים 352.77 קילו־ואר.
489.1|polar|triangle|first|5|6|בדיקה נוספת · מספר מרוכב|נשתמש בגודל ההספק מסעיף א׳ ובזווית המתאימה לו.
494.3|polarKeys|calc|first|6|6|המרה לצורה מלבנית|במצב מרוכב ובמעלות מקלידים את המנה, את סימן הזווית ואת הקוסינוס ההפוך.
504.2|complex|triangle|first|\underline S_1\approx400+i\,352.76684\ \mathrm{kVA}|6|איזה מספר ליד האות המדומה?|המספר הממשי הוא ההספק הפעיל. המקדם של היחידה המדומה הוא ההספק העיוור.
516.3|qSecond|triangle|second|Q_2=1560\tan(\cos^{-1}(0.93))\approx616.55\,\mathrm{kvar}|6|עוברים לבוקר|מחליפים גם את ההספק וגם את מקדם ההספק.
522.3|qThird|triangle|third|Q_3=1200\tan(\cos^{-1}(0.70))\approx1224.24\,\mathrm{kvar}|6|אחר הצהריים|כאן הניצב העיוור אפילו גדול מעט מהניצב הפעיל.
527.5|qFourth|triangle|fourth|Q_4=560\tan(\cos^{-1}(0.80))=420\,\mathrm{kvar}|6|בערב|שומרים גם את התוצאה הזאת לסכימה.
530.1|sumQ|chart|chart|7|20|עמוד 20 · אנרגיה עיוורת|מחשבים שטחים בגרף החדש של ההספק העיוור.
541.1|qInputs|chart|early|8|20|לילה ובוקר|כופלים את ההספק העיוור של הלילה בשש שעות ואת זה של הבוקר בשמונה.
550|qLate|chart|late|8|20|אחר הצהריים וערב|מוסיפים את שתי המכפלות הנותרות. בחישוב משתמשים בערכים לפני עיגול.
560.3|qResult|chart|c|W_Q\approx14465.992\,\mathrm{kvarh}|20|סך האנרגיה העיוורת|קילו־ואר כפול שעות נותן קילו־ואר־שעה. התקופה זהה לזו של האנרגיה הפעילה.
571.5|ratio|energy|c|\tan\varphi_{AV}=\frac{W_Q}{W_P}|20|עמוד 20 · יחס האנרגיות|האנרגיה העיוורת במונה והפעילה במכנה.
578.7|ratioNum|energy|c|\tan\varphi_{AV}=\frac{14465.992}{23040}\approx0.627864|20|דיוק בחישוב|בקריינות נשמע 0.627 בקיטום. בשלב הבא משתמשים במנה המלאה.
589.6|notPF|energy|c|9:10|20|היחס הוא טנגנס|הזווית מתקבלת מהטנגנס ההפוך או מקריאת הזווית של הצורה המרוכבת בפתרון.
594|angleKey|calc|c|\varphi_{AV}=\tan^{-1}\!\left(\frac{14465.992}{23040}\right)\approx32.12324^\circ|20|מחלצים את הזווית היומית|לוחצים שיפט וטנגנס על המנה השמורה.
600|dayPF|energy|c|\cos(32.12324^\circ)\approx0.846906|20|כעת לוחצים קוסינוס|זהו מקדם ההספק שחיפשנו.
607.3|answerC|energy|lag|\cos\varphi_{AV}\approx0.847|20|תשובה ג׳ · 0.847 השראי|האנרגיה העיוורת חיובית בהתאם להנחה שבשאלה.
616.8|d|scan|d|||סעיף ד׳ · מעלים את הממוצע|מתחילים מהמצב שמצאנו בסעיף ג׳. היעד נלקח מהשאלה.
622.4|tariff|network|target|\cos\varphi_{\rm target}=0.92||הבהרה לקריינות · היעד בתרגיל|0.92 הוא נתון בשאלה. לא ניתן להסיק ממנו על חיוב כספי של מפעל מסוים. הזרם הנוסף מגדיל את הפסדי החום במוליכים.
633.5|goal|scan|d|||מה צריך לתכנן?|מחפשים את ההספק העיוור של הסוללה שיביא את הממוצע ל־0.92.
642.3|bank|network|d|Q_{\rm grid}=Q-Q_C||פיצוי מקומי|הקבלים מספקים חלק מההספק העיוור סמוך לעומס ומקטינים את החלק שהרשת מספקת.
652|law|network|d||16|עמוד 16 · הספק הקבלים|על אותו בסיס של הספק פעיל משווים את הטנגנס הקיים לטנגנס הרצוי.
663.8|change|energy|d|Q_C=P_{AV}(\tan\varphi_{AV}-\tan\varphi_{\rm target})|16|מתאימים את הנוסחה ליממה|ההספק משתנה. נציב את הממוצע ואת יחס האנרגיות של אותו יום לפי עמוד 20.
669.3|replace|chart|hours|P_{AV}=\frac{W_P}{24}|20|מחליפים את ההספק הקבוע|זהו הממוצע של 960 קילוואט שחישבנו בסעיף ב׳.
676.1|subRatio|energy|c|\tan\varphi_{AV}=\frac{W_Q}{W_P}|20|בשביל הטנגנס הקיים משתמשים באנרגיות|היחס כבר שמור מהסעיף הקודם.
682|desired|energy|target|\varphi_{\rm target}=\cos^{-1}(0.92)|16|הזווית הרצויה|מחלצים אותה מהיעד של סעיף ד׳.
686.2|expand|energy|d|Q_C=\frac{W_P}{24}\left(\frac{W_Q}{W_P}-\tan(\cos^{-1}(0.92))\right)|16|מחברים את שתי ההצבות|מכפילים את שני האיברים שבסוגריים בהספק הפעיל הממוצע.
690.3|simplify|energy|d|11|16|כותבים שבר אחד|במכפלה הראשונה האנרגיה הפעילה במונה ובמכנה מצטמצמת.
699|whole|energy|d|12|16|כל ההפרש חלקי 24|הסוגריים סביב המונה מונעים חלוקה של האיבר האחרון בלבד.
703|fixed|network|supply|t=24\,\mathrm h,\quad U=400\,\mathrm V||הנחת הפתרון|הסוללה קבועה ומחוברת לאורך היממה במתח הנקוב. בתנאים אלה הספקה קבוע.
710|parentheses|calc|d|12|16|בדיקת הסוגריים במחשבון|רק אחרי שסוגרים את כל המונה לוחצים חילוק.
715.6|qDay|network|d|Q_C\approx193.79139\,\mathrm{kvar}|16|תשובה ד׳ · 193.79 קילו־ואר|זהו הספק הסוללה הקבועה. שומרים את הערך המלא להמשך.
730.2|saved|energy|hours|W_C=24\cdot Q_C\approx4650.99\,\mathrm{kvarh}|20|בדיקה · כמה מספקת הסוללה ביממה?|מכפילים את הספק הסוללה במשך פעולתה. נותרו לרשת כ־9,815 קילו־ואר־שעה.
739.7|check|energy|target|\cos\!\left(\tan^{-1}\!\frac{W_Q-24Q_C}{W_P}\right)=0.92|20|בודקים את מקדם ההספק החדש|האנרגיה הפעילה נשארת זהה. במונה מפחיתים את תרומת הסוללה.
749.4|e|scan|e|||סעיף ה׳ · השיא אחרי הפיצוי|מחפשים שוב גם את הגודל המרבי וגם את השעות שבהן הוא מתקבל.
759.4|changed|network|e|13|6|בונים מחדש את ארבע המדרגות|משלבים את תיאור ההספק המרוכב בעמוד 6 עם הפיצוי מעמוד 16.
767.5|subtract|triangle|chart|P_i'=P_i,\quad Q_i'=Q_i-Q_C|6|מה השתנה במשולש?|הבסיס נשאר קבוע. מהניצב האנכי בכל משמרת מחסירים את אותה סוללה.
774.6|root|triangle|e|\lvert S_i'\rvert=\sqrt{P_i^2+(Q_i-Q_C)^2}|6|מחשבים את אורך היתר החדש|מחסירים את הספק הקבלים ורק אז מעלים את ההפרש בריבוע.
786.6|square|triangle|e|\lvert S_i'\rvert=\sqrt{P_i^2+(Q_i-Q_C)^2}|6|עד היכן מגיע השורש?|השורש חל על סכום שני הריבועים במלואו.
793.2|nightNew|triangle|first|\sqrt{400^2+(352.76684-193.79139)^2}\approx430.43\,\mathrm{kVA}|6|הלילה אחרי הקיזוז|מקבלים 430.43 קילו־וולט־אמפר. הסוללה קטנה אפילו מההספק העיוור הנמוך ביותר.
797.2|eveningNew|triangle|fourth|\sqrt{560^2+(420-193.79139)^2}\approx603.96\,\mathrm{kVA}|6|הערב אחרי הקיזוז|גם בשעות הערב נשאר עומס השראי.
802.5|noonNew|triangle|third|\sqrt{1200^2+(1224.24487-193.79139)^2}\approx1581.72\,\mathrm{kVA}|6|השיא הקודם יורד|מ־1,714.29 ל־1,581.72 קילו־וולט־אמפר. ההפרש כ־132.57 קילו־וולט־אמפר.
813.2|morningNew|triangle|second|13:14|6|אצל צרכני הבוקר|ההספק הפעיל נשאר 1,560 קילוואט. מחסירים מהחלק העיוור את תרומת הקבלים.
816.9|morningValue|chart|second|\sqrt{1560^2+(616.55145-193.79139)^2}\approx1616.27\,\mathrm{kVA}|6|בבוקר הירידה קטנה יותר|ההספק המדומה ירד בכ־61.15 קילו־וולט־אמפר.
821.6|peakNew|chart|pair|1616.27>1581.72||העומס המרבי עבר לבוקר|כעת משווים בין הגדלים אחרי הפיצוי.
825.6|why|triangle|third|Q_3'\approx1224.24-193.79=1030.45\,\mathrm{kvar}|6|מה גרם למעבר?|אחר הצהריים החלק העיוור תפס חלק גדול מהיתר. הקטנתו קיצרה את היתר במידה ניכרת.
834.6|morningWhy|triangle|second|Q_2'\approx616.55-193.79=422.76\,\mathrm{kvar}|6|בבוקר הניצב העיוור היה קטן יותר|אותה הפחתה השפיעה פחות על אורך היתר.
843.8|answerE|chart|second|\lvert S'\rvert_{\max}\approx1616.27\,\mathrm{kVA}|6|תשובה ה׳ · 06:00 עד 14:00|הגובה החדש נקבע מההספק המדומה אחרי הפיצוי, בעוד שעות המשמרות נשארו כפי שהיו.
852.2|overview|chart|pair|||סוללה קבועה ושיא חדש|השיא עבר מהמשמרת השלישית לשנייה.
858.4|summary|chart|second|||שאלת הבנה · אפשר לחלק את הספק הבוקר ב־0.92?|בדקו מה בדיוק התבקשנו לשפר בסעיף ד׳.
871.5|think|scan|d|||מילת המפתח היא ״ממוצע״|האם אפשר להסיק מהיעד היומי מהו המקדם בכל שעה בנפרד?
880.4|dailyGoal|energy|target|\tan\varphi'_{AV}=\frac{W_Q-24Q_C}{W_P}|20|היעד חל על כל היממה|קבענו את הסוללה לפי היחס בין שתי האנרגיות היומיות.
886.1|corrected|triangle|pair|Q_i'=Q_i-Q_C|6|הפחתה קבועה, יחס משתנה|הערך שמחסירים שווה בכל משמרת אבל היחס בין הניצבים משתנה.
895|ratios|chart|chart|\cos\varphi_i'=\frac{P_i}{\sqrt{P_i^2+(Q_i-Q_C)^2}}|6|מקדם ההספק החדש בכל משמרת|הקו הצהוב מסמן 0.92. בבוקר מתקבל כ־0.965 ובמשמרת הבאה כ־0.759.
904.6|newProfile|chart|e|\lvert S_i'\rvert=\sqrt{P_i^2+(Q_i-Q_C)^2}|6|מסכמים את השיטה|לכל משמרת מחשבים בנפרד את היתר החדש, ואז בוחרים את הגבוה ביותר.
915.9|real|chart|fourth|||הרחבה · מתי הנחת החיבור הקבוע מתאימה?|בתרגיל יש עומס גם בלילה ובערב. הסוללה קטנה מההספק העיוור בכל משמרת.
924.3|units|chart|first|P_4=560\,\mathrm{kW},\quad P_1=400\,\mathrm{kW}||תיקון יחידות בקריינות|שני הערכים נתונים בקילוואט לפי הציר האנכי.
927.5|closed|network|fourth|P=0,\quad Q=0||תרחיש חלופי · המפעל נסגר|נניח שהחל בשש בערב מתנתקים כל העומסים, והסוללה נשארת מחוברת.
937.2|excess|network|fourth|Q_{\rm grid}=0-Q_C\approx-193.79\,\mathrm{kvar}||פיצוי יתר|כעת הקבלים גדולים מהדרישה העיוורת שירדה לאפס.
944.3|export|network|fourth|Q_{\rm grid}<0||כיוון ההספק העיוור מתהפך|המתקן נעשה קיבולי. בנסיבות מסוימות עלולה להיגרם עליית מתח.
949.6|switchOff|network|d|||בקרה לפי העומס|בתרחיש החלופי בקר יכול לנתק את דרגות הקבלים כשאין בהן צורך.
957.9|finish|chart|pair|||חזרה לנתוני הבחינה|לפני הקיזוז השיא אחר הצהריים. אחריו השיא בבוקר. היעד 0.92 מתייחס ליממה כולה.
`,[
 'לפני הפיצוי השיא הוא 1,714.29 קילו־וולט־אמפר בין 14:00 ל־18:00.',
 'האנרגיה הפעילה ביממה היא 23,040 קוט״ש. ההספק הממוצע 960 קילוואט.',
 'מקדם ההספק היומי הוא כ־0.847 השראי.',
 'סוללה קבועה של כ־193.79 קילו־ואר מביאה את הממוצע ל־0.92.',
 'אחרי הפיצוי השיא הוא 1,616.27 קילו־וולט־אמפר בין 06:00 ל־14:00.'
],{
 cosine:['מה המספר 0.93 במדרגת הבוקר מייצג?','מקדם הספק','זווית במעלות','כדי לקבל מעלות צריך לחשב קוסינוס הפוך.'],
 trap:['מה צריך להקליד ללילה?','400 ÷ cos(0.75)','400 ÷ 0.75','מקדם ההספק כבר נתון במלבן.',1],
 area:['מה מייצג השטח של כל מדרגה בגרף המקורי?','הספק מדומה','אנרגיה פעילה','מכפלת קילוואט בשעות נותנת קוט״ש.',1],
 notPF:['איזה יחס מתקבל מחלוקת האנרגיות?','טנגנס הזווית','קוסינוס הזווית','העיוורת חלקי הפעילה נותנת טנגנס.'],
 fixed:['לכמה שעות מתייחסת תרומת הסוללה?','לשעת השיא בלבד','לכל 24 השעות','בפתרון הנחנו שהיא מחוברת לאורך כל היממה.',1],
 summary:['אפשר להציב מקדם הספק 0.92 בכל משמרת?','כן','לא','היעד מתייחס לממוצע היומי. ההספק העיוור שמספקת הסוללה קבוע.',1]
},art);

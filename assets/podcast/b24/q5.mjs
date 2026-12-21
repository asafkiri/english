import {build,earth,text,box,dot,line,path,arrow,flow,lerp,vec,polar,ground,keys,bars,sky,pale,mint,gold,pink,dim} from './board.mjs';
const regions={
 title:[740,12,70,29],question:[22,42,787,57],supply:[485,67,323,30],table:[280,190,425,136],
 first:[284,194,417,44],second:[284,237,417,42],third:[284,277,417,46],
 diagram:[126,335,567,351],source:[126,335,212,246],load:[482,371,208,208],wire:[224,468,397,65],
 A:[376,466,63,67],B:[138,451,180,234],label:[356,689,131,38],
 a:[43,746,768,94],b:[414,865,397,34],c:[211,919,601,35],d:[12,978,798,39],e:[10,1039,801,62]
};
const refs={
 purpose:earth('עמ׳ 118 · תקנה 3 · תכליתה של הארקת שיטה'),
 methods:earth('עמ׳ 118–119 · תקנות 2, 4 ו־5 · אמצעי ההגנה והארקת השיטה בזרם חילופין'),
 isolated:earth('עמ׳ 120 · תקנה 6(1) · איסור הארקת שיטה בזינה צפה')
};
const has=(id,list)=>list.split(' ').includes(id);
const colors=[sky,gold,mint];
function circuit(t,id){
 const open=has(id,'break trouble disconnect zero fixed star newI old now node understand summary risks wrap'),
  earthFocus=has(id,'purpose earth earthMethods isolated comparison methods'),
  earthed=id!=='isolated',c=earthFocus?mint:sky,neutral=open?pink:gold;
 let s=text(164,36,'מקור',sky,25)+text(527,36,'עומס',mint,25)
  +path('M97 85V313M622 85V313',dim,5);
 for(let i=0;i<3;i++){
  const y=85+i*73,col=colors[i];
  s+=line(97,y,162,y,col,4)+dot(189,y,col,27)+text(189,y+10,'∿','#12384a',34)
   +flow('M216 '+y+'H474',t,col)+text(344,y-15,'L'+(i+1),col,22)
   +box(474,y-20,105,40,'#183349',col,4)+text(526,y+8,'Z'+(i+1),col,23)
   +line(579,y,622,y,col,4)+dot(97,y,col,5)+dot(622,y,col,5);
 }
 s+=text(57,303,'N₁',pale,26)+text(662,303,'N₂',pale,26)+dot(97,313,pale)+dot(622,313,pale);
 if(open)s+=path('M622 313H400M322 313H97',dim,6)+dot(400,313,pink)+dot(322,313,pink)+text(361,325,'×',pink,42);
 else s+=flow('M622 313H97',t,gold)+arrow(499,313,421,313,gold,t,0,6)+dot(360,313,pale);
 s+=text(360,289,'A',neutral,24);
 if(earthed)s+=(earthFocus?path('M97 313V386',mint,10,'pathLength="1" stroke-dasharray="1" stroke-dashoffset="'+(1-lerp(t))+'"'):line(97,313,97,386,c,4))+ground(97,386)+text(136,379,'B',c,25);
 else s+=path('M97 313V343M97 373V386',dim,5)+ground(97,386)+text(97,369,'×',pink,29);
 const note=earthFocus?(earthed?'הארקת שיטה · חיבור ישיר':'זינה צפה · אין חיבור ישיר'):open?'Iₙ = 0   ·   N₂ ≠ N₁':has(id,'riddle resultB back save')?'N₂ → N₁   ·   135.93 A':'N₂ → N₁';
 return s+text(405,389,note,neutral,27);
}
function star(t,id){
 const start=[316,215],r=174,vs=[0,-120,120].map(a=>polar(...start,r,a));
 const move=has(id,'break moved multiply subtract cancelZ dropU signs subU one three two low around close opposite min summary risks wrap lineCheck pair expand erase constant shared same'),
  check=has(id,'lineCheck pair expand erase constant shared same'),lineV=has(id,'whyRoot angle120'),
  k=move?lerp(t,0,2):0,X=start[0]-k*8.85408*r/230.9401,Y=start[1]+k*37.20429*r/230.9401;
 let s=path('M'+vs.map(v=>v.join(' ')).join('L')+'Z',dim,3,'stroke-dasharray="7 7"');
 const focus=has(id,'one')?0:has(id,'two low around close min')?1:has(id,'three opposite risks')?2:-1;
 for(const [i,[x,y]] of vs.entries()){
  const c=focus===-1||focus===i?colors[i]:dim;
  if(move)s+=line(...start,x,y,dim,2,'stroke-dasharray="4 5"');
  s+=arrow(X,Y,x,y,c,t,.15*i,6)+dot(x,y,c,5);
  const [xx,yy]=[[586,223],[219,409],[219,34]][i],value=move&&has(id,'one three two min risks wrap')&&focus===i?['242.66 V','194.60 V','260.06 V'][i]:!move?['0°','−120°','+120°'][i]:'';
  s+=text(xx,yy,'L'+(i+1)+'   '+value,c,24);
 }
 if(move)s+=arrow(...start,X,Y,pink,60,0,4)+dot(...start,pale,5)+text(324,194,'N₁',pale,21)+text(X+32,Y+25,'N₂',pink,22);
 else s+=text(327,200,'N₁',pale,23);
 if(check||lineV)s+=arrow(...vs[2],...vs[1],pale,t,1.25,5)+text(140,223,'400 V',pale,24);
 if(check)s+=text(534,344,'U₂ − U₃',pale,26);
 if(move&&has(id,'around close opposite'))s+=text(503,316,'∠Uₙ ≈ −103.39°',pink,24)+text(503,357,focus===1?'∠E₂ = −120°':'∠E₃ = +120°',colors[focus],23);
 return s+dot(X,Y,move?pink:pale,5);
}
function conjugate(t,id){
 const example=has(id,'l2 phi2 voltage2 current2 conj2 product angleS'),flip=has(id,'conjugate mirror conj2 product angleS'),
  a=example?-152.85988:-32.85988,u=example?-120:0;
 const s=line(49,213,667,213,dim,3)+line(307,24,307,402,dim,3)
  +vec(307,213,173,u,sky,t,0)+vec(307,213,201,a,gold,t,.45)
  +text(568,59,example?'U₂ ∠−120°':'U ∠0°',sky,24)
  +text(565,362,example?'I₂ ∠−152.86°':'I ∠−32.86°',gold,24);
 if(!flip)return s+text(543,152,'φ ≈ 32.86°',pale,23);
 const [x,y]=polar(307,213,201,a);
 return s+line(x,y,x,426-y,dim,3,'stroke-dasharray="8 6"')+arrow(307,213,x,y+(426-2*y)*lerp(t,.6,2),mint)
  +text(565,107,example?'I₂* ∠+152.86°':'I* ∠+32.86°',mint,24);
}
function power(t,id){
 const reduced=has(id,'comp formulaQ qSub qResult'),show=has(id,'totalP totalQ factor insufficient comp formulaQ qSub qResult'),
  y=id==='angleS'?68.1:96+68*lerp(t,.3,2)*(reduced?1:0);
 let s=line(74,351,613,351,dim,3)+line(74,373,74,64,dim,3)
  +arrow(74,351,512,351,sky,t)+arrow(512,351,512,y,gold,t,.5)+arrow(74,351,512,y,mint,t,.9)
  +text(290,394,show?'P = 163.83 kW':'P',sky,24)+text(611,259,show&&id!=='totalP'&&!reduced?'95.37 kvar':'Q',gold,24)
  +text(310,49,show&&id!=='totalP'&&id!=='totalQ'&&!reduced?'189.57 kVA':reduced?'מקדם הספק רצוי 0.92':'S',mint,25);
 if(reduced)s+=line(74,351,512,96,dim,3,'stroke-dasharray="7 6"')+arrow(545,96,545,y,pink,t,.4,6)+text(598,136,'Q꜀',pink,25);
 return s;
}
function currents(t,id){
 const quadrant=has(id,'rect trap convert quadrant magnitude answerB'),x=301,y=59;
 const points=[[x,y],[538.5,137.0625],[173.6436,324.0914],[207.2734,157.451]];
 let s=line(51,y,672,y,dim,3)+line(x,16,x,364,dim,3);
 for(let i=0;i<3;i++){
  const [u,v]=points[i],[p,q]=points[i+1],label=[[461,85],[500,202],[151,209]][i];
  s+=arrow(u,v,p,q,colors[i],t,.65*i)+text(...label,'I'+(i+1),colors[i],26);
 }
 s+=arrow(x,y,...points[3],pink,t,1.85)+text(179,120,'Iₙ',pink,26);
 if(quadrant)s+=path('M207.27 59V157.45H301',pink,3,'stroke-dasharray="5 5"')+text(511,310,'Re &lt; 0   ·   Im &lt; 0',pink,24);
 return s+text(360,404,quadrant?'הרביע השלישי · שמאלה ולמטה':'חיבור ראש לזנב · מהמקור אל הקצה',pale,26);
}
function order(t,id){
 const reverse=id==='requested',a=reverse?76.61345:-103.38655;
 return line(50,215,675,215,dim,3)+line(351,13,351,417,dim,3)
  +vec(351,215,168,a+180,dim,60,0)+vec(351,215,168,a,pink,t,.25)
  +text(535,100,'N₁ − N₂',reverse?pink:dim,25)+text(535,137,'+76.61°',reverse?pink:dim,25)
  +text(154,301,'N₂ − N₁',reverse?dim:pink,25)+text(154,338,'−103.39°',reverse?dim:pink,25)
  +dot(351,215,pale,6);
}
const art={circuit,star,conjugate,power,currents,order,
 amps:t=>bars([['L1',250,'A',sky],['L2',410,'A',gold],['L3',170,'A',mint]],t,410),
 z:t=>bars([['Z₁',.92376,'Ω',sky],['Z₂',.56327,'Ω',gold],['Z₃',1.35847,'Ω',mint]],t,1.4),
 volts:t=>bars([['L1',242.66,'V',sky],['L2',194.60,'V',gold],['L3',260.06,'V',mint]],t,280,230.94),
 mode:t=>keys(t,['MODE → CMPLX   ·   SETUP → DEG','( 250 ∠ −18.19487° ) + ( 410 ∠ −152.85988° )','+ ( 170 ∠ 78.59038° )'],'SHIFT → 2 → 4 → ='),
 polar:t=>keys(t,['Ans','SHIFT → 2 → 3','r ∠ θ → ='],'CMPLX   ·   DEG'),
 div:t=>keys(t,['1 ÷ Z₁ + 1 ÷ Z₂ + 1 ÷ Z₃ → =','( 135.9311 ∠ −133.5918° ) ÷ Ans','SHIFT → 2 → 3 → ='],'N₂ − N₁'),
 subtract:t=>keys(t,['( 230.94 ∠ −120° )','− ( (−) 8.8541 − 37.2043i )','SHIFT → 2 → 3 → ='],'U₂ = E₂ − Uₙ')
};
export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=build(5,regions,String.raw`
0|intro|circuit|wire|||כמה זרם יכול לעבור במוליך האפס?|נתבונן בקו שמחבר בין נקודות הכוכב של המקור והצרכן.
8.2|difference|circuit|wire|\overline U_{\rm wire}=\overline Z_{\rm wire}\cdot\overline I_N||מדייקים את נקודת המוצא|כאשר עכבת המוליך זניחה, גם זרם גדול יכול ליצור עליו מפל מתח זעיר.
16.3|unbalanced|scan|table|||מערכת תלת־מופעית עם עומסים שונים|לכל מופע גודל זרם ומקדם הספק משלו. הזרמים לא בהכרח מבטלים זה את זה.
24|riddle|circuit|wire|\lvert\overline I_N\rvert\approx136\,\mathrm A||זרם גדול ומפל כמעט אפסי|הזרם נקבע מחיבור זרמי העומסים. מיד נחשב את גודלו ואת כיוונו.
33.8|trouble|circuit|A|||מה יקרה אם האפס ייקרע?|נקודות הכוכב לא יהיו עוד מחוברות זו לזו. נבחן תרחיש חישובי בלבד.
45.5|stable|circuit|diagram|||לפני התקלה|בכל אחד משלושת הענפים יש נתיב סגור. האפס המשותף מחזיק את שתי נקודות הכוכב באותו פוטנציאל.
51.4|break|star|wire|||אחרי התקלה|הקצוות של שלושת המופעים נשארים במקומם. נקודת הייחוס של העומס יכולה לזוז.
65|setting|scan|question|||לוח ראשי של מתקן מתח נמוך|התרגיל מבוסס על מדידות לפני ניתוק מוליך האפס.
74.3|paper|scan|title|||אביב 2024 · מועד ב׳ הרגיל|מערכות הספק ומתקני חשמל, הנדסאי חשמל, שאלון 90624. נפתור את שאלה 5.
88.2|aim|circuit|diagram|||מה נלמד מהמעגל?|נבדיל בין זרם במוליך מחובר לבין מתח בין שני קצוות של נתק.
97|diagram|scan|diagram|||שני כוכבים בקצות קווי המופע|זהו הצילום המקורי בעמוד 6. חפשו תחילה את שתי הנקודות המסומנות באות N.
111.4|source|scan|source|||משמאל · כוכב המקור|נקודת החיבור של שלושת ענפי המקור היא N₁.
119.8|load|scan|load|||מימין · כוכב הצרכן|נקודת החיבור של שלוש עכבות הצרכן היא N₂.
124.6|phases|circuit|diagram|||פורשים את הכוכבים לשלושה ענפים|שלושת קווי המופע מגיעים מהמקור לעומס. כל הענפים מתחברים לנקודה משותפת בכל צד.
131.4|A|scan|wire|||מוליך האפס|הקו האמצעי מחבר בין נקודות הכוכב. בנקודה A נדמה נתק בסעיף ג׳.
140.5|B|scan|B|||מוליך אחר יוצא מהמקור לאדמה|עקבו אחרי הקו היורד מנקודת הכוכב של המקור לנקודה B.
149.1|typo|scan|label|||תיקון מספור בשאלון|למרות הכיתוב ״איור לשאלה 6״, האיור הזה שייך לשאלה 5 בעמוד 6.
161.4|data|scan|question|||מה נתון במפורש?|מזניחים את עכבת הרשת, ולכן אין מפלי מתח משמעותיים במוליכי ההזנה.
170|rated|scan|supply|U_{line}=400\,\mathrm V||המתח הנקוב הוא מתח שלוב|זהו מתח בין שני מופעים. לחישובי הענפים נצטרך את המתח של מופע אחד.
177.1|first|scan|first|I_1=250\,\mathrm A,\quad\cos\varphi_1=0.95||השורה הראשונה|קוראים יחד את גודל הזרם ואת מקדם ההספק של המופע הראשון.
182.4|second|scan|second|I_2=410\,\mathrm A,\quad\cos\varphi_2=0.84||השורה השנייה|כאן נמדד הזרם הגדול מבין השלושה.
186.9|third|scan|third|I_3=170\,\mathrm A,\quad\cos\varphi_3=0.75||השורה השלישית|הזרם הקטן מבין השלושה ומקדם ההספק הנמוך ביותר.
195.2|assume|amps|table|||לפני החישוב · קובעים הנחות|הטבלה אינה נותנת את כיווני הזוויות. חשוב לרשום מה הנחנו.
202.5|sequence|star|diagram|0^\circ,\quad-120^\circ,\quad+120^\circ|3|סדר מופעים חיובי|מניחים מקור סימטרי ובוחרים את המתח הראשון כייחוס. בין כל שני וקטורי מתח 120 מעלות.
212|inductive|scan|table|||מניחים שלושה עומסים השראיים|לפי ההנחה, כל זרם מפגר אחרי מתח המופע שלו.
219.2|even|conjugate|second|\cos(-\varphi)=\cos(+\varphi)||מדוע צריך להניח את אופי העומס?|אותו קוסינוס מתקבל עבור זוויות מנוגדות. בטבלה חסר הסימן.
226.1|sign|conjugate|second|\overline I=I\angle(-\varphi)|6|דוגמה עם מתח המופע כייחוס|זרם מפגר מתחת לציר. אילו העומס היה קיבולי, הזרם היה מקדים את המתח.
235.2|evidence|scan|a|||רמז מהדרישה לשיפור מקדם ההספק|פיצוי באמצעות קבלים מתיישב עם צריכה השראית. זהו נימוק להנחה.
243.3|a|scan|a|||א׳ · האם נדרש פיצוי נוסף?|נחשב את מקדם ההספק הכולל ונשווה ליעד של 0.92 לפחות.
256.4|lineV|star|supply|U_{line}=\sqrt3\cdot U_{ph}|3|עמוד 3 · מתח שלוב ומתח מופע|המקור סימטרי. מוליך האפס עדיין מחובר.
266.9|divide|star|supply|U_{ph}=\frac{U_{line}}{\sqrt3}=\frac{400}{\sqrt3}|3|מחלקים בשורש שלוש|זהו גודל המתח בין כל מופע לנקודת האפס של המקור.
273.5|whyRoot|star|diagram|\overline U_{23}=\overline E_2-\overline E_3|3|מה הקשר בין מתחי המופעים למתח השלוב?|החץ הלבן מחבר בין קצות שני וקטורי המתח. זהו ההפרש ביניהם.
282.2|angle120|star|diagram|U_{23}=\sqrt{E^2+E^2-2E^2\cos120^\circ}=\sqrt3 E|3|משולש עם זווית של 120 מעלות|לפי משפט הקוסינוסים, ריבוע אורך הצלע שמול הזווית הוא פי שלושה מריבוע גודל מתח המופע.
290.7|phaseV|star|supply|E=\frac{400}{\sqrt3}\approx230.94\,\mathrm V|3|שומרים את הערך המלא|הערך המדויק נשמר בחישובים. המספר שמוצג מעוגל לצורכי קריאה.
300.1|complex|conjugate|table|\overline S_k=\overline E_k\cdot\overline I_k^*|6|הספק מרוכב של ענף אחד|בהצבת וולט ואמפר נקבל וולט־אמפר. נציב קילו־וולט ואמפר כדי לקבל קילו־וולט־אמפר.
309.1|asterisk|conjugate|second|\overline I=a+jb\quad\Rightarrow\quad\overline I^*=a-jb|6|מה מסמנת הכוכבית?|משתמשים בזרם הצמוד בנוסחת ההספק המרוכב.
321.8|mirror|conjugate|second|\left(I\angle\theta\right)^*=I\angle(-\theta)|6|שיקוף ביחס לציר הממשי|הרכיב הממשי נשאר קבוע. הרכיב המדומה מחליף סימן. כיוון המתח מוצג בכחול.
332.1|l2|scan|second|I_2=410\,\mathrm A,\quad\cos\varphi_2=0.84||עוקבים אחרי המופע השני|הזווית של הזרם תלויה גם בכיוון מתח המופע וגם בזווית הפיגור.
339.2|phi2|conjugate|second|\varphi_2=\cos^{-1}(0.84)\approx32.85988^\circ|6|זווית הפיגור המקומית|במחשבון במצב מעלות לוחצים על מקש ההזזה ואחריו על קוסינוס.
345.5|voltage2|star|second|\angle\overline E_2=-120^\circ|3|מוסיפים את ייחוס המופע|המתח של המופע השני מפגר ב־120 מעלות אחרי המתח הראשון.
350.1|current2|conjugate|second|\angle\overline I_2=-120^\circ-32.85988^\circ|3|הזווית בפועל של הזרם|מחסרים מהזווית של המתח את הפיגור של הזרם.
355.2|conj2|conjugate|second|\overline I_2^*\approx410\angle(+152.85988^\circ)\,\mathrm A|6|הצמוד הופך את כל הזווית|גם החלק של מינוס 120 מעלות משנה סימן.
361.6|product|conjugate|second|\angle\overline S_2=-120^\circ+152.85988^\circ|6|כופלים מתח בזרם צמוד|בכפל מספרים מרוכבים מוסיפים זוויות. תרומת סדר המופעים מתבטלת.
367.5|angleS|power|second|\overline S_2\approx94.6854\angle32.85988^\circ\,\mathrm{kVA}|6|נשארת זווית הפיגור החיובית|להספק הפעיל ולהספק ההיגבי של הענף יש סימן חיובי לפי ההנחה ההשראית.
375.1|reactive|power|table|\overline S=P+jQ|6|הציר האופקי הוא ההספק הפעיל|בציר האנכי מופיע ההספק ההיגבי. במשולש השראי הוא חיובי.
381.5|sumS|power|table|0|4|מחברים את שלושת ההספקים|בכל מכפלה זווית מתח המופע מתבטלת מול החלק המתאים בזווית הזרם הצמוד. נשארת רק זווית הפיגור המקומית.
388.4|insert|scan|table|1|4|מציבים את שלוש המדידות|מתח המופע בקילו־וולט מתקבל מחלוקת 0.4 בשורש שלוש. הזוויות במחשבון במעלות.
393.5|totalP|power|table|P_\Sigma\approx163.8289\,\mathrm{kW}|4|קוראים את החלק הממשי|זהו ההספק הפעיל של שלושת הענפים יחד.
398.5|totalQ|power|table|Q_\Sigma\approx95.3707\,\mathrm{kvar}|4|קוראים את החלק המדומה|שומרים את התוצאה המרוכבת להמשך.
401.9|factor|power|a|\cos\varphi_\Sigma=\frac{163.8289}{\sqrt{163.8289^2+95.3707^2}}\approx0.86423|6|מקדם ההספק הכולל|מחלקים את ההספק הפעיל בגודל ההספק המרוכב הכולל.
409.1|insufficient|power|a|0.86423<0.92||הפיצוי הקיים אינו מספיק|מחשבים את התוספת הדרושה ביחס למצב שנמדד בלוח.
414.5|comp|power|a|Q_C=P(\tan\varphi_1-\tan\varphi_2)|16|עמוד 16 · שיפור מקדם ההספק|ההספק הפעיל נשמר. הקבל מקטין את ההספק ההיגבי שהמקור מספק.
425.6|formulaQ|power|a|2|16|מחליפים את המכפלה הראשונה|ההספק הפעיל כפול טנגנס הזווית הקיימת שווה להספק ההיגבי שמצאנו.
428.8|qSub|power|a|3|16|מציבים את היעד 0.92|מוצאים את הזווית הרצויה בעזרת קוסינוס הפוך.
431.1|qResult|power|a|Q_{C,\min}\approx25.58\,\mathrm{kvar}|16|תשובה א׳ · תוספת מזערית|הערך מתאר את ההספק ההיגבי הנוסף הדרוש להגעה ליעד.
436.6|measured|scan|table|||מכאן ממשיכים עם המדידות המקוריות|סוללת הקבלים היא הצעה. אין מוסיפים אותה למעגל בחישובי הסעיפים הבאים.
446|b|scan|b|||ב׳ · זרם האפס לפני הנתק|מחפשים גודל וזווית. נגדיר זרם חזרה מכוכב העומס אל כוכב המקור.
458.5|sumI|circuit|wire|\overline I_N=\overline I_1+\overline I_2+\overline I_3|3|חוק הזרמים בצומת הכוכב|כל זרם נלקח עם זווית המופע שלו. כאן מחברים זרמים ישירות.
470.7|actual|currents|table|4|3|כעת אין צמוד|מחסרים מכל זווית מתח את זווית הפיגור של העומס המתאים.
476.2|subI|currents|table|5|3|מציבים את שלושת המופעים|החצים הצבעוניים מצטרפים ראש לזנב. החץ הוורוד מראה את סכומם.
483.5|mode|mode|table|||מחשבון · מרוכבים ומעלות|מקלידים כל זרם בסוגריים עם הזווית שלו ומבקשים הצגה מלבנית.
490.9|rect|currents|wire|\overline I_N\approx(-93.7266-j98.4510)\,\mathrm A|3|שני רכיבים שליליים|החץ השקול פונה שמאלה ולמטה.
497.8|trap|currents|wire|\tan^{-1}\left(\frac{-98.4510}{-93.7266}\right)\approx46.41^\circ||למה לא להסתפק בטנגנס הפוך?|המנה חיובית גם ברביע הראשון וגם בשלישי. זווית הייחוס החדה לבדה מטעה.
505.1|convert|polar|wire|||מעבירים מהצגה מלבנית לקוטבית|משתמשים בפונקציית ההמרה של המחשבון. היא מתחשבת בסימנים של שני הרכיבים.
511.1|quadrant|currents|wire|46.41^\circ-180^\circ=-133.59^\circ||בוחרים ברביע השלישי|הזווית השלילית מציינת סיבוב בכיוון השעון מהציר הממשי החיובי.
518.1|magnitude|currents|wire|\begin{gathered}I_N=\sqrt{(-93.7266)^2+(-98.4510)^2}\\{}\approx135.93\,\mathrm A\end{gathered}|3|גודל זרם האפס|אורך החץ הוורוד הוא גודל הסכום הווקטורי.
523.2|answerB|currents|wire|\overline I_N\approx135.93\angle(-133.59^\circ)\,\mathrm A|3|תשובה ב׳ · גודל וזווית|התוצאה מתייחסת לכיוון הזרם שהגדרנו.
528.7|back|circuit|wire|\overline I_{N_1\to N_2}\approx135.93\angle46.41^\circ\,\mathrm A||כיוון החזרה הוא מהצרכן למקור|החץ באיור פונה מכוכב הצרכן אל כוכב המקור. בהגדרת זרם בכיוון ההפוך הזווית משתנה ב־180 מעלות.
536.9|save|circuit|wire|\overline I_{N,\rm before}\approx135.9311\angle(-133.5918^\circ)\,\mathrm A||שומרים את הזרם שלפני הנתק|הוא יופיע במונה של נוסחת ההסטה.
543.8|c|scan|c|||ג׳ · מדמים נתק בנקודה A|מה יהיה המתח בין שתי נקודות הכוכב כאשר מוליך האפס מנותק?
548.2|disconnect|circuit|A|I_{N,\rm after}=0\,\mathrm A||אין מסלול במוליך האפס|שלושת קווי המופע נשארים מחוברים. נקודת הכוכב של הצרכן צפה.
554.2|zero|circuit|wire|\overline U_N=V(N_2)-V(N_1)||מגדירים את כיוון מדידת ההסטה|הייחוס לחישוב הוא נקודת הכוכב של המקור.
560.5|fixed|circuit|load|Z'_k=Z_k||הנחת החישוב · עכבות קבועות|המתח על העומס והזרם בו יכולים להשתנות. עכבת כל עומס נחשבת קבועה בתרגיל.
573.2|ohm|scan|table|6:7|3|מחלצים את עכבות העומסים מהמצב המקורי|מחלקים את גודל מתח המופע בגודל הזרם. זווית העכבה חיובית כי הזרם מפגר.
577.6|impedance|z|table|\begin{gathered}Z_1\approx0.92376\angle18.195^\circ\,\Omega\\Z_2\approx0.56327\angle32.860^\circ\,\Omega\\Z_3\approx1.35847\angle41.410^\circ\,\Omega\end{gathered}|3|העכבה הקטנה ביותר בענף השני|לפני הנתק המתח בכל הענפים זהה בגודלו. למופע השני הזרם הגדול ביותר.
582.9|star|circuit|wire|8|4|עמוד 4 · הסטת כוכב|מחלקים את סכום מנות המתח בעכבה בסכום ההופכיים של העכבות.
593.6|numerator|scan|table|\frac{\overline E_1}{\overline Z_1}+\frac{\overline E_2}{\overline Z_2}+\frac{\overline E_3}{\overline Z_3}|4|המונה · שלוש מנות|משתמשים במתחי המקור עם הזוויות ובעכבות שחילצנו מהמדידות.
603.6|denominator|z|table|\frac1{\overline Z_1}+\frac1{\overline Z_2}+\frac1{\overline Z_3}|4|המכנה · סכום המתירויות|הופכים כל עכבה בנפרד ורק אז מחברים. יחידת המדידה היא סימנס.
612.9|admittance|z|load|\sum_{k=1}^{3}\frac1{\overline Z_k}\approx(3.07179-j1.78820)\,\mathrm S|4|שומרים את המכנה במחשבון|הערך כאן לפי עכבות לא מעוגלות. הצבת הערכים המעוגלים בפתרון גורמת להפרש קטן בספרות האחרונות.
618.2|old|circuit|wire|\sum_{k=1}^3\frac{\overline E_k}{\overline Z_k}=\overline I_{N,\rm before}|4|המונה שווה לזרם שמצאנו בסעיף ב׳|זהו סכום זרמי הענפים במצב המקורי בלבד.
624.6|now|circuit|A|I_{N,\rm after}=0\,\mathrm A||הזרם בנתק נשאר אפס|התוצאה הישנה מסייעת לחשב את המתח החדש. היא אינה זרם שעובר בנתק.
634.6|node|circuit|load|\sum_{k=1}^3\frac{\overline E_k-\overline U_N}{\overline Z_k}=0|4|חוק הזרמים אחרי ניתוק האפס|שלושת הזרמים החדשים חייבים להסתכם לאפס בצומת העומס. פותחים סוגריים ומבודדים את ההסטה.
641|understand|circuit|wire|\sum_{k=1}^3\frac{\overline E_k}{\overline Z_k}=\overline U_N\sum_{k=1}^3\frac1{\overline Z_k}|4|מעבירים אגף ומוציאים גורם משותף|בכל שלושת הענפים מחסרים את אותה הסטה. לכן אפשר להוציא אותה מחוץ לסכום.
650.1|units|z|c|\overline U_N=\frac{\overline I_{N,\rm before}}{\sum_{k=1}^3 1/\overline Z_k},\quad\frac{\mathrm A}{\mathrm S}=\mathrm V|4|בדיקת יחידות|אמפר מחולק בסימנס נותן וולט.
656.1|ans|div|c|\overline U_N\approx\frac{135.9311\angle(-133.5918^\circ)}{3.07179-j1.78820}|4|מחלקים במכנה ששמרנו|שומרים על הסוגריים כדי שכל הסכום במכנה ייכלל בחלוקה.
660.1|size|order|c|\lvert\overline U_N\rvert\approx38.24\,\mathrm V|4|גודל ההסטה|כעת צריך לציין את הכיוון כדי לדעת מהי הזווית המתאימה.
666.7|requested|order|c|V(N_1)-V(N_2)\approx38.24\angle76.61^\circ\,\mathrm V||תשובה ג׳ · לפי סדר הנקודות בשאלה|בכיוון הראשון מודדים את פוטנציאל המקור ביחס לצרכן.
676.4|flipDir|order|c|76.61^\circ-180^\circ=-103.39^\circ||הופכים את סדר המדידה|הגודל נשאר קבוע והזווית משתנה בחצי סיבוב.
681.3|keep|order|wire|10|4|שומרים לסעיף ה׳ את ההסטה בכיוון הנוסחאון|המתח של כוכב הצרכן ביחס למקור, כלומר הפוטנציאל בנקודה N₂ פחות הפוטנציאל בנקודה N₁.
692|d|scan|d|||ד׳ · מהו המוליך בין N₁ ל־B?|נזהה את ייעודו לפי הקצוות שאליהם הוא מחובר.
701|functional|scan|A|||נקודה A נמצאת על מוליך האפס|זהו המוליך שמחבר את כוכב המקור לכוכב הצרכן ומעביר זרם אי־איזון כשהוא תקין.
708.5|earth|scan|B||purpose|נקודה B מסמנת הארקת שיטה|המוליך מחבר את נקודת הכוכב של המקור לאדמה.
714.9|earthMethods|circuit|B||methods|תקנות הארקות ואמצעי הגנה בפני חישמול|בספר הקורס עמודים 118–120 עוסקים בשיטות ההגנה, בתכלית הארקת השיטה ובחריגים.
722|purpose|circuit|B||purpose|מה מטרת החיבור לאדמה?|ייצוב מתח השיטה ביחס לאדמה, הגנת השיטה והגנה מעליית מתח במקרה של חדירת מתח ממקור חיצוני.
731.1|methods|circuit|B||methods|תשובה ד׳ · איפוס והארקת הגנה|הארקת מקור ישירה קיימת באיפוס TN-S או TN-C-S ובהארקת הגנה TT.
738.2|isolated|circuit|B||isolated|תיקון בהקלטה · זינה צפה מסומנת IT|בזינה צפה אין הארקת שיטה ישירה. ההמחשה מראה מה היה משתנה בחיבור המקור.
744|comparison|circuit|diagram||methods|מה אי אפשר לקבוע מהאיור?|מוליך הארקת השיטה לבדו אינו מגלה כיצד מחוברים גופי הציוד. אין די נתונים להבחין בין איפוס להארקת הגנה.
751.8|e|scan|e|||ה׳ · מהו מתח העומס הנמוך ביותר?|נחזור למצב של נתק בנקודה A ולמתח ההסטה שחישבנו בסעיף ג׳.
761.6|moved|star|load|\overline U_N\approx38.24\angle(-103.39^\circ)\,\mathrm V|4|נקודת הייחוס של הצרכן זזה|דיוק להקלטה · נקודת הכוכב של העומס צפה. נקודת ההארקה במקור נשארת במקומה.
773.5|newI|circuit|A|\overline I'_k=\frac{\overline E_k-\overline U_N}{\overline Z_k}|4|מתחילים בנוסחת הזרמים אחרי הנתק|בכל ענף המונה הוא המתח על העומס והמכנה הוא העכבה של אותו ענף.
784|multiply|star|load|\overline U'_k=\overline I'_k\overline Z_k=\frac{\overline E_k-\overline U_N}{\overline Z_k}\overline Z_k|4|כופלים את שני האגפים בעכבה|פעולת הכפל מבטלת את החלוקה באותה עכבה.
791|cancelZ|star|load|\overline U'_k=\overline E_k-\overline U_N|4|נשאר הפרש של שני מתחים|כל חץ של מתח עומס יוצא כעת מכוכב הצרכן אל הקצה של המופע שלו.
798.1|dropU|star|wire|\overline U_N\approx(-8.8541-j37.2043)\,\mathrm V|4|מעבירים להצגה מלבנית|מקלידים את ההסטה שהתקבלה ועוברים במחשבון להצגת חלק ממשי ומדומה.
804.9|signs|subtract|second|16:17|4|סוגריים מסביב לכל ההסטה|מינוס לפני שני רכיבים שליליים הופך את שניהם לחיוביים.
813.6|one|star|first|\begin{gathered}\overline U'_1\approx230.94-(-8.8541-j37.2043)\\\lvert\overline U'_1\rvert\approx242.66\,\mathrm V\end{gathered}|4|המופע הראשון עולה|מהמתח הראשון בזווית אפס מחסרים את ההסטה כולה.
818.5|three|star|third|\lvert\overline U'_3\rvert\approx260.06\,\mathrm V|4|במופע השלישי המתח עולה יותר|זהו המתח הגבוה מבין השלושה.
824.2|two|star|second|\lvert\overline U'_2\rvert\approx194.60\,\mathrm V|4|במופע השני מתקבל המינימום|זה המופע היחיד שבו המתח קטן ממתח המופע המקורי.
832|around|star|second|\angle\overline U_N\approx-103.39^\circ|4|למה המינימום דווקא כאן?|ההסטה מצביעה שמאלה ולמטה, כמעט באותו כיוון כמו מתח המקור השני.
840.3|close|star|second|\lvert-120^\circ-(-103.39^\circ)\rvert\approx16.61^\circ|3|הפרש הזוויות קטן|נקודת הכוכב החדשה קרובה יותר לקצה של המופע השני ולכן החץ אליו מתקצר.
850.8|opposite|star|third|\angle\overline E_3=+120^\circ|3|במופע השלישי המרחק גדל|החצים פונים בכיוונים רחוקים זה מזה. הם אינם מנוגדים בדיוק ב־180 מעלות.
859.8|min|volts|e|U_{\min}=U'_2\approx194.60\,\mathrm V|4|תשובה ה׳ · המופע השני|הקו המקווקו מציין את מתח המופע לפני הנתק. משווים את הגדלים בלבד.
868.3|lineCheck|star|diagram|||בדיקת היגיון · מה קורה למתח השלוב?|המתחים על העומסים השתנו. נבדוק אם גם המרחק בין קצות המופעים השתנה.
882.4|pair|star|diagram|\overline U'_{23}=\overline U'_2-\overline U'_3|3|בודקים בין שני המופעים האחרונים|החץ הלבן מראה את ההפרש בין הקצוות.
890.8|expand|star|diagram|\overline U'_{23}=(\overline E_2-\overline U_N)-(\overline E_3-\overline U_N)|4|פותחים סוגריים|בשני המתחים מופיעה אותה הסטה עם אותו סימן.
900.1|erase|star|diagram|\overline U'_{23}=\overline E_2-\overline U_N-\overline E_3+\overline U_N|4|שני איברי ההסטה מתבטלים|החיסור של המינוס השני הופך לפלוס.
907.6|constant|star|diagram|\overline U'_{23}=\overline E_2-\overline E_3=-j400\,\mathrm V|3|ההפרש המקורי נשמר|הרכיב הממשי של שני מתחי המקור שווה ומתבטל. נותר הרכיב המדומה השלילי.
914.6|shared|star|diagram|\lvert\overline U'_{23}\rvert=400\,\mathrm V|3|גודל המתח השלוב נשאר 400 וולט|זהו תרגיל עם מקור סימטרי ועכבת רשת זניחה. רק נקודת הייחוס של העומס השתנתה.
926.2|summary|volts|e|||סיכום · שלושה מתחים במקום ערך משותף|המוליך התקין החזיק את כוכבי המקור והצרכן באותו פוטנציאל. אחרי הנתק ההסטה משנה את מתחי העומסים.
934.1|risks|star|third|230.94\,\mathrm V\ \longrightarrow\ 260.06\,\mathrm V||במופע השלישי נוצר מתח יתר|זו חריגה במתח על העומס. קביעת עומס יתר בזרם או בהספק מצריכה בדיקה נפרדת.
946.9|wrap|circuit|A|I_{N,\rm after}=0,\quad U_N\approx38.24\,\mathrm V||מה למדנו מהנתק?|זרם האפס מתאפס דווקא כשהמתח בין הנקודות עולה. לאחר הנתק אין מסלול שיקבע את נקודת הכוכב של הצרכן.
960.3|end|volts|table|||חוזרים להנחות הבסיס|המספרים מתייחסים לעומסים השראיים בעלי עכבות קבועות, ללא הפיצוי הנוסף שהצענו.
`,[
 'מקדם ההספק כ־0.864 ומכאן שנדרשת תוספת של כ־25.58 קילו־ואר לפחות.',
 'לפני הנתק זורמים באפס מהצרכן למקור 135.93 אמפר בזווית מינוס 133.59 מעלות.',
 'הסטת כוכב הצרכן ביחס למקור היא 38.24 וולט בזווית מינוס 103.39 מעלות. בכיוון ההפוך הזווית 76.61 מעלות.',
 'המוליך מהמקור לאדמה הוא הארקת שיטה, המשותפת לאיפוס ולהארקת הגנה.',
 'לאחר הנתק מתח העומס הנמוך ביותר הוא 194.60 וולט במופע השני.'
],{
 even:['האם מקדם הספק לבדו קובע את סימן הזווית?','כן','לא','הקוסינוס זהה לזווית ולזווית הנגדית.',1],
 mirror:['מה קורה בהצמדה?','הרכיב המדומה מחליף סימן','הרכיב הממשי מחליף סימן','הצמוד הוא שיקוף סביב הציר הממשי.'],
 actual:['בחישוב זרם האפס מחברים…','זרמים צמודים','זרמים עם הזוויות בפועל','את הצמוד צריך בחישוב ההספק. חוק הזרמים מחבר את הזרמים עצמם.',1],
 now:['כמה זרם עובר בנתק עצמו?','אפס','135.93 אמפר','הזרם שהופיע במונה הוא ערך מחושב מהמצב הקודם.'],
 functional:['איזו נקודה שייכת להארקת השיטה?','נקודה A','נקודה B','נקודה B נמצאת על המוליך שמחבר את כוכב המקור לאדמה.',1],
 lineCheck:['האם ההסטה משנה את המתח השלוב בתרגיל?','לא','כן','אותה הסטה מחוסרת משני מתחי העומס ומתבטלת בהפרש.']
},art,refs);

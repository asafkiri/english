import {build,keys,arrow,box,dot,text,line,path,flow,lerp,ground,polar,vec,pale,sky,mint,gold,pink,dim} from './board.mjs';
const regions={
 title:[729,10,82,28],station:[42,42,771,30],target:[15,71,796,29],supply:[576,101,108,28],section:[278,101,130,28],
 given:[492,132,322,22],length:[255,157,558,29],a:[141,196,673,58],b:[117,254,697,29],c:[134,283,678,27],
 angles:[27,342,556,43],map:[209,394,401,151],coil:[263,436,64,101],feeder:[324,398,280,80],fault:[382,463,54,72],
 catalog:[15,591,784,269],wire:[83,780,86,21],C:[695,591,47,209],I:[608,591,47,209],cell:[690,767,56,40]
};
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const inSet=(id,ids)=>ids.split(' ').includes(id);
const circle=(x,y,r,c,w=4)=>'<circle fill="none" stroke="'+c+'" stroke-width="'+w+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
const dash='stroke-dasharray="6 9"';

// All motion is a function of the playback clock. Time offsets keep the same
// moving charge or phasor across consecutive cues, even after a seek.
function cable(t,id){
 const ac=!inSet(id,'intro span noLoad open dc'),moving=ac?Math.sin(t*2.6):0;
 const field=ac?Math.cos(t*2.6):0;
 let out=text(366,42,ac?'זרם טעינה גם ללא עומס בקצה':'כבל המחובר למקור מתח',pale,29)
 +circle(73,201,44,sky)+path('M43 201q15 -47 30 0t30 0',sky,4)
 +path('M73 157V111H659M73 245V313H659',dim,5)
 +line(135,111,658,111,sky,9)+line(135,313,658,313,mint,8)
 +circle(665,111,7,sky)+circle(665,313,7,mint)
 +text(597,79,'קצה פתוח',sky,23)+ground(73,313)
 +text(393,389,ac?'תנועה מואטת של המטען':'זרם העומס אפס',gold,26);
 if(ac){
  out+=many(5,i=>{
   const x=194+i*98;
   return line(x,111,x,191,sky,4)+line(x,231,x,313,mint,4)
    +line(x-31,191,x+31,191,sky,7)+line(x-31,231,x+31,231,mint,7)
    +dot(x,111,sky,7)+dot(x,313,mint,7)
    +dot(x,155+30*moving,pale,6)+dot(x,270+30*moving,pale,6)
    +'<g opacity="'+Math.abs(moving)+'">'+text(x,178,moving>0?'+':'−',gold,30)+text(x,261,moving>0?'−':'+',gold,30)+'</g>';
  });
  out+=many(8,i=>dot(147+i*64+22*moving,111,pale,5)+dot(147+i*64-22*moving,313,pale,5));
  if(Math.abs(field)>.04)out+=arrow(375-71*field,75,375+71*field,75,gold,60,0,4);
 }
 return out;
}
function dielectric(t){
 const k=Math.sin(t*2.25);
 return text(360,46,'חתך סכמתי בכבל',pale,30)
 +dot(207,229,mint,147)+dot(207,229,'#193858',133)+dot(207,229,gold,58)
 +many(13,i=>{
   const p=polar(207,229,67,360*i/13),q=polar(207,229,121,360*i/13);
   return '<g opacity="'+Math.abs(k)+'">'+line(...p,...q,sky,2)+dot(...p,k>0?pink:sky,6)+dot(...q,k>0?sky:pink,6)+'</g>';
 })
 +path('M207 220H404V120H442',gold,3)+text(559,130,'מוליך המופע',gold,26)
 +path('M303 252H442',sky,3)+text(559,260,'בידוד',sky,26)
 +path('M296 337H442',mint,3)+text(565,345,'סיכוך מוארק',mint,26);
}
function grid(t,id){
 const six=inSet(id,'extraLine changed shift mismatch adjust'),count=six?6:5;
 const focus=inSet(id,'one lengthOne lengthKey'),contrib=inSet(id,'all stationSum total check shareC changed shift mismatch adjust');
 let out=text(136,43,'תחנת משנה',pale,26)+line(196,68,196,355,pale,9)
 +line(22,142,43,142,sky)+circle(80,142,37,sky)+circle(124,142,37,sky)
 +path('M124 118V142L104 158M124 142L144 158M161 142H196',sky,4)
 +path('M124 142V211q-35 14 0 28q-35 14 0 28q-35 14 0 28V336',gold,5)
 +dot(124,142,gold,5)+text(69,223,'N',gold,25)+ground(124,336)
 +text(115,401,'סליל כיבוי',gold,24);
 for(let i=0;i<count;i++){
  const y=74+55*i,c=i===5?pink:focus&&i?dim:mint,k=lerp(t,i*.26,1.3);
  out+=line(196,y,563,y,dim,3)+dot(196,y,c,6)
    +arrow(196,y,563,y,c,t,.26*i,5)+text(623,y+8,'קו '+(i+1),c,22);
  if(c!==dim)out+=dot(196+k*361,y,pale,6);
  if(i<5||t>1)out+=text(378,y-10,contrib?'32.91 A':inSet(id,'station introMap absent')?'':'12 km',c,22);
 }
 return out+text(459,407,six?'6 × 12 = 72 km':contrib?'5 × 32.91 ≈ 164.55 A':focus?'60 ÷ 5 = 12 km':'5 × 12 = 60 km',pale,26);
}
function phases(t,id){
 const fault=inSet(id,'groundT zero faultCurrent healthy compare shortA resultA recapFault');
 const numbers=inSet(id,'shortA resultA recapA recapFault routine normal normalAgain');
 let out=text(360,42,fault?'קצר מתכתי במופע T':'קיבולי המופעים כלפי האדמה',pale,29);
 for(let i=0;i<3;i++){
  const x=125+205*i,off=fault&&i===2,c=off?dim:[sky,mint,gold][i];
  out+=text(x,93,'RST'[i],c,29)+line(x-62,117,x+62,117,c,7)
   +line(x,117,x,209,c,4)+line(x-36,209,x+36,209,c,7)
   +line(x-36,231,x+36,231,c,7)+line(x,231,x,315,c,4)+ground(x,315);
  if(off)out+=flow('M568 117H613V315H535',t,pink)+text(650,214,'K',pink,27)+dot(x,117,pink);
  else {
   const k=Math.sin(t*2.7-(i*2*Math.PI/3));
   out+=dot(x,164+34*k,pale,7)+dot(x,274+34*k,pale,7);
  }
  out+=text(x,390,off?'0 A':numbers?(fault?'19.00 A':'10.97 A'):'I꜀'+('RST'[i]),c,26);
 }
 return out;
}
function zeroSum(t){
 const pts=[[173,342],[173,86],[394.7,214],[173,342]];
 return many(3,i=>arrow(...pts[i],...pts[i+1],[sky,mint,gold][i],t,1.1*i))
 +dot(173,342,pale)+text(110,216,'R',sky)+text(320,127,'S',mint)+text(318,320,'T',gold)
 +text(560,147,'120°',sky,32)+text(560,224,'10.97 A',pale,30)+text(560,314,'Σ I = 0',mint,32)
 +text(291,399,'חוזרים לנקודת ההתחלה',pale,24);
}
function combine(t,id){
 const k=inSet(id,'sixty perpendicular projection cos thirty line checkLine');
 const stage=inSet(id,'projection cos thirty line checkLine');
 const u=180*Math.cos(Math.PI/6),x=150,y=213;
 return line(48,y,489,y,dim,3,dash)
 +arrow(x,y,x+u,y-90,sky,t)+arrow(x,y,x+u,y+90,mint,t,.65)
 +text(254,84,'19 A',sky,29)+text(254,366,'19 A',mint,29)
 +(k?path('M219.28 173A80 80 0 0 1 219.28 253',pale,3)+text(263,195,'30°',pale,21)+text(263,246,'30°',pale,21)
 +line(x+u,y-90,x+u,y+90,pale,3,dash):'')
 +(stage?line(x+u,y-90,x+2*u,y,dim,3,dash)+line(x+u,y+90,x+2*u,y,dim,3,dash)
 +arrow(x,y,x+2*u,y,gold,t,.85)+text(572,222,inSet(id,'line checkLine')?'32.91 A':'Σ I',gold,29):'')
 +text(360,410,'הציר האופקי נבחר בכיוון הסכום',pale,22);
}
function opposing(t,id){
 const full=inSet(id,'full tune neutral ideal'),unknown=inSet(id,'plus excess lead whyAdd');
 const k=unknown?lerp(t,.5,3):1,W=full?164.55:164.55+10*k;
 const scale=3.28,x=78,y=133;
 return text(360,54,'קיבולי והשראי בכיוונים מנוגדים',pale,28)
 +arrow(x,y,x+164.55*scale,y,sky,t)+text(359,111,'164.55 A',sky,29)
 +arrow(x+164.55*scale,235,x+(164.55-W)*scale,235,gold,t,.52)
 +text(360,216,unknown?'Iʟ = ?':full?'164.55 A':'174.55 A',gold,28)
 +line(x,139,x,320,dim,3,dash)+line(x+164.55*scale,138,x+164.55*scale,230,dim,3,dash)
 +(full?dot(x,320,mint,8):arrow(x,320,x+(164.55-W)*scale,320,pink,t,1.5,5))
 +text(365,327,full?'פיצוי מלא':unknown?'עודף השראי':'10 A',pink,29)
 +text(360,395,full?'L ≈ 0.268 H':inSet(id,'xLaw xVal large iL plus excess lead whyAdd')?'Iʟ > I꜀':'L ≈ 0.253 H',pale,26);
}

// Sine convention in the paper. The drawing keeps N fixed; only E moves.
function star(t,id){
 const r=175,x=293,y=207,[X,Y]=polar(x,y,r,120);
 const stage=({origin:0,starLaw:3,isolateU:3,rRay:1,sRay:2,tRay:3,scale:3,touch:4,earth:4,diff:4,rDiff:5,rValue:5,sDiff:6,neutralU:7,reverse:7})[id]??6;
 const m=stage===4&&id==='touch'?lerp(t,0,2.4):stage>=4?1:0;
 let out=dot(x,y,pale,6)+text(x+15,y-15,'N',pale,24);
 for(let i=0;i<3;i++){
  if(stage<=i)break;
  const a=[0,-120,120][i],c=[sky,mint,gold][i],[u,v]=polar(x,y,r,a);
  out+=vec(x,y,r,a,c,stage===i+1?t:60,0)+text(u+(i?-35:26),v+8,'RST'[i],c,27);
 }
 if(stage>=4)out+=circle(x+(X-x)*m,y+(Y-y)*m,10,pink)+text(x+(X-x)*m+30,y+(Y-y)*m-7,'E',pink,25);
 if(stage>=5)out+=arrow(X,Y,x+r,y,pink,stage===5?t:60,0,5)+text(404,102,'−30°',pink,26);
 if(stage>=6)out+=arrow(X,Y,X,y+r*Math.sin(Math.PI/3),pink,stage===6?t:60,.15,5)+text(105,213,'−90°',pink,26);
 if(stage===7)out+=arrow(X,Y,x,y,pale,t,.6,6)+text(278,114,'−60°',pale,25);
 return out+text(577,321,stage===7?'U NE':stage<5?'Uₚₕ':stage===5?'U RE':'U RE  ·  U SE',sky,26)
  +text(559,367,stage===7||stage<5?'13.856 kV':'24 kV',pale,27);
}
function turn(t,id){
 const lag=inSet(id,'lag lag90 shiftL minusL'),a=lag?-60:inSet(id,'voltageS angleS')?-90:-30;
 const k=lerp(t,.3,2.3),b=a+(lag?-90:90)*k,x=311,y=204;
 return line(64,y,589,y,dim,3,dash)+line(x,24,x,398,dim,3,dash)
 +vec(x,y,149,a,sky,60)+vec(x,y,153,b,gold,60)
 +text(129,59,'U   '+a+'°',sky,28)+text(560,59,'I   '+Math.round(b)+'°',gold,28)
 +text(568,368,lag?'−90°':'+90°',gold,33)
 +text(568,403,lag?'סליל':'קבל',pale,23);
}
function currents(t,id){
 const x=350,y=216,unit=1.58,u=164.55*unit,v=174.55*unit;
 const coil=inSet(id,'coilI opposite node kcl branchC branchL residual returnK answerK directionK recapC practice');
 const close=inSet(id,'returnK answerK directionK recapC practice');
 let out=line(67,y,624,y,dim,3,dash)+dot(x,y,pale,6)
 +vec(x,y,95*unit,60,sky,t,0)+vec(x,y,95*unit,0,mint,t,.2)
 +text(442,59,'R   95 A',sky,24)+text(536,245,'S   95 A',mint,24)
 +vec(x,y,u,30,pale,t,.8)+text(592,66,'164.55 A',pale,25)+text(609,119,'+30°',pale,23);
 if(coil)out+=vec(x,y,v,-150,gold,t,1.3)+text(155,273,'174.55 A',gold,25)+text(222,348,'−150°',gold,24);
 if(close)out+=text(526,312,'T → E',pink,23)+vec(444,387,105,30,pink,t,1.8)
  +text(617,371,'10 A',pink,25)+text(486,413,'בהגדלה',pink,20);
 return out;
}
const art={cable,dielectric,grid,phases,zeroSum,combine,opposing,star,turn,currents,
 uKey:t=>keys(t,['24 × 1000 ÷ √3 =','STO   A'],'Uₚₕ   [V]'),
 bKey:t=>keys(t,['2 × π × 50 × 0.21','× 10⁻⁶ × 12 =','STO   B'],'B   [S]'),
 xKey:t=>keys(t,['1 ÷ B =','STO   C'],'X꜀   [Ω]'),
 iKey:t=>keys(t,['A ÷ C =','STO   D'],'I꜀   [A]'),
 lKey:t=>keys(t,['A ÷ ( 15 × D + 10 ) =','Ans ÷ ( 2 × π × 50 ) ='],'L   [H]'),
 rKey:t=>keys(t,['CMPLX   •   DEG','(A ∠ 0 − A ∠ 120) ÷ 1000','→ r ∠ θ'],'Uᵣₑ   [kV]')
};
export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=build(5,regions,String.raw`
0|intro|cable|feeder|||כבל מתח גבוה ארוך|נדמיין מוליך שמחובר בקצה אחד למקור מתח.
12|span|cable|feeder|||מה עובר בכבל?|בשגרה קו כזה יכול להזין צרכנים רבים. נבחן מה יקרה אם נסיר אותם.
22|noLoad|cable|feeder|I_{\rm load}=0||הקצה פתוח|המקור מחובר. בקצה הרחוק אין צרכן שימשוך זרם.
35|open|cable|feeder|||האם גם הזרם בכניסה אפס?|היעדר עומס בקצה אינו שולל זרם אל הקיבול שבדרך.
47|dc|cable|feeder|||במתח ישר קבוע|אחרי תום הטעינה אין זרם בקבל אידיאלי.
52|ac|cable|feeder|||במתח חילופין המטען משתנה|כל חלק בכבל תורם קיבול בין המוליך לאדמה. התנועה באיור מואטת.
62|question|dielectric|section|||נבדוק מה יוצר את הקיבול|גם בלי קבל נפרד מותקן, יש שני מוליכים וביניהם שכבת בידוד.
72|paper|scan|title|||שאלון 90624 · קיץ 2022 מועד א׳|שאלה 5 עוסקת בזרמי טעינה ובסליל כיבוי.
81|preview|star|angles|||מה משתנה בקצר לאדמה?|נחשב גדלים ונצייר חצים שיראו את כיווני המתחים והזרמים.
89|page|scan|map|||עמוד 6 בשאלון|האיור והטבלה נמצאים בשאלה המקורית. לחיצה על השאלה המלאה תפתח אותה להגדלה.
101|start|scan|station|||קוראים את נתוני השאלה|נתחיל בדרך שבה השנאי מחובר לאדמה.
107.3|station|scan|station|||חמישה קווי חלוקה|נקודת האפס של השנאי מוארקת דרך סליל כיבוי.
115.4|ten|scan|target|I_k=10\,\mathrm A||במקום התקלה נתון זרם השראי|אלה עשרה אמפר שנשארים אחרי הפיצוי. את זרם הסליל עדיין צריך לחשב.
124|system|scan|supply|U=24\,\mathrm{kV}\quad f=50\,\mathrm{Hz}||מתח שלוב ותדר|המתח בין שני מופעים הוא 24,000 וולט.
127.5|area|scan|section|||זיהוי הכבל לפי הסימון|נחפש בהמשך בטבלה את השורה התואמת בדיוק לסימון הזה.
132.5|table|scan|given|||האיור וטבלה 5|מהאיור נלמד איך הקווים מחוברים. מהטבלה נקבל קיבול לקילומטר.
137|totalLength|scan|length|l_\Sigma=60\,\mathrm{km}||חמישה קווים זהים|האורך המצוין בהערה משותף לכולם.
145.5|drawing|scan|map|||מהשנאי אל הקווים|הקו העליון והתחתון מייצגים את הראשון ואת החמישי. הנקודות ביניהם מייצגות שלושה נוספים.
152.8|starPoint|scan|coil|||חיבור כוכב בשנאי|במרכז הכוכב נפגשים קצות הליפופים. משם יוצא החיבור כלפי מטה.
162|petersen|grid|coil|||סליל פטרסון|הסליל נמצא בין נקודת האפס של השנאי לבין האדמה.
168.8|introMap|grid|feeder|||יוצאים מפס צבירה משותף|כל קו מקבל את אותו מתח שלוב.
178|absent|grid|feeder|||אין באיור נתוני צריכה|נחשב את הזרם הקיבולי בלבד. לצורך החישוב אין צורך לדעת את זרמי העומסים.
186.7|model|phases|feeder|I_C=\frac{U_{ph}}{X_C}|22|שלושה קיבולים לאדמה|בתרשים בראש עמוד 22 יש קיבול שקול מכל מופע לאדמה.
194|field|dielectric|section|||בכל קטע של הכבל נוצר שדה חשמלי|במודל הכבל המוליך והסיכוך המוארק משמשים כמו לוחות של קבל.
205|insulator|dielectric|section|||הבידוד הוא החומר הדיאלקטרי|מטענים מנוגדים מצטברים משני צדדיו בלי לחצות בידוד אידיאלי.
211|frequency|cable|supply|f=50\,\mathrm{Hz}||חמישים מחזורים בשנייה|המתח משתנה בכיוון ובגודל. כל מחזור נמשך עשרים אלפיות השנייה.
221|charge|cable|feeder|||טעינה ופריקה בכל מחזור|תנועת המטען אל לוחות הקבל ומהם היא זרם הטעינה.
231|loadFree|phases|a|||זרם בכל מופע גם ללא עומס|הקיבול מתפלג לאורך הכבל. החישוב ייצג אותו בקבל שקול אחד לכל מופע.
235.7|a|scan|a|||סעיף א׳ · זרמים בכל אחד מהקווים|נדרשים שלושה זרמים בשגרה ושלושה בזמן קצר חד־מופעי לאדמה.
247.6|catalog|scan|catalog|||טבלה 5 · נתוני הכבל|נתחיל בסימון השטח ורק אז נעבור לעמודת הקיבול.
251|wire|scan|wire|||שורת הכבל המתאים|בשורה הרביעית מופיע הסימון 3×95/16 ממ״ר.
257.3|cap|scan|C|C_0=0.21\,\mu\mathrm F/\mathrm{km}||עמודת הקיבול|קוראים את הערך בשורת הכבל ובעמודת Capacitance ביחידות מיקרופאראד לקילומטר.
263.9|catCurrent|scan|I|||האם אפשר לקחת את עמודת זרם הטעינה?|גם כאן היחידה היא לכל קילומטר. בטבלה רשום 0.82 אמפר לקילומטר.
276.9|voltage|scan|I|||הזרם תלוי במתח הייחוס|הערך בטבלה מתייחס לתנאי הקטלוג. בשאלה נתון מתח שלוב של 24 ק״ו ונחשב לפיו.
289.4|choose|scan|cell|C_0=0.21\,\mu\mathrm F/\mathrm{km}||הקיבול הוא נתון הכבל|נכפיל אותו באורך קו אחד ונשתמש בתדר ובמתח מהשאלה.
300.6|length|scan|length|||שישים קילומטר לכל הרשת|הסעיף מבקש זרם לכל אחד מהקווים בנפרד.
309.4|one|grid|a|||מתמקדים בקו אחד|מאחר שהם זהים אפשר לחלק את האורך הכולל במספר הקווים.
316.7|lengthOne|grid|feeder|0||מקבלים 12 ק״מ לקו|האורך מופיע גם מעל הקו הראשון בשאלון.
322.2|starLaw|star|supply|U_{line}=\sqrt3\cdot U_{ph}|3|מהמתח השלוב למתח המופע|המערכת מאוזנת לפני התקלה. מתח הקיבול הוא המתח מהמופע לאדמה.
327.3|isolateU|star|supply|U_{ph}=\frac{U_{line}}{\sqrt3}|3|מחלקים את שני האגפים בשורש שלוש|שימו לב שהמתח הנתון נקוב בקילו־וולט.
331.6|uInput|uKey|supply|U_{ph}=\frac{24\,000}{\sqrt3}|3|ממירים לוולט ומציבים|מכפילים את 24 באלף ומחלקים בשורש שלוש.
335.6|uVal|uKey|supply|2|3|כ־13,856.4 וולט למופע|זה המתח על קיבול המופע במצב תקין.
339|storeU|uKey|supply|2|3|שומרים את התוצאה המלאה בזיכרון A|המספר המעוגל משמש לתצוגה בלבד.
347|bLaw|cable|C|B=\frac{1}{X_C}=\omega\cdot C_0\cdot l|22|מניחות קיבולית והיגב קיבולי|המניחות נמדדת בסימנס. ההופכי שלה הוא גודל ההיגב באוהם.
355|lengthKey|grid|length|1|22|הקיבול של מופע בקו אחד|מכפילים 0.21 מיקרופאראד לקילומטר ב־12 ק״מ.
361.6|omega|bKey|supply|\omega=2\pi\cdot50\approx314.159\,\mathrm{rad/s}|22|תדירות זוויתית|משתמשים במקש פאי כדי לשמור על הדיוק.
368|units|scan|C|1\,\mu\mathrm F=10^{-6}\,\mathrm F||מיקרו פירושו מיליונית|בנוסחת המניחות צריך להציב את הקיבול בפאראד.
375.4|convert|bKey|cell|C_0=0.21\cdot10^{-6}\,\mathrm{F/km}|22|מכניסים את ההמרה פעם אחת|אין לחלק במיליון פעם נוספת אחרי שהיחידה כבר הומרה.
381.5|bVal|bKey|feeder|B=2\pi\cdot50\cdot0.21\cdot10^{-6}\cdot12|22|שומרים את המניחות בזיכרון B|כ־0.000791681 סימנס.
385.8|inverse|xKey|C|X_C=\frac1B|22|לוקחים את ההופכי|מחלקים אחת במניחות השמורה.
389.2|xCap|xKey|C|X_C\approx1\,263.134\,\Omega|22|כ־1,263.134 אוהם|נשמור את גודל ההיגב בזיכרון C.
394.7|cross|phases|a|I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L|23|בדיקה בדרך נוספת|בעמוד 23 קיימת שורה ישירה לחישוב זרם הטעינה.
402|crossInput|phases|a|I_c=\frac{24\,000}{\sqrt3}\times0.21\times2\pi\cdot50\times10^{-6}\times12|23|כאן מציבים קיבול במיקרופאראד לקילומטר|גורם ההמרה כבר נמצא בנוסחה המודפסת.
410.7|divide|iKey|a|3:4|22|חוזרים למתח חלקי ההיגב|נחלק את הערך השמור בזיכרון A בזה שבזיכרון C.
415.6|routine|phases|a|5|22|זרם טעינה תקין של 10.97 אמפר|זה הגודל בכל מופע של כל קו. נשמור את התוצאה המלאה בזיכרון D.
423.3|normal|phases|a|I_{CR}+I_{CS}+I_{CT}=0\,\mathrm A|22|אז כיצד הסכום אפס?|שלושת הגדלים שווים, אבל לכל זרם זווית שונה.
430.7|balanced|zeroSum|angles|I_{CR}+I_{CS}+I_{CT}=0\,\mathrm A|22|הפרש של 120 מעלות|נניח את תחילתו של כל חץ בקצה החץ הקודם.
437|closed|zeroSum|angles|I_{CR}+I_{CS}+I_{CT}=0\,\mathrm A|22|מתקבל משולש סגור|נקודת הסיום זהה להתחלה ולכן הסכום הווקטורי מתאפס.
443.4|toFault|scan|fault|||כעת יש תקלה במופע T|מניחים קצר מתכתי ללא התנגדות והפסדים זניחים.
449|groundT|phases|fault|U_{TE}=0||המופע התקול בפוטנציאל האדמה|נקודת התקלה מחברת בין שתי נקודות שעד כה היה ביניהן מתח.
452.7|zero|phases|fault|I_{CT}=0/X_C=0\,\mathrm A|22|בקיבול של T הזרם אפס|הקו הוורוד מסמן את המסלול המתכתי שעוקף את הקיבול.
458.7|faultCurrent|phases|target|I_k=10\,\mathrm A||בנתיב הקצר עצמו עדיין עובר זרם|הנתון בשאלה מתייחס למקום התקלה. זהו ענף אחר.
465.5|healthy|star|angles|U_{RE}=U_{RN}-U_{TN}|3|שני המופעים הבריאים ביחס לאדמה|כל אחד מהם רואה כעת מתח שלוב של 24 ק״ו.
470|compare|phases|a|U_{line}=\sqrt3\cdot U_{ph}|3|המתח גדל פי שורש שלוש|הקיבול והתדר לא השתנו ולכן גם גודל ההיגב קבוע.
473|rise|star|a|I_{Ck}=\sqrt3\cdot I_C|22|גם זרם הטעינה גדל באותו יחס|בכל מופע בריא מכפילים את הזרם התקין בשורש שלוש.
478|shortA|phases|a|7:8|22|כ־19.00 אמפר במופע בריא|במחשבון אפשר גם להכפיל את זיכרון D בשורש שלוש.
485.9|normalAgain|phases|a|5|22|תשובה לשגרה|בכל אחד מחמשת הקווים זורמים כ־10.97 אמפר בכל אחד משלושת הקיבולים.
489.2|resultA|phases|a|6:8|22|תשובה לתקלה|בכל קו מתקבלים כ־19 אמפר בקיבולים של R ושל S כל אחד, ואפס בקיבול של T.
495|b|scan|b|||סעיף ב׳ · הזרם בסליל והשראותו|הסליל שבתחנת המשנה משותף לכל הקווים.
502.2|single|grid|feeder|||נתחיל בתרומה של קו אחד|נחבר את שני הזרמים הקיבוליים במופעים הבריאים.
505.7|sumLaw|combine|b|I_{CK}=3\cdot I_C|22|מהו הזרם שקו אחד תורם לקצר?|הכפולה של שלוש מתייחסת לזרם הטעינה המקורי בשגרה.
514.7|notScalar|combine|a|2\cdot19=38\,\mathrm A||מדוע אין לחבר שני גדלים בלבד?|38 אמפר היו מתקבלים אילו החצים היו מקבילים ובאותו כיוון.
526|sixty|combine|angles|||הזרמים בזוויות שונות|ההפרש הוא 60 מעלות. נבחר את כיוון הסכום כציר אופקי לצורך ההמחשה.
533.2|perpendicular|combine|angles|||הרכיבים הניצבים מבטלים זה את זה|כל זרם נוטה ב־30 מעלות לכיוון אחר ביחס לציר שבחרנו.
538|projection|combine|b|I_{C,line}=2\cdot19.00\cos30^\circ|22|מחברים את הרכיבים לאורך הציר|ההיטל של כל חץ הוא הגודל שלו כפול קוסינוס 30 מעלות.
542.8|cos|combine|b|2\cos30^\circ=2\cdot\frac{\sqrt3}{2}=\sqrt3|22|מאיפה מגיע שורש שלוש?|מכפילים בו את 19 האמפר של מופע בריא בזמן התקלה.
548|line|combine|b|I_{CK}=3I_C=\sqrt3\,I_{Ck}|22|שתי דרכים לאותו סכום|פי שלושה מהזרם בשגרה או פי שורש שלוש מהזרם במופע בריא בעת התקלה.
552|checkLine|combine|b|9|22|כ־32.91 אמפר לקו|שלוש כפול 10.97 שווה בקירוב לשורש שלוש כפול 19.
556.3|all|grid|length|||חמישה קווים זהים|לכל קו אותה תרומה באותה זווית.
560.5|stationSum|grid|coil|||הסליל משותף לרשת|לכן עליו לפצות על הסכום של חמש התרומות.
564.6|total|grid|feeder|10|22|כ־164.55 אמפר קיבוליים|מכפילים בחמש את התרומה של קו אחד לפני עיגול.
575.3|shareC|grid|target|I_{C,\Sigma}\approx164.55\,\mathrm A|22|מה צריך להישאר אחרי הפיצוי?|נשווה את זרם הסליל לסכום הקיבולי של כל הרשת.
583.3|known|scan|target|I_k=10\,\mathrm A||קוראים שוב את אופי הזרם|זרם התקלה המבוקש הוא בעל אופי השראי.
587.5|plus|opposing|target|||נוסיף או נחסיר עשרה אמפר?|שני הזרמים מנוגדים. כשהגדלים שווים מתקבל פיצוי מלא.
595.6|lead|opposing|target|I_L>I_{C,\Sigma}||עודף השראי|גודל זרם הסליל צריך להיות גדול מסכום הזרמים הקיבוליים.
605.5|excess|opposing|target|I_L-I_{C,\Sigma}=10\,\mathrm A||מבודדים את זרם הסליל|מעבירים את גודל הזרם הקיבולי לאגף ימין.
608.7|whyAdd|opposing|target|I_L=I_{C,\Sigma}+10\,\mathrm A||מוסיפים עשרה אמפר פעם אחת|העודף נתון עבור הרשת כולה.
613|iL|opposing|b|11|22|בסליל זורמים כ־174.55 אמפר|סכום הזרמים הקיבוליים קטן מזרם הסליל בעשרה אמפר.
621.9|xLaw|opposing|coil|X_L=\frac{U_{ph}}{I_L}=\omega L_P=2\pi f L_P|22|ההיגב של סליל הכיבוי|בזמן הקצר גודל המתח בין נקודת הכוכב לאדמה שווה למתח המופע.
628.6|subX|lKey|coil|X_L=\frac{24\,000/\sqrt3}{15I_C+10}|22|משתמשים בערכי הזיכרון|חמישה קווים כפול שלוש תרומות של הזרם התקין, ועוד עשרה אמפר.
634|xVal|opposing|b|12|22|היגב של כ־79.38 אוהם|ההיגב נמדד באוהם. את ההשראות נמצא בהנרי.
638|lLaw|lKey|b|L_P=\frac{U_{ph}}{2\pi f I_L}|22|מחלקים את ההיגב בתדירות הזוויתית|זו אותה נוסחה אחרי בידוד ההשראות.
643|lVal|opposing|b|13|22|השראות של כ־0.253 הנרי|זה הכוונון שמשאיר את הזרם ההשראי הנדרש.
650.5|full|opposing|coil|L_P=\frac{1}{3\cdot\omega^2\cdot C_0\cdot l}|22|ומה עם השורה האחרונה בעמוד?|הביטוי הזה מניח פיצוי מלא. משתמשים באורך כל הרשת ובפאראד לקילומטר.
656|tune|opposing|length|L_P=\frac{1}{3(2\pi\cdot50)^2\cdot0.21\cdot10^{-6}\cdot60}|22|בפיצוי מלא מתקבלים כ־0.268 הנרי|כעת מציבים 60 ק״מ משום שסליל אחד מפצה על כל הרשת.
665.8|neutral|opposing|target|I_L=I_{CK}|22|בשוויון גדלים נשאר אפס במודל האידיאלי|זהו מצב ייחוס להשוואה. בשאלה צריך שיישארו עשרה אמפר.
675.7|extra|opposing|b|11|22|בשאלה נדרש פיצוי יתר|באותו מתח, הגדלת הזרם דורשת הקטנה של ההיגב.
682|reactance|opposing|coil|I_L=\frac{U_{ph}}{X_L}|22|כאן מקטינים את ההיגב ההשראי|מזניחים התנגדות אוהמית במודל הסליל.
688|lower|opposing|b|0.253\,\mathrm H<0.268\,\mathrm H|22|בדיקת היגיון|בתדר קבוע, הקטנת ההשראות מקטינה את ההיגב ומגדילה את זרם הסליל.
701|c|scan|c|||סעיף ג׳ · דיאגרמה וקטורית|נשתמש בזוויות הנתונות ובמופע T כמקום הקצר.
707.7|waves|scan|angles|||מוסכמת הזוויות בשאלון|מתח R בזווית אפס, S במינוס 120 מעלות ו־T בפלוס 120 מעלות.
714|overview|star|angles|||מבט מקדים על דיאגרמת המתחים|החצים המקוריים מתחילים בכוכב. בתקלה החצים הוורודים מתחילים בקצה של T.
722.4|origin|star|angles|||מסמנים את נקודת הכוכב N|זו נקודת המוצא למתחי המקור.
729.4|rRay|star|angles|U_{RN}=U_{ph}\angle0^\circ|3|החץ הראשון ימינה|קובעים את R כייחוס הזוויות ונשמור עליו גם אחרי התקלה.
732.9|sRay|star|angles|U_{SN}=U_{ph}\angle-120^\circ|3|המופע השני שמאלה ולמטה|מסתובבים 120 מעלות בכיוון השעון.
736.3|tRay|star|angles|U_{TN}=U_{ph}\angle120^\circ|3|המופע השלישי שמאלה ולמעלה|הפעם מודדים 120 מעלות נגד כיוון השעון.
739.8|scale|star|angles|U_{ph}\approx13.856\,\mathrm{kV}|3|שלושה חצים שווים|אורכי החצים מציינים ערכים אפקטיביים.
742.6|touch|star|fault|||קצר במופע T|המשולש בין קצות החצים נשאר קבוע. משתנה הייחוס לאדמה.
749|earth|star|fault|U_{TE}=0||מסמנים E בקצה החץ של T|שתי הנקודות נמצאות באותו פוטנציאל.
758|diff|star|angles|U_{RE}=U_{RN}-U_{TN}|3|איך מוצאים מתח כלפי האדמה?|מחסרים מכל חץ מקורי את החץ של T.
763.3|rDiff|star|angles|15|3|עבור R מציירים חץ מהאדמה אל R|החץ החדש הוא הצלע בין T ובין R.
768|calcR|rKey|angles|U_{RE}=U_{ph}\angle0^\circ-U_{ph}\angle120^\circ|3|מחשבון במצב מרוכב ובמעלות|בזיכרון A שמור מתח המופע בוולט. נחלק באלף לקבלת קילו־וולט.
777|rValue|star|angles|U_{RE}=24\angle-30^\circ\,\mathrm{kV}|3|מתח R לאדמה|24 ק״ו בזווית מינוס 30 מעלות.
784.2|sDiff|star|angles|16|3|מתח S לאדמה|באותו חיסור מקבלים 24 ק״ו בזווית מינוס 90 מעלות. החץ מצביע ישר למטה.
793.4|phasors|turn|angles|\bar I=I\angle\pm\varphi^\circ=I_a\pm jI_r|6|עוברים ממתחים לזרמים|עמ׳ 6 מציג זרם מרוכב. את כיוון הסיבוב בכל רכיב אידיאלי מסיקים מזווית העכבה שלו.
799|leading|turn|angles|Z_C=-jX_C||בקבל הזרם מקדים|בחילוק בעכבה קיבולית מוסיפים לזווית המתח 90 מעלות.
801.5|lag|turn|angles|Z_L=jX_L||בסליל הזרם מפגר|בחילוק בעכבה השראית מחסרים מזווית המתח 90 מעלות.
807|lead90|turn|angles|\angle I_C=\angle U_C+90^\circ||סיבוב נגד כיוון השעון|החץ הכחול הוא מתח הרכיב והצהוב הוא הזרם.
815.2|lag90|turn|angles|\angle I_L=\angle U_L-90^\circ||סיבוב בכיוון השעון|ברכיב השראי אידיאלי הזרם מפגר ברבע מחזור.
824|angleR|turn|angles|\angle I_{CR}=-30^\circ+90^\circ=60^\circ||זרם הקיבול של R|מתחילים במינוס 30 מעלות ומגיעים לפלוס 60 מעלות.
833|angleS|turn|angles|\angle I_{CS}=-90^\circ+90^\circ=0^\circ||זרם הקיבול של S|החץ החדש מצביע ימינה.
842.6|pair|currents|a|17||מקו אחד אל הרשת כולה|בכל מופע בריא 19 אמפר לקו. בחמישה קווים מקבלים כ־95 אמפר ב־R וכ־95 אמפר ב־S.
849|bisect|currents|angles|\frac{60^\circ+0^\circ}{2}=30^\circ||שני חצים שווי אורך|הסכום נמצא על חוצה הזווית.
853.1|vectorSum|currents|b|18|22|כ־164.55 אמפר בזווית פלוס 30 מעלות|הגודל כבר חושב בסעיף ב׳. עכשיו מצאנו את הכיוון ביחס למתח R המקורי.
860.7|neutralU|star|coil|14|3|מה המתח על הסליל?|הוא מחובר בין נקודת הכוכב N לבין האדמה E.
867.6|reverse|star|angles|U_{NE}=-U_{TN}|3|החץ מ־E אל N הפוך לחץ של T|מוסיפים 180 מעלות לפלוס 120 ומקבלים 300 מעלות, שהן מינוס 60 מעלות.
874.4|shiftL|turn|coil|\angle U_{NE}=-60^\circ||זרם הסליל מפגר אחרי המתח שלו|נחסר 90 מעלות מזווית המתח על הסליל.
879|minusL|turn|coil|\angle I_L=-60^\circ-90^\circ=-150^\circ||מגיעים למינוס 150 מעלות|כיוון זה מנוגד בדיוק לכיוון של הסכום הקיבולי.
883.1|coilI|currents|coil|19|22|מוסיפים את זרם הסליל|174.55 אמפר בזווית מינוס 150 מעלות.
891.8|opposite|currents|b|30^\circ-(-150^\circ)=180^\circ||שני החצים על אותו ציר|החץ הצהוב ארוך מעט יותר מהחץ הלבן.
900.8|node|currents|fault|||חסר החץ של נתיב הקצר|נגדיר מראש את כיוון הייחוס מ־T אל האדמה.
906.1|kcl|currents|fault|\bar I_{C,\Sigma}+\bar I_L+\bar I_{TE}=0||חוק הזרמים בצומת E|כל הזרמים מוגדרים לכיוון האדמה. הסכום המרוכב חייב להתאפס.
917|branchC|currents|fault|18||בכיוון פלוס 30 מעלות|הזרמים הקיבוליים תורמים כ־164.55 אמפר.
920.8|branchL|currents|coil|19||בכיוון הנגדי|הסליל תורם כ־174.55 אמפר. נותר עודף של עשרה אמפר בכיוון הסליל.
926|residual|currents|fault|\bar I_{C,\Sigma}+\bar I_L=10\angle-150^\circ\,\mathrm A||סכום שני הענפים|זו השארית לפני הוספת זרם הקצר במשוואת הצומת.
930|returnK|currents|fault|\bar I_{TE}=-(\bar I_{C,\Sigma}+\bar I_L)||זרם הקצר צריך לסגור את הסכום|חץ באותו גודל ובכיוון הפוך לשארית.
936.7|directionK|currents|fault|-150^\circ+180^\circ=30^\circ||כיוון הזרם מ־T לאדמה|אם בוחרים בכיוון הפוך, גם הזווית מתהפכת.
941.7|answerK|currents|c|\bar I_{TE}=10\angle30^\circ\,\mathrm A||עשרה אמפר בפלוס 30 מעלות|בכיוון מהאדמה אל T מתקבלים עשרה אמפר במינוס 150 מעלות.
947|coilFlow|opposing|coil|11||זרם הסליל הוא כ־174.55 אמפר|רובו מתקזז עם הזרם הקיבולי של הרשת.
953.4|residue|opposing|fault|174.55-164.55=10\,\mathrm A||במקום התקלה נשארים עשרה אמפר|זהו הגודל הנתון בשאלה ושוחזר בבדיקת הזרמים.
964.7|summary|grid|map|||סיכום · חמישה קווים וסליל אחד|נבחין בין זרם למופע, זרם הסליל וזרם הקצר.
970|recapA|phases|a|5|22|א׳ · בשגרה|10.97 אמפר בקירוב בכל מופע של כל קו.
975.3|recapFault|phases|a|8|22|א׳ · בתקלה במופע T|בכל מופע בריא כ־19 אמפר. בקיבול של T הזרם אפס.
979.4|recapB|opposing|b|11|22|ב׳ · כ־174.55 אמפר בסליל|עשרה אמפר מעל התרומה הקיבולית של כל הרשת.
984.7|recapL|opposing|b|13|22|השראות של כ־0.253 הנרי|השראות קטנה מזו הנדרשת לפיצוי מלא.
988.5|recapC|currents|c|\bar I_{TE}=10\angle30^\circ\,\mathrm A||ג׳ · זרם התקלה אל האדמה|החץ הוורוד מוצג בהגדלה. גודלו עשרה אמפר וזוויתו פלוס 30 מעלות.
999|whatIf|grid|length|||הרחבה לימודית · שינוי במבנה הרשת|עד כאן פתרון הבחינה. נבדוק כעת מה יקרה אם נצרף קו נוסף.
1006.3|extraLine|grid|feeder|l_\Sigma=6\cdot12=72\,\mathrm{km}||קו שישי זהה|מוסיפים עוד 12 ק״מ ומשאירים את הכוונון הקודם של הסליל.
1015.7|changed|grid|feeder|I_{C,\Sigma}=6\cdot3I_C\approx197.46\,\mathrm A|22|הקיבול הכולל גדל|באותו מתח ובאותו תדר כל קו נוסף תורם כ־32.91 אמפר.
1022.8|shift|grid|target|197.46-174.55=22.91\,\mathrm A||מאזן הזרמים מתהפך|במקום עודף השראי של עשרה אמפר מתקבל עודף קיבולי של כ־22.91 אמפר.
1032|mismatch|grid|coil|I_L<I_{C,\Sigma}||הסליל הקיים כבר אינו מפצה במידה הנדרשת|המסקנה מתייחסת לתנאי המודל ולשישה קווים.
1042|adjust|grid|coil|I_{L,\rm new}\approx197.46+10=207.46\,\mathrm A|22|בדיקת הכוונון אחרי שינוי ברשת|כדי לשחזר את העודף המקורי במודל החדש נדרשים כ־207.46 אמפר בסליל.
1051|practice|currents|angles|||חוזרים לחמשת הקווים שבשאלה|נסו לצייר מהזיכרון את שני החצים המנוגדים ואת זרם התקלה שמשלים את הסכום לאפס.
1059|finish|star|c|||תחילה מתחים, אחר כך זרמים|העברת ייחוס האדמה לקצה T היא המפתח להבנת השינוי בזוויות.
`,[
 'בכל קו מתקבלים כ־10.97 אמפר למופע בשגרה. בעת קצר ב־T מתקבלים כ־19 אמפר ב־R וב־S ואפס בקיבול T.',
 'סכום קיבולי של כ־164.55 אמפר ועודף השראי של עשרה אמפר מצריכים כ־174.55 אמפר בסליל והשראות של כ־0.253 הנרי.',
 'מ־T לאדמה זרם התקלה הוא עשרה אמפר בזווית פלוס 30 מעלות. בכיוון ההפוך הזווית מינוס 150 מעלות.'
],{
 one:['איזה אורך מציבים עבור מופע בקו אחד?','12 ק״מ','60 ק״מ','מחלקים בחמש את האורך הכולל כי הקווים זהים.'],
 zero:['האם אפס בקיבול של T אומר שאין זרם בקצר?','כן','לא','הקצר המתכתי הוא ענף נפרד העוקף את הקיבול.',1],
 checkLine:['איזה זרם מכפילים בשלוש?','10.97 אמפר','19 אמפר','בשלוש מכפילים את הזרם התקין למופע. בזרם של מופע בריא בזמן הקצר משתמשים עם שורש שלוש.'],
 iL:['מדוע מוסיפים עשרה אמפר?','כדי לבטל את כל הזרם','כדי ליצור עודף השראי','הזרמים מנוגדים. זרם הסליל צריך להיות גדול מהסכום הקיבולי.',1],
 earth:['בזמן קצר ב־T, היכן נמצאת נקודת E?','בקצה T','במרכז הכוכב','בקצר מתכתי T והאדמה באותו פוטנציאל.'],
 answerK:['לאיזו זווית מגיעים בהיפוך כיוון הייחוס של התקלה?','פלוס 30 מעלות','מינוס 150 מעלות','היפוך חץ משנה את זוויתו ב־180 מעלות.',1]
},art);

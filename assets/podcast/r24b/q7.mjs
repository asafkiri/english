import {build,keys,box,text,path,line,dot,arrow,flow,lerp,bars,sky,pale,pink,mint,dim,gold} from './board.mjs';

// 97162, p. 8. O denotes the one source, also when the loop is drawn open.
const regions={
 title:[740,13,67,24],ring:[10,155,784,460],O:[349,154,102,97],A:[9,276,118,88],B:[163,507,125,85],C:[494,526,142,87],D:[678,258,117,89],
 OA:[220,192,146,122],AB:[219,295,152,164],BC:[350,400,181,66],CD:[494,240,107,213],DO:[434,192,177,80],
 volt:[587,85,220,30],react:[36,41,344,32],rho:[312,78,270,40],data:[33,41,775,77],
 a:[444,684,365,35],b:[30,717,778,56],limit:[437,744,259,30],c:[454,774,353,30]
};
const has=(id,s)=>s.split(' ').includes(id);
const lengths=[66,55,47,45,10], names=['OA','AB','BC','CD','DO'], node='OABCDO';
function channel(t,id){
 const dual=has(id,'two pipe');
 return text(360,56,dual?'שני מסלולים, מקור אחד':'זרימה בנתיב יחיד',pale,31)
  +box(46,126,628,67,'#17354a',dim)+flow('M79 159H630',t,sky)+arrow(310,159,399,159,sky,t)
  +(dual?path('M79 159V316H630V159',dim,22)+flow('M79 159V316H630V159',t,mint)+arrow(310,316,399,316,mint,t):'')
  +dot(79,159,gold,21)+dot(630,159,gold,21)+text(79,109,'מקור',gold,27)+text(630,109,'צרכן',gold,27);
}
const pts=[[340,60],[126,184],[293,353],[475,344],[572,118],[340,60]];
function network(t,id){
 const focus=['oa','ab','bc','cd','do'].indexOf(id),step=['ansOA','ansAB','ansBC','ansCD','ansDO'].indexOf(id);
 const actual=has(id,'both proof sum totals meet b routes low short back summary same review last signHeat recap again choose');
 const reference=has(id,'ref dir choice convention reference changed'),heat=has(id,'heat big signHeat'),start=has(id,'fork twoWays');
 const up=has(id,'both meet b routes low short back summary same recap again');
 let s='';
 for(let i=0;i<5;i++){
  const flip=(actual||heat||start||step>=i||has(id,'reversed real signHeat'))&&i!==0;
  const on=actual||reference||focus===i||i<=step||heat||(start&&(i===0||i===4))||i===1&&has(id,'reversed real balance')||i===0&&has(id,'oaStart drop lookup formula kv firstI');
  const c=heat&&i===0?pink:on?(flip?mint:sky):dim;
  const [[x,y],[u,v]]=flip?[pts[i+1],pts[i]]:[pts[i],pts[i+1]];
  const f=k=>[x+k*(u-x),y+k*(v-y)];
  if(on&&!reference&&focus===-1)s+=flow('M'+x+' '+y+'L'+u+' '+v,t,c);
  else s+=line(x,y,u,v,c,on?7:4);
  if(on)s+=arrow(...f(.36),...f(.65),c,t,reference?i*.45:0);
  const [lx,ly]=[[195,101],[154,300],[384,397],[613,250],[482,69]][i];
  if(focus===i||id==='short'&&i===0||id==='big'&&i===0||id==='lengths'||id==='back'&&i>0)
   s+=text(lx,ly,lengths[i]+' m',on?gold:pale,25);
 }
 for(let i=0;i<5;i++){
  const [x,y]=pts[i],c=i===0||i===1&&up?gold:pale;
  if(i===1&&up)s+=dot(x,y,'#ffcf733d',41+4*Math.sin(t*4));
  s+=dot(x,y,'#193950',25)+text(x,y+9,node[i],c,27);
  if(i>0){
   const goal=[[0,0],[26,157],[217,410],[514,407],[682,154]][i];
   const k=25/Math.hypot(goal[0]-x,goal[1]-y);
   s+=arrow(x+(goal[0]-x)*k,y+(goal[1]-y)*k,...goal,dim,t,0,4);
  }
 }
 const label=reference?'כיוון ייחוס':id==='short'?'דרך קצרה':id==='back'?'דרך ארוכה':up?'נפגשים ב־A':id==='big'?'ההפסד הגדול':step>=0?names[step]:focus>=0?names[focus]:'';
 return s+(label?text(355,205,label,gold,25):'')+(id==='reversed'||id==='real'?text(345,221,'B → A',mint,34):'');
}
function opened(t,id){
 const show=has(id,'weights numerator factor add divide ansOA'),d=[157,102,55,10],X=[30,204,349,474,593,680];
 let s=text(360,48,'אותו מקור בשני הקצוות',pale,28)+text(64,105,'400 V',sky,26)+text(650,105,'400 V',sky,26);
 for(let i=0;i<5;i++)s+=line(X[i],149,X[i+1],149,dim,5)+text((X[i]+X[i+1])/2,133,lengths[i]+'',pale,22);
 for(let i=0;i<6;i++){
  s+=dot(X[i],149,i%5?mint:sky,10)+text(X[i],188,node[i],i%5?mint:sky,25);
  if(i%5&&show&&(!has(id,'numerator weights')||i===1)){
   const y=199+49*i,c=[sky,mint,gold,pink][i-1],w=X[5]-X[i];
   s+=line(X[i],197,X[i],y,dim,2,'stroke-dasharray="4 8"')+line(X[i],y,X[i]+w*lerp(t,.45*(i-1)),y,c,6)
     +text(X[i]-14,y+8,id==='numerator'?'dA':node[i]+' · '+d[i-1]+' m',c,24,'end');
  }
 }
 return s+(show?line(680,197,680,402,dim,3):arrow(30,283,680,283,gold,t)+text(360,347,id==='total'?'223 m':'ℓ = OA + AB + BC + CD + DO',gold,27));
}
function power(t,id){
 const ix='ABCD'.indexOf(id.at(-1)),[P,Q]=[[106,108.14163],[44.02873,30.73224],[22.995,-11.13699],[21.33333,16]][ix];
 const k=Math.min(340/P,226/Math.abs(Q)),x=69,y=Q>0?345:79,u=x+k*P,v=y-k*Q,done=id.startsWith('value');
 return line(x,42,x,384,dim,3)+line(x,y,630,y,dim,3)
  +arrow(x,y,u,y,sky,t)+arrow(u,y,u,v,pink,t,.55)+arrow(x,y,u,v,mint,t,1.1)
  +text((x+u)/2,y+(Q>0?42:-23),done?'P = '+P.toFixed(3):'P',sky,26)
  +text(u+16,(y+v)/2,done?'Q = '+Q.toFixed(3):Q>0?'Q > 0':'Q &lt; 0',pink,26,'start')
  +text((x+u)/2-26,(y+v)/2+(Q>0?-18:38),'S'+id.at(-1),mint,29)
  +text(356,Q>0?49:389,Q>0?'השראי · זווית חיובית':'קיבולי · זווית שלילית',pale,28);
}
function profile(t,id){
 const result=has(id,'test check back'),labels=[400,392.7763,393.2694,395.8357,399.0597,400];
 let s=text(360,37,result?'מתח לאורך הטבעת בוולט':'המתח יורד משני הצדדים',pale,27);
 for(let i=0;i<6;i++){
  const x=65+i*118,y=91+(400-labels[i])*33;
  s+=dot(x,y,i===1?gold:pale,8)+text(x,395,node[i],i===1?gold:pale,27);
  if(result)s+=text(x,i===0||i===5?y-18:y+36,labels[i].toFixed(2),pale,22);
  if(i<5){
   const next=91+(400-labels[i+1])*33;
   s+=i?arrow(x+118,next,x,y,mint,t,(4-i)*.6,5):arrow(x,y,x+118,next,sky,t,0,5);
  }
 }
 return s;
}
function allowance(t,id){
 const show=has(id,'varV varPct left top denom times num sub area choose larger verified combine test check'),done=has(id,'verified combine test check');
 const part=1.45469257547/8,active=done?5.76900136/8:1-part;
 return text(360,65,'מפל המתח המותר',pale,28)+text(360,121,'2% · 8 V',gold,33)
  +box(38,171,644,71,'#183347',gold)+box(40,173,640*(show?part:.18)*lerp(t),67,pink,'none',3)
  +box(40+640*(show?part:.18),173,640*(show?active:.82)*lerp(t,.65),67,sky,'none',3)
  +text(356,310,show?'ΔUᵣ = 1.45469 V':'ΔUᵣ · QX / U',pink,28)
  +text(356,374,done?'ΔUₐ = 5.769 V':has(id,'left top denom times num sub area choose larger')?'ΔUₐ ≤ 6.54531 V':'ΔUₐ · PR / U',sky,28);
}
function heating(t,id){
 if(id==='square'||id==='joule')return bars([['I',1,'× ΔP',sky],['2I',4,'× ΔP',gold],['3I',9,'× ΔP',pink]],t);
 return [0,1,2].map(i=>{
  const y=91+118*i,c=[sky,mint,gold][i];
  return text(56,y+9,'L'+(i+1),pale,26)+flow('M100 '+y+'H495',t,c)+text(596,y+9,'I² · R',c,29)
   +[0,1,2,3].map(j=>path('M'+(165+j*87)+' '+(y-16)+' q-19 -10 0 -21 t0 -21',pink,3,'opacity="'+(.6+.3*Math.sin(3*t+j))+'"')).join('');
 }).join('');
}
const art={channel,network,opened,power,profile,allowance,heating,
 setup:t=>keys(t,['MODE  →  2  ·  CMPLX','DEG','a + bi'],'j = i'),
 subtr:t=>keys(t,['Ans − (106 + 108.14163049 i)','SHIFT  →  2  →  4',' = '],'SAB'),
 amps:t=>bars(names.map((n,i)=>[n,[193.9373,29.5927,101.4156,118.1173,156.3281][i],'A',i?sky:mint]),t),
 watts:t=>bars(names.map((n,i)=>[n,[2567.97,49.83,500.07,649.48,252.81][i],'W',i?sky:pink]),t)
};
export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=build(7,regions,String.raw`
0|intro|channel|ring|||זרימה בצינור|מתחילים במסלול יחיד. נבדוק מה משתנה כשיש יותר מדרך אחת אל הצרכן.
17|grid|network|ring|||ומה קורה ברשת חשמל?|הקו נסגר לטבעת. אפשר להגיע לכל אחת מארבע הנקודות משני צדי המקור.
29.5|twoWays|network|O|||איך מקור אחד מזין משני כיוונים?|שני החצים יוצאים מאותה נקודה. נבדוק בהמשך איפה נפגשים שני מסלולי ההזנה.
37.6|one|scan|O|||מקור תלת־מופעי אחד|מאתרים את המקור בחלק העליון של האיור.
44|two|channel|ring|||שני נתיבים בו־זמנית|בשני נתיבים נפרדים אפשר להזין את אותו יעד משני הכיוונים.
57.4|fork|network|ring|||רשת טבעתית|הפיצול מתרחש במקור. כיוון ההספק בכל קטע תלוי במרחקים ובעומסים.
72.5|paper|scan|title|||מה״ט 97162 · שאלה 7|קיץ 2024 מועד ב׳ רפורמה. נפתור את שלושת הסעיפים לפי איור 7.
84|exam|scan|ring|||קיץ 2024 מועד ב׳ רפורמה · 97162|זהו איור 7 במבחן במערכות הספק ומתקני חשמל. שימו לב לשני הקווים היוצאים מהמקור.
97|plan|scan|ring|||מתחילים באיור|נחשב את הספקי הקטעים, נבחר חתך אחיד ונבדוק את ההפסדים.
106.3|book|network|a|||נוסחאון מה״ט · פברואר 2026|עמוד 6 להספקים, עמוד 8 לחלוקת ההזנה, עמודים 6–7 למפל ועמוד 9 להפסדים.
115|location|scan|ring|||הבהרה · מיקום האיור|בגרסת המאגר איור 7 מופיע בעמוד 8 של השאלון עם שלושת הסעיפים.
125.5|origin|scan|O|||נסמן את המקור באות O|האות היא סימון עזר לצורך החישוב.
131.6|loads|network|ring|||ארבעה צרכנים|מתקדמים מהמקור שמאלה אל A, ממשיכים אל B ואל C, ועולים דרך D חזרה למקור.
143|oa|network|OA|\ell_{OA}=66\,\mathrm m||הקטע הראשון|אורכו של המוליך מהמקור אל A הוא 66 מטר.
149|ab|network|AB|\ell_{AB}=55\,\mathrm m||מ־A אל B|רושמים את האורך במטרים.
151.6|bc|network|BC|\ell_{BC}=47\,\mathrm m||מ־B אל C|הקטע שבין שני הצרכנים התחתונים.
154.3|cd|network|CD|\ell_{CD}=45\,\mathrm m||מ־C אל D|עולים בצד ימין של הטבעת.
157.8|do|network|DO|\ell_{DO}=10\,\mathrm m||סגירת הטבעת|חוזרים למקור דרך הקטע הקצר ביותר.
166.2|supply|scan|volt|U_n=0.4\,\mathrm{kV}=400\,\mathrm V||המתח השלוב|נשתמש בקילו־וולט עם קילו־וולט־אמפר ובוולט עם ואט.
170.7|x|scan|react|X_0=0.1\,\Omega/\mathrm{km}||היגב ליחידת אורך|האורכים באיור נתונים במטרים. בהמשך נמיר את היחידות.
175|copper|scan|rho|\rho=\dfrac1{58}\,\dfrac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}||נחושת · הנתון בשאלה קובע|מציבים 1 חלקי 58, גם כשערך הייחוס בעמוד 6 בנוסחאון שונה.
184.1|mode|setup|a|||הכנת המחשבון|בוחרים מצב מספרים מרוכבים.
197.5|degree|setup|a|||מצב מעלות|מוודאים שהזוויות במעלות לפני הקלדת הקוסינוס ההפוך.
201|imag|setup|a|j^2=i^2=-1||היחידה המדומה|האות j בחישוב החשמלי והאות i במחשבון מייצגות אותה יחידה מדומה.
206.6|rect|setup|a|\bar S=P+jQ||צורה מלבנית לחיבור ולחיסור|שומרים את מלוא הדיוק בתוצאות הביניים.
215|a|scan|a|||סעיף א׳ · הספק בכל קטע|צריך למצוא חמישה הספקים מרוכבים, כולל הסימנים שלהם.
221|ref|network|ring|||בוחרים חץ ייחוס קבוע|מתחילים מהמקור ומגדירים חיובי לפי סדר ההתקדמות.
227|dir|network|ring|O\to A\to B\to C\to D\to O||סדר הקטעים|גם אם ההספק בפועל יזרום בכיוון הפוך נשמור על כיוון הייחוס בחישובים.
233|choice|network|AB|||מה אם כיוון החץ שגוי?|את החץ בוחרים. החישוב יגלה לנו את הכיוון הפיזי.
243.5|convention|network|AB|\bar S_{BA}=-\bar S_{AB}||משמעות הסימן השלילי|לכל רכיב בודקים את הסימן בנפרד. היפוך הייחוס הופך את שני הסימנים כשמזניחים הפסדים.
252.7|uniform|scan|ring|\bar S=P+jQ||ממירים את העומסים לצורה משותפת|הנתון הראשון בכל צרכן שונה. נזהה מה ידוע ומה צריך להשלים.
263|complex|network|ring|\bar S=P+jQ|6|הספק פעיל ועיוור|החלק הממשי הוא ההספק הפעיל. החלק המדומה מייצג את ההספק העיוור.
270|phase|scan|volt|U_{ph}=\dfrac{400}{\sqrt3}\,\mathrm V|3|מתח שלוב ומתח מופע|בחישוב תלת־מופעי סימטרי עובדים כאן עם המתח השלוב.
275|dataA|scan|A|P_A=106\,\mathrm{kW},\quad\cos\varphi_A=0.7||צרכן A · נתון הספק פעיל|העומס השראי ולכן ההספק העיוור חיובי.
283.9|angleA|power|A|\varphi_A=\cos^{-1}(0.7)\approx45.573^\circ|6|מוצאים את הזווית|במחשבון במעלות מקישים שיפט ואז קוסינוס.
288|calcA|power|A|0:1|6|מחלקים במקדם ההספק|מקבלים את גודל ההספק המדומה בזווית שמצאנו.
296|reactA|power|A|Q_A=\dfrac{106}{0.7}\sin(\cos^{-1}0.7)|6|מוצאים את הגובה במשולש|מכפילים את היתר בסינוס הזווית כדי לקבל את הרכיב העיוור.
301.6|valueA|power|A|\bar S_A=(106+j108.142)\,\mathrm{kVA}|6|תיקון לקריינות · הערך ב־A|הרכיב העיוור הוא 108.14163 קילו־ואר. שומרים אותו במלואו להמשך החישוב.
308.7|dataB|scan|B|I_B=77.5\,\mathrm A,\quad\cos\varphi_B=0.82||צרכן B · נתון זרם|העומס השראי. המתח השלוב הוא 0.4 קילו־וולט.
314.7|calcB|power|B|2:3|20|המרת זרם להספק|דיוק בהפניה לקריינות · הקשר בין מתחי הקו והמופע בעמ׳ 3. קשר הזרם לגודל ההספק התלת־מופעי מופיע גם בעמ׳ 20.
323.2|valueB|power|B|\bar S_B=(44.029+j30.732)\,\mathrm{kVA}|20|הבהרת יחידות · הספק מרוכב|הרכיבים נמדדים בקילוואט ובקילו־ואר. יחידת המספר המרוכב היא קילו־וולט־אמפר.
331.2|dataC|scan|C|\lvert S_C\rvert=25.55\,\mathrm{kVA},\quad\cos\varphi_C=0.9||תיקון לקריינות · יחידת הנתון ב־C|המספר 25.55 הוא גודל ההספק המדומה בקילו־וולט־אמפר.
340.2|angleC|power|C|4:5|6|המילה הקובעת היא ״קיבולי״|מכניסים מינוס לפני הקוסינוס ההפוך. הזווית נמצאת מתחת לציר הפעיל.
352.1|signC|power|C|\varphi_C=-\cos^{-1}(0.9)\approx-25.842^\circ|6|צריכת הספק פעיל והחזרת הספק עיוור|הבסיס מצביע ימינה והגובה כלפי מטה.
362.1|valueC|power|C|\bar S_C=(22.995-j11.137)\,\mathrm{kVA}|6|דיוק בתוצאה של C|במחשבון מתקבל 22.995 קילוואט ורכיב עיוור שלילי בגודל 11.13699 קילו־ואר.
373.4|dataD|scan|D|Q_D=16\,\mathrm{kvar},\quad\cos\varphi_D=0.8||צרכן D · נתון הספק עיוור|נתונים הגובה ומקדם ההספק של המשולש.
378|calcD|power|D|6|6|מחלצים את הרכיב הפעיל|הטנגנס שווה לגובה חלקי הבסיס. מחלקים את ההספק העיוור בטנגנס.
384|substD|power|D|6:7|6|מציבים את מקדם ההספק|סוגרים את הסוגריים של הקוסינוס ההפוך ואחריהם את הסוגריים של הטנגנס.
389.4|valueD|power|D|\bar S_D=(21.333+j16)\,\mathrm{kVA}|6|מחזירים את הרכיב העיוור|ההספק הפעיל הוא כ־21.333 קילוואט. כעת כל ארבעת העומסים באותה צורה.
399.1|open|opened|O|U_1=U_2=400\,\mathrm V|8|פותחים את הטבעת על הנייר|שני הקצוות מייצגים את אותו מקור. הפריסה סכמטית והאורכים במטרים.
406|original|opened|ring|\bar S=\sqrt3\,U_n\bar I^*|8|עמוד 8 · הזנה משני קצוות|בנוסחאון שלושה עומסים. נמשיך את אותו דפוס גם לעומס הרביעי, תחת הנחת מתח אחיד.
417.9|four|opened|ring|8|8|התאמה לארבעה צרכנים|אותם משקלי אורך ממשיים חלים גם על ההספקים. בחלוקת העומסים מזניחים הפסדים.
422.4|zero|opened|O|I_0=\dfrac{400-400}{\sqrt3\,Z_\Sigma}|8|מהו הזרם המשלים?|הוא נובע מהפרש מתחי המקורות. בשני הקצוות אותו מתח וגם אותה זווית.
438.2|equal|opened|O|U_1=U_2\Rightarrow I_0=0\,\mathrm A|8|אין הפרש בין הקצוות|הזרם המשלים מתאפס. זרמי העומס עדיין קיימים.
447.7|lengths|network|ring|\ell_\Sigma=66+55+47+45+10||מחברים את כל אורכי הטבעת|המכנה כולל את חמשת הקטעים, כל אחד פעם אחת.
453.1|total|opened|ring|\ell_\Sigma=223\,\mathrm m||אורך כולל|נחלק באורך הזה את כל המונה.
456.6|numerator|opened|ring|8|8|מה נכנס למונה?|לכל עומס מכפילים את הספקו במרחק ממנו עד הקצה הנגדי.
464.3|weights|opened|OA|d_A=55+47+45+10=157\,\mathrm m|8|למה מתחילים מהקצה הרחוק?|במקום הקרוב לצד שמאל התרומה משמאל גדולה. לכן המשקל של A הוא המרחק עד המקור הימני.
471.6|factor|opened|ring|8|8|ארבעת משקלי המרחק|ל־B מחברים 47, 45 ו־10 מטר. ל־C נשארו 45 ו־10. מ־D נותרו 10 מטר בלבד.
481.5|add|opened|ring|9|8|מקלידים את כל המונה בסוגריים|כל הספק מרוכב נמצא בזוג סוגריים משלו, כולל הסימן השלילי של הרכיב העיוור ב־C.
487.2|divide|opened|ring|9|8|מחלקים את הסכום ב־223|מסיימים את כל המכפלות והחיבורים לפני החלוקה.
491.3|oaStart|network|OA|8|8|הספק הקטע הראשון|זה ההספק שמספק המקור מהקצה השמאלי של הפריסה.
495.4|ansOA|network|OA|\bar S_{OA}\simeq(101.395+j88.163)\,\mathrm{kVA}|8|זרימה מהמקור אל A|שני הרכיבים חיוביים. שומרים את הערך המלא בזיכרון המחשבון.
506.1|balance|network|A|\bar S_{\rm in}=\bar S_{\rm load}+\bar S_{\rm out}||מאזן הספקים בצומת|מחסרים מההספק הנכנס את הצריכה המקומית לפי כיוון הייחוס שבחרנו.
511.5|ans|subtr|AB|10||ממשיכים עם התוצאה האחרונה|בכל צומת משתמשים במקש התוצאה הקודמת ומחסרים את העומס המקומי בסוגריים.
516.7|diff|subtr|A|11||מוצאים מה נותר אחרי A|מחסרים בנפרד את הרכיב הפעיל ואת הרכיב העיוור.
527.4|ansAB|network|AB|\bar S_{AB}\simeq(-4.605-j19.978)\,\mathrm{kVA}||דיוק בתוצאה · שני הרכיבים שליליים|הרכיב העיוור המלא הוא מינוס 19.97844 קילו־ואר. לא מעגלים אותו לפני החיסור הבא.
535|reversed|network|AB|\bar S_{BA}=-\bar S_{AB}||מה מייצג הסימן השלילי?|הכיוון של שני רכיבי ההספק הפוך לחץ הייחוס שהגדרנו.
541|real|network|AB|\bar S_{BA}\simeq(4.605+j19.978)\,\mathrm{kVA}||ההספק מגיע מ־B ל־A|ההזנה מהצד הזה משלימה את מה שלא הגיע ישירות מהמקור.
547|both|network|A|\bar S_{OA}+\bar S_{BA}=\bar S_A||שני מסלולים מזינים את A|כעת רואים את המשמעות של שני החצים המתכנסים.
550.7|ansBC|network|BC|\begin{gathered}\bar S_{BC}=\bar S_{AB}-\bar S_B\\\simeq(-48.634-j50.711)\,\mathrm{kVA}\end{gathered}||מחסרים את B|ממשיכים מהתוצאה השלילית בכיוון החישוב המקורי.
557|ansCD|network|CD|\begin{gathered}\bar S_{CD}=\bar S_{BC}-\bar S_C\\\simeq(-71.629-j39.574)\,\mathrm{kVA}\end{gathered}||מחסרים את C|חיסור של הרכיב העיוור השלילי מגדיל את ערך הרכיב העיוור לעומת הקטע הקודם.
561.4|ansDO|network|DO|\begin{gathered}\bar S_{DO}=\bar S_{CD}-\bar S_D\\\simeq(-92.962-j55.574)\,\mathrm{kVA}\end{gathered}||הקטע האחרון|בסימון ההפוך מקבלים את ההספק שיוצא בפועל מהמקור אל D.
566.7|proof|network|O|\bar S_{OD}=-\bar S_{DO}||ביקורת חישוב|כדי לחבר את שתי ההזנות בוחרים בשתיהן חיובי החוצה מהמקור.
574|sum|network|O|\bar S_{OA}+\bar S_{OD}=\bar S_A+\bar S_B+\bar S_C+\bar S_D||סוכמים משני צדי המקור|מול הסכום הזה מציבים את סכום ארבעת העומסים.
581.3|totals|network|ring|\bar S_\Sigma\simeq(194.357+j143.737)\,\mathrm{kVA}||בדיקה · הסכומים תואמים|ההשוואה נעשית במודל ללא הפסדי הקו. את הפסדי החום נחשב בנפרד בסעיף ג׳.
589.5|meet|network|A|\bar S_{OA}+\bar S_{BA}=\bar S_A||נקודת המפגש|המסלול הישיר והמסלול דרך D, דרך C ודרך B מסתיימים ב־A.
597.7|b|scan|b|\Delta U_{\max\%}=2\%||סעיף ב׳ · חתך מסחרי אחיד|בתרגיל הזה מגבלת החתך היא מפל המתח בלבד.
605.1|routes|network|A|||מחפשים את המתח הנמוך|בכל קטע שני הרכיבים של ההספק זורמים לעבר נקודת המפגש.
613.4|low|profile|A|\Delta U=\Delta U_a+\Delta U_r|7|המתח יורד בשני המסלולים|בכל אחד משני הנתיבים רכיבי המפל חיוביים. המתח המזערי מתקבל ב־A.
625|short|network|OA|\ell_{OA}=66\,\mathrm m||בוחרים בדרך הקצרה|בין אותן שתי נקודות נקבל אותו מפל. נוח לחשב לפי קטע יחיד.
633.9|drop|network|OA|\Delta U=\sqrt3 I(R_L\cos\varphi+X_L\sin\varphi)|6|מתחילים מהנוסחה התלת־מופעית|המפל מורכב מתרומת ההתנגדות ומתרומת ההיגב.
642.1|parts|allowance|OA|\Delta U=\Delta U_a+\Delta U_r|7|עמוד 7 · שורת הספקי קטעים|במקום הזרם והזווית מציבים את ההספקים הפעיל והעיוור של הקטע.
650.1|units|scan|OA|\begin{gathered}P_{OA}=101394.57\,\mathrm W\\Q_{OA}=88163.19\,\mathrm{var}\end{gathered}||ממירים קילו ליחידות בסיס|מכפילים באלף את שני הרכיבים של ההספק שחישבנו בקטע הראשון.
656.7|scale|scan|react|X_{OA}=0.1\cdot\frac{66}{1000}=0.0066\,\Omega|7|מדוע מחלקים באלף?|ההיגב נתון לקילומטר. 66 מטר הם 0.066 קילומטר.
665.1|limit|allowance|limit|\Delta U_{\max}=\frac{2}{100}\cdot400=8\,\mathrm V|6|מפל מרבי מותר|שני אחוזים מ־400 וולט נותנים את הגבול לשני הרכיבים יחד.
670|reactive|allowance|OA|\Delta U_r=\dfrac{0.1\cdot88163.19\cdot66}{1000\cdot400}|7|מתחילים במפל ההיגבי|ההיגב ליחידת אורך נתון. בחישוב הזה הוא נשאר קבוע כשמשנים חתך.
679.5|resistive|allowance|rho|12|7|שטח החתך משפיע על ההתנגדות|נסמן את שטח החתך באות F. כך נבדיל בינו לבין הצומת A.
687.1|varV|allowance|OA|\Delta U_r\simeq1.45469\,\mathrm V|7|המפל ההיגבי בוולט|את הערך הזה נשאיר במחשבון ונמיר לאחוזים.
691.4|varPct|allowance|limit|\Delta U_{r\%}=\dfrac{1.45469}{400}\cdot100\simeq0.36367\%|6|המפל ההיגבי באחוזים|נחסר אותו מהמפל המותר באותן יחידות.
695.4|left|allowance|limit|\Delta U_{a\%}=2-0.363673\simeq1.636327\%|6|דיוק לקריינות · המפל שנותר|המספר 1.63 בהקלטה קטום. משתמשים בערך המלא במכנה כדי לקבל את החתך הנכון.
702|top|allowance|rho|F=\dfrac{100\rho}{\Delta U_{a\%}U_n^2}\sum_{i=1}^nP_i\ell_i|7|שטח חתך אחיד ברשת תלת־מופעית|במונה מציבים מאה כפול ההתנגדות הסגולית הנתונה.
713|denom|allowance|limit|F=\dfrac{100\cdot(1/58)}{1.636327\cdot400^2}\sum_{i=1}^nP_i\ell_i|7|המכנה באחוזים|מקלידים את ערך האחוז שנותר ואת ריבוע המתח השלוב.
720.1|times|allowance|OA|F=\dfrac{100\cdot(1/58)}{1.636327\cdot400^2}(101394.57\cdot66)|7|כופלים במומנט ההספק הפעיל|רק הקטע הראשון משתתף בסכום כי בחרנו בדרך הישירה.
727.7|num|allowance|OA|13:14|7|אותה הצבה ביחידות וולט|הפתרון המשותף מציג את אותו חישוב עם שמונה וולט במקום שני אחוזים.
731.6|area|allowance|b|F_{\min}\simeq44.0698\,\mathrm{mm}^2|7|החתך המזערי המחושב|כדי לעמוד במגבלה בוחרים חתך מסחרי שאינו קטן ממנו.
737.1|choose|network|b|F=50\,\mathrm{mm}^2||חתך אחיד לכל הטבעת|החתך המסחרי הבא הוא 50 ממ״ר לכל חמשת הקטעים.
743|larger|allowance|b|\Delta U_a=\dfrac{101394.57\cdot66}{58\cdot50\cdot400}|7|בדיקה עם החתך שנבחר|הגדלת החתך מקטינה את ההתנגדות ואת המפל הפעיל.
751.6|verified|allowance|OA|\Delta U_a\simeq5.7690\,\mathrm V|7|המפל הפעיל החדש|כעת מצרפים אליו את המפל ההיגבי שכבר מצאנו.
755.3|combine|allowance|OA|15:16|7|סוכמים את הרכיבים|ההתנגדות מחושבת עם 50 ממ״ר. ההיגב הוא עדיין 0.0066 אוהם.
759.2|test|profile|limit|\Delta U_A\simeq7.2237\,\mathrm V|7|המפל בפועל|בנקודה A נותר מתח של כ־392.78 וולט.
763.3|check|profile|limit|\Delta U_{\%}=\dfrac{7.2237}{400}\cdot100\simeq1.81\%|6|המפל עומד בדרישה|קיבלנו פחות משני אחוזים. המספרים בגרף מייצגים מתח בוולט.
768|back|profile|ring|\begin{gathered}\Delta U_{ODCBA}\simeq0.9403+3.2239\\{}+2.5664+0.4931=7.2237\,\mathrm V\end{gathered}|7|בדיקת המסלול הארוך|מחברים את המפלים בדרך מ־O דרך D, דרך C ודרך B עד A. מתקבל אותו ערך.
776.4|c|scan|c|||סעיף ג׳ · כמה הספק הופך לחום?|כעת מחשבים את ההפסד בכל קטע, כולל הקטעים עם הספק שלילי בכיוון הייחוס.
785.4|lookup|network|ring|I=\dfrac{\lvert S\rvert}{\sqrt3 U_n}|20|שני מקורות בנוסחאון|מוציאים את גודל הזרם באמצעות הקשר בעמ׳ 20. נוסחת ההפסדים נמצאת בעמ׳ 9.
793.6|formula|network|OA|I=\dfrac{\sqrt{P^2+Q^2}}{\sqrt3\cdot U_n}|20|מחשבים גודל של מספר מרוכב|מעלים כל רכיב בריבוע, מחברים ומוציאים שורש.
800.6|kv|network|OA|17:18|20|קילו־וולט־אמפר חלקי קילו־וולט|במכנה מציבים שורש שלוש כפול 0.4. המנה באמפר.
806.4|firstI|network|OA|I_{OA}\simeq193.9373\,\mathrm A|20|זרם הקטע הראשון|שומרים את התוצאה בלי לעגל. את הפעולה חוזרים ומבצעים לכל קטע.
811.4|allI|amps|ring|I_i=\dfrac{\sqrt{P_i^2+Q_i^2}}{\sqrt3 U_n}|20|חמשת זרמי הקטעים|כל שורה מייצגת קטע אחד. הזרם בקטע AB הוא הקטן ביותר.
815.3|loss|heating|c|\Delta P_i=3I_i^2R_i=3I_i^2\dfrac{\rho\ell_i}{F}|9|הפסד חום בכל קטע|ההתנגדות היא של מוליך אחד באותו קטע.
822.2|why|heating|c|\Delta P_i=3I_i^2R_i|9|מדוע שלוש ומדוע ריבוע?|מפרידים בין מספר המופעים לבין התלות של החימום בזרם.
828.2|phases|heating|c|\Delta P_i=I_i^2R_i+I_i^2R_i+I_i^2R_i|9|תיקון לקריינות · שלושה מופעים|אלה שלושה מוליכי מופע שונים. בעומס מאוזן ההפסדים שווים ולכן מחברים שלוש תרומות. אין כאן חיבור מוליכים במקביל.
836|square|heating|c|\Delta P_i(2I)=3(2I)^2R_i=4\Delta P_i(I)|9|חוק ג׳אול|בהתנגדות קבועה הכפלת הזרם מגדילה את ההפסד פי ארבעה.
843.3|joule|heating|c|I=\dfrac{\lvert S\rvert}{\sqrt3 U_n}|20|השפעת המתח על ההפסדים|באותו הספק מדומה, הגדלת המתח מקטינה את הזרם ואת הפסדי החימום כשההתנגדות קבועה.
847.8|signHeat|network|AB|(-I)^2R=I^2R|9|כיוון הייחוס אינו משנה את החימום|בהפסד משתמשים בריבוע גודל הזרם. בכל אחד מהקטעים מתקבלת תרומה חיובית.
860.7|sumHeat|heating|c|19|9|מחברים את חמשת ההפסדים|מוציאים לפני הסוגריים את הגורם המשותף לשלושת המופעים ולחתך האחיד.
863.1|sumSub|watts|c|20|9|הצבה · זרמים באמפר ואורכים במטרים|כל זרם בריבוע מוכפל באורך הקטע המתאים.
865.7|answer|watts|c|\Delta P_\Sigma\simeq4020.15\,\mathrm W|9|הפסדי ההספק הפעיל|משתמשים בזרמים המלאים ומעגלים רק את התוצאה הסופית.
870.3|kw|watts|c|\Delta P_\Sigma=\dfrac{4020.15}{1000}\simeq4.020\,\mathrm{kW}|9|ממירים לקילוואט|זהו הספק החימום הכולל של הטבעת לפי מודל השאלה.
874|big|network|OA|\Delta P_{OA}\simeq2567.97\,\mathrm W|9|בקטע OA ההפסד הגדול ביותר|בקטע הזה גם הזרם מרבי וגם האורך הוא הגדול ביותר.
883.4|summary|network|AB|||סיכום · ניסוי בחץ הייחוס|נבחן מה ישתנה אם נסמן מלכתחילה את חץ הייחוס של הקטע AB בכיוון השני.
890|reference|network|AB|\bar S_{AB}\simeq(-4.605-j19.978)\,\mathrm{kVA}||כיוון החישוב המקורי|החצים הכחולים הם חצי הייחוס שבחרנו בתחילת הפתרון.
901.4|same|network|AB|\bar S_{BA}=-\bar S_{AB}\simeq(4.605+j19.978)\,\mathrm{kVA}||המציאות נשארת זהה|שני הסימנים מתהפכים. ההספק ממשיך לעבור מ־B אל A.
909.1|unchanged|watts|AB|\Delta P_{BA}=\Delta P_{AB}\simeq49.83\,\mathrm W|9|גם ההפסד נשאר זהה|גודל הזרם נותר כ־29.59 אמפר. ההפסד מחושב לפי גודל הזרם בריבוע.
917.1|review|network|ring|\bar S=P+jQ|6|דרך עבודה קבועה|מתרגמים כל עומס להספק מרוכב ושומרים על כיוון חיסור עקבי.
931|recap|network|A|\bar S_{OA}+\bar S_{BA}=\bar S_A||שני נתיבים וצרכן אחד|כל מה שנכנס לצומת שווה למה שיוצא ממנה ומגיע לעומס.
946|again|network|ring|||שאלה למחשבה|אם נהפוך את כל חצי הייחוס יחד, אילו תוצאות ישתנו בסימן ואילו יישארו זהות?
955.1|last|watts|c|F=50\,\mathrm{mm}^2,\quad\Delta P\approx4.02\,\mathrm{kW}||זוכרים את ההבחנה|הסימנים תלויים בייחוס. ההפסדים ושטח החתך נשארים זהים.
`,[
 'בקו״א לפי סדר החישוב, OA שווה 101.395 ועוד 88.163i. ביתר הקטעים ההספק זורם חזרה לכיוון A.',
 'חתך אחיד 50 ממ״ר. המפל עד A בשני הנתיבים כ־7.22 וולט, שהם כ־1.81%.',
 'הפסד פעיל כולל כ־4.020 קילוואט. בקטע OA לבדו אובדים כ־2.568 קילוואט.'
],{
 angleC:['מה סימן ההספק העיוור ב־C?','שלילי','חיובי','הצרכן קיבולי והזווית שלו מתחת לציר הממשי.'],
 zero:['אם המתח בשני הקצוות זהה, מה מתאפס?','זרם ההזנה כולו','הזרם המשלים','הפרש המתח אפס. העומסים ממשיכים לקבל זרם.',1],
 factor:['באיזה מרחק משקללים את B לחישוב ההזנה משמאל?','102 מטר','121 מטר','מהנקודה B עד ימין מחברים 47, 45 ו־10 מטרים.'],
 low:['היכן המתח הנמוך ביותר?','ב־D','ב־A','לכיוון A מצטברים מפלים חיוביים משני הצדדים.',1],
 square:['מה יקרה להפסד אם נכפיל את הזרם?','יגדל פי ארבעה','יגדל פי שניים','בהתנגדות קבועה ההפסד יחסי לריבוע הזרם.'],
 reference:['מה ישתנה אם נהפוך את החץ?','החימום','סימני ההספק','הפיכת הייחוס הופכת את סימני שני הרכיבים בלי לשנות את הזרם הפיזי.',1]
},art);

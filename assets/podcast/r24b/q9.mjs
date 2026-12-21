import {build,keys,box,text,line,path,arrow,dot,lerp,sky,pale,pink,mint,gold,dim} from './board.mjs';

// 97162, p. 10. The 820-pixel scan has nonuniform scales. The new plan uses
// the printed measurements (20 × 5 m), rather than distances in scan pixels.
const regions={
 title:[739,9,71,29],given:[37,71,772,84],width:[385,72,420,24],height:[386,72,157,24],
 average:[119,72,268,24],four:[448,101,279,24],eff:[658,127,148,27],u:[133,100,185,25],
 diagram:[53,165,702,301],row:[167,281,527,63],near:[318,281,221,63],far:[111,286,639,57],
 length:[113,165,640,42],half:[109,423,333,41],point:[418,377,54,40],y:[340,204,35,110],
 spacing:[342,299,164,36],left:[111,299,95,36],a:[337,534,469,29],b:[15,567,793,55],
 candle:[270,596,191,23],c:[32,624,777,55],p:[357,653,171,25],escape:[281,625,402,24],
 d:[15,682,792,60],charge:[74,683,170,27],volts:[507,713,182,27],hours:[138,713,124,27]
};
const is=(id,list)=>list.split(' ').includes(id);
const h=3.5, y=2.5, lamps=[2.5,7.5,12.5,17.5];
const geometry=lamps.map(x=>{
 const dx=Math.abs(x-10),d=Math.hypot(dx,y),angle=Math.atan2(d,h);
 return {dx,d,angle,e:400*Math.cos(angle)**3/h**2};
});
const inner=geometry[1],outer=geometry[0],total=2*(inner.e+outer.e);
const dash='stroke-dasharray="7 9"',bg='#122e43';
const lamp=(x,y,c=gold,r=15)=>dot(x,y,c+'38',r+7)+dot(x,y,c,r)+dot(x,y,pale,r*.47);
function beam(x,y,u,v,t,c,delay=0){
 const k=lerp(t,delay,1.05),p=(Math.max(0,t-delay)*.84)%1;
 return line(x,y,x+(u-x)*k,y+(v-y)*k,c,4)+dot(x+(u-x)*p,y+(v-y)*p,pale,5);
}
function rule(x,u,y,label,c,t){
 return line(x,y,u,y,dim,2)+line(x,y,x+(u-x)*lerp(t),y,c,4)
 +line(x,y-9,x,y+9,c,4)+line(u,y-9,u,y+9,c,4)+text((x+u)/2,y+36,label,c,25);
}
// Relative direct illuminance, evaluated at cell centres (not a prediction
// of the maintained mean; the two parts of the paper use different data).
const grid=Array.from({length:100},(_,i)=>{
 const x=i%20+.5,y=Math.floor(i/20)+.5;
 const value=lamps.reduce((s,pos)=>s+400*h/Math.hypot(h,x-pos,y-2.5)**3,0);
 return [60+30*(x-.5),110+30*(y-.5),value];
});
function plan(t,id){
 const onlyNear=is(id,'inside xNear yNear groundN nearPath distanceN'),
 onlyFar=is(id,'outside xFar yFar farPath farLegs distanceF'),
 both=is(id,'rays focus geometry pairs symmetry add sumPairs answerB sameResult sharp pointRecap obstacle'),
 field=is(id,'begin meanQuestion wallQuestion missing twoFacts overview reviewMean micro macro overlap corners powerUse think zoom practical hazard hidden final'),
 em=is(id,'density densityUnits route wattsPer safety areaEm emInput totalEm fourEm verifyEm'),
 split=is(id,'fourEm unitEm verifyEm'), leg=onlyNear||onlyFar;
 let s=box(60,110,600,150,bg,dim,1);
 if(field||em||id==='area'||id==='reverseArea'){
  grid.forEach(([x,y,l],i)=>{
   const fill=field?gold:em?mint:sky;
   s+='<g opacity="'+((field?l/58:.52)*lerp(t,i%20*.071,.65))+'">'+box(x+1,y+1,28,28,fill,'none',2)+'</g>';
  });
 }
 s+=rule(60,660,50,'20 m',sky,t)+line(40,110,40,260,sky,3)+text(31,94,'5 m',sky,23)
 +line(60,185,660,185,dim,2,dash);
 if(split)for(let i=1;i<=3;i++)s+=line(60+i*150,110,60+i*150,260,pale,4,dash);
 for(const [i,pos] of lamps.entries()){
  const x=60+30*pos,near=i===1||i===2,active=onlyNear?near:onlyFar?!near:true;
  const c=em?mint:near?sky:mint;
  if((both||leg)&&active)s+=beam(x,185,360,260,t,c,i*.14);
  if(id!=='area'&&id!=='room')s+=lamp(x,185,active?(both||leg||em?c:gold):dim,9+lerp(t,i*.21)*6);
  if(split)s+=text(x,151,id==='verifyEm'?'25 W':'¼',pale,24);
 }
 if(leg){
  const model=onlyNear?inner:outer,x=360-30*model.dx,c=onlyNear?sky:mint;
  s+=line(x,185,x,260,gold,4,dash)+line(x,260,360,260,c,6)
  +text(x-10,232,'2.5 m',gold,22,'end')+rule(x,360,293,model.dx+' m',c,t);
 }
 if(!em&&!is(id,'area room length lamps reverseArea')){
  s+=dot(360,260,pink,10)+text(387,294,'A',pink,29);
  if(id==='location'||id==='midpoint')s+=rule(60,360,290,'10 m',pink,t);
 }
 if(id==='lamps')s+=rule(285,435,290,'5 m',gold,t);
 if(id==='area'||id==='reverseArea')s+=text(360,322,'20 × 5 = 100 m²',sky,30);
 if(em&&is(id,'densityUnits route wattsPer areaEm emInput'))s+=box(60,110,30,30,'none',gold,3)+text(360,320,'1 m²  ↔  1 W',gold);
 if(field){
  const x=id==='corners'?65:360,Y=id==='corners'?115:id==='overlap'?185:260;
  if(is(id,'corners overlap wallQuestion hazard hidden practical zoom'))s+=dot(x,Y,pink+'55',15+12*(1+Math.sin(t*3)))+dot(x,Y,pink,7);
  s+=text(360,352,'מפת אור ישיר להמחשה',pale,25);
 }
 if(id==='obstacle'||id==='hazard')s+=path('M410 289l21-36 21 36Z',gold,4)+text(431,283,'!',gold,22);
 const foot=em?'חלוקת ההספק בשעת חירום':onlyNear?'שני הגופים הקרובים':onlyFar?'שני הגופים הרחוקים':both?'שני זוגות מאירים את אותה נקודה':'מבט על הפרוזדור';
 return s+text(360,404,foot,em?mint:pale,27);
}

function side(t,id){
 const far=is(id,'angleF flatF inputF farLux sharpLoss'),moving=is(id,'whyCube spread physical distance projection product physics whyGap'),
 model=far?outer:inner, d=moving?outer.d*(.5-.5*Math.cos(Math.min(t,4)*Math.PI/4)):model.d;
 const a=Math.atan2(d,h),x=145,z=79,s=58,X=x+s*d,Y=z+s*h;
 const colored=far?mint:sky;
 let out=line(58,z,675,z,dim,5)+line(58,Y,675,Y,pale,5)+line(x,z,x,Y,sky,4,dash)
 +line(x,Y,X,Y,mint,6)+path('M145 263h19v19',sky,3)
 +text(73,184,'3.5 m',sky,25)+beam(x,z,X,Y,t,gold)+lamp(x,z)+dot(X,Y,pink,9)+text(X+22,Y+9,'A',pink);
 const r=70,A=a*lerp(t,0,.75);
 if(a>.12)out+=path('M145 149 A70 70 0 0 0 '+(x+r*Math.sin(A))+' '+(z+r*Math.cos(A)),pink,4)
   +text(x+115*Math.sin(a/2),z+115*Math.cos(a/2),'α',pink,27);
 if(is(id,'hypotenuse cosRatio raise expand reduce radius exponent'))out+=text((x+X)/2+30,(Y+z)/2-19,'r',gold,29);
 const numeric=is(id,'angleMode tangentN angleN startNear numeratorN powerN squareN keyN firstLux storeNear'),
 phase=numeric||far?d.toFixed(4)+' m':'d';
 out+=text((x+X)/2,Y+43,phase,mint,26);
 const result=is(id,'angleN startNear numeratorN powerN squareN keyN firstLux storeNear angleF flatF inputF farLux sharpLoss');
 if(result)out+=text(508,45,'α = '+(a*180/Math.PI).toFixed(3)+'°',colored,28);
 else out+=text(360,44,'חתך אנכי לאורך הקרן',pale,26);
 if(id==='firstLux'||id==='storeNear'||id==='farLux'||id==='sharpLoss')out+=text(360,398,model.e.toFixed(5)+' lx',colored,31);
 else out+=text(360,396,moving?'אותו גובה, מרחק משתנה':far?'גוף חיצוני אחד':'מהאנך עד לקרן האלכסונית',pale,26);
 return out;
}
function footprint(t){
 const a=1.13*lerp(t,0,3),s=1/Math.cos(a);
 let out=text(360,43,'אותה אלומה על הקיר',pale,29);
 for(const [i,x] of [175,525].entries()){
  const k=i?s:1;
  out+=box(x-163,80,326,253,bg,dim)+
   '<ellipse cx="'+x+'" cy="205" rx="'+65*k+'" ry="65" fill="'+gold+'" opacity="'+(.9/k)+'" stroke="'+gold+'" stroke-width="4"/>'
   +text(x,382,i?'באלכסון':'בניצב',i?mint:gold,26);
 }
 return out;
}
function conversion(t,id){
 const efficiency=is(id,'hardware lampUnit oneWatt compare convert page19 efficacy isolate divideBy etaPower inputPower oneLamp watt answerA precision'),
 split=is(id,'group divideFour each'),
 check=is(id,'back allFlux halfFlux floorFlux meanInput verified');
 const left=is(id,'oneLamp watt answerA precision')?id==='answerA'||id==='precision'?'33.33 W':'P = ?':'1 W',
 right=efficiency?(is(id,'oneLamp watt answerA precision')?'2,500 lm':'75 lm'):'η = 50%';
 if(split){
  let s=text(360,53,'10,000 lm',gold,34);
  for(let i=0;i<4;i++){
   const x=96+176*i;
   s+=arrow(360,78,x,212,gold,t,i*.22,5)+lamp(x,238,gold,22)+text(x,315,id==='each'?'2,500 lm':'Φ₀',sky,26);
  }
  return s+text(360,398,'ארבע נורות זהות',pale,28);
 }
 if(efficiency)return text(360,51,'המרה בנורה אחת',pale,30)+box(17,145,166,96,bg,sky)
  +text(100,204,left,sky,27)+arrow(184,193,289,193,sky,t)+lamp(358,193,gold,51)
  +arrow(420,193,519,193,gold,t,.45)+box(525,145,178,96,bg,gold)+text(614,204,right,gold,26)
  +text(360,330,'75 lm/W',mint,34)+text(360,389,'שטף אור לכל ואט',pale,26);
 let s=text(360,40,check||id==='fluxValue'?'10,000 lm':'שטף האור הנפלט',gold,28)+lamp(360,84)
  +line(60,344,660,344,mint,6)+line(60,94,60,344,dim,4)+line(660,94,660,344,dim,4);
 for(let i=0;i<8;i++){
  const reaches=i>1&&i<6,x=reaches?140+(i-2)*146:i<2?60:660;
  s+=beam(360,84,x,reaches?344:(i%2?235:140),t,reaches?gold:dim,i*.08);
 }
 return s+box(217,204,286,57,bg)+text(360,243,right,mint,30)
  +text(360,400,is(id,'floorFlux meanInput verified')?'5,000 lm':'הרצפה',mint,29);
}
function balance(t,id){
 let s=text(360,50,'איך מציבים את הנצילות?',pale,29);
 for(const [i,k] of [100,1].entries()){
  const y=99+i*132,c=i===0?gold:sky;
  s+=text(100,y+32,k===100?'50%':'0.50',c,27)+box(186,y,472,44,bg,dim)
    +box(186,y,236*lerp(t,i*.8),44,c)+text(414,y+89,'× '+k+' ÷ '+k/2,pale,27);
 }
 return s+text(360,399,is(id,'percent factor')?'אותה נצילות בשני סימונים':'חצי מהשטף מגיע לרצפה',mint,26);
}
function add(t,id){
 const sum=id==='answerB'||id==='sameResult';
 let out=text(360,42,'התרומה לנקודה A מכל גוף',pale,29),x=47;
 for(const [i,m] of geometry.entries()){
  const X=108+i*168,c=i===1||i===2?sky:mint,k=lerp(t,.18*i,.8);
  out+=lamp(X,91,c)+box(X-32,249-117*m.e*k/inner.e,64,117*m.e*k/inner.e,c)+text(X,291,m.e.toFixed(3)+' lx',c,23);
  const w=626*m.e/total;
  out+=box(x,317,w*k,26,c,'none',3);x+=w;
 }
 return out+text(360,407,sum?'Eₐ ≈ 27.07 lx':'2 × E₁ + 2 × E₂',gold,28);
}
function cells(t,id){
 const shared=is(id,'shared source centralP centralI centralValue centralHours centralAnswer'),
 separated=is(id,'individual alternative compareCells'),count=shared||separated?4:1;
 let s=text(360,40,shared?'סוללה משותפת לארבעה גופים':separated?'ארבע סוללות עצמאיות':'סוללה נפרדת לגוף אחד',pale,27);
 for(let i=0;i<count;i++){
  const x=count===1?360:108+i*168;
  s+=lamp(x,104,gold,22)+text(x,71,'25 W',gold,23);
  if(shared)s+=beam(360,247,x,140,t,mint,i*.15);
  else s+=beam(x,247,x,140,t,mint,i*.15);
 }
 for(let i=0;i<(shared?1:count);i++){
  const x=shared||count===1?360:108+i*168;
  const k=1-lerp(t,0,5);
  s+=box(x-58,247,116,65,bg,mint,7)+box(x+58,267,7,25,mint)
  +box(x-51,254,102*k,51,mint,'none',3)+text(x,347,'12 V',mint,25);
 }
 const label=id==='centralAnswer'?'16.67 Ah':is(id,'capacityValue individual alternative compareCells')?'4.17 Ah':is(id,'loss ageing')?'הפסדים והזדקנות':'זמן גיבוי של שעתיים';
 return s+text(360,403,label,pale,28);
}
function energy(t,id){
 const k=lerp(t,0,3.4);
 return text(360,43,'השטח מתחת לגרף הוא האנרגיה',pale,27)+line(103,79,103,321,sky,4)
 +line(103,321,654,321,sky,4)+box(105,137,493*k,182,mint+'60','none',0)
 +line(105,137,598,137,mint,6)+line(598,137,598,321,dim,3,dash)
 +line(105+493*k,137,105+493*k,321,gold,4)+text(65,143,'25 W',sky,23)
 +text(103,355,'0',pale,25)+text(351,355,'1 h',pale,25)+text(598,355,'2 h',pale,25)
 +text(351,239,is(id,'wattHours unitWh compareUnits energyUnits')?'50 Wh':'P × t',pale,33)
 +text(360,405,'גוף אחד בהספק קבוע',mint,26);
}
const pads={
 top:['50 × 100 × 100','÷ ( 1 × 50 )'],'bottom':['50 × 100 × 100','÷ ( 1 × 50 )'],
 large:['500000 ÷ 50'],quotient:['500000 ÷ 50'],watt:['2500 ÷ 75'],
 rootN:['√ ( 2.5² + 2.5² )'],angleMode:['DEG','Ans = 3.535533906'],
 tangentN:['DEG','SHIFT  tan ( Ans ÷ 3.5 )'],
 keyN:['DEG','400 × ( cos ( Ans ) )³','÷ 3.5²'],storeNear:['11.37012478','STO  X'],
 inputF:['DEG','400 × ( cos ( Ans ) )³','÷ 3.5²'],
 goSum:['STO  Y','2 × X + 2 × Y'],divideEm:['100 ÷ 4'],chargeKey:['25 ÷ 12','Ans × 2']
};
const art={plan,side,footprint,conversion,balance,add,cells,energy,pad:(t,id)=>keys(t,pads[id],id==='storeNear'?'X ≈ 11.370125 lx':'= ?')};
export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=build(9,regions,String.raw`
0|intro|plan|diagram|||פרוזדור אחד, שתי דרכים לבדוק את האור|בשאלה 9 נבדוק את כל הרצפה, ואז נתמקד בנקודה אחת ליד הקיר.
13.9|begin|plan|diagram|||האם כל נקודה מוארת באותה מידה?|הצבעים מראים היכן האור הישיר חזק יותר והיכן הוא נחלש.
23.2|meanQuestion|plan|average|E_{\rm av}=50\,\mathrm{lx}||בתרגיל דורשים ממוצע של 50 לוקס|זאת דרישה לכל שטח הפרוזדור יחד.
30.9|wallQuestion|plan|point|E(A)\approx27\,\mathrm{lx}||ליד הקיר מתקבלים כ־27 לוקס|הנקודה הוורודה מייצגת מקום מסוים על הרצפה. בהמשך נחשב את הערך המדויק.
37.6|missing|plan|diagram|||לאן נעלם שאר האור?|שימו לב לאזורים הקרובים לגופי התאורה ולשולי הפרוזדור.
46.1|twoFacts|plan|average||19|ממוצע מול ערך מקומי|הארה ממוצעת מתקבלת מחלוקת השטף שמגיע לרצפה בשטחה. היא אינה מתארת כל מקום בנפרד.
56.8|rays|plan|point||19|עוקבים אחרי האור עד לנקודה|כל אחד מארבעת הגופים תורם להארה ליד הקיר. לכל קרן מסלול משלה.
66|paper|scan|title|||מה״ט · קיץ 2024 מועד ב׳ רפורמה|שאלה 9 בשאלון 97162, עמוד 10. פתרון הסעיפים מתחיל בהבנת השרטוט.
82.7|routine|plan|row|||תאורה רגילה ותאורת חירום|בשגרה מחשבים את ההספק ואת ההארה. בחירום נבדוק גם את קיבולת הסוללה.
94.7|sources|scan|given|||מאיפה מגיע כל נתון?|את המידות, הנצילות והתפוקה האורית נקרא מהשאלון. את הנוסחאות ניקח מהנוסחאון.
103|booklet|conversion|u||18|נוסחאון מה״ט · פברואר 2026|המספר 90624 מודפס בנוסחאון. שאלון הבחינה שלפנינו הוא 97162.
116.2|orient|scan|diagram|||מתחילים מהציור המקורי|זהו מבט מלמעלה. המידות הכתובות קובעות את המרחקים.
128.7|room|plan|width|a=5\,\mathrm m,\quad b=20\,\mathrm m||מלבן במבט על|אורך הפרוזדור 20 מטר ורוחבו 5 מטר. במבט הזה רואים את שתי מידות הרצפה.
138.4|lamps|plan|spacing|n=4||ארבעה גופים על קו האמצע|בין מרכזים סמוכים יש חמישה מטרים. ליד כל קיר קצר נשארים שניים וחצי מטרים.
145.1|location|plan|half|x_A=20/2=10\,\mathrm m||מגיעים לאמצע הקיר הארוך|מהקיר הקצר מודדים עשרה מטרים לאורך הרצפה.
153.7|midpoint|plan|point|||זאת נקודה A|בשרטוט האות A היא שם הנקודה. היא נמצאת על הרצפה לצד הקיר הארוך.
161.8|ceiling|side|height|||בחתך רואים את הגובה|הגופים צמודים לתקרה. הקו הכחול המקווקו יורד מהגוף בניצב עד לרצפה.
171.9|height|side|height|h=3.5\,\mathrm m||הגובה מעל מישור הבדיקה|הנקודה על הרצפה, ולכן מלוא הגובה של 3.5 מטר נכנס לחישוב הנקודתי.
182.5|air|side|point||19|הגובה והמרחק האלכסוני|אורך הקרן גדול מהגובה. בנוסחת ההארה בנקודה נשתמש בגובה ובזווית.
193.5|a|scan|a|||א׳ · מה הספק כל נורה בתאורה הרגילה?|נמצא תחילה את שטף האור הדרוש מארבע הנורות יחד.
201.1|inputs|scan|average|E=50\,\mathrm{lx}||נתון ראשון · דרישת ההארה|ממוצע של 50 לוקס על פני שטח הרצפה.
205.6|percent|balance|u|\eta_{\%}=50,\quad u=\frac{50}{100}=0.50||נצילות התאורה בחלל|מחצית משטף האור המופק מגיעה למשטח הנבדק.
209.3|effData|scan|eff|\eta_E=75\,\mathrm{lm/W}||יעילות אורית של הנורה|הנתון ביחידות לומן לוואט מתאר את הנורה עצמה.
217.6|compare|conversion|given||19|איך מבחינים בין שני נתוני היעילות?|התחילו ביחידות. אחד מתאר אור לכל ואט, והשני מתאר את החלק שמגיע לרצפה.
229.5|hardware|conversion|eff||19|בדיקת הנורה עצמה|מחלקים את השטף שהנורה מפיקה בהספק החשמלי שהיא צורכת.
238.9|oneWatt|conversion|eff|\phi=\eta_E\cdot P=75\cdot1=75\,\mathrm{lm}|19|ואט אחד נותן 75 לומן|זהו השטף ביציאה מהנורה, לפני שבודקים היכן נופל האור.
247.2|space|conversion|u|u=0.5||עוברים מהנורה לחדר|חלק מהאור נבלע בקירות ובתקרה. רק חלקו מגיע למשטח הנבדק.
258.6|util|conversion|u|\phi_{\rm floor}=0.50\cdot\phi_T||כמה מתוך השטף מועיל לנו?|חצי מהשטף הכולל מגיע לרצפה. הקרניים בציור ממחישות את היחס.
269.5|age|conversion|given||18|ומה לגבי אבק והזדקנות?|זהו תפקידו של מקדם ההפחתה. בשאלה אין נתון נוסף על ירידה בתפוקה.
278.7|maintenance|conversion|given|k=1|18|הנחת החישוב · מקדם הפחתה אחד|האות הקטנה k בנוסחאון מסמנת הפחתה. בפתרון המשותף האות הגדולה K מסמנת תפוקה אורית.
286|factor|balance|u|u=\eta_{\%}/100||מה קורה בדרך לרצפה?|אחרי ההמרה של חשמל לאור בודקים את חלק האור שנוצל בחדר.
296.1|fluxLaw|conversion|average||18|עמ׳ 18 · שטף האור הכולל הדרוש|האות היוונית פִי מסמנת שטף אור בלומן. כאן מחשבים את השטף שמפיקים כל הגופים יחד.
308.6|fullFlux|conversion|given||18|קוראים את כל המונה|מכפילים את ההארה המבוקשת בשטח הרצפה וב־100. מיד נבדוק מדוע יש כאן 100 נוסף.
315|denominator|conversion|u||18|במכנה נמצאים שני גורמים|מקדם ההפחתה כפול נצילות התאורה באחוזים.
322.6|area|plan|width|A=20\cdot5=100\,\mathrm{m^2}|18|מחשבים את השטח|ההארה הנדרשת היא 50 לוקס. שטח הפרוזדור הוא 100 מטרים רבועים.
330.4|hundred|balance|u||18|למה כופלים במאה?|המספר 100 שבנוסחה קשור לאחוזים. הוא מופיע גם בחדר ששטחו שונה.
340.7|whole|balance|u|\eta_{\%}=50,\quad u=\frac{50}{100}|18|המספר השלם במכנה הוא 50|כשמציבים את מספר האחוזים השלם, הכפל במאה נשאר במונה.
349.5|fraction|balance|u|u=\frac{50}{100}=0.50|18|הצגה בשבר עשרוני|אם מציבים חצי במכנה אין להכפיל שוב במאה. נמשיך בצורת האחוזים שבנוסחאון.
355.9|equivalence|balance|u|\frac{100}{50}=\frac{1}{0.50}=2|18|שתי הדרכים נותנות אותו יחס|כדי שמחצית מהאור תספיק, צריך להפיק פי שניים מהשטף שמבקשים על הרצפה.
365.3|top|pad|average|\phi=\frac{50\cdot100\cdot100}{1\cdot50}|18|מחשבון · מתחילים במונה|50 לוקס כפול שטח של 100 מטרים רבועים כפול 100 להמרת אחוזים.
374.4|bottom|pad|u|\phi=\frac{50\cdot100\cdot100}{1\cdot50}|18|מחשבון · מקיפים את כל המכנה בסוגריים|מקדם ההפחתה הוא 1 והנצילות היא 50 באחוזים.
383.7|large|pad|u|\phi=\frac{500{,}000}{1\cdot50}|18|בודקים את המכפלה במונה|חצי מיליון הוא ערך ביניים. עדיין נדרשת החלוקה במכנה.
389.1|fluxValue|conversion|average|\phi_T=\frac{50\cdot100\cdot100}{1\cdot50}=10{,}000\,\mathrm{lm}|18|דרושים 10,000 לומן מכל הגופים יחד|זהו השטף ביציאה מארבע הנורות.
400.4|group|conversion|four||18|מחלקים את המשימה בין ארבע נורות|הנורות זהות ולכן כל אחת מספקת רבע מהשטף הכולל.
406.1|divideFour|conversion|four|\phi_0=\frac{\phi_T}{n}=\frac{10{,}000}{4}|18|מבודדים את שטף הנורה|מחלקים את שני האגפים במספר הגופים.
411.3|each|conversion|four|\phi_0=\frac{10{,}000}{4}=2{,}500\,\mathrm{lm}|18|כל נורה מפיקה 2,500 לומן|עדיין צריך להפוך את השטף להספק חשמלי.
417.2|convert|conversion|eff||19|מלומן לוואט|הנתון שמקשר בין השטף להספק הוא היעילות האורית.
424.2|page19|conversion|eff||19|עמ׳ 19 · נצילות אורית|קוראים את הנוסחה שמקשרת בין שטף האור ובין ההספק החשמלי.
432.2|efficacy|conversion|eff||19|השטף במונה, ההספק במכנה|ההספק הוא הנעלם. נהפוך את הקשר בהדרגה.
441.4|isolate|conversion|eff|\eta_E\cdot P=\phi_0|19|כופלים את שני האגפים בהספק|המכנה מתבטל. הסימון פִי אפס מתייחס לנורה יחידה.
447.7|etaPower|conversion|eff|P=\frac{\phi_0}{\eta_E}|19|מחלקים ביעילות האורית|נשאר הספק אחד בצד שמאל. בצד ימין שטף הנורה חלקי יעילותה.
456.7|oneLamp|conversion|eff|P=\frac{2{,}500}{75}|19|מציבים את שטף הנורה ואת היעילות|לומן חלקי לומן לוואט נותן ואט.
468.6|watt|pad|a|P=\frac{2{,}500}{75}|19|מחשבון · מחלקים ב־75|אפשר לבדוק גם בהצבה המשולבת בפתרון המלא.
473.65|answerA|conversion|a|P=\frac{2{,}500}{75}\approx33.33\,\mathrm W|19|תשובה א׳ · כ־33.33 ואט לנורה|זו התוצאה לכל אחת מארבע הנורות.
481.3|precision|conversion|a|P=\frac{100}{3}\,\mathrm W|19|שומרים את ספרות הביניים|שומרים את הערך המלא במחשבון. מעגלים רק בתשובה.
490.2|bankPower|conversion|a|0:1|18|בדיקה מול דרך הפתרון המשותפת|בפתרון השטח מסומן S, הנצילות העשרונית מסומנת u והיעילות האורית מסומנת K. גורם ההפחתה הוא 1.
500.2|allFlux|conversion|four|\phi_T=4\cdot2{,}500=10{,}000\,\mathrm{lm}|18|מתחילים מהנורות וחוזרים לרצפה|מחזירים לחישוב את כל ארבע הנורות.
506|halfFlux|conversion|u|\phi_{\rm floor}=10{,}000\cdot\frac{50}{100}|18|מיישמים את הנצילות פעם אחת|מחצית מהשטף הכולל מגיעה לרצפה.
510.3|floorFlux|conversion|u|\phi_{\rm floor}=5{,}000\,\mathrm{lm}|18|לרצפה מגיעים 5,000 לומן|בשלב הבא נחלק בשטח הרצפה.
515.8|reverseArea|plan|width|E_{\rm av}=\frac{5{,}000}{20\cdot5}|19|מחלקים בשטח של 100 מטרים רבועים|כל לומן למטר רבוע הוא לוקס אחד.
522|verified|conversion|average|E_{\rm av}=\frac{5{,}000}{100}=50\,\mathrm{lx}|19|חזרנו ל־50 לוקס|הממוצע תואם לדרישה שבשאלה.
536.6|b|scan|b|||ב׳ · מה ההארה בנקודה A?|עוברים מממוצע על שטח לחישוב נקודתי על הרצפה.
543.1|intensity|scan|candle|I_\alpha=400\,\mathrm{cd}||עוצמת האור נתונה בקנדלה|לפי עקומת הפיזור החצי־מעגלית בתרגיל נשתמש באותה עוצמה לכיוונים הנבדקים.
549.3|focus|plan|point||19|שומרים על נקודת בדיקה אחת|לא מחלקים שוב בשטח הפרוזדור. מחשבים את האור הישיר מכל גוף שמגיע לנקודה.
556.6|geometry|plan|row||19|מחשבים כל מסלול בנפרד|התוצאה תלויה בכיוון הפגיעה ובמרחק מהגוף.
565.3|pointLaw|side|b||19|עמ׳ 19 · הארה בנקודה על משטח אופקי|האות P בנוסחאון מתארת את הנקודה. בשאלה שלנו זו נקודה A.
574.5|pointRead|side|candle||19|קוראים את המונה|עוצמת האור בכיוון הנקודה כפול הקוסינוס של זווית הקרן בחזקה שלישית.
584.1|cosine|side|point||19|רק הקוסינוס עולה בשלישית|סוגרים את הסוגריים של הקוסינוס לפני שמעלים בחזקה.
589.4|square|side|height||19|במכנה מציבים את הגובה בריבוע|הגובה האנכי הוא 3.5 מטר. אין להחליפו כאן באורך הקרן האלכסונית.
594.9|order|side|height|E_P=\frac{400\cdot(\cos\alpha)^3}{3.5^2}|19|הפרדה בין החזקות|החזקה 3 פועלת על תוצאת הקוסינוס בלבד. החזקה 2 פועלת על הגובה בלבד.
601.6|whyCube|side|b||19|מדוע מופיע קוסינוס בשלישית?|נשווה קרן אנכית לקרן אלכסונית באותו גובה התקנה.
608.3|spread|side|height|r=\frac{h}{\cos\alpha}|19|חלק ראשון · המרחק גדל|אורך הקרן מסומן כאן באות r. כאשר הזווית מהאנך גדלה גם אורך הקרן גדל.
620.4|physical|side|point||19|שתי השפעות פועלות יחד|בנוסף לשינוי במרחק, צריך לבדוק באיזו זווית פוגעת הקרן ברצפה.
627.1|distance|side|height|\frac{1}{r^2}=\frac{(\cos\alpha)^2}{h^2}|19|המרחק בריבוע נותן שני גורמי קוסינוס|מחליפים את אורך הקרן בגובה חלקי הקוסינוס ומעלים בריבוע.
637.6|projection|side|point|E_P=\frac{I_\alpha\cdot\cos\alpha}{r^2}|19|חלק שני · זווית הפגיעה|לפי חוק הקוסינוס של למברט אותה אלומה מתפזרת על שטח גדול יותר כשהיא פוגעת באלכסון.
647.6|ellipse|footprint|b||19|הכתם מתרחב|משמאל האלומה ניצבת למשטח. מימין היא פוגעת בשיפוע ולכן השטף מתפרס על שטח גדול יותר.
653.6|flashlight|footprint|b||19|ניסוי מחשבתי עם פנס|מטים את הפנס. הכתם מתארך וההארה של כל חלק בשטח קטנה.
661.7|product|side|b|E_P=\frac{I_\alpha\cdot(\cos\alpha)^2\cdot\cos\alpha}{h^2}|19|כעת רואים את שלושת גורמי הקוסינוס|שניים נובעים מהמרחק ואחד מזווית הפגיעה. יחד הם נותנים חזקה שלישית.
672.3|layout|scan|diagram|||חוזרים למבט העליון|כדי למצוא את הזווית צריך לזהות תחילה את ההיטל של כל גוף על הרצפה.
682.2|symmetry|plan|row|||סימטריה סביב אמצע הפרוזדור|המרחקים מימין ומשמאל לנקודה שווים בכל זוג.
688.5|inside|plan|near|||שני גופים פנימיים|שניהם קרובים לנקודה ותורמים אותה הארה.
692.4|outside|plan|far|||שני גופים חיצוניים|הזוג החיצוני רחוק יותר. התרומה של כל גוף בו תהיה קטנה יותר.
700.4|groundN|plan|near|d=\sqrt{x^2+y^2}||פיתגורס במבט על|שני הניצבים נמצאים במישור הרצפה. הגובה ייכנס בשלב הבא.
706.8|xNear|plan|spacing|x_1=\frac{5}{2}=2.5\,\mathrm m||לגוף פנימי · המרחק לאורך|חצי מהמרווח בין שני הגופים האמצעיים הוא 2.5 מטר.
711.7|yNear|plan|y|y=\frac{5}{2}=2.5\,\mathrm m||המרחק לרוחב|כל הגופים על קו האמצע. המרחק מהקו הזה עד לקיר הוא חצי הרוחב.
717.4|xFar|plan|spacing|x_2=2.5+5=7.5\,\mathrm m||לגוף חיצוני · מוסיפים מרווח|מתקדמים עוד חמישה מטרים לאורך הפרוזדור.
724.2|yFar|plan|y|d_2=\sqrt{7.5^2+2.5^2}||בכיוון הרוחב דבר לא השתנה|גם הגוף החיצוני נמצא 2.5 מטר מקו הקיר הארוך.
730.2|alpha|side|point||19|איזו זווית צריך למצוא?|המרחק האופקי מסומן d. בנוסחאון הוא מסומן באות הלטינית הקטנה l.
738.4|hypotenuse|side|height|r=\sqrt{h^2+d^2}|19|מבט מהצד · הקרן היא היתר|הגובה האנכי והמרחק על הרצפה הם ניצבי המשולש.
747.4|vertical|side|height||19|מודדים מהאנך היורד מגוף התאורה|הקשת הוורודה מסמנת את הזווית בין האנך הכחול לקרן הזהובה.
756.9|slant|side|point||19|ממשיכים על הקרן עד לנקודה A|את הזווית קוראים ליד גוף התאורה. הזווית ליד הרצפה משלימה אותה ל־90 מעלות.
761.7|tangent|side|point|\tan\alpha=\frac{d}{h}||משתמשים בטנגנס|הניצב שמול הזווית הוא המרחק האופקי. הניצב שלידה הוא גובה הגוף.
771.2|angleLaw|side|height|\alpha=\tan^{-1}\!\left(\frac{d}{3.5}\right)||מפעילים טנגנס הפוך|המנה שבתוך הסוגריים היא המרחק האופקי במטרים חלקי הגובה במטרים.
778.3|nearPath|plan|near|d_1=\sqrt{x_1^2+y^2}||מחשבים עבור גוף פנימי אחד|שני הניצבים האופקיים שווים כאן. מתחילים במרחק שעל הרצפה.
785|rootN|pad|spacing|d_1=\sqrt{2.5^2+2.5^2}||מחשבון · שורש של כל הסכום|מעלים כל ניצב בריבוע, מחברים ומוציאים שורש.
791.96|distanceN|plan|near|d_1=\sqrt{2.5^2+2.5^2}\approx3.5355\,\mathrm m||המרחק האופקי כ־3.5355 מטר|זוהי הצלע שמול הזווית בחתך האנכי. שומרים את התוצאה המלאה.
796.5|angleMode|pad|height|\alpha_1=\tan^{-1}\!\left(\frac{d_1}{h}\right)||מחשבון · בודקים מצב DEG|את הזווית נרצה לקבל במעלות.
803.4|tangentN|pad|height|\alpha_1=\tan^{-1}\!\left(\frac{\sqrt{2.5^2+2.5^2}}{3.5}\right)||מחשבון · SHIFT ואחריו tan|משתמשים בתוצאה הקודמת שבתוך Ans ומחלקים ב־3.5 בתוך הסוגריים.
811.08|angleN|side|near|\alpha_1\approx45.2894^\circ|19|הזווית של הגוף הקרוב|המרחק האופקי מעט גדול מהגובה, ולכן הזווית מעט גדולה מ־45 מעלות.
815.6|startNear|side|candle||19|חוזרים לנוסחה המקורית|עוצמת האור היא 400 קנדלה והגובה 3.5 מטר.
820.2|numeratorN|side|candle|E_1\approx\frac{400\cdot(\cos45.2894^\circ)^3}{3.5^2}|19|מציבים את הזווית במונה|התצוגה מעוגלת. במחשבון נשתמש בכל ספרות הזווית.
826.1|powerN|side|near|E_1\approx\frac{400\cdot(\cos45.2894^\circ)^3}{3.5^2}|19|סוגרים את הקוסינוס לפני החזקה|עוצמת האור נשארת מחוץ לסוגריים.
831|squareN|side|height|h^2=3.5^2=12.25\,\mathrm{m^2}|19|הגובה בריבוע במכנה|מכניסים את ריבוע הגובה אחרי סימן החילוק.
835.1|keyN|pad|near|E_1=\frac{400\cdot(\cos\alpha_1)^3}{3.5^2}|19|מחשבון · הצבה לגוף קרוב|Ans מחזיק את הזווית במעלות. סוגרים את הקוסינוס, מעלים בשלישית ומחלקים בריבוע הגובה.
846.7|firstLux|side|near|E_1\approx11.370125\,\mathrm{lx}|19|גוף פנימי אחד תורם כ־11.37 לוקס|הזוג הפנימי כולל שני גופים. נכפיל בשתיים רק בסיכום.
853.2|storeNear|pad|near|X\leftarrow E_1|19|מחשבון · שומרים את התוצאה ב־X|זיכרון המחשבון שומר את הערך לפני עיגול. כאן X הוא שם זיכרון, בנפרד מציר המרחק.
859.2|farPath|plan|far|d_2=\sqrt{x_2^2+y^2}||עוברים לגוף חיצוני אחד|אותו גובה, אותה עוצמת אור, מרחק אופקי גדול יותר.
866.8|farLegs|plan|far|d_2=\sqrt{7.5^2+2.5^2}||מחשבון · פיתגורס לזוג החיצוני|מציבים 7.5 מטר לאורך ו־2.5 מטר לרוחב.
874.85|distanceF|plan|far|d_2=\sqrt{7.5^2+2.5^2}\approx7.9057\,\mathrm m||המרחק האופקי כ־7.91 מטר|שומרים את כל הספרות ב־Ans ומפעילים שוב טנגנס הפוך על המנה בגובה.
881.74|angleF|side|far|\alpha_2=\tan^{-1}\!\left(\frac{\sqrt{7.5^2+2.5^2}}{3.5}\right)\approx66.12^\circ|19|הזווית גדלה לכ־66.12 מעלות|הזווית נמדדת מהאנך, לכן זווית גדולה יותר כאן פירושה פגיעה שטוחה יותר ברצפה.
887.6|flatF|side|point|E_2=\frac{400\cdot(\cos\alpha_2)^3}{3.5^2}|19|הקוסינוס קטן יותר|החזקה השלישית מגדילה את ההבדל בין התרומות.
892.5|inputF|pad|far|E_2\approx\frac{400\cdot(\cos66.12^\circ)^3}{3.5^2}|19|מחשבון · הצבה לגוף רחוק|משתמשים בזווית המלאה ששמורה ב־Ans. שוב רק הקוסינוס עולה בשלישית.
903.12|farLux|side|far|E_2\approx2.166263\,\mathrm{lx}|19|גוף חיצוני אחד תורם כ־2.166 לוקס|כדאי לשמור את התוצאה המלאה בזיכרון Y.
907.6|sharpLoss|side|far||19|הסיבה לפער|הקרן ארוכה יותר ופוגעת ברצפה באלכסון חד יותר.
914.3|add|add|row|E(A)=2E_1+2E_2|19|סופרפוזיציה · מחברים את התרומות|שני גופים פנימיים ושניים חיצוניים מאירים את אותה נקודה.
919.1|sumPairs|plan|row|\begin{aligned}E(A)&=\frac{2\cdot400\cdot(\cos\alpha_1)^3}{3.5^2}\\&\quad+\frac{2\cdot400\cdot(\cos\alpha_2)^3}{3.5^2}\end{aligned}|19|מופיעים שני גורמי כפל בשתיים|כל שבר מייצג זוג. הנצילות של 50 אחוז שימשה לחישוב הממוצע ואין להפעיל אותה שוב.
924.3|goSum|pad|row|E(A)=2\cdot X+2\cdot Y|19|דיוק · שומרים גם את התרומה הרחוקה|בקריינות נשמע 2.166 בקירוב. כדי לקבל את כל הספרות בתוצאה משתמשים בערך המלא בזיכרון Y.
933.1|answerB|add|point|E(A)\approx27.07277614\,\mathrm{lx}|19|תשובה ב׳ · כ־27.07 לוקס|זהו סכום התרומות הישירות על הרצפה ליד הקיר.
944.8|alternate|plan|row|2|19|איך הפתרון במאגר מגיע לאותה תוצאה?|הפתרון המשותף מבטא את הקוסינוס באמצעות אורכי צלעות המשולש.
953.8|oneHalf|side|height|5|19|מאין מגיעה החזקה 1.5?|נפתח את הקשר מהנוסחה המודפסת. החזקה מתייחסת לסכום שלושת הריבועים.
966.2|derive|side|height||19|פיתוח אלגברי · מתחילים מהמקור|הגובה, עוצמת האור והזווית מוגדרים בדיוק כמו בחישוב הקודם.
975.4|cosRatio|side|point|\cos\alpha=\frac{h}{r}|19|קוסינוס הוא ניצב צמוד חלקי יתר|הגובה הוא הניצב הצמוד לזווית. אורך הקרן הוא היתר.
985.1|raise|side|height|E_P=\frac{I_\alpha\cdot(h/r)^3}{h^2}|19|מציבים את היחס במקום הקוסינוס|מעלים בחזקה שלישית את כל השבר שבתוך הסוגריים.
991.3|expand|side|height|E_P=\frac{I_\alpha\cdot h^3}{r^3\cdot h^2}|19|פותחים את החזקה|הגובה מופיע בשלישית במונה ובריבוע במכנה.
997.6|reduce|side|height|4|19|מצמצמים את ריבוע הגובה|נותר גורם גובה אחד במונה. הזווית מסומנת בפתרון באות תטא במקום אלפא.
1006.7|radius|side|height|r=\sqrt{h^2+d^2}=\sqrt{h^2+x^2+y^2}|19|פיתגורס בשני מישורים|מחליפים את ריבוע המרחק האופקי בסכום ריבועי המרחק לאורך ולרוחב.
1012.1|exponent|side|b|r^3=\left(\sqrt{h^2+x^2+y^2}\right)^3=(h^2+x^2+y^2)^{3/2}|19|שורש ריבועי בחזקה שלישית|מכפילים את המעריכים. חצי כפול שלוש שווה שלושה חצאים, כלומר 1.5.
1017.2|sameResult|add|point|3|19|אותה תוצאה של 27.07 לוקס|ההצבה של שני הזוגות לקוחה מהפתרון המשותף. מתחילים בה מהנוסחה המודפסת שמעליה.
1027.7|physics|side|b||19|למה כדאי לזכור את הזווית?|רואים מיד כיצד שינוי כיוון הקרן משפיע על ההארה, אפילו כשגובה ההתקנה קבוע.
1041.6|c|scan|c|||ג׳ · עוברים לתאורת חירום|הפרוזדור הוא גם דרך מילוט. נדרש לחשב את הספקו של גוף חירום אחד.
1055.3|density|plan|p|p=1\,\mathrm{W/m^2}||נתון מהשאלה · ואט אחד למטר רבוע|דרישת ההספק של התרגיל נתונה ביחס לשטח הרצפה.
1064.2|densityUnits|plan|p|\mathrm{lx}=\mathrm{lm/m^2},\quad p\ [\mathrm{W/m^2}]||מה השתנה ביחידות?|בלוקס מודדים הארה. כאן נתון הספק חשמלי ליחידת שטח.
1076.4|route|plan|escape|p=\frac{P_{\rm total}}{S}||צפיפות הספק חשמלי|בכל משבצת בציור יש מטר רבוע אחד. המספר שבתרגיל קובע כמה ואט להקצות לכל משבצת.
1089.3|wattsPer|plan|p|P_{\rm total}=p\cdot S||כופלים בשטח הרצפה|מספר המטרים הרבועים כפול ההספק לכל מטר רבוע נותן את ההספק הכולל.
1097.9|safety|plan|escape|||הבהרה · נתון לצורך התרגיל|צפיפות הספק לבדה אינה מוכיחה שרמת ההארה בדרך המילוט מספקת או עומדת בדרישות תקן.
1106.6|areaEm|plan|width|S=20\cdot5=100\,\mathrm{m^2}||חוזרים לשטח הפרוזדור|משתמשים שוב בשטח הרצפה שמצאנו בתחילת השאלה.
1111.6|emInput|plan|p|P_{\rm total}=1\,\mathrm{W/m^2}\cdot100\,\mathrm{m^2}||מטרים רבועים מצטמצמים|נשארת יחידת הספק בוואט.
1120.6|totalEm|plan|p|P_{\rm total}=1\cdot100=100\,\mathrm W||דרושים 100 ואט לכל הפרוזדור|זהו ההספק של כל גופי החירום ביחד.
1125.6|fourEm|plan|escape|6||מחלקים בין ארבעה גופי חירום|כל גוף מספק רבע מההספק הכולל. החלוקה בציור מתארת הספק, ולא גבול של אלומת אור.
1129.2|divideEm|pad|c|7||מחשבון · מחלקים את ההספק בארבע|מציבים ואט אחד למטר רבוע, מאה מטרים רבועים וארבעה גופים.
1133.6|verifyEm|plan|c|P_{\rm em}=\frac{1\cdot100}{4}=25\,\mathrm W||תשובה ג׳ · 25 ואט לכל גוף חירום|מכפילים בחזרה בארבע ומקבלים 100 ואט.
1140.5|d|scan|d|||ד׳ · קיבולת הסוללה|השאלה מבקשת קיבולת באמפר־שעה לשעתיים של הפעלת תאורת החירום.
1147.3|battery|cells|volts|U=12\,\mathrm V,\quad t=2\,\mathrm h||נתון מתח ישר של 12 וולט|נתחיל בסוללה אחת שמזינה גוף אחד. בהמשך נבדוק גם הזנה מרכזית.
1156.1|ideal|cells|d|||מגדירים את הנחות החישוב|זהו חישוב אידיאלי. מניחים מתח קבוע, ללא הפסדים וללא רזרבה.
1165.6|loss|cells|d|||בפועל יש גם הפסדים|חלק מהאנרגיה עלול להתבזבז כחום בממיר מתח. האיור הוא המחשה בלבד.
1170.2|ageing|cells|d|||גם הקיבולת הזמינה עשויה להשתנות|גיל הסוללה ומגבלות עומק הפריקה משפיעים על הקיבולת השימושית.
1177.4|idealModel|cells|hours|||חוזרים למודל של התרגיל|אין נתון למקדם הפסד. נחשב את הקיבולת שנדרשת לעומס בלבד.
1189.1|energyLaw|energy|hours||20|עמ׳ 20 · אנרגיה פעילה|בנוסחאון מופיעה סכימה לשנה. נשתמש באותו קשר עבור שעתיים של פעולת חירום.
1196.1|sigma|energy|hours|W=\sum_i P_i\cdot t_i|20|הסימן סיגמה מציין חיבור|לכל פרק זמן כופלים הספק במשך הפעולה ומחברים את האנרגיות.
1204.2|oneInterval|energy|hours|W=P_{\rm em}\cdot t|20|יש רק פרק זמן אחד|גובה המלבן הוא הספק קבוע. רוחבו הוא זמן הפעולה.
1212.7|energySub|energy|hours|W=25\,\mathrm W\cdot2\,\mathrm h|20|מציבים לגוף חירום אחד|הספק של 25 ואט מסעיף ג׳ וזמן פעולה של שעתיים מהשאלה.
1221.25|wattHours|energy|hours|W=25\cdot2=50\,\mathrm{Wh}|20|לגוף אחד דרושות 50 ואט־שעה|זאת האנרגיה שצריכה להגיע לגוף התאורה במשך שעתיים.
1231.3|compareUnits|energy|charge|W\ [\mathrm{Wh}],\quad C\ [\mathrm{Ah}]|20|מדוע עדיין לא סיימנו?|התוצאה היא אנרגיה. בשאלה מבקשים קיבולת מטען.
1240.6|energyUnits|energy|charge|1\,\mathrm{Wh}=1\,\mathrm V\cdot1\,\mathrm{Ah}||ואט־שעה לעומת אמפר־שעה|ואט־שעה מודד אנרגיה. אמפר־שעה מודד את כמות המטען החשמלי.
1254.3|voltage|cells|volts|C_{\rm Ah}=\frac{W_{\rm Wh}}{U}||המתח מחבר בין שתי היחידות|במתח קבוע אפשר לחלק את האנרגיה במתח ולקבל קיבולת. נגיע לכך גם דרך הזרם.
1262.2|powerDC|cells|volts|P_{\rm em}=U\cdot I||הספק בזרם ישר|ההספק החשמלי שווה למתח כפול הזרם.
1269.6|currentLaw|cells|volts|P_{\rm em}=U\cdot I\quad\Rightarrow\quad I=\frac{P_{\rm em}}{U}||מחלקים את שני האגפים במתח|נשאר זרם באמפר.
1276.1|oneCurrent|cells|volts|I=\frac{P_{\rm em}}{U}=\frac{25}{12}\,\mathrm A||מציבים לגוף אחד|מחלקים את ההספק בוואט במתח הסוללה בוולט.
1282.87|amps|cells|volts|I=\frac{25}{12}\approx2.0833\,\mathrm A||זרם של כ־2.083 אמפר|שומרים את המנה המלאה במחשבון.
1286.1|capacity|cells|charge|8||מזרם לקיבולת|כמות המטען בהספק ובמתח קבועים שווה לזרם כפול זמן הפעולה.
1293.2|chargeKey|pad|hours|9||מחשבון · מכפילים את המנה בשעתיים|מקלידים 25 חלקי 12 ואחר כך מכפילים את Ans בשתיים.
1298.6|capacityValue|cells|charge|C_{\rm Ah}=\frac{25\cdot2}{12}\approx4.17\,\mathrm{Ah}||תשובה ד׳ · כ־4.17 אמפר־שעה לסוללה|התוצאה מתייחסת לסוללת 12 וולט שמזינה גוף אחד, בהנחות התרגיל.
1302.3|individual|cells|d|12\cdot\frac{25\cdot2}{12}=50\,\mathrm{Wh}||ארבע סוללות עצמאיות|כל אחת מספקת 50 ואט־שעה לגוף שלה.
1311.1|alternative|cells|d|||ומה אם משנים את צורת ההזנה?|בפתרון הראשי יש סוללה נפרדת בכל גוף. כעת נבדוק אפשרות אחרת.
1318.4|shared|cells|d|||הרחבה · סוללה מרכזית אחת|אם סוללה משותפת מזינה את כל הגופים במקביל באותו מתח, היא צריכה לספק את מלוא הזרם.
1325.3|centralP|cells|escape|P_{\rm total}=4\cdot25=100\,\mathrm W||משתמשים בהספק הכולל|במקרה זה סוללה אחת מספקת 100 ואט.
1330.1|centralI|cells|volts|I_{\rm total}=\frac{P_{\rm total}}{U}=\frac{100}{12}\,\mathrm A||אותו מתח ועומס גדול פי ארבעה|הזרם הכולל הוא סכום זרמי ארבעת הגופים.
1334.67|centralValue|cells|volts|I_{\rm total}=\frac{100}{12}\approx8.33\,\mathrm A||הזרם הכולל כ־8.33 אמפר|שומרים את המנה בלי עיגול.
1337.7|centralHours|cells|hours|C_{\rm total}=I_{\rm total}\cdot t=\frac{100\cdot2}{12}\,\mathrm{Ah}||מכפילים בשעתיים|משך הגיבוי נשאר זהה.
1343.1|centralAnswer|cells|charge|C_{\rm total}=\frac{100\cdot2}{12}\approx16.67\,\mathrm{Ah}||כ־16.67 אמפר־שעה רק לסוללה משותפת|זוהי קיבולת כוללת לכל ארבעת הגופים יחד במתח של 12 וולט.
1346.6|compareCells|cells|d|C_{\rm total}=4\cdot\frac{25\cdot2}{12}\,\mathrm{Ah}||בכל תשובה מציינים כמה גופים מוזנים|בחישוב הראשי כל סוללה מספקת כ־4.17 אמפר־שעה. ההרחבה מניחה הזנה מרכזית.
1352|summary|plan|diagram|||סיכום · חוזרים לפרוזדור|חישבנו הספק והארה בשגרה, ואחר כך הספק וקיבולת סוללה בחירום.
1364|reviewMean|plan|average|E_{\rm av}=\frac{5{,}000}{100}=50\,\mathrm{lx}|19|הממוצע של הפרוזדור|50 לוקס הם היעד לחישוב בשיטת השטף.
1369.4|pointRecap|plan|point|E(A)=2E_1+2E_2\approx27.07\,\mathrm{lx}|19|דיוק · הערך בנקודה חושב מהנתונים|כ־27.07 לוקס הם תוצאת חישוב האור הישיר ליד הקיר. בשאלה אין מדידה בשטח.
1375.6|whyGap|side|b||19|איך מסבירים את הפער?|ככל שהקרן נוטה יותר מהאנך, הקוסינוס קטן וההארה המקומית יורדת.
1382.8|macro|plan|diagram||19|מבט על כל השטח|הממוצע מתאר יחד אזורים בהירים ואזורים כהים יותר.
1392.6|overlap|plan|row||19|במרכז חופפות אלומות|גם האזורים שמקבלים הרבה אור משתתפים בממוצע.
1399.3|corners|plan|diagram||19|גם הפינות משתתפות|אפילו כאשר הממוצע מתאים ליעד, ההארה במקום מסוים עשויה להיות נמוכה יותר.
1406|sharp|plan|point||19|ליד הקיר מחשבים כל קרן בנפרד|הנקודה מקבלת אור מארבעת הגופים בזוויות שונות. כאן נבדקו התרומות הישירות בלבד.
1416.2|zoom|plan|point|||איזו בדיקה מתאימה לצורך?|לממוצע ולחישוב הנקודתי מטרות שונות. אין להסיק מהאחד מהו ערכו של האחר.
1426.8|practical|plan|diagram|||מה כדאי לבדוק גם מחוץ לתרגיל?|אחרי שבוחנים את השטח כולו, מסמנים מקומות רגישים שבהם נדרשת בדיקה ממוקדת.
1436.5|obstacle|plan|point|||למשל, מכשול על הרצפה|אם רוצים לדעת מה ההארה במקום שבו נמצא המכשול, בודקים את הנקודה עצמה.
1445.9|hazard|plan|point|||ומה לגבי שלט על קיר?|לשלט אנכי נדרש חישוב המתאים למישור השלט. התוצאה כאן מתייחסת לרצפה האופקית.
1455.3|hidden|plan|diagram|||אילו אזורים נבלעים בממוצע?|במפת האור הישיר אפשר לראות את השינוי בהארה בין המרכז לשוליים.
1466.3|final|plan|point|||זוכרים את שתי התוצאות|50 לוקס בממוצע הנדרש וכ־27.07 לוקס בחישוב הנקודתי ליד הקיר.
`,[
 'כ־33.33 ואט לכל נורה. יחד מפיקות הנורות 10,000 לומן, ומחציתם מגיעים לרצפה.',
 'כ־27.07 לוקס בנקודה A. מחברים שתי תרומות קרובות ושתיים רחוקות בלי לעגל באמצע.',
 'לכל גוף חירום 25 ואט מתוך 100 ואט לכל הפרוזדור.',
 'כ־4.17 אמפר־שעה לכל סוללת 12 וולט לשעתיים. בהזנה מרכזית אחת כ־16.67 אמפר־שעה.'
],{
 compare:['מה מתאר הנתון 75 לומן לוואט?','תפוקת הנורה לכל ואט','אחוז האור המגיע לרצפה','היעילות האורית מודדת שטף ביחס להספק. הנצילות בחלל נתונה באחוזים.'],
 hundred:['יש כבר 100 במונה להמרת אחוזים. מה מציבים לנצילות במכנה?','0.50','50','המספר השלם 50 והגורם 100 שייכים יחד לאותה המרה.',1],
 group:['מה מייצגים 10,000 לומן?','שטף מאחת הנורות','שטף מארבע הנורות יחד','לנורה אחת מחלקים את השטף הכולל בארבע.',1],
 order:['מה מעלים בשלישית?','את הקוסינוס בלבד','את כל המונה','עוצמת האור נשארת מחוץ לחזקה.'],
 groundN:['האם גובה התקרה נכנס לפיתגורס במבט על?','כן','לא','מבט על מתאר מרחקים במישור הרצפה בלבד.',1],
 vertical:['מהו קו הייחוס לזווית?','האנך','הרצפה','מודדים בין הקרן לבין האנך היורד מהגוף אל הרצפה.'],
 add:['כמה פעמים סופרים כל תרומה זוגית שכבר הוכפלה בשתיים?','פעם אחת','פעמיים','יש שני זוגות. אם כבר חישבנו את הסכום בכל זוג, נשאר רק לחבר בין הזוגות.'],
 densityUnits:['מה נמדד בוואט למטר רבוע?','צפיפות הספק','הארה','הארה נמדדת בלוקס, שהם לומן למטר רבוע.'],
 compareUnits:['האם 50 ואט־שעה הם 50 אמפר־שעה במקרה שלנו?','כן','לא','במתח קבוע של 12 וולט יש לחלק את האנרגיה ב־12 כדי לקבל את הקיבולת באמפר־שעה.',1],
 shared:['כמה גופים מזינה הסוללה המשותפת?','ארבעה','אחד','בסוללה משותפת משתמשים בהספק הכולל של 100 ואט.'],
 corners:['האם 50 לוקס בממוצע מבטיחים לפחות 50 לוקס בכל נקודה?','כן','לא','הממוצע כולל גם אזורים המקבלים פחות אור.',1]
},art);

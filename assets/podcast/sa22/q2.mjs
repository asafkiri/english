import {build,text,line,path,box,dot,arrow,flow,keys,lerp,sky,mint,gold,pink,pale,dim} from './board.mjs';

const areas={
 title:[727,10,85,35],top:[435,45,372,36],metal:[28,45,415,36],all:[10,122,803,208],
 wire:[31,120,767,83],left:[18,124,116,110],right:[685,139,127,89],loads:[144,186,572,143],
 ab:[46,157,146,45],bc:[175,157,164,45],cd:[326,157,188,45],de:[499,157,171,45],ef:[651,157,132,45],
 x:[10,260,111,33],node:[313,122,54,41],cap:[484,300,56,29],jump:[285,124,274,206],
 B:[141,125,122,204],C:[288,125,105,204],D:[438,125,109,204],E:[617,125,106,204],
 a:[163,408,649,35],b:[80,441,732,33],c:[245,475,567,30],d:[252,505,560,32],parts:[78,406,733,134]
};
const has=(k,set)=>set.split(' ').includes(k);
const letters='ABCDEF',Ls=[70,80,60,50,90],ends=[0,70,150,210,260,350];
const xs=ends.map(l=>52+l*1.76);
const labels=['','65 A','60 kW','50 kVA','80 A',''],types=['','L','L','C','L',''];
const equal=['123.53 − j54.47','77.57 − j8.51','−9.03 + j45.17','−55.94 − j9.68','−127.94 + j25.19'];
const actual=['114.63 − j49.93','68.67 − j3.97','−17.93 + j49.71','−64.84 − j5.14','−136.84 + j29.73'];
const currents=['45.9550 − j45.9689','86.6025 − j53.6714','46.9097 + j54.8435','72.0000 − j34.8712'];
const group=(opacity,s)=>'<g opacity="'+opacity+'">'+s+'</g>';
const dash='stroke-dasharray="9 9"';
const unit=(x,y,c)=>dot(x,y,c,23)+dot(x,y,'#132639',19)+path('M'+(x-12)+' '+y+'q6 -19 12 0t12 0',c,3);

// Water analogy, followed by a closed interconnection with different heads.
function pumps(t,id){
 const left=has(id,'pressure push'),u=clock(t,id);
 let s=box(81,185,558,53,'#163958',sky);
 for(const [x,c] of [[88,sky],[632,gold]]){
  s+=dot(x,211,c,59)+dot(x,211,'#153249',52);
  for(let j=0;j<4;j++){
   const a=(x===88?1:-1)*u*1.2+j*Math.PI/2;
   s+=line(x,211,x+38*Math.cos(a),211+38*Math.sin(a),c,13);
  }
  s+=dot(x,211,pale,10);
 }
 if(left){
  s+=arrow(559,211,161,211,gold,t)+text(88,111,'A',sky,32)+text(632,111,'F',gold,32);
 }else{
  s+=arrow(162,211,311,211,sky,u,8)+arrow(558,211,409,211,gold,u,8);
 }
 return s+text(360,334,left?'לחץ גבוה יותר מימין':'שתי משאבות · צינור אחד',pale,28);
}
function single(t){
 return unit(79,170,sky)+flow('M102 170H572',t,sky)+arrow(260,170,433,170,sky,t)
  +box(575,122,98,96,'#23394a',gold)+path('M581 122l43 -42 43 42',gold)
  +text(82,266,'מקור',sky,28)+text(625,266,'צרכן',gold,28);
}
function grid(t,id){
 const u=clock(t,id),equalV=has(id,'same reconnect cancel sourceA weights lengths threeLoads addFourth farLoad challenge bothSides stillLoads yesLoads endEqual compare impedanceForm'),
 both=has(id,'bothSides stillLoads yesLoads endEqual'),dead=has(id,'open lineOnly actualFlow answerOne ref against opposed sumL metres xUnits units whyMeters rBuild rValue xBuild xValue zSum iRule highLow threePhase phase answerA saveI currentA'),
 returning=id==='reconnect'?lerp(t,0,1.6):id==='same'?0:dead?0:id==='hide'?1-lerp(t,0,2):1,
 i=has(id,'segAB segBC segCD segDE segEF')?['segAB','segBC','segCD','segDE','segEF'].indexOf(id):-1;
 const right=both?404:equalV?400:404;
 let s=text(70,55,(both?404:400)+' V',sky,29)+text(648,55,right+' V',gold,29);
 for(let j=0;j<5;j++){
  const x=xs[j],X=xs[j+1],c=i===j?gold:dim;
  s+=line(x,161,X,161,c,i===j?11:6)+text((x+X)/2,132,Ls[j]+' m',i===j?gold:pale,23);
 }
 for(const [j,x] of xs.entries()){
  const c=j===0?sky:j===5?gold:j===3?mint:pale;
  s+=text(x,94,letters[j],c,29);
  if(j>0&&j<5){
   if(returning>0)s+=group(returning,arrow(x,170,x,245,c,u,.2*j,5)+text(x,282,labels[j],pale,22)+text(x,316,types[j],c,24));
   s+=dot(x,161,c,7);
  }else s+=unit(x,161,c);
 }
 if(i>=0){
  const x=xs[i]+(xs[i+1]-xs[i])*lerp(t,0,.9);
  s+=dot(x,161,pale,9)+text(360,391,letters.slice(i,i+2)+'  ·  '+Ls[i]+' m',gold,31);
 }
 if(has(id,'active valley check change meet inspect suspect bothSides yesLoads endEqual reconnect cancel feed finalFlow')){
  // Arrows indicate active components, while the bank retains complex signs.
  for(let j=0;j<5;j++){
   const x=xs[j]+(j?12:25),X=xs[j+1]-(j===4?25:12);
   s+=arrow(j<2?x:X,161,j<2?X:x,161,j<2?sky:gold,t,j*.15,6);
  }
  s+=text(360,384,'כיוון הרכיב הפעיל',pale,24);
 }
 if(has(id,'ref against opposed')){
  s+=arrow(145,239,563,239,sky,t)+text(354,219,'A → F',sky,25);
  if(id!=='ref')s+=arrow(563,335,145,335,gold,t)+text(354,311,'I₀  ·  F → A',gold,25);
 }
 if(has(id,'actualFlow answerOne answerA saveI currentA')){
  s+=flow('M637 161H82',u,gold)+arrow(452,161,290,161,gold,t)
   +text(360,268,'F → A',gold,33);
  if(id!=='actualFlow')s+=text(360,346,has(id,'answerA answerOne')?'8.90 A':'8.90175 − j4.53989 A',mint,33);
 }
 if(has(id,'sumL metres units whyMeters rBuild rValue xBuild xValue zSum')){
  const x=52+616*lerp(t,0,2);
  s+=line(52,236,x,236,mint,7)+line(52,223,52,249,mint,5)+line(x,223,x,249,mint,5)
   +text(360,300,'350 m'+(has(id,'units xBuild xValue zSum')?'  =  0.35 km':''),mint,31);
 }
 if(has(id,'targetC targetD')){
  const k=id==='targetC'?2:3;
  s+=box(xs[k]-57,251,114,81,'none',gold)+dot(xs[k],161,gold,10);
 }
 return s;
}

// Show the full phasor, then its orthogonal projections at the given PF.
function vector(t,id){
 const i=has(id,'lag ind loadB')?0:has(id,'lead loadD leading signD cap sign')?2:id==='loadE'?3:1;
 const I=[65,60000/(Math.sqrt(3)*400*.85),50000/(Math.sqrt(3)*400),80][i];
 const a=Math.acos([.707,.85,.65,.9][i])*(i===2?1:-1),x=82,y=i===2?263:132;
 const k=lerp(t,0,1.35),X=x+3*I*Math.cos(a),Y=y-3*I*Math.sin(a);
 const c=i===2?mint:gold;
 let s=line(x,y,624,y,dim,3)+line(x,38,x,360,dim,3)
  +text(643,y+9,'U',pale,25)+text(612,i===2?87:315,letters[i+1]+'  ·  '+types[i+1],c,35)
  +arrow(x,y,x+3*I*Math.cos(a*k),y-3*I*Math.sin(a*k),c,60)
  +group(k,line(x,y,X,y,sky,5)+line(X,y,X,Y,pink,5,dash))
  +text(360,42,(a*180/Math.PI).toFixed(3)+'°',pale,29);
 if(has(id,'loadB loadC loadD loadE signD signC'))s+=text(360,402,currents[i]+' A',c,28);
 else s+=text(360,404,i===2?'הזרם מקדים · זווית חיובית':'הזרם מפגר · זווית שלילית',c,26);
 return s;
}
function zPlot(t,id){
 const x=93,y=322,X=x+414,Y=y-211;
 return line(x,y,639,y,dim,3)+line(x,53,x,357,dim,3)
  +arrow(x,y,X,y,sky,t)+text((x+X)/2,373,'R = 0.20588 Ω',sky,25)
  +arrow(X,y,X,Y,mint,t,.65)+text(608,204,'jX',mint,26)+text(608,239,'j0.105 Ω',mint,24)
  +arrow(x,y,X,Y,gold,t,1.3)+text(360,48,'Z ≈ 0.20588 + j0.105 Ω',gold,30);
}
function weights(t,id){
 const idx={weights:1,lengths:1,threeLoads:1,addFourth:4,farLoad:4,lever:1,fromF:1,bLoad:1,cLoad:2,dLoad:3,eLoad:4,fullSum:4}[id]||1;
 const x=xs[idx],d=350-ends[idx],k=lerp(t);

 let s=line(52,132,668,132,dim,6);
 const nodes=id==='threeLoads'?['U₁','A','B','C','U₂']:[...letters];
 nodes.forEach((name,j)=>{
  const X=nodes.length===5?52+j*154:xs[j];
  s+=dot(X,132,j===idx?gold:pale,9)+text(X,98,name,j===idx?gold:pale,28);
  if(j>0&&j<nodes.length-1)s+=arrow(X,141,X,196,j===idx?gold:dim,t,j*.1,5);
 });
 if(id==='threeLoads')return s+text(360,268,'3',sky,33)+text(360,325,'צרכנים בשרטוט הנוסחאון',pale,28);
 return s+line(x,222,x+(668-x)*k,222,gold,7)+line(x,207,x,237,gold,5)+line(668,207,668,237,gold,5)
  +text(360,281,letters[idx]+' → F  ·  '+d+' m',gold,29)
  +box(52,318,616,22,'#23384d')+box(52,318,616*d/350*k,22,sky)
  +text(360,393,d+' / 350  ≈  '+(100*d/350).toFixed(1)+'%',sky,30);
}
function table(t,id){
 const loads=has(id,'allLoads loadList'),real=has(id,'example bcActual corrected actualList five allActual inspectList answerC');
 const list=loads?currents:real?actual:equal;
 const active=({ab400:0,bc400:1,cd400:2,corrected:0,inspectList:2})[id];
 let out=text(360,42,loads?'זרמי הצרכנים באמפר':real?'400 V  ·  404 V    /    A → F':'400 V  ·  400 V    /    A → F',pale,27);
 list.forEach((v,j)=>{
  const y=66+j*69,c=active===j?gold:loads?(j===2?mint:pale):j<2?sky:mint;
  out+=box(68,y,584,56,'#162f45',active===j?gold:'none')+line(80,y+5,80,y+5+46*lerp(t,j*.12,.45),c,5)
   +text(154,y+37,loads?letters[j+1]:letters.slice(j,j+2),c,26)+text(414,y+37,v+' A',c,27);
 });
 return out;
}
function junction(t,id){
 const real=has(id,'again ansReal nextReal carry'),i=has(id,'nextReal carry')?2:1;
 const v=real?actual:equal;
 return text(360,53,letters[i],gold,32)+line(51,160,669,160,dim,5)+line(360,160,360,313,dim,5)
  +text(186,116,letters.slice(i-1,i+1),sky,28)+text(518,116,letters.slice(i,i+2),mint,28)
  +arrow(58,160,344,160,sky,t)+arrow(360,166,360,290,gold,t,.4)+arrow(376,160,657,160,mint,t,.9)+dot(360,160,pale)
  +text(190,210,v[i-1],sky,23)+text(534,210,v[i],mint,23)
  +text(360,350,currents[i-1],gold,26)+text(360,406,'Ans  −  I'+letters[i]+'  =  I'+letters.slice(i,i+2),pale,27);
}
function profile(t,id){
 const U=[400,390.01,384.26,386.93,390.08,404];
 const n=id==='toB'?2:has(id,'toC modulus confirm fromA')?3:6;
 const p=has(id,'walk slopes endpoint closeLoop closure answerD')?lerp(clock(t,id),745,9.5):lerp(t,0,1.6);
 let s=text(360,37,'גודל המתח הקווי בוולט',pale,26)+line(47,345,679,345,dim,3);
 for(let j=0;j<n;j++){
  const x=xs[j],y=91+10.2*(404-U[j]),k=lerp(p*(n-1),j-1,1),c=j===2?gold:mint;
  if(j){
   const prev=91+10.2*(404-U[j-1]);
   s+=line(xs[j-1],prev,xs[j-1]+(x-xs[j-1])*k,prev+(y-prev)*k,sky,6);
  }
  s+=text(x,391,letters[j],c,28)+group(k,dot(x,y,c,9)+text(x,y+(j===1||j===4?41:-21),U[j],c,24));
 }
 return s;
}
function compare(t){
 // Vertical axis exaggerated so the quadrature term remains visible.
 return text(360,38,'הרכיב הניצב מוגדל להמחשה',pale,26)
  +arrow(74,112,596,112,sky,t)+arrow(596,112,596,273,pink,t,.7)+arrow(74,112,596,273,mint,t,1.4)
  +text(336,93,'384.2463 V',sky,27)+text(652,182,'−j3.14',pink,23)
  +text(360,305,'384.2591 V',mint,29)
  +text(360,393,'384.25 V   /   384.26 V',pale,32);
}
const views={pumps,single,grid,vector,zPlot,weights,table,junction,profile,compare,
 mode:t=>keys(t,['MODE  ·  CMPLX','SETUP  ·  DEG','i  =  j'],'a + bi'),
 iKeys:t=>keys(t,['(404 − 400) ÷ (√3 × (','350 ÷ (34 × 50)','+ 0.3 × 0.35i ))  ='],'8.90175 − 4.53989i A'),
 cKeys:t=>keys(t,['60000 ÷ (√3 × 400 × 0.85)','∠ (−cos⁻¹ (0.85))','a + bi   ='],'86.6025 − 53.6714i A')
};
export const {rows,notes,quizzes,sections,marks,sizes,draw,layoutLine}=build(2,areas,String.raw`
0|intro|pumps|wire|||שתי משאבות וצינור אחד|נדמיין משאבה בכל קצה של אותו צינור.
9.2|pressureBoth|pumps|wire|||שני קצוות מפעילים לחץ|החצים מסמנים את כיווני הדחיפה האפשריים. הזרימה בפועל תלויה בהפרש ובצריכה בדרך.
17.8|question|pumps|all|||מה קובע את כיוון הזרימה?|נשתמש בדימוי כדי להבין את השפעת הפרש המתחים.
25|supply|single|left|||מתחילים במקור יחיד|מצד אחד מחברים מקור ומהצד השני צרכן.
35.3|one|single|wire|||מסלול הזנה אחד לצרכן|כעת נוסיף מקור בקצה השני ועומסים לאורך הדרך.
41.1|two|grid|all|||שני מקורות וארבעה צרכנים|שני הקצוות מחוברים לאותו קו.
54.1|demand|grid|loads|||מי מספק כל צרכן?|נחשב מה מגיע מכל צד ומה זורם בכל קטע.
59.4|active|grid|all|||חצים לרכיב הפעיל בלבד|הזרמים מתחברים לפי חוק הזרמים של קירכהוף. בכל קטע יש זרם שקול אחד.
66.1|valley|grid|d|||איפה יהיה המתח הנמוך ביותר?|החצים נותנים כיוון לחיפוש. נוודא בחישוב בכל הצמתים.
72.4|roadmap|scan|parts|||ארבעה סעיפים באותה רשת|נבודד את השפעת הפרש המתחים ואת השפעת הצרכנים, ואז נחבר ביניהן.
79.5|paper|scan|title|||שאלה 2 · מערכות הספק ומתקני חשמל|קיץ 2022 מועד א׳, שאלון מה״ט 90624.
88.6|source|scan|all|||רשת המוזנת משני כיוונים|אפשר לפתוח את הצילום המלא ולהגדיל אותו.
96|original|scan|wire|||עמ׳ 3 בשאלון המקורי|מזהים שני קצוות וארבע נקודות הסתעפות.
106.6|read|scan|top|||קוראים את הפתיח|נפריד בין נתוני המוליכים לנתוני הצרכנים.
112|phases|scan|top|||רשת תלת־מופעית|בפתרון נניח רשת מאוזנת ושני מקורות באותו מופע.
116.5|metal|scan|metal|A=50\,\mathrm{mm^2}||חמרן · אלומיניום|החומר ושטח החתך אחידים לכל אורך הקו.
121|wire|scan|wire|||עוקבים משמאל לימין|האורכים רשומים מעל כל קטע.
124.9|left|scan|left|U_A=400\,\mathrm V||המקור השמאלי A|המתח הקווי בצד הזה הוא 400 וולט.
129.3|chain|grid|wire|||חמישה קטעים בטור לאורך הקו|בצמתים שביניהם יש הסתעפויות לצרכנים.
133.4|segAB|grid|ab|||הקטע הראשון · 70 מטר|מהמקור השמאלי עד ההסתעפות הראשונה.
135.9|segBC|grid|bc|||הקטע השני · 80 מטר|ממשיכים ימינה לצומת השלישי.
139.3|segCD|grid|cd|||הקטע השלישי · 60 מטר|בין שתי ההסתעפויות המרכזיות.
141|segDE|grid|de|||הקטע הרביעי · 50 מטר|זה הקטע הקצר ביותר.
142.8|segEF|grid|ef|||הקטע החמישי · 90 מטר|עד המקור הימני.
146.4|right|scan|right|U_F=404\,\mathrm V||המקור הימני F|המתח הקווי גבוה ב־4 וולט מהמקור השמאלי.
156.4|branches|scan|loads|||מאתרים את ארבעת הצרכנים|מעל כל חץ שם הצומת. מתחתיו נתוני הצרכן.
163.6|twoCs|scan|jump|||שני תפקידים לאות C|המיקום של האות בשרטוט קובע את משמעותה.
174.4|nodeC|scan|node|||למעלה · שם הצומת C|זה הצומת השלישי משמאל.
179.1|targetD|scan|D|||למטה · אופי העומס בצומת D|האות C בשורה התחתונה שייכת לצרכן שמעליה.
186.8|targetC|grid|jump|||העומס בצומת C הוא השראתי|מתחת לצומת הזה רשומה האות L.
192.1|capacitor|scan|cap|||העומס בצומת D הוא קיבולי|נזכור את ההבחנה כשנבחר את סימן הזווית.
199|lag|vector|B||6|עומס השראתי · זרם מפגר|ביחס למתח המופע כייחוס, רכיב הזרם המדומה שלילי.
206|lead|vector|D||6|עומס קיבולי · זרם מקדים|בצומת D נשתמש בזווית חיובית וברכיב מדומה חיובי.
214.5|ready|mode|loads|||מחשבון · מספרים מרוכבים|בחרו מצב CMPLX. היחידה המדומה במחשבון היא i ובחשמל נהוג לסמנה באות j.
221|degree|mode|loads|||עוברים למעלות DEG|נציג את התוצאות בצורה קרטזית כדי לחבר ולחסר רכיבים.
227|states|scan|parts|||בכל סעיף נבדוק מה מחובר|נעקוב בנפרד אחר מתחי המקורות ואחר הצרכנים.
235|a|scan|a|||סעיף א׳ · הרכיב הפעיל ללא עומסים|נדרש הרכיב הממשי של הזרם בין המקורות.
242|hide|grid|loads|||מנתקים את ארבעת הצרכנים|החצים כלפי מטה נעלמים. הקו הראשי נשאר מחובר.
247.4|lineOnly|grid|wire|||קו אחד מחבר 400 ו־404 וולט|גם ללא צרכנים קיים הפרש בין מתחי הקצוות.
253.6|pressure|pumps|right|||בדימוי המשאבות נשאר הפרש לחצים|שני הקצוות עדיין מחוברים ביניהם.
260.3|actualFlow|grid|wire|||הרכיב הפעיל פונה שמאלה|בנתוני השאלה הזרם המשלים מחושב מהמתח הגבוה לנמוך.
268.1|ref|grid|wire|||קובעים ייחוס אחיד ימינה|לכל זרמי הקטעים נגדיר את הכיוון החיובי משמאל לימין.
275.3|against|grid|right|||זרם ההשוואה מחושב בכיוון ההפוך|בסעיף ג׳ נצטרך להפוך את שני סימניו לפני החיבור.
284|material|scan|metal||6|נוסחאון מה״ט · פברואר 2026 · עמ׳ 6|מאתרים את ההתנגדות הסגולית של חמרן.
287.4|rho|scan|metal|\rho_{\rm Al}=\frac1{34}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}|6|שימו לב ליחידות|נשתמש בשטח חתך במילימטרים רבועים ובאורך במטרים.
292.7|impedance|grid|wire||8|עמ׳ 8 · שלוש שורות לעכבת הקו|תחילה התנגדות, אחר כך היגב ולבסוף מחברים כמספר מרוכב.
300.7|metres|grid|wire|0|8|סוכמים את אורכי כל הקטעים|לכל הקטעים אותו חומר ואותו חתך.
305|sumL|grid|wire|0|8|האורך הכולל · 350 מטר|לצורך ההתנגדות נשתמש באורך הזה כפי שהוא.
309.2|xUnits|scan|x|X_0=0.3\,\Omega/\mathrm{km}||ההיגב נתון לקילומטר|שימו לב להבדל ביחידת האורך.
314|units|grid|wire|350\,\mathrm m=0.35\,\mathrm{km}||אותו קו בשתי יחידות|נבחר יחידת אורך שמתאימה לכל מקדם.
318|whyMeters|grid|metal||6|ההתנגדות הסגולית היא למטר|המטרים והמילימטרים הרבועים יצטמצמו בהצבה.
322.6|rBuild|grid|metal|R_\Sigma=\frac{1/34}{50}\cdot350|8|התנגדות הקו למופע|מחלקים בשטח החתך וכופלים ב־350 מטר.
326.8|rValue|grid|metal|R_\Sigma=\frac{350}{34\cdot50}\approx0.205882\,\Omega|8|דיוק · ההתנגדות היא 0.205882 אוהם|הערך שנשמע נקטם. נשמור את השבר המלא לחישוב הזרם.
331.6|xData|scan|x|X_0=0.3\,\Omega/\mathrm{km}||חוזרים לנתון בשאלון|מימין ליחידת האוהם מופיע קילומטר.
337.8|xBuild|grid|x|X_\Sigma=0.3\cdot\frac{350}{1000}|8|ממירים את האורך לקילומטרים|מחלקים באלף פעם אחת בלבד.
342.4|xValue|grid|x|X_\Sigma=0.3\cdot0.35=0.105\,\Omega|8|ההיגב הכולל · 0.105 אוהם|ההיגב הוא הרכיב המדומה של העכבה.
346.5|zSum|zPlot|wire|Z_\Sigma\approx0.205882+j0.105\,\Omega|8|מחברים שני רכיבים ניצבים|ההתנגדות על הציר הממשי וההיגב על הציר המדומה.
348.8|iRule|grid|top||8|זרם משלים · השורה התלת־מופעית|שימו לב שבשתי הצורות של השורה התלת־מופעית יש שורש שלוש. בשורה החד־מופעית מופיע הגורם שתיים.
355.4|highLow|grid|right|U_F-U_A=404-400=4\,\mathrm V|8|במונה · מתח גבוה פחות מתח נמוך|אלה מתחי קו, ואנחנו מחשבים זרם במוליך אחד.
361|threePhase|grid|wire|1|8|במכנה · כל העכבה כפול שורש שלוש|הסוגריים כוללים גם את ההתנגדות וגם את ההיגב.
364.6|phase|grid|wire|\Delta U_{\rm ph}=\frac{404-400}{\sqrt3}\approx2.3094\,\mathrm V|3|ממתח קו למתח מופע|המעבר תקף במערכת מאוזנת ובהנחה שאין הפרש זווית בין המקורות.
369.1|insert|iKeys|a|2|8|מקלידים את השבר המלא במחשבון|בוחרים תצוגה קרטזית וקוראים את החלק הממשי.
372.3|answerA|grid|a|\operatorname{Re}(I_0)\approx8.90\,\mathrm A|8|תשובה א׳ · 8.90 אמפר מימין לשמאל|מבקשים את הרכיב הפעיל בלבד. גודל המספר המרוכב הוא נתון אחר.
379.6|saveI|grid|a|I_0\approx8.90175-j4.53989\,\mathrm A|8|שומרים את כל הזרם המרוכב|בסעיף ג׳ נזדקק גם לחלק המדומה וגם לחלק הממשי.
386.2|currentA|grid|a|I_0\approx8.90175-j4.53989\,\mathrm A|8|שומרים את הערך המלא בזיכרון|המספרים הנאמרים בקירוב. הזרם חושב בכיוון מהמקור הימני לשמאלי.
395.6|b|scan|b|||סעיף ב׳ · כל העומסים מחוברים|כעת משווים את מתחי שני המקורות ל־400 וולט.
403.3|same|grid|b|U_A=U_F=400\,\mathrm V|8|שני המקורות באותו מתח|יש לשנות את הנתון בצד הימני לצורך הסעיף הזה בלבד.
406.5|reconnect|grid|loads|||ארבעת הצרכנים חוזרים לרשת|המקורות משני הצדדים מתחלקים ביניהם בהזנת הצרכנים.
411.5|cancel|grid|b|I_0=0\,\mathrm A|8|רק זרם ההשוואה התאפס|זרמי העומס קיימים גם כשמתחי הקצוות שווים.
414.7|loadB|vector|B|3:4|6|בצומת B נתון הזרם · 65 אמפר|מוצאים זווית בעזרת קוסינוס הפוך. העומס השראתי ולכן הזווית שלילית.
418.8|power|scan|jump||20|עמ׳ 20 · שתי דרכים לגודל זרם הקו|נשתמש בקשר התלת־מופעי בשורה העליונה לכל צרכן לפי הנתון שלו, במתח נקוב של 400 וולט.
425.5|parts|vector|C||6|עמ׳ 6 · רכיבי הזרם|הרכיב הממשי מתקבל מכפל הגודל בקוסינוס. לרכיב המדומה קובעים סימן לפי אופי העומס.
429|pc|scan|C|5|20|בצומת C נתון הספק פעיל|ממירים 60 קילוואט ל־60,000 ואט. מקדם ההספק משתתף גם בחישוב הגודל וגם בקביעת הזווית.
434.6|sd|scan|D|7|20|בצומת D נתון הספק מדומה|ממירים 50 קילו־וולט־אמפר ל־50,000 וולט־אמפר. בגודל הזרם מחלקים בשורש שלוש ובמתח בלבד.
441.1|loadE|vector|E|9:10|6|גם בצומת E הזרם נתון · 80 אמפר|הסימון L מוביל לזווית שלילית. נבדוק עכשיו את שני הצרכנים שבמרכז.
446.1|loadC|vector|C|6|6|צרכן C · הזרם מפגר|הסימון L קובע את הסימן. גודל הזרם מתקבל מההספק הפעיל.
451.9|signC|vector|C|\varphi_{I_C}=-\cos^{-1}(0.85)\approx-31.788^\circ|6|מוסיפים את סימן המינוס ידנית|משתמשים במקש הסימן השלילי לפני הקוסינוס ההפוך.
459|loadD|vector|D|8|6|צרכן D · זרם קיבולי|משתמשים בסימן חיובי. מקדם ההספק קובע כאן את הזווית בלבד.
462.6|signD|vector|D|\varphi_{I_D}=\cos^{-1}(0.65)\approx49.458^\circ|6|הזרם מקדים את המתח|במעבר לצורה מלבנית רואים שרכיב הזרם המדומה חיובי.
465.9|calcC|cKeys|C|6|20|מחשבון · מקיפים את המכנה כולו בסוגריים|אם סוגרים את המכנה מוקדם מדי, עלולים לכפול במקדם ההספק במקום לחלק בו.
474.1|allLoads|table|loads||6|שומרים את ארבעת זרמי הצרכנים|התצוגה מעוגלת. להמשך שומרים את כל הספרות במחשבון.
478.9|sourceA|grid|left|||כמה מספק המקור השמאלי?|נחבר את חלקו של המקור בזרם של כל צרכן.
484.7|impedanceForm|grid|b||8|עמ׳ 8 · תחילה הנוסחה לפי עכבות|כל זרם מוכפל בעכבה שנותרה עד הקצה הנגדי. במכנה נמצאת עכבת הקו כולו.
488.7|lengths|weights|wire||8|כשהעכבה למטר קבועה עוברים לאורכים|הגורם הזהה לכל הקטעים מצטמצם בין המונה למכנה. בסעיף הזה הזרם המשלים אפס.
493|threeLoads|weights|loads||8|בשרטוט המקורי בנוסחאון יש שלושה צרכנים|בנוסחאון הצרכנים מסומנים באותיות A עד C. בשאלה שלנו הצרכנים הם B עד E.
499.8|addFourth|weights|loads|11|8|מתאימים לארבעה צרכנים|יש ארבעה איברים במונה וחמישה קטעים באורך הכולל שבמכנה.
505.6|farLoad|weights|E|d_{EF}=90\,\mathrm m|8|האיבר הרביעי · זרם E כפול 90|המרחק הנותר מהצרכן האחרון לקצה הימני הוא 90 מטר.
511|fromF|weights|B|d_{BF}=80+60+50+90=280\,\mathrm m|8|מודדים מהצרכן עד המקור הנגדי|כדי לחשב את החלק של A בזרם B נשתמש במרחק שנותר עד F.
517.4|lever|weights|B|280/350=0.8|8|קרוב יותר למקור השמאלי|נשאר מרחק גדול לקצה הימני. המקור השמאלי מספק 80 אחוזים מזרם צרכן B במצב זה.
525.4|cLoad|weights|C|d_{CF}=60+50+90=200\,\mathrm m|8|אותו רעיון לצרכן C|סוכמים רק את הקטעים מימין לצרכן.
530|dLoad|weights|D|d_{DF}=50+90=140\,\mathrm m|8|לצרכן D נותרו 140 מטר|ככל שהצרכן קרוב למקור הימני, המקור השמאלי מספק חלק קטן יותר.
533.7|eLoad|weights|E|d_{EF}/L=90/350|8|המשקל הקטן ביותר לצרכן E|אחרי הכפל במשקל הזה נחבר את ארבע התרומות המרוכבות.
536.5|fullSum|weights|loads|12|8|הצבה מלאה · ארבעה זרמים ומרחקים|מחלקים את כל סכום המכפלות ב־350 מטר.
539.3|ab400|table|ab|I_{AB}\approx123.53-j54.47\,\mathrm A|8|בקטע הראשון · 123.53 פחות j54.47 אמפר|שמרו את המספר המרוכב במחשבון והתקדמו לצומת B.
542.1|kirchhoff|junction|B|I_{AB}=I_B+I_{BC}||חוק הזרמים של קירכהוף|הזרם שנכנס מתפצל בין הצרכן להמשך הקו.
545.3|ans|junction|B|13||משתמשים בתוצאה האחרונה · Ans|מהזרם בקטע הקודם מחסרים את זרם הצרכן שבצומת.
552.5|subtract|junction|B|14||מחסרים את כל המספר המרוכב|הכניסו את זרם הצרכן לתוך סוגריים כולל שני הרכיבים.
556.2|bc400|table|bc|I_{BC}\approx77.57-j8.51\,\mathrm A||הזרם שנותר בקטע השני|ממשיכים מאותה תוצאה ומחסרים את זרם הצרכן הבא.
558.5|cd400|table|cd|I_{CD}=I_{BC}-I_C||בקטע השלישי הרכיב הפעיל כבר שלילי|ממשיכים בחיסור זרמי הצרכנים D ו־E בהתאמה.
561.6|equalList|table|b|\begin{gathered}I_{DE}=I_{CD}-I_D\\I_{EF}=I_{DE}-I_E\end{gathered}||תשובה ב׳ · זרמי כל הקטעים במתחי מקור שווים|סימן שלילי בחלק הממשי מצביע על רכיב פעיל בכיוון שמאלה.

566.4|c|scan|c|||סעיף ג׳ · הזרמים בפועל בכל קטע|מחזירים את מתחי המקורות המקוריים ומציגים תשובות בצורה קרטזית.
570.6|super|grid|all|U_A=400\,\mathrm V,\quad U_F=404\,\mathrm V||סופרפוזיציה · מחברים את שתי ההשפעות|בפתרון זה מניחים זרמי צרכנים קבועים לפי 400 וולט.
575.4|opposed|grid|wire||8|זרם ההשוואה חושב שמאלה|שאר הזרמים נרשמו בכיוון ייחוס ימינה. לכן נחסר את הזרם המשלים כולו.
580.9|signs|grid|ab|15|8|חוזרים לקטע הראשון|הזרם שחישבנו בסעיף ב׳ ישמש נקודת מוצא.
583.7|negative|grid|a|I_0\approx8.90175-j4.53989\,\mathrm A|8|החלק המדומה של זרם ההשוואה שלילי|נכתוב את המספר כולו בסוגריים.
587.2|minus|grid|ab|16|8|מפזרים את המינוס|מחסרים את החלק הממשי ומחסרים מספר שלילי בחלק המדומה.
591|plus|grid|ab|-I_0\approx-8.90175+j4.53989\,\mathrm A|8|מינוס של מינוס הופך לפלוס|לחלק המדומה הקודם מוסיפים כ־4.54 אמפר.
598|corrected|table|ab|I_{AB}\approx114.63-j49.93\,\mathrm A|8|אחרי התיקון · 114.63 פחות j49.93 אמפר|זה הזרם כשהמקור הימני ב־404 וולט וכל הצרכנים מחוברים.
608.5|again|junction|wire|||האם לחסר שוב את זרם ההשוואה?|שימו לב אם התוצאה שממנה מתחילים כבר כוללת את התיקון.
619.5|once|grid|wire||8|מתקנים פעם אחת בלבד לכל קטע|אם מתחילים מכל שורה מקורית בסעיף ב׳, מחסרים ממנה את זרם ההשוואה. אם ממשיכים מהזרם המתוקן, התיקון כבר בפנים.
625.9|ansReal|junction|B|I_{BC}=I_{AB}-I_B||ממשיכים מהקטע המתוקן|מחסרים רק את זרם הצרכן שמסתעף בצומת B.
630.1|bcActual|table|bc|I_{BC}\approx68.67-j3.97\,\mathrm A||הקטע השני אחרי התיקון|נשתמש בתוצאה הזו בחיסור הבא.
633.7|carry|junction|C|I_{CD}=I_{BC}-I_C||ההשפעה עוברת עם התוצאה הקודמת|קיבלנו בערך מינוס 17.93 ועוד j49.71 אמפר.
638|actualList|table|c|\begin{gathered}I_{DE}=I_{CD}-I_D\\I_{EF}=I_{DE}-I_E\end{gathered}||תשובה ג׳ · חמישה זרמים בפועל|שומרים את כל הספרות להמשך ורק את התוצאות המוצגות מעגלים.
645.7|d|scan|d|||סעיף ד׳ · מהו המתח המזערי והיכן הוא מתקבל?|נאתר מועמד לפי הזרמים ונבדוק את גודל המתח בכל צומת.
655|inspectList|table|cd|||בודקים את הסימן של החלק הממשי|בקטע BC הוא חיובי ובקטע CD הוא שלילי.
660.1|suspect|grid|node|||בודקים תחילה את C|שני חצים מצביעים אל אותה הסתעפות.
668.1|meet|grid|node|||דיוק · היפוך הסימן הוא רמז|גם הרכיב המדומה משפיע על המפל. נוכיח את מיקום המינימום בהשוואת המתחים.
677.2|drop|grid|d||7|עמ׳ 7 · טבלת מפל מתח בוולטים|בוחרים רשת תלת־פאזית ושיטת זרמי קטעים. מתחילים בשני הקטעים מ־A עד C.
683.5|reactive|grid|cd|I_{ri}=-\operatorname{Im}(\overline I_i)|7|שומרים על סימן הרכיב ההיגבי|לשיטת הטבלה מכפילים את החלק המדומה החתום במינוס אחת.
689.5|example|table|ab|I_{r,AB}=-(-49.9341)=49.9341\,\mathrm A|7|דוגמה בקטע הראשון|בכפל מרוכב ישיר נשאיר את הזרם בצורתו המקורית. היפוך הסימן הנוסף שייך לטבלה בלבד.
695.2|ohm|grid|wire|z=\frac{1}{34\cdot50}+j\frac{0.3}{1000}\ \mathrm{\Omega/m}|8|פיתוח בעזרת חוק אוהם · העכבה למטר|נכפיל את עכבת כל קטע בזרם המרוכב שלו. מעבר ממפל מופע לקווי נעשה באותו ייחוס זוויתי.
700.6|toB|profile|ab|U_B=400-\sqrt3\cdot z\cdot70 I_{AB}||מפחיתים את המפל בקטע הראשון|מתקבל מתח מרוכב של כ־390.0085 פחות j0.6081 וולט.
706.5|toC|profile|bc|17||מוסיפים את מפל הקטע השני|מחסרים ממתח B את המפל ב־80 המטרים הבאים עם הזרם של BC.
709.1|modulus|profile|node|18||ב־C מתקבלים כ־384.26 וולט|לאחר החיסור המרוכב לוקחים גודל. הערך לפני עיגול הוא 384.2591 וולט.
714.6|method|compare|d|\Delta U\approx13.77259+1.98109=15.75368\,\mathrm V|7|תיקון להקלטה · בטבלה מתקבלים 384.25 וולט|מ־400 וולט מחסרים את סכום שני רכיבי המפל ומקבלים 384.2463 וולט.
721.8|difference|compare|d|\sqrt{384.2463^2+3.13954^2}\approx384.2591\,\mathrm V|7|בחישוב המרוכב מתקבלים 384.26 וולט|הפרש של כ־0.013 וולט לפני עיגול. המפל לפי הטבלה מביא בחשבון את ההיטל האורכי.
729.6|full|compare|d|\overline U_C\approx384.2463-j3.13954\,\mathrm V||מה הופך את החישוב המרוכב למדויק יותר?|בחישוב הגודל נכלל גם הרכיב הניצב. ההנחה של זרמי עומס קבועים נשמרת בשתי הדרכים.
734|confirm|profile|node|||עכשיו נבדוק את שאר הצמתים|המתח ב־C נמוך ממתח B. עדיין נותרו הצמתים שמימין.
742|walk|profile|wire|\overline U_{k+1}=\overline U_k-\sqrt3\cdot z\cdot l_k\overline I_k||ממשיכים מצומת לצומת|בכל צעד מחסרים מפל מרוכב נוסף. את גודל המתח מחשבים בנפרד לצורך ההשוואה.
752|slopes|profile|d|||המתח יורד עד C ועולה אחריו|ב־D מתקבלים כ־386.93 וולט וב־E כ־390.08 וולט.
758.4|endpoint|profile|right|U_F\approx404\,\mathrm V||בדיקת סגירה · מגיעים ל־404 וולט|חישוב עם ספרות מלאות מחזיר את המתח המקורי בקצה הימני.
767.9|closure|profile|d|U_{\min}=\lvert\overline U_C\rvert\approx384.26\,\mathrm V||תשובה ד׳ · 384.26 וולט בצומת C|מדובר במתח קווי. השווינו את הגדלים בכל ארבע ההסתעפויות ובשני המקורות.
777.4|summary|scan|parts|||סיכום · שלושה מצבי רשת ובדיקת מתח|נחזור לארבע התשובות לפי סדר הסעיפים.
780.4|answerOne|grid|a|\operatorname{Re}(I_0)\approx8.90\,\mathrm A|8|א׳ · 8.90 אמפר מימין לשמאל|הרכיב הפעיל מכוון מ־F אל A.
782.5|answerTwo|table|b|||ב׳ · מקורות שווים|זרמי הצרכנים מתחלקים בין שני המקורות.
784.6|answerC|table|c|||ג׳ · זרמי הקטעים בפועל|זרם ההשוואה נכלל פעם אחת בכל זרם קטע.
787.4|answerD|profile|d|||ד׳ · 384.26 וולט ב־C|בדיקת הקצה הימני החזירה 404 וולט.
791.7|challenge|scan|b|||שאלת הבנה · אילו זרמים ייעלמו?|הפעם נניח שמתחי הקצוות שווים דווקא ל־404 וולט.
796.3|bothSides|grid|wire|U_A=U_F=404\,\mathrm V||שני הקצוות באותו מתח ובאותו מופע|ארבעת הצרכנים נשארים מחוברים.
805.7|stillLoads|grid|loads|I_0=0\,\mathrm A|8|רק זרם ההשוואה מתאפס|אין הפרש מתח בין המקורות. לצרכנים עדיין נדרש זרם.
813.3|yesLoads|grid|loads||8|זרמי העומסים נשארים|שני הקצוות משתתפים בהזנת העומסים.
823.5|extension|grid|all|||הרחבה לימודית · מה קורה לאורך יממה?|החישוב בשאלה הוא למצב נתון. ברשת אמיתית הצריכה והייצור יכולים להשתנות.
834.1|solar|grid|right|||אפס ייצור סולרי אינו בהכרח אפס מתח|כדי לחשב את השינוי נחוצים מתחי המקורות בפועל ומצב החיבור שלהם.
841.8|variation|grid|wire|||האם הזרם יחליף כיוון?|אין בשאלה פרופיל מתחים לאורך היום. אי אפשר להסיק ממנה כמה פעמים ישתנה הכיוון.
848.1|heating|grid|metal|||חימום המוליך תלוי בגודל הזרם|היפוך כיוון כשלעצמו אינו משנה את הפסדי החימום באותה התנגדות ובאותו גודל זרם.
854.9|limits|grid|all|||הדוגמה היא רשת של 400 וולט|כדי להעריך בלאי נדרשים גם נתוני התקנה, טמפרטורה ועומס לאורך זמן.
864.1|end|profile|d|||לוקחים לתרגיל הבא|מסמנים כיוון ייחוס אחד, שומרים זרמים מרוכבים ובודקים את המתח בקצה השני.
`,[
 'ללא צרכנים זורם רכיב פעיל של 8.90 אמפר מ־F אל A. שומרים גם את הרכיב המדומה.',
 'כששני המקורות ב־400 וולט זרם ההשוואה מתאפס. בקטע הראשון מתקבלים כ־123.53 פחות j54.47 אמפר.',
 'כשהמקור הימני ב־404 וולט, מחסרים את זרם ההשוואה בכיוון הייחוס שנבחר. בקטע הראשון מתקבלים כ־114.63 פחות j49.93 אמפר.',
 'המתח הקווי הנמוך ביותר כ־384.26 וולט בצומת C. בהמשך חוזרים ל־404 וולט בקצה הימני.'
],{
 capacitor:['איזה צרכן קיבולי?','הצרכן בצומת C','הצרכן בצומת D','האות C מתחת לצרכן בצומת D מציינת עומס קיבולי.',1],
 units:['באיזה אורך כופלים היגב שניתן באוהם לקילומטר?','0.35 קילומטר','350 קילומטר','350 מטר הם 0.35 קילומטר.'],
 lever:['באיזה מרחק מכפילים את זרם B לחישוב הזרם שמספק A במתחים שווים?','70 מטר','280 מטר','משתמשים במרחק עד המקור הנגדי F.',1],
 once:['מתחילים מהזרם המתוקן בקטע AB. מה מחסרים בצומת B?','רק את זרם הצרכן B','גם את זרם ההשוואה','הזרם המתוקן כבר כולל את הפרש המתחים.'],
 meet:['האם היפוך הסימן של החלק הממשי מספיק להוכחת מתח מזערי?','כן','לא','גם החלק המדומה משפיע. משווים את גדלי המתחים בכל הצמתים.',1],
 challenge:['כאשר שני המקורות באותו מתח ובאותו מופע, מה מתאפס?','זרם ההשוואה','כל זרמי הצרכנים','הפרש מתחי המקורות מתאפס, אך הצרכנים עדיין מקבלים זרם.']
},views);
const starts=new Map(rows.map(([at,id])=>[id,at]));
function clock(t,id){return starts.get(id)+t}

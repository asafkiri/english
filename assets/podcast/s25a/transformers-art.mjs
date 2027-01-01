// Summer A 2025, question 4. All progress is local to a cue. Rewinding
// reconstructs the selected diagram without a later answer or stale highlight.
import {sky,gold,mint,pink,pale,dim,box,text,lerp,path,line,dot,arrow,flow} from '../s26/board.mjs';

const ink='#0e2235',panel='#18374f',copper='#ffaf78',dash='stroke-dasharray="10 10"';
const head=s=>text(360,36,s,pale,32);
const foot=(s,c=pale)=>box(7,368,706,56,panel)+text(360,406,s,c,30);
const ring=(x,y,r,c,w=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const trace=(d,c,t,delay=0,span=1,w=6)=>path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,delay,span))+'"');
const mark=(x,y,c,t,w=100)=>line(x-w/2,y,x-w/2+w*lerp(t,0,.65),y,c,5);
const symbol=(x,y,c)=>ring(x,y-16,27,c,5)+ring(x,y+16,27,c,5);
const flash=(x,y)=>'<path d="M'+x+' '+y+'l-24 37h21l-12 31 42-45h-22z" fill="'+pink+'"/>';

// On the one-line diagram, the third transformer is a spare. An open
// secondary switch says nothing about its primary-side connection.
function factory(t,id){
 const site=id==='site',fault=['open','parallel','ik1','ik2'].includes(id);
 const parallel=['parallel','ik2'].includes(id),withTie=!site;
 const title={site:'שלושה שנאים במפעל',network:'שני שנאים נושאים את העומס',tie:'המקשר בין שני השדות',open:'קצר בשדה הראשון · מקשר פתוח',
  parallel:'קצר בשדה הראשון · מקשר סגור',ik1:'מקור אחד מזין את הקצר',ik2:'שני מקורות מזינים את הקצר'};
 let s=head(title[id])+line(107,78,609,78,sky,6)+line(358,54,358,78,sky,6)+dot(358,78,sky);
 for(const [i,x] of [107,358,609].entries()){
  const spare=!site&&i===2,on=!site&&!spare&&(!fault||i===0||parallel),c=spare?dim:on?fault?pink:mint:sky;
  s+=(spare?line(x,78,x,123,c,4,dash):on?flow('M'+x+' 78V123',t,c):line(x,78,x,123,c,5))
    +symbol(x,166,c)+text(x+70,175,'T'+(i+1),c,29);
  if(spare){
   s+=line(x,209,x,229,c,5)+dot(x,229,c,6)+line(x,229,x+28,262,c,5)+dot(x,267,c,6)
    +text(x,327,'גיבוי',pale,30);
  }else{
   s+=(on?flow('M'+x+' 209V275',t,c):line(x,209,x,275,c,6))
    +line(x-60,275,x+60,275,c,7);
   if(site)s+=text(x,330,'שדה '+(i+1),pale,28);
   else if(!fault){
    for(const dx of [-54,-18,18,54])s+=line(x+dx,275,x+dx,297,c,4)+box(x+dx-10,297,20,16,panel,c,3);
    s+=text(x,348,'4 לוחות',pale,28);
   }
  }
 }
 if(withTie){
  s+=line(167,275,200,275,sky,5)+line(265,275,298,275,sky,5)
    +line(200,275,265,parallel?275:238,gold,6)+dot(200,275,gold,7)+dot(265,275,gold,7);
  if(parallel)s+=flow('M358 275H107',t,pink)+line(265,275,200,275,gold,6)+dot(200,275,gold,7)+dot(265,275,gold,7)+arrow(258,275,208,275,pale,t,0,3);
  if(!fault)s+=text(234,221,'פתוח',gold,26);
 }
 if(fault){
  s+=flow('M107 275V300',t,pink)+flash(107,290)
   +text(358,337,parallel?'מקשר סגור':'מקשר פתוח',gold,28);
 }
 const bottom={site:'לכל שנאי חיבור נפרד ללוח הראשי',network:'הטבלה מתארת קבוצה אחת של לוחות',tie:'כשהמקשר פתוח השדות נפרדים',
  open:'השנאי השני אינו מזין את הקצר',parallel:'רק בהנחה שהפעלה במקביל מותרת',ik1:'24.88 kA',ik2:'44.31 kA'};
 return s+foot(bottom[id],id.startsWith('ik')?pink:pale);
}

function label(t,id){
 const grid=id==='grid',rated=['ratedI','rated'].includes(id),losses=id==='losses';
 const [title,upper,lower,caption]={
  grid:['רשת המתח הגבוה','33 kV','125 MVA','הספק הקצר של הרשת'],
  rating:['נתוני שנאי אחד','33 / 0.4 kV','1,250 kVA','צד המתח הנמוך · 400 וולט'],
  plate:['קבוצת חיבורים ומתח קצר','Dyn1','7%','אותם נתונים בשלושת השנאים'],
  losses:['הפסדים בשנאי אחד','5.88 kW','20 kW','הפסדי הנחושת נתונים בעומס נקוב'],
  ratedI:['זרם נקוב בצד המשני','1,250 kVA','400 V','מציבים הספק מדומה ומתח שלוב'],
  rated:['זרם נקוב בצד המשני','1,250 kVA','400 V','1,804.22 A']
 }[id];
 const left=grid?['מתח הרשת','הספק קצר']:losses?['ריקם','נחושת']:id==='plate'?['חיבורים','מתח קצר']:rated?['הספק נקוב','מתח שלוב']:['יחס מתחים','הספק נקוב'];
 let s=head(title)+box(298,66,404,276,panel,dim)+line(318,204,682,204,dim,3);
 for(const [i,a] of [upper,lower].entries()){
  const y=119+i*135,c=i?gold:sky;
  s+=text(500,y,left[i],pale,30)+text(500,y+52,a,c,38)+trace('M319 '+(y-31)+'v86',c,t,.55*i);
 }
 if(grid){
  s+=path('M76 328L135 78L194 328M100 228L186 293H84L170 228H100M64 120H206L135 78L64 120M39 183H231L135 138L39 183',sky,5)
   +line(44,328,226,328,dim,5);
  for(const x of [39,64,206,231])s+=flow('M'+x+' '+([39,231].includes(x)?183:120)+'v32',t,gold);
 }else{
  s+=flow('M131 59V109',t,sky)+ring(131,164,55,sky,7)+ring(131,235,55,gold,7)+flow('M131 290V345',t,gold);
  if(id==='plate')s+=path('M131 129l-19 33h38z',sky,4)+path('M113 236l18 15 18-15m-18 15v23',gold,4);
  if(rated)s+=arrow(131,296,131,346,gold,t)+text(200,335,'I',gold,30);
 }
 return s+foot(caption,id==='rated'?mint:pale);
}

const boards=[[250,'0.85','212.5','131.696'],[160,'0.9','144','69.742'],[120,'0.83','99.6','66.932'],[135,'0.8','108','81']];
function loads(t,id){
 const partial=id.startsWith('p'),input=id.startsWith('data'),sum=id==='sumP'||id==='totals',last=sum?4:Number(id.slice(-1));
 let s=head(input?'נתוני ארבעת הלוחות':'הספקי הלוחות של שנאי אחד');
 const cols=input?[595,359,126]:[618,387,130];
 for(const [i,label] of (input?['לוח','S  [kVA]','cos φ']:['לוח','P  [kW]','Q  [kvar]']).entries())
  s+=text(cols[i],88,label,[pale,mint,gold][i],30);
 for(const [i,row] of boards.entries()){
  const y=102+64*i,focus=i+1===last&&!sum,show=input||i<last;
  s+=box(15,y,690,56,focus?panel:ink,focus?sky:dim,7)+text(cols[0],y+39,i+1,pale,31);
  for(const j of [1,2]){
   const x=cols[j],c=j===1?mint:gold;
   s+=text(x,y+39,show&&!(partial&&focus&&j===2)?row[(input?0:2)+j-1]:'—',show?c:dim,32);
   if(focus&&!(partial&&j===2))s+=mark(x,y+49,c,t,118);
  }
 }
 if(!sum)return s+foot(input?'כל הלוחות השראתיים':'שומרים את התוצאות לפני עיגול');
 return s+box(7,368,706,56,panel)+text(cols[0],406,'סכום',pale,30)+text(cols[1],406,'564.1',mint,32)
  +text(cols[2],406,id==='totals'?'349.37':'?',gold,32)+mark(cols[id==='totals'?2:1],417,sky,t,144);
}

function triangle(t,id){
 const stages=['triangle','first','angle','active','parts'],i=stages.indexOf(id);
 const title=['משולש ההספקים','לוח ראשון · מקדם הספק 0.85','הזווית של לוח 1','הרכיב הפעיל','הרכיב התגובתי'];
 const bottom=['השראות · הרכיב התגובתי חיובי','SHIFT  →  cos  →  0.85  →  )','מצב מעלות במחשבון','ההיטל האופקי של ההספק המדומה','ההיטל האנכי של ההספק המדומה'];
 return head(title[i])+path('M44 307H420V74Z',dim,3,dash)+path('M399 307v-21h21',dim,4)
  +arrow(44,307,420,74,sky,t)+arrow(44,307,420,307,mint,t,.15)+arrow(420,307,420,74,gold,t,.32)
  +path('M125 307A81 81 0 0 0 113 264',pale,4)+text(209,286,i>=2?'31.79°':'φ',pale,31)
  +text(154,152,i===0?'S':'250 kVA',sky,35)
  +text(234,349,i>=3?'212.5 kW':'P',mint,32)+text(565,198,i>=4?'131.696 kvar':'Q',gold,32)
  +foot(bottom[i]);
}

function compensate(t,id){
 const remain=id!=='goal',answer=id==='offset';
 const startY=59,endY=172,xx=476;
 let s=head('תיקון מקדם ההספק ל־0.94')
  +path('M36 332L476 59V332',dim,5,dash)+arrow(36,332,476,332,mint,t)
  +text(256,363,'564.1 kW',mint,29)+text(167,153,'לפני התיקון',sky,28)
  +trace('M36 332L476 '+endY,sky,t,.16)+text(355,280,'אחרי התיקון',sky,27)
  +text(590,82,'349.37 kvar',pale,30)
  +arrow(xx,332,xx,endY,gold,t,.32)
  +text(597,278,remain?'204.741 kvar':'?',gold,29);
 if(remain)s+=arrow(xx,startY,xx,endY,mint,t,.12)+text(597,151,answer?'144.63 kvar':'?',mint,29);
 return s+foot(answer?'הסוללה מספקת את ההפרש':'ההספק הפעיל נשאר קבוע',answer?mint:pale);
}

function capacitors(t,id){
 const wrong=id==='wrong',known=id==='nameplate'||id==='pairs'||id==='resultA',ratio=id==='square';
 const title=wrong?'בדיקת דירוג קטן מדי':known?'אותה סוללה בשני מתחים':'הספק סוללת הקבלים';
 let s=head(title);
 for(const [i,x] of [184,536].entries()){
  const c=i?gold:mint,w=180*(i?1:(400/480)**2);
  const value=wrong?(i?'144.63':'100.44'):i?(known?'208.27':'?'):'144.63';
  s+=box(x-168,56,336,292,panel,c)
   +text(x,103,i?'דירוג · 480 וולט':'במפעל · 400 וולט',c,31)
   +line(x-117,175,x-17,175,dim,5)+line(x+17,175,x+117,175,dim,5)
   +trace('M'+(x-117)+' 175h100m34 0h100',c,t)+line(x-17,136,x-17,214,c,7)+line(x+17,136,x+17,214,c,7)
   +box(x-90,237,180,13,ink)+box(x-90,237,w*lerp(t,.15),13,c)
   +text(x,311,value+' kvar',wrong?pink:pale,36);
 }
 if(id==='resultA')return s+foot('העמסת שנאי אחד אחרי הפיצוי · 48.01%',mint);
 if(wrong)return s+foot('הסוללה אינה מספקת את הדרוש במפעל',pink);
 if(ratio)return s+foot('69.44% מההספק הנקוב',mint);
 return s+foot(known?'נשמור כל הספק עם המתח המתאים לו':'ההספק יורד כשמתח ההזנה יורד');
}

function loading(t,id){
 const ratio=600.106/1250;
 let s=head('העמסת שנאי אחד אחרי הפיצוי')+text(360,113,'1,250 kVA',sky,36);
 s+=path('M48 155v-17h624v17',sky,4)+box(48,170,624,76,panel,sky)
  +box(50,172,620*ratio*lerp(t),72,mint,'none',10)
  +path('M48 260v17h'+(624*ratio)+'v-17',mint,4)
  +text(204,333,'600.106 kVA',mint,35);
 return s+(id==='beta'?foot('48.01%',mint):foot('משווים לעומס הנקוב של השנאי'));
}

// The two line currents correspond to the same capacitor bank at two
// different line voltages. Only the marked rating is used for the switch.
function currents(t,id){
 const two=id!=='operating',trap=id==='trap',basis=id==='basis',req=id==='required',br=id==='breaker';
 let s=head(trap?'טעות · בחירה לפי זרם העבודה':basis||req||br?'ציוד רגיל למיתוג הסוללה':'זרם סוללת הקבלים');
 for(const [i,x] of [181,539].entries()){
  const c=i?gold:trap?pink:sky;
  s+=box(x-168,62,336,185,panel,c)+text(x,108,i?'דירוג הסוללה':'ברשת המפעל',c,30)
   +text(x,164,i?'480 V':'400 V',pale,32)+text(x,218,i?(two?'250.50 A':'?'):'208.75 A',c,35);
 }
 if(!two||id==='nominal'){
  for(const [i,x] of [181,539].entries()){
   if(i&&!two)continue;
   s+=box(x-142,284,284,30,panel)+box(x-142,284,(i?266:222)*lerp(t),30,i?gold:sky);
  }
  return s+foot(two?'הזרם הנקוב שייך למתח הנקוב':'מתח הרשת נמוך מהמתח הנקוב');
 }
 const x=trap?181:539,c=trap?pink:mint;
 s+=arrow(x,249,x,290,c,t)+box(x-150,292,300,60,panel,c)
  +text(x,333,trap?'298.52 A':basis?'× 1.43':'358.22 A',c,33);
 return s+foot(trap?'315 אמפר · בחירה שגויה':br?'בדוגמה בוחרים 400 אמפר':basis?'מתחילים בזרם הקבל הנקוב':'מחפשים את הדרגה הבאה',c);
}

function wireTable(t,id){
 const permit=['permit','smallAlt','alternative'].includes(id),first=id==='small'||id==='smallAlt',last=id==='pick'||id==='alternative';
 const values=permit?[[70,220],[95,267]]:[[150,356],[185,407]];
 const labels=permit?['היתר · בכפוף להגנת קצר','250.50 A']:['בחירה לפי המבטח','400 A'];
 let s=head('טבלה 90.5 · נחושת תלת־מופעית')+text(489,95,labels[0],pale,28)
  +text(143,95,labels[1],gold,30)+text(518,160,'חתך בממ״ר',sky,30)+text(200,160,'זרם מותר באמפר',mint,29);
 s+=trace('M57 173H339',mint,t)+trace('M392 173H647',sky,t,.25);
 for(const [i,[area,I]] of values.entries()){
  const y=189+i*84,lookup=id==='find185'||(!i&&id==='find150'),show=last||(!i&&(first||id==='find185')),c=show?(i?mint:pink):lookup?gold:dim;
  s+=box(29,y,662,76,show?panel:ink,c)+text(519,y+51,show||lookup?area:'—',c,36)
   +text(200,y+51,show?I:'—',c,36);
  if(show||lookup)s+=arrow(447,y+37,295,y+37,c,t,i*.35,5);
 }
 return s+foot(last?(permit?'אפשרות מותנית בהגנת קצר מתאימה':'הזרם המותר מספיק בדוגמה'):first?'הזרם המותר נמוך מהדרישה':'נחפש את השורה הראשונה שמספיקה',last?mint:first?pink:pale);
}
function wireChoice(t){
 let s=head('דוגמת בחירה · מפסק 400 אמפר');
 for(const [j,x] of [180,540].entries()){
  const c=j?gold:mint,r=74*Math.sqrt((j?95:185)/185);
  s+=text(x,98,j?'לפי ההיתר':'לפי המבטח',c,31)+dot(x,210,ink,r+10)+ring(x,210,r+5,c,9)
   +dot(x,210,copper,(r-4)*lerp(t,.25*j))+text(x,344,(j?95:185)+' mm²',pale,35);
 }
 return s+foot('השימוש בהיתר מותנה בהגנת קצר מתאימה');
}

// Real and imaginary components drawn to scale. In particular X_TR and
// the magnitude of Z_TR are close but are not interchangeable.
function impedance(t,id){
 const i=['zt','zval','r','rval','xval'].indexOf(id),end=365,base=308;
 const right=end+235*2.048/8.722803;
 let s=head('משולש העכבה · שנאי אחד')+path('M365 308H'+right+'V73Z',dim,4,dash)
  +path('M'+(right-15)+' 308v-15h15',dim,3)
  +text(195,168,'Z',sky,33)+text(195,216,i>0?'8.96 mΩ':'?',sky,33)
  +text(572,168,'X',gold,33)+text(572,216,i===4?'8.7228 mΩ':'?',gold,33)
  +text(383,353,i>=3?'R = 2.048 mΩ':'R',mint,31)
  +arrow(end,base,right,73,sky,t,0,6)+arrow(end,base,right,base,mint,t,.26,5)+arrow(right,base,right,73,gold,t,.47,5);
 return s+foot(['מתח הקצר קובע את גודל העכבה','היתר מייצג את גודל העכבה','הפסדי הנחושת הנקובים · 20 קילוואט','ההתנגדות היא הרכיב האופקי','ההיגב הוא הרכיב האנכי'][i]);
}

const coil=(x,y,c)=>path('M'+x+' '+y+'q11-40 22 0q11-40 22 0q11-40 22 0q11-40 22 0',c,5);
function equivalent(t,id){
 const grid=id==='gridX'||id==='xg',parallel=['half','sum2','abs2','why'].includes(id);
 const sum=['sum1','sum2','abs1','abs2'].includes(id),mag=id==='abs1'||id==='abs2';
 let s=head(grid?'היגב הרשת בצד המתח הנמוך':parallel?'שני שנאים · רשת משותפת':'רשת ושנאי אחד בטור');
 s+=ring(47,204,29,pale)+path('M28 204q9-26 19 0t19 0',sky,4)
  +flow('M76 204H129',t,sky)+coil(129,204,sky)+flow('M217 204H270',t,sky)
  +text(153,107,'רשת',sky,29)+text(153,153,id==='gridX'?'?':'1.28 mΩ',sky,30);
 if(grid){
  s+=flow('M270 204H386',t,sky)+box(386,103,294,202,panel,sky)
   +text(533,158,'הצבה בצד הנמוך',pale,30)+text(533,215,'400 V',mint,33)+text(533,269,'125 MVA',gold,33);
 }else{
  const levels=parallel?[119,289]:[204];
  for(const [j,y] of levels.entries()){
   s+=flow('M270 204V'+y+'H341',t,mint)
    +box(341,y-39,205,78,panel,mint)
    +text(443,y+11,'שנאי '+(1+j),pale,31)+flow('M546 '+y+'H600V204',t,mint)
    +arrow(292,y,337,y,mint,t,0,4);
  }
  s+=dot(270,204,sky)+dot(600,204,mint)+flow('M600 204H671',t,pink)+flash(672,170);
  if(sum){
   s+=text(171,276,parallel?'R = 1.024':'R = 2.048',mint,29)
    +text(171,324,parallel?'X ≈ 5.6414':'X ≈ 10.0028',gold,29);
  }
 }
 const caption=grid?'מתייחסים למתח 400 וולט בהדקים':mag?(parallel?'5.7336 mΩ':'10.2103 mΩ'):
  sum?'רכיבי העכבה הכוללת במילי־אוהם':id==='why'?'הזרם מתפצל רק אחרי היגב הרשת':'רק עכבת השנאי נחצית';
 return s+foot(caption,mag?mint:pale);
}
function faultCompare(t){
 let s=head('קצר מרבי בלוח הראשי');
 for(const [j,[label,v]] of [['מקשר פתוח',24.88],['שניים במקביל',44.31]].entries()){
  const y=111+153*j,c=j?pink:gold;
  s+=text(540,y,label,pale,31)+text(169,y,v+' kA',c,35)
   +box(40,y+25,640,37,panel)+box(40,y+25,v*14*lerp(t,j*.27),37,c);
 }
 return s+foot('הערך הגבוה מותנה בהיתר לעבוד במקביל');
}

function paths(t,id){
 const unknown=id==='pe',single=id==='single',parallel=id==='splitBoth';
 const title=unknown?'מה נתון על נתיב החזרה?':single?'מקרה אחר · מוליך הגנה יחיד':'הנחה · שישה נתיבי חזרה שווים';
 let s=head(title)+box(474,60,225,290,panel,dim)+box(22,60,212,290,panel,dim)
  +text(584,124,'לוח',pale,34)+text(128,124,'מקור',pale,34)
  +flow('M128 163H576',t,gold)+arrow(298,163,396,163,gold,t)
  +text(348,135,'L',gold,32)+flash(576,159)+text(587,321,'תקלה',pink,30)
  +text(122,316,'חזרה',mint,30)+line(128,238,128,163,sky,5)
  +dot(128,199,ink,29)+ring(128,199,28,sky)+path('M110 199q9-25 18 0t18 0',sky,4);
 if(unknown){
  s+=path('M575 226v43H426M274 269H128V236',mint,5,dash)
   +text(350,276,'?',gold,45)+text(350,342,'PE',mint,30);
 }else{
  s+=flow('M575 226V270H462',t,mint)+flow('M248 270H128V236',t,mint);
  if(single)s+=flow('M462 270H248',t,mint)+arrow(402,270,303,270,mint,t);
  else{
   s+=line(462,202,462,337,mint,6)+line(248,202,248,337,mint,6);
   for(let j=0;j<6;j++){
    const y=202+27*j;
    s+=flow('M462 '+y+'H248',t+j*.14,mint)+arrow(401,y,329,y,mint,t,.12*j,4);
   }
  }
 }
 return s+foot(unknown?'מספר נתיבי ההגנה לא פורט':single?'מלוא זרם התקלה חוזר במוליך אחד':
  parallel?'7,384.39 A':id==='split'?'4,146.69 A':'חלוקה שווה רק אם העכבות שוות',unknown?gold:mint);
}

function kTable(t,id){
 const show=id==='k';
 let s=head('מקדם החומר · טבלת תקנה 10');
 const labels=[['סוג המוליך','70°C','90°C'],['נחושת',show?115:'?',143],['אלומיניום',76,94]];
 for(const [i,row] of labels.entries()){
  for(const [j,v] of row.entries()){
   const x=475-j*228,y=70+i*94,selected=i===1&&j===1,c=selected?mint:i===1||j===1?sky:dim;
   s+=box(x,y,220,85,selected?'#134846':panel,c)+text(x+110,y+54,v,selected?mint:pale,selected?40:31);
  }
 }
 s+=trace('M357 145v30M490 208h-60',mint,t,0,.8,6)+mark(357,232,mint,t,120);
 return s+foot(show?'k = 115 A·√s/mm²':'נחושת ובידוד פי־וי־סי',show?mint:pale);
}

function area(t,id){
 const parallel=['sixBoth','sizeBoth'].includes(id),choice=['size','sizeBoth'].includes(id);
 const min=parallel?45.40:25.50,parent=parallel?50:35,smaller=parallel?35:25;
 const limit=parallel?45.4048:25.497,target=parallel?'7,384.39 A':'4,146.69 A';
 const cutoff=id!=='thermal',lower=id==='round'||choice;
 let s=head(parallel?'שני שנאים · חתך לכל נתיב':'שנאי אחד · חתך לכל נתיב');
 s+=text(153,107,target,mint,31)+text(397,107,'0.5 s',sky,31)+text(590,107,'k = 115',gold,31);
 if(!cutoff){
  s+=ring(360,235,91,dim,10)+dot(360,235,copper,80*lerp(t))+
   text(360,249,'?',ink,39)+arrow(137,239,251,239,mint,t)+arrow(582,239,468,239,sky,t);
  return s+foot('מהו שטח החתך המזערי?');
 }
 const x=v=>47+624*(v-smaller+3)/(parent-smaller+6);
 const xMin=x(limit),a=x(smaller),b=x(parent);
 s+=line(47,243,671,243,dim,9)+trace('M'+xMin+' 243H671',mint,t,0,1,9)
  +line(xMin,187,xMin,263,gold,5)+text(xMin,170,min.toFixed(2)+' mm²',gold,31);
 if(lower)s+=dot(a,243,pink,10)+line(a,259,a,302,pink,5)+text(a,344,smaller+' mm²',pink,30);
 if(choice)s+=dot(b,243,mint,10)+line(b,259,b,302,mint,5)+text(b,344,parent+' mm²',mint,30);
 return s+foot(choice?'עולים לחתך התקני הבא':lower?'החתך הקטן אינו מספיק':'הגבול התחתון לפי הבדיקה התרמית',choice?mint:lower?pink:pale);
}

function sizes(t){
 let s=head('חתך תרמי לכל מוליך הגנה בממ״ר');
 for(const [i,row] of [['חזרה','שנאי אחד','שניים במקביל'],['שישה שווים',35,50],['יחיד',185,300]].entries()){
  for(const [j,v] of row.entries()){
   const x=494-j*239,y=65+i*97,c=j===1?sky:j===2?gold:pale;
   s+=box(x,y,214,88,panel,dim)+text(x+107,y+57,v,c,i&&j?38:28);
   if(i&&j)s+=mark(x+107,y+72,c,t,Math.sqrt(v)*8);
  }
 }
 return s+foot('בהנחה שמשתמשים בזרמי סעיף ג׳');
}

// Keep the same total apparent load. A third energized core is counted
// in the iron-loss bar, even with no secondary current.
function share(t,id){
 const all=id==='three'||id==='beta3',hot=id==='hot',show=id!=='three';
 const total=id==='total',w=192*(all ? .320057 : .480085);
 let s=head(total?'שתי קבוצות זהות של לוחות':all?'חלוקה שווה בין שלושה שנאים':hot?'שניים בעומס ואחד בריקם':'שניים בעומס ואחד מנותק');
 for(let j=0;j<3;j++){
  const x=122+238*j,spare=j===2&&!all,on=!spare||hot,c=spare?(hot?gold:dim):mint;
  s+=box(x-109,60,218,286,panel,c)
   +text(x,112,'T'+(j+1),c,33)+symbol(x,203,c)
   +text(x,295,spare?hot?'בריקם':total?'גיבוי':'מנותק':!show?'?':all?'32.01%':'48.01%',c,31);
  if(on)s+=flow('M'+x+' 129V160',t,sky);
  if(!spare)s+=box(x-96,315,192,14,ink)+box(x-96,315,w*lerp(t,.12*j),14,c);
 }
 return s+foot(total?'1,200.213 kVA':hot?'הליבה השלישית נשארת מחושמלת':'העומס הכולל נשאר קבוע');
}

function loss(t,id){
 const cold=id==='cold',hot=['plus','save','summary'].includes(id);
 const count=id==='loss2'?1:hot?3:2;
 const data=[['שניים וגיבוי מנותק',11.76,9.21927],['שלושה בעומס',17.64,6.14618],['שניים וגיבוי בריקם',17.64,9.21927]];
 let s=head('הפסדי הספק כוללים בקילוואט')
  +dot(605,76,sky,10)+text(501,87,'הפסדי ריקם',sky,27)
  +dot(313,76,copper,10)+text(202,87,'הפסדי נחושת',copper,27);
 for(let j=0;j<count;j++){
  const [label,iron,cu]=data[j],y=133+j*84,a=23.6*iron,b=23.6*cu;
  const focus=(cold&&j===0)||(id==='save'&&j===1);
  s+=text(683,y,label,focus?mint:pale,30,'start')+text(32,y,(iron+cu).toFixed(2)+' kW',focus?mint:pale,30,'start')
   +box(34,y+17,652,25,panel)+box(34,y+17,a*lerp(t,0,.55),25,sky,'none',4)+box(34+a,y+17,b*lerp(t,.55,.6),25,copper,'none',4);
 }
 if(count===1){
  s+=text(172,230,'11.76 kW',sky,31)+text(423,230,'9.22 kW',copper,31)
   +line(423,199,423,177,copper,3)+line(172,199,172,177,sky,3);
 }
 const note=({loss2:'שתי ליבות מחוברות ושתי קבוצות עומס',cold:'בגיבוי מנותק חוסכים 2.81 קילוואט',save:'בחלוקה לשלושה חוסכים 3.07 קילוואט',
  plus:'מוסיפים פעם אחת את הפסדי הריקם',summary:'הבחירה תלויה במצב שנאי הגיבוי'})[id]||'משווים באותו עומס כולל';
 return s+foot(note,cold||id==='save'?mint:pale);
}

function core(t){
 let s=head('שנאי בריקם · המשני פתוח')
  +ring(74,200,32,pale)+path('M54 200q10-28 20 0t20 0',sky,5)
  +path('M74 168V97H216M74 232V302H216',sky,5)
  +box(234,76,244,252,panel,dim)+box(293,133,125,137,ink,dim)
  +path('M261 102H449V301H261Z',gold,7)
  +path('M261 102H449V301H261Z',pale,4,'stroke-dasharray="7 41" stroke-dashoffset="'+(50*Math.sin(t*Math.PI))+'"')
  +path('M500 97H618M500 302H618',dim,5)
  +dot(618,96,pale,8)+dot(618,302,pale,8)+text(613,208,'פתוח',pale,29);
 // The flux reverses in the iron core. The secondary remains open.
 for(const [j,x] of [216,500].entries()){
  const step=j?-98:98,c=j?dim:copper;
  for(let i=0;i<5;i++){
   const y=97+i*41;
   s+=path('M'+x+' '+y+'q'+(step*.5)+' -18 '+step+' 13v9l'+(-step)+' 19v3',c,7);
  }
 }
 return s+foot('הפסדי הריקם · 5.88 קילוואט',gold);
}

const views=(draw,names)=>Object.fromEntries(names.split(' ').map(key=>[key,t=>draw(t,key)]));
export const art={
 ...views(factory,'site network tie open parallel ik1 ik2'),
 ...views(label,'grid rating plate losses ratedI rated'),
 ...views(loads,'data1 data2 data3 data4 row1 p2 row2 p3 row3 p4 row4 sumP totals'),
 ...views(triangle,'triangle first angle active parts'),
 ...views(compensate,'goal remain subtract offset'),
 ...views(capacitors,'volts square wrong nameplate pairs resultA'),
 ...views(loading,'after beta'),
 ...views(currents,'operating nominal trap basis required breaker'),
 ...views(wireTable,'table find150 small find185 pick permit smallAlt alternative'),resultB:wireChoice,
 ...views(impedance,'zt zval r rval xval'),
 ...views(equivalent,'gridX xg half sum1 sum2 abs1 abs2 why'),fault:faultCompare,
 ...views(paths,'pe six split splitBoth single'),
 ...views(kTable,'material k'),
 ...views(area,'thermal min round size sixBoth sizeBoth'),sizes,
 ...views(share,'total two three beta3 hot'),
 ...views(loss,'loss2 loss3 compare cold plus save summary'),core
};

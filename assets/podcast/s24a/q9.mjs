import {build,keys,box,sky,mint,pink,gold,dim,pale,text,line,path,arrow,dot,lerp} from './board.mjs';

// 90624 · page 10. Regions on the 820 × 914 preview of the shared scan.
const regions={
 title:[739,9,69,30],brief:[58,41,749,26],four:[167,41,217,26],ceiling:[284,69,304,27],
 pattern:[487,97,321,28],I:[486,98,70,27],plan:[51,145,700,428],width:[112,147,638,42],
 depth:[52,180,71,390],center:[361,320,138,104],group:[297,281,266,183],one:[301,284,49,52],
 x:[114,302,221,26],y:[314,182,32,122],unit:[485,414,101,72],mobile:[221,345,94,74],
 L:[114,365,156,36],half:[112,342,331,60],axis:[114,332,637,72],eff:[57,639,384,29],
 heights:[211,669,599,30],H:[590,671,220,28],table:[210,670,382,29],a:[95,727,687,30],
 b:[311,755,473,30],c:[20,784,763,87],double:[223,784,463,30],same:[182,816,504,27],
 lift:[446,846,238,25],distance:[242,845,235,27],d:[282,876,502,30]
};
const has=(id,list)=>list.split(' ').includes(id);
const dash='stroke-dasharray="9 9"',bg='#0e293d',lilac='#e2b5ff';
const flat=Math.hypot(3.5,2.5),height=4.8-1,intensity=4500;
const lux=(d,h)=>intensity*Math.cos(Math.atan2(d,h))**3/h**2;
const fixed=4*lux(flat,height),raised=3.5-1;
const gap=raised*Math.tan(Math.acos(Math.cbrt(fixed*raised**2/intensity)));
const corners=[[7,5],[14,5],[7,10],[14,10]];
const ellipse=(x,y,rx,ry,fill,stroke='none')=>
 '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="3"/>';
const poly=(points,color,opacity=1)=>'<polygon points="'+points.map(pt=>pt.join(',')).join(' ')+'" fill="'+color+'" opacity="'+opacity+'"/>';
const lamp=(x,y,c=gold,r=13)=>dot(x,y,c+'36',r+5)+dot(x,y,c,r)+dot(x,y,pale,r*.48);
function ray(x,y,u,v,t,c=gold,delay=0){
 const k=lerp(t,delay,1.35),z=Math.max(t-delay,0)*.62%1;
 return line(x,y,x+(u-x)*k,y+(v-y)*k,c,4)
   +dot(x+(u-x)*z,y+(v-y)*z,pale,5);
}
function rule(x,u,y,label,c,t){
 return line(x,y,u,y,dim,2)+line(x,y-7,x,y+7,c,4)+line(u,y-7,u,y+7,c,4)
   +line(x,y,x+(u-x)*lerp(t),y,c,4)+text((x+u)/2,y+33,label,c,25);
}

// The same four ceiling positions and the same table appear in both views.
function studio(t,id){
 const p=(x,y,z)=>[360+19*(x-10.5)-14*(y-7.5),158+5*(x-10.5)+7*(y-7.5)+23*(4.8-z)];
 const polygon=(l,r,b,f,z)=>[[l,b],[r,b],[r,f],[l,f]].map(([x,y])=>p(x,y,z));
 const floor=polygon(0,21,0,15,0),roof=polygon(0,21,0,15,4.8),[a,b]=p(10.5,7.5,1);
 const move=has(id,'portable prepareMove');
 let s=poly(floor,'#183b52')+poly([floor[3],floor[0],roof[0],roof[3]],sky,.07)
  +poly([floor[0],floor[1],roof[1],roof[0]],sky,.10);
 for(let i=0;i<4;i++){
  const j=(i+1)%4;
  s+=line(...floor[i],...floor[j],dim,3)+line(...floor[i],...roof[i],dim,2,dash)+line(...roof[i],...roof[j],dim,2);
 }
 for(const [x,y] of [[9,6.6],[12,6.6],[12,8.4],[9,8.4]])s+=line(...p(x,y,0),...p(x,y,1),pale,4);
 s+=poly(polygon(8.7,12.3,6.4,8.6,1),mint,.88);
 for(const [i,[x,y]] of corners.entries()){
  const [u,v]=p(x,y,4.8);
  s+=poly([[u,v],[a-23,b-5],[a+23,b+5]],gold,.15*lerp(t,i*.45))
    +ray(u,v,a,b,t,gold,i*.45)+lamp(u,v);
 }
 if(move){
  const x=4.15+1.65*lerp(t,0,2.4),[u,v]=p(x,7.5,3.5);
  s+=line(u,v,...p(x,7.5,0),mint,5)+lamp(u,v,mint)+ray(u,v,a,b,t,mint);
 }
 return s+dot(a,b,pink,8)+text(a+70,b+31,'A',pink,30)+text(360,415,move?'מצרפים גוף נייד לציוד הקבוע':'ארבעה גופים מעל שולחן הצילום',pale,27);
}
function plan(t,id){
 const origin=has(id,'coords roomCenter sourceCoord offsets'),src=has(id,'sourceCoord offsets'),
   sides=has(id,'equal symmetry count combine sum substitute answerA sanity single'),
   W=462,H=330,X=129,Y=50,A=360,B=215,x=src?283:A,y=src?160:B;
 let s=box(X,Y,W,H,'#14324b',dim,0)+line(A,Y,A,Y+H,dim,2,dash)+line(X,B,X+W,B,dim,2,dash)
  +box(A-47,B-23,94,46,'#18485a',mint,3);
 if(origin){
  s+=rule(X,x,68,src?'7 m':'10.5 m',sky,t)+arrow(159,Y,159,y,mint,t,.45,4)
    +line(159,y,x,y,mint,2,dash)+line(x,68,x,y,sky,2,dash)+text(206,src?144:156,src?'5 m':'7.5 m',mint,24);
 }else{
  s+=text(A,36,'21 m',sky,26)+text(67,223,'15 m',sky,26)
   +line(X,Y,X+W*lerp(t),Y,sky,4)+line(X,Y,X,Y+H*lerp(t),sky,4);
 }
 for(const [i,[u,v]] of corners.entries()){
  const l=X+22*u,j=Y+22*v,c=src&&i!==0?dim:gold;
  if(sides||id==='fixedOnly')s+=ray(l,j,A,B,t,gold,i*.42);
  s+=lamp(l,j,c,12);
 }
 s+=dot(A,B,pink,8)+text(A+76,B+10,'A',pink,30);
 if(id==='answerA'||id==='single')s+=text(360,351,id==='single'?'4 × 90.45 lx':'361.80 lx',mint,30);
 else if(sides)s+=text(360,351,'ארבעה מרחקים שווים',gold,26);
 else if(src)s+=text(360,351,'הגוף השמאלי העליון',gold,26);
 else s+=text(360,351,'מבט על',pale,26);
 return s;
}
function legs(t,id){
 const x=160,y=100,u=510,v=350,k=lerp(t),both=id!=='dx',diagonal=has(id,'pythagoras insertD squares distance');
 let s=box(101,57,515,334,bg,dim,7)+text(355,38,'מבט על · קטע מוגדל',pale,27)
  +line(x,y,u,y,dim,2,dash)+line(u,y,u,v,dim,2,dash)
  +line(x,y,x+(u-x)*k,y,sky,6)+text(335,89,'3.5 m',sky,26);
 if(both)s+=line(u,y,u,y+(v-y)*lerp(t,.3),mint,6)+text(563,227,'2.5 m',mint,25)+path('M488 100v22h22',pale,3);
 if(diagonal)s+=line(x,y,x+(u-x)*lerp(t,.65),y+(v-y)*lerp(t,.65),lilac,6)
  +text(248,257,id==='distance'?'d ≈ 4.301 m':'d',lilac,27);
 return s+lamp(x,y)+dot(u,v,pink,9)+text(u+37,v+9,'A',pink,29);
}
function side(t,id,mobile=false){
 const h=mobile?raised:height,d=mobile?gap:flat,S=mobile?82:60,x=236,u=x+d*S,y=66,v=y+h*S,floor=v+S,
  known=mobile?!has(id,'mobileHeight floorRef'):has(id,'heightDone both angle vertical openAngle tangent ratio deg angleA'),
  angles=mobile?!has(id,'mobileHeight floorRef deltaHeight'):!has(id,'surface avoidFloor tableHeight sideView cut H table subtract heightDone'),
  numeric=mobile?has(id,'angleC tanC gapSub shortGap'):id==='angleA',
  knownD=mobile?id==='shortGap':has(id,'cut H table subtract heightDone both angle vertical openAngle tangent ratio deg angleA'),
  given=mobile||has(id,'H table subtract heightDone surface tableHeight');
 let s=text(360,35,mobile?'חתך דרך הגוף הנייד':'חתך מהגוף הקבוע אל השולחן',pale,27)
  +line(40,floor,671,floor,dim,4)+path('M'+(u-43)+' '+floor+'V'+v+'h108V'+floor,sky,5)
  +line(80,y,80,floor,dim,3)+line(74,y,86,y,pale,4)+line(74,floor,86,floor,pale,4)
  +line(x,y,x,floor,dim,3,dash)+line(x,v,u,v,lilac,5)
  +path('M'+(x+18)+' '+v+'v-18h-18',pale,3);
 if(given)s+=text(81,floor+34,mobile?'3.5 m':'4.8 m',sky,26);
 if(given&&!has(id,'H'))s+=text(u+115,v+S*.61,'1 m',sky,26);
 s+=line(x,y,x,y+h*S*lerp(t),mint,5)+text(x-76,(y+v)/2+9,known?'h = '+h+' m':'h',mint,26);
 if(angles){
  const a=Math.atan2(d,h)*lerp(t,0,1.85),r=76;
  s+=path('M'+x+' '+(y+r)+'A76 76 0 0 0 '+(x+r*Math.sin(a))+' '+(y+r*Math.cos(a)),pink,5)
    +text(x+39,y+109,'α',pink,26);
  if(numeric)s+=text(540,110,mobile?'α ≈ 37.34°':'α ≈ 48.54°',pink,28);
 }
 if(!has(id,'avoidFloor tableHeight surface sideView H table'))s+=text((x+u)/2-(mobile?14:0),v+40,knownD?(mobile?'1.91 m':'4.301 m'):'d',lilac,25);
 if(id==='slant'||id==='inverseSquare')s+=text(415,158,'s',gold,28);
 return s+ray(x,y,u,v,t)+lamp(x,y,mobile?mint:gold)+dot(u,v,pink,8)+text(u+53,v-14,'A',pink,27)
  +text(361,floor+34,'רצפה',dim,24);
}
function projection(t){
 // A constant-width pencil of parallel rays has a 1/cos(a) larger footprint.
 const a=.9*lerp(t,.3,4.6),x=169,y=93,u=x+209*Math.tan(a),w=58/Math.cos(a);
 let s=text(360,38,'אותו חתך אלומה · שטח פגיעה משתנה',pale,27)+line(40,302,675,302,sky,3)
  +line(x,y,x,302,dim,3,dash)+ellipse(u,302,w,23,'rgba(255,207,115,'+Math.cos(a)*.8+')',gold)
  +poly([[x-w,y],[x+w,y],[u+w,302],[u-w,302]],gold,.15);
 for(let i=-2;i<=2;i++)s+=ray(x+i*w/2,y,u+i*w/2,302,t,gold);
 return s+line(x-w,y,x+w,y,gold,5)+text(360,383,'ככל שהזווית גדלה, שטח הפגיעה מתרחב',mint,26);
}
function sphere(t,id){
 const full=has(id,'whole halfSphere'),half=has(id,'halfSphere omega isolateFlux fluxInput fluxOne'),
  cone=has(id,'steradian cone candela definitionCd unitCd'),u=360,v=196,r=140;
 let s=ellipse(u,v,r,r,'#14344a',dim)+ellipse(u,v,r,30,'none',dim);
 if(cone){
  const k=lerp(t,.2,2),w=30+45*k;
  s+=poly([[u,v],[u-w,v+118],[u+w,v+118]],gold,.27)+ellipse(u,v+118,w,23,gold+'55',gold)
    +line(u,v,u-w,v+118,gold,4)+line(u,v,u+w,v+118,gold,4)
    +text(548,276,'ω',gold,35);
 }else{
  for(const dir of full?[-1,1]:[1]){
   const active=dir===1||id==='whole',c=active?gold:dim;
   let arcs='';
   for(let i=-3;i<=3;i++)arcs+='M360 196m'+(i*45)+' 0q0 '+(dir*118)+' '+(-45*i)+' '+(dir*140);
   s+=path(arcs,c,2);
   if(active)for(let i=-4;i<=4;i++){
    const a=i*Math.PI/9,k=lerp(t,(i+4)*.22,1.45);
    s+=line(u,v,u+Math.sin(a)*r*k,v+dir*Math.cos(a)*r*k,gold,4);
   }
  }
 }
 if(!full&&!cone)s+=line(u-r-18,v,u+r+18,v,pale,4)+text(360,106,'תקרה',pale,25);
 if(id==='whole')s+=text(360,393,'4π sr',mint,32);
 else if(half)s+=text(360,393,id==='fluxOne'?'Φ ≈ 28,274.33 lm':'ω = 2π sr',mint,30);
 else s+=text(360,393,cone?'זווית מרחבית סביב כיוון אחד':'פיזור אחיד בחצי הכדור התחתון',mint,27);
 return s+lamp(u,v);
}
function electric(t,id){
 const one=has(id,'fluxPower solvePower rating sameRating inputPower watts'),
  together=has(id,'allPower rounding wattsAll powerCheck');
 let s=text(360,42,together?'ארבעה גופים קבועים בלבד':'המרה מחשמל לאור בגוף יחיד',pale,28);
 if(together){
  for(let i=0;i<4;i++){
   const x=129+154*i;
   s+=lamp(x,111,gold,19)+text(x,179,'P'+['₁','₂','₃','₄'][i],pale,28)
    +box(55+i*153,239,153*lerp(t,.5*i),53,i%2?sky:mint,'none',3);
  }
  return s+text(360,368,has(id,'wattsAll powerCheck')?'646.27 W':'4 × P₁',mint,33);
 }
 s+=box(29,139,159,95,bg,sky)+text(109,196,id==='watts'?'161.57 W':'P  [W]',sky,28)
  +arrow(193,186,296,186,sky,t)+lamp(339,186,gold,27)
  +arrow(383,186,494,186,gold,t,1)+box(501,139,194,95,bg,gold)
  +text(598,196,one?'28,274.33 lm':'Φ  [lm]',gold,26);
 return s+text(360,329,has(id,'rating sameRating inputPower watts')?'ηE = 175 lm/W':'ηE = Φ / P',mint,30)
  +text(360,381,'כמה לומנים מפיק כל ואט?',pale,25);
}
function doubleLight(t,id){
 const total=id==='twice',each=has(id,'added twice');
 let s=text(360,42,'הארה בנקודה A',pale,30);
 const items=[['ארבעת הגופים הקבועים',1,gold],['תוספת הגוף הנייד',1,mint],['בסך הכול',2,sky]];
 items.forEach(([label,mult,c],i)=>{
  const y=89+116*i;
  s+=text(177,y,label,pale,25)+text(571,y,i===0||i===1&&each||total? (fixed*mult).toFixed(1)+' lx':i===1?'?':'2 × Eₐ',c,27)
   +box(40,y+16,640,30,bg)+box(40,y+16,320*mult*lerp(t,i*.55),30,c);
 });
 return s;
}
function wall(t,id){
 const x=66,u=633,l=u-gap*54,solved=has(id,'answerC orientation leftSide difference checkSum recapPlace'),
  showShort=!has(id,'measureFrom request centerWall tryAgain questionGap'),showLong=!has(id,'shortOnly beware gapReview');
 let s=line(x,55,x,316,sky,7)+text(156,61,'קיר שמאלי',sky,25)+line(x,316,691,316,dim,4)
   +line(u,262,u,367,dim,3,dash)+line(l,127,l,315,dim,3,dash)+ray(l,127,u,262,t)
   +lamp(l,127,mint)+text(l,88,'גוף נייד',mint,26)+dot(u,262,pink,9)+text(u+31,258,'A',pink,28);
 if(showShort)s+=rule(l,u,271,'1.91 m',lilac,t);
 if(showLong)s+=rule(x,l,174,solved?'L ≈ 8.59 m':'L = ?',sky,t);
 return s+rule(x,u,360,'10.5 m',pale,t);
}
function shower(t,id){
 const water=has(id,'shower drops'),c=water?sky:gold;
 let s=ellipse(360,312,180,46,c+'33',c)+text(360,49,water?'ראש המקלחת':'מקור האור · קנדלה',c,29);
 for(let i=-5;i<=5;i++){
  const p=((t*.8+Math.abs(i)*.23)%1);
  if(water)s+=dot(360+i*(10+18*p),102+210*p*p,sky,6);
  else s+=ray(360,101,360+i*29,311,t,c);
 }
 if(water)s+=path('M302 102Q360 64 418 102Z',pale,7);
 else s+=lamp(360,101);
 return s+text(360,403,water?'מה מגיע לכל חלק ברצפה?':'הארה על השולחן · לוקס',mint,27);
}
// Only the mobile lamp is included in this measurement. Stop at the target.
function moving(t,id){
 const a=1-lerp(t,.15,6.6),d=gap+(4.9-gap)*(id==='fixedI'?1-a:a),at=555,x=at-d*84,
  e=lux(d,raised),w=54*(1+d*d/raised**2)**.5;
 return text(360,42,'הגוף הנייד לבדו · גובה קבוע',pale,27)
   +line(52,300,683,300,sky,4)+ellipse(at,300,w,21,'rgba(255,207,115,'+e/490+')',gold)
   +line(x,90,x,300,dim,3,dash)+ray(x,90,at,300,t)+lamp(x,90)
   +text(x+105,98,'4500 cd',gold,25)+dot(at,300,pink,8)+text(at,269,'A',pink,28)
   +text(183,384,'d = '+d.toFixed(2)+' m',lilac,27)+text(513,384,e.toFixed(1)+' lx',mint,31);
}
const input={
 atan:['DEG    SHIFT   tan (','4.30116  ÷  3.8',')    ='],
 calcA:['4  ×  4500  ×  ( cos ( 48.54 ) )','xⁿ   3    →','÷   3.8   x²   ='],
 fluxKeys:['4500   ×   2   ×   π','='],
 inputPower:['4500   ×   2   ×   π','÷   175   ='],
 rounding:['Ans   ×   4','='],
 fraction:['361.8   ×   2.5   x²','÷   4500   ='],
 cubeKey:['Ans   xⁿ   ( 1 ÷ 3 )','→   ='],
 cosKey:['DEG    SHIFT   cos (','Ans   )   ='],
 gapSub:['2.5   ×   tan ( Ans )','='],
 subtractGap:['21   ÷   2   −   Ans','=']
};
const art={studio,plan,legs,side,projection,sphere,electric,doubleLight,wall,shower,moving,
 mobileSide:(t,id)=>side(t,id,true),pad:(t,id)=>keys(t,input[id],'=  ?')};
export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=build(9,regions,String.raw`
0|intro|studio|brief|||צילום מוצר במרכז הסטודיו|על השולחן מונח המוצר. נבדוק כמה אור מגיע אליו מארבעת גופי התקרה.
9.1|object|plan|center|||מתמקדים בנקודה אחת|נקודה A מסמנת את מרכז השולחן. אפשר לראות את מיקומה גם בשאלה המלאה.
17.8|direction|projection|center|||מדוע משנה זווית הפגיעה?|כשקרן פוגעת במשטח באלכסון, אותה אלומה מכסה שטח גדול יותר.
26.8|scene|studio|group|||גאומטריה של אור|נפריד בין האור שיוצא מהגוף, האור שמגיע לשולחן וההספק החשמלי שדרוש לכך.
39.6|paper|scan|title|||קיץ 2024 מועד א׳ · 90624|שאלה 9 בעמוד 10. השיעור עוקב אחרי כל ארבעת הסעיפים.
49.5|resources|plan|plan|||מכינים את השרטוט ואת הנוסחאון|נשלב את המידות שבאיור עם הנתונים המילוליים שמעליו ומתחתיו.
55.8|original|scan|brief|||שאלון מה״ט · עמ׳ 10|באתר אפשר לפתוח את השאלה המלאה בכל שלב. הסימון יראה היכן מופיע הנתון הנוכחי.
62.6|sketch|scan|plan|||איור 9 · מבט מלמעלה|המידות הכתובות קובעות. השרטוט סכמטי ולכן לא מודדים בו מרחקים בסרגל.
71.4|book|side|center|||נוסחאון מה״ט · פברואר 2026 · עמ׳ 19|בהמשך נחבר בין שרטוט הצד בנוסחאון לבין המבט מלמעלה שבשאלה.
80.1|space|studio|plan|||איך האור מגיע לנקודה במרחב?|הקרן עוברת גם מרחק אופקי וגם הפרש גובה. נזהה כל אחד מהם בנפרד.
89.9|room|plan|plan|||מבט על חדר הצילום|נבחר את הקיר השמאלי ואת הקיר העליון באיור כקווי הייחוס שלנו.
94.8|dims|plan|width|W=21\,\mathrm m,\quad B=15\,\mathrm m||מידות החדר|משמאל לימין 21 מטר. מלמעלה למטה 15 מטר.
100.5|center|scan|center|||A במרכז החדר|האות A מסמנת את נקודת הבדיקה על שולחן התצוגה.
104.6|tableTop|studio|table|||המשטח המואר הוא השולחן|גובה השולחן ישפיע על המרחק האנכי בין המוצר לגוף התאורה.
115.8|four|studio|four|N=4||בתחילה פועלים ארבעה גופים|הגופים הקבועים מותקנים בתקרה. בסעיף א׳ רק הם מאירים.
120.2|rectangle|plan|group|||סימטריה סביב מרכז מלבן|המרווחים בין הגופים הם 7 מטר ו־5 מטר. כל פינה של המלבן רחוקה מהמרכז באותה מידה.
127.6|portable|studio|mobile|||בסעיף ג׳ מצרפים גוף נייד|הגוף בירוק נוסף לגופי התקרה. המרחק שלו מהקיר עדיין אינו ידוע.
135.1|avoidFloor|side|heights|||איפה מסתיים הגובה בנוסחה?|יורדים אנכית מגוף התאורה עד למישור שעובר דרך הנקודה A.
145.1|surface|side|heights|||מישור העבודה עובר דרך A|הקו הסגול הוא המרחק האופקי בגובה השולחן. את הגובה מסמנים בירוק.
152.9|tableHeight|scan|table|h_A=1\,\mathrm m||השולחן גבוה במטר מהרצפה|בכל פעם שמקבלים גובה התקנה מהרצפה יש להפחית את גובה משטח העבודה.
160.5|read|scan|brief|||חוזרים לנוסח השאלה|עמוד 10 מתאר עמדת צילום להשקת מוצר.
170.8|readFour|scan|four|N=4||כמה גופי תאורה קבועים יש?|סופרים את ארבעת העיגולים המסומנים בהצלבה.
175.4|readMount|scan|ceiling|||גובה הגופים הקבועים|הם מותקנים בתקרה, לכן נשתמש בגובה התקרה שנתון מתחת לאיור.
179.7|a|scan|a|||א׳ · ההארה בנקודה A לפני התוספת|המילים ״טרם הפעלת״ מבהירות שהגוף הנייד כבוי.
187.5|fixedOnly|plan|group|E_A=E_1+E_2+E_3+E_4||מחברים את האור שמגיע מכל גוף|נחשב הארה ישירה על מישור אופקי. בתרגיל מניחים שאין חסימות ושהחזרי האור זניחים.
196.6|pointPage|side|a||19|עמ׳ 19 · רמת הארה בנקודה מסוימת|בתחתית העמוד, תחת ״תאורת חוץ״, מופיעה נוסחה שמתאימה גם לחישוב הארה ישירה בתוך החדר.
204.3|singleLaw|side|center||19|מתחילים בגוף יחיד|P הוא הסימון הכללי לנקודה בנוסחאון. בתרגיל שלנו בודקים את A שעל השולחן.
211.3|readLaw|side|pattern|E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}|19|הנוסחה במלואה|במונה עוצמת האור בכיוון הנקודה כפול הקוסינוס של הזווית בחזקה שלישית.
221.8|squareH|side|heights||19|במכנה מופיע הגובה בריבוע|הגובה מאונך לשולחן. אורך הקרן האלכסונית שונה ממנו.
228.8|cubeWhy|side|a||19|מאין מגיעה החזקה השלישית?|אפשר להבין אותה בעזרת שתי השפעות שיש לזווית על ההארה.
239.1|incidence|projection|center||19|כיוון הפגיעה משנה את שטח הכתם|נדמיין אלומה דקה שפוגעת במשטח. החתך שלה קבוע כאשר מודדים בניצב לקרניים.
250.3|lambert|projection|center|E_P=\frac{I_\alpha\cdot\cos\alpha}{s^2}|19|גורם אחד של קוסינוס מתקבל מההיטל|בכתיבה לפי אורך הקרן s, חלקו של המשטח שניצב לקרן תלוי בקוסינוס הזווית.
260.9|flash|projection|center||19|פנס שמאיר ישר ואז באלכסון|הכתם מתארך. אם אותה כמות אור מתפזרת על שטח גדול יותר, מגיע פחות אור לכל יחידת שטח.
272.9|inverseSquare|side|a|E_P=\frac{I_\alpha\cdot\cos\alpha}{s^2}|19|שני הגורמים הנוספים מגיעים מהמרחק|כשהקרן מתארכת ההארה קטנה ביחס הפוך לריבוע אורכה. נסמן את אורך הקרן באות s.
280.8|slant|side|center|\cos\alpha=\frac{h}{s}\quad\Rightarrow\quad s=\frac{h}{\cos\alpha}|19|הקשר בין הגובה לאורך הקרן|הגובה הוא הניצב הצמוד לזווית. מחלקים אותו בקוסינוס כדי לקבל את היתר.
287.4|squareS|side|center|\frac{1}{s^2}=\frac{1}{(h/\cos\alpha)^2}=\frac{(\cos\alpha)^2}{h^2}|19|הופכים את השבר ומעלים בריבוע|גם המונה וגם המכנה עולים בריבוע. הקוסינוס בריבוע עובר למונה.
294.2|product|side|a|E_P=\frac{I_\alpha\cdot\cos\alpha\cdot(\cos\alpha)^2}{h^2}|19|כופלים את שתי ההשפעות|הקוסינוס של ההיטל מוכפל בקוסינוס בריבוע של המרחק.
299|cube|side|a|E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}|19|חוזרים לנוסחה המודפסת|בחזקות עם אותו בסיס מחברים מעריכים. אחת ועוד שתיים נותנות שלוש.
309.1|views|studio|plan|||שני מבטים על אותה קרן|ניעזר במבט על כדי לזהות את המרחק האופקי ובחתך צד כדי להשלים את המשולש האנכי.
317.1|above|plan|plan|||מבט על · צירי החדר|נמצא את מקום ההיטל של גוף התקרה ביחס למרכז השולחן.
325.9|sideView|side|heights|||חתך צד · מרחק וגובה|המרחק האופקי יופיע שוב בחתך הצד בתור הבסיס הסגול.
333.7|triangle|plan|group|||המשולש הראשון · במישור החדר|נסמן ב־d את המרחק האופקי בין היטל גוף התאורה לבין A.
340.1|roomCenter|plan|width|x_A=\frac{21}{2},\quad y_A=\frac{15}{2}||המרכז נמצא בחצי מכל מידה|מחלקים את אורך החדר ואת רוחבו בשתיים. שני המרחקים נמדדים במישור החדר.
346.2|coords|plan|center|x_A=10.5\,\mathrm m,\quad y_A=7.5\,\mathrm m||מיקום השולחן|מודדים 10.5 מטר מהקיר השמאלי ו־7.5 מטר מהקיר העליון.
352.5|first|scan|one|||בוחרים את הגוף השמאלי העליון|כדי לחשב את ההפרשים מודדים גם את מיקומו מאותם שני קירות.
358.7|sourceCoord|plan|x|x_1=7\,\mathrm m,\quad y_1=5\,\mathrm m||מיקום הגוף|החץ האופקי בשאלון מסמן 7 מטר והאנכי בשרטוט מסמן 5 מטר במישור החדר.
364.4|offsets|plan|y|0||מיקום מול מיקום|מחסרים קואורדינטות מתאימות. כך מוצאים את שני הניצבים הדרושים לפיתגורס.
369.6|dx|legs|x|\Delta x=x_A-x_1=10.5-7=3.5\,\mathrm m||ניצב ראשון · ציר x|מתקדמים מהיטל הגוף לכיוון מרכז החדר במקביל לקיר שאורכו 21 מטר.
376.2|dy|legs|y|\Delta y=y_A-y_1=7.5-5=2.5\,\mathrm m||ניצב שני · ציר y|מתקדמים במאונך לניצב הראשון. בשרטוט הזה טרם הכנסנו את הגובה.
382|pythagoras|legs|group|0||משפט פיתגורס|הניצבים מאונכים. המרחק המבוקש d הוא היתר ולכן מוציאים שורש של סכום הריבועים.
386.1|insertD|legs|group|1||מציבים את שתי נקודות המוצא|כל הפרש בתוך סוגריים נפרדים, וכל סוגריים עולים בריבוע.
389.1|squares|legs|group|d=\sqrt{3.5^2+2.5^2}=\sqrt{18.5}||מחשבון · השורש מכסה את הסכום|מחברים 12.25 ו־6.25 מתחת לאותו שורש.
394|distance|legs|group|2||המרחק האופקי הוא כ־4.30 מטר|נשמור את הדיוק המלא להמשך. היתר של המשולש הראשון יהפוך לניצב במשולש השני.
401.8|cut|side|heights|2||המשולש השני · חתך מהצד|הקו הסגול הוא אותו d שחישבנו במבט על. כעת נוסיף את הגובה האנכי h.
411.1|H|scan|H|H=4.8\,\mathrm m||גובה התקרה נמדד מהרצפה|זהו גובה ההתקנה של הגופים הקבועים.
414.3|table|side|table|3||מישור הבדיקה גבוה במטר|הגובה h מתחיל בגוף ומסתיים במישור השולחן. קטע הגובה שמתחת לשולחן אינו נכלל.
421.2|subtract|side|heights|4||מחסרים את גובה השולחן|שני הגבהים נמדדים מהרצפה ולכן אפשר לחשב את ההפרש ביניהם ישירות.
428.5|heightDone|side|heights|5||הגובה לחישוב הוא 3.8 מטר|המכנה בנוסחת ההארה יהיה ריבוע של הפרש הגבהים.
433.1|both|side|group|d\approx4.30116\,\mathrm m,\quad h=3.8\,\mathrm m||כעת ידועים שני הניצבים|המרחק האופקי גדול מעט מהגובה. לכן נצפה לזווית גדולה מעט מ־45 מעלות.
436.2|angle|side|center||19|מחפשים את הזווית α|נשתמש בה בקוסינוס שבנוסחת ההארה של עמ׳ 19.
442.4|vertical|side|center|||מאיפה מודדים את הזווית?|מסתכלים על ראש המשולש. הקשת הוורודה מתחילה באנך היורד מגוף התאורה.
451.1|openAngle|side|center|||פותחים את הזווית לעבר הקרן|הזווית נמצאת בין האנך הירוק לקרן הזהובה המגיעה לשולחן.
457.5|tangent|side|center|\tan\alpha=\frac{d}{h}||טריגונומטריה · מול חלקי ליד|מול הזווית נמצא המרחק האופקי d. הניצב הצמוד לזווית הוא הגובה h.
468.6|ratio|side|center|6||איך עוברים מהיחס אל הזווית?|מפעילים טנגנס הפוך על שני האגפים. הסימון tan בחזקת מינוס אחת מציין כאן פונקציה הפוכה.
472.9|deg|side|center|7||מחשבון · בוחרים מצב DEG|מקלידים את המרחק האופקי במונה ואת הגובה במכנה. נקבל זווית במעלות.
478.9|atan|pad|center|7||לוחצים SHIFT ואז tan|מוודאים שכל המנה בתוך סוגריים. סוגרים אותם ולוחצים שווה.
490.5|angleA|side|center|\alpha\approx48.54^\circ||הזווית היא כ־48.54 מעלות|היא אכן גדולה מעט מ־45 מעלות, בהתאם ליחס בין הניצבים.
496.8|symmetry|plan|group|||מה משותף לארבעת הגופים?|כל אחד מהם נמצא באותו גובה ובאותו מרחק אופקי מהנקודה A.
503.1|equal|plan|group|\alpha_1=\alpha_2=\alpha_3=\alpha_4||הזוויות שוות|גם עוצמת האור בכיוון השולחן שווה, ולכן כל גוף תורם אותה הארה.
514.4|combine|plan|four|8|19|מכפילים את תרומתו של גוף יחיד בארבע|תחילה משתמשים בנוסחה המקורית לגוף יחיד. אחר כך מחברים ארבע תרומות זהות.
518.7|intensity|scan|I|I_\alpha=4500\,\mathrm{cd}||עוצמת האור של כל גוף|לפי פירוש נתוני התרגיל העוצמה קבועה בכל הכיוונים בחצי הכדור התחתון.
524|constant|sphere|pattern|I_{0^\circ}=I_{48.54^\circ}=4500\,\mathrm{cd}||אותה עוצמה בכל כיוון בתחום הנתון|ההארה על המשטח עדיין תלויה בזווית הפגיעה ובמרחק.
530.4|sum|plan|a|8|19|מסכמים את הנתונים להצבה|נשתמש בארבעה גופים, בעוצמה של 4,500 קנדלה, בזווית שחישבנו ובגובה מעל השולחן.
540.8|substitute|plan|group|9|19|הצבה מלאה עבור ארבעה גופים|במונה כופלים ארבע בעוצמת האור ובחזקה השלישית של הקוסינוס.
549.9|cubeOnly|side|a|9|19|הבהרה לקריינות · רק הקוסינוס עולה בשלישית|סוגרים את הקוסינוס לפני החזקה. המספרים 4 ו־4,500 נשארים מחוץ לחזקה.
555.8|calcA|pad|heights|9|19|מחשבון · מחלקים את המונה בריבוע הגובה|יוצאים משדה החזקה בחץ ימינה. מחלקים ב־3.8 בריבוע ולוחצים שווה.
567.6|answerA|plan|center|E_A\approx361.80\,\mathrm{lx}|19|תשובה א׳ · 361.80 לוקס בנקודה A|זו תרומת כל גופי התקרה יחד לפני הפעלת הגוף הנייד.
577.3|sanity|plan|group|E_1=\frac{E_A}{4}||בדיקה · מה תורם כל גוף?|מחלקים את הסכום בארבע בגלל הסימטריה ומוודאים שהתקבלה תרומה סבירה לגוף אחד.
588|single|plan|one|E_1\approx\frac{361.8}{4}=90.45\,\mathrm{lx}||כ־90.45 לוקס מגוף יחיד|אפשר לבדוק זאת בהצבה ישירה בנוסחת ההארה של גוף בודד.
593.7|singleCheck|side|one|E_1=\frac{4500\cdot(\cos48.54^\circ)^3}{3.8^2}|19|מאמתים את התרומה בעזרת הזווית|משאירים את כל הגורמים של הנוסחה לגוף יחיד. מתקבלים שוב כ־90.45 לוקס.
602|powerQuestion|studio|b|||כמה חשמל דרוש לתאורה הזו?|בסעיף הבא נחשב הספק. כדי לחשב עלות כספית היה צריך לדעת גם זמן עבודה ותעריף.
612.3|b|scan|b|||ב׳ · הספק הנורות בוואט|סעיף ב׳ מתייחס למצב בסעיף א׳. נחשב את הספקן של ארבע הנורות הקבועות.
622.1|transition|electric|b|||עוברים מאור להספק חשמלי|הגוף צורך הספק בוואט ופולט שטף בלומן. נחשב את השטף הכולל של כל גוף בנפרד.
630.9|backPage|sphere|pattern||19|עמ׳ 19 · עוצמת אור, שטף וזווית מרחבית|הפעם מסתכלים על האור היוצא מהגוף בכל תחום הפיזור שלו.
639.3|intensityLaw|sphere|I||19|הקשר הראשון · עוצמת אור|בעוצמה אחידה מחלקים את השטף הכולל בזווית המרחבית שבה האור מתפזר.
645.2|phi|sphere|pattern||19|קוראים את הסימנים|I היא עוצמת אור בקנדלה. האות φ מסמנת שטף בלומן ו־ω זווית מרחבית בסטרדיאן.
652.3|efficacy|electric|eff||19|הקשר השני · נצילות אורית|מחלקים את השטף בהספק החשמלי ומקבלים לומן לוואט. זהו היחס שיאפשר לעבור מהשטף להספק.
661|steradian|sphere|pattern|||מהי זווית מרחבית?|הסטרדיאן מודד את החלק שמכסה אלומת אור במרחב סביב מקור האור.
675.2|cone|sphere|pattern|||מדמיינים חרוט היוצא מהמקור|ככל שפותחים את החרוט הוא מכסה חלק גדול יותר מפני הכדור שמסביב לגוף.
680.3|hemisphere|scan|pattern|||דיוק לקריינות · תיאור הפיזור מופיע במלל|באיור 9 רואים את מיקום הגופים במבט על. הביטוי ״חצי עיגול״ מופיע בנתוני השאלה שמעל האיור.
689.6|down|sphere|pattern|||הנחת הפתרון · חצי כדור תחתון|מפרשים את חצי העיגול כחתך של פיזור אחיד כלפי מטה. פיזור כלפי התקרה אינו נכלל במודל.
699.1|whole|sphere|pattern||19|כדור שלם תופס ארבעה פאי סטרדיאן|נשתמש בנתון של הזווית המרחבית המלאה המופיע בהסבר הסימונים.
703.5|halfSphere|sphere|pattern|\omega=\frac{4\pi}{2}=2\pi\,\mathrm{sr}|19|החצי התחתון תופס שני פאי סטרדיאן|זהו תחום הפיזור של גוף אחד לפי ההנחה שלנו.
714|isolateFlux|sphere|I|I_{\alpha 0}\cdot\omega=\phi|19|מבודדים את שטף האור|כופלים את שני האגפים בזווית המרחבית. המכנה באגף הימני מצטמצם.
721.6|fluxInput|sphere|I|10:11|19|כופלים 4,500 קנדלה בשני פאי|בפתרון מסמנים את השטף ואת הזווית באותיות גדולות. היחידות הן קנדלה כפול סטרדיאן.
727.9|fluxKeys|pad|pattern|11|19|מחשבון · משתמשים במקש π|משאירים את כל הספרות להמשך חישוב ההספק.
731|fluxOne|sphere|one|12|19|מגוף אחד יוצאים כ־28,274.33 לומן|זהו השטף בכל חצי הכדור התחתון. רק חלק ממנו מגיע אל השולחן.
738.5|fluxPower|electric|eff||19|מעבירים את השטף לנוסחה השנייה|כדי לחשב את הספקו של גוף אחד משתמשים בשטף של אותו גוף.
743.9|solvePower|electric|eff|\begin{gathered}\eta_E\cdot P_1=\phi\\P_1=\frac{\phi}{\eta_E}\end{gathered}|19|מבודדים את ההספק|כופלים את שני האגפים בהספק ומחלקים בנצילות האורית.
750.6|rating|scan|eff|\eta_E=175\,\mathrm{lm/W}|19|דיוק לקריינות · הנתון מופיע מתחת לאיור|מצוין שם שהנצילות האורית של הגוף הנייד היא 175 לומן לוואט.
755.4|sameRating|scan|same|13|19|מדוע מותר להשתמש בנתון עבור הגופים הקבועים?|בסעיף ג׳ נאמר שהגוף הנייד זהה לגופים הקבועים. לכן מייחסים להם אותה נצילות אורית.
759.5|inputPower|pad|eff|14|19|מחשבון · מחלקים את השטף ב־175|לומן חלקי לומן לוואט נותן ואט. משתמשים בערך המלא של השטף.
771|watts|electric|one|P_1\approx161.56762\,\mathrm W|19|לגוף אחד דרושים כ־161.57 ואט|שומרים את התוצאה במחשבון לפני שממשיכים להספק הכולל.
776|allPower|electric|four|15||מחברים ארבעה הספקים שווים|אלה ארבעת הגופים שהאירו את השולחן בסעיף א׳.
783.2|rounding|pad|b|16||דיוק לקריינות · מכפילים את התוצאה המלאה|161.57 הוא מספר מעוגל. כדי למנוע סטייה של מאית ואט בסכום מכפילים את הערך השמור ב־Ans בארבע.
789.9|wattsAll|electric|b|17||תשובה ב׳ · כ־646.27 ואט|זהו הספקם הכולל של ארבעת גופי התאורה הקבועים.
795.6|powerCheck|electric|b|P_{\rm all}=4\cdot\frac{4500\cdot 2\pi}{175}||בדיקת הספק ללא עיגול ביניים|הכפלה בארבע לאחר חלוקת השטף בנצילות נותנת אותה תוצאה.
803|more|studio|double|||הצלם רוצה להגדיל את ההארה|נחזור לבדיקת האור בנקודה A. הגופים הקבועים נשארים פועלים.
812|c|scan|c|||ג׳ · מוצאים היכן להציב את הגוף הנייד|נתונה ההארה הרצויה אחרי השינוי. ממנה נחשב את המרחק.
815.8|target|scan|double|E_{\rm goal}=2E_A||המטרה היא להכפיל את ההארה בנקודה|המספר שתיים מתייחס להארה הכוללת אחרי התוספת.
819.8|prepareMove|studio|same|I_\alpha=4500\,\mathrm{cd}||הגוף הנייד זהה לגופים הקבועים|לכן גם עוצמת האור שלו היא 4,500 קנדלה. מיקום הגוף בירוק הוא להמחשה בלבד.
826.4|requestHeight|scan|lift|H_{\rm mobile}=3.5\,\mathrm m||גובה ההתקנה החדש|הגוף הנייד יעמוד בגובה 3.5 מטר מהרצפה.
829.5|findL|scan|L|||איזה מרחק מחפשים?|הסימון L באיור מתחיל בקיר השמאלי ומסתיים בהיטל של הגוף הנייד.
834.3|reverse|doubleLight|double|E_{\rm goal}=E_A+E_{\rm mobile}||פותרים בכיוון ההפוך|נחשב תחילה איזו הארה צריך הנייד להוסיף. אחר כך נחלץ את הזווית המתאימה.
839.7|targetTwice|doubleLight|double|E_A+E_{\rm mobile}=2E_A||צריך להגיע לפי שניים בסך הכול|כבר יש לנו הארה מהגופים הקבועים. נחסר אותה מהיעד.
846.1|added|doubleLight|double|E_{\rm mobile}=2E_A-E_A=E_A||כמה נדרש מהנייד לבדו?|הקבועים מספקים כ־361.8 לוקס והגוף הנוסף צריך לתרום עוד כ־361.8 לוקס.
856|twice|doubleLight|double|23||בודקים את היעד|כ־723.6 לוקס הם הסכום מארבעת גופי התקרה ומהגוף הנייד יחד.
860.3|mobileHeight|scan|lift|H_{\rm mobile}=3.5\,\mathrm m||לנייד גובה התקנה שונה|קוראים מחדש את נתון הגובה בסעיף ג׳.
864.8|floorRef|mobileSide|lift|H_{\rm mobile}=3.5\,\mathrm m,\quad h_A=1\,\mathrm m||תיקון לקריינות · 3.5 מטר מהרצפה|בקריינות נאמר בטעות ״מהתקרה״. מודדים את גובה ההתקנה מהרצפה, כפי שרואים בחתך וכפי שמחושב בהמשך ההקלטה.
878.4|deltaHeight|mobileSide|table|h=H_{\rm mobile}-h_A=3.5-1=2.5\,\mathrm m||הפרש הגבהים של הגוף הנייד|השולחן נשאר בגובה מטר. הנייד נמצא 2.5 מטר מעל מישור השולחן.
886.8|knownC|mobileSide|double|\begin{gathered}E_{\rm mobile}\approx361.8\,\mathrm{lx}\\h=2.5\,\mathrm m\end{gathered}||מרכזים את הנתונים לחישוב ההפוך|משתמשים בהארה שעל הנייד לספק בעצמו ובגובה החדש מעל השולחן.
894.7|sameI|scan|same|I_\alpha=4500\,\mathrm{cd}||עוצמת האור של הגוף נשארת קבועה|בגלל הזהות בין הגופים והפיזור האחיד אין צורך למצוא עוצמה חדשה.
900.2|unknownAngle|mobileSide|center||19|הנעלם הוא זווית הקרן של הנייד|נמצא את הזווית בעזרת נוסחת ההארה, ואז נעבור ממנה למרחק אופקי.
910.5|pointC|mobileSide|double|18|19|כותבים את הנוסחה לגוף יחיד|E הוא התרומה הדרושה מהגוף הנייד בלבד. במונה I היא עוצמת האור שלו בכיוון הנקודה.
919.3|multiply|mobileSide|lift|E_P\cdot h^2=I_\alpha\cdot(\cos\alpha)^3|19|כופלים את שני האגפים בריבוע הגובה|כך מבטלים את המכנה. עוצמת האור עדיין מוכפלת בקוסינוס בשלישית.
923.9|divideI|mobileSide|I|(\cos\alpha)^3=\frac{E_P\cdot h^2}{I_\alpha}|19|מחלקים את שני האגפים בעוצמת האור|מבודדים את כל הביטוי בחזקה שלישית. עדיין לא מצאנו את הקוסינוס עצמו.
927.6|root|mobileSide|double|\cos\alpha=\sqrt[3]{\frac{E_P\cdot h^2}{I_\alpha}}|19|מוציאים שורש שלישי משני האגפים|השורש חל על השבר כולו. כעת נשארה פונקציית הקוסינוס לבדה.
933.8|acos|mobileSide|double|\alpha=\cos^{-1}\!\left(\sqrt[3]{\frac{E_P\cdot h^2}{I_\alpha}}\right)|19|מפעילים קוסינוס הפוך|פעולה זו מחזירה את הזווית במעלות כשהמחשבון במצב DEG.
940|isolated|mobileSide|double|19|19|הנוסחה לאחר הבידוד|קוראים מבחוץ פנימה כדי לראות את הסוגריים. בחישוב עצמו מתחילים מהשבר הפנימי.
950.3|fractionVars|mobileSide|double|\alpha=\cos^{-1}\!\left(\sqrt[3]{\frac{E_P\cdot h^2}{I_\alpha}}\right)|19|בודקים את המונה ואת המכנה|במונה ההארה כפול הגובה בריבוע. במכנה עוצמת האור בקנדלה.
959.6|order|mobileSide|double|19|19|סדר החישוב קובע|מחשבים את השבר, מוציאים שורש שלישי ורק אז מפעילים SHIFT ואחריו cos.
971.6|third|mobileSide|double|\sqrt[3]{\frac{E_P\cdot h^2}{I_\alpha}}=\left(\frac{E_P\cdot h^2}{I_\alpha}\right)^{1/3}|19|אפשר גם להשתמש בחזקת שליש|כל המנה חייבת להיות בתוך הסוגריים. גם את המעריך 1 חלקי 3 מקלידים כיחידה אחת.
982.8|inputC|mobileSide|double|20|19|הצבה מלאה|למעקב עם הקריינות נשתמש ב־361.8 לוקס. שמירת כל ספרות סעיף א׳ משנה את הזווית בפחות מאלפית מעלה.
988|fraction|pad|lift|\frac{361.8\cdot 2.5^2}{4500}=0.5025|19|מחשבון · מחשבים את השבר|מעלים רק את 2.5 בריבוע. התוצאה היא קוסינוס בשלישית וצריכה להיות בין אפס לאחת במצב הזה.
998.5|cubeKey|pad|double|\cos\alpha=\sqrt[3]{0.5025}\approx0.795021|19|מחשבון · שורש שלישי|מעלים את תוצאת השבר בחזקת שליש או משתמשים במקש השורש השלישי.
1001.8|cosKey|pad|double|\alpha=\cos^{-1}\!\left(\sqrt[3]{0.5025}\right)|19|מחשבון · SHIFT ואז cos|מפעילים קוסינוס הפוך על תוצאת השורש. שומרים את כל הספרות בזיכרון.
1010.6|angleC|mobileSide|double|\alpha\approx37.3427^\circ|19|זווית הגוף הנייד כ־37.34 מעלות|זוהי הזווית בין האנך היורד מהנייד ובין הקרן שמגיעה לנקודה A.
1017.4|tanC|mobileSide|center|\tan\alpha=\frac{d}{h}\quad\Rightarrow\quad d=h\cdot\tan\alpha||חוזרים למשולש ישר הזווית|כופלים את שני האגפים בגובה. כך מוצאים את אורך הניצב האופקי שמול הזווית.
1023.1|gapSub|pad|center|d=2.5\cdot\tan(37.3427^\circ)||מחשבון · גובה כפול טנגנס|אם הזווית עדיין שמורה ב־Ans אין צורך להקליד אותה שוב.
1029.4|shortGap|mobileSide|center|d\approx1.9074\,\mathrm m||מרחק אופקי של כ־1.91 מטר|הקטע הסגול יוצא מהיטל הנייד על מישור השולחן ומגיע למרכזו.
1036.1|beware|wall|L|||רגע לפני שעוברים הלאה|נסו לזהות בשרטוט את שני הקצוות של המידה שהתבקשנו לחשב.
1045.2|shortOnly|wall|center|d\approx1.91\,\mathrm m||הקטע הסגול הוא ניצב המשולש|אורכו מתאר את המרחק בין היטל הגוף לנקודה A. הקיר משמאל עדיין מחוץ לחישוב.
1055.4|readDistance|scan|distance|||סעיף ג׳ מבקש את L|האות L מפנה אל המידה המסומנת באיור. בודקים מהיכן יוצא חץ המידה.
1063.4|measureFrom|scan|L|||החץ מתחיל בקיר השמאלי|הוא מסתיים במרכז הגוף הנייד במבט על. לכן המרחק בן 1.91 מטר הוא רק שלב ביניים.
1072.5|centerWall|wall|width|x_A=\frac{W}{2}=\frac{21}{2}=10.5\,\mathrm m||המרחק מהקיר עד מרכז השולחן|מרכז השולחן נמצא בדיוק באמצע רוחב החדר.
1082.1|onLeft|wall|half|L+d=x_A||הנייד משמאל לנקודה A|המרחק מהקיר לנייד והמרחק מהנייד למרכז משלימים יחד ל־10.5 מטר.
1086.3|remove|wall|half|21||מבודדים את המרחק מהקיר|מחסרים מחצי רוחב החדר את הניצב שמצאנו בעזרת הטנגנס.
1092|subtractGap|pad|L|22||מחשבון · חצי רוחב פחות התוצאה הקודמת|השתמשו ב־Ans כאשר שמור בו המרחק 1.9074 מטר. ההצבה המלאה מראה גם איך המרחק חושב.
1100.2|answerC|wall|L|L\approx8.5926\,\mathrm m\approx8.59\,\mathrm m||תשובה ג׳ · כ־8.59 מטר מהקיר השמאלי|המרחק חייב להיות קטן מ־10.5 מטר כי הגוף ממוקם משמאל למרכז.
1104.4|checkSum|wall|half|8.59+1.91=10.50\,\mathrm m||בדיקה לפי השרטוט|חיבור שני הקטעים המעוגלים מחזיר את המרחק מהקיר עד A.
1110.3|orientation|wall|double|23||בדיקה לפי ההארה|ארבעת הגופים הקבועים תורמים 361.8 לוקס בקירוב. בהצבה שחישבנו הנייד מוסיף כמות זהה.
1116.1|d|scan|d|||ד׳ · מה ההבדל בין עוצמת האור לעוצמת ההארה?|הסבירו מה מודדים בכל מקרה ובאילו יחידות משתמשים.
1127.4|units|shower|d|I_\alpha\ [\mathrm{cd}],\quad E\ [\mathrm{lx}]||קנדלה ולוקס|עוצמת האור קשורה לכיוון היציאה מהמקור. ההארה קשורה למשטח שעליו נופל האור.
1134.5|sourceLaw|sphere|I||19|עמ׳ 19 · עוצמת אור בכיוון מסוים|הביטוי העליון מתאר את מקור האור. בתחתית העמוד מוצאים את ההארה בנקודה.
1146|origin|shower|d|||המקור והמשטח|קרניים יוצאות מגוף התאורה. משטח אופקי מקבל רק חלק מהשטף שהגוף פולט.
1153.7|shower|shower|d|||הדימוי בהקלטה · ראש מקלחת|חשבו על המים שיוצאים בכיוון מסוים מראש המקלחת. זו דרך לדמיין את האור שיוצא מהמקור.
1160.8|drops|shower|d|||מה מגיע לרצפה?|לשם ההמחשה, נשאל כמה מים מגיעים לכל חלק ברצפה באותו פרק זמן. באור נבדוק את השטף לכל יחידת שטח.
1168.7|candela|sphere|I||19|עוצמת אור נמדדת בקנדלה|בודקים את האור היוצא מהגוף בכיוון מסוים לכל יחידה של זווית מרחבית.
1174|definitionCd|sphere|pattern||19|השטף שמתפזר בזווית נתונה|בפיזור אחיד מחלקים את השטף בזווית המרחבית המתאימה לו.
1182.9|unitCd|sphere|I|24|19|קנדלה אחת היא לומן לסטרדיאן|זו יחידה של עוצמת אור הנפלטת בכיוון הנבדק.
1187.4|givenI|scan|I|I_\alpha=4500\,\mathrm{cd}||בתרגיל העוצמה קבועה|משתמשים באותם 4,500 קנדלה בכיוונים השונים בחצי הכדור התחתון.
1192.9|illuminance|shower|d||19|הארה נמדדת בלוקס|כאן מסתכלים על השטף שמגיע לשטח המואר. מחלקים את השטף שהתקבל בגודל השטח המואר.
1199.4|area|projection|table||19|מה קורה על השולחן?|כדי לדעת את ההארה בנקודה מסוימת בוחנים את הסביבה הקטנה שלה על המשטח.
1206.8|unitLx|shower|d|25|19|לוקס אחד הוא לומן למטר רבוע|אם לומן אחד מתפרס באופן אחיד על מטר רבוע אחד, מתקבלת הארה של לוקס אחד.
1212.4|experiment|moving|mobile|||ניסוי · מזיזים את הגוף הנייד|נשמור על גובה קבוע ונקרב את הגוף אופקית לכיוון השולחן. הערך בלוקס מוצג עבור הנייד לבדו.
1221.2|fixedI|moving|I|I_\alpha=4500\,\mathrm{cd}||מה נשאר קבוע בזמן ההזזה?|עוצמת האור נשארת קבועה בהנחת הפיזור האחיד. שימו לב לערך הזהוב מול הערך בירוק.
1228.8|variableE|moving|center||19|מה משתנה בזמן ההזזה?|המרחק האופקי והזווית מהאנך משתנים. כשהגוף מתקרב ל־A בגובה קבוע, ההארה בנקודה גדלה.
1242.5|effect|studio|plan|||תשובה ד׳ · המקור והמשטח|עוצמת אור בקנדלה מתארת את המקור בכיוון נתון. הארה בלוקס מתארת את השטף המגיע ליחידת שטח.
1250.5|summary|studio|mobile|||שאלה לסיום · על איזה מרחק עניתם?|נחזור למיקום של הגוף הנייד. נבדוק תחילה מה ביקשו בסעיף ג׳.
1261.3|reviewMobile|scan|c|||סעיף ג׳ · חזרה לנתונים|השולחן במרכז והגוף הנייד משמאל לנקודה A.
1267.4|questionGap|scan|axis|1.91\,\mathrm m||מה מייצגים 1.91 מטרים?|בדקו את קצות החץ המסומן L ונסו לזהות איזו מידה כבר חישבתם.
1283.4|gapReview|wall|center|d\approx1.91\,\mathrm m||זהו המרחק אל מרכז השולחן|הקו הסגול הוא ניצב המשולש המתאר את המרחק האופקי מהיטל הגוף הנייד אל A.
1297|request|wall|L|||החלק המבוקש מתחיל בקיר|הקו הכחול מוביל מהקיר השמאלי עד להיטל של הגוף. זהו L.
1304.6|leftSide|wall|half|L+d=10.5\,\mathrm m||הנייד נמצא בין הקיר לשולחן|בודקים שהחלק הכחול והחלק הסגול משלימים יחד בדיוק חצי מרוחב החדר.
1310.6|avoid|scan|L|||הרגל בדיקה במבחן|לפני שממסגרים תשובה מסמנים באיור את הקטע שמייצג המספר שחישבנו.
1322.8|difference|wall|half|L=10.5-1.9074\approx8.59\,\mathrm m||החיסור שמסיים את הפתרון|חצי מרוחב החדר פחות המרחק של הנייד מהשולחן נותן את מיקומו מהקיר.
1330.2|recapPlace|wall|L|L+d\approx8.59+1.91=10.5\,\mathrm m||מיקום הגוף נבדק מול הדרישה|המספר מתאים למידה המבוקשת והיחידות הן מטרים.
1339.6|recapTriangle|legs|group|0||שני משולשים עוזרים להתמצא במרחב|במבט על מוצאים את המרחק האופקי. בחתך צד מוצאים את זווית הפגיעה.
1356.6|readingLamp|moving|mobile||19|נסו לדמיין מנורת קריאה זזה|בהנחות של התרגיל, גם כשהגובה ועוצמת האור קבועים, הזזה הצדה משנה את ההארה בנקודה.
1369.3|end|shower|d|||מה כדאי לזכור?|התחילו בזיהוי הנקודה והמשטח, מדדו את הזווית מהאנך ובדקו מה מייצגת כל תוצאה.
`,[
 'ארבעת הגופים הקבועים נותנים כ־361.8 לוקס במרכז השולחן, כ־90.45 לוקס מכל גוף.',
 'כ־161.57 ואט לגוף אחד וכ־646.27 ואט לארבעה יחד, לפי פיזור אחיד בחצי כדור.',
 'הנייד בגובה 3.5 מטר מהרצפה ובמרחק כ־8.59 מטר מהקיר השמאלי. ההארה הכוללת כ־723.6 לוקס.',
 'עוצמת אור בכיוון נתון נמדדת בקנדלה. הארה על משטח נמדדת בלוקס.'
],{
 avoidFloor:['עד לאן מודדים את הגובה לחישוב ההארה?','עד השולחן','עד הרצפה','המוצר מונח בנקודה A על השולחן, מטר מעל הרצפה.'],
 cubeWhy:['מה מעלים בחזקה שלישית?','את הקוסינוס בלבד','את כל המונה','עוצמת האור כופלת את הקוסינוס שכבר הועלה בשלישית.'],
 pythagoras:['האם הגובה נכנס לפיתגורס במבט על?','כן','לא','שני הניצבים נמדדים במישור מקביל לרצפה. הגובה נוסף בחתך הצד.',1],
 vertical:['מהו הקו שממנו מודדים את זווית הקרן?','האנך היורד מהגוף','מישור השולחן','הזווית נמצאת ליד הגוף. הניצב הצמוד אליה הוא הגובה.'],
 hemisphere:['מה הזווית המרחבית של חצי כדור?','4π סטרדיאן','2π סטרדיאן','זווית מרחבית של כדור שלם היא 4π סטרדיאן. כאן מאירים רק בחצי התחתון.',1],
 added:['כמה לוקס צריך להוסיף באמצעות הגוף הנייד?','כ־723.6','כ־361.8','צריך להכפיל את סך ההארה. הגופים הקבועים כבר מספקים את מחציתה.',1],
 floorRef:['מה הגובה של הנייד מעל השולחן?','2.5 מטר','3.5 מטר','הנייד בגובה 3.5 מטר מהרצפה ומשטח השולחן בגובה מטר.'],
 order:['איזו פעולה מבצעים מיד לאחר חישוב השבר?','שורש שלישי','קוסינוס הפוך','ראשית מבטלים את החזקה השלישית ורק אחר כך מחלצים את הזווית.'],
 beware:['האם כבר מצאנו את L?','כן','לא','הניצב שחישבנו הוא המרחק מהנייד למרכז. L נמדד מהקיר עד הנייד.',1],
 variableE:['מה ישתנה כשמקרבים את הנייד אופקית ל־A?','ההארה בלוקס','עוצמת האור בקנדלה','בזווית קטנה יותר הקוסינוס גדל. עוצמת האור בתרגיל קבועה.',0],
 questionGap:['איזה קטע אורכו כ־1.91 מטר?','מהקיר לנייד','מהיטל הנייד אל A','כדי למצוא את המרחק מהקיר לנייד צריך לחסר מהמרחק למרכז את 1.91 המטרים.',1]
},art);

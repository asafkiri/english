import {build,source,keys,box,dot,text,path,line,arrow,flow,lerp,sky,pale,pink,mint,dim,gold} from './board.mjs';

// 90624, p. 4. Measurements on the 820 × 1108 preview of the original.
const regions={
 title:[738,10,69,28],supply:[242,38,563,29],pv:[212,98,395,33],pf:[348,98,117,33],
 volts:[466,98,140,33],full:[309,133,497,29],network:[29,214,763,232],right:[397,219,391,149],
 panel:[677,242,111,128],tr:[506,217,88,145],trData:[511,218,85,68],uk:[514,248,69,20],
 node:[363,299,82,147],left:[29,259,392,111],line1:[199,262,101,58],line2:[405,259,99,58],
 x2:[413,260,84,22],r2:[404,279,99,20],length2:[424,295,66,21],length1:[221,299,61,20],
 table:[107,500,605,250],tap1:[347,543,362,45],tap2:[347,583,362,45],tap3:[347,622,362,45],
 top:[347,543,362,85],lower:[347,622,362,125],fixed:[109,544,244,203],start:[495,773,314,30],
 a:[34,809,751,57],b:[11,866,774,85],load:[12,867,461,31],cosL:[608,895,78,29],
 c:[45,953,742,60],frac:[431,955,41,29],uEvening:[526,985,155,25],
 d:[11,1013,775,85],target:[183,1041,499,30]
};
const refs={
 fig:source('שאלון מה״ט 90624 · קיץ 2024 א׳','עמ׳ 4 · איור 3 ונתוני השאלה'),
 taps:source('שאלון מה״ט 90624 · קיץ 2024 א׳','עמ׳ 4 · טבלת דרגות השנאי'),
 parts:source('שאלון מה״ט 90624 · קיץ 2024 א׳','עמ׳ 4 · שאלה 3'),
 booklet:source('נוסחאון מה״ט · פברואר 2026','עמ׳ 3–4 ו־6 להספקים, 6–7 ו־21 למפל מתח, 12–13 לעכבות')
};
const any=(key,ids)=>ids.split(' ').includes(key);
const dark='#17364e', bg='#0c2134';
const tag=(x,y,s,c,w=162,size=27)=>box(x-w/2,y-27,w,54,dark,c)+text(x,y+9,s,c,size);
const dash='stroke-dasharray="9 8"';
const P=4.5*.93,Q=4.5*Math.sin(Math.acos(.93)), PL=8.5*.85,QL=8.5*Math.sin(Math.acos(.85));
const Pg=PL-P,Qg=QL-Q,XT=(10*22**2)/(100*5),R2=2*.387,X2=2*.1;
const dropTR=Q*XT/22,drop2=(P*R2+Q*X2)/22,drop=dropTR+drop2,drop1=(Pg*.387+Qg*.1)*8/22;
const UB=22-drop,UC=UB+drop1,evening=22-.3*drop;
const V=(v,d=3)=>v.toFixed(d)+' kV';
const unit=(v,u)=>v.toFixed(3)+' '+u;
function solar(x,y,k){
 let s=dot(x+5,y-65,gold,23);
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,dx=Math.cos(a),dy=Math.sin(a);
  s+=line(x+5+30*dx,y-65+30*dy,x+5+40*dx,y-65+40*dy,gold,4);
 }
 const u=x+85-87*k;
 if(k)s+='<g opacity="'+k+'">'+dot(u-24,y-53,pale,18)+dot(u,y-67,pale,24)+dot(u+24,y-55,pale,19)+box(u-25,y-58,50,23,pale)+'</g>';
 return s+box(x-47,y-21,94,52,dark,sky,3)+line(x-45,y+5,x+45,y+5,sky,3)
  +line(x-15,y-20,x-15,y+31,sky,3)+line(x+16,y-20,x+16,y+31,sky,3)
  +path('M'+x+' '+(y+31)+'v16m-28 0h56',pale,4);
}
// Preserve the original C–B–A orientation. Dim the branch outside the chosen route.
function grid(t,id){
 const solarOnly=any(id,'pvSource through atLoad rightWay'),
 gridOnly=any(id,'toC sign reverse expected firstOrder'),
 moving=any(id,'intro weather sunset challenge variable'),
 k=moving?lerp(t,.3,4.5):0,
 numeric=any(id,'toC sign reverse expected'),
 sun=gridOnly?dim:mint,net=solarOnly?dim:sky;
 let s=path('M34 226L64 143L94 226M45 192H83M37 167H91M64 143V123M54 178L80 215M74 178L48 215',net,5)
 +text(64,267,'רשת',net,26)+solar(646,171,k)+text(646,267,'ממיר',sun,26)
 +text(362,65,numeric?unit(P,'MW'):moving?'ייצור משתנה':'שנאי',sun,26)
 +text(132,65,numeric?unit(Pg,'MW'):'קו 1',net,26);
 s+=solarOnly?line(95,171,308,171,dim,5):flow('M96 171H300',t,net)+arrow(180,171,235,171,net,t);
 s+=gridOnly?path('M599 171H552M463 171H308',dim,5):
   flow('M599 171H552M463 171H308',t,sun)+arrow(442,171,370,171,sun,t,.5);
 for(const cx of [490,523])s+='<circle cx="'+cx+'" cy="171" r="31" fill="none" stroke="'+sun+'" stroke-width="5"/>';
 s+=text(510,109,'5 MVA',sun,24)+text(199,215,'8 km',net,25)+text(376,215,'2 km',sun,25)
  +flow('M308 171V306',t,gold)+arrow(308,231,308,285,gold,t,1)
  +tag(308,332,numeric?unit(PL,'MW'):'עומס',gold,178);
 for(const [x,label] of [[110,'C'],[308,'B'],[442,'A']])s+=dot(x,171,pale,9)+text(x,144,label,pale,30);
 if(gridOnly&&id!=='firstOrder')s+=arrow(289,273,110,273,pink,t,.3)+text(360,408,'החישוב נע מימין לשמאל  ·  מוסיפים מפל',pink,27);
 else if(solarOnly)s+=arrow(580,284,342,284,pink,t,.3)+text(360,408,'עם כיוון ההספק  ·  מחסרים מפל',pink,27);
 else s+=text(360,408,moving?'כיצד משתנה חלקה של הרשת?':'שני מקורות מזינים את אותו העומס',pale,27);
 return s;
}
function power(t,id){
 const load=any(id,'loadAngle loadRect'), p=load?PL:P,q=load?QL:Q,
 answer=any(id,'pvAnswer saved loadRect'),polar=any(id,'polar imaginary loadAngle'),
 x=78,y=350,u=506,v=y-428*q/p,a=Math.atan2(q,p),r=104;
 let s=line(x,y,619,y,dim,3)+line(x,y,x,80,dim,3)+text(360,45,answer?(load?'עומס':'ממיר'):load?'8.5 MVA':'4.5 MVA',pale,30);
 s+=arrow(x,y,u,v,mint,t)+path('M'+(x+r)+' '+y+'A104 104 0 0 0 '+(x+r*Math.cos(a))+' '+(y-r*Math.sin(a)),gold,4)
  +text(218,332,'φ',gold,25);
 if(!polar)s+=arrow(x,y,u,y,sky,t,.3)+arrow(u,y,u,v,gold,t,1.3);
 else s+=path('M78 350H506V'+v,dim,4,dash);
 return s+text(295,401,answer?unit(p,'MW'):'P = S cos φ',sky,28)
  +text(610,252,answer?q.toFixed(6):'Q',gold,26)+text(610,286,answer?'Mvar':'S sin φ',gold,23)
  +text(278,(y+v)/2-47,polar?'S ∠ φ':'P + jQ',mint,29);
}
// Use two independent scales so both balances remain legible on phones.
function balance(t,id){
 const numbers=any(id,'gridResult realGrid qFix'),
 showPV=any(id,'subtract supplies minusBoth gridResult realGrid qFix');
 let s=text(360,46,'מלוא הצריכה',pale,28);
 for(const [i,varName,a,b,u] of [[0,'P',P,Pg,'MW'],[1,'Q',Q,Qg,'Mvar']]){
  const y=112+i*148,x=44,w=630,k=a/(a+b);
  s+=text(360,y-11,numbers?varName+' = '+(a+b).toFixed(5)+' '+u:varName+'  ['+u+']',pale,25)
    +box(x,y,w,60,dark,dim,6)+box(x,y,w*k*(showPV?1:lerp(t,.1)),60,mint,'none',6)
    +box(x+w*k,y,w*(1-k)*lerp(t,showPV?0:1.35),60,sky,'none',6);
  if(showPV||t>1.3)s+=text(x+w*k/2,y+39,numbers?a.toFixed(i?6:3):'ממיר',bg,25);
  if(t>(showPV?1:2.35))s+=text(x+w*(1+k)/2,y+39,numbers?b.toFixed(i?6:3):'רשת',bg,25);
 }
 return s+text(360,394,'ממיר',mint,27)+text(231,394,'רשת',sky,27)+text(488,394,'עומס',pale,27)
  +text(296,394,'+',pale,30)+text(424,394,'=',pale,30);
}
function impedance(t,id){
 const given=any(id,'xAnswer unitLine lineAnswer chain activeTerm reactiveTerm'),
 totals=any(id,'lineAnswer chain'),
 tr=any(id,'zEq zBase zPercent xAnswer trApprox');
 let s=text(360,45,'הדרך מהממיר אל העומס',pale,28);
 const xs=[563,345,137],labels=['Xᴛ','X₂','R₂'],parts=['שנאי','קו 2','קו 2'],values=[XT,X2,R2];
 s+=flow('M675 194H45',t,mint)+arrow(670,194,644,194,mint,t)+arrow(72,194,41,194,mint,t,1);
 for(let i=0;i<3;i++){
  const x=xs[i],active=id==='activeTerm'?i===2:id==='reactiveTerm'?i!==2:id==='path'||totals||(i===0)===tr,c=active?gold:dim;
  s+=box(x-69,141,138,106,dark,c)+text(x,107,parts[i],pale,26)+text(x,292,labels[i],c,30);
  if(i===2)s+=path('M69 194H91L100 175L119 213L138 175L157 213L176 175L185 194H205',c,5);
  else s+=path('M'+(x-68)+' 194h14'+('a13.5 18 0 0 1 27 0'.repeat(4))+'h14',c,5);
  if(totals||(!i&&given)||any(id,'activeTerm reactiveTerm'))s+=text(x,349,values[i]+' Ω',pale,29);
 }
 return s+text(360,411,id==='activeTerm'?'התנגדות הקו כפול הספק פעיל':id==='reactiveTerm'?'סכום ההיגבים כפול הספק עיוור':totals?'שני ההיגבים מחוברים בטור':tr?'ההתנגדות של השנאי זניחה בקירוב':'ערכים לקילומטר כפול האורך',mint,25);
}
// A magnified vertical scale separates the ideal voltage, A and B.
// The endpoint labels are gated by the spoken cue, even after seeking or pausing.
function profile(t,id){
 const left=any(id,'bothLines sumC expandC lineBase gridDrop finalC above'),
 known=any(id,'answerB checkB fullAgain'),
 knownC=any(id,'finalC above'),
 showDrop=any(id,'fullDrop subtractDrop answerB checkB fullAgain'),
 y=u=>94+256*(22-u), x=[610,389,112],values=[22,22-dropTR,UB];
 let s=text(360,39,'פרופיל המתח בקילו־וולט  ·  תקריב',pale,27)
  +line(44,94,680,94,dim,3,dash)+line(44,y(21),680,y(21),dim,3,dash);
 if(left){
  s+=text(561,398,'B',gold,31)+text(160,398,'C',sky,31)
    +line(561,y(UB),160,y(UB),dim,3,dash)+arrow(561,y(UB),160,y(UC),sky,t,0,7)
    +text(561,y(UB)-34,V(UB),gold,27)+text(160,y(UC)-34,knownC?V(UC):'?',sky,27)
    +text(375,152,knownC?'+ '+V(drop1,5):'+ ΔU₁',mint,28);
  return s+dot(561,y(UB),gold,9)+dot(160,y(UC),sky,9);
 }
 for(let i=0;i<3;i++){
  const X=x[i],Y=y(values[i]),c=[mint,sky,gold][i];
  if(i)s+=arrow(x[i-1],y(values[i-1]),X,Y,c,t,(i-1)*1.2,7);
  s+=dot(X,Y,c,9)+text(X,398,['U₀','A','B'][i],c,30)
   +line(X,Y+11,X,359,dim,3,dash)+text(X,Y-25,i===0?'22.000':i===1?(id==='checkB'?(22-dropTR).toFixed(3):'Uᴀ'):known?UB.toFixed(3):'?',c,27);
 }
 return s+text(202,147,showDrop?'− '+V(drop,5):'− (ΔUᴛ + ΔU₂)',pink,28);
}
function eveningPlot(t,id){
 const answer=any(id,'evenAnswer rise compare smallerDrop conclusion'),
 scale=1-.7*lerp(t,.2,3.2),
 showK=any(id,'splitP splitQ thirty factor outside');
 if(showK){
  let s=text(360,47,'אותו מקדם הספק',pale,29);
  for(const [n,v] of [P,Q].entries()){
   const y=128+132*n,w=580*v/P;
   s+=box(64,y,w,34,dark,dim,6)+box(64,y,w*scale,34,n?gold:mint,'none',6)
    +text(360,y-12,['P  [MW]','Q  [Mvar]'][n],pale,26);
  }
  return s+text(360,381,'100%   →   30%',sky,31);
 }
 let s=text(360,45,'תקריב בין 21 ל־22 קילו־וולט',pale,28);
 for(const [n,r] of [1,scale].entries()){
  const y=119+n*139;
  s+=text(360,y-14,n?'ייצור של 30%':'ייצור מלא',pale,26)+box(80,y,560,38,dark,dim)
   +box(640-560*drop*r,y,560*drop*r,38,pink,'none',7)+dot(640-560*drop*r,y+19,gold,11)
   +text(360,y+78,n?(answer?V(evening):'Uʙ = ?'):V(UB),gold,28);
 }
 return s+line(640,94,640,329,sky,4,dash)+text(640,367,'22 kV',sky,24)+text(360,411,'בוורוד מפל המתח עד העומס',pink,25);
}
// All five settings in the source table. Each 0.55 kV step moves the pointer
// through the same physical distance. At most one comparison is revealed per cue.
function taps(t,id){
 const row2=any(id,'twoDown twoGap oneDown oneGap nearest farther choice end'),
 row1=any(id,'oneDown oneGap nearest farther choice end'),
 all=any(id,'farther choice end'),
 aim=id==='compareTaps',
 axis=u=>176+164*(u-20),goal=aim?22+drop:22;
 let s=text(360,42,aim?'לפני המפל  ·  קילו־וולט':'בנקודה B אחרי המפל  ·  קילו־וולט',pale,27)
  +line(axis(goal),62,axis(goal),349,pink,4,dash);
 for(let i=1;i<=5;i++){
  const val=22+(3-i)*.55,y=87+(i-1)*59;
  const selected=aim||all||(i===1?row1:i===2?row2:i===3),
   after=!aim&&selected,u=after?val-drop:val;
  const col=selected?(i===1?mint:i===2?sky:i===3?gold:pale):dim;
  s+=text(60,y+9,'דרגה '+i,col,24)+line(163,y,701,y,dim,2);
  if(!selected||(!aim&&!after))continue;
  const X=axis(u),Y=axis(goal),dir=X>Y?1:-1,hideDistance=(i===1&&id==='oneDown')||(i===2&&id==='twoDown');
  if(!hideDistance)s+=line(Y,y,Y+(X-Y)*lerp(t,0,1.9),y,col,8);
  s+=dot(X,y,col,9)+text(X+18*(X>577?-1:X<308?1:dir),y-9,u.toFixed(2),col,25,X>577?'end':X<308?'start':dir===1?'start':'end');
 }
 return s+text(360,402,aim?'22.89004 kV':'22.00 kV',pink,28);
}
function target(t,id){
 const need=any(id,'addBack lastFormula tapSub idealValue'),done=id==='idealValue';
 return text(360,48,'מה צריך להיות המתח בתחילת המסלול?',pale,29)
  +line(104,310,620,310,dim,3,dash)+tag(154,310,'B   ·   22 kV',gold,231)
  +tag(566,130,done?'22.89004 kV':'U₀ = ?',mint,253)
  +(need?arrow(214,267,511,171,mint,t):arrow(511,171,214,267,pink,t))
  +text(351,146,need?'+ ΔU':'− ΔU',need?mint:pink,30)
  +text(360,393,need?'מהיעד בחזרה למתח המוצא':'מהממיר אל העומס',pale,26);
}
function neighborhood(t){
 const k=(1-Math.cos(Math.min(t,10)*1.3))/2;
 let s=solar(371,121,k)+text(360,222,'דוגמה להרחבה',gold,26);
 for(let i=0;i<4;i++){
  const x=38+i*174;
  s+=box(x,302,116,80,dark,pale,4)+path('M'+(x-8)+' 302l66 -55l66 55Z',sky,5)
    +box(x+18,326,29,33,gold,'none',3)+box(x+69,326,29,33,gold,'none',3)
    +box(x+47,272,54,24,sky,bg,3);
 }
 return s;
}
function shares(t){
 let s=text(360,50,'העומס השלם בשני רכיביו',pale,28);
 for(const [x,part,label] of [[192,P/PL,'P'],[528,Q/QL,'Q']]){
  const angle=2*Math.PI*part*lerp(t,0,3),r=116,y=224;
  s+=dot(x,y,sky,r)+text(x,95,label,pale,28);
  if(angle)s+='<path fill="'+mint+'" d="M'+x+' '+y+'v-'+r+' A116 116 0 '+(angle>Math.PI?1:0)+' 1 '+(x+r*Math.sin(angle))+' '+(y-r*Math.cos(angle))+' Z"/>';
  s+=dot(x,y,bg,6);
 }
 return s+text(280,400,'ממיר',mint,28)+text(440,400,'רשת',sky,28);
}
const art={shares,
 grid,power,balance,impedance,profile,eveningPlot,taps,target,neighborhood,
 setup:t=>keys(t,['CMPLX','DEG','i = j'],'i² = −1'),
 pvKeys:t=>keys(t,['4.5   SHIFT   (−)','SHIFT   cos   0.93   )','SHIFT   2   4   ='],'P + iQ'),
 angleKeys:t=>keys(t,['DEG','SHIFT   cos   0.93   )','='],'φ   [°]'),
 zKeys:t=>keys(t,['( 10 × 22 x² )','÷ ( 100 × 5 )','='],'Zᴛ   [Ω]'),
 dropKeys:t=>keys(t,['( 4.185 × 0.774','+ 1.654018 × ( 9.68 + 0.2 ) )','÷ 22   ='],'ΔU   [kV]'),
 loadKeys:t=>keys(t,['( 8.5 ∠ cos⁻¹(0.85) )','− ( 4.185 + 1.654018 i )','SHIFT   2   4   ='],'P₁ + iQ₁'),
 gridKeys:t=>keys(t,['8 × ( 0.387 × 3.04','+ 0.1 × 2.823635 ) ÷ 22','+ Uʙ   ='],'Uᴄ   [kV]'),
 eveKeys:t=>keys(t,['22 − 0.30','× 0.89004','='],'Uʙ   [kV]')
};
export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=build(3,regions,String.raw`
0|intro|grid|network||fig|מי משלים את ההספק כשהשמש נחלשת?|העומס מחובר לשני מקורות. נעקוב אחרי ההספק שהממיר והרשת שולחים אליו.
7.3|weather|grid|supply||fig|הייצור הסולארי משתנה לאורך היום|הענן ממחיש ירידה בייצור. נבדוק בנפרד מה קורה להספק ומה קורה למתח.
16.8|paper|scan|title||parts|קיץ 2024 מועד א׳ · שאלון 90624|שאלה 3 במערכות הספק ומתקני חשמל. נוסח השאלה והפתרון המלא זמינים בנגן.
29.2|which|scan|network||fig|שני ענפים וצומת משותף|האותיות שעל הקו מציינות נקודות מדידה. החצים השחורים באיור מציינים אורכים.
37.6|whyTap|scan|table||taps|מה קובע משנה הדרגות?|לכל שורה מתח אחר בצד הגבוה. בכל השורות המתח בצד הנמוך הוא 400 וולט.
43.6|original|scan|supply||parts|המקור הוא עמוד 4 בשאלון|כדי לראות בכל שלב את האזור המסומן בתוך הדף, פותחים את השאלה המלאה.
51.7|map|b00|network||fig|מזהים את חלקי המעגל|בכל ענף נצטרך לדעת איזה הספק עובר בו ובאיזה כיוון.
55.5|sources|scan|network||booklet|נוסחאון מה״ט · פברואר 2026|לצד החישובים נראה את נוסחאות המקור ואת המעבר מהסימונים בחוברת לסימונים בתרגיל.
62.1|orientation|b00|network||fig|מתחילים בצד ימין של האיור|מימין הממיר, במרכז העומס ומשמאל רשת החשמל.
69.2|pvSource|scan|panel|U_{PV}=0.4\,\mathrm{kV}=400\,\mathrm V|fig|המערכת הסולארית מחוברת דרך ממיר|הממיר מספק מתח חילופין. נתוני ההספק שלו מופיעים מעל המלבן הימני.
74.9|through|scan|tr|S_n=5\,\mathrm{MVA}|fig|דרך השנאי אל נקודה A|זהו ההספק הנקוב של השנאי. ההספק המדומה של הממיר בייצור מלא הוא 4.5 מגה־וולט־אמפר.
78.2|atLoad|grid|node||fig|העומס נמצא בנקודה B|מנקודה A ממשיכים דרך קו 2 באורך שני קילומטרים עד להסתעפות כלפי מטה.
83.5|leftSource|scan|left|L_1=8\,\mathrm{km}|fig|גם הרשת מזינה את B|קו 1 מגיע מהמקור שבנקודה C אל נקודת החיבור של העומס.
89.3|missing|grid|network||fig|כמה מהעומס נשאר לרשת לספק?|כדי לחשב את המפל בקו 1 נצטרך למצוא את החלק שהממיר אינו מספק.
97.7|high|scan|trData|22/0.4\,\mathrm{kV}|fig|בוחרים צד אחד לחישוב|מייחסים את העכבות לצד המתח הגבוה ומשתמשים במתח שלוב בצד הזה.
101.3|units|grid|right|\frac{\mathrm{MW}\cdot\Omega}{\mathrm{kV}}=\frac{10^6}{10^3}\,\mathrm{V}=\mathrm{kV}||איך מקבלים מפל בקילו־וולטים?|את ההספק הפעיל נציב במגה־ואט ואת ההספק העיוור במגה־ואר. עם אוהם וקילו־וולט התוצאה מתקבלת בקילו־וולט.
111.2|a|scan|a||parts|א׳ · מה המתח ב־B בייצור מלא?|נלך מהממיר אל העומס. בדרך עוברים בשנאי ובקו 2.
118|initial|scan|start||parts|מהי דרגת ההתחלה?|ההוראה שמעל סעיף א׳ קובעת את מצב השנאי בתחילת הפתרון.
122|third|scan|tap3||taps|קוראים את שורה 3|המתח הנקוב בצד הגבוה הוא 22 קילו־וולט. המתח המשותף לכל הדרגות נמצא בעמודה השמאלית.
125.6|baseRatio|scan|fixed|\begin{gathered}K=\frac{22}{0.4}=55\\ U_0=K\,U_{PV}\end{gathered}|21|יחס המתחים בדרגה האמצעית|משתמשים בקילו־וולטים בשני צדי השבר. כאן הממיר מזין מהצד הנמוך ולכן כופלים ביחס כדי לעלות לצד הגבוה.
133.6|ideal|grid|tap3|U_0=55\cdot0.4=22\,\mathrm{kV}|21|זהו המתח האידאלי לפני המפלים|נסמן אותו באות U עם אינדקס אפס. בהמשך נחסר ממנו גם את המפל הפנימי של השנאי.
140|positive|power|pf|Q_{PV}>0||בחירת סימן ההספק העיוור|מניחים שהממיר מספק גם הספק עיוור לעומס השראי ב־B. מקדם ההספק 0.93 לבדו אינו קובע את הסימן.
147|trData|scan|trData||fig|מה ידוע על התנגדות השנאי?|נתונים ההספק הנקוב, המתחים ומתח הקצר באחוזים. הפסדי הנחושת אינם נתונים.
149.5|trApprox|impedance|tr|R_{TR}\simeq0,\quad Z_{TR}\simeq jX_{TR}|12|מקרבים את עכבת השנאי להיגב בלבד|זו הנחת חישוב. את התנגדות הקו נכלול במלואה.
156.3|pvData|scan|pv||fig|שלב 1 · קוראים את נתוני הממיר|נחלץ מההספק המדומה וממקדם ההספק את שני הרכיבים הדרושים לחישוב המפל.
160|complex|power|pv||4|ההספק המרוכב של שלושת המופעים|בעמ׳ 3–4 מחברים את הספקי המופעים בעזרת הזרם הצמוד. כאן נתון כבר גודל ההספק הכולל.
165.9|components|power|pv|\underline S_{PV}=P_{PV}+jQ_{PV}|6|מחפשים שני מספרים|הרכיב האופקי הוא ההספק הפעיל. הרכיב האנכי הוא ההספק העיוור.
174.1|polar|power|pv||6|הצגה קוטבית · גודל וזווית|קו מתחת לאות מסמן מספר מרוכב. ההספק הפעיל מחולק בקוסינוס הזווית נותן את גודל ההספק המדומה.
183.6|imaginary|power|pf||6|אותו גודל מתקבל גם מהרכיב העיוור|מחלקים את ההספק העיוור בסינוס הזווית. הסימון הזוויתי קובע את הכיוון של האלכסון.
189.5|rectangle|power|pv|0|6|איך עוברים להצגה מלבנית?|מפרקים את החץ לשני רכיבים ניצבים. כל רכיב יקבל יחידות מתאימות.
192.2|cosP|power|pf|P_{PV}=\lvert\underline S_{PV}\rvert\cos\varphi|6|ההיטל האופקי|מכפילים את גודל ההספק בקוסינוס הזווית כדי לקבל את ההספק הפעיל.
197.9|sinQ|power|pf|Q_{PV}=\lvert\underline S_{PV}\rvert\sin\varphi|6|ההיטל האנכי|הסינוס קובע את הרכיב העיוור. כאן בחרנו בזווית חיובית.
201.9|rect|power|pv|\begin{gathered}\underline S=\lvert\underline S\rvert\cos\varphi+j\lvert\underline S\rvert\sin\varphi\\{}=P+jQ\end{gathered}|6|קוראים את שני הרכיבים יחד|המספר שלפני היחידה המדומה הוא ההספק העיוור במגה־ואר.
211.1|mode|setup|pv|||מחשבון · מצב מספרים מרוכבים|בוחרים מצב מרוכב ומוודאים שהזוויות במעלות. שמות המקשים עשויים להשתנות בין דגמים.
216.2|degrees|setup|pf|\varphi=\cos^{-1}(\cos\varphi)||בודקים שמופיע DEG|כך התוצאה של הקוסינוס ההפוך תתקבל במעלות.
222.6|anglePhase|angleKeys|pf|\varphi=\cos^{-1}(0.93)|6|מוצאים את הזווית ממקדם ההספק|הפעולה ההפוכה מחזירה את הזווית שהקוסינוס שלה הוא 0.93.
231.2|angleResult|angleKeys|pf|\varphi\approx21.56519^\circ||לוחצים על מקש ההחלפה ואז על קוסינוס|שומרים את הזווית המדויקת במחשבון או מקלידים את הקוסינוס ההפוך ישירות בהצבה.
233.7|ij|setup|pv|i^2=j^2=-1||שני סימונים לאותה יחידה מדומה|המחשבון מציג i. בחשמל נהוג להשתמש באות j כדי להבדיל בין היחידה המדומה לסימון הזרם.
243.4|pvSub|pvKeys|pv|1|6|מקלידים את ההספק עם זווית המופע|אחרי הגודל 4.5 מקלידים את סימן הזווית ואת הקוסינוס ההפוך. בוחרים המרה לצורה מלבנית.
253|pvAnswer|power|pv|\underline S_{PV}\approx(4.185+j1.654018)\,\mathrm{MVA}||ההספק המרוכב של הממיר|הספק פעיל של 4.185 מגה־ואט והספק עיוור של כ־1.654018 מגה־ואר. שומרים את מלוא הדיוק להמשך.
261.3|saved|power|pv|P_{PV}=4.185\,\mathrm{MW},\quad Q_{PV}\approx1.654018\,\mathrm{Mvar}||שומרים לשני שימושים|שני הערכים ישמשו לחישוב מפל המתח וגם למציאת ההספק שהרשת מספקת.
265|path|impedance|right||fig|שלב 2 · מה מעכב את הזרם בדרך?|מפרידים בין התנגדות להיגב. שניהם משפיעים על מפל המתח, ורק ההתנגדות מייצגת כאן הפסד הספק פעיל.
270|trBase|scan|uk|U_{k\%}=10,\quad S_n=5\,\mathrm{MVA}|fig|השנאי · מתח קצר באחוזים|הנתון 10% יאפשר לנו לחשב עכבה באוהם בצד המתח הגבוה.
276.2|zEq|impedance|trData|X_{TR}\simeq\lvert Z_{TR}\rvert|12|מגודל העכבה להיגב|כאשר מזניחים את ההתנגדות, אורך חץ העכבה שווה בקירוב להיגב החיובי.
280.5|zBase|impedance|trData||12|נוסחת גודל עכבת השנאי|במונה מתח הקצר באחוזים כפול ריבוע המתח הנקוב בצד שאליו מייחסים את החישוב.
289.8|zRated|scan|trData|S_n=5\,\mathrm{MVA},\quad U_n=22\,\mathrm{kV}|12|במכנה מאה כפול ההספק הנקוב|משתמשים בדירוג השנאי, חמישה מגה־וולט־אמפר. ההספק שמספק הממיר אינו הדירוג הזה.
297.6|zPercent|impedance|uk|2|12|איפה מחלקים במאה?|החלוקה במאה כבר כלולה בנוסחה. מציבים במונה 10 כדי לקבל את השבר 0.10.
302|zSub|zKeys|trData|X_T\simeq\frac{10\cdot 22^2}{100\cdot 5}\,\Omega|12|מציבים מתח והספק באותה מערכת יחידות|ריבוע של קילו־וולט חלקי מגה־וולט־אמפר נותן אוהם. מסמנים בסוגריים את המכנה כולו.
308.3|zEquivalent|zKeys|trData|3|12|הכפל והחילוק במחשבון|מחלקים עשר במאה ומכפילים בריבוע של 22 חלקי חמש. כאן השבר פוצל לשתי פעולות.
315.5|xAnswer|impedance|trData|4|12|התקבל היגב השנאי באוהם|כעת נוסיף אליו את ההיגב של קו 2.
319.2|line2|scan|line2||13|מה ערכי קו 2?|בנוסחאון מופיעות ההתנגדות וההיגב של הקו. כל אחד מהם גדל ביחס ישר לאורך.
324.5|unitLine|impedance|line2|5|13|קוראים את הערכים לקילומטר|ההתנגדות היא 0.387 אוהם לקילומטר וההיגב 0.1 אוהם לקילומטר.
331.7|twoK|scan|length2|\begin{gathered}R_2=0.387\cdot2\,\Omega\\X_2=0.1\cdot2\,\Omega\end{gathered}|13|אורך הקו שני קילומטרים|יחידת הקילומטר מתבטלת בכפל. אין צורך להמיר למטרים כאשר שני הנתונים נקובים לקילומטר.
335.3|lineAnswer|impedance|line2|6|13|התנגדות והיגב בקו 2|לכל אורך הקו מתקבלים 0.774 אוהם של התנגדות ו־0.2 אוהם של היגב.
342|chain|impedance|right|\begin{gathered}R_\Sigma\simeq 0+0.774=0.774\,\Omega\\X_\Sigma=9.68+0.2=9.88\,\Omega\end{gathered}||מרכיבים את המסלול|אותו הספק עובר בקירוב דרך השנאי וקו 2. מחברים התנגדויות בנפרד והיגבים בנפרד.
345|drops|profile|right|\Delta U=\Delta U_{TR}+\Delta U_2|6|שלב 3 · מפל המתח הכולל|נוסחת קאפ בעמ׳ 6 מתארת מפל שלוב ברשת תלת־מופעית. בעמ׳ 7 נבחר את השורה שמתאימה להספקי הקטעים.
347.9|fromTable|profile|line2|\Delta U_2\simeq\frac{P_{PV}R_2+Q_{PV}X_2}{U_n}|7|עמ׳ 7 · מפל בוולטים לפי הספקי קטעים|כאן יש רק קטע אחד. מציבים את ההתנגדות וההיגב שלו.
352.2|trDrop|profile|tr||21|מפל מתח בשנאי לפי הנוסחאון|האות B בנוסחאון מסמנת הדק של השנאי. בשאלון B היא צומת העומס אחרי הקו. בקירוב נציב במכנה את המתח הנקוב בצד הגבוה.
361.8|longitudinal|profile|right|\begin{gathered}\Delta U_{TR}\simeq\frac{P_{PV}\cdot0+Q_{PV}X_T}{U_n}\\ U_B=U_0-(\Delta U_{TR}+\Delta U_2)\end{gathered}|21|מוסיפים את הקו למסלול|מפל השנאי ומפל הקו יחד יורדים ממתח ההתחלה האידאלי. ההתנגדות של השנאי בלבד הוזנחה.
370.4|minus|profile|a|7|21|מאחדים את שני המפלים לשבר אחד|המכנה המשותף הוא המתח הנקוב בצד הגבוה. הסימן השלילי חל על כל השבר.
378.7|activeTerm|impedance|r2|P_{PV}R_2=4.185\cdot0.774||האיבר הראשון במונה|ההספק הפעיל מהממיר מוכפל בהתנגדות קו 2. בקירוב שבחרנו אין תרומה מהתנגדות השנאי.
385.1|reactiveTerm|impedance|x2|\begin{gathered}Q_{PV}(X_T+X_2)\\\approx1.654018\cdot(9.68+0.2)\end{gathered}||האיבר השני במונה|ההספק העיוור מוכפל בסכום שני ההיגבים שבטור. שומרים על הסוגריים.
391.6|divide|dropKeys|tap3|8|21|מחלקים את כל המונה ב־22|מציבים 22 קילו־וולט גם כמתח התחלה וגם במכנה. בדרגה 3 שני הערכים שווים.
400.9|fullDrop|profile|right|\Delta U_{\rm full}\approx0.89004\,\mathrm{kV}||שומרים את המפל בייצור מלא|המפל כולל את השנאי וקו 2. אותו ערך ישמש גם בסעיפים ג׳ ו־ד׳.
404.8|subtractDrop|profile|a|U_B\simeq22-0.89004\,\mathrm{kV}||מחסרים את המפל ממתח ההתחלה|נעים בכיוון זרימת ההספק, מהממיר אל העומס.
409.6|answerB|profile|node|U_B\approx21.10996\,\mathrm{kV}\approx21.110\,\mathrm{kV}||תשובה א׳ · המתח בעומס בייצור מלא|המתח השלוב בנקודה B נמוך מהמתח האידאלי. שומרים במחשבון את התוצאה לפני עיגול.
413.4|checkB|profile|tr|U_A\simeq22-\frac{1.654018\cdot9.68}{22}\approx21.27223\,\mathrm{kV}||דיוק לקריינות · מה מייצגים 22 קילו־וולט?|זהו המתח האידאלי לפני המפלים. בקירוב התרגיל מתח ההדקים ב־A תחת עומס כבר קטן ממנו בגלל מפל השנאי.
424.2|rightWay|grid|right|U_0>U_A>U_B||בדיקת היגיון · המתח ירד|בשני הרכיבים של המסלול המפל חיובי. לכן החיסור מתאים לכיוון ההספק.
436|b|scan|b||parts|ב׳ · מה המתח בצד הרשת ב־C?|נמצא תחילה כמה מההספק מספקת הרשת. רק החלק הזה עובר בקו 1.
442.3|fromGrid|scan|left||fig|מתקדמים מהעומס אל הרשת|נשתמש במתח שנמצא בסעיף א׳ ובאורך קו 1.
449.2|balanceStart|balance|network||4|שלב 1 · מאזן הספקים|עובדים בהספק מרוכב. המאזן צריך להתקיים גם ברכיב הפעיל וגם ברכיב העיוור.
455.4|approx|grid|node||fig|הנחת החישוב במאזן|מזניחים את הפסדי ההספק בדרך לצורך חלוקת ההספק בין המקורות. את מפלי המתח עדיין מחשבים.
464|supplies|balance|node|\underline S_L=\underline S_1+\underline S_{PV}||שתי תרומות בכניסה לצומת|החלק הירוק מגיע מהממיר. החלק הכחול מגיע מהמקור שב־C ומשלים את הספק העומס.
471.5|subtract|balance|node|\underline S_1=\underline S_L-\underline S_{PV}||מבודדים את תרומת הרשת|מחסרים משני האגפים את ההספק המרוכב של הממיר. כל אחד משני רכיביו יורד מהרכיב המתאים בעומס.
476.8|share|shares|node|\begin{gathered}P_1=P_L-P_{PV}\\Q_1=Q_L-Q_{PV}\end{gathered}||כמה חסר להשלמת כל שורה?|כמו בפיצה שמחלקים בין שני חברים, כל עיגול מייצג שלם. בירוק חלק הממיר ובכחול החלק שנותר לרשת להשלים.
490.6|firstOrder|grid|length1|L_1=8\,\mathrm{km}|fig|קודם הספק, אחר כך מפל|שמונה קילומטרים מפרידים בין הרשת לעומס. כדי לחשב את המפל לאורכם צריך לדעת איזה הספק עובר בקו 1.
499.6|firstLength|scan|length1|L_1=8\,\mathrm{km}|fig|לכל ענף האורך שלו|מיד נציב את הפרש ההספקים בקו שאורכו שמונה קילומטרים. אין לצרף אליו את אורך קו 2.
506.3|loadAngle|power|load|\underline S_L=8.5\angle\cos^{-1}(0.85)\,\mathrm{MVA}|6|דיוק ביחידות · העומס נתון במגה־וולט־אמפר|מניחים שהעומס השראי ובוחרים זווית חיובית. שתי התרומות במאזן צריכות להיות באותה יחידה.
511|loadRect|power|cosL|\begin{gathered}\varphi_L\approx31.78833^\circ\\\underline S_L\approx(7.225+j4.477653)\,\mathrm{MVA}\end{gathered}|6|מפרקים את העומס לשני רכיבים|כופלים 8.5 בקוסינוס הזווית ובסינוס שלה. לכל רכיב נפחית את תרומת הממיר.
515.6|difference|loadKeys|pv|9|6|מחסרים את התוצאה מסעיף א׳|האות L מציינת את העומס והאותיות PV את המערכת הסולארית. הסימון התחתון 1 הוא קו הרשת.
523.7|brackets|loadKeys|b|10|6|מחשבון · סוגריים סביב כל הספק|סוגרים את סוגרי העומס, מקלידים מינוס ופותחים סוגריים חדשים סביב שני רכיבי הממיר.
531.7|minusBoth|balance|node|\begin{gathered}\underline S_1\simeq(7.225-4.185)\\{}+j(4.477653-1.654018)\end{gathered}||המינוס פועל גם על הרכיב העיוור|בסוגריים הראשונים מחסרים הספקים פעילים ובשניים הספקים עיוורים. בשתי השורות נשאר ערך חיובי.
540|gridResult|balance|left|\underline S_1\approx(3.040+j2.823635)\,\mathrm{MVA}||תרומת הרשת בקו 1|זהו ההספק המרוכב שנכניס לחישוב המפל בקו השמאלי.
548.1|realGrid|balance|left|P_1=7.225-4.185=3.040\,\mathrm{MW}||הרכיב הפעיל של הרשת|בבדיקה בכיוון ההפוך מחברים את שתי התרומות וחוזרים ל־7.225 מגה־ואט של העומס.
554.1|qFix|balance|left|\begin{gathered}Q_1\approx 4.477653-1.654018\\{}=2.823635\,\mathrm{Mvar}=2823.635\,\mathrm{kvar}\end{gathered}||דיוק לקריינות · יחידת ההספק העיוור|המספר 2.823635 נמדד במגה־ואר. כדי לבטא אותו בקילו־ואר מכפילים באלף.
565|checkSum|b01|node|\begin{gathered}3.040+4.185=7.225\,\mathrm{MW}\\2.823635+1.654018\approx4.477653\,\mathrm{Mvar}\end{gathered}||משווים לטבלת המאזן שבפתרון|חיבור ערכי שתי ההזנות מחזיר את ערכי הצריכה, עד כדי עיגול.
572.9|toC|grid|left||fig|שלב 2 · מתחילים ב־B וחוזרים ל־C|החץ העליון בכחול מציין את כיוון ההספק. החץ התחתון בוורוד מציין את כיוון החישוב.
580.1|bothLines|profile|line1|\Delta U_1\simeq\frac{P_1 R_1+Q_1 X_1}{U_n}|7|נוסחת המפל האורכי בקו 1|בעמ׳ 7 בוחרים מפל בוולטים, רשת תלת־מופעית ושיטת הספקי קטעים. גם כאן מדובר בקטע אחד.
583.8|sumC|profile|left|\begin{gathered}U_B=U_C-\Delta U_1\\ U_C=U_B+\Delta U_1\end{gathered}||הפעם מוסיפים את המפל|כדי לבודד את המתח בתחילת הקו מוסיפים את אותו מפל לשני האגפים.
591.4|sign|grid|left||fig|מדוע השתנה הסימן?|בסעיף א׳ התקדמנו עם ההספק. כאן מתחילים ביעד של קו 1 וחוזרים לאחור אל המקור שלו.
598.5|reverse|grid|left|C\longrightarrow B,\qquad B\longrightarrow C||הספק מול כיוון החישוב|ההספק מגיע מ־C אל B. בחישוב הולכים מ־B אל C, ולכן המתח המבוקש גדול יותר.
609.4|expandC|profile|line1|\begin{gathered}R_1=r_0 L_1,\quad X_1=x_0 L_1\\\Delta U_1\simeq\frac{P_1r_0 L_1+Q_1x_0 L_1}{U_n}\end{gathered}|13|מציבים את שני רכיבי העכבה|בשני האיברים במונה מופיע אותו אורך. אפשר להוציא אותו כגורם משותף.
615.7|lineBase|profile|line1|11|7|האורך מוכפל בשני האיברים|בתוך הסוגריים ההספק הפעיל כפול ההתנגדות לקילומטר ועוד ההספק העיוור כפול ההיגב לקילומטר.
623.3|gridDen|scan|tap3|U_n=22\,\mathrm{kV}|taps|המכנה הוא המתח הנקוב|אותו קירוב כמו בסעיף א׳. את המפל מחלקים במתח הנקוב ואת התוצאה מוסיפים למתח ב־B.
627.7|gridKeys|gridKeys|line1|12|7|מקלידים את ההצבה של קו 1|שמים את 8 מחוץ לסוגריים, כופלים את שני הזוגות ומחלקים את הסכום כולו ב־22.
644.9|gridDrop|profile|left|\Delta U_1\approx0.53049\,\mathrm{kV}||מוסיפים את המפל למתח מסעיף א׳|משתמשים בערך השמור של מתח B. עיגול לפני החיבור עלול לשנות את הספרה האחרונה.
649.9|finalC|profile|left|\begin{gathered}U_C\approx21.10996+0.53049\\{}\approx21.64045\,\mathrm{kV}\end{gathered}||תשובה ב׳ · המתח ב־C|בעיגול לשלוש ספרות אחרי הנקודה מתקבלים 21.640 קילו־וולט.
654.7|above|profile|left|U_C>U_B||בדיקת היגיון · המקור גבוה מהעומס|המתח ב־C גבוה בכ־0.53 קילו־וולט מהמתח ב־B.
666.2|expected|grid|left|U_C-U_B\approx0.53049\,\mathrm{kV}||הכיוון תואם לתוצאה|כשנעים בחזרה אל המקור מתחילים במתח הנמוך יותר ומוסיפים את המפל בדרך.
671.3|sunset|grid|c||parts|מה ישתנה כשהשמש שוקעת?|בסעיף הבא נחזור לענף הסולארי. דרגת השנאי עדיין 3.
676.6|c|scan|c||parts|ג׳ · מה המתח ב־B בערב?|הייצור יורד ל־30% מהיכולת המרבית. מתח הממיר נשאר 400 וולט.
683.9|challenge|grid|frac|k=\frac{30}{100}=0.30||האם פחות ייצור פירושו מתח נמוך יותר?|נסו לנבא מה יקרה. כדאי לבדוק איזה חלק מהביטוי של סעיף א׳ תלוי בייצור.
697|why|profile|right|7|21|מה קבוע ומה משתנה?|מתח B מחושב כמתח האידאלי פחות המפל. הגודל שמשתנה עם ההספק נמצא בתוך השבר.
707.8|sameVolts|scan|uEvening|U_{PV}=400\,\mathrm V=0.4\,\mathrm{kV}|parts|מתח הממיר נשאר קבוע|הנתון הזה מופיע במפורש בסעיף ג׳. אין להכפיל את 400 הוולטים ב־0.30.
711.7|sameTap|scan|tap3|U_0=\frac{22}{0.4}\cdot0.4=22\,\mathrm{kV}|21|גם יחס ההשנאה נשאר קבוע|עדיין משתמשים בדרגה 3. נקודת ההתחלה של החישוב זהה לזו של סעיף א׳.
719.5|splitP|eveningPlot|pf|P'=k\lvert\underline S_{PV}\rvert\cos\varphi=kP_{PV}|6|מקדם ההספק לא השתנה|הזווית נשמרת. כאשר ההספק המדומה קטן, הרכיב הפעיל קטן באותו יחס.
723.6|splitQ|eveningPlot|pf|Q'=k\lvert\underline S_{PV}\rvert\sin\varphi=kQ_{PV}|6|גם הרכיב העיוור קטן|מכיוון שהזווית לא השתנתה, גם הסינוס קבוע. אותו כפל חל על שני הרכיבים.
727.5|thirty|eveningPlot|frac|\begin{gathered}P'=0.30\cdot4.185=1.2555\,\mathrm{MW}\\Q'\approx0.30\cdot1.654018\\{}\approx0.496205\,\mathrm{Mvar}\end{gathered}||נותרו שלושים אחוזים משני ההספקים|זו ירידה ל־30% מהערך המקורי, כלומר הפחתה של 70%.
730.4|factor|eveningPlot|right|\Delta U'\simeq\frac{\begin{aligned}&(kP_{PV})R_2\\&{}+(kQ_{PV})(X_T+X_2)\end{aligned}}{U_n}|21|חוזרים לביטוי המלא של המפל|את ההספקים החלקיים מציבים בדיוק במקום שבו הופיעו ההספקים המקוריים. העכבות והמכנה נשארים קבועים.
736.6|outside|eveningPlot|right|\begin{gathered}\Delta U'\simeq k\frac{\begin{aligned}&P_{PV}R_2\\&{}+Q_{PV}(X_T+X_2)\end{aligned}}{U_n}\\{}=k\Delta U_{\rm full}\end{gathered}|21|מוציאים גורם משותף משני האיברים|השבר שנותר לאחר הוצאת המקדם הוא בדיוק המפל בייצור מלא שכבר חישבנו.
745.8|evenFormula|eveningPlot|c|13||רק המפל מוכפל ב־0.30|המתח האידאלי נשאר מחוץ לכפל. לכן עכשיו נחסר מאותו מתח מספר קטן יותר.
754.1|evenSub|eveKeys|c|14||מציבים את המפל מסעיף א׳|מחשבים תחילה את המכפלה. המפל החדש הוא כ־0.26701 קילו־וולט.
763.8|evenAnswer|eveningPlot|node|U_B\approx21.73299\,\mathrm{kV}\approx21.733\,\mathrm{kV}||תשובה ג׳ · מתח B בערב|בקירוב שלנו המתח עלה משום שמפל המתח בענף הסולארי קטן.
769|rise|eveningPlot|c|21.733\,\mathrm{kV}>21.110\,\mathrm{kV}||משווים לייצור מלא|מימין נקודת התחלה קבועה של 22 קילו־וולט. ככל שהפס הוורוד מתקצר, המתח בעומס מתקרב אליה.
774.8|compare|eveningPlot|c|U_{B,30\%}-U_{B,100\%}\approx0.62303\,\mathrm{kV}||הפער בין שני המצבים|השוו את שני הסמנים הצהובים. העלייה במתח שווה לגודל ההפחתה במפל.
781.9|d|scan|d||parts|ד׳ · איזו דרגה תקרב את B ליעד?|חוזרים לייצור מלא. הפעם מותר לשנות את הדרגה.
786.3|fullAgain|profile|tap3|U_{B,3}\approx21.110\,\mathrm{kV}||נקודת המוצא בדרגה 3|מתח העומס קטן בכ־0.89004 קילו־וולט מהיעד. שינוי הדרגה ישנה את יחס המתחים.
793.3|wanted|scan|target|U_{B,*}=22\,\mathrm{kV}|parts|היעד מתייחס לנקודה B|מחפשים את המתח הקרוב ביותר ל־22 קילו־וולט אחרי המפלים בשנאי ובקו.
802.6|tapBook|target|table||21|עמ׳ 21 · ויסות מתח ובחירת דרגות|אותיות ההדקים בנוסחאון שייכות לשנאי עצמו. כאן נעזרים ביחסי המתחים בטבלה ומחשבים את המפל הכולל עד העומס.
808.9|criterion|taps|target|\varepsilon_i=\lvert U_{B,i}-22\,\mathrm{kV}\rvert||משווים את המרחק מהיעד|הערך המוחלט מבטל את הסימן. גם מתח הגבוה מעט מהיעד יכול להיות הקרוב ביותר אליו.
821.2|fullKnown|target|right|U_B\simeq U_{\rm tap}-\Delta U_{\rm full}||דיוק לקריינות · מה כולל המפל?|כ־0.89004 קילו־וולט הם המפל בשנאי ובקו 2 יחד. זה המפל בהספק מלא שאותו נרצה לפצות.
830.5|addBack|target|target|U_{B,*}=U_{\rm tap}-\Delta U_{\rm full}||כדי להגיע ליעד צריך להתחיל גבוה יותר|נוסיף את המפל לשני האגפים וכך נבודד את מתח הדרגה המבוקש.
837|lastFormula|target|target|15|21|מהו מתח הדרגה הרצוי?|המתח האידאלי בצד הגבוה שווה למתח שרוצים בעומס בתוספת המפל עד אליו. זו התאמה לסדר הנקודות בתרגיל.
844.9|tapSub|target|target|16||מציבים את היעד ואת המפל המלא|במחשבון מוסיפים ל־22 את ערך המפל מסעיף א׳ לפני עיגול.
850.8|idealValue|target|table|17||דרוש מתח התחלתי של כ־22.89004 קילו־וולט|זה הערך הרצוי לפני המפל. עכשיו נבדוק אילו דרגות זמינות בטבלה.
858.4|whereTable|scan|table||taps|עמ׳ 4 בשאלון · חמש דרגות|קראו את עמודת המתח הגבוה. המתח בצד הממיר נשאר 400 וולט בכל אחת מהשורות.
863.8|compareTaps|taps|top|22.55<22.89004<23.10|taps|שתי הדרגות הסמוכות למתח הדרוש|לצורך ההשוואה נניח בקירוב שהמפל נשאר קבוע. נשווה כל חלופה לפי המתח המתקבל בעומס.
872|second|scan|tap2|U_{0,2}=22.55\,\mathrm{kV}|taps|מתחילים בדרגה 2|לוקחים את המתח מהעמודה האמצעית של השורה השנייה ומחסרים את אותו מפל.
878.8|subSecond|scan|tap2|U_{B,2}\simeq22.55-0.89004\,\mathrm{kV}|taps|מחסרים את המפל מהמתח של דרגה 2|את שתי החלופות נחשב עם הערך השמור של המפל.
882|twoDown|taps|tap2|\begin{gathered}U_{B,2}\simeq22.55-0.89004\\{}\approx21.66\,\mathrm{kV}\end{gathered}|taps|אחרי המפל נשארים מתחת ליעד|הנקודה הכחולה מסמנת את המתח בעומס. הקו הוורוד מסמן את היעד.
885.6|twoGap|taps|tap2|\varepsilon_2\approx\lvert21.66-22\rvert=0.34\,\mathrm{kV}||מרחק של כ־0.34 קילו־וולט|נשמור את המרחק ונשווה אותו לחלופה השנייה.
890.5|first|scan|tap1|U_{0,1}=23.10\,\mathrm{kV}|taps|עוברים לדרגה 1|זוהי הדרגה שמספקת את המתח ההתחלתי הגבוה ביותר בטבלה.
897|subFirst|scan|tap1|U_{B,1}\simeq23.10-0.89004\,\mathrm{kV}|taps|מחסרים את המפל מהמתח של דרגה 1|המתח לפני המפל גבוה ב־0.55 קילו־וולט מהחלופה הקודמת.
900.2|oneDown|taps|tap1|\begin{gathered}U_{B,1}\simeq23.10-0.89004\\{}\approx22.21\,\mathrm{kV}\end{gathered}|taps|הפעם עוברים מעט את היעד|הסמן הירוק נמצא מימין לקו היעד. עכשיו נחשב את אורך הקטע שביניהם.
903.9|oneGap|taps|tap1|\varepsilon_1\approx\lvert22.21-22\rvert=0.21\,\mathrm{kV}||מרחק של כ־0.21 קילו־וולט|אמנם עברנו את 22, אך המרחק מהיעד הצטמצם.
907.7|nearest|taps|top|0.21\,\mathrm{kV}<0.34\,\mathrm{kV}||דרגה 1 קרובה יותר|בסעיף ד׳ הקריטריון הוא קרבה למתח הנקוב. אין דרישה להישאר דווקא מתחתיו.
916|farther|taps|lower|U_{B,5}<U_{B,4}<U_{B,3}<22\,\mathrm{kV}|taps|מה בנוגע לדרגות 3 עד 5?|המתחים ההתחלתיים בשלוש הדרגות האלה נמוכים יותר. אחרי אותו מפל הן רחוקות יותר מהיעד.
920.2|choice|taps|tap1|\begin{gathered}K_1=\frac{23.10}{0.400}=57.75\\U_{B,1}\approx22.21\,\mathrm{kV}\end{gathered}|21|תשובה ד׳ · בוחרים בדרגה 1|יחס המתחים הוא 23.10 קילו־וולט ל־400 וולט. אחרי המפל מתקבלים כ־22.21 קילו־וולט בעומס.
929.7|summary|grid|network||fig|שאלת חזרה · מה למדנו מההשוואה?|חוזרים לשני המצבים בדרגה 3. חשבו מה היה קבוע בשניהם ומה השתנה.
937.3|recall|grid|c||parts|למה המתח ב־B עלה כשפחת הייצור?|איזה גודל הופיע אחרי סימן החיסור בסעיף א׳?
950.7|fixedIdeal|scan|fixed|U_0=55\cdot0.4=22\,\mathrm{kV}|21|דיוק לקריינות · המתח האידאלי נשאר קבוע|בדרגה 3 הממיר שומר על 400 וולט. בפועל מתח ההדקים של השנאי תלוי גם במפל הפנימי שלו.
958.1|smallerDrop|eveningPlot|right|\Delta U'\simeq0.30\cdot0.89004\approx0.26701\,\mathrm{kV}||דרך השנאי וקו 2 עובר פחות הספק|המפל במסלול הזה קטן. בענף הרשת ההספק עשוי דווקא לגדול כשהממיר מספק פחות.
966.3|conclusion|eveningPlot|c|22-0.26701>22-0.89004||מאותו מספר מחסרים פחות|לכן מתח העומס עולה לפי נתוני השאלה. ברשת אחרת יש לברר תחילה איזה מתח נשמר קבוע.
975.5|clouds|neighborhood|network|||הרחבה · עננים מעל גגות סולאריים|ענן נע משנה את הקרינה על הפאנלים. הייצור עשוי להשתנות גם בלי שינוי בצריכה.
983.3|variable|grid|network|||הייצור משתנה בטווחי זמן שונים|כיוון הזרימה, העומס ומאפייני הרשת משפיעים על גודל שינוי המתח.
997.3|automatic|neighborhood|table|||הבהרה לקריינות · לא כל משנה דרגות אוטומטי|בשאלה נתונות חמש דרגות. לא נאמר אם אפשר לעבור ביניהן תחת עומס או אם קיים בקר אוטומטי.
1002.5|flicker|neighborhood|network|||דיוק לקריינות · ענן אינו מחייב הבהוב|שינוי בייצור אינו גורר בהכרח הבהוב תאורה. כדי להעריך זאת צריך לדעת גם כמה המתח משתנה ובאיזה קצב.
1009.2|review|b01|network||fig|דרך בדיקה למבחן|מסמנים מי מזין את מי, מחשבים לכל ענף את שני רכיבי ההספק ובודקים את כיוון החישוב ביחס לזרימה.
1016|end|taps|tap1|U_{B,1}\approx22.21\,\mathrm{kV}|taps|לפני שבוחרים דרגה|מחשבים את המתח בעומס אחרי המפל ומשווים מרחקים מהיעד. כאן דרגה 1 היא הקרובה ביותר.
`,[
 'בייצור מלא ובדרגה 3 המפל הכולל כ־0.89004 קילו־וולט ומתח B כ־21.110 קילו־וולט.',
 'הרשת משלימה 3.040 מגה־ואט וכ־2.823635 מגה־ואר. מתח C כ־21.640 קילו־וולט.',
 'בייצור של 30% ובדרגה 3 המפל יורד לכ־0.26701 קילו־וולט ומתח B עולה לכ־21.733 קילו־וולט.',
 'בייצור מלא דרגה 1 נותנת כ־22.21 קילו־וולט ב־B ומרחק של כ־0.21 קילו־וולט מהיעד.'
],{
 missing:['איזה קו מוביל את תרומת הרשת?','קו 1','קו 2','נקודה C מסמנת את הרשת וקו 1 מחבר אותה לצומת B.'],
 positive:['האם מקדם הספק 0.93 לבדו קובע את סימן ההספק העיוור?','כן','לא','לזווית חיובית ולזווית הנגדית אותו קוסינוס. מציינים בנפרד את הנחת הכיוון.',1],
 zRated:['איזה הספק מציבים במכנה של עכבת השנאי?','4.5 מגה־וולט־אמפר','5 מגה־וולט־אמפר','לחישוב עכבת השנאי דרוש הדירוג שלו. 4.5 הוא ההספק של הממיר.',1],
 share:['מה מחסרים מההספק העיוור של העומס?','הספק עיוור של הממיר','הספק פעיל של הממיר','המאזן מתקיים בנפרד לרכיבים הפעילים ולרכיבים העיוורים.'],
 reverse:['איך חוזרים ממתח B למתח C?','מחסרים את המפל','מוסיפים את המפל','ההספק בקו 1 מגיע מ־C. המתח בתחילתו גבוה מהמתח בקצה B.',1],
 challenge:['מה נותר קבוע בסעיף ג׳?','מתח הממיר','הספק הממיר','גם בייצור של 30% מתח הממיר הוא 400 וולט.'],
 criterion:['איזו תוצאה קרובה יותר ל־22 קילו־וולט?','21.66','22.21','המרחק של 22.21 מהיעד הוא 0.21 בלבד. חשוב להשוות מרחקים משני צדי היעד.',1],
 recall:['מה קטן לשלושים אחוזים בסעיף ג׳?','מפל המתח בענף הסולארי','המתח האידאלי','שני רכיבי ההספק קטנו באותו יחס. מתח הממיר והדרגה נותרו קבועים.']
},art,refs);

import {build,text,box,line,path,arrow,flow,vec,polar,dot,bars,keys,lerp,sky,gold,pink,pale,mint,dim} from './board.mjs';

const regions={
 title:[727,10,82,29],intro:[40,146],pv:[206,101,393,33],load:[271,225,267,34],
 all:[96,269,705,329],grid:[97,326,389,124],source:[674,300,126,149],junction:[557,357,129,151],
 A:[559,394,103,143],B:[539,362,90,83],C:[442,358,74,81],BC:[443,358,150,89],
 xf:[464,272,119,170],xfData:[466,272,118,82],tapTable:[95,642,613,258],mid:[337,766,371,49],
 tap3:[469,919,342,36],a:[79,957,731,61],b:[78,1018,732,58],c:[46,1078,764,57],d:[1136,88]
};
const has=(id,list)=>list.split(' ').includes(id);
const dashed='stroke-dasharray="8 9"';
const ring=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="none" stroke-width="5"/>';
const active=(d,t,c,on)=>on?flow(d,t,c):path(d,dim,4);
function network(t,id){
 const night=has(id,'d need400 night flowIn sign plus recallIn');
 const branch=has(id,'whereA first a onlyA down magnitude subA');
 const focus=has(id,'through move inTx export minus recallOut');
 const lineOnly=id==='km';
 const unknown=has(id,'summary recall');
 const split=has(id,'pv split');
 const excess=has(id,'paradox b positive signQ balance compare through');
 const q=id==='signQ';
 const load=!focus&&!lineOnly&&!split&&!unknown;
 const out=!branch&&!split&&!unknown;
 const pv=!night&&!lineOnly&&!focus&&!unknown;
 let svg=text(360,42,unknown?'מה מתהפך בין הסעיפים?':q?'כיוון ההספק העיוור לפי ההנחה':lineOnly?'הקו מחבר את הרשת אל נקודה C':focus?'המקטע בין B ל־C':night?'הרשת מזינה את הצרכן':'הממיר מזין את המתקן',pale,28);
 svg+=box(17,135,95,78,'#163349',lineOnly||night?sky:dim)+text(65,184,'רשת',pale,26)
  +box(572,129,130,91,'#163349',pv?gold:dim)+text(637,165,'PV',pv?gold:dim,30)+text(637,203,night?'כבוי':'ממיר',pv?pale:dim,23)
  +box(367,325,165,68,'#163349',load?mint:dim)+text(450,369,'צרכן',load?mint:pale,26)
  +ring(252,174,36,focus?gold:pale)+ring(284,174,36,focus?gold:pale)+text(268,262,'שנאי',pale,24)
  +active(night?'M112 174H216':'M216 174H112',t,sky,lineOnly||out&&!focus)
  +active(night?'M320 174H450':'M450 174H320',t,night?sky:excess||focus?gold:sky,out&&!lineOnly)
  +active('M572 174H450',t,gold,pv)
  +active('M450 174V325',t,mint,load)
  +dot(450,174,pale)+dot(450,273,load?mint:dim)+dot(357,174,out?gold:dim)+dot(200,174,sky)
  +text(486,282,'A',branch?mint:pale,30)+text(357,216,'B',excess?gold:pale,30)+text(200,216,'C',sky,30);
 if(load)svg+=arrow(417,217,417,302,mint,t);
 if(out&&!lineOnly)svg+=night?arrow(320,111,440,111,sky,t):arrow(440,111,320,111,gold,t);
 if(lineOnly||out&&!focus)svg+=text(154,114,'5 km',sky,23);
 if(pv)svg+=arrow(565,111,461,111,gold,t);
 if(focus)svg+=path('M198 338V360H356V338',gold,4)+text(278,399,'B ↔ C',gold,25);
 if(split)svg+=ring(450,174,20+13*lerp(t),gold);
 if(night)svg+=text(637,258,'0 kW',dim,25)+text(614,371,'400 V',mint,23);
 if(id==='down'||id==='compare')svg+=text(610,372,'216.51 A',mint,26);
 if(id==='compare')svg+=text(352,93,'231.35 A',gold,26);
 return svg;
}
function measured(t,id){
 const ref=has(id,'ref zero sumS reduce root balanced');
 const lineU=has(id,'lineU root');
 const cx=330,cy=215,r=150;
 const ph=[[0,'L1',mint],[-120,'L2',sky],[120,'L3',gold]];
 let out=dot(cx,cy,pale)+text(cx-24,cy+9,'N',pale,22);
 for(const [i,[deg,name,c]] of ph.entries()){
  const [x,y]=polar(cx,cy,r+38,deg);
  out+=vec(cx,cy,r,deg,c,t,.34*i)+text(x,y+8,name,c,25);
 }
 if(lineU){
  const [x,y]=polar(cx,cy,r,-120);
  out+=arrow(x,y,cx+r,cy,pink,t,1.3)+text(465,327,'400 V',pink,29);
 }else if(ref)out+=text(421,177,'0°',mint,27)+text(163,93,'120°',gold,25)+text(163,356,'−120°',sky,25);
 return out;
}
function mirror(t,id){
 const k=lerp(t,.25,2.2),flip=has(id,'reverse solveI repeat flip');
 const j=flip||has(id,'minusAngle divideB reflect')?-1:1;
 const x=130,y=214,X=460,h=138;
 const showIm=id!=='realPart';
 const Y=y+j*h*(1-2*k);
 return line(52,y,667,y,sky,4)+line(x,39,x,390,dim,3)
  +text(660,y-18,'Re',sky,24)+text(x-44,50,'Im',pale,23)
  +line(X,y-h,X,y+h,dim,3,dashed)
  +line(x,y,X,y+j*h,dim,4,dashed)
  +arrow(x,y,X,y,sky,t,0,6)
  +text(558,y+j*h+8,flip?'a + jb':'a − jb',pale,25)
  +text(558,y-j*h+8,flip?'a − jb':'a + jb',mint,25)
  +(showIm?arrow(x,y,X,Y,mint)+dot(X,Y,mint)+line(X,y,X,Y,gold,4):dot(X,y,mint))
  +text(360,416,showIm?'אותו רכיב ממשי, סימן מדומה הפוך':'הרכיב האופקי נשמר',pale,23);
}
function wave(t,id){
 const lag=has(id,'coil lag');
 const offset=lag?Math.acos(.8):Math.PI*.32;
 let s=text(360,47,lag?'הזרם מגיע לשיא אחרי המתח':'הזווית קובעת מתי מגיע השיא',pale,28)
  +line(43,216,678,216,dim,3)+line(43,69,43,354,dim,3);
 for(const [i,c] of [sky,mint].entries()){
  const f=x=>216-(i?94:121)*Math.sin(x*Math.PI/225-i*offset);
  let d='M43 '+f(0);
  for(let x=3;x<=630;x+=3)d+='L'+(43+x)+' '+f(x);
  const x=630*(t%5)/5;
  s+=path(d,c,5)+dot(43+x,f(x),c,9);
  const peak=43+112.5+i*225*offset/Math.PI;
  s+=line(peak,71,peak,341,c,2,dashed);
 }
 return s+text(219,399,'מתח',sky,27)+text(487,399,'זרם',mint,27);
}
function pq(t,id){
 const pv=has(id,'degreesPV activePV reactivePV');
 const exportPower=has(id,'qOut absB');
 const a=pv?279:exportPower?159:120,b=pv?110.26786:exportPower?20.26786:90;
 const u=361/a,x=101,y=353,X=x+u*a,Y=y-u*b;
 const p=has(id,'pLoad qLoad activePV reactivePV')||exportPower;
 const q=has(id,'qLoad reactivePV')||exportPower;
 const magnitude=id==='parts'?'?':exportPower?'?':pv?'300':'150';
 const angle=has(id,'angleLoad rect pLoad qLoad degreesL')?'36.87°':has(id,'degreesPV activePV reactivePV')?'21.565°':'φ';
 return line(x,y,653,y,dim,3)+line(x,51,x,393,dim,3)
  +arrow(x,y,X,y,sky,t)+arrow(X,y,X,Y,gold,t,.65)
  +arrow(x,y,X,Y,mint,t,1.4)
  +text(360,46,'S = '+magnitude+' kVA',mint,29)
  +text((x+X)/2,398,p?'P = '+a+' kW':'P',sky,26)
  +text(484,(y+Y)/2+7,q?b.toFixed(2)+' kvar':'Q',gold,24,'start')
  +(exportPower?'':text(279,331,angle,pale,24));
}
function difference(t,id){
 const arm=has(id,'separate diffP diffQ takeAway pOut anglesB');
 const fx=lerp(t,.35,2),x=81,y=352,k=1.83;
 // A single scale preserves the angle between the two complex powers.
 const X=x+279*k,Y=y-110.26786*k,u=120*k,v=90*k;
 const end=[x+u,y-v],tip=[X,Y];
 const translated=arm?fx:0;
 const base=[x+translated*(X-x-u),y+translated*(Y-y+v)];
 let s=line(40,y,674,y,dim,3)+line(x,75,x,391,dim,3)+text(40,73,'Q',gold,27)+text(679,383,'P',sky,27)
  +arrow(x,y,...tip,gold,t)+arrow(x,y,...end,mint,t)
  +text(255,161,'150 kVA',mint,25)+text(559,111,'300 kVA',gold,25);
 if(arm)s+=arrow(...base,base[0]+u,base[1]-v,mint)+arrow(x,y,...base,pink,t,.35)
  +text(301,405,'S(B) = S(PV) − S(L)',pink,25);
 else s+=line(...end,...tip,pink,4,dashed)+text(360,410,'ההפרש מחבר את קצות החצים',pink,23);
 return s;
}
function current(t,id){
 const compare=has(id,'answerB angleB compareI');
 const small=compare?1.96:1.67;
 const x=88,y=83;
 let s=line(54,y,665,y,sky,4)+text(605,55,'L1 · 0°',sky,25);
 for(const [i,[a,b,c,label]] of [[173.205,129.904,mint,'A'],[229.497,29.254,gold,'B']].entries()){
  if(i&&!compare)break;
  const X=x+small*a,Y=y+small*b;
  s+=line(X,y,X,Y,dim,3,dashed)+arrow(x,y,X,Y,c,t,i*.75)+text(X+34,Y+11,label,c,27);
 }
 return s+text(220,397,'216.51 A',mint,27)+(compare?text(527,397,'231.35 A',gold,27):'');
}
function glass(t,id){
 const foam=id==='foam',water=id==='water';
 let s=path('M239 52V365H485V52',pale,7)+box(250,351-193*lerp(t),224,193*lerp(t),sky,'none',2);
 if(foam)s+=box(250,156-82*lerp(t,.65),224,82*lerp(t,.65),gold,'none',2);
 if(water)return s+text(360,258,'60 L','#132a40',30)+text(360,109,'40 L',pale,29)+line(250,155,474,155,dim,3,dashed);
 return s+text(362,266,'P','#132a40',37)+(foam?text(362,129,'Q','#132a40',32):'')+text(360,414,'משל בלבד · הרכיבים ניצבים',pale,24);
}
function magnet(t){
 const pulse=(1+Math.cos(t*2))/2;
 let s=box(26,140,131,114,'#17384b',sky)+text(91,209,'AC',sky,30);
 for(let i=0;i<4;i++)s+='<ellipse cx="552" cy="190" rx="'+(86+i*14)+'" ry="'+(49+i*30)+'" fill="none" stroke="'+gold+'" opacity="'+(.2+.8*pulse)+'" stroke-width="4"/>';
 return s+path('M157 195H443q14 -57 28 0t28 0t28 0t28 0t28 0t28 0H681',mint,6)
  +arrow(190+225*(pulse<.5),150,190+225*(pulse>=.5),150,pale)
  +text(360,399,'אנרגיה נאגרת בשדה וחוזרת למקור',gold,27);
}
function winding(t,id){
 const noR=!has(id,'impedance winding missingR');
 const rated=has(id,'tapRatio K base');
 if(rated)return ring(310,193,88,sky)+ring(406,193,88,mint)
  +line(62,193,222,193,sky,5)+line(494,193,661,193,mint,5)
  +text(124,151,'22 kV',sky,27)+text(595,151,'400 V',mint,27)
  +arrow(610,319,110,319,gold,t)+text(360,387,has(id,'K base')?'K = 55':'K = U₁ / U₂',gold);
 return text(360,50,'מעגל תמורה למופע בצד הגבוה',pale,27)
  +dot(64,176,sky)+dot(655,176,mint)+text(64,143,'C',sky)+text(655,143,'B′',mint)
  +path('M64 176H179m136 0h80q0 -63 30 -63t30 63q0 -63 30 -63t30 63q0 -63 30 -63t30 63H655',pale,5)
  +box(179,153,136,46,'#173449',noR?dim:pink,3)+text(247,118,noR?'R ≈ 0':'R',noR?dim:pink,26)
  +(noR?line(179,176,179+136*lerp(t),176,mint,6):'')
  +text(483,240,'jX',gold,28)+arrow(625,303,91,303,sky,t)
  +text(360,385,has(id,'zResult obstacle')?'Z ≈ j46.095 Ω':noR?'Z ≈ jX':'Z = R + jX',gold,28);
}
function voltage(t,id){
 const plus=has(id,'nightEq nightSub');
 const x=400,y=plus?340:91;
 const d=plus?1:-1,dx=plus?181:35,dy=plus?242:269;
 return text(341,28,'הגדלה סביב קצה וקטור המתח',pale,25)
  +line(52,y,679,y,dim,3,dashed)+arrow(56,y,x,y,sky,t)
  +dot(x,y,sky)+text(x-101,y-23,'Uₜ',sky,29)
  +line(x,y,x+d*dx,y,gold,5)+line(x+d*dx,y,x+d*dx,y-d*dy,gold,3,dashed)
  +arrow(x,y,x+d*dx,y-d*dy,pink,t,.7)+text(plus?397:255,217,plus?'+ ΔU':'− ΔU',pink,28)
  +text(x+d*dx+51,y-d*dy+7,'U꜀',mint,29)
  +text(360,411,plus?'מחשבים מה דרוש בצד המזין':'מחשבים מה נשאר בצד המקבל',pale,25);
}
const taps=[23.10,22.55,22,21.45,20.9];
function tapChart(t,id){
 const show=has(id,'gridTest select final');
 const focused={one:1,two:2,four:4,three:3,gridTest:3,select:3,final:3}[id];
 const ratio=Math.hypot(1+.06*90/630,.06*120/630);
 let s=text(60,35,'דרגה',pale,21)+text(175,35,'יחסית ליעד',pale,21)+text(355,35,'22 kV',gold,24)+text(620,35,show?'מתח דרוש':'סטייה',pale,23)
  +line(355,51,355,401,gold,3,dashed);
 for(const [i,u] of taps.entries()){
  const y=91+67*i,level=u*ratio,delta=level-22;
  const focus=i+1===focused,c=focus?mint:dim;
  const value=show?level.toFixed(3)+' kV':focus?(i===0?'1,299.5':Math.round(Math.abs(delta)*1000))+' V':'';
  const x=355+delta*146*lerp(t,i*.18,1.65);
  s+=text(63,y+9,''+(i+1),c,27)+line(355,y,x,y,c,focus?9:5)+dot(x,y,c,focus?9:6)
   +text(627,y+8,value,focus?mint:pale,23);
 }
 return s;
}
function river(t,id){
 const climb=id==='uphill'||id==='addHead';
 let s=path('M65 98H236V181H425V277H653',dim,24);
 s+=flow('M65 97H236V180H425V276H653',t,sky)
  +text(85,56,'C',sky,28)+text(600,330,'400 V',mint,27)
  +text(345,409,climb?'מסלול החישוב חוזר אל המקור':'הזרימה מן המקור לצרכן',pale,26);
 return s+(climb?arrow(611,224,486,224,gold,t)+arrow(469,213,469,135,gold,t,.75)+arrow(452,128,279,128,gold,t,1.5)+arrow(270,123,270,52,gold,t,2.25):arrow(456,243,621,243,mint,t));
}
function cloud(t){
 const x=47+(t*47)%500;
 let s=dot(359,89,gold,48)+dot(x,95,34,'#a6b6c8')+dot(x+49,79,52,'#a6b6c8')+dot(x+101,96,35,'#a6b6c8');
 for(let i=0;i<5;i++){
  const u=104+i*128,p=Math.abs(u-x-50)<95?0.22:1;
  s+=box(u-48,195,96,61,'#173449',sky,5)+path('M'+(u-48)+' 225h96m-64 -30v61m32 0v-61',sky,2)
   +line(u,257,u,363,dim,4)+arrow(u,270,u,270+72*p,p===1?mint:gold);
 }
 return s+line(46,363,673,363,pale,5)+text(360,411,'עננות משנה את ההספק המוזן לרשת',pale,24);
}
const art={
 network,measured,mirror,wave,pq,difference,current,glass,magnet,winding,voltage,tapChart,river,cloud,
 setup:t=>keys(t,['DEG','CMPLX'],'∠  ·  a + bi'),
 inv:t=>keys(t,['DEG','SHIFT → cos','0.8 → ='],'φ = cos⁻¹(0.8)'),
 calcA:t=>keys(t,['CMPLX   ·   DEG','(120 − 90i) ÷ (√3 × 0.4)','SHIFT → 2 → 3 → ='],'I(A)  ·  r ∠ θ'),
 calcB:t=>keys(t,['Ans = 159 + 20.26786i','Conjg(Ans) ÷ (√3 × 0.4)','SHIFT → 2 → 3 → ='],'I(B)  ·  r ∠ θ'),
 calcC:t=>keys(t,['22 000 − √3 × 46.095238i','× (4.172668 − 0.531893i)','Abs(Ans)'],'V → kV'),
 flows:t=>bars([['ייצור',279,'kW',gold],['צריכה',120,'kW',mint],['ייצוא',159,'kW',sky]],t),
 check:t=>bars([['גודל הצריכה',150,'kVA',mint],['גודל הייצוא',160.29,'kVA',gold]],t)
};

export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=build(3,regions,String.raw`
0|intro|network|all|||ממיר אחד ושני מסלולים|בתנאי הייצור שבשאלה הממיר מזין את הצרכן ואת העודף שולח אל הרשת. החצים מראים את כיוון העברת ההספק.
11.7|paradox|network|junction|\lvert I_B\rvert>\lvert I_A\rvert\;?||איך ייתכן שזרם הייצוא גדול יותר?|נשווה את הזרמים משני צדי ההסתעפות באותו מתח. האחד זורם אל הצרכן והשני אל השנאי.
23.8|sourceIdea|network|source|||מה יוצא מהממיר?|הספק הממיר מתחלק בין שני הענפים. אפשר לבדוק את המאזן בנקודת הפיצול.
34.3|water|glass|junction|100-40=60\ \mathrm L||המשל של מאה ליטרים|בכמות מים די בחיסור פשוט. בזרם חילופין חשוב לדעת גם באיזו זווית נמצא כל זרם.
46.4|ac|wave|junction|||גם בזרם חילופין חוקי החיבור נשמרים|מחברים את הזרמים עם הזוויות שלהם. חיסור של הגדלים בלבד עלול להטעות.
55.8|parts|pq|pv|\overline S=P+jQ|6|הספק מרוכב בנוי משני רכיבים|הציר האופקי מייצג הספק פעיל. האנכי מייצג הספק עיוור. אורך האלכסון הוא ההספק המדומה.
68.7|exam|scan|title|||קיץ 2024 · מועד א׳ רפורמה|שאלון 97162, שאלה 3. נעקוב אחרי נקודות המדידה ואז נבדוק מה קורה כשהייצור נפסק.
80.4|plan|scan|intro|||מי מזין את הצרכן?|יש שני מקורות אפשריים. את כיוון ההספק בפועל נמצא מן הנתונים.
95.2|sketch|scan|all|||האיור המקורי בעמוד 4 של הבחינה|האיור והטבלה נמצאים באותה שאלה. אפשר לפתוח את השאלה המלאה בנגן כדי להגדיל אותם.
109.3|pv|network|source|||מתחילים בצד ימין|הממיר של המערכת הפוטו־וולטאית מספק מתח חילופין. עוקבים מהיציאה שמאלה אל הפס.
114.1|split|network|junction|||מגיעים להסתעפות|מהנקודה המסומנת יוצא ענף אחד מטה וענף נוסף ממשיך שמאלה.
121.8|whereA|network|A|||נקודה A בדרך לצרכן|למטה מודדים את הזרם שהצרכן מושך.
129.2|whereB|network|B|||נקודה B בין ההסתעפות לשנאי|הזרם בענף הזה תלוי בייצור ובצריכה יחד.
135.7|whereC|network|C|||נקודה C בצד המתח הגבוה|עוברים דרך השנאי ומגיעים להדק בצד הרשת. 22 קילו־וולט הוא המתח הנקוב.
145|km|network|grid|||מה נמצא מעבר ל־C?|הקו שאורכו חמישה קילומטרים מחבר את ההדק הגבוה אל הרשת.
153.5|table|scan|tapTable|||חמש דרגות השנאי|קוראים מימין את מספר הדרגה. במרכז מופיע המתח הראשוני המתאים למתח משני של 400 וולט לפני מפל העומס.
164|tools|scan|title|||איזה מסמך פתוח?|90624 הוא המספר המופיע בנוסחאון פברואר 2026. שאלון הבחינה שלפנינו הוא 97162.
174.4|mode|setup|a|||מכינים את המחשבון|בוחרים מעלות ומצב מספרים מרוכבים. סדר המקשים בהמשך מתאים לדגמי המחשבון שבפתרון המשותף.
184.3|rectMode|setup|a|a+jb=r\angle\theta||שתי תצוגות של אותו מספר|הסימון i במחשבון הוא j בחשמל. אפשר לעבור בין רכיבים מלבניים לבין גודל וזווית.
192.5|first|network|A|||מתחילים בזרם הצרכן|את הזרם בענף A אפשר לחשב בלי לדעת מהו הזרם בכניסה לשנאי.
201.2|a|network|A|||סעיף א׳ · הזרם במוליך הראשון|מניחים מערכת תלת־מופעית מאוזנת. הזרם המבוקש נמדד בקו אחד בענף הצרכן.
207.4|askA|scan|a|||מה מבקש הסעיף?|המדידה במופע הראשון, בנקודה A. המערכת הסולארית פועלת בתנאים מיטביים.
219.1|volts|scan|pv|U_{\mathrm{line}}=400\ \mathrm V=0.4\ \mathrm{kV}||המתח הנתון במתקן|ממירים וולט לקילו־וולט בחלוקה באלף. כך נוכל להציב את ההספק בקילו־וולט־אמפר ולקבל זרם באמפר.
225.2|lineU|measured|a|U_{\mathrm{ph}}=\frac{400}{\sqrt3}\approx230.94\ \mathrm V|3|בין שני מופעים מודדים 400 וולט|החץ הוורוד הוא ההפרש בין מתחי המופעים. המרחק מהמרכז אל קצה חץ אחד הוא גודל מתח המופע השקול.
232.1|onlyA|network|A|||מה עובר בנקודת המדידה?|הזרם הממשיך שמאלה לשנאי מתפצל לפני הנקודה A. במדידה כאן נכלל הצרכן בלבד.
241.9|ref|measured|a|||בוחרים ייחוס משותף|מכוונים ימינה את חץ מתח המופע הראשון בצד הנמוך. את כל הזוויות בצד הזה נמדוד ביחס אליו.
250.1|zero|measured|a|U_{\rm phA}\angle0^\circ|3|מגדירים זווית אפס|בסימון הנוסחאון האות A מציינת כאן את המופע הראשון. באיור הבחינה היא מציינת נקודת מדידה.
258.6|book|measured|a|||מאילו עמודים נרכיב את החישוב?|עמודים 3–4 למערכת תלת־מופעית, עמוד 6 להספק מרוכב ועמוד 20 לבדיקת גודל זרם הקו.
265.3|fullPower|pq|load|P=\lvert S\rvert\cos\varphi|6|עמוד 6 · ההספק הפעיל|מתוך השבר הראשון מבודדים את ההספק הפעיל. הוא ההיטל האופקי של חץ ההספק.
277.5|qRule|pq|load|Q=\lvert S\rvert\sin\varphi|6|בשבר השני מופיע ההספק העיוור|דיוק במונחים בקריינות. ההספק העיוור הוא Q ביחידות ואר. גודל ההספק המדומה נמדד בוולט־אמפר.
284.1|star|mirror|load|\angle S=\angle U-\angle I|6|מה אומרת הכוכבית על הזרם?|במכפלת ההספק של מופע אחד משתמשים בצמוד של הזרם. לכן זווית הזרם נגרעת מזווית המתח.
293.5|reflect|mirror|load|(a+jb)^*=a-jb|6|צמוד של מספר מרוכב|הרכיב הממשי נשאר במקומו. הרכיב המדומה מחליף סימן.
302.1|sumS|measured|load|\overline S_{\Sigma}=3\,U_{\mathrm{ph}}\overline I_{L1}^{\,*}|4|עמוד 4 · מחברים שלוש מכפלות|במערכת מאוזנת שלוש המכפלות שוות. מתח המופע הראשון הוא הייחוס, לכן אפשר להציב את גודלו כמספר ממשי.
311.2|root|measured|a|U_{\mathrm{ph}}=\frac{U_{\mathrm{line}}}{\sqrt3}|3|עמוד 3 · עוברים למתח שלוב|כדי להציב את המתח הקווי שנתון לנו, מבטאים את מתח המופע באמצעותו.
318.2|reduce|measured|a|\overline S_\Sigma=3\cdot\frac{U_{\mathrm{line}}}{\sqrt3}\cdot\overline I_{L1}^{\,*}|4|מציבים בכל אחד משלושת המופעים|הגורם שלוש בא מחיבור ההספקים. המכנה שורש שלוש בא מן המעבר למתח המופע.
323.6|balanced|measured|a|\overline S_\Sigma=\sqrt3\cdot U_{\mathrm{line}}\cdot\overline I_{L1}^{\,*}|4|שלוש חלקי שורש שלוש הם שורש שלוש|זהו הקשר שפותח מהנוסחה המלאה בתנאי האיזון וייחוס הזווית שבחרנו.
331.7|reverse|mirror|a|(r\angle\theta)^*=r\angle(-\theta)|6|הציר הממשי הוא קו המראה|הסתכלו על קצה החץ. בשיקוף שלו האורך נשאר קבוע בין המצב ההתחלתי לסופי.
341.1|realPart|mirror|a|\Re(a+jb)=\Re(a-jb)=a||התנועה האופקית נשמרת|שני הקצוות נמצאים בדיוק מעל אותו ערך על הציר הממשי.
348.7|flip|mirror|a|\Im(a+jb)=b,\quad\Im(a-jb)=-b||הרכיב האנכי מתהפך|מה שנמצא מעל לציר עובר מתחתיו באותו מרחק.
358.1|angles|mirror|a|\angle U=0^\circ\ \Rightarrow\ \angle S=-\angle I|6|זווית ההספק מול זווית הזרם|למשל, בהספק עם זווית חיובית הזרם מפגר אחרי המתח שבחרנו כייחוס.
363.5|solveI|mirror|a|\overline I_{L1}^{\,*}=\frac{\overline S_\Sigma}{\sqrt3\cdot U_{\mathrm{line}}}|4|אחרי החלוקה קיבלנו את הצמוד|מחלקים בשורש שלוש ובמתח הקווי. כדי לקבל את הזרם עצמו מצמידים את שני האגפים.
369.1|repeat|mirror|a|\overline I_{L1}=\frac{\overline S_\Sigma^{\,*}}{\sqrt3\cdot U_{\mathrm{line}}}|4|המכנה ממשי, לכן רק המונה משתנה|הפעלת צמוד פעמיים על אותו מספר מחזירה אותו לערכו המקורי.
376.4|data|scan|load|S_L=150\ \mathrm{kVA}\qquad\cos\varphi_L=0.8||שני נתוני הצרכן|האות L מציינת כאן את העומס. 150 הוא גודל ההספק המדומה של שלושת המופעים יחד.
389.1|arc|inv|load|\varphi_L=\cos^{-1}(0.8)|6|חוזרים מהקוסינוס לזווית|לוחצים על פעולת הקוסינוס ההפוכה במצב מעלות. זו פעולת חיפוש זווית.
397.5|angleLoad|pq|load|\varphi_L=\cos^{-1}(0.8)\approx36.87^\circ|6|קיבלנו את גודל הזווית|שומרים את הדיוק במחשבון. באיור רואים את זווית ההספק.
403.1|minusAngle|mirror|load|\angle I_A\approx-36.87^\circ|6|מדוע מופיע מינוס בזרם?|בהנחת עומס השראי זווית ההספק חיובית. בצמוד שממנו מחשבים את הזרם הסימן מתהפך.
410.1|coil|wave|load|||הנחת הפתרון · צרכן השראי|הנתון 0.8 לבדו אינו מציין פיגור או הקדמה. כאן מניחים פיגור, כפי שנעשה בפתרון המאגר.
420.2|lag|wave|A|\angle I_A=\angle U_{L1}-\varphi_L|6|הסליל מתנגד לשינוי בזרם|בשרטוט הגלים המנורמלים שיא הזרם מגיע אחרי שיא המתח. פיגור בזמן מתאים לזווית שלילית.
429.8|rect|pq|load|\overline S_L=150(\cos\varphi_L+j\sin\varphi_L)\ \mathrm{kVA}|6|מפרקים את ההספק לרכיבים|נחשב כל היטל של החץ בנפרד כדי שאפשר יהיה לחסר אחר כך את הצריכה מהייצור.
435.6|pLoad|pq|load|P_L=150\cdot0.8=120\ \mathrm{kW}|6|ההספק הפעיל של הצרכן|כופלים את ההספק המדומה במקדם ההספק. זה הרכיב המבצע עבודה או הופך לחום.
440.7|qLoad|pq|load|Q_L=150\sqrt{1-0.8^2}=90\ \mathrm{kvar}|6|דיוק בקריינות · 90 הוא ההספק העיוור|הצלע האנכית מייצגת את הרכיב העיוור. ההספק המדומה הוא אורך היתר, 150 קילו־וולט־אמפר.
449.5|real|glass|load|\overline S_L=(120+j90)\ \mathrm{kVA}|6|במשל הכוס, הנוזל מייצג את ההספק הפעיל|המשל עוזר לזכור מה עושה עבודה. בחישוב ההספקים נשמור על שני צירים ניצבים.
457.2|foam|glass|load|\lvert S_L\rvert=\sqrt{120^2+90^2}=150\ \mathrm{kVA}||הקצף מייצג את הרכיב העיוור|הכוס היא דימוי בלבד. מבחינה מתמטית מחברים את הרכיבים לפי פיתגורס.
465.1|field|magnet|load|||מה עושה השדה המגנטי?|בסליל אידאלי אנרגיה נאגרת בשדה וחוזרת למקור בכל מחזור. ההספק העיוור מתאר את חילופי האנרגיה האלה.
474.7|magnitude|network|A|\lvert I_A\rvert=\frac{150}{\sqrt3\cdot0.4}|20|בודקים את גודל זרם הקו|בנוסחאון זו נוסחת זרם מרבי. יוצרים את אותו יחס עבור העומס הנתון, ואז מוסיפים את הזווית.
480.5|subA|network|A|0:1|20|ההספק בקילו־וולט־אמפר והמתח בקילו־וולט|המכפלה במכנה כוללת גם שורש שלוש וגם את המתח השלוב. זווית הזרם נובעת מהצמוד.
486.3|typeA|calcA|A|\overline I_A=\frac{120-j90}{\sqrt3\cdot0.4}|4|אותו חישוב באמצעות רכיבים|הקלידו את המונה ואת המכנה בסוגריים נפרדים. פעולת המעבר לתצוגה קוטבית מציגה גודל וזווית.
494.2|once|calcA|A|(120+j90)^*=120-j90|6|מצמידים פעם אחת בלבד|אם כתבתם מינוס 90 בחלק המדומה כבר לקחתם צמוד. אין להפעיל עליו שוב את פעולת ההצמדה.
502.3|sizeA|current|A|\lvert I_A\rvert\approx216.51\ \mathrm A|20|גודל הזרם הוא 216.51 אמפר|זהו זרם קו בצד הנמוך בענף הצרכן.
505.7|answerA|current|A|\overline I_A\approx216.51\angle-36.87^\circ\ \mathrm A|6|תשובה א׳ · הגודל והזווית יחד|חץ הזרם פונה מתחת לציר מתח הייחוס. הסימן תואם להנחת העומס ההשראי.
512.7|down|network|A|\overline I_A\approx216.51\angle-36.87^\circ\ \mathrm A||מסמנים את התוצאה בענף הנכון|הזרם שחישבנו מגיע אל הצרכן דרך נקודה A. הוא ישמש להשוואה עם הזרם בענף השנאי.
519.3|b|network|B|||סעיף ב׳ · מה עובר אל השנאי?|עוברים מהענף היורד אל הקטע שמשמאל להסתעפות. נחשב את היתרה אחרי שהצרכן קיבל את חלקו.
529|askB|scan|b|||אותו מופע, נקודת מדידה אחרת|הייצור בתנאים מיטביים. המתח עדיין 400 וולט בין המופעים.
540.2|positive|network|B|||מה נחשב חיובי?|בוחרים את כיוון הייצוא מהמתקן שמאלה לשנאי ככיוון החיובי ב־B. כך נסמן גם את שני רכיבי ההספק.
549.1|missing|scan|pv|S_{PV}=300\ \mathrm{kVA}\qquad\cos\varphi_{PV}=0.93||דיוק בקריינות · מה נתון ומה חסר?|נתונים ההספק המדומה ומקדם ההספק. את ההספק הפעיל נחשב מהם. כיוון ההספק העיוור של הממיר אינו מפורש.
562.8|signQ|network|junction|Q_{PV}>0,\qquad Q_L>0||מניחים שהממיר מספק גם הספק עיוור|לפי כיווני הייחוס שבחרנו, הממיר מספק והעומס ההשראי צורך. בהמשך נשווה למצב שבו הממיר סופג.
572.4|balance|network|junction|2|6|מאזן בנקודת ההסתעפות|ההספק הנכנס מהממיר פחות ההספק שיורד לצרכן נותן את היתרה המועברת לשנאי.
578.8|separate|difference|junction|\begin{gathered}P_B=P_{PV}-P_L\\Q_B=Q_{PV}-Q_L\end{gathered}|6|מחסרים כל רכיב בציר שלו|מזיזים את חץ הצריכה במקביל לעצמו כך שיסתיים בקצה חץ הייצור. החץ הוורוד משלים את ההפרש.
586.1|lengths|difference|pv|S_{PV}=300\ \mathrm{kVA},\quad S_L=150\ \mathrm{kVA}||אפשר פשוט לחסר 150 מ־300?|אלה שני אורכים. צריך לבדוק תחילה אם החצים פונים באותו כיוון.
596.6|scalar|difference|load|\lvert\overline S_{PV}-\overline S_L\rvert\ne300-150||מדוע חיסור רגיל נכשל כאן?|הקו המקווקו מחבר בין קצות החצים. רק אילו הזוויות היו שוות, אורכו היה שווה להפרש האורכים כאן.
608.8|vectors|difference|junction|2|6|שני חצים במישור המרוכב|הזווית קובעת כמה מהאורך נמצא בכיוון הפעיל וכמה בכיוון העיוור.
619.7|different|difference|pv|\cos\varphi_{PV}=0.93\ne0.8=\cos\varphi_L||כבר ממקדמי ההספק רואים את ההבדל|הקוסינוסים שונים ולכן החצים אינם מקבילים.
629.2|pfPV|scan|pv|\varphi_{PV}=\cos^{-1}(0.93)|6|מוצאים את זווית הייצור|גם כאן משתמשים בפעולת הקוסינוס ההפוכה במעלות.
634.3|degreesPV|pq|pv|\varphi_{PV}\approx21.56519^\circ|6|שומרים את הזווית במחשבון|בהקלטה הזווית קוצרה ל־21.56 מעלות. בעיגול לשתי ספרות מתקבלות 21.57 מעלות. ממשיכים בערך המלא.
638.2|degreesL|pq|load|\varphi_L=\cos^{-1}(0.8)\approx36.87^\circ|6|לצרכן זווית גדולה יותר|אלה זוויות ההספקים. הסימן של זווית הזרם ייקבע רק אחרי ההצמדה.
643.3|directions|difference|junction|2:3|6|מקלידים שני הספקים עם הזוויות שלהם|החץ הזהוב מסמן את ההספק שהממיר מספק. החץ הירוק הוא ההספק שהצרכן דורש.
648.7|diffP|difference|junction|P_B=P_{PV}-P_L|6|אופקי פחות אופקי|הפרש ההיטלים על הציר הממשי נותן את ההספק הפעיל המועבר לשנאי.
652.4|diffQ|difference|junction|Q_B=Q_{PV}-Q_L|6|אנכי פחות אנכי|הפרש ההיטלים על הציר המדומה נותן את ההספק העיוור המועבר לשנאי.
658.9|activePV|pq|pv|P_{PV}=300\cdot0.93=279\ \mathrm{kW}|6|מפרקים את הספק הממיר|את הרכיב הפעיל מחשבים ישירות עם מקדם ההספק.
661.2|reactivePV|pq|pv|Q_{PV}=300\sqrt{1-0.93^2}\approx110.27\ \mathrm{kvar}|6|דיוק בקריינות · 110.27 הוא הרכיב העיוור|ההספק המדומה של הממיר הוא 300 קילו־וולט־אמפר. הרכיב העיוור נמדד בקילו־ואר.
667.4|takeAway|difference|load|\begin{aligned}\overline S_B&=(279+j110.26786)\\&\quad{}-(120+j90)\quad[\mathrm{kVA}]\end{aligned}|6|מחסרים את כל הספק הצרכן|המינוס לפני הסוגריים פועל על שני הרכיבים. בציור רואים את החץ שנותר אחרי החיסור.
678.2|pOut|flows|B|P_B=279-120=159\ \mathrm{kW}||נשארים 159 קילוואט לייצוא|הכיוון החיובי שבחרנו מתאים לעודף הפעיל המועבר לרשת דרך השנאי.
681.4|qOut|pq|B|Q_B=110.26786-90\approx20.27\ \mathrm{kvar}||נשארים גם 20.27 קילו־ואר|זה הרכיב העיוור של הייצוא. נשלב אותו עם ההספק הפעיל כדי לחשב את הגודל המדומה.
687.1|absB|pq|B|\lvert S_B\rvert=\sqrt{159^2+20.26786^2}\ \mathrm{kVA}||מוצאים את אורך החץ|במחשבון אפשר לבקש ערך מוחלט של התוצאה המרוכבת. לא מחברים את הרכיבים כחיבור רגיל.
692.6|sizeB|check|B|\lvert S_B\rvert\approx160.29\ \mathrm{kVA}||גודל הייצוא עולה על 150 קילו־וולט־אמפר|ההפרש בין החצים ארוך יותר מחץ הצריכה. בשני הענפים המתח זהה.
700.2|anglesB|difference|junction|\overline S_B\approx(159+j20.26786)\ \mathrm{kVA}||שומרים את שני הרכיבים|גודל ההספק שימושי להשוואה. לקביעת זווית הזרם נצטרך גם את הכיוון של חץ הייצוא.
705.3|ruleB|mirror|B|\overline S_B=\sqrt3\cdot U_{\mathrm{line}}\cdot\overline I_B^{\,*}|4|חוזרים לנוסחת ההספק התלת־מופעי|כמו בסעיף א׳, שלושת המופעים מאוזנים ומתח המופע הראשון הוא הייחוס.
709.4|divideB|mirror|B|4|4|מבודדים את הזרם בענף השנאי|מחלקים בשורש שלוש ובמתח הקווי. במונה משתמשים בצמוד ההספק.
714.1|conjugate|calcB|B|4:5|6|מצמידים את התוצאה השמורה|הקלידו את פעולת הצמוד על התשובה האחרונה. השורה המספרית כבר מציגה את המונה לאחר ההצמדה.
718.55|answerB|current|B|\lvert I_B\rvert\approx231.35\ \mathrm A|20|גודל הזרם ב־B הוא 231.35 אמפר|החץ הזהוב מייצג את הזרם בענף השנאי באותו קנה מידה של חץ הצרכן.
720.95|angleB|current|B|\overline I_B\approx231.35\angle-7.26^\circ\ \mathrm A|6|תשובה ב׳ · הזרם לכיוון השנאי|הזווית השלילית קטנה בגודלה מזווית זרם הצרכן. הרכיב העיוור שנותר קטן יחסית לרכיב הפעיל.
730.7|compare|network|B|\begin{gathered}\lvert I_B\rvert>\lvert I_A\rvert\\231.35\ \mathrm A>216.51\ \mathrm A\end{gathered}||זו התשובה לחידה|יותר הספק מדומה עובר דרך B. חלוקה באותו מתח ובאותו שורש שלוש נותנת זרם גדול יותר.
740.2|netQ|b20|B|\overline S_B\approx(159+j20.27)\ \mathrm{kVA}||מה קרה להספק העיוור?|לפי ההנחה, הממיר מספק את כל 90 הקילו־ואר שהצרכן דורש וגם את היתרה לשנאי.
749.1|compareI|current|junction|\overline I_{PV}=\overline I_A+\overline I_B||בודקים את חוק הזרמים בצומת|מחברים את הזרמים עם הזוויות שלהם. חיבור אורכי החצים בלבד אינו משחזר את זרם הממיר.
756.2|through|network|BC|||מה מתרחש בתוך השנאי?|נעבור מהזרם בצד הנמוך אל המתח בצד הגבוה. לפני חישוב מפל בוחרים את שני קצות המקטע.
768.2|c|scan|c|||סעיף ג׳ · מהו המתח בנקודה C?|תנאי הייצור נשמרים ובצד הנמוך עדיין יש 400 וולט. נדרש גודל המתח השלוב בצד הגבוה.
782|move|network|BC|||מתקדמים מ־B ל־C|שתי הנקודות נמצאות משני צדי השנאי. מזניחים את המרחק הקצר בין הממיר לפס.
788.6|lineAway|scan|grid|||איפה הקו שאורכו חמישה קילומטרים?|ההתנגדות וההיגב לקילומטר שייכים לקטע שבין C לבין הרשת.
796.5|segment|b40|BC|||מסיימים את המסלול בהדק C|אילו המשכנו לאורך הקו היינו מקבלים מתח בנקודה אחרת, מעבר להדק שביקשו.
807.5|inTx|network|xf|||במקטע הנבחר יש רק שנאי|נחשב תחילה מה היה המתח בשנאי אידאלי. אחר כך נביא בחשבון את מפל המתח הפנימי.
816|readT|scan|xfData|||אילו עמודים פותחים?|בעמוד 21 נמצא את יחס ההשנאה. בעמודים 12 ו־24 נמצא את עכבת השנאי ואת הרכיבים שלה.
820.4|tapRatio|winding|xfData||21|יחס ההשנאה בדרגה הנומינלית|מחלקים את המתח הנקוב בצד הגבוה במתח הנקוב בצד הנמוך באותן יחידות.
825.1|tap|scan|tap3|||לשלושת הסעיפים הראשונים נתונה דרגה 3|זו הדרגה האמצעית בטבלה. היא מתאימה לאפס שינוי במספר הליפופים.
829.1|tapData|scan|mid|U_1=22\,000\ \mathrm V,\quad U_2=400\ \mathrm V|21|קוראים את המתח בשורה השלישית|הערך 400 וולט משותף לחמש הדרגות. 22 קילו־וולט שייכים לדרגה השלישית.
833.2|K|winding|mid|K=\frac{22\,000}{400}=55|21|יחס ההשנאה הוא 55|להעברת מתח הצד הנמוך לצד הגבוה כופלים ביחס הזה. להעברת זרם קו מחלקים ביחס.
837|base|winding|BC|U_t=55\cdot400=22\,000\ \mathrm V|21|זהו מתח הבסיס לפני מפל העומס|מכאן מחשבים בצד הגבוה. בוחרים את מתח המופע שהועבר לצד זה כייחוס חדש לזוויות.
842.2|impedance|winding|xf|||מה משנה השנאי האמיתי?|עכבת הליפופים כוללת התנגדות והיגב. גם היגב יכול לגרום למפל מתח בלי לצרוך הספק פעיל.
850.2|winding|winding|xfData||24|בוחנים את הפרמטרים בעמוד 24|הפסדי נחושת או מתח קצר פעיל היו מאפשרים לחשב את ההתנגדות בנפרד.
855.1|missingR|scan|xfData|S_n=630\ \mathrm{kVA},\quad U_{k\%}=6||חסר נתון להפרדת רכיבי העכבה|נתון מתח הקצר הכולל. אין נתון נפרד של הפסדי נחושת או רכיב פעיל.
861|neglect|winding|xfData|R_{\rm TR}\approx0,\quad Z_{\rm TR}\approx jX_{\rm TR}|12|הנחה לצורך הפתרון · קירוב היגבי|בהיעדר נתוני התנגדות נשתמש בהנחיית עמוד 12. מזניחים גם את זרם הריקם.
867.1|reactance|winding|xfData|\overline Z_{\rm TR}\approx jX_{\rm TR}|12|דיוק במונחים · נשאר היגב|בקירוב הזה נשאר ההיגב ההשראי. הוא הרכיב המדומה בעכבה. ההתנגדות הפעילה הוזנחה.
871.5|zAbs|winding|xfData|X_{\rm TR}\approx\sqrt{\lvert Z_{\rm TR}\rvert^2-0^2}=\lvert Z_{\rm TR}\rvert|12|ההיגב שווה בקירוב לגודל העכבה|נשתמש במתח נקוב בצד הגבוה ובעכבה המיוחסת לאותו צד.
874.4|zSub|scan|xfData|\lvert Z_{\rm TR}\rvert=\frac{6\cdot22\,000^2}{100\cdot630\,000}|12|מציבים שישה אחוזים במלואם|המתח בוולט וההספק בוולט־אמפר. מציבים 6 במונה כי ההמרה מאחוזים נמצאת במכנה.
879.75|zResult|winding|xfData|\overline Z_{\rm TR}\approx j46.09524\ \Omega|12|עכבת השנאי בצד הגבוה|בהקלטה הערך קוצר ל־46.09. בעיגול לשתי ספרות נקבל 46.10 אוהם. בחישוב נשמור את הערך המלא.
887.3|obstacle|winding|BC|\Delta\overline U_{\rm ph}=\overline Z_{\rm TR}\cdot\overline I_H||זרם בעכבה יוצר מפל מתח|זהו חוק אוהם למופע שקול אחד. כדי לקבל את הזרם המתאים נייחס אותו לצד הגבוה.
891.5|longitudinal|voltage|BC|\Delta U_\parallel\approx\frac{159\,000\cdot0+20\,267.86\cdot46.09524}{22\,000}|21|עמוד 21 · אומדן המפל האורכי|כל הגדלים מיוחסים לצד הגבוה. האומדן נותן כ־42.47 וולט. בהמשך נכלול גם את הרכיב הרוחבי.
898|export|network|BC|||לאן עובר ההספק?|כאן הממיר והפס בצד הנמוך הם הצד השולח. C היא נקודת הקבלה במקטע של השנאי.
907.1|minus|network|BC|U_C\simeq22\,000-42.47\quad[\mathrm V]|21|בכיוון הייצוא מחסרים את המפל|הסימן נקבע לפי כיוון החישוב. השפעת החיסור על גודל המתח תלויה גם בסימן ההספק העיוור.
914.1|ohm|voltage|BC|\overline U_{C,\mathrm{ph}}=\frac{U_t}{\sqrt3}-\overline Z_{\rm TR}\cdot\overline I_H|3|מחשבים עכשיו את המפל המרוכב|מפעילים חוק אוהם במעגל השקול למופע. הכול מיוחס לצד הגבוה של השנאי.
920.3|lineC|voltage|BC|\sqrt3\,\overline U_{C,\mathrm{ph}}=U_t-\sqrt3\,\overline Z_{\rm TR}\,\overline I_H|3|כופלים את כל המשוואה בשורש שלוש|בסיום ניקח את הגודל כדי לקבל מתח שלוב. הייחוס של הפאזורים נשאר מתח המופע המועבר.
928.1|high|winding|BC|\overline I_H=\frac{159\,000-j20\,267.86}{\sqrt3\cdot22\,000}|4|מציבים את הזרם בצד הגבוה|משתמשים בהספק הצמוד מסעיף ב׳ ובמתח השלוב המועבר. את זווית הזרם מודדים ביחס לייחוס החדש.
932.3|ih|winding|BC|\overline I_H\approx(4.17267-j0.53189)\ \mathrm A|4|אותו זרם כשהוא מיוחס לצד הגבוה|בדיקת גודל מביאה לכ־4.206 אמפר, כפי שמתקבל גם מחלוקת גודל הזרם בצד הנמוך ב־55.
936.4|subC|calcC|BC|\begin{aligned}\sqrt3\,\overline U_{C,\mathrm{ph}}&=22\,000-\sqrt3\cdot j46.09524\\&\quad{}\cdot(4.17267-j0.53189)\end{aligned}|3|מכפילים תחילה את העכבה בזרם|במחשבון ממשיכים עם הערכים השמורים. כל האיבר שאחרי המינוס הוא מפל המתח המרוכב.
942.7|absC|voltage|C|U_C=\lvert21.95753-j0.33314\rvert\ \mathrm{kV}||מבקשים ערך מוחלט של כל התוצאה|מחלקים באלף לקבלת קילו־וולט. שומרים גם את הרכיב המדומה עד לחישוב הגודל.
950.1|twoDrops|voltage|C|U_C=\sqrt{21.95753^2+0.33314^2}\ \mathrm{kV}||כוללים את שני רכיבי המפל|ההיטל האורכי כבר הופחת מהרכיב הממשי. גם ההיטל הרוחבי משתתף באורך הסופי.
957.1|answerC|voltage|C|U_C\approx21.96\ \mathrm{kV}||תשובה ג׳ · המתח השלוב קרוב ל־22 קילו־וולט|מתקבל כ־21.96 קילו־וולט. מדובר בכ־40 וולט מתחת למתח הבסיס בצד הגבוה.
965.8|alternate|b21|pv|\overline S'_B\approx(159-j200.268)\ \mathrm{kVA}|6|חלופה בלבד · הממיר סופג הספק עיוור|ההספק הפעיל עדיין מיוצא. הרשת מספקת כעת את ההספק העיוור של הצרכן וגם את זה של הממיר.
974.8|altI|b21|B|\overline I'_B=\frac{159+j200.268}{\sqrt3\cdot0.4}\ \mathrm A|4|גם זווית הזרם מתהפכת|בחלופה זו מתקבל זרם של כ־369.09 אמפר בזווית חיובית של 51.55 מעלות.
979.3|altU|b21|C|\begin{gathered}\overline I'_H=\frac{159\,000+j200\,268}{\sqrt3\cdot22\,000}\\U'_C=\lvert22\,000-\sqrt3\cdot j46.09524\cdot\overline I'_H\rvert\\\approx22.42\ \mathrm{kV}\end{gathered}|12|בחלופה הזאת המתח גבוה יותר|שומרים על אותו סימן חיסור במשוואה ומחליפים רק את ההספק הצמוד. מתקבל כ־22.42 קילו־וולט.
985|qDirection|b20|B|||מה הכריע כאן?|שינוי הכיוון של ההספק העיוור שינה את המתח. כעת נבדוק תרחיש אחר, שבו הממיר כבוי לחלוטין.
990|d|network|d|||סעיף ד׳ · הייצור נפסק|מנתקים את תרומת הממיר. הרשת בצד שמאל היא כעת מקור ההספק היחיד.
998|need400|network|A|U_B=400\ \mathrm V||הצרכן ממשיך לעבוד|לצורך החישוב נניח שהצרכן דורש אותו הספק ושומרים על מתח שלוב של 400 וולט בפס הנמוך.
1007|askD|scan|d|||מה מבקשים לבחור?|נבדוק את חמש הדרגות שבטבלה עבור המצב ללא ייצור.
1015.5|target|scan|d|U_{\mathrm{target}}=22\ \mathrm{kV}||היעד בנקודה C|מבקשים להיות קרובים ככל האפשר ל־22 קילו־וולט. גם סטייה למעלה וגם סטייה למטה נחשבות.
1027.5|night|network|all|||מי מספק כעת את האנרגיה?|בהיעדר ייצור הכיוון דרך השנאי מתהפך. הצרכן עצמו נשאר מחובר באותו מקום.
1036.6|flowIn|network|BC|||עוקבים מ־C דרך B עד הצרכן|הזרימה בפועל היא מהצד הגבוה לנמוך. המתח הידוע בחישוב נמצא דווקא אצל הצרכן.
1045.2|sign|network|BC|||הפעם מחפשים את המתח בתחילת הדרך|אם יודעים את המתח בסוף המסלול, מוסיפים אליו את המפל כדי לשחזר את המתח בצד המזין.
1051.3|stream|river|BC|||מדמיינים מים במורד נהר|מפל הגובה לאורך הנהר ממחיש את המפל בכיוון הזרימה.
1058.1|downstream|river|A|||בקצה התחתון נתון הגובה הדרוש|בדוגמה החשמלית אנחנו רוצים לקבל 400 וולט בצד הצרכן.
1064.4|uphill|river|C|||חוזרים מן הצרכן אל המקור|החצים הזהובים מראים את כיוון החישוב. הוא מנוגד לזרימה בנהר.
1071|addHead|river|BC|||מוסיפים כל מדרגה בדרך חזרה|במעגל נעביר תחילה את המתח הידוע לצד הגבוה ואז נוסיף את המפל באותו צד.
1077.2|plus|network|BC|\sqrt3\,\overline U_{C,\rm ph}=U_t+\sqrt3\,\overline Z_{\rm TR}\,\overline I_{H,L}|3|הפעם מציבים פלוס|זרם העומס הוגדר בכיוון הצרכן. שינוי הכיוון כבר הובא בחשבון במשוואה.
1083.7|nightEq|voltage|mid|\overline I_{H,L}=\frac{120\,000-j90\,000}{\sqrt3\cdot22\,000}|4|דרגה 3 · מציבים את זרם הצרכן בלבד|מההספק 120 ועוד 90 מדומה לקחנו צמוד. מתח הבסיס בדרגה זו הוא 22 אלף וולט.
1090|nightSub|voltage|BC|\begin{aligned}\sqrt3\,\overline U_{C,\rm ph}&=22\,000+\sqrt3\cdot j46.09524\\&\quad{}\cdot\frac{120\,000-j90\,000}{\sqrt3\cdot22\,000}\end{aligned}|12|מציבים את מלוא המפל עם סימן חיובי|שני האיברים באותה מערכת ייחוס. הממיר כבוי ולכן אין כאן רכיב ייצור.
1097.1|five|scan|tapTable|X_t\approx\frac{6\cdot U_t^2}{100\cdot630\,000}|12|חוזרים על החישוב בכל אחת מחמש הדרגות|מניחים מתח קצר של שישה אחוזים בכל הדרגות. מחליפים את מתח הדרגה בוולטים גם בעכבה וגם בחישוב הזרם.
1104.1|error|tapChart|tapTable|\varepsilon=\bigl\lvert U_C-22\,000\bigr\rvert\quad[\mathrm V]||מודדים את המרחק המוחלט מהיעד|הקו הזהוב הוא 22 קילו־וולט. כל נקודה מתארת את המתח הדרוש אחרי הכללת המפל.
1110.5|one|tapChart|tapTable|\lvert23\,299.50-22\,000\rvert\approx1\,299.5\ \mathrm V||דרגה 1 · גבוה מדי|בדרגה הראשונה נדרשים כ־23.2995 קילו־וולט. הסטייה כ־1.30 קילו־וולט.
1116.3|two|tapChart|tapTable|\lvert22\,744.75-22\,000\rvert\approx745\ \mathrm V||דרגה 2 · מתקרבים ליעד|דרושים כ־22.745 קילו־וולט, כלומר כ־745 וולט מעל היעד.
1121.25|four|tapChart|tapTable|\lvert21\,635.25-22\,000\rvert\approx365\ \mathrm V||דרגה 4 · עוברים אל מתחת ליעד|המרחק הוא כ־365 וולט. בדרגה 5 יורדים עוד יותר, לסטייה של כ־920 וולט.
1126.45|three|tapChart|mid|\varepsilon_3\approx190\ \mathrm V||דרגה 3 · הסטייה הקטנה ביותר|בודקים את מרחק הנקודה מהקו הזהוב. הסטייה קטנה יותר מבכל דרגה אחרת.
1134.45|gridTest|tapChart|mid|U_C=\lvert22.18857+j0.25143\rvert\approx22.19\ \mathrm{kV}||ללא ייצור נדרשים כ־22.19 קילו־וולט|הטבלה מציגה את המתחים אחרי שילוב המפל. המתח הנקוב של הדרגה עצמה הוא 22 קילו־וולט.
1140.1|select|tapChart|mid|K_3=\frac{22\,000}{400}=55|21|תשובה ד׳ · בוחרים בדרגה 3|ההכרעה היא לפי המרחק הקטן ביותר מהיעד, גם כשהתוצאה אינה שווה לו בדיוק.
1146.4|summary|network|BC|||שאלת חזרה · מה התהפך בין ג׳ לד׳?|הסתכלו על שתי נקודות המדידה. נסו לקבוע מי שלח הספק ומי קיבל אותו בכל מצב.
1155.9|recall|network|BC|||זוכרים היכן ידוע המתח?|בשני המצבים מתח הצד הנמוך ידוע. השינוי הוא בתפקידו של הצד הזה.
1162.6|recallOut|network|BC|\sqrt3\,\overline U_{C,\rm ph}=U_t-\sqrt3\,\overline Z_{\rm TR}\,\overline I_H|3|בייצוא מתחילים בצד השולח|עוברים עם כיוון ההספק ומחסרים את המפל. מתקבלים כ־21.96 קילו־וולט.
1170.2|recallIn|network|BC|\sqrt3\,\overline U_{C,\rm ph}=U_t+\sqrt3\,\overline Z_{\rm TR}\,\overline I_{H,L}|3|בלי ייצור יודעים מה נדרש בצד המקבל|שואלים איזה מתח המקור צריך לספק. מוסיפים את המפל ומקבלים בדרגה 3 כ־22.19 קילו־וולט.
1181.5|final|tapChart|tapTable|||אותו שנאי, תנאי עבודה שונים|זרימת ההספק העיוור והעומס משנים את המתח הדרוש בנקודה C.
1190.2|swing|b21|B|||בחזרה לחלופה של ספיגת הספק עיוור|בשאלה, שינוי ההנחה לגבי הממיר משנה את המתח המחושב בכ־460 וולט למרות אותו ייצוא פעיל.
1198.4|weather|cloud|source|||הרחבה · מה קורה כשעובר ענן?|מערכות שונות יכולות לייצר הספק שונה באותו רגע. ההמחשה איכותית בלבד.
1210.2|control|cloud|grid|||איך שומרים על מתח יציב?|אפשר לשלב בקרה על ההספק העיוור בממירים עם ויסות דרגות בשנאים המתאימים לכך. לכל אמצעי זמן תגובה משלו.
1221.8|end|network|all|||מה לוקחים לשאלה הבאה?|מסמנים כיוון, מחברים הספקים מרוכבים, מצמידים פעם אחת ומחשבים מפל בין שתי הנקודות המבוקשות.
`,[
 'א׳ · בצד הצרכן 216.51 אמפר בזווית מינוס 36.87 מעלות בהנחת עומס השראי.',
 'ב׳ · אל השנאי 231.35 אמפר בזווית מינוס 7.26 מעלות, בהנחה שהממיר מספק גם הספק עיוור.',
 'ג׳ · בזמן ייצור, בקירוב היגבי, המתח השלוב בנקודה C הוא כ־21.96 קילו־וולט.',
 'ד׳ · ללא ייצור נבחר בדרגה 3. המתח הדרוש בנקודה C הוא כ־22.19 קילו־וולט.'
],{
 whereA:['האם כל זרם הממיר עובר דרך A?','כן','לא','A מתחת לפיצול, בענף הצרכן בלבד.',1],
 lineU:['איזה מתח הוא 400 וולט?','בין שני מופעים','בין מופע לאפס','מתח המופע השקול הוא 400 חלקי שורש שלוש.'],
 flip:['מה מתהפך בהצמדה?','סימן הרכיב הממשי','סימן הרכיב המדומה','הצמוד הוא תמונת ראי ביחס לציר הממשי.',1],
 qLoad:['מה מייצגים 90 קילו־ואר?','הספק עיוור','הספק מדומה','הספק מדומה נמדד בוולט־אמפר.'],
 different:['האם מחסרים את גדלי ההספקים ישירות?','לא','כן','הזוויות שונות. מחסרים את הרכיבים המתאימים.'],
 segment:['האם קו חמשת הקילומטרים כלול במפל שנחשב?','כן','לא','הקו מעבר ל־C, ואנחנו מסיימים בנקודה C.',1],
 reactance:['למה הזנחנו את התנגדות השנאי?','זו הנחה עקב חוסר בנתונים','בכל שנאי היא אפס','בהיעדר נתוני הרכיב הפעיל השתמשנו בקירוב מעמוד 12.'],
 error:['איך משווים בין הדרגות?','בוחרים במתח הנמוך ביותר','בודקים מרחק מ־22 קילו־וולט','מחשבים סטייה מוחלטת מהיעד אחרי מפל העומס.',1],
 recall:['באיזה מצב מחסרים את המפל אם מתח הפס הנמוך ידוע?','בייצוא','בהיעדר ייצור','בייצוא פונים מהצד השולח אל המקבל.']
},art);

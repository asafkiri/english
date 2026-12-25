// The latter part of the lesson, from the manufacturer's rating to both meters.
// The plotted values are dimensionless except the two annotated legal thresholds.
import {C,S,B,G,O,V,P,PB,PG,PO,W,box,path,line,dot,arrow,label,flow,ramp,wave} from '../busbars/ink.mjs';

const group = (attrs,s) => '<g '+attrs+'>'+s+'</g>';
const fixed = x => Math.round(10*x)/10;
const pulse = t => t>=60 ? 1 : wave(t,2.3);
const tag = (x,y,w,s,c=G,bg=PG,sz=25) => box(x-w/2,y-30,w,46,bg)+label(x,y,s,sz,c);
const emphasis = (x,y,t,c=G,r=19) => dot(x,y,r+8*pulse(t),'none',c,2+2*pulse(t));
const motor = (x,y,r=30) => dot(x,y,r,W,B,4)+label(x,y+10,'M',29,B);
const cap = (x,y,c=G) => line(x,y-30,x,y-8,c,4)+line(x-23,y-8,x+23,y-8,c,5)+line(x-23,y+8,x+23,y+8,c,5)+line(x,y+8,x,y+30,c,4);
const blade = (x,y,f,c=C) => line(x,y+21,fixed(x-42*Math.sin(.75*f)),fixed(y+21-42*Math.cos(.75*f)),c,5)+dot(x,y-21,5,W,c,3)+dot(x,y+21,5,W,c,3);
const fuse = (x,y,c=O) => box(x-12,y-22,24,44,W,2,c,3)+line(x,y-22,x,y+22,c);
const curve = (fn,a=0,b=1,n=36) => 'M'+Array.from({length:n+1},(_,i)=>fn(a+(b-a)*i/n).map(fixed).join(' ')).join('L');
const heat = (x,y,t,c=O) => Array.from({length:3},(_,i)=>path('M'+(x+i*23)+' '+fixed(y-8*wave(t+i*.5,2))+'q-13 -8 0 -17t0 -17',c,3.5)).join('');
const axes = (x,y,w,h,xs,ys) => arrow(x,y,x+w,y,C,3)+arrow(x,y,x,y-h,C,3)+label(x+w-10,y+36,xs,23)+label(x-34,y-h+13,ys,23);
const sub = (x,y,n,k,c=C,sz=29) => label(x+sz*.19,y,n,sz,c).replace('</text>', '<tspan dy="8" font-size="'+fixed(sz*.7)+'">'+k+'</tspan></text>');

function rating(scene,t){
  const active=scene==='ratingActual', rated=scene==='ratingRated', graph=scene==='ratingCurve';
  const u=graph?1-.34*ramp(t,.18,3):.66;
  const x=86+309*u,y=324-238*u*u;
  let s=axes(86,324,349,302,'U','Q');
  const f=v=>[86+309*v,324-238*v*v];
  s+=path(curve(f),PB,10)+path(curve(f,0,scene==='rating'?ramp(t,0,2.4):1),B,5);
  s+=path('M86 86H395V324',V,2.4,'none','7 6')+dot(395,86,7,V)+sub(42,91,'Q','C',V)+sub(379,363,'U','n',V);
  s+=path('M86 '+fixed(y)+'H'+fixed(x)+'V324',G,2.8,'none','6 6')+dot(fixed(x),fixed(y),8,G);
  if(u<.82)s+=sub(40,fixed(y+6),'Q′','C',G)+label(fixed(x),363,'U′',27,G);
  if(rated)s+=emphasis(395,86,t,V);
  else s+=emphasis(fixed(x),fixed(y),t);
  s+=box(467,25,228,170,'#f2effb',14,rated?V:'none',3)+label(581,66,'לוחית היצרן',28,V);
  s+=line(492,87,671,87,V,2)+sub(517,144,'U','n',V,35)+arrow(556,136,594,136,V,4)+sub(629,144,'Q','C',V,35);
  s+=box(467,218,228,164,PG,14,active?G:'none',3)+label(581,258,'ברשת בפועל',27,G);
  s+=line(492,278,671,278,G,2)+label(517,337,'U′',35,G)+arrow(556,329,594,329,G,4)+sub(629,337,'Q′','C',G,35);
  if(active||rated)s+=box(488,active?292:101,69,67,'none',9,active?G:V,2.8+2*pulse(t));
  return s;
}

function circuit(scene,t){
  const opening=scene==='open', drain=scene==='resistor';
  const f=opening?ramp(t,2.5,.68):1, q=drain?Math.exp(-.49*t):1;
  let s=box(20,63,171,246,P,15)+label(104,46,'מקור',26)+label(388,46,'קבל',26,G)+label(609,46,'נגד',26,O);
  s+=path('M101 155V91H181M101 228V292H181',S,4)+dot(101,191,38,W,S,4)+path('M76 191q12 -27 25 0t25 0',S,4);
  for(const y of [91,292])s+=line(181,y,fixed(181+65*Math.cos(.77*f)),fixed(y-65*Math.sin(.77*f)),f>.1?O:B,5)+dot(181,y,6,W,C,3)+dot(246,y,6,W,C,3);
  s+=path('M246 91H609V155M246 292H609V228',C,4)+box(592,155,34,73,PO,3,O,4);
  s+=path('M388 91V175M388 292V207',C,4)+dot(388,91)+dot(388,292);
  s+=line(331,175,445,175,G,6)+line(331,207,445,207,G,6);
  for(let i=0;i<4;i++)s+=group('opacity="'+fixed(q)+'"',label(345+29*i,165,'+',26,O)+label(345+29*i,234,'−',27,B));
  s+=box(279,126,16,124,P,6)+box(279,fixed(126+124*(1-q)),16,fixed(124*q),G,6)+label(254,196,'U',23,G);
  if(drain){
    const current='M388 167V91H609V292H388V214';
    s+=group('opacity="'+Math.max(.05,fixed(q**.55))+'"',flow(current,t,G,5,68)+arrow(453,91,504,91,G)+arrow(504,292,453,292,G));
    s+=heat(587,146,t)+label(664,198,'חום',24,O);
  }else if(opening&&f<.97)s+=flow('M101 154V91H181',t,B,4);
  else s+=emphasis(388,190,t,G,61);
  return s+tag(360,372,642,drain?'במעגל הזה אנרגיית הקבל הופכת לחום בנגד':f<.06?'המגעים מחוברים למקור':'המקור מנותק, עדיין ייתכן מתח על הקבל',f<.06?B:drain?G:O,f<.06?PB:drain?PG:PO);
}

function peak(t){
  const f=x=>[67+593*x,209-127*Math.sin(2*Math.PI*x)],v=.03+.22*ramp(t,0,2.7);
  let s=label(361,38,'המתח על קבל יחיד לפני הניתוק',27)+arrow(67,209,680,209,S,2)+arrow(67,353,67,56,S,2)+label(35,76,'U',25)+label(655,247,'זמן',23,S);
  s+=path(curve(f,0,1,80),B,4)+line(68,119,660,119,G,2,'8 6')+sub(569,154,'U','ph',G,25)+label(468,155,'אפקטיבי',23,G);
  s+=line(67,82,350,82,O,2,'5 5')+label(387,91,'U₀',30,O)+label(475,91,'שיא',25,O);
  const [x,y]=f(v);
  s+=line(fixed(x),209,fixed(x),fixed(y),O,4)+dot(fixed(x),fixed(y),9,O)+emphasis(fixed(x),fixed(y),t,O,10);
  return s+label(222,294,'ניתוק בשיא הגל',24,O);
}

function decay(scene,t){
  const compare=scene==='decay',ratio=['ratio','underOne','logBase'].includes(scene);
  const duration=scene==='time'?2.5:scene==='expo'?2.2:3.2;
  const x=90,y=303,base=238;
  const tx=compare?266:411;
  const f=u=>[x+u*555,y-base*Math.exp(-1.55*u*555/tx)];
  const g=u=>[x+u*555,y-base*Math.exp(-1.55*u*555/437)];
  const v=scene==='time'||scene==='expo'||compare ? .05+.95*ramp(t,0,duration) : 1;
  const [X,Y]=f(tx/555);
  let s=axes(x,y,590,263,'t [s]','V');
  s+=label(46,78,'U₀',26,V)+sub(41,fixed(Y+8),'U','C',G,26);
  s+=line(x,fixed(Y),645,fixed(Y),G,2.8,'7 6')+line(X,fixed(Y),X,y,G,2.5,'6 5');
  s+=path(curve(f),PB,9)+path(curve(f,0,v),G,4.5)+dot(x,y-base,6,V)+dot(...f(v),7,G);
  if(compare){
    s+=path(curve(g,0,v),V,4)+dot(...g(v),7,V)+line(x+437,fixed(Y),x+437,y,V,2,'5 6');
    s+=label(356,335,'t₁',24,G)+label(527,335,'t₂',24,V)+tag(455,71,290,'פריקה איטית יותר',V,'#f1edfb')+label(414,133,'פריקה מהירה',25,G);
  }else{
    s+=dot(X,fixed(Y),6,G)+label(X,334,'t',26,G);
    if(ratio){
      s+=tag(485,74,330,'התחלה וסיום באותה יחידה');
      s+=label(561,185,'מתח סיום',24,G)+label(212,65,'מתח התחלתי',24,V);
      s+=emphasis(x,y-base,t,V,12)+emphasis(X,fixed(Y),t,G,12);
    } else if(scene==='negative'||scene==='product'){
      s+=tag(479,87,311,scene==='negative'?'הזמן שחלף חיובי':'קיבול בפאראד',B,PB);
      s+=label(482,153,scene==='negative'?'מדוע יש מינוס?':'יחס המתחים בתוך הלוג',26,O);
    } else if(scene==='time')s+=tag(491,82,304,'מהניתוק ועד ליעד',B,PB);
    else s+=tag(486,85,315,'השיפוע הולך ומתמתן',G,PG);
    if(scene==='time')s+=arrow(x,y-16,x+tx*v,y-16,V,4,14,true);
  }
  const tips={decay:'קיבול זהה, התנגדות שונה',time:'מודדים את משך הפריקה בשניות',ratio:'מחלקים את מתח הסיום במתח ההתחלתי',underOne:'מתח הסיום קטן ממתח ההתחלה',logBase:'ln',negative:'−t',product:'הקיבול כפול הלוגריתם הטבעי',expo:'המתח יורד במהירות ואז בהדרגה'};
  s+=label(357,388,tips[scene],28,scene==='negative'?O:C);
  if(scene==='negative'||scene==='product')s+=emphasis(X,fixed(Y),t,O,10);
  return s;
}

function signedLog(scene,t){
  const f=u=>[88+332*u,137-102*Math.log(u)],r=.98-.75*ramp(t,0,2.8);
  let s=label(365,40,'לוגריתם טבעי של יחס המתחים',28)+box(89,139,329,170,PO,0);
  s+=arrow(88,137,681,137,C,3)+arrow(88,317,88,66,C,3)+label(41,83,'ln',25)+label(420,125,'1',23)+label(65,164,'0',23);
  s+=path(curve(f,.18,1.67,65),V,5)+dot(420,137,6,V);
  const [x,y]=f(scene==='positive'?.23:r);
  s+=path('M88 '+fixed(y)+'H'+fixed(x)+'V137',O,3,'none','6 6')+dot(x,y,7,O)+emphasis(x,y,t,O,10);
  s+=label(567,184,'יחס המתחים',24,S)+label(560,249,'לוגריתם שלילי',25,O);
  if(scene==='positive'){
    s+=tag(145,371,227,'מונה שלילי',O,PO)+label(281,371,'÷',30)+tag(408,371,209,'מכנה שלילי',O,PO)+label(533,371,'=',29)+tag(616,371,132,'R > 0');
  }else s+=tag(357,371,640,'יחס קטן מאחת נמצא מתחת לציר האופקי',O,PO);
  return s;
}

function supply(scene,t){
  const upper=scene==='incoming', both=scene==='split', battery=!(upper||both);
  let s=box(23,50,260,103,upper?PB:P)+box(317,131,217,226,battery?PG:P)+box(553,131,143,226,PB);
  s+=label(148,41,'מפסק ראשי',26,B)+arrow(34,98,104,98,C,5)+line(104,98,652,98,C,5);
  s+=box(112,72,80,52,W,6,B,3)+line(113,98,191,98,B,3)+dot(129,98,5,W,B)+dot(174,98,5,W,B);
  s+=path('M124 88L134 108M124 108L134 88',B,2)+label(499,63,'פס הצבירה',25);
  s+=dot(369,98,7)+dot(626,98,7)+line(369,98,369,269,G,5)+line(626,98,626,244,B,4);
  s+=fuse(369,171)+label(461,179,'מבטח',24,O)+cap(369,288)+motor(626,251)+label(626,330,'מנוע',26,B)+label(464,297,'קבלים',25,G);
  if(upper||both)s+=flow('M40 98H353',t,B,6)+arrow(223,98,279,98,B,4);
  if(!upper)s+=flow('M369 107V141M369 201V266',t,G,6)+arrow(369,212,369,253,G,4);
  if(both||upper)s+=flow('M378 98H626V206',t,B,5)+arrow(626,162,626,210,B,4);
  if(battery)s+=emphasis(369,171,t,O,28)+sub(429,235,'I','C',G,30);
  if(upper)s+=emphasis(150,98,t,B,48);
  s+=box(23,185,262,149,battery?PG:PB);
  const wording={scope:['פי 1.43','מאיזה זרם?'],incoming:['מעל הפיצול','זרם ההזנה'],split:['מפעל שלם','או ענף אחד?'],branch:['אחרי הפיצול','זרם הסוללה'],current:['הספק הסוללה','ומתח שלוב']};
  const [a,b]=wording[scene];
  s+=label(154,245,a,29,battery?G:B)+label(154,292,b,26);
  return s;
}

function protection(scene,t){
  const f=scene==='fuse'||scene==='series', on=scene==='switch'?1-ramp(t,.08,1.35):0;
  let s=box(24,27,238,323,P)+box(272,26,425,324,f?PO:PB);
  s+=line(80,17,80,174,C,4)+line(80,216,80,285,C,4)+fuse(80,89)+blade(80,195,on,B)+cap(80,305);
  s+=label(173,98,'מבטח',25,O)+label(177,186,'מפסק',25,B)+label(177,215,'או מגען',23,B)+label(176,316,'קבל',26,G);
  s+=emphasis(80,f?89:195,t,f?O:B,36);
  if(!f){
    s+=label(484,79,'תקנה 44',28,B)+label(484,120,'חיבור וניתוק',25);
    s+=tag(484,183,357,'לפחות פי 1.43',B,W,29)+label(484,232,'מזרם הקבל הנקוב',25);
    s+=line(307,254,662,254,B,2)+label(485,288,'למעט ציוד שהיצרן ייעד',24,B)+label(485,321,'במיוחד לחיבור קבלים',24,B);
  }else {
    s+=label(485,73,'תקנה 46(א)',28,O)+label(486,113,'מבטח להגנה בפני קצר',25);
    s+=tag(484,166,357,'זרם הקבל הנקוב × 1.43',O,W,25);
    if(scene==='fuse')s+=label(487,236,'מגינים על מוליכי',27,O)+label(487,279,'הזינה לקבל',27,O);
    else{
      s+=arrow(304,259,669,259,S,3,12);
      for(let x=329;x<=635;x+=75)s+=line(x,247,x,270,S,3);
      const step=442+37*ramp(t,1.85,1.28);
      s+=label(442,211,'המכפלה',23,O)+arrow(442,216,442,252,O,3.5,11)+dot(fixed(step),259,8,G);
      s+=arrow(479,297,479,272,G,3,11)+label(480,326,'הערך התקני הבא',24,G);
    }
  }
  return s+label(359,389,f&&scene==='series'?'אם יש התאמה מדויקת, בוחרים בה':'ספר הקורס  ·  עמ׳ 193',24,S);
}

function rule(scene,t){
  const shared=scene==='disconnect', remind=['caution','check'].includes(scene);
  let s=box(19,23,251,299,P)+label(144,65,'ניתוק משותף',26);
  s+=line(143,79,143,105)+blade(143,126,shared?ramp(t,.35,1.2):1,O)+path('M143 147V179 M79 214V179H207V205',C,4)+dot(143,179,6);
  s+=motor(79,237,25)+cap(207,232)+label(79,295,'מנוע',24,B)+label(207,295,'קבל',24,G);
  if(shared)s+=emphasis(143,126,t,O,32)+label(144,349,'תקנה 45',23,B);
  else s+=label(148,352,'עמ׳ 193',24,S);
  const u=scene==='limit'?ramp(t,.1,4.6):1;
  const f=k=>[344+253*k,289-187*Math.exp(-Math.log(187/57)*k)];
  s+=box(597,232,77,57,PG,0)+axes(344,289,343,211,'זמן','V');
  s+=path(curve(f,0,1.29),PB,7)+path(curve(f,0,1.29*u),B,4);
  s+=line(344,232,686,232,G,2.5,'6 6')+line(597,144,597,289,G,2.5,'6 6')+dot(597,232,7,G);
  s+=label(309,238,'50 V',22,G)+label(596,327,'60 s',23,G)+label(513,58,'פריקה לפי תקנה 47',26,G);
  s+=label(547,115,'לכל היותר דקה',24,G);
  if(scene==='limit')s+=dot(...f(1.29*u),8,B);
  if(remind){
    s+=emphasis(597,232,t,G,14);
    s+=tag(367,389,646,scene==='check'?'נדרש אימות היעדר מתח בידי בעל מקצוע מוסמך':'חלוף דקה אינו אישור למגע',O,PO,24);
  }else s+=label(359,391,'העקומה מדגימה מקרה גבולי',23,S);
  return s;
}

function control(scene,t){
  if(scene==='idle'||scene==='excess'){
    const moving=scene==='idle'?ramp(t,1.95,3.5):1;
    const h=221-163*moving,top=295-h,after=top+128;
    let s=label(178,45,'מנועים במפעל',26)+label(519,45,'הספק היגבי',26);
    for(let i=0;i<3;i++){
      const x=72+102*i, active=moving<(i+1)*.31;
      s+=line(x,85,x,137,S,4)+dot(x,158,30,active?PB:P,active?B:S,3)+label(x,168,'M',28,active?B:S)+dot(x,217,8,active?G:S);
    }
    s+=line(54,84,296,84,C,4)+dot(191,84)+line(190,84,190,58,C,4);
    s+=box(39,260,286,74,PG)+cap(82,297)+label(218,307,'עדיין מחוברת',24,G);
    s+=line(379,295,685,295,C,3)+label(356,303,'0',23);
    s+=arrow(426,295,426,top,O,6,16)+label(393,top+(295-top)/2+9,'Q',24,O);
    s+=line(426,top,530,top,G,2,'6 6')+arrow(530,top,530,after,G,6,16)+sub(567,top+48,'Q','C',G,25);
    s+=line(530,after,638,after,S,2,'5 5')+arrow(638,295,638,after,after>295?G:O,7,18);
    if(scene==='excess')s+=emphasis(638,after,t,G,14);
    return s+label(182,385,'הסוללה נשארה פעילה',23,G)+label(514,390,after>295?'פיצוי יתר':'דרישה השראית',24,after>295?G:O);
  }
  const source=scene==='sense', shed=scene==='shed',a=shed?ramp(t,1.85,.94):0;
  let s=label(125,42,'כניסה ללוח',25)+label(468,42,'דרגות קבלים',26,G);
  s+=arrow(22,77,70,77,C,4)+line(70,77,655,77,C,5)+motor(664,77,27)+dot(92,77,18,'none',V,4)+dot(227,77,6,V);
  s+=label(51,138,'זרם',22,V)+label(181,138,'מתח',22,V);
  for(let x of [92,227]){
    s+=line(x,96,x,175,V,2.5,'6 6')+arrow(x,154,x,179,V,3,12);
    if(source||scene==='control')s+=dot(x,98+(72*(t*.7+(x===227?.47:0))%72),6,V);
  }
  if(source)s+=emphasis(t<1.5?227:92,77,t,V,23);
  s+=box(18,178,251,96,'#efeaf9',13,V,2)+label(143,217,'בקר מקדם הספק',25,V)+label(143,254,'מדידה מול יעד',23);
  for(let i=0;i<3;i++){
    const x=350+i*133,y=188+31*i;
    const off=i===2?a:0, col=off>.03?S:G;
    s+=dot(x,77,6)+line(x,77,x,157,C,4)+blade(x,178,off,col)+line(x,199,x,252,col,4)+cap(x,274,col);
    if(!off)s+=flow('M'+x+' 89V148',t,G,5,49);
    s+=tag(x,343,125,off>.03?'מנותקת':'מחוברת',col,off>.03?P:PG,22);
    const d='M269 '+y+'H'+(x-64)+'V178H'+(x-48);
    s+=path(d,W,7)+path(d,V,2.5,'none','5 6')+arrow(x-57,178,x-41,178,V,2.5,10);
    if(i===2&&shed&&t<2)s+=flow(d,t,V,4,109);
    if(i===2&&shed&&t>=2)s+=emphasis(x,178,t,O,34);
  }
  return s+line(33,314,89,314,C,5)+label(155,320,'הספק',23)+line(33,366,89,366,V,3,'6 5')+label(166,373,'פיקוד ומדידה',22,V);
}

function rotor(x,y,t,warm=false,gain=1){
  let s=dot(x,y,113,PB,B,4)+dot(x,y,80,W,B,3)+dot(x,y,66,warm?PO:P,S,3);
  for(let i=0;i<12;i++){
    const a=Math.PI*i/6;
    s+=dot(fixed(x+97*Math.cos(a)),fixed(y+97*Math.sin(a)),8,warm?O:PO,O,2);
  }
  let field=path('M-56 -19C-88 -77 88 -77 56 -19M-56 19C-88 77 88 77 56 19',G,3);
  for(let yy of [-19,0,19])field+=arrow(-56,yy,56,yy,G,3*gain,11);
  field+=arrow(11,-62,-11,-62,G,3,9)+arrow(11,62,-11,62,G,3,9);
  return s+group('transform="translate('+x+' '+y+') rotate('+fixed(t*37%360)+')"',field);
}

function machine(scene,t){
  const warm=scene==='heat', turning=scene==='fixed'?1+ramp(t,.3,2.4):1;
  let s=label(157,43,'מנוע השראה',27)+rotor(157,200,t,warm,turning);
  if(warm)s+=heat(132,94,t);
  if(['saturation','knee'].includes(scene)){
    const f=u=>[354+309*u,309-224*Math.tanh(2.55*u)];
    const [x,y]=f(.52),[X,Y]=f(.52+.43*ramp(t,.14,2.2));
    s+=label(512,43,'עקומת המגנוט',26)+axes(354,309,333,241,'','Φ')+label(526,350,'זרם המגנוט',22);
    s+=path(curve(f),PB,9)+path(curve(f,0,.52),B,5)+path(curve(f,.52,1),O,5);
    s+=path('M'+fixed(x)+' '+fixed(y)+'H'+fixed(X)+'V'+fixed(Y),O,2.5,'none','6 4')+dot(x,y,5,O)+dot(X,Y,7,O);
    s+=line(x,y,x,309,O,2,'5 6')+line(X,Y,X,309,O,2,'5 6')+arrow(x,286,X,286,O,3,11,true);
    if(X>x+116)s+=label(583,197,'עלייה קטנה',23,O)+label(583,226,'בשטף',23,O);
    return s+tag(161,368,263,'סמוך לרוויה',O,PO);
  }
  if(warm){
    s+=tag(502,95,355,'זרם המגנוט גדל',O,PO)+arrow(505,118,505,176,O,4)+tag(502,213,355,'ההפסדים עלולים לגדול',O,PO,24)+arrow(505,235,505,292,O,4)+tag(502,330,355,'סיכון לבידוד',O,PO);
    return s+label(158,368,'התחממות',25,O);
  }
  if(scene==='motor'||scene==='rise'){
    s+=box(320,49,372,267,P)+label(506,94,'נקודת החיבור',26);
    s+=arrow(354,153,391,153,C,4)+line(391,153,631,153,C,4)+motor(634,153,24)+dot(479,153,6)+cap(479,183)+cap(540,183)+line(540,153,540,155)+dot(540,153,6);
    s+=label(509,276,'שתי דרגות מחוברות',25,G)+emphasis(479,153,t,O,18);
    return s+tag(362,372,664,scene==='rise'?'מתח החיבור עלול לעלות, בהתאם למצב הרשת':'מנוע פועל לצד פיצוי עודף',O,PO);
  }
  s+=label(518,62,'מה נשאר קבוע?',26);
  const u=scene==='fixed'?ramp(t,.23,2.2):0;
  for(let i=0;i<3;i++){
    const col=[B,S,G][i],a=[.76,.82,.76][i],v=i===1?0:.19*u,y=124+i*85;
    s+=label(617,y+9,['מתח','תדר','שטף'][i],25,col)+box(340,y-12,215,24,P)+box(340,y-12,fixed(215*(a+v)),24,col);
    if(i===1)s+=label(449,y+7,'קבוע',21,W);
  }
  return s+tag(362,372,641,'במנוע הנתון השטף גדל כשהמתח עולה בתדר קבוע',G,PG,24);
}

function triangle(scene,t){
  const growth=scene==='base'?0:scene==='height'?ramp(t,.35,3.25):1;
  const y=74+146*growth;
  let s=path('M71 326L464 74V326Z','none',0,'#f4f1fa');
  s+=line(71,326,464,74,V,4,'9 8')+line(464,326,464,74,O,3,'8 6')+label(225,184,'S₁',27,V);
  if(scene!=='base'){
    s+=path('M71 326L464 '+fixed(y)+'V326Z','none',0,PG)+arrow(464,326,464,fixed(y),O,5,15)+arrow(71,326,464,fixed(y),G,5,15);
    s+=line(464,74,556,74,G,2.4,'6 5')+line(464,fixed(y),556,fixed(y),G,2.4,'6 5')+arrow(556,74,556,fixed(y),G,5);
    s+=sub(605,141,'Q','C',G)+label(522,287,'Q₂',27,O);
    if(growth>.90)s+=label(285,244,'S₂',27,G);
  }
  s+=arrow(71,326,464,326,B,6)+label(266,370,'הספק פעיל קבוע',25,B)+label(511,371,'P',26,B);
  if(scene==='base')s+=arrow(464,326,464,74,O,5)+arrow(71,326,464,74,V,5)+label(511,216,'Q₁',27,O)+line(71,326,71+393*ramp(t,0,2),326,'#6ba9ea',3);
  if(scene==='hypotenuse')s+=flow('M71 326L464 220',t,W,2.1,71)+label(308,98,'יתר קצר יותר',24,G);
  return s+label(514,43,scene==='base'?'לפני הפיצוי':'הפיצוי מקטין את הגובה',25);
}

function meters(scene,t){
  const focus=scene==='upstream',other=scene==='downstream'||scene==='same', end=scene==='find'||scene==='trace';
  let s=label(75,57,'הזנה',25)+label(217,57,'לפני הפיצול',24,G)+label(529,57,'אחרי הפיצול',24,B);
  s+=line(38,121,650,121,C,5)+flow('M40 121H361',t,G,6)+flow('M361 121H641',t,B,6);
  s+=dot(361,121,7)+line(361,121,361,172,G,5)+cap(361,200)+motor(655,121,29);
  s+=label(474,207,'סוללה',26,G);
  for(let i=0;i<2;i++){
    const x=i===0?200:520, c=i===0?G:B;
    s+=dot(x,121,29,W,c,4)+label(x,131,'A',28,c);
    if(focus&&!i||other&&i)s+=emphasis(x,121,t,c,36);
  }
  if(end){
    const go=scene==='trace',f=ramp(t,.2,2.3);
    s+=line(363,111,363,78,S,2)+label(361,65,'צומת',24,C);
    if(!go)s+=dot(361,230-88*f,9,G)+emphasis(361,121,t,G,17);
    else s+=emphasis(361,121,t,O,14)+dot(361-117*f,121,9,G)+dot(361+115*f,121,9,B);
    s+=tag(196,305,294,'הזנה משותפת',G)+tag(526,305,302,'ענף המנוע',B,PB);
    return s+label(360,377,'איפה מודדים ביחס לנקודת הפיצול?',27);
  }
  for(let i=0;i<2;i++){
    const x=18+350*i, c=i===0?G:B;
    const f=i?0:focus?ramp(t,1.1,2.1):1;
    s+=box(x,248,332,143,i===0?PG:PB)+label(x+166,284,i?'זרם המנוע':'זרם ההזנה',25,c);
    for(let j=0;j<2;j++){
      const y=301+44*j;
      s+=box(x+19,y,196-j*25*f,21,j?c:S,7)+label(x+268,y+19,j?'אחרי':'לפני',23);
    }
  }
  return s;
}

export function render({scene,page},seconds){
  const t=Math.min(seconds,60);
  let s='';
  switch(page){
    case 11:s=rating(scene,t);break;
    case 12:s=scene==='peak'?peak(t):circuit(scene,t);break;
    case 13:s=['logSign','positive'].includes(scene)?signedLog(scene,t):decay(scene,t);break;
    case 14:s=supply(scene,t);break;
    case 15:s=scene==='scope'?supply(scene,t):protection(scene,t);break;
    case 16:s=rule(scene,t);break;
    case 17:s=control(scene,t);break;
    case 18:s=machine(scene,t);break;
    case 19:s=['base','height','hypotenuse'].includes(scene)?triangle(scene,t):meters(scene,t);break;
  }
  return box(0,0,720,410,W,0)+s;
}

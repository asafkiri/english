// Each scene is driven by the time within the original narration, including
// during a seek or when changing speed. Consecutive cues share the same stage.
const mean=String.raw`E_A=\frac{\phi}{A}`;
const lux=mean+String.raw`\qquad 1\,\mathrm{lx}=1\,\frac{\mathrm{lm}}{\mathrm{m^2}}`;
const efficacy=String.raw`\eta_E=\frac{\phi}{P}`;
const units=efficacy+String.raw`\qquad [\mathrm{lm/W}]`;
export const rows=[
  [0,'למה הסדק נעלם?','מתחילים מתחת לפנס. שימו לב לאריח המואר ולשפת המדרכה מימין.'],
  [4.13,'סדק דק באור הפנס','הסדק כהה ביחס לאריח. הניגוד ביניהם עוזר להבחין בו.'],
  [10.07,'ארבעה צעדים הצידה','עקבו אחרי העקבות עד שפת המדרכה. הפנס נשאר במקומו.'],
  [14.95,'מה רואים בשפת המדרכה?','בחלק הכהה קשה להבחין בסדק. השוו את הפרט המוגדל למה שראיתם מתחת לפנס.'],
  [20.97,'הפנס עדיין דולק','ההספק נשאר קבוע. קריאת ההארה עשויה להשתנות כשעוברים לנקודה אחרת.'],
  [30.21,'מה השתנה בדרך?','מסתכלים על שתי קרניים מאותו פנס, אחת אנכית ואחת אלכסונית.'],
  [38.5,'מד הארה על המדרכה','כיפת החיישן פונה כלפי מעלה. המד מודד את ההארה על המשטח בלוקס.'],
  [42.57,'ישירות מתחת לפנס','הקרן מגיעה בניצב למשטח. הזווית בין הקרן לבין האנך היא אפס.'],
  [45.56,'מזיזים רק את החיישן','החיישן נשאר אופקי. שימו לב לאורך הקרן ולכיוון שממנו האור מגיע.'],
  [53.12,'הדרך מתארכת','הקרן הנטויה היא היתר במשולש. היא ארוכה מהגובה האנכי של הפנס.'],
  [57.16,'גם זווית הפגיעה משתנה','עקבו אחרי הזווית בין הקרן לאנך. שני האנכים מקבילים ולכן שתי הזוויות המסומנות שוות.'],
  [66.92,'מה רואה העין?','חלק מהאור הפוגע במדרכה מוחזר לעין. ההבדל בין הסדק לסביבתו משפיע על היכולת לראות אותו.'],
  [71.65,'ניגודיות','השוו את אותו סדק בשני האריחים. באיזה מהם קל יותר להפריד בין הסדק לרקע?'],
  [77.64,'מה מודד החיישן?','מד ההארה מציג לוקס. הוא נותן לכל אורך גל משקל לפי רגישות העין באור יום. שימו לב לשיא בתחום הירוק.'],
  [81.50,'הארה וראייה','קריאת לוקס מתארת את האור הפוגע במשטח. מידת הנראות תלויה גם בהחזרה מהמשטח ובניגודיות.'],
  [90.78,'האם אפשר לסמוך על מראה העיניים?','גלגל מסתובב עלול להיראות עומד. בהמשך נראה איך מצמצמים את ההטעיה ולמה נדרש מיגון בכל מקרה.'],
  [100.32,'מהשקע למדרכה','נעקוב אחרי ההספק שנכנס לגוף התאורה, האור שיוצא ממנו והאור שמגיע למשטח.'],
  [113.66,'הספק חשמלי פעיל','האות האנגלית P מציינת את קצב צריכת האנרגיה החשמלית של הגוף, בוואט.',String.raw`P\;[\mathrm{W}]`,19],
  [124.57,'כשההספק כבר נתון בוואט','אם נתון ההספק הפעיל של הגוף בוואט, משתמשים בו ישירות. אין צורך בכפל נוסף במקדם ההספק.',String.raw`P\;[\mathrm{W}]`,19],
  [132.07,'כל הכיוונים יחד','החצים מייצגים את האור שיוצא מגוף התאורה. יחד הם מתארים את השטף הכולל.'],
  [141.09,'שטף אור בלומן','האות היוונית φ מסמנת שטף אור, שנמדד בלומן. מהפנס יוצא אור למגוון כיוונים.',String.raw`\phi\;[\mathrm{lm}]`,19],
  [148.64,'שני סימנים שקל לבלבל','בוואט מודדים הספק חשמלי פעיל. בלומן מודדים את שטף האור שהגוף מפיק.',String.raw`P\;[\mathrm{W}]\qquad\phi\;[\mathrm{lm}]`,19],
  [154.7,'פנס יד עם טבעת מיקוד','הקיר מימין. בעיגול רואים את כתם האור במבט מול הקיר. נניח ששטף האור הכולל נשמר.'],
  [161.89,'מסובבים את טבעת המיקוד','עקבו אחרי רוחב האלומה והכתם על הקיר. ככל שהאלומה צרה יותר, האור מתרכז במרכז.'],
  [170.45,'אותו שטף, פיזור שונה','בדוגמה הזאת אותה כמות אור מתרכזת בתחום קטן יותר של כיוונים. השטף בלומן נשאר קבוע.'],
  [179.50,'עוצמת האור בכיוון מסוים','נעקוב רק אחרי הכיוון מהפנס למרכז הכתם. עוצמת האור בכיוון הזה גדלה עם המיקוד.'],
  [183.53,'עוצמת אור בקנדלה','האות I מסמנת את עוצמת האור. הזווית α מזהה את כיוון הבדיקה במישור שבחרנו.',String.raw`I_{\alpha}\;[\mathrm{cd}]`,19],
  [189.32,'לאן עבר האור?','במיקוד האלומה, העוצמה במרכז גדלה על חשבון אור שנשלח קודם לכיוונים צדדיים.'],
  [193.71,'האור פוגש משטח','עוברים מהכיוון שבו הפנס שולח אור אל המשטח שמקבל אותו. נבחן את המדרכה בלבד.'],
  [199.89,'הארה בלוקס','הסימון E מתאר את רמת ההארה. היא נמדדת בלוקס. מסמנים את גבולות השטח לפני חישוב הממוצע.',String.raw`E\;[\mathrm{lx}]`,19],
  [204.30,'האם כל השטף מגיע למדרכה?','על האריזה רשום השטף הכולל. רק החלק שמגיע למשטח שבחרנו נכלל בחישוב.'],
  [210.23,'הארה ממוצעת על שטח','במונה מציבים את השטף הפוגע במשטח, בלומן. במכנה מציבים את שטחו במטרים רבועים.',mean,19],
  [214.99,'לומן למטר רבוע','שטף של לומן אחד שמגיע למטר רבוע נותן עליו הארה ממוצעת של לוקס אחד.',lux,19],
  [220.06,'איזה שטף נכנס למונה?','עקבו אחר הקרניים שמגיעות לגבולות השטח המסומן. רק השטף שבתוכו נכנס למונה.',mean,19],
  [226.26,'האור שמגיע לכביש ולקיר','האור שמגיע למשטחים אחרים אינו נכלל בשטף הישיר שמקבלת המדרכה.',mean,19],
  [233.95,'מה מסתיר הממוצע?','נשאיר את השטף שפוגע במדרכה ואת שטחה קבועים. נשנה רק את הפיזור בין האריחים.',mean,19],
  [239.12,'נקודה בהירה, סביבה חשוכה','עמודה גבוהה מייצגת אריח מואר יותר. השוו את גובה העמודות לקו הממוצע הקבוע.',mean,19],
  [244.55,'חצי מדרכה בחושך','אותו ממוצע מתקבל גם כשכל השטף מגיע רק למחצית המדרכה. לכן בודקים גם נקודות חשוכות.',mean,19],
  [253.39,'כמה אור מקבלים מכל ואט?','הנצילות האורית, שנקראת גם יעילות אורית, קושרת בין שטף האור להספק החשמלי.',efficacy,19],
  [261.69,'שטף חלקי הספק','במונה שטף האור הכולל של הגוף בלומן. במכנה ההספק הפעיל שהוא צורך בוואט.',efficacy,19],
  [267.52,'לומן לוואט','הגופים מפיקים בדוגמה שטף שווה. הגוף שצורך פחות ואטים נותן יותר לומן לוואט.',units,19],
  [273.46,'משווים גוף שלם לגוף שלם','מצמידים שטף שיוצא מהגוף השלם להספק הכניסה של אותו גוף, כולל הדרייבר.',efficacy,19],
  [279.25,'גם הדרייבר צורך הספק','חלק מההספק אובד כחום. נצילות שבב הלד לבדו עלולה להציג תמונה אופטימית מדי לגבי הגוף השלם.',units,19],
  [288.46,'מהפנס בחזרה לרחוב','מזהים מה נכנס בוואט, מה יוצא בלומן, מה נשלח בכיוון מסוים בקנדלה ומה נמדד בלוקס.']
];

const ink='#143555', teal='#008374', gold='#ffca63', white='#fff';
const ease=x=>{const a=Math.min(1,Math.max(0,x));return a*a*(3-2*a)};
const rect=(x,y,w,h,c,r=10,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${extra}/>`;
const path=(d,c,w=4,fill='none',extra='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const label=(x,y,s,c=ink,z=26)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" fill="${c}" font-size="${z}" font-weight="bold">${s}</text>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const line=(x,y,u,v,c,w=4,dash='')=>path(`M${x} ${y}L${u} ${v}`,c,w,'none',dash?'stroke-dasharray="'+dash+'"':'');
const draw=(x,y,u,v,c,f,w=4)=>line(x,y,x+(u-x)*f,y+(v-y)*f,c,w);
const fade=(a,v)=>`<g opacity="${a}">${v}</g>`;
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const tilt=(x,y,a,v)=>`<g transform="translate(${x} ${y}) rotate(${a})">${v}</g>`;
const grad=(id,a,b)=>`<linearGradient id="${id}" x2="0" y2="100%"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const cone=(x,y,l,r,h,a=.8)=>fade(a,path(`M${x} ${y}L${l} ${h}H${r}Z`,'none',0,'url(#luxBeam)'));
const defs='<defs>'+grad('luxBeam','#ffec9a','#ffe9b832')+grad('luxSky','#091b35','#276080')+grad('luxPole','#a6c8d7','#47667b')+
  '<radialGradient id="luxGlow"><stop stop-color="#fff8cc"/><stop offset=".45" stop-color="#ffe188" stop-opacity=".73"/><stop offset="1" stop-color="#ffdd7a" stop-opacity="0"/></radialGradient></defs>';
const head=(x,y)=>tilt(x,y,0,path('M-49 -8Q-40 -28 -2 -26Q39 -25 49 -8Z','#527991',3,ink)+rect(-44,-9,88,13,'#a4c9d1',6)+rect(-37,-6,74,10,'#fff7c8',5)+dot(0,1,32,'url(#luxGlow)'));
function night(second=false,wet=false){
  let a=rect(0,0,720,410,'url(#luxSky)',0);
  a+=seq(12,j=>{
    const x=j*64-15,y=102+((j*73)%87);
    return rect(x,y,62,282-y,'#132e47',2)+seq(6,i=>rect(x+9+i%3*17,y+14+Math.floor(i/3)*30,9,13,(i+j)%4===1?'#f0bf77':'#245170',1));
  });
  a+=rect(0,260,720,150,wet?'#1e485f':'#526779',0)+rect(0,258,720,7,'#97abb5',0);
  a+=seq(10,j=>line(360+(j-4)*89,265,360+(j-4)*145,410,'#304c61',2))+[287,318,361].map(y=>line(0,y,720,y,'#304c61',2)).join('');
  function pole(x){
    return tilt(x,0,0,path('M-96 273V82Q-96 40 -52 40H0V58','#aec2cc',12)+rect(-111,229,30,52,'url(#luxPole)',3)+
      cone(0,64,-178,178,310,.67)+'<ellipse cx="0" cy="310" rx="246" ry="81" fill="url(#luxGlow)"/>'+head(0,63));
  }
  return a+pole(189)+(second?tilt(720,0,0,'<g transform="scale(-1 1)">'+pole(162)+'</g>'):'');
}
const crack=x=>tilt(x,313,0,path('M-25 -12l18 7 -2 9 21 4 -4 7 23 7M8 8l15 -8','#293742',4));
function angle(x,y,dx,h,r,c=gold,showLabel=true) {
  const v=Math.atan2(dx,h), u=Math.sin(v)*r, w=Math.cos(v)*r;
  return path(`M${x} ${y+r}A${r} ${r} 0 0 0 ${x+u} ${y+w}`,c,4)+(showLabel?label(x+Math.sin(v/2)*(r+27),y+Math.cos(v/2)*(r+27)+8,'α',c,28):'');
}
function lens(x,y,c){
  return tilt(x,y,0,dot(0,0,73,c)+path('M-43 -33L-16 -15L-20 3L10 10L6 29L46 41M10 10L41 -10','#2a3a46',7)+
    line(47,56,82,93,'#cce9f1',14)+path('M0 -75A75 75 0 1 1 -.1 -75',white,6));
}
const sensor=(x,y)=>tilt(x,y,0,rect(-36,-5,72,24,ink,6)+rect(-29,-1,58,8,'#2ca6a1',4)+path('M-22 -5a22 17 0 0 1 44 0Z','#85cbd9',2,white));

const lerp=(a,b,t)=>a+(b-a)*t;
const move=(s,start,length)=>ease((s-start)/length);
const mint='#78efdc', ice='#acd9ef';
const badge=(x,y,w,s,c=white,bg=ink)=>rect(x-w/2,y-28,w,44,bg,14)+label(x,y+3,s,c,24);
function stream(x,y,u,v,t,c=gold,n=3){
  return seq(n,i=>{
    const p=((t*.38+i/n)%1+1)%1;
    return fade(Math.sin(p*Math.PI),dot(lerp(x,u,p),lerp(y,v,p),4,c));
  });
}
function explore(s){
  let a=night()+crack(189)+crack(472);
  if(s<38.5){
    const p=move(s,10.07,4.9), x=189+283*p, mx=x+108;
    a+=fade(.7*move(s,0,1.2),stream(189,66,189,303,s)+stream(189,66,89,302,s+.2)+stream(189,66,292,302,s+.4));
    a+=seq(4,i=>fade(move(s,10.1+i*1.17,.5),tilt(244+60*i,346+18*(i%2),i%2?9:-10,
      rect(0,-9,26,18,white,8)+rect(-12,-8,9,16,white,4))));
    if(s<30.21){
      a+=fade(move(s,4.13,1.2)*(1-move(s,20.97,1.5)),line(x,313,mx,150,white,2,'5 5')+dot(x,313,7,gold)+
        lens(mx,150,`rgb(${Math.round(249-184*p)},${Math.round(237-156*p)},${Math.round(183-90*p)})`));
      a+=fade(move(s,15.1,1),badge(591,373,210,'שפת המדרכה'));
    }
    a+=fade(move(s,20.97,1),badge(476,66,234,'הספק קבוע',mint));
    a+=draw(189,65,189,310,gold,move(s,30.21,1.5),5)+draw(189,65,472,310,mint,move(s,32.1,2.2),5);
    return a;
  }
  const x=189+283*move(s,45.56,4.7), h=244;
  a+=line(189,65,189,309,white,3,'6 6')+line(189,309,x,309,teal,5);
  a+=line(189,65,x,309,gold,5)+stream(189,65,x,309,s,white,4);
  a+=fade(move(s,38.5,1),sensor(x,312)+badge(x,370,172,'מד הארה'));
  a+=fade(move(s,42.57,.65)*(1-move(s,45.56,.5)),badge(274,245,96,'0°',gold)+path('M189 271h38v38',ink,3));
  if(x>300){
    a+=fade(move(s,50,1.6),badge(134,190,51,'h')+badge(368,171,58,'r',gold)+badge(333,351,59,'ℓ',mint));
    a+=fade(move(s,53.12,1),badge(573,68,176,'r > h',gold));
    a+=fade(move(s,57.16,.9),angle(189,65,x-189,h,69));
    a+=fade(move(s,59.5,1.3),line(x,309,x,111,white,3,'6 6')+label(x,95,'אנך',white,23)+
      tilt(x,309,180,angle(0,0,x-189,h,61,mint,false))+label(x-38,236,'α',mint,28));
  }
  return a;
}
function seeing(s){
  let a=rect(0,0,720,410,'url(#luxSky)',0);
  if(s<71.65){
    a+=rect(47,297,626,68,'#c5d5dc')+cone(166,81,111,424,305)+head(166,79)+crack(323);
    a+=tilt(543,95,0,path('M-58 0Q0 -60 58 0Q0 60 -58 0Z',white,2,white)+dot(0,0,27,teal)+dot(0,0,14,ink)+dot(-6,-7,5,white));
    a+=draw(166,81,323,305,gold,move(s,66.92,1.3))+stream(166,81,323,305,s,gold);
    return a+fade(move(s,68.25,.6),line(323,305,517,122,mint)+stream(323,305,517,122,s,white)+badge(327,128,161,'אור מוחזר'));
  }
  if(s<77.64){
    a+=badge(360,57,291,'אותו סדק בשני אריחים');
    return a+['#fbe9af','#435463'].map((c,j)=>tilt(175+345*j,202,0,
      rect(-146,-102,292,224,c,13)+tilt(0,0,0,`<g transform="scale(${.82+.18*move(s,71.65+j*1.8,2)})">${lens(0,0,c)}</g>`)+
      label(0,168,j?'ניגודיות נמוכה':'ניגודיות גבוהה',white))).join('');
  }
  a+=head(146,73)+cone(146,74,50,242,296)+rect(53,297,186,20,ice)+sensor(146,287)+stream(146,75,146,268,s,white)+badge(146,362,158,'לוקס');
  a+=line(286,52,286,359,ice,2);
  a+=label(504,71,'רגישות העין באור יום',white,24)+label(506,361,'אורך הגל גדל ימינה',white,23);
  const colors=['#867aff','#46a8ff','#4cccd3','#42d38d','#b6e766','#ffd76d','#ff964a','#f06551','#bb5b63'];
  a+=seq(9,j=>rect(328+39*j,286,40,18,colors[j],1));
  const p=move(s,77.64,6.3), pts=[0,.04,.17,.58,1,.83,.38,.08,.01];
  // Illustrative response envelope, with no instrument calibration scale.
  const y=u=>268-165*lerp(pts[Math.floor(u)],pts[Math.min(8,Math.floor(u)+1)],u%1);
  const u=p*8;
  a+=seq(8,j=>j>=u?'':line(347+39*j,y(j),347+39*Math.min(j+1,u),y(Math.min(j+1,u)),mint,4));
  return a+line(347+39*u,268,347+39*u,y(u),white,2,'6 6')+dot(347+39*u,y(u),8,white);
}
function wheel(s){
  const t=s-90.78;
  const disk=(x,theta)=>tilt(x,182,theta,dot(0,0,107,'#9fc7da')+dot(0,0,96,ink)+
    seq(6,j=>tilt(0,0,60*j,path('M-8 2Q-22 -36 -5 -89L18 -86Q-2 -51 9 -5Z',ice,2,ice)))+
    dot(0,0,25,teal)+dot(0,0,12,ice)+dot(0,-88,13,white)+dot(0,-88,10,'#fa8d1a'));
  return rect(0,0,720,410,'url(#luxSky)',0)+disk(531,t*180)+disk(189,0)+
    label(531,335,'התנועה בפועל',white)+label(189,335,'בכל שיא של האור',white)+
    badge(360,389,475,'המחשה בהילוך איטי, ללא הבהובים',mint);
}


const panel=()=>rect(0,0,720,410,'url(#luxSky)',0);
function socket(x,y){
  return tilt(x,y,0,rect(-49,-49,98,98,ice,14)+dot(0,0,38,white)+dot(-15,-8,6,ink)+dot(15,-8,6,ink)+dot(0,15,6,ink));
}
function journey(s){
  const recap=s>=288, flow=s<113.66||recap;
  const stage=flow?Math.min(3,Math.floor((s-(recap?288.46:100.32))/(recap ? .48 : 3.25))):s<132.07?0:s<148.64?1:4;
  let a=panel()+socket(88,115)+path('M139 115H327V80H418',mint,5);
  a+=stream(139,115,327,115,s,mint)+stream(327,115,327,80,s,white,1)+stream(327,80,418,80,s,mint,2);
  const on=n=>stage===n||stage===4&&n<=1;
  a+=label(231,86,'הזנה',mint,24)+rect(255,234,424,30,'#789bb0',6)+
    cone(431,97,269,672,232)+head(431,97);
  a+=seq(7,j=>{
    const x=280+j*62, c=j===5?mint:gold, alpha=on(1)||j===5 ? .98 : .42;
    return fade(alpha,line(431,98,x,233,c,on(2)&&j===5?6:3)+stream(431,98,x,233,s+j/5,white,2));
  });
  a+=sensor(590,229);
  return a+[['P','הספק','W'],['φ','שטף אור','lm'],['I<tspan dy="7" font-size="21">α</tspan><tspan dy="-7"> </tspan>','עוצמת אור','cd'],['E','הארה','lx']].map(([letter,term,unit],n)=>
    tilt(99+n*174,339,0,rect(-79,-55,158,112,on(n)?'#b6f9e7':'#163450',15)+
      label(0,-18,term,on(n)?ink:ice,24)+label(0,28,`${letter}  [${unit}]`,on(n)?teal:white,28))).join('');
}
function torch(s){
  const p=move(s,161.89,7.2), r=107-64*p;
  const a=panel()+label(125,66,'פנס יד',white)+label(587,66,'מבט מול הקיר',white)+
    line(451,88,451,337,ice,7)+path(`M182 190L448 ${213-r}V${213+r}L182 236Z`,'none',0,`rgba(255,219,116,${.22+.39*p})`)+
    seq(7,j=>{
      const y=213+(j-3)*r/3, c=s>=179.5&&j===3?mint:gold;
      return line(179,213+(j-3)*7,448,y,c,c===mint?6:2.5)+stream(179,213+(j-3)*7,448,y,s+j/7,c,2);
    })+
    rect(24,184,128,58,'url(#luxPole)',12)+rect(66,174,38,12,mint,6)+
    path('M114 182L162 163H183V263H162L114 244Z',ice,2,'#305473')+
    rect(151,160,28,106,'url(#luxPole)',7)+seq(7,j=>rect(155,164+((j*14+70*p)%98),20,4,ink,2))+
    rect(182,172,12,82,'#fff7c8',6)+
    dot(587,213,117,'#2b506c')+fade(.54+.46*p,dot(587,213,r,'#ffdb77'))+dot(587,213,r,'url(#luxGlow)')+
    fade(p,path('M587 106a107 107 0 1 1 -.1 0',ice,2,'none','stroke-dasharray="6 7"'))+
    fade(move(s,179.5,1.4),dot(587,213,6,teal)+badge(329,134,125,'I<tspan dy="6" font-size="20">α</tspan><tspan dy="-6"> [cd]</tspan>',mint));
  return a+badge(360,378,530,s<161.89?'אלומה רחבה':s<170.45?'הטבעת מצרה את האלומה':s<179.50?'שטף קבוע בלומן':s<189.32?'עוצמת האור במרכז גדלה':'פחות אור בכיוונים הצדדיים',mint);
}
function surface(s){
  const amount=move(s,193.71,2.9), outside=move(s,204.30,2.2)*(1-.72*move(s,226.26,2));
  const single=s>=214.99&&s<220.06;
  let a=panel()+rect(0,282,205,46,'#425775',0)+line(13,307,196,307,white,3,'22 18')+
    rect(205,282,302,46,'#b2cddd',0)+rect(507,282,213,46,'#425775',0)+rect(611,47,109,235,'#385b74',3)+
    seq(4,j=>rect(627,67+j*53,71,32,'#7ea5b7',3))+
    label(107,370,'כביש',ice,24)+label(357,370,single?'A = 1 m²':'מדרכה',mint,26)+label(644,370,'קיר',ice,24);
  a+=fade(outside,seq(4,j=>{
    const x=[50,146,611,611][j], y=[282,282,159,226][j];
    return line(355,69,x,y,'#f69f65',3,'6 6')+stream(355,69,x,y,s,gold,2);
  }));
  a+=fade(amount,cone(355,67,208,505,282)+seq(6,j=>{
    const x=225+j*53;
    return line(355,69,x,282,gold,3)+stream(355,69,x,282,s+j*.21,white,2);
  }));
  a+=head(355,67)+line(205,279,507,279,mint,6)+line(205,274,205,335,mint,4)+line(507,274,507,335,mint,4);
  if(s>=199.89)a+=badge(356,311,163,single?'E<tspan dy="6" font-size="20">A</tspan><tspan dy="-6"> = 1 lx</tspan>':'E  [lx]',white);
  if(s>=210.23)a+=badge(356,186,single?158:212,single?'φ = 1 lm':'שטף על המדרכה',gold);
  if(s>=226.26)a+=badge(123,114,184,'מחוץ לשטח','#ffc49e');
  return a;
}
function distribution(s){
  const p=move(s,239.12,3.6), q=move(s,244.55,4.3);
  let a=panel()+label(360,38,'הארה על שמונה אריחים שווים בשטחם',white,24);
  a+=seq(8,j=>{
    const f=lerp(lerp(1,j===3?3.45:.65,p),j>=4?0:2,q);
    const x=103+71*j, h=f*61;
    return rect(x,270-h,55,h,mint,4)+rect(x-5,285,65,48,'#304e67',3)+fade(Math.min(1,f*.42),rect(x-5,285,65,48,'#ffe599',3));
  });
  a+=line(98,270,661,270,ice,3)+line(98,209,98+563*move(s,233.95,3.1),209,gold,4,'9 7')+label(55,217,'ממוצע',gold,22);
  return a+label(360,379,s<239.12?'פיזור אחיד':s<244.55?'האור מתרכז באריח אחד':'כל האור מגיע לארבעה אריחים בלבד',white,25);
}
function efficiency(s){
  if(s<267.52){
    const bright=s<264.29;
    return panel()+socket(112,196)+line(163,196,255,196,mint,5)+stream(163,196,255,196,s,mint)+
      rect(255,124,190,145,'#235772',18)+head(350,192)+cone(350,194,278,422,255)+
      label(350,309,'גוף התאורה',white,24)+
      seq(7,j=>line(445,196,642,98+j*32,gold,3)+stream(445,196,642,98+j*32,s+j/6,white,2))+
      badge(110,88,158,'P  [W]',bright?white:mint)+badge(578,65,172,'φ  [lm]',bright?gold:white)+
      badge(360,377,574,s<261.69?'כמה לומן נקבל מכל ואט?':bright?'המונה הוא שטף האור הכולל':'המכנה הוא ההספק החשמלי הפעיל',mint);
  }
  if(s<273.46){
    return panel()+label(360,50,'שני גופים בעלי שטף אור שווה',white)+label(221,111,'P  [W]',mint)+label(526,111,'φ  [lm]',gold)+
      seq(2,j=>label(50,181+100*j,j?'ב':'א',white)+rect(89,148+100*j,(j?148:262)*move(s,267.52,1.6),46,mint)+
        rect(406,148+100*j,244*move(s,267.52,1.6),46,gold))+
      fade(move(s,269.6,1.2),badge(360,360,543,'גוף ב מפיק יותר לומן לכל ואט',mint));
  }
  const losses=move(s,277,3);
  return panel()+rect(138,81,440,191,'#23516b',26)+label(357,57,'גוף התאורה השלם',white)+
    line(22,179,173,179,mint,7)+stream(22,179,173,179,s,white)+label(78,141,'P  [W]',mint,25)+
    rect(173,137,144,85,ice)+label(245,188,'דרייבר',ink)+line(317,179,421,179,mint,5)+stream(317,179,421,179,s,white)+
    rect(421,122,58,117,'#91bac8')+seq(3,j=>rect(445,133+j*36,36,23,'#fff2bb',5))+
    label(449,109,'LED',white,22)+seq(5,j=>line(481,180,683,103+j*38,gold,3)+stream(481,180,683,103+j*38,s+j*.21,white,2))+
    label(629,72,'φ  [lm]',gold,25)+fade(losses,seq(3,j=>path(`M${214+j*29} 224q${10*Math.cos(s*3)} 20 0 37t0 45`,'#ffa36c',5))+
      label(244,348,'חום',gold,24)+label(445,347,'הפסדים בדרייבר',white,24));
}

export function render(i,t){
  const from=rows[i][0], s=from+t;
  const scene=from<66.92?explore:from<90.78?seeing:from<100.32?wheel:
    from<154.7||from>=288.46?journey:from<193.71?torch:from<233.95?surface:
    from<253.39?distribution:efficiency;
  return defs+scene(s);
}
// Return to the original street. Parallel verticals show why the incoming
// angle at the ground equals the lamp angle. A wet paving stone is modelled
// by one specular component, not a change of the incident ray.
export function closing(i,t){
  const f=ease(t/1.75);
  const x=i===5||i>=8?360:i===6?189+283*f:472;
  let a=defs+night(i===5,i>=8)+crack(189)+crack(x);
  if(i===0)return a+fade(f,lens(521,153,'#677987')+line(486,224,472,306,white,2));
  if(i>=8){
    a+=rect(0,292,720,118,'#194462',0,'opacity=".65"')+
      seq(5,j=>line(229+j*14,306+j*9,294+j*16,306+j*9,'#7abdcc',3))+
      draw(189,65,x,310,gold,i===8?f:1,5)+draw(x,310,531,65,'#79f2df',i===8?ease((t-1.5)/1.8):f,5)+
      line(360,310,360,72,white,2,'6 6')+label(360,48,'אנך',white)+dot(x,310,7,white)+
      tilt(531,65,0,path('M-42 0Q0 -42 42 0Q0 42 -42 0Z',white,2,white)+dot(0,0,18,teal)+dot(0,0,9,ink));
    if(i===9)a+=fade(f,path('M314 244A80 80 0 0 1 406 244',gold,4)+label(327,206,'α',white)+label(393,206,'α',white));
    return a+rect(114,351,492,44,ink,15)+label(360,381,'רכיב ההחזרה ממדרכה רטובה',white,24);
  }
  a+=draw(189,65,x,310,gold,i===6?1:f,5)+dot(x,310,8,white);
  if(i===5)return a+draw(558,65,x,310,'#62efda',ease((t-.65)/1.65),5)+label(365,92,'E₁ + E₂',white,30);
  if(i===7)return a+label(294,57,'lm',gold,30)+label(533,292,'lx',white,32);
  a+=line(189,65,189,310,white,3,'6 6')+line(189,310,x,310,'#72e5cb',5);
  if(x>238)a+=fade(f,angle(189,65,x-189,245,65)+label(155,199,'h',white,29)+label((x+189)/2,351,'ℓ',white,30));
  return a+(i===2?rect(507,45,122,56,'#c2f6df',12)+label(568,83,'DEG',ink,30):'');
}

// Distances are in diagram units. Night scenes and the final recap share the
// same lamp and pavement. Only the horizontal position of the sensor changes.
const mean=String.raw`E_A=\frac{\phi}{A}`;
const efficacy=String.raw`\eta_E=\frac{\phi}{P}`;
export const rows=[
  [0,'למה הסדק נעלם?','נסתכל על שני אריחים באותה מדרכה. מעל האריח הראשון יש פנס רחוב.'],
  [3.05,'ממש מתחת לפנס','במרכז הכתם הבהיר רואים אפילו את הסדק הדק באריח.'],
  [11.99,'שני צעדים הצידה','עקבו אחרי הצעדים על אותה מדרכה. הפנס נשאר במקום.'],
  [16.1,'אותו סדק, במקום אחר','באריח השני קשה יותר להבחין בסדק. מה השתנה בדרך מהפנס לאריח?'],
  [23.93,'מה נשאר קבוע?','הספק הפנס קבוע. כשעוברים מהנקודה הראשונה לשנייה, משתנים גם המרחק וגם הכיוון.'],
  [30.1,'מה השתנה בדרך?','השוו את הקו הישר למטה לקרן האלכסונית. עוד מעט נמדוד את ההארה בכל נקודה.'],
  [42.96,'תאורת חוץ','נתחיל במקור החשמל, נעקוב אחרי האור שיוצא מהפנס ונגיע אל המדרכה.'],
  [54.03,'מה מגיע לעין?','האור מגיע למדרכה. חלק ממנו מוחזר ממנה אל העין וכך רואים את פני האריח.'],
  [62.25,'איך משווים בין האריחים?','נשאיר את הפנס במקומו ונמדוד את האור שמגיע לכל נקודה בנפרד.'],
  [72.48,'זהו מד הארה','הכיפה הלבנה קולטת אור. הצג מראה את רמת ההארה בלוקס.'],
  [77.22,'החיישן פונה למעלה','מניחים את החיישן במישור המדרכה. הכיפה נמצאת ישירות מתחת לפנס.'],
  [81.01,'קרן אנכית','כאן הקרן מגיעה בניצב למשטח החיישן. הזווית מהאנך היא אפס.'],
  [87.98,'מזיזים רק את החיישן','החיישן נשאר אופקי גם כשמזיזים אותו ימינה. עקבו אחרי הזווית בראש העמוד.'],
  [94.58,'המרחק גדל','הקרן האלכסונית ארוכה מהגובה. עכשיו האור עובר דרך ארוכה יותר עד לחיישן.'],
  [101.01,'גם זווית הפגיעה משתנה','החיישן נשאר אופקי. הקרן מגיעה אליו באלכסון.'],
  [108.94,'אותו צרור על יותר שטח','לצרור ברוחב נתון יש כתם רחב יותר כשהוא פוגע במשטח בזווית.'],
  [114.02,'האם תמיד חשוך יותר בצד?','עדשה יכולה להפנות יותר אור לכיוון מסוים. צריך לבדוק גם את עוצמת האור בכיוון הזה.'],
  [118.85,'הפנס השכן','שני הפנסים מאירים את אותה נקודה. בהמשך נחשב מה כל אחד מהם מוסיף לה.'],
  [123.7,'ואט ולומן על אותה אריזה','נתחיל במה שנכנס לגוף התאורה, ונראה מה יוצא ממנו.'],
  [136.46,'שלוש שאלות על פנס אחד','כמה חשמל הוא צורך? כמה אור הוא מפיק? לאיזה כיוון הוא שולח אותו?'],
  [141.12,'הספק חשמלי פעיל','האות P מתארת את קצב צריכת האנרגיה החשמלית. מודדים הספק בוואט.','P\\;[\\mathrm{W}]'],
  [152.43,'ואט מול קילוואט־שעה','דיוק. בחשבון משלמים על אנרגיה. אם נכפיל את זמן הפעולה באותו הספק, גם צריכת האנרגיה תוכפל.'],
  [155.34,'שטף אור','סופרים את האור הנפלט מכל גוף התאורה לכל הכיוונים יחד, לפי רגישות העין לאור.'],
  [163.62,'לומן הוא יחידת השטף','האות היוונית φ מסמנת שטף. כל הקרניים יחד מייצגות את השטף הנפלט.','\\phi\\;[\\mathrm{lm}]'],
  [169.21,'עוצמת אור בכיוון מסוים','עכשיו מסתכלים על הקרניים בכיוון אחד בלבד. הזווית מזהה את הכיוון שבו בוחנים את הפנס.'],
  [177.44,'קנדלה היא יחידת העוצמה','האות I מסמנת עוצמת אור. הסימן α מציין באיזה כיוון בודקים אותה.','I_{\\alpha}\\;[\\mathrm{cd}]'],
  [184.44,'פנס יד עם טבעת מיקוד','נסתכל על הכתם שנוצר על הקיר. בדוגמה נניח שהשטף הכולל נשמר גם כשמשנים מיקוד.'],
  [189.8,'מצרים את האלומה','אותו שטף מתרכז בתחום כיוונים צר יותר. הכתם קטן והמרכז מתבהר.'],
  [196.43,'מה השתנה במיקוד?','השטף בלומן נשאר קבוע בדוגמה. בכיוון המרכז עוצמת האור בקנדלה גדלה.'],
  [203.22,'מסתכלים על המשטח','כדי למדוד הארה מגדירים קודם את גבולות השטח שמעניין אותנו.'],
  [211.71,'הארה ממוצעת על שטח','מחלקים את שטף האור שמגיע לשטח המסומן בגודל השטח.',mean,19],
  [220.35,'מה נכנס למונה?','במונה מציבים את השטף שנקלט במשטח, בלומן. במכנה מציבים את השטח במטרים רבועים.',mean,19],
  [226.5,'מלומן ללוקס','לוקס אחד הוא לומן אחד למטר רבוע. הממוצע לא אומר שכל אריח מקבל אותה כמות אור.',mean+String.raw`\qquad 1\,\mathrm{lx}=1\,\frac{\mathrm{lm}}{\mathrm{m^2}}`,19],
  [237.02,'אור שנופל מחוץ לשטח','הקרניים שמגיעות לעץ אינן מגיעות למדרכה. לכן השטף שלהן לא נכלל במונה.',mean,19],
  [246.28,'שני פנסים, אותו שטף','נניח ששני הפנסים מפיקים אותו שטף ומפזרים אותו באותה צורה. האם הם צורכים אותו הספק?'],
  [253.5,'כל אחד מפיק עשרת אלפים לומן','צריך עוד נתון כדי להשוות ביניהם. כמה ואט צורך כל אחד?'],
  [260,'יעילות אורית','נבדוק כמה לומן מקבלים מכל ואט של הספק חשמלי.',efficacy,19],
  [269.34,'לומן לכל ואט','בדוגמה, אם מחלקים את אותו שטף בהספק קטן יותר, מקבלים יעילות אורית גדולה יותר.',efficacy+String.raw`\quad [\mathrm{lm/W}]`,19],
  [280.1,'איך מוצאים את השטף?','נכפיל את שני האגפים בהספק. הפעולה הזו מבטלת את החלוקה בהספק.',efficacy+String.raw`\ \Rightarrow\ \eta_E\cdot P=\frac{\phi}{P}\cdot P`,19],
  [288,'נשארים עם לומן','בכפל, ואט במונה מצטמצם עם ואט במכנה. התוצאה היא שטף אור.',efficacy+String.raw`\ \Rightarrow\ \phi=\eta_E\cdot P`,19],
  [291.68,'אותו אור בפחות חשמל','לאותו שטף, הפנס היעיל יותר דורש הספק נמוך יותר. עכשיו נבדוק לאן האור מגיע.',efficacy,19]
];

const ink='#143555', teal='#008374', amber='#a95c04', blue='#2366b7', gold='#ffca63', white='#fff';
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
function tree(x,y){
  return tilt(x,y,0,path('M0 0V-73m0 43L-26 -58M0 -45L21 -75','#765039',11)+dot(0,-95,49,'#17655d')+dot(-25,-73,39,'#187771')+dot(20,-66,35,'#219079')+dot(-9,-108,29,'#38a484'));
}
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
function angle(x,y,dx,h,r,c=gold) {
  const v=Math.atan2(dx,h), u=Math.sin(v)*r, w=Math.cos(v)*r;
  return path(`M${x} ${y+r}A${r} ${r} 0 0 0 ${x+u} ${y+w}`,c,4)+label(x+Math.sin(v/2)*(r+27),y+Math.cos(v/2)*(r+27)+8,'α',c,28);
}
function lens(x,y,c){
  return tilt(x,y,0,dot(0,0,73,c)+path('M-43 -33L-16 -15L-20 3L10 10L6 29L46 41M10 10L41 -10','#2a3a46',7)+
    line(47,56,82,93,'#cce9f1',14)+path('M0 -75A75 75 0 1 1 -.1 -75',white,6));
}
const sensor=(x,y)=>tilt(x,y,0,rect(-36,-5,72,24,ink,6)+rect(-29,-1,58,8,'#2ca6a1',4)+path('M-22 -5a22 17 0 0 1 44 0Z','#85cbd9',2,white));
function pavement(i,t) {
  const f=ease(t/2.1);
  if(i===9)return rect(24,22,672,366,'#dfeff8',20)+path('M230 295C95 262 124 371 327 344S545 337 538 257',ink,6)+
    rect(126,81,183,238,ink,29)+rect(144,104,146,88,'#cdebd2',9)+label(217,162,'—   lx',ink,32)+dot(218,251,26,'#1ca48e')+line(218,231,218,251,white,6)+
    rect(448,179,170,88,ink,24)+path('M471 179A62 62 0 0 1 595 179Z','#799db8',4,white)+fade(f,label(532,73,'חיישן')+line(532,86,532,110,teal))+label(218,58,'צג בלוקס',blue);
  if(i===15){
    const half=49/Math.cos(Math.PI/4);
    return [0,1].map(j=>tilt(j?475:171,0,0,
      line(-145,303,145,303,ink,8)+line(0,62,0,305,'#95a9c2',3,'8 8')+
      path(j?`M${-half} 303l155 -155h${2*half}l-155 155Z`:'M-49 303V74H49V303Z','none',0,'#ffe6a9')+
      seq(5,b=>draw((j?155:0)+(b/2-1)*(j?half:49),j?148:74,(b/2-1)*(j?half:49),303,'#c47712',.12+.88*f,3))+
      line(j?-half:-49,303,j?half:49,303,teal,13)+label(0,47,j?'פגיעה אלכסונית':'פגיעה ישרה')+label(0,363,j?'כתם רחב':'כתם צר',teal))).join('');
  }
  let a=night(i===17)+crack(189)+crack(472);
  if(i<4||i===8){
    if(i===0)a+=fade(.2+.8*f,dot(189,66,57,"url(#luxGlow)"));
    if(i===8)a+=fade(f,[189,472].map(x=>path("M"+(x-43)+" 313a43 43 0 1 1 86 0a43 43 0 1 1 -86 0",white,3)).join(""));
    if(i===1||i===3){
      const x=i===1?189:472;
      a+=fade(f,line(x+3,297,x+57,214,white,2)+lens(x+70,156,i===1?'#fae6a7':'#536475'));
    }
    if(i>=2&&i!==8)a+=seq(4,j=>fade(ease(t*1.45-j*.93),tilt(240+j*57,344+(j%2)*20,76,path('M-10 5Q-16 -27 0 -27Q14 -27 10 3Z M-8 10H8V21H-8Z','none',0,'#f6f7ff'))));
    return a;
  }
  if(i===6) return a+fade(ease(t/2),line(93,270,93,60,'#74f2e4',5)+line(93,60,170,60,'#74f2e4',5)+label(500,65,'חשמל נכנס','#74f2e4'))+
    fade(ease((t-2.8)/2),draw(189,65,472,310,gold,1)+label(499,114,'אור יוצא',gold));
  if(i===7)return a+draw(189,65,335,313,gold,ease(t/2))+draw(335,313,577,134,'#6cf1de',ease((t-2)/2))+
    tilt(580,133,0,path('M-50 0Q0 -58 50 0Q0 58 -50 0Z',white,2,white)+dot(0,0,23,teal)+dot(0,0,13,ink)+dot(6,-7,5,white))+label(584,74,'העין',white);
  if(i===16)return a+cone(189,65,426,523,314,f)+draw(189,65,472,313,gold,f,6)+label(490,70,'עדשה מכוונת',white);
  const x=i===12?189+283*ease(t/3):i===17?368:i>=10&&i<=11?189:472;
  const y=i>=10?291:310;
  if(i===10||i===11)return a+sensor(x,y+20)+draw(189,66,189,y,gold,i===10?.13+f*.2:f,5)+
    (i===11?fade(f,rect(222,137,74,48,ink)+label(259,171,'0°',white,30)+path('M190 267H214V291',white,3)):label(458,76,'פני החיישן אופקיים',white));
  if(i!==17)a+=line(189,66,189,y,white,3,'8 8');
  a+=draw(189,66,x,y,gold,i===4||i===13||i===17?f:1,5);
  if(i>=12)a+=sensor(x,y+19);
  if(i===17)return a+draw(558,66,x,y,'#75f4d8',ease((t-1.2)/1.7),5)+dot(x,y,6,white);
  if(i===4)a+=label(488,60,'אותו פנס',white);
  if(i===13)a+=label(158,197,'h',white,30)+label(366,173,'r',gold,32)+label(530,80,'r > h',white,33);
  if(i===14)a+=line(x,y,x,148,'#6be7dd',3,'7 8')+fade(f,path('M472 227A64 64 0 0 0 422 251','#6be7dd',4)+label(439,217,'α','#6be7dd',28));
  if((i===5||i===12||i===14)&&x>248)a+=fade(i===12?ease(t-1):f,angle(189,66,x-189,y-66,65));
  return a;
}

function quantities(i,t){
  const f=ease(t/2.3);
  if(i===21){
    return label(360,54,'אותו הספק, משך הפעלה שונה')+[0,1].map(j=>{
      const y=143+128*j;
      return label(121,y+7,j?'שעתיים':'שעה אחת')+rect(212,y-24,425,48,'#d9e9f7',8)+
        rect(212,y-24,208*(j+1)*f,48,j?teal:blue,8)+fade(f,label(317+j*103,y+8,j?'צריכה כפולה':'אנרגיה',white,24));
    }).join('')+label(360,370,'הצריכה נמדדת בקילוואט־שעה',ink,24);
  }
  const focus=i<20?-1:i===20?0:i<=23?1:2;
  let a=rect(25,25,670,256,'#e4eef6',16)+rect(134,107,118,54,'#426180',9)+rect(146,116,93,36,'#f0f4f7',5)+label(193,143,'W',ink);
  a+=path('M37 136H134M252 136H280V60H360V83',blue,6)+head(360,89);
  a+=seq(7,j=>{
    const x=360+Math.sin((j-3)*.31)*185,y=93+Math.cos((j-3)*.31)*167;
    const g=focus===2?(j===5?1:.22):focus===0?.34:.95;
    const q=focus<0?ease((t-1-j*.14)/1.6):focus===1?.18+.82*f:1;
    return fade(g,draw(360,94,x,y,j===5&&focus===2?teal:amber,q,focus===2&&j===5?8:4));
  });
  if(focus===2)a+=line(360,94,360,266,ink,2,'5 7')+fade(f,angle(360,94,107,136,80,teal))+label(554,230,'Iα',teal,33);
  else if(focus===1)a+=fade(f,label(567,119,'φ',teal,54));
  if(focus<=0)a+=dot(48+74*f,136,10,blue)+label(143,198,'הספק',blue,24);
  return a+['ואט','לומן','קנדלה'].map((v,j)=>{
    const x=24+j*227,active=j===focus;
    return rect(x,300,215,94,active?teal:'#d7e6f2',13)+label(x+107,337,v,active?white:ink,27)+label(x+107,375,['P   [W]','φ   [lm]','Iα   [cd]'][j],active?white:ink,25);
  }).join('');
}
function torch(i,t) {
  const f=i===26?0:i===27?ease(t/3.8):1;
  const h=132-86*f;
  return rect(13,14,694,382,ink,17)+rect(627,41,17,325,'#8fa8ba',8)+
    path(`M213 176L627 ${205-h}V${205+h}L213 234Z`,'none',0,'#ffe28f',`opacity="${.23+.4*f}"`)+
    seq(7,k=>draw(212,182+k*7.5,626,205+h*(k/3-1),'#ffde85',i===26?ease(t/2):1,2.5))+
    rect(617,205-h,24,2*h,'#fff4ba',11)+rect(41,176,155,58,'#587e9b',16)+
    rect(73,165,38,11,'#6ce9d4',4)+path('M136 174L184 151H216V259H184L136 236Z','#6387ac',3,'#2c5273')+
    seq(4,j=>line(182+j*8,160,182+j*8,250,'#8db7cf',3))+line(218,163,218,247,white,8)+
    draw(226,205,613,205,'#f9aa34',i===28?ease(t/2):0,6)+
    label(306,65,'אותו שטף כולל',white,29)+label(314,358,f>.7?'אלומה צרה':'אלומה רחבה',gold,28);
}
function surface(i,t) {
  const f=ease(t/2.35);
  let a=rect(21,13,678,384,'#e1edf6',18)+head(317,63);
  if(i===33)a+=tree(598,290);
  a+=path('M317 65L108 251H530Z','none',0,'#ffe4a8')+seq(5,k=>draw(317,65,117+k*101,251,amber,i===31?f:1,3));
  if(i===33)a+=seq(3,j=>draw(317,65,558+j*26,178-j*24,'#b84241',f,4));
  a+=path('M108 251H530L592 344H46Z',teal,4,'#a2e4d3')+
    seq(3,j=>line(213.5+105.5*j,251,182.5+136.5*j,344,teal,2))+line(77,297,561,297,teal,2);
  if(i===29||i===30)a+=draw(46,344,592,344,teal,f,9)+fade(f,label(318,380,'שטח המדידה',ink));
  if(i===30||i===31)a+=label(168,115,'φ  [lm]',amber,30)+label(640,328,'A  [m²]',teal,21);
  if(i===32)a+=fade(f,path('M319 297H440L455 344H319Z',ink,3,white)+label(383,331,'1 m²',ink,24)+label(518,110,'lm / m² = lx',teal));
  if(i===33)a+=fade(f,label(561,58,'מחוץ לשטח','#a63232',24));
  return a;
}
function compare(i,t){
  const f=ease(t/2);
  if(i===38||i===39){
    const units=i===39;
    return label(360,65,units?'בדיקת יחידות':'כופלים את שני האגפים באותו גורם')+
      [[144,units?'lm':'φ',units?'W':'P'],[399,units?'W':'P','']].map(([x,n,d])=>
        rect(x-82,123,164,156,'#d3e5f7',16)+label(x,d?171:210,n,ink,39)+(d?line(x-42,193,x+42,193,ink,3)+label(x,248,d,ink,37):'')).join('')+
      label(271,216,'×',ink,41)+label(520,216,'=',ink,39)+fade(f,rect(554,142,132,114,teal,20)+label(620,214,units?'lm':'φ',white,37))+
      draw(113,258,175,211,'#c4393c',f,5)+draw(371,225,428,172,'#c4393c',f,5)+label(362,353,units?'נשאר לומן':'ההספק מצטמצם',teal);
  }
  const show=i>=36;
  return rect(12,11,696,388,'#e3eef8',18)+[0,1].map(j=>{
    const x=187+345*j;
    return head(x,82)+cone(x,86,x-131,x+131,225,.9)+line(x-137,225,x+137,225,teal,6)+
      label(x,43,j?'פנס ב׳':'פנס א׳',ink)+fade(i===34?f:1,label(x,196,'10,000 lm',ink,26))+
      (show?rect(x-132,253,264,33,'#c2d6e8',6)+rect(x-132,253,(j?176:264)*f,33,j?teal:blue,6)+
      fade(f,label(x,325,j?'100 W':'150 W',j?teal:blue,28)):fade(i===34?0:f,label(x,302,'? W',blue,37)));
  }).join('')+(show?label(360,378,'דוגמה להמחשה • הספקים שונים',ink,23):'');
}
export function render(i,t){
  return defs+(i<18?pavement(i,t):i<26?quantities(i,t):i<29?torch(i,t):i<34?surface(i,t):compare(i,t));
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

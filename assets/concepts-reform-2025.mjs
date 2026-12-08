// Original teaching diagrams for paper 97162. The coordinates follow the exam
// (source on the left). Keep SVG labels independent of the surrounding RTL page.
const ink='#17334f', blue='#205ca3', green='#00735d', red='#bd3721', muted='#526981';
const wire=(d,c=ink,w=2.6,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const dot=(x,y,c=ink)=>`<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`;
const box=(x,y,w,h,fill='#e6effa',stroke='none',r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const t=(x,y,s,c=ink,size=16)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="600" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}">${s}</text>`;
const svg=(h,label,body)=>`<svg viewBox="0 0 360 ${h}" role="img" aria-label="${label}" direction="ltr" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const arrow=(x,y,angle=0,c=red)=>`<path transform="translate(${x} ${y}) rotate(${angle})" d="M-8 -7L7 0L-8 7Z" fill="${c}"/>`;
const earth=(x,y)=>wire(`M${x-15} ${y}h30m-25 5h20m-15 5h10`,green,2.5);
const flow=d=>wire(d,red,4)+wire(d,'#ffe3a2',2,'class="concept-flow" stroke-dasharray="4 16"');
const law='ספר חוק ותקנות החשמל · הארקות ואמצעי הגנה בפני חישמול במתח עד 1,000 וולט';
const source=(name,...lines)=>`<footer><strong>${name}</strong>${lines.map(line=>'<p>'+line+'</p>').join('')}</footer>`;
const ref=(n,part)=>source('איפה בשאלה?',`שאלון 97162 · אביב 2025 מועד א׳ · שאלה ${n}, סעיף ${part} · עמ׳ ${n+1} בשאלון.`);
const state=(label,art,note)=>({label,art,note});
const coil='M52 132V119c-19 0 -19 -17 0 -17c-19 0 -19 -17 0 -17c-19 0 -19 -17 0 -17V53';
function tnProtection(fault){
  const loop=coil+'H260V64L286 77L277 80L307 96V160H163V132H52';
  return svg(215,'מוליך משותף עד הפילר ומוליכי אפס והגנה נפרדים אחריו',
    box(13,32,80,120,'#e6effa')+t(53,22,'שנאי')+wire(coil)+wire('M28 67V118M23 67V118',muted,2)+
    box(226,32,81,128,'#f2f5f8',green)+t(267,22,'גוף מתכתי',green)+
    wire('M52 53H260V83','#874622')+t(120,44,'L',ink)+
    box(249,83,22,27,'white',ink,1)+wire('M260 110V132H52',blue)+dot(52,132,blue)+
    t(109,123,'PEN',blue)+t(194,123,'N',blue)+wire('M163 132V187M163 160H298',green)+
      dot(163,132,green)+dot(163,160,green)+earth(163,187)+t(244,180,'PE',green)+t(105,181,'פילר')+
      wire('M52 132V187',green)+earth(52,187)+
    dot(298,160,green)+
    (fault?flow(loop)+dot(307,96,red)+t(173,84,'מגע בגוף מימין',red,15)+
      arrow(177,53)+arrow(295,90,28)+arrow(52,61,-90)+
      arrow(211,160,180)+arrow(105,132,180):
      t(156,87,'פיצול בפילר',muted,15)));
}
// Keep the three loads and point B in the same positions as figure 5.
// The comparison changes the supply connection. The RCD is omitted in all
// views so the neutral and the protective conductor can be followed separately.
function identifyTT(mode){
  const tn=mode==='tn', fault=mode==='fault', accent='#9a4b00';
  const mark=(x,y,n,c)=>`<circle cx="${x}" cy="${y}" r="12" fill="${c}"/>`+t(x,y+5,n,'white',15);
  const label=tn?'דוגמה לאיפוס. מוליך ההגנה מחובר בנקודת הפיצול למוליך PEN שמגיע מהשנאי':
    fault?'הפאזה נוגעת בגוף. הזרם חוזר דרך שתי האלקטרודות והאדמה אל השנאי':
    'משמאל נקודת הכוכב מוארקת. מימין האפס מגיע לעומסים ומוליך ההגנה מגיע להארקה המקומית. אין חיבור מתכתי ביניהם';
  return svg(269,label,
    box(9,31,77,123,'#edf2f8')+t(47,21,'שנאי')+
    // The dashed outline is the enclosure, not a conductor. The solid
    // strip on the right is the metal body touched in the fault view.
    '<rect x="191" y="31" width="144" height="137" rx="5" fill="#f6faf9" stroke="#8294a4" stroke-width="1.5" stroke-dasharray="6 5"/>'+
    wire('M335 83V168',ink,5)+t(265,21,'מתקן הצרכן')+
    [302,257,212].map((x,i)=>{
      const y=46+i*23;
      return wire(`M35 ${y}H${x}V140`,muted,2)+box(44,y-5,27,10,muted,'none',1)+
        t(102,y-6,'L'+(i+1),muted,13)+box(x-8,103,16,25,'white',ink,1)+t(x+19,120,'Z'+(i+1),ink,13)+dot(x,140,blue);
    }).join('')+
    wire('M35 46V140',muted,2)+wire('M35 140H302',blue,3.5)+
    t(95,132,tn?'PEN':'N',blue,16)+dot(35,140,blue)+
    (tn?t(175,132,'N',blue,14):dot(121,140,blue)+t(121,132,'B',blue,14))+
    // In both TT views the local PE goes straight down from the body.
    // Only the TN-C-S comparison has a branch back to the PEN split.
    wire('M35 140V218',green,3.5)+
    wire('M335 168V218',green,3.5,'data-conductor="local-pe"')+
    t(270,161,'גוף מתכתי',ink,14)+t(312,198,'PE',green,14)+
    (tn?box(142,142,26,45,'#fff0c5','none',4)+
      wire('M155 140V180H335',green,3.5,'data-conductor="pen-bond"')+
      dot(155,140,green)+dot(335,180,green)+t(98,167,'חיבור לאיפוס',accent,15):'')+
    dot(335,168,green)+
    earth(35,218)+earth(335,218)+
    t(101,213,'הארקת שיטה',green,14)+t(263,213,tn?'הארקה מקומית':'הארקת יסוד',green,14)+
    (tn?'':t(101,234,'0.5 Ω',muted,15)+t(263,234,'0.5 Ω',muted,15))+
    box(7,240,346,26,'#f2e8d5')+t(180,fault?234:258,'אדמה',muted,14)+
    (fault?flow('M35 140V46H302V62L323 74L314 80L335 96V251H35V140')+
      dot(335,96,red)+arrow(154,46)+arrow(335,157,90)+arrow(117,251,180)+arrow(35,186,-90)+
      t(151,114,'מגע בגוף מימין',red,13):
      tn?'':mark(57,185,1,green)+mark(270,186,2,green)+mark(121,165,3,accent)));
}
const tt={
  at:'כך מזהים הארקת הגנה <bdi dir="ltr">TT</bdi>',answerTerm:'TT',title:'איך מזהים הארקת הגנה TT?',
  intro:'גם באיפוס יכולים להופיע שני סימני אדמה. כדי להבדיל, בדקו לאן מחובר גוף המתכת מימין.',
  states:[
    state('זיהוי TT',identifyTT('tt'),
      '<b>1. בשנאי</b> נקודת האפס מחוברת לאדמה. זו ה־T הראשונה.<br>'+
      '<b>2. במתקן</b> מוליך ההגנה הירוק (<bdi>PE</bdi>) מחבר את הגוף להארקה נפרדת משלו. זו ה־T השנייה.<br>'+
      '<b>3. איך מוודאים?</b> עקבו מנקודה <bdi>B</bdi> ימינה. האפס הכחול (<bdi>N</bdi>) מגיע לעומסים ונשאר נפרד מהירוק. הדרך מהגוף לשנאי עוברת באדמה. <b>לכן זו שיטת TT.</b>'),
    state('השוואה לאיפוס',identifyTT('tn'),
      '<b>מה השתנה?</b> כאן יש מוליך ירוק שחוזר שמאלה ומתחבר בנקודה המסומנת בצהוב למוליך <bdi>PEN</bdi>. בנקודת החיבור הוא מתפצל לאפס ולהגנה. זו דוגמה לאיפוס <bdi>TN-C-S</bdi> כמו בשאלה 1.'),
    state('הפעל תקלה',identifyTT('fault'),
      'חזרנו ל־<bdi>TT</bdi> של השאלה. נניח שהפאזה נוגעת בגוף המתכתי. עקבו אחרי האדום. הזרם מגיע לגוף, יורד להארקה הימנית, עובר באדמה להארקה השמאלית וחוזר לשנאי. כך נסגרת לולאת התקלה. החצים מראים רגע אחד לפני ניתוק.')
  ],
  after:'הקו המקווקו מסמן את גבול המתקן. הפחת הושמט כדי להבליט את החיבורים. את ההתנגדות בודקים אחרי הזיהוי.',
  book:source('איפה רואים את זה בספר?',
    '<b>עמ׳ 152, איור 2</b> מציג הארקת הגנה TT. להשוואה, בעמ׳ 151 באיור 1 רואים את החיבור באיפוס. תקנה <bdi>2(ב)</bdi> בעמ׳ 118 מפנה לשני האיורים בתוספת.',
    'ההגדרות בתקנה 1, איפוס בעמ׳ 112 והארקת הגנה בעמ׳ 113.',
    '<b>לסעיף א׳ פותחים בעמ׳ 141.</b> לפי תקנה <bdi>49(1)</bdi> בודקים רק את האלקטרודה של המתקן, מימין. מתקבל <bdi dir="ltr">0.5 Ω &lt; 5 Ω</bdi>. התנאי הזה מתקיים.',
    'תקנה <bdi>49(2)</bdi> דורשת בדיקה נוספת לפי תקנה 42 בעמ׳ 137–138. עכבת הלולאה צריכה לאפשר למבטח לנתק בזמן הנדרש. ערך האלקטרודה לבדו אינו מספיק לבדיקה הזו.',
    '<small>'+law+' · עמודי הדפוס.</small>')
};
const tn={
  at:'זו שיטת איפוס <bdi dir="ltr">TN-C-S</bdi>',answerTerm:'TN-C-S',title:'איך מזהים איפוס TN-C-S?',
  intro:'בסעיף ג׳ חפשו את המילים ״בוצע חיבור״. פס ההארקות מחובר למוליך PEN של הרשת. לכן יש דרך מתכתית מגוף המכשיר עד נקודת האפס של השנאי. כך מזהים איפוס.',
  states:[state('מצב רגיל',tnProtection(false),'עד ארון החלוקה (הפילר) יש מוליך משותף לאפס ולהגנה. זו האות C. בהנחה שמהפילר לבית הם נפרדים, כמו בשרטוט, מתקבלת האות S. לכן הסימון הוא <bdi>TN-C-S</bdi>.'),
    state('הפעל תקלה',tnProtection(true),'במגע פאזה בגוף, מסלול החזרה העיקרי עובר במוליך ההגנה אל הפילר ומשם במוליך PEN לשנאי. החצים מראים רגע אחד לפני הניתוק.')],
  book:source(law,'עמ׳ 151, איור 1 בתוספת לתקנה <bdi>2(ב)</bdi>. עקבו אחרי החיבור בין פס ההארקה למוליך PEN. בעמ׳ 152, איור 2, רואים את ההארקה הנפרדת בשיטת TT.','פרק ז׳, סימן א׳. תקנה 36 בעמ׳ 135 עוסקת באיפוס, תקנה 40 בעמ׳ 136–137 בחיבור מוליך PEN ותקנה 42 בעמ׳ 137–138 בעכבת הלולאה.')
};
function ring(leak,broken=!leak){
  return svg(207,'כל שלוש הפאזות והאפס עוברים בטבעת. מוליך ההגנה עובר מחוץ לה',
    box(264,14,82,145,'#eef3f8',green)+t(leak?298:305,101,'צרכנים',ink,15)+
    '<ellipse cx="192" cy="87" rx="28" ry="74" fill="#e6effa" stroke="#205ca3" stroke-width="5"/>'+
    ['L1','L2','L3','N'].map((s,i)=>t(24,46+i*31,s)+wire(i===3&&broken?'M46 134H83M101 134H264':`M46 ${41+i*31}H264`,i===3?blue:ink)).join('')+
    wire('M304 159V183H83',green)+earth(83,183)+t(240,177,'PE',green)+
    (leak?flow('M46 41H329V159H304V183H83')+arrow(137,41)+arrow(175,183,180)+t(83,164,'זליגה',red):
      broken?dot(83,134,blue)+dot(101,134,blue)+t(92,159,'נתק באפס בנקודה B',red,14):''));
}
const rcd={
  at:'מזהים את מפסק המגן',title:'למה הפחת לא מנתק כשנקרע האפס?',
  intro:'הטבעת מודדת את סכום הזרמים שעוברים דרכה באותו רגע. אם כל מה שיוצא חוזר דרך הטבעת, הסכום אפס.',
  states:[state('נתק באפס',ring(false),'בסעיף ה׳ האפס מנותק בנקודה B. הזרם יכול לחזור דרך פאזות אחרות. בהיעדר זליגה הפחת לא יזהה הפרש, גם אם המתח על העומסים השתנה.'),
    state('דוגמת זליגה',ring(true),'כאן האפס שלם ונוספה תקלה אחרת. חלק מהזרם חוזר דרך ההארקה מחוץ לטבעת. הפחת מנתק כשההפרש מקיים את תנאי ההפעלה שלו.')],
  book:source(law,'תקנה 1, עמ׳ 116, בהגדרה ״מפסק מגן״. בשאלה 5 סימן הטבעת מקיף את ארבעת המוליכים.')
};
function reactor(on,before='38.50 kA'){
  return svg(166,'קצר בנקודה B בענף השנאי הראשון כאשר מפסק הקישור פתוח',
    box(9,33,79,62)+t(48,59,'שנאי')+t(48,80,'TR1')+
    wire('M88 64H144M216 64H307V78')+
    (on?wire('M144 64'+ 'a9 12 0 0 1 18 0'.repeat(4),green,3.5)+t(180,31,'משרן',green):wire('M144 64H216'))+
    arrow(114,64,0,ink)+dot(307,64,red)+t(308,43,'B')+wire('M307 78L299 94H312L301 111',red,4)+t(231,99,'קצר תלת־מופעי',red,15)+
    t(158,141,on?'15 kA':before,blue,24));
}
const reactorHelp={
  at:'משרן אידאלי',title:'איך משרן מגביל את זרם הקצר?',
  intro:'מפסק הקישור פתוח. כל הזרם לקצר בנקודה B עובר בענף של שנאי 1. כשמוסיפים בו משרן בטור, העכבה גדלה.',
  states:[state('לפני ההוספה',reactor(false),'במתח הנקוב מתקבל זרם קצר אפקטיבי של כ־38.50 קילו־אמפר.'),
    state('הוסף משרן',reactor(true),'באותו מתח, עכבה גדולה יותר נותנת זרם קטן יותר. כדי להגיע ליעד מוסיפים רק את ההיגב שחסר, כ־<bdi>9.402 mΩ</bdi> לכל פאזה.')],book:ref(2,'ג׳')
};
function capacitor(on){
  return svg(201,'הרשת מימין מזינה את הקטע עד C. מפסק סוללת הקבלים '+(on?'סגור':'פתוח'),
    t(303,29,'D')+t(139,29,'C')+t(35,29,'B')+wire('M34 51H303')+dot(139,51)+dot(303,51)+dot(34,51)+
    wire('M139 51V91M139 114V130',green)+box(24,130,138,49,'#e8f6ef',green,5)+
    wire(on?'M139 91V114':'M139 91L156 109',green)+dot(139,91,green)+dot(139,114,green)+t(95,106,'SW2',ink,14)+t(93,160,'סוללת קבלים',green,16)+
    wire(on?'M272 69H222':'M272 69H167',blue,4)+arrow(on?222:167,69,180,blue)+
    t(249,95,'זרם היגבי מהרשת',blue,14)+t(256,147,'המתח בנקודה C')+t(256,174,on?'410 V':'408.94 V',green,21));
}
const cap={
  at:'הקבלים מקטינים רק את הרכיב ההיגבי שמגיע מהרשת',title:'איך הקבלים מעלים את המתח?',
  intro:'הרשת מזינה את הצרכנים מימין, בנקודה D. החץ הכחול מראה כמה זרם היגבי צריך להגיע מהרשת דרך הקטע שבין D ל־C.',
  states:[state('בלי קבלים',capacitor(false),'כל הזרם ההיגבי הנדרש בנקודה C ובהמשך הקו מגיע מהרשת. המתח ב־C נמוך מהיעד.'),
    state('חבר קבלים',capacitor(true),'הקבלים מספקים חלק מההספק ההיגבי במקום. מפל המתח בקטע קטן ובחישוב של השאלה המתח עולה בכ־1.06 וולט.')],book:ref(3,'ב׳')
};
const demand={
  at:'ובמקדם ההתלכדות',title:'מה אומר מקדם התלכדות של 0.75?',
  intro:'במפעל מותקנים ארבעה מנועים של 100 קילוואט כל אחד. המקדם אומר איזה חלק מההספק הכולל מביאים בחשבון כשמתכננים את ההזנה.',
  states:[state('הספק מותקן',bars(400),'סך ההספק המותקן של המנועים הוא 400 קילוואט.'),
    state('ביקוש לתכנון',bars(300),'מחשבים <bdi>400 × 0.75 = 300 kW</bdi>. זהו אומדן לביקוש המשותף. גם ארבעה מנועים בעומס חלקי יכולים לצרוך יחד 300 קילוואט.')],book:ref(4,'א׳')
};
function bars(p){
  return svg(144,'החלק הצבוע מתוך ארבע מאות קילוואט',t(180,34,p+' kW',green,23)+box(20,56,320,34,'#dfe8f2')+box(20,56,p*.8,34,'#087763')+
    [0,100,200,300,400].map(v=>t(20+v*.8,118,String(v),muted,14)).join(''));
}
function short(body){
  return svg(210,body?'פאזה נוגעת בגוף השנאי והזרם עובר בהארקה':'שלוש הפאזות מקוצרות זו לזו',
    box(212,20,116,132,'#eef3f8',green)+t(269,46,'שנאי')+
    [0,1,2].map(i=>t(27,64+34*i,'L'+(i+1))+wire(`M50 ${59+34*i}H240`)+dot(240,59+34*i)).join('')+
    wire('M294 152V183',green)+earth(294,183)+
    (body?flow('M50 59H272L294 152V183')+dot(294,152,red)+arrow(153,59)+t(136,177,'זרם במוליך ההארקה',red):
      wire('M149 59V127',red,5)+[59,93,127].map(y=>dot(149,y,red)).join('')+t(126,177,'קצר תלת־מופעי',red)));
}
const thermal={
  at:'מפרידים בין זרם קצר ברשת לזרם בגוף השנאי',title:'איזה זרם מחמם את מוליך ההארקה?',
  intro:'בסעיף ג׳ בודקים אם המוליך שעל גוף השנאי יכול לשאת את החימום במשך חצי השנייה עד הניתוק.',
  states:[state('קצר בין הפאזות',short(false),'מהספק הקצר של הרשת אפשר לחשב את זרם הקצר התלת־מופעי.'),
    state('קצר לגוף',short(true),'כאן מעניין הזרם שעובר במוליך ההארקה. הוא תלוי גם במסלול החזרה למקור. חסרים נתונים לחישוב ודאי, ולכן השימוש בזרם הקצר התלת־מופעי בפתרון הוא הנחה בלבד.')],book:ref(6,'ג׳')
};
function isolated(fault,phase=1){
  const start=phase===2?180:40;
  return svg(227,'משולש מתחי הפאזות נשאר קבוע. נקודת הייחוס לאדמה עוברת אל הפאזה התקולה',
    wire('M40 52H180L110 173Z')+dot(40,52)+dot(180,52)+dot(110,173)+
    t(40,33,'L1')+t(180,33,'L2')+t(74,178,'L3')+
    wire(`M${start} 52L110 ${fault?173:92}`,blue,4)+dot(110,92,muted)+t(phase===2?91:128,96,'N',muted)+
    '<circle cx="110" cy="'+(fault?173:92)+'" r="10" stroke="'+green+'" stroke-width="3" fill="none"/>'+t(122,211,'העיגול מסמן את מתח האדמה',green,14)+
    t(278,74,'בין פאזה לאדמה',ink,14)+t(278,108,fault?'L1   20 kV':'L1   11.55 kV',phase===1?blue:ink,15)+
    t(278,135,fault?'L2   20 kV':'L2   11.55 kV',phase===2?blue:ink,15)+t(278,162,fault?'L3   0 kV':'L3   11.55 kV',ink,15));
}
const floating={
  at:'נקודת כוכב מבודדת',title:'למה המתח לאדמה עולה בפאזות התקינות?',
  intro:'שלושת הקודקודים מייצגים את מתחי הפאזות. הכחול מראה את המתח של L1 ביחס לאדמה. העיגול הירוק מסמן את נקודת הייחוס של האדמה.',
  states:[state('מצב תקין',isolated(false),'ברשת הסימטרית מתח האדמה נמצא במרכז המשולש. המתח מכל פאזה לאדמה הוא <bdi dir="ltr">20 ÷ √3 ≈ 11.55 kV</bdi>.'),
    state('קצר לאדמה ב־L3',isolated(true),'L3 כעת במתח האדמה. לכן המתח מ־L1 לאדמה שווה למתח בין L1 ל־L3, כלומר 20 קילו־וולט. המתח בין הפאזות נשאר קבוע.')],
  book:ref(7,'ב׳')+'<p>זו רשת של 20 קילו־וולט. תקנות ההארקה למתח עד 1,000 וולט אינן המקור לחישוב הזה.</p>'
};
const depth={
  at:'עומק <strong>הצינור</strong>',title:'מאיפה מודדים את עומק הצינור?',
  intro:'מודדים מפני השטח הסופיים עד החלק העליון של הצינור. בנתוני השאלה הכבל במתח נמוך, בתוואי מרוצף או מכוסה אספלט מחוץ לכביש.',
  states:[state('חתך בקרקע',svg(222,'ראש הצינור בעומק מזערי של ארבעים סנטימטר מתחת לפני הקרקע',
    box(6,41,348,176,'#f4ead6')+box(6,41,348,14,'#65778a','none',1)+t(241,28,'פני הריצוף')+
    '<circle cx="243" cy="178" r="32" fill="white" stroke="#17334f" stroke-width="4"/><circle cx="243" cy="180" r="14" fill="#205ca3"/>'+
    wire('M95 41V144H243',green)+arrow(95,49,-90,green)+arrow(95,136,90,green)+
    t(189,97,'לפחות 40 ס״מ',green,18)+t(263,133,'ראש הצינור')+t(152,183,'צינור וכבל')),
    'אם התוואי עובר מתחת לכביש, בוחרים את החלופה המתאימה לכביש בתקנה.')],
  book:source('ספר חוק ותקנות החשמל · התקנת מובלים והתיול שבהם במתח שאינו עולה על מתח נמוך','פרק ה׳, תקנה 34, עמ׳ 230. בסעיף קטן (א) בוחרים בפסקה (1) ובחלופה (א). ההמשך בעמ׳ 231. תקנה 35 באותו עמוד עוסקת בנפרד בעומק סרט האזהרה.')
};
function solar(on){
  return svg(170,'חלוקת ההספק הפעיל בין הרשת למערכת הסולארית',
    t(180,26,'הצריכה נשארת 230 קילוואט')+box(19,51,322,39,blue,'none',3)+
    (on?box(187,51,154,39,green,'none',2)+t(103,76,'120 kW','#fff')+t(264,76,'110 kW','#fff')+t(103,118,'רשת',blue)+t(264,118,'ייצור מקומי',green):
      t(180,76,'230 kW','#fff')+t(180,118,'הכול מהרשת',blue))+
    t(180,151,on?'cos φ ≈ 0.775':'cos φ = 0.92',ink,19));
}
const pv={
  at:'מה נשאר לרשת לספק?',title:'למה מקדם ההספק של הרשת דווקא יורד?',
  intro:'בשעות <bdi>06:00–16:00</bdi> הצרכנים צריכים אותו הספק בשני המצבים. בודקים מה הרשת מספקת בלי סוללת הקבלים.',
  states:[state('בלי ייצור',solar(false),'הרשת מספקת את כל ההספק הפעיל ואת כל ההספק ההיגבי.'),
    state('עם ייצור סולארי',solar(true),'הממיר מספק רק הספק פעיל. נשארו לרשת 120 קילוואט וכל ההספק ההיגבי. חלקו היחסי של ההספק ההיגבי גדל ולכן מקדם ההספק מצד הרשת יורד.')],book:ref(9,'ה׳')
};
export const concepts = new Map([[1,[tn]],[2,[reactorHelp]],[3,[cap]],[4,[demand]],[5,[tt,rcd]],[6,[thermal]],[7,[floating]],[8,[depth]],[9,[pv]]]
  .map(([number,items])=>['2025-spring-a-reform-'+number,items]));

// The two spring A papers share some figures. Keep the wiring in one place.
// Each paper supplies its own anchors, numerical examples and exam references.
export {tn,tt,rcd,ring,depth,cap,thermal,reactor,bars,isolated,source,state,
  svg,box,t,wire,dot,arrow,ink,blue,green,muted};

import {ink,white,blue,box,line,t,dot,focus,at,windowArt} from './workshop-svg.mjs';
import {explorer,drawingSave,libraryPicker} from './workshop-windows.mjs?v=class4';

export const classroomGuides=[
 ['class-library','Blocks · Open Block Libraries','פתיחת ספריית המכוניות והצבת בלוק','shared','library-car','Blocks › Libraries › Open Block Libraries','מאתרים קובץ בספרייה משותפת, בוחרים אותו בחלונית הבלוקים ומציבים בשרטוט.', ['car003s','BLOCKS','Open Block Libraries'],[
  ['פותחים את הספריות','בחלונית Blocks בצד ימין עברו ל־Libraries ולחצו על סמל התיקייה Open Block Libraries.'],
  ['נכנסים ל־BLOCKS','בחלון הבחירה נווטו לתיקיית הקורס בכונן Y. לחצו פעמיים על BLOCKS.',null,'double-left'],
  ['נכנסים לתיקיית המכוניות','פתחו את תיקיית המכוניות בתוך ספריית הבלוקים. שמה בחלון הבחירה הוא Cars.',null,'double-left'],
  ['פותחים את הקובץ','בחרו את car003s.dwg ולחצו Open. כעת מופיעה תמונת המכונית בחלונית Blocks.'],
  ['בוחרים את הבלוק','לחצו על תמונת המכונית בחלונית. הזיזו את העכבר אל שטח השרטוט.'],
  ['קובעים נקודת הכנסה','כשהפקודה מבקשת נקודת הכנסה, לחצו במקום הרצוי ב־Model.'],
  ['בודקים את המופע','המכונית מוצבת בשרטוט. לחצו Esc לסיום ובדקו את מיקום הגלגלים לפני תרגיל המתיחה.','Esc']
 ],'הציבו מכונית פעם אחת מתוך הספרייה ופעם נוספת מתוך השרטוט הנוכחי.','Open טוען את הספרייה. הלחיצה בתוך השרטוט קובעת את מיקום המופע.','בחרתם קובץ והשרטוט עוד ריק? לחצו על תמונת הבלוק בחלונית ואז על נקודת ההכנסה במודל.'],
 ['class-template','Open Template · Save As','פתיחת הטמפלט ושמירת עותק אישי','shared','class-start','This PC › Shared (Y:) › AutoCAD › Save Drawing As','פותחים את טמפלט החשמל של הכיתה ושומרים שרטוט אישי בכונן Z.', ['טמפלט חשמל','SAVEAS','פתיחת תבנית'],[
  ['נכנסים למחשב','בשולחן העבודה לחצו פעמיים על This PC.',null,'double-left'],
  ['בוחרים כונן מקור','ב־Network locations לחצו פעמיים על Shared (Y:).',null,'double-left'],
  ['פותחים את תיקיית הקורס','לחצו פעמיים על התיקייה שקיבלתם בכיתה. בהדמיה היא נקראת תיקיית הקורס.',null,'double-left'],
  ['פותחים את טמפלט חשמל','חפשו את השם טמפלט חשמל ובדקו שבעמודת Type מופיע DWG File. פתחו אותו בלחיצה כפולה.',null,'double-left'],
  ['שומרים עותק אישי','ב־AutoCAD הפעילו Save As. אפשר להקליד SAVEAS ולאשר ב־Enter.','SAVEAS Enter'],
  ['בודקים את היעד','בחלון Save Drawing As בחרו בכונן Privte (Z:). לחצו בשדה File name כדי להחליף את שם התבנית.'],
  ['נותנים שם לשרטוט','הקלידו שם שתזהו. כאן השתמשנו בשם התרגול תרגיל-04. ודאו שסוג הקובץ הוא AutoCAD 2018 Drawing (*.dwg).'],
  ['שומרים','לחצו Save. שם המסמך בכותרת ישתנה לשם שבחרתם.'],
  ['בודקים לפני שמציירים','בדקו בכותרת שפתוח העותק האישי. מעכשיו Ctrl+S מעדכן אותו.']
 ],'פתחו את הטמפלט והכינו עותק אישי בשם חדש.','כשסיומות מוסתרות עמודת Type עוזרת להבדיל בין תיקייה לשרטוט.','לא מוצאים את הקובץ? ודאו שאתם בכונן המשותף ובתיקיית הקורס.'],
 ['class-label','Quick Properties · Text','שינוי כיתוב וגובה של סימון מעגל','edit','files','Model › Quick Properties › Text','מזהים את שורת הטקסט ומשנים בנפרד את התוכן והגובה שלה.', ['Ck1','Ck2','גובה סימון מעגל'],[
  ['בוחרים את הטקסט','כאשר Quick Properties מופעל, לחצו על הכיתוב Ck1 ליד הקו.'],
  ['מזהים את סוג האובייקט','בדקו שבראש החלונית מופיע Text. בשדה Contents מוצג Ck1 ובשדה Layer מופיע TEXT.'],
  ['מחליפים את הסימון','לחצו על Contents. בתרגול שנו את הספרה האחרונה כך שיתקבל Ck2 ואשרו ב־Enter.','Enter'],
  ['משנים גובה','לחצו על Height והחליפו את 12.5 בערך 13.5. אלה יחידות שרטוט של הדוגמה. אשרו ב־Enter.','Enter'],
  ['בודקים כיוון ותוצאה','Rotation נשאר 0 והכיתוב אופקי. לחצו Esc ובדקו את הגודל ביחס לסמל.','Esc']
 ],'צרו שני סימוני מעגלים ותנו להם גובה שווה.','הערך Height מתייחס לגובה האותיות ביחידות השרטוט.','מופיע סוג אובייקט אחר? נקו את הבחירה ובחרו את האותיות עצמן.'],
 ['class-hatch','Hatch · Pick Internal Point','בחירת תחום מילוי בין צורות חופפות','hatch','fill','Home › Hatch › Pick Points','משווים בין לחיצה בתוך צורה לבין לחיצה באזור החיתוך של שתי צורות.', ['מילוי חפיפה','Pick internal point','אזור החיתוך'],[
  ['מזהים את הגבולות','עקבו אחר המלבן, המעגל והמשולש. מימין שימו לב לחפיפה בין המשושה למשולש.'],
  ['מתחילים מילוי','הפעילו Hatch. בחרו Solid, צבע ירוק במילוי ו־Pick Points.'],
  ['לוחצים בחלק של המלבן','לחצו בתוך המלבן, מחוץ למעגל ולמשולש. הצבע מגיע רק עד הגבולות שמקיפים את הנקודה.'],
  ['בוחרים תא נוסף','סיימו את המילוי הראשון. פתחו Hatch חדש בצבע אדום ולחצו בחלק של המעגל שמחוץ למלבן ולמשולש.'],
  ['ממלאים את החיתוך','באותו צבע לחצו בתוך השטח המשותף למשושה ולמשולש שבצד ימין. שימו לב מה נשאר ריק סביבו.'],
  ['בודקים את התוצאה','אשרו וסגרו את Hatch Creation. הגדילו את המפגש בין הגבולות ובדקו את שלושת האזורים.','Enter']
 ],'נסו לחזות איזה שטח יתמלא משני צדי אותו קו.','צוירו אותן צורות לאורך ההדמיה. רק נקודת הבחירה והצבע השתנו.','אם השטח כולו מתמלא, התקרבו לקווי הגבול ובדקו שיש תחום סגור סביב הנקודה.']
];

function textPanel(i){
 const values=[['Layer','TEXT'],['Contents',i>=2?'Ck2':'Ck1'],['Style','3'],['Height',i>=3?'13.5':'12.5'],['Rotation','0']];
 const current=[null,0,1,3][i];
 let body=box(0,0,268,187,'#414955','#747b84')+t(13,24,'Text',white,15)+t(235,24,'×',white,15);
 values.forEach(([label,value],j)=>{
  const y=38+28*j;
  body+=box(6,y,256,27,'#363e49','#535d6a')+t(14,y+19,label,white,14)+t(143,y+19,value,white,14);
  if(j===current)body+=focus(135,y+1,121,25);
 });
 return windowArt(268,187,body,[165,52+28*current],'properties',[0,Math.min(96,Math.max(0,18+28*current)),268,88]);
}

function overlap(i){
 const circle='M252 166a66 66 0 1 0 -132 0a66 66 0 1 0 132 0';
 const triangle='M166 175L245 315H87Z',right='M534 229L717 88L686 317Z',hex='M469 129H564L612 205L564 281H469L423 205Z';
 let body='<defs><mask id="class-rect-cut"><rect x="0" y="0" width="760" height="390" fill="white"/>'+line(circle,'black',0,'black')+line(triangle,'black',0,'black')+'</mask><mask id="class-circle-cut"><rect x="0" y="0" width="760" height="390" fill="white"/>'+box(216,86,157,101,'black','none')+line(triangle,'black',0,'black')+'</mask><clipPath id="class-hex">'+line(hex)+'</clipPath></defs>';
 if(i>=2)body+=box(216,86,157,101,'#28b658','none','mask="url(#class-rect-cut)"');
 if(i>=3)body+='<g mask="url(#class-circle-cut)">'+line(circle,'none',0,'#e34a49')+'</g>';
 if(i>=4)body+='<g clip-path="url(#class-hex)">'+line(right,'none',0,'#e34a49')+'</g>';
 return body+box(216,86,157,101,'none',white)+line(triangle)+line(circle)+line(right)+line(hex);
}

export function classroomFrame(id,i,f){
 const w=f.workshop;
 f.documentName='תרגיל-04';
 if(id==='class-template'){
  f.documentName=i===8?'תרגיל-04':'טמפלט חשמל';
  if(i<4)w.overlay=explorer(i,3);
  else if(i>=5&&i<=7)w.overlay=drawingSave(i);
  if(i===4)f.prompt='Command: SAVEAS';
  w.body=line('M65 324h58m-53 4v-58','#c5cbd2',1)+t(127,326,'X',white,12)+t(70,264,'Y',white,12);
  return null;
 }
 if(id==='class-library'){
  const car=line('M18 113L21 96L53 88L86 61Q94 56 113 57L165 60L195 83L231 89L242 99L243 114H219M178 115H87M46 114H18',white,2)+line('M62 86L91 65H115V85ZM121 65L162 67L183 85H121Z',white,1)+dot(66,112,15)+dot(199,112,15)+dot(66,112,8)+dot(199,112,8);
  const palette=box(492,8,258,359,'#353c45','#596573')+t(503,31,'Blocks',white,17)+t(505,59,'Current Drawing    Recent    Libraries',white,13)+line('M666 64H738','#5ba5e4',2)+box(501,76,235,30,'#424b57')+t(509,97,'Open Block Libraries…',white,15);
  w.body=palette;
  if(i>=4)w.body+=box(511,117,138,110,'#252a32','#788593')+at(516,111,car,.52)+t(523,215,'car003s.dwg',white,14);
  if(i>=5)w.body+=at(106,110,car,1.3);
  if(i>=1&&i<=3)w.overlay=libraryPicker(i);
  if(i===5)f.prompt='INSERT Specify insertion point:';
  return ({0:[626,91],4:[570,168],5:[129,259]})[i];
 }
 if(id==='class-label'){
  const label=i>=2?'Ck2':'Ck1';
  const circuit=line('M155 45V82M155 112L127 156M134 137L177 154M155 155V249M155 263V325','#51b8bf',1.8)+dot(155,97,14,'#51b8bf')+dot(155,256,7,'#51b8bf')+line('M161 152H241','#51b8bf',1.5)+box(242,125,130,50,'none','#51b8bf')+t(262,161,label,'#d36d78',i>=3?29:26)+t(249,214,'ABB','#d36d78',27)+t(255,248,'A16','#d36d78',27);
  w.body=circuit;
  if(i>0&&i<4)w.overlay=textPanel(i);
  return i===0?[292,152]:null;
 }
 w.body=overlap(i);
 if(i>0&&i<5){f.tab='Hatch Creation';f.prompt='HATCH Pick internal point or [Select objects/Settings]:'}
 if(i===1){f.tool='Pick Points';f.target='tool'}
 return [null,null,[320,140],[165,142],[566,218],null][i];
}

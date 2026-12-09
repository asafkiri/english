// The written steps and playhead use the same frames. Supplementary drills
// explicitly identify the model assumptions and the operation to verify.
import {thirdLesson} from './third-lesson.mjs';
const link=(n,id,t)=>['technical-drawing/'+n+'/'+id,'שיעור '+n+' · '+t];
const snaps=link(1,'osnap-settings','ההצמדות שסומנו בהגדרות');
const snapSource=['https://help.autodesk.com/cloudhelp/2021/ENU/AutoCAD-Core/files/GUID-8F5E5431-9EFB-414E-BC6D-2C65EFB2DAC3.htm','Autodesk · Object Snaps'];
const idle='Command:',first='Specify first point:',next='Specify next point or [Undo]:';
const tap=(r,p,title,why,prompt,extra={})=>{r.state.prompt=prompt;r.click(p,title,why,extra)};
const panel=(r,title,rows,active,label,detail,extra={})=>r.frame(label,detail,{panel:{title,rows,active},target:'panel',mouse:'left',...extra});
const option=(r,word,title,detail,prompt,extra={})=>{
  r.frame(title,detail,{mouse:'left',target:'prompt',option:word,nextPrompt:prompt,...extra});r.state.prompt=prompt;
};
const temp=(r,name,p)=>{
  r.frame('פותחים הצמדה לנקודה אחת','כשהתוכנה מבקשת נקודה מחזיקים Shift ולוחצים לחיצה ימנית בשטח השרטוט. מרפים ובוחרים בתפריט.',{point:p,popup:'from',keys:'Shift',mouse:'right'});
  r.frame('בוחרים '+name,'לוחצים על השורה המסומנת. הבחירה תקפה לנקודה הבאה בלבד. לאחר מכן חוזרים להצמדות הרגילות.',{popup:'from',choice:name,mouse:'left',point:p});
};
export function classGuides({builder,line,rectangle,view}){
  const pages=[];
  function add(data,run){
    const {camera=view(50,32,174),tip,trouble,...page}=data;
    function make(){
      const r=builder(page.name+' · '+page.he,page.id,camera);
      run(r);return r;
    }
    pages.push({...page,tips:[tip],trouble:[trouble],make,get steps(){
      const f=make().frames;
      return f.map((x,i)=>{
        const before=f[i-1]?.nextPrompt||f[i-1]?.prompt;
        return [before&&before!==idle&&!x.panel?before:'',x.title+' · '+x.detail];
      });
    }});
  }
  add({id:'align',name:'Align',he:'יישור וסיבוב חלון לפי שני זוגות נקודות',group:'modify',icon:'class-align',path:'Home › Modify ▾ › Align',keys:'AL',
    aliases:['יישור חלון','להצמיד חלון לפתח','שני זוגות נקודות','התאמת כיוון','יישור דלת','יישור לפי נקודות'],
    does:'מציבים פריט ומסובבים אותו בפעולה אחת. כאן חלון אופקי באורך 150 ובעומק 20 נכנס לפתח אנכי באותו אורך.',
    tip:'לוחצים לסירוגין על הפריט ועל היעד. הזוג הראשון קובע מיקום והשני כיוון. בהקלטה הפעילו את אותה פקודה בהקלדת AL. זמינות הכפתור תלויה בגרסה.',
    trouble:'החלון פונה החוצה? בדקו את סדר הקצוות ואת הצד שבחרתם. אם גם העומק השתנה, בטלו ובחרו No בשאלת שינוי הגודל.',
    practice:'שרטטו מלבן אופקי 150 על 20 וקו אנכי באורך 150. הצמידו את הצלע התחתונה לקו, משמאל למטה ומימין למעלה. מדדו גם את העומק.',
    lessons:[link(3,'align-window','ארבע הנקודות על החלון ובקיר'),link(3,'opening-map','פתח 4 בתוכנית')],
    sources:[['https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-3DFE78F4-2F83-4DBD-A404-039C1F094D4B.htm','Autodesk · התאמת כיוון']]},r=>{
    r.frames.push(...thirdLesson('align-window',{useRibbon:true}).frames);
  });
  add({id:'line-undo',name:'Line · Undo / Close',he:'תיקון קטע וסגירת צורה תוך כדי שרטוט',group:'draw',icon:'cad-line',path:'Home › Draw › Line',keys:'L',
    aliases:['ביטול קו אחרון','סגירת צורה','חזרה לנקודת ההתחלה','Undo','Close','טעיתי באורך'],
    does:'מתקנים קטע שגוי בזמן ש־Line עדיין פעילה ומחברים את הקצה בחזרה לנקודת ההתחלה של אותו רצף.',
    tip:'אפשר ללחוץ על האפשרויות בשורת הפקודה. אפשר גם להקליד U או C כשמוצגת האפשרות המתאימה ולאשר ב־Enter.',
    trouble:'סגרתם לנקודה אחרת? אם סיימתם את Line והפעלתם מחדש, Close חוזרת רק לתחילת הרצף החדש. כדי לחזור לנקודה ישנה השתמשו בהצמדת Endpoint.',
    practice:'שרטטו ימינה 80 ולמעלה 20. בטלו רק את העלייה, החליפו אותה ב־40 וסגרו את המשולש.',
    lessons:[link(1,'class-notch','מתי התחלה חדשה משנה את Close'),link(1,'keys','ביטול לעומת יציאה')]},r=>{
    const A=[10,10],B=[90,10],C=[90,50],q='Specify next point or [Close/Undo]:';
    r.state.ortho=true;
    r.frame('מתקנים צלע אחת','Ortho פעיל. נבנה משולש ונתקן במכוון את אורך הצלע השנייה.');
    r.pick('Line','Draw','לוחצים על סמל הקטע.',first);
    tap(r,A,'בוחרים התחלה','זוכרים את הפינה הזאת. לכאן תחזור אפשרות הסגירה.',next);
    function edge(a,b,n,why,prompt){
      r.type(n,'מכוונים '+(a===A?'ימינה':'למעלה')+' ומקלידים '+n,why,()=>{
        r.state.prompt=prompt;return {title:'מאשרים ב־Enter',note:why,extra:{recent:[r.put(line(a,b),a===A?'base':'side')]}};
      },{point:b,preview:[line(a,b)]});
    }
    edge(A,B,80,'הבסיס נשאר באורך 80 לאורך כל התרגיל.',next);
    edge(B,[90,30],20,'זו הטעות שנרצה לתקן. עדיין נשארים בתוך Line.',q);
    r.drawing.delete('side');
    option(r,'Undo','לוחצים על Undo','רק הקו האנכי נעלם. הקצה הפעיל חזר לימין הבסיס. אפשר להמשיך מיד מאותה נקודה.',next,{point:B});
    edge(B,C,40,'כעת הגובה המתוקן הוא 40.',q);
    const k=r.put(line(C,A));option(r,'Close','לוחצים על Close','נוסף אלכסון עד נקודת ההתחלה והפקודה מסתיימת. שלוש הצלעות נשארות קווים נפרדים.',idle,{recent:[k]});
    r.frame('בודקים את הסגירה','יש בסיס אחד, גובה אחד ואלכסון. בשורה התחתונה מופיע Command.');
  });
  const dot=(a)=>({type:'node',a,color:'wall'}),circle=(c,r)=>({type:'circle',c,r,color:'wall'});
  const cases=[
    ['node','Node','הצמדה לנקודת שרטוט','נקודה קיימת מסוג Point, המסומנת כאן בצלב בתוך עיגול','node',[72,46],
      r=>r.put(dot([72,46])),'הסמן עובר בדיוק אל נקודת השרטוט. צורת הסימון תלויה בסגנון הנקודות בקובץ.',
      'לקצה קו בוחרים Endpoint. להצטלבות של שני קווים בוחרים Intersection.','פתחו קובץ עם נקודת Point וחברו אליה קטע פעמיים מכיוונים שונים.',snaps],
    ['perpendicular','Perpendicular','הורדת אנך אל קו','קו משופע. רוצים להגיע אליו בדרך הקצרה','perpendicular',[65,35],
      r=>r.put(line([55,55],[80,5])),'מקרבים את הסמן לקו המשופע. סימן הזווית הישרה מראה היכן יפגוש האנך את הקו.',
      'התחילו בנקודה שמחוץ לקו ורק אז בחרו Perpendicular. כיוון אנכי למסך מועיל רק כשהיעד אופקי.','הורידו אנך אל קו אלכסוני מנקודה אחרת ובדקו שהמפגש עדיין ישר.',snaps],
    ['extension','Extension','הצמדה להמשך דמיוני של קטע','קטע אופקי. רוצים לסיים מימין לו באותו גובה','extension',[99,48],
      r=>r.put(line([30,48],[72,48])),'נעים ימינה בלי ללחוץ עד שמופיע המשך מקווקו בגובה הקטע. בוחרים נקודה על ההמשך.',
      'אם נתפס הקצה עצמו, התרחקו ממנו לאורך קו ההמשך. אם כיוון אחר מפריע, בדקו את Ortho.','סיימו קו חדש מעבר לקצה של קו אופקי. ודאו שנותר רווח אמיתי בינו לבין הקטע המקורי.',snaps],
    ['tangent','Tangent','קו משיק למעגל','מעגל. רוצים שהקטע ייגע בהיקף בנקודה אחת','tangent',[70,48],
      r=>r.put(circle([82,32],20)),'מתקרבים לחלק העליון השמאלי של המעגל. מחכים לסמל של קו שנוגע במעגל. AutoCAD מחשבת את נקודת ההשקה.',
      'יש שתי אפשרויות השקה מנקודה חיצונית. אם נבחר הצד השני, נסו שוב קרוב לצד הרצוי.','מאותה נקודה חיצונית שרטטו משיק לכל צד של המעגל.',link(1,'ex-circles','השקה בתרגיל המעגלים')],
    ['insertion','Insertion','הצמדה לנקודת הבסיס של בלוק','בלוק של גלגל. נקודת הבסיס הוגדרה בתחתית הצמיג','insertion',[76,20],
      r=>r.put({type:'block',a:[76,20],parts:[circle([76,40],20),circle([76,40],9)],color:'wall'}),'מצביעים על הבלוק. הסימון עובר לבסיס שנבחר בעת הגדרתו, גם כשהוא רחוק מהסמן.',
      'אם מתקבל מרכז הגלגל, ודאו שבחרתם Insertion ושהמופע עדיין בלוק. הבסיס נקבע ב־Pick point.','חברו קו לבסיס הבלוק שיצרתם ובדקו היכן הוא נתפס.',link(3,'new-block','בחירת בסיס בגלגל הקדמי')]
  ];
  for(const [id,name,he,object,snap,b,draw,why,trouble,practice,where] of cases){
    add({id,name,he,group:'snaps',icon:'class-'+id,keys:'Shift + לחצן ימני',direct:true,path:'Object Snap › '+name,
      does:he+' בזמן שפקודה מבקשת נקודה. בתרגיל המשלים נבחר את ההצמדה לפעם אחת דרך תפריט העכבר.',
      aliases:[he.replace('הצמדה ל',''),...(id==='perpendicular'?['מאונך','ניצב','אנך לקו']:[])],lessons:[where],supplement:true,sources:[snapSource],
      tip:'אם ההצמדה כבר פעילה בקביעות ומופיע הסמל המתאים, אפשר ללחוץ ישירות על הנקודה.',trouble,practice},r=>{
      const a=id==='perpendicular'?[15,10]:id==='tangent'?[22,12]:[12,8];
      draw(r);r.put(line([a[0]-9,a[1]],a));
      r.frame('מזהים את נקודת היעד','בשרטוט יש '+object+'. נתחיל בקצה הימני של הקו הקצר משמאל. Ortho כבוי.');
      r.pick('Line','Draw','בוחרים את סמל הקו.',first);
      tap(r,a,'לוחצים על קצה הקו הקצר','ממתינים לריבוע של Endpoint. כעת התוכנה מבקשת את קצהו השני של הקו החדש.',next,{snap:true});
      temp(r,name,[38,25]);
      if(id==='extension')r.frame('מרחפים על הקצה הימני','עוצרים מעל הקצה בלי ללחוץ כדי שהתוכנה תזהה איזה קטע להמשיך.',{point:[72,48],snap:true});
      const guide=id==='extension'?{guide:line([72,48],b)}:{};
      r.frame('מחפשים את הסימון של '+name,why,{point:b,snap,preview:[line(a,b)],...guide});
      tap(r,b,'לוחצים כשהסימון מופיע','הנקודה נקלטה. רק עכשיו הקטע קבוע בשרטוט.',next,{snap,recent:[r.put(line(a,b))]});
      r.end('Enter','מסיימים ב־Enter',id==='extension'?'קו ההמשך נעלם. הקטע האופקי המקורי נשאר באורכו.':'נוסף קטע אחד. אם מתחילים עוד קו, אפשר לבחור הצמדה אחרת.');
    });
  }
  add({id:'remove-selection',name:'Shift + Select',he:'הוצאת פריט מבחירה מרובה',group:'basics',icon:'class-remove',keys:'Shift + לחיצה',direct:true,path:'Select objects',supplement:true,
    aliases:['ביטול בחירה של אחד','הורדה מהבחירה','בחרתי בטעות','להוציא מהבחירה'],
    does:'שומרים את שאר הבחירה ומוציאים ממנה פריט אחד לפני אישור הפעולה.',
    tip:'בבחירה רגילה, כשהוספת פריטים נעשית בלחיצה, מחזיקים Shift כדי להסיר. בזמן בקשת נקודה יש ל־Shift תפקידים אחרים.',
    trouble:'כל הבחירה נעלמה? ייתכן שלחצתם Esc. בחרו שוב ובדקו את ההדגשה לפני Enter.',
    practice:'סמנו שלושה פריטים למחיקה, הוציאו אחד ואשרו. החזירו את המחוקים בעזרת Ctrl+Z.',
    lessons:[link(1,'selection','שני כיווני הבחירה')],sources:[['https://help.autodesk.com/cloudhelp/2022/ENU/AutoCAD-DidYouKnow/files/GUID-D0D5C0C3-F092-448A-8E81-D38F27094639.htm','Autodesk · בחירת פריטים']]},r=>{
    const keys=[15,50,85].map(x=>r.put(circle([x,30],11))),keep=keys[1];
    r.frame('שומרים רק את האמצעי','התרגיל מניח מצב בחירה מצטבר רגיל. נבחר בכוונה גם את המעגל שצריך להישאר.');
    r.pick('Erase','Modify','לוחצים על סמל המחק. המחיקה תתבצע רק באישור הבחירה.','Select objects:');
    r.click([-3,9],'פותחים חלון בחירה','לוחצים בשטח ריק משמאל למטה.',{prompt:'Specify opposite corner:'});
    r.click([103,53],'סוגרים את החלון הכחול','שלושת המעגלים נמצאים בשלמותם בפנים.',{crossing:[[-3,9],[103,53]],selected:keys});
    r.click([50,41],'מחזיקים Shift ולוחצים על היקף האמצעי','מרפים מ־Shift. רק שני החיצוניים אמורים להישאר מודגשים.',{keys:'Shift',selected:keys.filter(k=>k!==keep)});
    const before=[...r.drawing];for(const k of keys)if(k!==keep)r.drawing.delete(k);
    r.end('Enter','מאשרים מחיקה','נשאר המעגל שלא היה מסומן.');
    for(const [k,g] of before)r.put(g,k);
    r.end('Ctrl+Z','מחזירים את שני המעגלים','ביטלנו פעולה אחת שמחקה שני פריטים יחד.');
  });
  add({id:'polar-absolute',name:'Polar Tracking · Absolute',he:'מדידת כל הזוויות מאותו כיוון',group:'basics',icon:'cad-polar',keys:'F10',direct:true,path:'Polar Tracking ▾ › Tracking Settings',
    aliases:['זווית מוחלטת','זוויות במניפה','Polar Angle Measurement','מאיפה מודדים זווית'],
    does:'קובעים שקווי המעקב יימדדו תמיד מכיוון האפס. כך אפשר לכוון את קרני המניפה גם אחרי קו נטוי.',
    tip:'בשרטוט הרגיל אפס פונה ימינה והזווית גדלה נגד כיוון השעון. F10 מדליק ומכבה מעקב. הגדרת Absolute נבחרת בחלון עצמו.',
    trouble:'אם מופיעים רק כיוונים ישרים, בדקו ש־Ortho כבוי ושמרווח המעקב מתאים לזווית שרוצים.',
    practice:'שרטטו קו בזווית 30° ומקצהו קו בזווית 60° מהאופק. בדקו שהקו השני נטוי.',
    lessons:[link(2,'fans','זוויות במניפות')],sources:[['https://help.autodesk.com/cloudhelp/2024/ENU/AutoCAD-Core/files/GUID-D7CBB7B0-9140-4C53-88EF-08EAA09FA9D7.htm','Autodesk · Polar Tracking']]},r=>{
    const a=[7,6],b=[7+25*Math.sqrt(3),31],c=[b[0]+20,31+20*Math.sqrt(3)];
    r.put(line(a,b));r.state.polar=true;
    r.frame('מתחילים מקו שכבר נטוי ב־30°','בדוגמה כיוון האפס ימינה. רוצים שהקו הבא יגיע ל־60° מהאופק. אם המעקב כבוי, מדליקים אותו ב־F10.');
    r.frame('פותחים את החץ ליד Polar Tracking','בשורת המצב למטה לוחצים על החץ שליד סמל הכיוון הזוויתי.',{target:'status',statusId:'polar',statusArrow:true,mouse:'left'});
    panel(r,'Polar Tracking',['90, 180, 270, 360','45, 90, 135…','30, 60, 90…','Tracking Settings…'],3,'בוחרים Tracking Settings','שם האפשרות עשוי להופיע גם כ־Polar Tracking Settings.');
    const rows=['Increment angle    30','Polar Angle Measurement','◉ Absolute','○ Relative to last segment','OK'];
    panel(r,'Drafting Settings · Polar Tracking',rows,2,'מסמנים Absolute','כאן כבר מוגדר מרווח 30°. אם אצלכם שונה, בחרו 30 ברשימת Increment angle. בחלון מוצגים השדות הרלוונטיים.');
    panel(r,'Drafting Settings · Polar Tracking',rows,4,'מאשרים ב־OK','כעת בודקים את הכיוון בשרטוט.');
    r.pick('Line','Draw','מתחילים קטע חדש.',first);
    tap(r,b,'לוחצים בקצה העליון','מחכים לריבוע Endpoint.',next,{snap:true});
    r.frame('מכוונים ל־60° מהאופק','מזיזים ימינה ולמעלה עד שמופיע קו המעקב בזווית הרצויה. אין צורך ללחוץ.',{point:c,guide:line(b,c)});
    r.type(40,'מקלידים 40','זה אורך הקטע. את הכיוון כבר קבענו בעכבר.',()=>({note:'הקו השני נטוי ב־60° מהאופק.',extra:{recent:[r.put(line(b,c))]}}),{point:c,preview:[line(b,c)]});
    r.end('Enter','מסיימים את Line','הפרש הכיוונים בין שני הקווים הוא 30°.');
  });
  add({id:'fillet-zero',name:'Fillet · Radius 0',he:'סגירת פינה חדה בין שני קווים',group:'modify',icon:'cad-fillet',path:'Home › Modify › Fillet',keys:'F',supplement:true,
    aliases:['לחבר שני קווים','פינה חדה','איפוס רדיוס','להאריך עד מפגש','קווים שלא נפגשים'],
    does:'מחברים שני קווים שאינם מקבילים עד לנקודת המפגש. ברדיוס אפס מתקבלת פינה חדה.',
    tip:'הגדרת הרדיוס נשמרת לפעולת Fillet הבאה. לפני עיגול הכרית הזינו מחדש את הרדיוס הרצוי. אפשר גם להחזיק Shift בעת בחירת הקו השני לפינה חדה חד־פעמית.',
    trouble:'הקצוות נשארו ארוכים? בדקו שהמצב הוא Trim ובחרו את החלק של כל קו שאמור להישאר. הגדרת Fillet בתוך Rectangle נפרדת.',
    practice:'שרטטו שני קווים מאונכים עם רווח בפינה. חברו אותם ואז נסו לעגל את אותה הפינה ברדיוס 5.',
    lessons:[link(2,'armchair','עיגול פינות הכורסה'),link(2,'cushions','החלפת רדיוס')],sources:[['https://help.autodesk.com/cloudhelp/2025/ENU/AutoCAD-Core/files/GUID-696681C1-4B8B-4995-8903-CCE6686179EA.htm','Autodesk · Fillet']]},r=>{
    const a=[10,58],b=[90,5],p=[90,58],q='Select first object or [Undo/Polyline/Radius/Trim/Multiple]:';
    r.put(line(a,[70,58]),'top');r.put(line(b,[90,41]),'right');
    r.frame('יש רווח בפינה','רוצים להאריך את שני הקווים עד שייפגשו. כל אחד מהם יישאר פריט נפרד.');
    r.pick('Fillet','Modify','מחפשים את סמל הפינה המעוגלת.',q);
    option(r,'Trim','פותחים את הגדרת Trim','לוחצים על המילה בשורת האפשרויות.','Enter Trim mode [Trim/No trim]:');
    option(r,'Trim','בוחרים Trim','כך הקצוות יגיעו למפגש.',q);
    option(r,'Radius','לוחצים על Radius','כאן קובעים את רדיוס החיבור.','Specify fillet radius:');
    r.type(0,'מקלידים אפס','ברדיוס אפס שני הקווים נפגשים ישירות.',()=>{r.state.prompt=q;return {note:'כעת בוחרים את שני הקווים.'}});
    tap(r,[63,58],'לוחצים על הקו העליון','בוחרים בצד שיישאר.','Select second object:',{selected:['top']});
    r.put(line(a,p),'top');r.put(line(b,p),'right');
    tap(r,[90,33],'לוחצים על הקו הימני','שני הקווים התארכו עד לאותה נקודה. כאן הפקודה הסתיימה.',idle,{recent:['top','right']});
    r.frame('בודקים את הפינה','שני הקצוות חופפים. לא נוספה קשת.');
  });
  add({id:'repeat-insert',name:'Insert · Repeat Placement',he:'הצבת אותו בלוק בכמה מקומות',group:'blocks',icon:'tool-insert',path:'Home › Block › Insert › Blocks › Options',keys:'INSERT',supplement:true,
    aliases:['הצבה חוזרת','להכניס כמה חלונות','שכפול בלוק','Repeat Placement','בלוק נדבק לעכבר'],
    does:'בוחרים בלוק פעם אחת ומציבים כמה מופעים ברצף. בתרגיל נציב שני חלונות על שתי נקודות התחלה מסומנות.',
    tip:'בדוגמה קובעים מיקום בכל לחיצה. קנה המידה כבר 1, הזווית 0 ו־Explode כבוי. אם ביקשתם גם זווית או קנה מידה, ענו על השאלות בכל הצבה.',
    trouble:'עוד חלון עוקב אחרי העכבר? Esc מסיים את הרצף. בטלו גם את הסימון של Repeat Placement כדי לחזור להצבה בודדת בפעם הבאה.',
    practice:'הציבו אותו בלוק בשלושה מקומות. לחצו Esc ובדקו שנשארו שלושה מופעים נפרדים.',
    lessons:[link(3,'library','אפשרויות הצבה בספרייה'),link(3,'opening-map','חלונות חוזרים בדירה')],camera:view(130,12,345)},r=>{
    const win=x=>({type:'block',color:'window',a:[x,0],parts:[rectangle([x,0],[x+100,20]),line([x,7],[x+100,7]),line([x,13],[x+100,13])]});
    for(const x of [0,160])r.put(line([x,-18],[x,0]));
    r.frame('מציבים פעמיים את win 100','מתחילים בשרטוט שכבר מכיל את הגדרת החלון. בסיס הבלוק בדוגמה הוא הפינה השמאלית התחתונה. סימנו שני קווי עזר.');
    r.pick('Insert','Block','פותחים את גלריית הבלוקים בלשונית Home.',idle);r.frames.at(-1).dropdown=true;
    r.frame('פותחים את חלונית Blocks','בתחתית הגלריה לוחצים על Recent Blocks כדי לפתוח את החלונית.',{popup:'insertMenu',choice:'Recent Blocks…',mouse:'left'});
    const pal=(title,why,choice,extra={})=>r.frame(title,why,{popup:'windows',choice,mouse:'left',fixedRotation:true,...extra});
    pal('עוברים ל־Current Drawing','כאן נמצאים הבלוקים שכבר הוגדרו בקובץ.','Current Drawing');
    pal('פותחים את Options','בודקים ש־Insertion Point מסומן. בתרגיל Rotation כבוי והזווית אפס.','Options');
    pal('מסמנים Repeat Placement','מבקשים הצבה חוזרת של אותו בלוק.','Repeat Placement',{repeat:true,paletteOptionsOpen:true});
    pal('לוחצים על האריח win 100','מזיזים את העכבר לשטח השרטוט.','win 100',{repeat:true});
    r.state.prompt='Specify insertion point:';
    for(const [i,x] of [0,160].entries()){
      const p=[x,0];
      r.frame('מכוונים לקצה העליון של הקו '+(i?'הימני':'השמאלי'),'מחכים לסימון Endpoint. החלון המקווקו עדיין עוקב אחרי הסמן.',{point:p,snap:true,preview:[win(x)]});
      r.click(p,'מציבים את החלון '+(i?'השני':'הראשון'),'הלחיצה קובעת מופע אחד. התוכנה ממתינה לנקודת הצבה נוספת.',{snap:true,recent:[r.put(win(x))]});
    }
    r.end('Esc','מסיימים את הרצף','שני המופעים נשארים. להמשך עבודה עם הצבה אחת בכל פעם, פתחו Options ובטלו את הסימון.');
  });
  return pages;
}

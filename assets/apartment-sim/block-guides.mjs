import {axesGuide} from './axes-guides.mjs?v=cadDirect1';
// Self-contained exercises based on the course drawing. Dimensions are in centimetres.
export function blockGuides({builder, line, rectangle, view}) {
  const guides = [];
  const add = (data, camera, run) => guides.push({
    group: 'blocks', ...data,
    lessons: data.lessons.map(([id, label]) => ['technical-drawing/3/' + id, 'שיעור 3 · ' + label]),
    make() {
      const r = builder(data.name + ' · ' + data.he, data.id, camera);
      run(r);
      return r;
    }
  });
  const template = {templateOpen: true, documentName: 'טמפלט חשמל'};
  const hit = (r, title, detail, tool) =>
    r.frame(title, detail, {tool, mouse:'left', target:'tool'});
  const pick = (r, title, detail, popup, choice, more = {}) =>
    r.frame(title, detail, {popup, choice, mouse:'left', ...more});
  const panel = (title, rows, active) => ({title, rows, active});
  const choose = (r, title, detail, menu, rows, active, extra = {}) =>
    r.frame(title, detail, {mouse:'left', target:'panel', panel:panel(menu, rows, active), ...extra});
  const roomView = view(100, 50, 310);
  const room = r => {
    r.put(rectangle([0,0],[200,100]), 'outside');
    r.put(rectangle([10,10],[190,90]), 'inside');
  };
  const walls = ['outside','inside'];
  const chosenWalls = {selected:walls, grips:true};
  const block = (name, parts, color) => ({type:'block', name, parts, color});
  const gap = (r, width, y) => {
    r.put(rectangle([-60,y],[0,y+20]));
    r.put(rectangle([width,y],[width+60,y+20]));
  };
  const windowParts = (w, edge=3) => [
    ...[0,6,14,20].map(y => line([0,y],[w,y],'window')),
    ...[0,edge,w-edge,w].map(x => line([x,0],[x,20],'window'))
  ];
  const doorParts = w => [
    rectangle([0,-10],[5,0],'door'), rectangle([w+5,-10],[w+10,0],'door'),
    rectangle([5,0],[9,w],'door'),
    {type:'arc', c:[5,0], a:[w+5,0], b:[5,w], cw:false, color:'door'}
  ];
  const insertMenu = r => hit(r, 'פותחים את החץ של Insert', 'בלשונית Home, בקבוצת Block, לוחצים על החץ שמתחת לסמל Insert.', 'Insert');
  const palette = (r, popup, tile, scale) => {
    insertMenu(r);
    pick(r,'פותחים את חלונית הבלוקים','בתחתית הרשימה לוחצים על Recent Blocks… כדי לפתוח את החלונית.', 'insertMenu','Recent Blocks…');
    pick(r,'עוברים ל־Current Drawing','לוחצים על הלשונית האנכית. כאן מוצגים הבלוקים שכבר קיימים בשרטוט הפתוח.',popup,'Current Drawing');
    const options = {paletteOptionsOpen:true, paletteFocus:tile};
    pick(r,'פותחים את Options','גוללים לאריח המתאים. בתחתית החלונית לוחצים על Options כדי לראות את אפשרויות ההצבה.',popup,'Options',options);
    pick(r,'מסמנים Insertion Point','כך נוכל לבחור את המקום המדויק בשרטוט. אם כבר מופיע סימן אישור, משאירים אותו.',popup,'Insertion Point',options);
    pick(r,'בודקים ש־Rotation מסומן','כך נוכל להקליד זווית אחרי בחירת הנקודה. משאירים את Repeat Placement ואת Explode כבויים.',popup,'Rotation',options);
    pick(r,scale?'מבקשים מקדם נפרד לכל ציר':'שומרים על הגודל המקורי',
      scale?'מסמנים את התיבה ליד Scale. אם כתוב Uniform Scale, פותחים את החץ ובוחרים Scale. כך אפשר לשנות את הרוחב ולשמור על העומק.':
        'כאן יחידות המקור והיעד תואמות. משאירים את התיבה ליד Scale ריקה ואת שלושת המקדמים על 1.',
      popup,'Scale',{...options,requestScale:scale,mouse:scale?'left':undefined});
    pick(r,'בוחרים את האריח ' + tile,scale?'לוחצים על החלון ברוחב 100. את ההתאמה לפתח נעשה בזמן ההצבה.':'לוחצים על הדלת שהכנף שלה משמאל בתמונה. הכנף, המשקופים והקשת נעים יחד עם הסמן.',
      popup,tile,{...options,requestScale:scale});
  };
  guides.push(axesGuide({builder,rectangle,line,palette,windowParts,block}));
  const angle = (r, parts, name, color, note) => {
    r.type(0,'מקלידים זווית 0','שומרים על כיוון הבלוק כפי שהוא נראה באריח.',()=>{
      const id = r.put(block(name,parts,color));
      r.state.prompt = 'Command:';
      return {title:'מאשרים ב־Enter ובודקים את הפתח',note,extra:{recent:[id]}};
    },{point:[0,0],preview:parts});
  };

  add({
    id:'open',name:'Open',he:'פתיחת טמפלט החשמל',icon:'tool-open',
    path:'Quick Access › Open',keys:'Ctrl+O',direct:true,aliases:['טמפלט','תבנית','DWG','מחשב זה','Views','Preview','Thumbnails','תצוגה מקדימה'],
    does:'פותחים את קובץ החשמל לצד שרטוט הקירות. בקובץ הקורס כבר יש שכבות ובלוקים של דלתות וחלונות.',
    steps:[
      [null,'לוחצים על התיקייה הפתוחה בסרגל העליון.'],
      ['Select File','מאתרים את קובץ הקורס. במכללה עוברים דרך ״מחשב זה״ לכונן המשותף. בבית פותחים את התיקייה שבה שמרתם אותו.'],
      ['Views','אם קשה לזהות את הקובץ, בוחרים Thumbnails לתמונות קטנות ומסמנים Preview לתצוגה מקדימה.'],
      ['Open','מסמנים את קובץ ה־DWG ולוחצים Open. בודקים שהופיעה לשונית נוספת.'],
      ['Save As','לפני שמירת שינויים שומרים עותק בשם חדש בעזרת Ctrl+Shift+S.']
    ],
    tips:['טמפלט החשמל בדוגמה הוא שרטוט DWG מוכן. שמות התיקיות והכוננים יכולים להשתנות ממחשב למחשב.'],
    trouble:['הקירות נעלמו? לחצו על לשונית המקור. פתיחת קובץ נוסף משאירה את הקירות בקובץ שבו צוירו.'],
    practice:'פתחו את קובץ הקורס ועברו בין שתי הלשוניות. בדקו באיזו מהן מופיעה PLAN ברשימת השכבות.',
    lessons:[['use-open','פתיחת הטמפלט'],['examples','עיון בקובצי דוגמה']]
  },roomView,r=>{
    room(r);
    r.frame('מתחילים בשרטוט הקירות','נפתח לצדו את קובץ החשמל שבו נמצאות השכבות. אם הקובץ כבר על שולחן העבודה, אפשר לבחור אותו שם ולדלג על החיפוש בכונן.');
    hit(r,'לוחצים על תיקיית Open','הסמל נמצא למעלה משמאל, ליד הדף החדש. אפשר גם ללחוץ Ctrl+O.','Open');
    const twice = {mouse:'double-left'};
    pick(r,'פותחים את ״מחשב זה״','בדוגמת הכיתה לוחצים פעמיים כדי לראות את הכוננים.', 'thisPC','מחשב זה',twice);
    pick(r,'נכנסים לכונן הקורס','במכללה זה הכונן המשותף. בבית פותחים את המיקום שבו נמצא הקובץ אצלכם.', 'drives','Shared (Y:)',twice);
    pick(r,'פותחים את תיקיית הקורס','לוחצים פעמיים על התיקייה שבה שמור שרטוט החשמל.', 'shared','תיקיית הקורס',twice);
    choose(r,'אפשר להיעזר בתמונות הקבצים','אם יש כמה קבצים שקשה להבדיל ביניהם, פותחים Views בחלון בחירת הקובץ. אם מזהים את הקובץ לפי שמו אפשר לדלג ישר לבחירה.', 'Select File',['Views ▾','☐ Preview'],0);
    choose(r,'בוחרים Thumbnails','כך רואים תמונות קטנות של השרטוטים אם נשמרו בקבצים.', 'Views',['List','Details','Thumbnails'],2);
    choose(r,'מסמנים Preview לפי הצורך','כאשר התצוגה המקדימה זמינה, סימון קובץ יציג את תוכנו בצד החלון.', 'Select File',['Views ▾','☑ Preview'],1);
    pick(r,'מסמנים את קובץ ה־DWG','מזהים את טמפלט החשמל לפי שם הקובץ.', 'courseFiles','טמפלט חשמל.dwg');
    pick(r,'לוחצים על Open','הקובץ ייפתח לצד שרטוט הקירות.', 'courseFiles','Open');
    r.frame('מזהים שתי לשוניות','כעת הטמפלט פעיל. הקירות נשארו ב־Drawing1. לפני שמירת שינויים משתמשים ב־Save As ובוחרים שם חדש כדי לשמור על המקור.',{...template,scene:[]});
  });

  add({
    id:'copy-between',name:'Copy / Paste',he:'העברה בין שני שרטוטים',icon:'cad-copy',
    path:'Home › Clipboard',keys:'Ctrl+C / Ctrl+V',direct:true,aliases:['הדבקה','העתקת קירות','Pasteclip','Copyclip','טמפלט'],
    does:'מעתיקים קירות לשרטוט החשמל בשתי לשוניות. המקור נשאר במקומו.',
    steps:[
      [null,'פותחים את שני השרטוטים. בלשונית המקור בוחרים את הקירות ולוחצים Ctrl+C.'],
      [null,'עוברים ללשונית היעד, מוודאים שנמצאים ב־Model ולוחצים Ctrl+V.'],
      ['Specify insertion point','מזיזים את הסמן ולוחצים להצבה. כשחשוב מיקום מדויק בודקים איזו פינה צמודה לסמן.'],
      [null,'בודקים מידה ידועה בשני הקבצים ושומרים את התרגיל בשם חדש.']
    ],
    tips:['Ctrl+A מתאים כאן כי כל העצמים בשרטוט המקור הם קירות. כשיש פריטים נוספים בוחרים רק את מה שרוצים להעביר.'],
    trouble:['הקירות הודבקו באותו קובץ? בטלו ב־Ctrl+Z, עברו ללשונית היעד ורק אז הדביקו.'],
    practice:'שרטטו מלבן אחד והעתיקו אותו לקובץ שני. עברו בין הלשוניות ובדקו שרואים מלבן בכל אחת.',
    lessons:[['use-open','העברת הקירות לטמפלט']]
  },roomView,r=>{
    room(r);
    const copied=[...r.drawing.values()];
    r.frame('פותחים מראש את שני הקבצים','הטמפלט פעיל. הקירות נמצאים בלשונית Drawing1.',{...template,scene:[]});
    r.frame('חוזרים לשרטוט המקור','לוחצים על הלשונית Drawing1 מעל השרטוט.',{templateOpen:true,mouse:'left',target:'document'});
    r.frame('בוחרים את הקירות','בדוגמה יש רק קירות ולכן Ctrl+A מתאים. אם יש גם פריטים אחרים, בוחרים את הקירות בלבד.',{templateOpen:true,keys:'Ctrl+A',...chosenWalls});
    r.frame('מעתיקים ב־Ctrl+C','הקירות נשמרים בלוח ההעתקה. הם נשארים גם בשרטוט המקורי.',{templateOpen:true,keys:'Ctrl+C',...chosenWalls});
    r.frame('עוברים לטמפלט החשמל','לוחצים על לשונית היעד ובודקים שהיא פעילה.',{...template,mouse:'left',target:'document',scene:[]});
    r.frame('מוודאים שנמצאים ב־Model','אם צריך, לוחצים על Model בתחתית המסך. כאן מציבים את הקירות בגודל מלא.',{...template,mouse:'left',target:'modeltab',scene:[]});
    r.frame('מדביקים ב־Ctrl+V','הקירות עוקבים אחרי הסמן. עדיין אפשר לבחור איפה להניח אותם.',{...template,keys:'Ctrl+V',prompt:'Specify insertion point:',scene:[],preview:copied,point:[0,0]});
    r.click([0,0],'לוחצים להצבה','כעת יש קירות בשני הקבצים. בודקים מידה מוכרת ושומרים את העבודה בשם חדש דרך Save As.',{...template,recent:walls});
  });

  add({
    id:'layer-states',name:'Layer Properties',he:'הפשרת שכבה ושחרור נעילה',icon:'tool-layer-properties',
    path:'Home › Layers',keys:'LA',aliases:['Freeze','Thaw','Lock','Unlock','הקפאה','נעילת שכבה'],
    does:'מחזירים שכבה שנעלמה בגלל הקפאה ומאפשרים לערוך קווים שהיו נעולים.',
    steps:[
      [null,'לוחצים על Layer Properties ומאתרים את שורת השכבה לפי השם. בתרגיל מחפשים PLAN.'],
      ['Freeze','אם מופיע פתית שלג, לוחצים עליו כדי להפשיר את השכבה. שמש מציינת שהשכבה מופשרת.'],
      ['Lock','אם רוצים לערוך ורואים מנעול סגור, לוחצים עליו לפתיחה. סוגרים את המנהל ב־×.']
    ],
    tips:['הקפאה מסתירה את הפריטים. נעילה מאפשרת לראות אותם ומונעת עריכה. לחיצה חוזרת על הסמל מחזירה את המצב הקודם.'],
    trouble:['השכבה מופשרת ועדיין לא רואים את הקווים? בדקו גם את הנורה בעמודת On. ודאו שנמצאים בקובץ הנכון.'],
    practice:'בעותק תרגול בחרו שכבה שאינה פעילה ויש בה קו. נעלו ופתחו אותה. הקפיאו והפשירו אותה. שימו לב מתי הקו נעלם והחזירו את המצב ההתחלתי.',
    lessons:[['use-layers','מנהל השכבות']]
  },roomView,r=>{
    room(r);
    const hidden={scene:[]}, both={...hidden,focusPlan:true,planFrozen:true,planLocked:true};
    const locked={focusPlan:true,planLocked:true};
    r.frame('לא רואים את קווי PLAN','בדוגמה הקווים כבר קיימים. השכבה קפואה וגם נעולה. נראה איך מחזירים אותה לתצוגה ואז מאפשרים עריכה.',hidden);
    r.frame('פותחים את מנהל השכבות','ב־Home, בקבוצת Layers, לוחצים על Layer Properties.',{...hidden,tool:'Layer Properties',target:'tool',mouse:'left'});
    r.frame('מאתרים את השורה PLAN','גוללים לפי השם בעמודת Name. בשורה של PLAN רואים פתית שלג בעמודת Freeze ומנעול סגור בעמודת Lock.',{...both,popup:'manager'});
    pick(r,'לוחצים על פתית השלג','הלחיצה בעמודת Freeze מפשירה את השכבה. כשהיא מופשרת רואים במקום הפתית שמש.', 'manager','Freeze',both);
    pick(r,'פותחים את המנעול','כעת השכבה מופשרת. לוחצים על המנעול הסגור בעמודת Lock באותה שורה כדי לאפשר עריכה.', 'manager','Lock',locked);
    pick(r,'בודקים וסוגרים ב־×','בשורה של PLAN מופיעים שמש ומנעול פתוח. בודקים שגם הנורה דולקת וסוגרים את מנהל השכבות.', 'manager','×',{focusPlan:true});
    r.frame('הקירות חזרו','הקווים ב־PLAN גלויים ואפשר לערוך אותם. כדי להגן עליהם שוב אפשר ללחוץ על המנעול הפתוח.');
  });

  add({
    id:'layers',name:'Layers',he:'שיוך קווים קיימים לשכבה',icon:'tool-layer-properties',
    path:'Home › Layers ▾',keys:'Esc לביטול בחירה',direct:true,aliases:['PLAN','שיוך שכבות','העברה לשכבה'],
    does:'מעבירים קירות שכבר צוירו לשכבת PLAN. מתחילים בבחירת הקירות.',
    steps:[
      [null,'יוצאים מפקודה פעילה ב־Esc. מסמנים את הקירות.'],
      [null,'ב־Home פותחים את החץ ליד שם השכבה בקבוצת Layers ולוחצים על השם PLAN.'],
      [null,'לוחצים Esc לביטול הבחירה. בוחרים קיר אחד ובודקים ששם השכבה המוצג הוא PLAN.']
    ],
    tips:['כשהקיר מסומן, השדה מראה לאיזו שכבה הוא שייך. אחרי Esc השדה חוזר להציג את השכבה הפעילה לציור הבא.'],
    trouble:['השם השתנה אבל הקיר נשאר בשכבה הישנה? ודאו שהקיר היה מסומן כשבחרתם את שם השכבה.'],
    practice:'סמנו רק אחד משני קווים והעבירו אותו ל־PLAN. בחרו כל קו לחוד ובדקו שהם בשכבות שונות.',
    lessons:[['use-layers','שיוך קירות ל־PLAN']]
  },roomView,r=>{
    room(r);
    r.frame('נעביר את הקירות לשכבת PLAN','כרגע שני המלבנים שייכים לשכבה 0. בדוגמה שכבת PLAN כבר קיימת, גלויה ופתוחה לעריכה.');
    r.click([100,100],'בוחרים את הקיר החיצוני','לוחצים על הצלע העליונה של המלבן החיצוני.',{selected:['outside'],grips:true});
    r.click([100,90],'מוסיפים את הקיר הפנימי','לוחצים גם על המלבן הפנימי. בודקים ששניהם מסומנים.',chosenWalls);
    r.frame('פותחים את רשימת השכבות','ב־Home, בקבוצת Layers, לוחצים על החץ ליד שם השכבה כשהקירות עדיין מסומנים.',{tool:'Layers',target:'tool',mouse:'left',...chosenWalls});
    pick(r,'לוחצים על השם PLAN','הבחירה מעבירה את שני הקירות לשכבה הזאת.', 'layers','PLAN',chosenWalls);
    r.frame('בודקים מה מופיע למעלה','שני המלבנים עדיין מסומנים. בשדה השכבה מופיע PLAN.',{layer:'PLAN',...chosenWalls});
    r.end('Esc','מבטלים את הבחירה','השדה חוזר להציג 0 כי זו השכבה הפעילה לציור חדש.');
    r.click([100,100],'בודקים קיר אחד','לוחצים שוב על הקיר. השדה מציג PLAN ומאשר שהשיוך נשמר.',{layer:'PLAN',selected:['outside'],grips:true});
    r.end('Esc','מסיימים את הבדיקה','הקירות נשארו ב־PLAN גם אחרי ביטול הבחירה.');
  });

  add({
    id:'current-layer',name:'Current Layer',he:'בחירת שכבה לציור הבא',icon:'tool-layer-properties',
    path:'Home › Layers ▾',keys:'Esc לביטול בחירה',direct:true,aliases:['שכבה פעילה','שכבה נוכחית','ByLayer','dim'],
    does:'קובעים מראש לאיזו שכבה ישתייכו הפריטים החדשים.',
    steps:[
      [null,'לוחצים Esc עד שאין בחירה פעילה.'],
      [null,'פותחים את רשימת השכבות ב־Home ובוחרים שם. לדוגמה, לפני הוספת מידות בוחרים dim.'],
      [null,'בודקים ששם השכבה נשאר מוצג כששום פריט אינו מסומן. כעת מוסיפים את הפריט החדש.']
    ],
    tips:['לציור קירות בתרגיל בוחרים PLAN. לפני מידות בוחרים dim. שמות השכבות תלויים בקובץ.'],
    trouble:['פריט קיים החליף שכבה? ייתכן שנשאר מסומן. בטלו את השינוי, נקו את הבחירה ב־Esc ובחרו שוב את השכבה.'],
    practice:'בחרו PLAN בלי לסמן דבר ושרטטו קו. החליפו את השכבה הפעילה ל־0. כשתבחרו את הקו יופיע שוב PLAN.',
    lessons:[['use-layers','בחירת שכבה לפני הציור']]
  },roomView,r=>{
    room(r);
    r.frame('בוחרים שכבה לקו הבא','שני המלבנים כבר קיימים. נרצה שרק הקו שנוסיף תהיה בשכבת PLAN.');
    r.end('Esc','מוודאים שאין בחירה','אם עדיין רואים נקודות אחיזה כחולות, לוחצים שוב על Esc.');
    hit(r,'פותחים את רשימת השכבות','ב־Home, בקבוצת Layers, לוחצים על החץ ליד שם השכבה.','Layers');
    pick(r,'בוחרים את השם PLAN','כשאין פריטים מסומנים, הבחירה קובעת את השכבה הפעילה לציור.', 'layers','PLAN');
    r.frame('בודקים שמופיע PLAN','כעת הקו הבא ישתייך ל־PLAN. המלבנים נשארו בשכבה המקורית שלהם.',{layer:'PLAN'});
    r.frame('לוחצים על Line','נוסיף קו לבדיקה בעזרת Line בקבוצת Draw.',{layer:'PLAN',tool:'Line',target:'tool',mouse:'left',prompt:'Specify first point:'});
    r.click([10,90],'נצמדים לפינה','לוחצים בפינה השמאלית העליונה של המלבן הפנימי כשמופיע Endpoint.',{layer:'PLAN',snap:true,prompt:'Specify next point:'});
    const id=r.put(line([10,90],[190,10]));
    r.click([190,10],'מסמנים את הפינה הנגדית','לבדיקה משרטטים קו אלכסוני בין הפינות. לוחצים כשהסמן נצמד לפינה הימנית התחתונה.',{layer:'PLAN',snap:true,recent:[id],prompt:'Specify next point:'});
    r.end('Enter','מסיימים את הקו','הקו החדש נמצא בשכבת PLAN. אפשר לבחור אותו ולבדוק את שם השכבה.',{layer:'PLAN'});
  });

  add({
    id:'insert',name:'Insert',he:'הצבת דלת מוכנה בפתח',icon:'tool-insert',
    path:'Home › Block › Insert ▾',keys:'INSERT',aliases:['בלוק','דלת','ציר','Current Drawing','Recent Blocks','Insertion Point'],
    does:'מציבים בלוק דלת לפי רוחב הפתח, צד הציר וכיוון הפתיחה.',
    steps:[
      [null,'מודדים את הפתח ב־Distance. בדוגמה רוחבו 90 ס״מ. שני משקופים של 5 ס״מ משאירים 80 ס״מ לכנף.'],
      ['Insert ▾','בוחרים Recent Blocks ואז Current Drawing. מחפשים דלת לפי הציור והמידה.'],
      ['Options','מסמנים Insertion Point ו־Rotation. כשהמידה והיחידות מתאימות משאירים את המקדמים על 1.'],
      [null,'לוחצים על אריח הדלת. מזהים איזו פינה נעה עם הסמן ומצמידים אותה לקצה הפתח בעזרת Endpoint.'],
      ['Specify rotation angle','בדוגמה מקלידים 0 ולוחצים Enter. בודקים את מיקום המשקופים ולאן הקשת נפתחת.']
    ],
    tips:['בלוק מרכז כמה חלקים תחת שם משותף. כל עותק שמציבים נקרא מופע. מידות המשקופים כאן שייכות לפרט שבתרגיל.'],
    trouble:['אין דלת ברשימה? בדקו שפתחתם את קובץ הקורס. אם היא שמורה בספרייה נפרדת, פתחו Libraries.','הפינה שנצמדת שונה מהדוגמה? הציבו בצד והשתמשו ב־Move עם פינת המשקוף כנקודת בסיס.'],
    practice:'לפתח של 80 ס״מ עם אותם משקופים בחרו דלת. בהצמדה נכונה שני המשקופים ייגעו בפתח והכנף תימדד 70 ס״מ.',
    lessons:[['door-placement','התאמת הדלת לפתח'],['use-insert','חלונית הבלוקים']]
  },view(45,30,260),r=>{
    gap(r,90,-20);
    r.frame('איזו דלת מתאימה לפתח של 90 ס״מ?','בפרט הזה כל משקוף תופס 5 ס״מ. נשארים 80 ס״מ לכנף. נבחר ציר משמאל ופתיחה כלפי מעלה בשרטוט.');
    palette(r,'doors','door 80 l',false);
    const parts=doorParts(80);
    r.state.prompt='Specify rotation angle:';
    r.click([0,0],'נצמדים לפינה שבצד הציר','בבלוק הזה פינת המשקוף עוקבת אחרי הסמן. לוחצים כשהריבוע הירוק של Endpoint מופיע בקצה השמאלי העליון של הפתח.',{snap:true,preview:parts});
    angle(r,parts,'door 80 l','door','שני המשקופים נוגעים בקיר. הכנף משמאל והקשת פונה לתוך החדר. במדידה לאורך הכנף נקבל 80 ס״מ.');
  });

  add({
    id:'insert-scale',name:'Insert Scale',he:'התאמת רוחב חלון בזמן ההצבה',icon:'tool-insert',
    path:'Home › Block › Insert ▾ › Options',keys:'INSERT',aliases:['Scale X','Scale Y','קנה מידה','חלון','מקדם','Uniform Scale'],
    does:'מתאימים חלון ברוחב 100 לפתח של 120 ושומרים על עומק 20.',
    steps:[
      [null,'בודקים שהיחידות תואמות ושרוחב החלון נמדד לאורך ציר X המקומי של הבלוק. מחלקים את הרוחב הרצוי ברוחב המקורי ומקבלים 1.2.'],
      ['Insert ▾','בוחרים Recent Blocks ואז Current Drawing. פותחים Options ומסמנים Insertion Point ו־Rotation.'],
      ['Scale','מסמנים את התיבה ליד Scale ובוחרים Scale ברשימה כדי להזין מקדם לכל ציר בנפרד. לוחצים על win 100 ומצמידים לפינה השמאלית של הפתח.'],
      ['X scale factor','מקלידים 1.2 ולוחצים Enter.'],
      ['Y scale factor','מקלידים 1 ולוחצים Enter כדי לשמור על העומק. אם מתבקש גם Z, משאירים 1.'],
      ['Rotation','לחלון האופקי בדוגמה מקלידים 0 ולוחצים Enter. מודדים שוב.']
    ],
    tips:['שינוי X משפיע על כל החלקים לאורך הציר הזה. אם צריך לשמור גם על רוחב הפרופילים, בודקים התאמה באמצעות Stretch.'],
    trouble:['העומק גדל ל־24? ייתכן שנבחר Uniform Scale. בדקו גם שהגדרת הבלוק מאפשרת שינוי נפרד לכל ציר.'],
    practice:'התאימו בלוק ברוחב 100 ובעומק 20 לפתח של 110. נסו X של 1.1 ו־Y של 1 ובדקו שהעומק נשאר 20.',
    lessons:[['use-scale-insert','מקדמי הצבה'],['window','התאמת חלון']]
  },view(60,10,280),r=>{
    gap(r,120,0);
    r.frame('מגדילים רק את רוחב החלון','רוחב הפתח 120 ס״מ ורוחב הבלוק 100 ס״מ. מחלקים 120 ב־100 ומקבלים 1.2. עומק החלון כבר מתאים לקיר.');
    palette(r,'windows','win 100',true);
    // Scaling X also scales the two narrow end profiles.
    const start=windowParts(100), finish=windowParts(120,3 * 1.2);
    r.state.prompt='Specify X scale factor:';
    r.click([0,0],'בוחרים את נקודת ההצבה','לוחצים ב־Endpoint בפינה התחתונה שמשמאל לפתח. אם התצוגה משתנה עם העכבר, ממשיכים להקליד לפי הבקשה.',{snap:true,preview:start});
    r.type(1.2,'מקלידים 1.2 עבור X','ציר X של החלון הזה עובר לאורך הרוחב.',()=>{
      r.state.prompt='Specify Y scale factor:';
      return {note:'הרוחב גדל ל־120. עכשיו קובעים את העומק.',extra:{preview:finish}};
    },{point:[0,0],preview:start});
    r.type(1,'מקלידים 1 עבור Y','מקדם 1 משאיר את עומק החלון בגודל המקורי.',()=>{
      r.state.prompt='Specify rotation angle:';
      return {note:'העומק נשאר 20 ס״מ. אם מתבקש גם מקדם Z, משאירים 1.',extra:{preview:finish}};
    },{point:[0,0],preview:finish});
    angle(r,finish,'win 100','window','שני הקצוות נוגעים בדפנות הפתח. בבדיקת Distance הרוחב צריך להיות 120 ס״מ והעומק 20 ס״מ.');
  });

  add({
    id:'libraries',name:'Libraries',he:'איתור בלוק בספרייה',icon:'tool-browse-block-libraries',
    path:'Home › Block › Insert ▾ › Blocks from Libraries',keys:'BLOCKSPALETTE',aliases:['Browse Block Libraries','ייבוא בלוקים','ספריית בלוקים','ריהוט','BLOCKS','Preview','Thumbnails'],
    does:'מאתרים פריט שעדיין חסר בשרטוט ומציבים אותו מתוך ספריית הקורס.',
    steps:[
      [null,'ב־Home פותחים את החץ של Insert ובוחרים Blocks from Libraries. אם החלונית כבר פתוחה, עוברים ללשונית Libraries.'],
      ['Browse Block Libraries','פותחים את הרשימה ליד שם הספרייה. בוחרים Browse Block Libraries ומאתרים את תיקיית הבלוקים או קובץ ה־DWG שמכיל אותם.'],
      ['Open','מאשרים ובודקים את האריחים. אם הספרייה מכילה קובץ ובתוכו כמה בלוקים, לוחצים פעמיים על הקובץ כדי לראות אותם.'],
      ['Options','מסמנים Insertion Point ו־Rotation. בהדגמה היחידות תואמות והמקדמים הם 1.'],
      [null,'בוחרים פריט במבט־על, לוחצים במקום הרצוי ומאשרים זווית.']
    ],
    tips:['בחיפוש קובץ דרך Open אפשר לבחור Views ואז Thumbnails. סימון Preview מציג תצוגה מקדימה של הקובץ שנבחר, אם היא זמינה.','Current Drawing מציג את מה שכבר מוגדר בקובץ הפתוח. Recent מציג שימושים אחרונים. Libraries מאפשר להגיע למקור חיצוני.'],
    trouble:['אין כונן משותף במחשב הביתי? בוחרים את התיקייה המקומית שאליה הועתקו קובצי הקורס. שמות התיקיות בדוגמה עשויים להיות שונים אצלכם.'],
    practice:'מצאו רהיט בספרייה והציבו עותק אחד. פתחו Current Drawing ובדקו שהפריט זמין לשימוש חוזר.',
    lessons:[['library','בחירה מספריית הקורס'],['examples','זיהוי מבטים בקובצי דוגמה']]
  },view(200,120,600),r=>{
    r.put(rectangle([0,0],[400,240]));
    r.frame('מחפשים שולחן לחדר','הפריט חסר ב־Current Drawing. נמצא אותו בספרייה. שמות הקבצים והמיקום במחשב הם דוגמה.');
    insertMenu(r);
    pick(r,'פותחים את הספריות','בתחתית התפריט לוחצים על Blocks from Libraries… כדי לפתוח את לשונית Libraries.', 'insertMenu','Blocks from Libraries…');
    choose(r,'פותחים את רשימת הספריות','לוחצים על החץ ליד שם הספרייה הנוכחית בראש החלונית.', 'Blocks · Libraries',['Cars ▾','Options'],0);
    choose(r,'מאתרים ספרייה נוספת','לוחצים על Browse Block Libraries. אפשר לבחור תיקייה או שרטוט שמכיל הגדרות בלוקים.', 'Libraries',['Cars','Browse Block Libraries…'],1);
    const folders=['Cars','Kitchen','שולחן ביליארד','Open'];
    choose(r,'בוחרים את תיקיית השולחן','מגיעים לתיקיית BLOCKS של הקורס. כאן מסמנים את תיקיית שולחן הביליארד.', 'Browse Block Libraries · BLOCKS',folders,2);
    choose(r,'לוחצים על Open','האריחים בחלונית יתעדכנו. אם מופיע קובץ המכיל כמה בלוקים, לוחצים עליו פעמיים כדי לראות אותם.', 'Browse Block Libraries · BLOCKS',folders,3);
    const options=['שולחן ביליארד','Options ▾','☑ Insertion Point','Scale    X 1    Y 1    Z 1','☑ Rotation'];
    choose(r,'פותחים את Options','לוחצים בתחתית החלונית כדי לראות מה AutoCAD תבקש בזמן הצבת השולחן.', 'Blocks · Libraries',options,1);
    choose(r,'מסמנים Insertion Point','הסימון מאפשר לנו לבחור את מיקום השולחן בעכבר. בדוגמה היחידות תואמות, ולכן משאירים את המקדמים על 1.', 'Blocks · Libraries',options,2);
    choose(r,'מסמנים Rotation','כך נוכל לבחור את כיוון השולחן בזמן ההצבה. משאירים את Repeat Placement ואת Explode כבויים.', 'Blocks · Libraries',options,4);
    choose(r,'בוחרים את אריח השולחן','מחפשים מבט מלמעלה כדי שהרהיט יתאים לתוכנית. לוחצים על האריח.', 'Blocks · Libraries',options,0);
    const table=[rectangle([80,60],[320,180]),rectangle([90,70],[310,170])];
    for(const x of [90,200,310]) for(const y of [70,170]) table.push({type:'circle',c:[x,y],r:5,color:'window'});
    r.click([80,60],'לוחצים בתוך החדר','בהדגמה הפינה השמאלית התחתונה צמודה לסמן. לוחצים במקום פנוי.',{preview:table,prompt:'Specify rotation angle <0>:'});
    const id=r.put(block('Table',table,'window'));
    r.end('Enter','מאשרים את הכיוון','כשברירת המחדל היא 0, לוחצים Enter כדי לשמור על הכיוון המקורי. השולחן הוצב כמופע אחד.',{recent:[id]});
  });

  add({
    id:'create',name:'Create',he:'שמירת חלקים כבלוק חדש',icon:'tool-create',
    path:'Home › Block › Create',keys:'BLOCK',aliases:['Block Definition','Pick point','Convert to block','יצירת בלוק','בלוק מחדש','נקודת בסיס'],
    does:'מאחדים חלקים לבלוק בעל שם ונקודת אחיזה. כך אפשר להציב שוב חלון שערכנו.',
    steps:[
      [null,'מתחילים בחלקים מוכנים. לדוגמה, אחרי פירוק חלון ב־Explode וקיצור ב־Stretch יש שמונה קווים נפרדים.'],
      ['Block Definition','לוחצים Create ומקלידים שם חדש בשדה Name כדי לשמור גם על הגדרת המקור.'],
      ['Pick point','לוחצים ואז נצמדים לפינה שתעקוב אחרי הסמן בזמן ההצבה.'],
      ['Select objects','מקיפים את כל החלקים ומאשרים ב־Enter. בודקים את מספר הפריטים שנבחרו.'],
      ['Convert to block','מסמנים ומאשרים ב־OK. בוחרים קו אחד ובודקים שכל החלון נבחר. להצבה נוספת פותחים Insert ואז Current Drawing.']
    ],
    tips:['הגדרת הבלוק נשמרת בשרטוט הנוכחי. כל הצבה שלה בשרטוט נקראת מופע.','כדי לאפשר פירוק של המופע בעתיד בודקים ש־Allow exploding מסומן.'],
    trouble:['מופיע No objects selected? לחצו על Select objects, בחרו את החלקים ואשרו ב־Enter.','אם השם כבר קיים, בחרו שם אחר כדי לשמור את ההגדרה הקודמת.'],
    practice:'צרו בלוק משני קווים שנפגשים בפינה. בחרו בפינה כנקודת בסיס. הציבו עותק נוסף ובדקו שהפינה היא שנצמדת לסמן.',
    lessons:[['use-create','שמירת החלון'],['new-block','הגדרה מחדש אחרי התאמת מכונית']]
  },view(40,10,160),r=>{
    const parts=windowParts(80), ids=parts.map(p=>r.put(p));
    r.frame('שומרים את החלון המקוצר','כבר קיצרנו את החלון לרוחב 80 ס״מ. כרגע יש כאן שמונה קווים נפרדים. נרצה לבחור את כולם בלחיצה אחת.');
    hit(r,'לוחצים על Create','ב־Home, בקבוצת Block, לוחצים על סמל יצירת הבלוק.','Create');
    pick(r,'לוחצים בשדה Name','בוחרים שם חדש כדי לשמור גם על החלון המקורי.', 'definition','Name');
    const name={blockName:'win-80'};
    r.frame('מקלידים win-80','בשם הזה נמצא בהמשך את הבלוק בשרטוט הנוכחי.',{popup:'definition',keys:'win-80',...name});
    pick(r,'בוחרים Pick point','תחת Base point לוחצים על Pick point. החלון נסגר זמנית כדי לבחור נקודה בשרטוט.', 'definition','Pick point',name);
    r.click([0,0],'קובעים את נקודת הבסיס','נצמדים ב־Endpoint לפינה השמאלית התחתונה ולוחצים. זו הפינה שתעקוב אחרי הסמן בכל הצבה.',{snap:true});
    pick(r,'בוחרים Select objects','בחלון שנפתח שוב לוחצים על Select objects תחת Objects.', 'definition','Select objects',name);
    r.click([90,30],'מתחילים מסגרת מימין','לוחצים בשטח ריק מעל החלון ומימינו.',{prompt:'Specify opposite corner:'});
    r.click([-10,-10],'מקיפים את כל החלקים','לוחצים משמאל ומתחת לחלון. בודקים שכל הקווים סומנו.',{prompt:'Select objects:',crossing:[[90,30],[-10,-10]],selected:ids});
    const all={...name,objectCount:ids.length};
    r.frame('מאשרים את הבחירה ב־Enter','חוזרים להגדרה ובודקים שמופיעים שמונה פריטים שנבחרו.',{popup:'definition',keys:'Enter',...all});
    pick(r,'מסמנים Convert to block','כך גם הקווים שכבר נמצאים בשרטוט יהפכו למופע של הבלוק.', 'definition','Convert to block',all);
    pick(r,'לוחצים OK','ההגדרה נשמרת בשרטוט הנוכחי.', 'definition','OK',all);
    r.drawing.clear();
    const id=r.put(block('win-80',parts,'window'));
    r.click([40,6],'בודקים בלחיצה אחת','לוחצים על קו אחד. כל החלון מסומן יחד ונקודת האחיזה מופיעה בפינה שבחרנו.',{selected:[id],gripPoints:[[0,0]]});
    r.end('Esc','מבטלים את הסימון','להצבה נוספת פותחים את Insert ועוברים ל־Current Drawing.');
    r.frame('מזהים את הבלוק החדש','האריח win-80 זמין לשימוש חוזר באותו שרטוט.',{popup:'windows',choice:'win-80',paletteFocus:'win-80',windowExercise:true});
  });

  add({
    id:'dynamic-block',name:'Block Properties',he:'שינוי רוחב בבלוק מתכוונן',icon:'tool-quick-properties',
    path:'Properties › Custom',keys:'Ctrl+1',direct:true,aliases:['בלוק דינמי','דלת מתכווננת','Leaf width','מאפיינים'],
    does:'משנים את רוחב הכנף במופע שהוגדר עם אפשרות כזאת. בודקים קודם מה השדה מודד.',
    steps:[
      [null,'בוחרים את הדלת ופותחים Properties בעזרת Ctrl+1 אם החלונית סגורה.'],
      ['Custom','מאתרים את שדה הרוחב. השם והאפשרויות תלויים בהגדרת הבלוק.'],
      [null,'לפתח 90 עם משקופים של 5 בכל צד מזינים 80 אם השדה מייצג כנף, או 90 אם הוא מייצג את הפתח כולו. מאשרים ב־Enter.'],
      [null,'מודדים ב־Distance מהציר עד הקצה החופשי של הכנף ובודקים את הרוחב הכולל.']
    ],
    tips:['זו דוגמה לבלוק מתכוונן. בחלק מהבלוקים אפשר לבחור רק מתוך רשימת מידות מוגדרת.'],
    trouble:['אין שדה רוחב ניתן לעריכה? ייתכן שזה בלוק קבוע. חפשו מידה מתאימה בספרייה.'],
    practice:'בחרו דלת ובדקו אם קיים שדה רוחב. אם יש, שנו מידה בעותק תרגול ומדדו מה השתנה. אם אין, מצאו אריח ברוחב מתאים.',
    lessons:[['door-placement','בדיקת רוחב הכנף במאפיינים']]
  },view(45,30,250),r=>{
    const selection={selected:['door'],gripPoints:[[0,0]]};
    r.put(block('Door',doorParts(70),'door'),'door');
    r.frame('בודקים דלת מתכווננת','זו דוגמה לבלוק שמאפשר לשנות רוחב כנף. נרחיב את הכנף מ־70 ל־80 ס״מ ונשמור על שני משקופים של 5 ס״מ.');
    r.click([5,36],'בוחרים את הדלת','לוחצים על הכנף ומוודאים שכל המופע נבחר.',selection);
    const rows=n=>['Block Reference','Custom','Leaf width      '+n];
    r.frame('פותחים מאפיינים ב־Ctrl+1','אם החלונית כבר פתוחה, משאירים אותה פתוחה. מחפשים את קבוצת Custom.',{keys:'Ctrl+1',panel:panel('Properties',rows(70),1),...selection});
    choose(r,'בודקים מה השדה מודד','בדוגמה השדה Leaf width קובע את אורך הכנף. לוחצים על הערך 70 כדי לערוך אותו.', 'Properties',rows(70),2,selection);
    r.frame('מקלידים 80','לפתח 90 מחסירים שני משקופים של 5. אם הערך הישן אינו מסומן, מסמנים אותו לפני ההקלדה.',{keys:'80',panel:panel('Properties',rows(80),2),...selection});
    r.put(block('Door',doorParts(80),'door'),'door');
    r.frame('מאשרים ב־Enter','הכנף והקשת גדלו והמשקוף הימני התרחק. כל משקוף נשאר ברוחב 5.',{keys:'Enter',...selection});
    r.end('Esc','מבטלים את הבחירה ובודקים','מודדים בעזרת Distance מהציר לקצה הכנף. התוצאה הצפויה היא 80 ס״מ. כולל המשקופים הרוחב הוא 90 ס״מ.');
  });

  add({
    id:'units',name:'Units',he:'בדיקת יחידות בהכנסת בלוק',icon:'tool-units',
    path:'A › Drawing Utilities › Units',keys:'UNITS',aliases:['Unitless','Insertion Scale','יחידות הכנסה','מילימטרים','סנטימטרים'],
    does:'בודקים את יחידות המקור והיעד כשבלוק נכנס גדול או קטן מהצפוי.',
    steps:[
      [null,'לוחצים על ה־A האדומה למעלה משמאל, בוחרים Drawing Utilities ואז Units.'],
      ['Insertion scale','קוראים את Units to scale inserted content. בודקים גם את יחידת הבלוק או קובץ המקור ואת המידות שבהן צויר בפועל.'],
      [null,'בדוגמת הכיתה בלבד החלפנו Millimeters ב־Unitless ואישרנו ב־OK. אם מופיעה הודעת Lighting – Insert Units, בוחרים Continue.'],
      [null,'מציבים עותק לבדיקה ומודדים אורך מוכר בעזרת Distance. שינוי ההגדרה לבדו משאיר את הקווים הקיימים באורכם.']
    ],
    tips:['מטר אחד מיוצג על ידי 100 בשרטוט בסנטימטרים ועל ידי 1,000 בשרטוט במילימטרים. המרה אוטומטית יכולה להתרחש גם כשהמקדם שהקלדנו הוא 1.','Unitless משאיר את יחידת ההכנסה ללא הגדרה מפורשת. גם הגדרות ברירת המחדל של המקור והיעד עשויות להשפיע.'],
    trouble:['המידה עדיין שונה מהצפוי? בדקו באילו יחידות שורטט כל קובץ ומהם מקדמי ההצבה. מדדו לפני שתוסיפו שינוי גודל נוסף.'],
    practice:'פתחו Units בקובץ תרגול ורשמו את יחידת ההכנסה. צאו ב־Cancel ומדדו חלון שרוחבו ידוע כמטר. בשרטוט בסנטימטרים מצפים ל־100.',
    lessons:[['units','יחידות ההכנסה בדוגמת הכיתה']]
  },view(50,10,180),r=>{
    r.put(block('Window',windowParts(100),'window'));
    r.frame('בודקים את יחידות ההכנסה','החלון כבר מצויר. נבדוק מה מוגדר לקראת הכנסת פריט נוסף. שינוי ההגדרה כאן הוא דוגמת הכיתה בלבד.');
    hit(r,'פותחים את תפריט היישום','לוחצים על האות A האדומה בפינה השמאלית העליונה.','Application');
    choose(r,'בוחרים Drawing Utilities','נכנסים לכלים של השרטוט הנוכחי.', 'Application',['Open','Save','Drawing Utilities ▸'],2);
    choose(r,'פותחים Units','לוחצים על Units כדי לראות את הגדרות היחידות.', 'Drawing Utilities',['Units','Audit','Purge'],0);
    const rows=unit=>['Insertion scale','Units to scale inserted content',unit+' ▾','OK','Cancel'];
    choose(r,'קוראים את יחידת ההכנסה','כאן מופיע Millimeters. לוחצים על החץ. אם רק בודקים אפשר לסגור ב־Cancel בלי לשנות דבר.', 'Drawing Units',rows('Millimeters'),2);
    choose(r,'בתרגיל הכיתה בוחרים Unitless','הבחירה משאירה את יחידת ההכנסה ללא הגדרה מפורשת. בקובץ אחר מתאימים את ההגדרה ליחידות העבודה שלו.', 'Insertion scale',['Unitless','Inches','Millimeters','Centimeters','Meters'],0);
    choose(r,'מאשרים ב־OK','אם מופיעה הודעת Lighting – Insert Units, בוחרים Continue.', 'Drawing Units',rows('Unitless'),3);
    r.frame('החלון הקיים נשאר באותו גודל','בודקים גם את יחידות המקור. אחרי הצבה חדשה מודדים אורך מוכר בעזרת Distance. חלון של מטר בשרטוט בסנטימטרים צריך להימדד 100.');
  });

  return guides;
}

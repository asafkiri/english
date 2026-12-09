// Small, independent drawings. The written steps and the recording share the
// same instructions, including which question AutoCAD asks before each input.
import {fontSteps} from './font-steps.mjs';

export function annotateGuides({builder, line, rectangle, view}) {
  const result = [];
  const txt = (a, text, size = 24, angle = 0, color = 'wall') => ({type:'text', a, text, size, angle, color});
  const dim = (x, end, at = -50, labelSize = 30) => ({type:'dim', labelSize, a:[x,0], b:[end,0], at, orientation:'h', color:'dim'});
  const tool = tool => ({tool, target:'tool', mouse:'left'});
  const panel = (title, rows, active, click = true) => ({
    panel:{title, rows, active}, ...(click ? {target:'panel', mouse:'left'} : {})
  });
  function add(data, camera, run) {
    const {refs, ...page} = data;
    const make = () => {
      const r = builder(page.name + ' · ' + page.he, page.id, camera);
      run(r);
      // Show the uncommitted value on the previous drawing. Only Enter changes the model.
      const actions=[];
      for(const f of r.frames){
        if(Array.isArray(f.keys)&&f.keys.length===2&&f.keys[1]==='Enter'){
          const prev=actions.at(-1),value=f.keys[0];
          const entry={...prev,title:'מקלידים '+value,detail:'בודקים את הערך לפני האישור.',keys:value,mouse:null,target:null,recent:[],motion:null};
          if(prev.panel){
            const panel=f.panel||prev.panel,rows=[...panel.rows],i=panel.active;
            rows[i]=rows[i].replace(/\S+$/,value);
            entry.panel={...panel,rows};
          }else if(value==='אור'){
            entry.preview=f.scene.filter(g=>g.id==='word');
            entry.detail='עוברים לעברית וכותבים בשורה שנפתחה.';
          }else entry.typed=value;
          actions.push(entry);
          f.keys='Enter';f.title='מאשרים ב־Enter';
        }
        if(['properties','quick-properties'].includes(page.id)&&f.panel?.title.includes('Properties')){
          f.panel.dock=true;
          f.camera=page.id==='properties'?view(46,80,560):view(40,82,410);
          f.selected=['word'];
        }
        actions.push(f);
      }
      r.frames=actions;
      return r;
    };
    result.push({group:'annotate', ...page, make,
      lessons:refs.map(([id,label]) => ['technical-drawing/3/'+id,'שיעור 3 · '+label]),
      steps:make().frames.map((f,i,frames) => {
        const ask = frames[i-1]?.prompt;
        return [ask && ask !== 'Command:' && ask !== f.prompt ? ask : null, f.title+(/[.!?]$/.test(f.title)?' ':'. ')+f.detail];
      })
    });
  }
  function opening(r, len = 260, end = 350, total = 700) {
    r.put(rectangle([0,0],[len,20]),'left');
    r.put(rectangle([end,0],[total,20]),'right');
  }
  const wallView = view(350,0,840);
  const wordView = view(110,85,410);
  add({
    id:'distance', name:'Distance', he:'מדידת מרחק', icon:'door-distance',
    keys:'DI', path:'Home › Utilities › Measure › Distance', aliases:['Measure','DIST','מדידה','רוחב פתח'],
    does:'בודקים מרחק בין שתי נקודות. המספר מופיע בזמן המדידה והשרטוט נשאר נקי.',
    tips:['הקיצור DI מפעיל את הפקודה DIST ישירות. בהדמיה פותחים את רשימת המדידות בסרגל.', 'כדי שהמספר יישאר על התוכנית מוסיפים מידה עם Linear.'],
    trouble:['קיבלתם מספר כמעט נכון? הפעילו הצמדות ב־F3 ובדקו ש־Endpoint מסומן. מדדו בין שתי הפינות שעל אותו צד של הקיר.'],
    practice:'שרטטו מלבן ברוחב 80 ובגובה 60. מדדו צלע ארוכה ואחר כך את האלכסון. התוצאות צריכות להיות 80 ו־100.',
    refs:[['use-distance','מדידת פתח'],['door-placement','בחירת דלת לפי הרוחב']]
  },view(305,10,310),r => {
    r.put(rectangle([170,0],[260,20]),'left');
    r.put(rectangle([350,0],[440,20]),'right');
    const a=[260,0], b=[350,0];
    r.frame('מה רוחב הפתח?', 'בתוכנית הזאת כל יחידה היא סנטימטר. נמדוד בין שתי הפינות התחתונות משני צדי הפתח.');
    r.frame('פותחים את Utilities','בלשונית Home מחפשים את סמל הסרגל. אם הקבוצה כבר פתוחה, עוברים לחץ שמתחת ל־Measure.',tool('Utilities'));
    r.frame('פותחים את החץ של Measure','לוחצים על החץ כדי לבחור מה למדוד.',{tool:'Utilities',popup:'utilities',choice:'Measure',mouse:'left'});
    r.frame('בוחרים Distance','לוחצים על השורה השנייה, מתחת ל־Quick.',{popup:'measure',choice:'Distance',mouse:'left',prompt:'Specify first point:'});
    r.click(a,'מצמידים לקצה השמאלי','מחכים לריבוע הירוק בפינה התחתונה ולוחצים.',{snap:true,prompt:'Specify second point:'});
    r.click(b,'מצמידים לקצה הימני','לוחצים על הפינה שממול. בתוצאה קוראים Distance = 90, כלומר רוחב הפתח 90 ס״מ.',{snap:true,guide:line(a,b),prompt:'Distance = 90.0000'});
    r.end('Esc','חוזרים לשרטוט','המדידה הסתיימה. שני חלקי הקיר נשארו כפי שהיו.');
  });
  add({
    id:'linear',name:'Linear',he:'הוספת מידה לקיר',icon:'tool-linear',
    keys:'DIMLINEAR',path:'Annotate › Dimensions › Linear', aliases:['Dimension Style','DLI','מידה קווית','סגנון מידות'],
    does:'מציגים על השרטוט מידה אופקית או אנכית. שתי לחיצות קובעות מה מודדים והשלישית קובעת היכן יופיע המספר.',
    tips:['בטמפלט של התרגיל עובדים בשכבת dim. הסגנון my dim 1-50 קובע את מראה המידות ומגיע עם הטמפלט.', 'למידה אנכית בוחרים קצה תחתון ועליון ומזיזים את הסמן לצד הקיר.'],
    trouble:['המידה יצאה אפס? בדקו אם בחרתם פינות זו מעל זו והזזתם את הסמן למעלה. הזיזו אותו לצד כדי להציג את הגובה.'],
    practice:'שרטטו מלבן ברוחב 200 ובגובה 100. הציבו מידה מתחתיו ומידה מימינו. בדקו שמופיעים 200 למטה ו־100 בצד.',
    refs:[['use-linear','הצבת מידה'],['dimensions','סגנון ומיקום קווי המידה']]
  },view(130,-12,390),r => {
    r.put(rectangle([0,0],[260,20]),'left');
    const a=[0,0],b=[260,0];
    r.frame('מציבים מידה מתחת לקיר','הקיר באורך 260 ס״מ. בטמפלט בוחרים קודם את שכבת המידות dim. בדוגמה היא כבר פעילה.',{layer:'dim'});
    r.state.tab='Annotate';
    r.frame('פותחים את Annotate','לוחצים על הלשונית העליונה ומאתרים את קבוצת Dimensions.',tool('Annotate'));
    r.frame('בודקים את סגנון המידות','פותחים את החץ ליד שם הסגנון. אם עובדים בקובץ ריק אפשר לתרגל עם הסגנון הקיים.',tool('Dimension Style List'));
    r.frame('בטמפלט בוחרים my dim 1-50','הדוגמה ליד השם מראה איך ייראו המספר וקצות הקו.',{popup:'styles',choice:'my dim 1-50',mouse:'left'});
    r.frame('לוחצים על Linear','מחפשים את סמל קו המידה בקבוצת Dimensions.',{...tool('Linear'),prompt:'Specify first extension line origin:'});
    r.click(a,'בוחרים פינה שמאלית תחתונה','לוחצים כשהריבוע של Endpoint מופיע.',{snap:true,prompt:'Specify second extension line origin:'});
    r.click(b,'בוחרים פינה ימנית תחתונה','שתי הפינות קובעות את המרחק.',{snap:true,prompt:'Specify dimension line location:'});
    r.frame('מזיזים את העכבר למטה','מרחיקים את המספר מהקיר עד שקל לקרוא אותו.',{mouse:'move',point:[72,-50],preview:[dim(0,260,-50,19)]});
    r.put(dim(0,260,-50,19),'width');
    r.click([72,-50],'לוחצים להצבת המידה','המספר 260 נשאר על השרטוט. הפקודה הסתיימה.',{recent:['width']});
    for (const f of r.frames) f.layer='dim';
  });
  for (const grip of [false,true]) add({
    id:grip?'continue-grip':'continue',name:grip?'Continue Dimension':'Continue',
    he:grip?'המשך מידה מהידית הכחולה':'שרשרת מידות',icon:'tool-continue',
    keys:grip?'ריחוף על ידית הקצה':'DIMCONTINUE',direct:grip,
    path:grip?'בחירת מידה › ידית בקצה › Continue Dimension':'Annotate › Dimensions › Continue',
    aliases:['DCO','המשך מידה','שרשרת','Grip'],
    does:grip?'חוזרים למידה קיימת ובוחרים מאיזה קצה להמשיך את השרשרת.':'ממשיכים מהמידה האחרונה. בכל לחיצה על הקצה הבא נוסף מרחק באותה שורה.',
    tips:['מחברים את המידות ומשווים לאורך הכולל של הקיר. כאן 260 ועוד 90 ועוד 350 שווים 700 ס״מ.'],
    trouble:['השרשרת ממשיכה ממידה אחרת? לחצו Esc, בחרו את המידה הרצויה ורחפו מעל ידית הקצה שממנה רוצים להמשיך.'],
    practice:'צרו שלושה קטעים צמודים באורכים 40, 20 ו־60. הציבו Linear על הראשון והמשיכו לשני הקצוות הבאים. בדקו שסכום שלוש המידות הוא 120.',
    refs:[['use-continue','המשך שרשרת'],['dimensions','בדיקת הסכום והמשך מידית']]
  },wallView,r => {
    opening(r);r.put(dim(0,260),'first');
    const ask='Specify a second extension line origin or [Undo/Select]:';
    r.frame('מתחילים ממידה אחת של 260','זאת המידה הראשונה שהצבנו עם Linear. נוסיף את רוחב הפתח ואת קטע הקיר הימני.');
    if(grip) {
      const point=[260,-50], selection={selected:['first'],gripPoints:[[0,0],[260,0],[0,-50],point]};
      r.click([75,-50],'בוחרים את קו המידה','לוחצים על קו המידה 260. ריבועים כחולים מופיעים בקצוות.',selection);
      r.frame('מרחפים על הידית הימנית','עוצרים מעל הריבוע שבקצה הימני של קו המידה בלי ללחוץ. מחכים לתפריט.',{...selection,point,mouse:'move',gripMenu:true});
      r.frame('לוחצים על Continue Dimension','המידה הבאה תתחיל בדיוק בקצה שבחרנו.',{...selection,point,mouse:'left',gripMenu:true,target:'gripContinue',prompt:ask});
    } else {
      r.state.tab='Annotate';
      r.frame('פותחים את Annotate','מיד אחרי הצבת המידה הראשונה מאתרים למעלה את קבוצת Dimensions.',tool('Annotate'));
      r.frame('לוחצים על Continue','אם מופיע Baseline, פותחים את החץ שלידו ובוחרים Continue. התוכנה ממשיכה מהמידה האחרונה.',{...tool('Continue'),prompt:ask});
    }
    r.put(dim(260,350),'gap');
    r.click([350,0],'לוחצים בקצה הרחוק של הפתח','נצמדים לפינה התחתונה בצד ימין של הפתח. מתווספת מידה של 90 ס״מ.',{snap:true,recent:['gap'],prompt:ask});
    r.put(dim(350,700),'last');
    r.click([700,0],'ממשיכים עד סוף הקיר','לוחצים על הפינה הימנית התחתונה. אורך הקטע האחרון 350 ס״מ.',{snap:true,recent:['last'],prompt:ask});
    r.end('Esc','מסיימים ובודקים את הסכום','260 ועוד 90 ועוד 350 נותנים 700 ס״מ, בדיוק רוחב הדירה.');
    for (const f of r.frames) f.layer='dim';
  });
  add({
    id:'text',name:'Text',he:'כתיבת שורה אחת',icon:'tool-text',keys:'TEXT',path:'Home › Annotation › Text › Single Line',
    aliases:['Single Line','כיתוב','גובה אות','זווית טקסט'],
    does:'כותבים שם לחדר או הערה קצרה. בוחרים נקודת התחלה, גובה וזווית.',
    tips:['בניסוי בכיתה השתמשו בסגנון sivan. צורת האותיות בהדמיה להמחשה ותלויה בגופן המותקן אצלכם.','בזווית 0 השורה אופקית. בזווית 90 היא אנכית בהגדרות הזווית הרגילות.'],
    trouble:['התוכנה דילגה על הגובה? ייתכן שבסגנון הטקסט מוגדר גובה קבוע. קראו מה היא מבקשת לפני הקלדת המספר הבא.'],
    practice:'כתבו ״אור״ בגובה 30 ובזווית 0. ליד המילה כתבו אותה בגובה 50 ובזווית 90. בדקו שהשורה השנייה גדולה ואנכית.',
    refs:[['use-writing','שורת כיתוב'],['text','גובה וזווית'],['fonts','גופני הקורס']]
  },wordView,r => {
    const pt=[65,65];
    r.frame('כותבים את המילה אור','נמקם מילה אופקית ליד חדר. הגובה בתרגיל הוא 30 יחידות שרטוט.');
    r.frame('פותחים את החץ שמתחת ל־Text','בלשונית Home, בקבוצת Annotation, מחפשים את האות A.',{...tool('Text'),dropDown:true});
    r.frame('בוחרים Single Line','זו האפשרות לשורת טקסט אחת.',{...panel('Text',['Multiline Text','Single Line'],1),prompt:'Specify start point of text:'});
    r.click(pt,'לוחצים במקום שבו תתחיל השורה','הנקודה הזאת תהיה הבסיס לכיתוב.',{prompt:'Specify height:'});
    r.frame('מקלידים 30 ולוחצים Enter','אם התוכנה כבר מבקשת זווית, הגובה נקבע בסגנון ומדלגים על הצעד הזה.',{keys:['30','Enter'],prompt:'Specify rotation angle of text:'});
    r.frame('מקלידים 0 ולוחצים Enter','הזווית אפס משאירה את השורה אופקית.',{keys:['0','Enter'],prompt:'Enter text:'});
    r.put(txt(pt,'אור',30),'word');
    r.frame('מקלידים אור ולוחצים Enter','עוברים לעברית לפני ההקלדה. Enter ראשון מסיים את השורה.',{keys:['אור','Enter'],recent:['word'],prompt:'Enter text:'});
    r.end('Enter','לוחצים שוב Enter בשורה הריקה','הפקודה מסתיימת והמילה נשארת במקום שבחרנו.',{point:[180,35]});
  });
  add({
    id:'text-grip',name:'Grip',he:'סיבוב כיתוב בעזרת ידית',icon:'tool-rotate',
    keys:'Space אחרי בחירת הידית',direct:true,path:'בחירת כיתוב › ידית כחולה',aliases:['נקודת אחיזה','Rotate','רווח','ידיות'],
    does:'עורכים כיתוב דרך הריבוע הכחול. מקש הרווח מחליף את פעולת העריכה סביב הנקודה הזאת.',
    tips:['מצבי העריכה כוללים מתיחה, הזזה, סיבוב, שינוי גודל ושיקוף. מביטים בשם הפעולה אחרי כל לחיצה.', 'בסיבוב מוסיפים זווית למצב הנוכחי. כדי לקבוע זווית סופית במישרין אפשר לערוך את Rotation במאפיינים.'],
    trouble:['מקש הרווח חוזר על פקודה קודמת? ודאו שלחצתם על הידית עצמה והיא פעילה.'],
    practice:'בחרו שורת טקסט אופקית. הפעילו את הידית, עברו ל־Rotate וסובבו ב־90 מעלות. ודאו שנקודת ההתחלה נשארה במקום.',
    refs:[['text','החלפת פעולה בידית הכיתוב']]
  },wordView,r => {
    const a=[60,40], sel={selected:['word'],gripPoints:[a]},hot={...sel,hotGrip:a};
    r.put(txt(a,'A1',48),'word');
    r.frame('מסובבים שורה אופקית','נסובב את הכיתוב ב־45 מעלות סביב תחילת השורה.');
    r.click([82,61],'בוחרים את הכיתוב','לוחצים על אחת האותיות. ליד תחילת השורה מופיעה ידית כחולה.',sel);
    r.click(a,'מפעילים את הידית','לוחצים על הריבוע הכחול עצמו. הוא הופך לאדום. בדוגמה המצב הראשון הוא Stretch.',{...hot,prompt:'** STRETCH **'});
    r.frame('לוחצים על רווח','שם הפעולה מתחלף ל־Move. ממשיכים עד שרואים Rotate.',{...hot,keys:'Space',prompt:'** MOVE **'});
    r.frame('עוצרים כשכתוב Rotate','בדוגמה נדרשת עוד לחיצה על רווח. נקודת הבסיס נשארת בידית שבחרנו.',{...hot,keys:'Space',prompt:'** ROTATE ** Specify rotation angle:'});
    r.put(txt(a,'A1',48,45),'word');
    r.frame('מקלידים 45 ולוחצים Enter','הכיתוב מסתובב סביב הידית נגד כיוון השעון בהגדרות הרגילות.',{keys:['45','Enter'],gripPoints:[a],recent:['word'],motion:{type:'rotate',angle:45,origin:a}});
    r.end('Esc','מנקים את הבחירה','אם הידיות עדיין מוצגות לוחצים שוב Esc. הכיתוב נשאר אלכסוני.',{point:[160,50]});
  });
  add({
    id:'quick-properties',name:'Quick Properties',he:'עריכה מהירה של זווית הכיתוב',icon:'tool-quick-properties',
    keys:'Ctrl+Shift+P',direct:true,path:'שורת המצב › Quick Properties',aliases:['מאפיינים מהירים','Rotation','QPMODE'],
    does:'משנים ערך של פריט ישירות בחלונית שנפתחת לידו. כאן משנים שורת טקסט מאנכית לאלכסונית.',
    tips:['הצגת הסמל בשורת המצב והפעלתו הן שתי פעולות שונות. הקיצור מחליף בין מצב פעיל לכבוי.','אפשר לערוך גם את Height לגובה האותיות או את Contents למילה אחרת, לפי השדות הזמינים.'],
    trouble:['השדה חסר? בחרו את שורת הטקסט לבדה ופתחו את חלון המאפיינים המלא עם Ctrl+1.'],
    practice:'שנו את Rotation של שורה קיימת ל־0. ודאו שהיא חזרה למצב אופקי ושהמילה נשארה זהה.',
    refs:[['properties','השדות בחלונית המאפיינים']]
  },wordView,r => {
    const a=[115,45], rows=['Object   Text','Height   50','Rotation   90','Contents   A1'];
    r.put(txt(a,'A1',50,90),'word');
    r.frame('משנים זווית קיימת מ־90 ל־45','נתחיל בכיתוב אנכי. אם Quick Properties כבר פעיל אפשר לעבור ישר לבחירת הכיתוב.');
    r.frame('אם הסמל חסר פותחים את תפריט שורת המצב','לוחצים על שלושת הקווים בקצה הימני למטה.',{mouse:'left',target:'status',statusId:'custom'});
    r.frame('מסמנים Quick Properties','הסימון מוסיף את הכפתור לשורת המצב. לוחצים מחוץ לתפריט כדי לסגור אותו.',panel('Customization',['Object Snap','Quick Properties','Lineweight'],1));
    r.frame('מפעילים את המאפיינים המהירים','לוחצים על הסמל שנוסף או מקישים Ctrl+Shift+P פעם אחת אם האפשרות כבויה.',{keys:'Ctrl+Shift+P'});
    r.click([98,66],'בוחרים את שורת הטקסט','החלונית מציגה את מאפייני הפריט שנבחר. בשדה Rotation מופיע הערך 90.',{selected:['word']});
    r.frames.at(-1).panel={title:'Quick Properties',rows,active:-1};
    r.frame('לוחצים על הערך ליד Rotation','מסמנים את הערך הקיים כדי להחליף אותו.',panel('Quick Properties',rows,2));
    r.put(txt(a,'A1',50,45),'word');
    r.frame('מקלידים 45 ולוחצים Enter','הערך החדש הוא הזווית הסופית של השורה. גובה האות נשאר 50.',{keys:['45','Enter'],...panel('Quick Properties',[...rows.slice(0,2),'Rotation   45',rows[3]],2,false)});
    r.end('Esc','בודקים את השיפוע','הכיתוב כעת אלכסוני ונקודת ההתחלה נשארה במקומה.',{point:[210,40]});
  });
  add({
    id:'properties',name:'Properties',he:'שינוי גובה ותוכן במאפיינים',icon:'tool-quick-properties',
    keys:'Ctrl+1',direct:true,path:'בחירת פריט › Properties',aliases:['מאפיינים מלאים','Height','Contents','Style','Layer','גודל אות'],
    does:'פותחים את חלון המאפיינים המלא ומשנים את הכיתוב בלי לכתוב אותו מחדש.',
    tips:['Rotation מסובב את השורה כולה. Obliquing angle מטה את האותיות בתוך השורה. בדוגמת הכיתה ערך 0 משאיר אותן זקופות. Width factor שולט ברוחב האותיות וערך 1 משאיר את הרוחב הרגיל.', 'Style בוחר סגנון מתוך השרטוט. בתבנית הכיתה אפשר להשוות בין sivan ל־moran.', 'Layer מעביר את הפריט לשכבה אחרת. אם צבע הפריט הוא ByLayer גם הצבע מתעדכן לפי שכבת היעד.'],
    trouble:['השדות תלויים בסוג הפריט. ודאו שבחרתם שורת Text אחת. ל־MText ולבלוקים יש שדות אחרים.'],
    practice:'בחרו מילה בגובה 30. החליפו את התוכן ושנו את הגובה ל־60. פתחו שוב את המאפיינים ובדקו ששני הערכים נשמרו.',
    refs:[['properties','גובה, תוכן, סגנון ושכבה']]
  },view(150,80,480),r => {
    const a=[100,35], rows=['Text','Layer   dim','Contents   A1','Height   50','Rotation   0','Width factor   1','Obliquing angle   0'];
    r.put(txt(a,'A1',50),'word');
    r.frame('מתקנים תווית ומגדילים אותה','נשנה את A1 ל־A2 ונכפיל את גובה האותיות.');
    r.click([124,53],'בוחרים את הכיתוב','לוחצים על השורה שרוצים לערוך.',{selected:['word']});
    r.frame('פותחים מאפיינים עם Ctrl+1','בראש החלונית מוודאים שסוג הפריט הוא Text. אם היא כבר פתוחה משאירים אותה פתוחה.',{keys:'Ctrl+1',...panel('Properties',rows,0,false)});
    r.frame('לוחצים בערך של Contents','מסמנים את התוכן הקיים.',panel('Properties',rows,2));
    const changed=rows.map(x=>x.replace('A1','A2'));
    r.put(txt(a,'A2',50),'word');
    r.frame('מקלידים A2 ולוחצים Enter','הסימון החדש מופיע באותה נקודה.',{keys:['A2','Enter'],recent:['word'],...panel('Properties',changed,2,false)});
    r.frame('לוחצים בערך של Height','כאן הגובה הוא 50. מסמנים את המספר.',panel('Properties',changed,3));
    r.put(txt(a,'A2',100),'word');
    r.frame('מקלידים 100 ולוחצים Enter','גובה האותיות הוכפל. נקודת הבסיס נשארה במקום.',{keys:['100','Enter'],recent:['word'],...panel('Properties',changed.map(x=>x.replace('Height   50','Height   100')),3,false)});
    r.frame('סוגרים את החלונית','לוחצים שוב על Ctrl+1. בודקים שרואים A2 בגובה כפול.',{keys:'Ctrl+1',selected:['word']});
    r.end('Esc','מבטלים את הבחירה','הכיתוב נשאר בגובה 100.',{point:[260,20]});
    for (const f of r.frames) f.layer='dim';
  });
  add({
    id:'text-style',name:'Text Style',he:'בחירת סגנון ושכבה לכיתוב',icon:'tool-text',
    keys:'Ctrl+1',direct:true,path:'Properties › Style / Layer',aliases:['סגנון טקסט','סגנון כיתוב','ByLayer','גופן','פונט'],
    does:'משנים את סגנון האותיות של שורה קיימת ומעבירים אותה לשכבת הכיתוב בתבנית.',
    tips:['סגנון הטקסט קובע בין היתר את הגופן. השכבה קובעת לאיזו קבוצה בשרטוט שייכת השורה.','שמות הסגנונות והשכבות בדוגמה הם מהתרגיל. צורת האותיות והצבע בהדמיה להמחשה. בדקו את התוצאה בקובץ שלכם.'],
    trouble:['הסגנון חסר ברשימה? בדקו שפתחתם את הטמפלט המתאים. התקנת הגופן לבדה אינה יוצרת את סגנון הטקסט בשרטוט.', 'הצבע נשאר זהה? בדקו אם Color מוגדר ByLayer ואם לשתי השכבות יש צבע שונה.'],
    practice:'בחרו שורה בתבנית ושנו רק את Style. בדקו שהשכבה נשארה זהה. עכשיו שנו את Layer ובדקו שהסגנון נשמר.',
    refs:[['properties','בחירת סגנון ושכבה'],['fonts','קובצי הגופן של הקורס']]
  },wordView,r => {
    const a=[60,40], fields=['Layer    dim','Color    ByLayer','Style    sivan'];
    r.put(txt(a,'אור',50,0,'dim'),'word');
    r.frame('מתחילים מכיתוב בתבנית','השורה שייכת לשכבת dim ומשתמשת בסגנון sivan. צורת האותיות והצבע כאן להמחשה.');
    r.click([84,60],'בוחרים את הכיתוב','לוחצים על המילה עצמה.',{selected:['word']});
    r.frame('פותחים מאפיינים עם Ctrl+1','אם החלונית כבר פתוחה, מחפשים בה את השדה Style.',{keys:'Ctrl+1',...panel('Properties · Text',fields,2,false)});
    r.frame('פותחים את הרשימה ליד Style','לוחצים על החץ ליד שם הסגנון הנוכחי.',panel('Properties · Text',fields,2));
    r.frame('בוחרים moran','מסתכלים על צורת האותיות במחשב. הגופן המדויק תלוי בסגנון ובקבצים המותקנים.',panel('Style',['sivan','moran'],1));
    r.frame('פותחים את הרשימה ליד Layer','שימו לב שהסגנון השתנה והשורה עדיין שייכת לשכבת dim.',panel('Properties · Text',[fields[0],fields[1],'Style    moran'],0));
    r.frame('בוחרים בשכבה text','כשהצבע מוגדר ByLayer, הכיתוב יקבל את הצבע של שכבת היעד.',panel('Layer',['dim','text'],1));
    r.put(txt(a,'אור',50,0,'door'),'word');
    r.frame('בודקים את שני השדות','כעת מופיעים moran בשדה Style ו־text בשדה Layer. אפשר לסגור את החלונית עם Ctrl+1.',{...panel('Properties · Text',['Layer    text',fields[1],'Style    moran'],0,false),layer:'text'});
    r.end('Esc','מסיימים את הבחירה','אותה מילה נשארה באותו מקום עם הסגנון והשכבה שבחרנו.',{point:[175,45]});
    for (const f of r.frames.slice(0,7)) f.layer='dim';
  });
  add({
    id:'fonts',name:'Fonts',he:'הוספת גופני הקורס ב־Windows',icon:'tool-open',keys:'Ctrl+C ואז Ctrl+V',direct:true,
    path:'סייר הקבצים › תיקיית Fonts של AutoCAD',aliases:['SHX','גופן','עברית','פונטים','התקנה'],
    does:'מעתיקים את קובצי גופני SHX של הקורס לתיקיית הגופנים של AutoCAD ובודקים מילה מוכרת.',
    tips:['זאת הכנה חד־פעמית למחשב שחסרים בו הגופנים. בכיתה הקבצים היו בכונן Y ובבית פותחים את תיקיית חומרי הקורס ששמרתם.','שמות הכוננים, גרסת התוכנה ומספר הקבצים במסכים הם דוגמה מעמדת הכיתה.'],
    trouble:['כבר קיים קובץ באותו שם? שמרו עותק לפני החלפה. אם חסרה הרשאת כתיבה פנו לבעל ההרשאה.', 'אם הכתב עדיין משובש בדקו לאיזה גופן מפנה סגנון הטקסט. הכיוון של הקלדה בעברית הוא נושא נפרד, וההגדרה המדויקת מהשיעור טרם אומתה.'],
    practice:'פתחו שרטוט מהקורס ובדקו מילה מוכרת. אם היא מוצגת היטב והגופן זמין, אין צורך להעתיק שוב.',
    refs:[['fonts','תיקיות המקור והיעד'],['text','בדיקת הכיתוב']]
  },wordView,r => {
    r.frame('מאתרים את גופני הקורס','סוגרים את AutoCAD לפני ההעתקה. בבית פותחים את תיקיית הקורס המקומית. בהדמיה רואים את כונן הכיתה.');
    for (const [desktop,choice,title,detail,mouse,keys] of fontSteps) {
      if (['copying','permission'].includes(desktop)) continue;
      const caution = desktop==='replace' ? 'בכיתה החליפו את הכפילויות. בבית בודקים מה קיים ומגבים לפני החלפה. אם אין צורך להחליף, בוחרים לדלג.' : detail;
      r.frame(title,caution,{desktop,choice,mouse:desktop==='replace'?null:mouse,keys});
    }
    r.put(txt([55,65],'אור',42),'word');
    r.frame('פותחים מחדש ובודקים','מפעילים את AutoCAD ופותחים את השרטוט. מוודאים שהאותיות של מילה מוכרת קריאות. המילה כאן להמחשה בלבד.');
  });
  add({
    id:'mirrtext',group:'extra',name:'MIRRTEXT',he:'שמירת כיתוב קריא בשיקוף',icon:'tool-mirror',keys:'MIRRTEXT',path:'שורת הפקודה › MIRRTEXT',
    aliases:['כתב מראה','טקסט הפוך','Mirror'],
    does:'הרחבה לשיקוף. מגדירים איך ייראה עותק של שורת טקסט עצמאית בפעולת Mirror הבאה.',
    tips:['הערך 0 שומר על כיוון הקריאה המקורי. הערך 1 משקף גם את צורת האותיות. ההגדרה נשמרת בשרטוט.','זהו תרגיל משלים ל־Mirror. ההגדרה המדויקת שהודגמה בכיתה לכיוון ההקלדה בעברית לא זוהתה.'],
    trouble:['שינוי הערך משפיע על שיקופים חדשים. אם הכיתוב כבר התהפך, בטלו את השיקוף וחזרו עליו. טקסט קבוע בתוך בלוק עשוי להתהפך גם בערך 0.'],
    practice:'כתבו A1 כשורת Text נפרדת. הגדירו MIRRTEXT לערך 0 ושקפו סביב קו אנכי תוך שמירת המקור. בדקו ששתי המילים קריאות.',
    refs:[['use-mirror','שיקוף'],['text','שורת טקסט עצמאית']]
  },view(150,60,420),r => {
    const axis=line([150,0],[150,125]), sel={selected:['word']};
    r.put(txt([32,45],'A1',42),'word');r.put(axis,'axis');
    r.frame('הרחבה לשיקוף טקסט','משמאל לקו העזר יש שורת Text עצמאית. ניצור עותק מימין שהאותיות בו יישארו קריאות.');
    r.frame('מקלידים MIRRTEXT ולוחצים Enter','מתחילים כשאין פקודה פעילה. בשורה התחתונה יופיע הערך הנוכחי.',{keys:['MIRRTEXT','Enter'],prompt:'Enter new value for MIRRTEXT:'});
    r.frame('מקלידים 0 ולוחצים Enter','מעתה השיקוף של השורה ישמור על כיוון הקריאה שלה. עדיין אין שינוי בשרטוט.',{keys:['0','Enter']});
    r.frame('לוחצים על Mirror','בלשונית Home בקבוצת Modify מפעילים שיקוף.',{...tool('Mirror'),prompt:'Select objects:'});
    r.click([52,67],'בוחרים רק את הכיתוב','לוחצים על אחת האותיות.',{...sel,prompt:'Select objects:'});
    r.frame('מאשרים את הבחירה ב־Enter','כעת בוחרים שתי נקודות על ציר השיקוף.',{...sel,keys:'Enter',prompt:'Specify first point of mirror line:'});
    r.click(axis.a,'נצמדים לקצה התחתון','לוחצים עם Endpoint.',{...sel,snap:true,prompt:'Specify second point of mirror line:'});
    r.click(axis.b,'נצמדים לקצה העליון','שתי הנקודות מגדירות ציר אנכי.',{...sel,snap:true,prompt:'Erase source objects? [Yes/No]:'});
    r.put(txt([210,45],'A1',42),'copy');
    r.frame('בוחרים No כדי לשמור על המקור','מקלידים N ולוחצים Enter. בשני צדי הקו אפשר לקרוא A1 באותו כיוון.',{keys:['N','Enter'],recent:['copy']});
  });
  // Supplementary exercises, using a metric sheet and a centimetre model.
  // Paper geometry is in mm. A 1200 × 600 cm rectangle therefore occupies
  // exactly 100 × 50 mm when the viewport Custom Scale is 10 / 120.
  const paperView=view(148.5,105,470);
  const viewport=rectangle([21,48],[276,188],'door');
  const ref=[['plan','תוכנית הדירה לתרגול נוסף']];
  function sheet(r, scale=10/120) {
    r.put(rectangle([0,0],[297,210]),'paper');
    r.put(rectangle([10,10],[287,200]),'border');
    r.put(viewport,'viewport');
    r.put(rectangle([148.5-600*scale,118-300*scale],[148.5+600*scale,118+300*scale]),'plan');
  }
  function titleBlock(r, scale) {
    r.put(rectangle([156,10],[287,42]),'title');
    r.put(line([230,10],[230,42]),'divider');
    r.put(txt([164,22],'PLAN',13),'label');
    r.put(txt([236,22],scale,13),'ratio');
  }
  function startLayout(r) {
    r.frame('פותחים את לשונית Layout1','לוחצים למטה ליד Model. אם שם הגיליון שונה בוחרים בגיליון המתאים.',{target:'layouttab',mouse:'left'});
  }
  function paperMode(r) {
    for(const f of r.frames.slice(2)) f.layout=true;
  }
  add({
    id:'layout',group:'extra',name:'Layout',he:'קנה מידה בחלון התצוגה',icon:'tool-layout',
    keys:'Ctrl+1 למאפייני החלון',direct:true,path:'Layout › Viewport › Properties',
    aliases:['Viewport','חלון תצוגה','1:120','Custom Scale','קנה מידה','גיליון'],
    does:'תרגיל משלים בהכנת גיליון בקנה מידה 1:120. מכוונים את התצוגה על הנייר ומשאירים את הגודל המקורי במודל.',
    tips:['חלון התצוגה הוא המסגרת שדרכה רואים את המודל על הגיליון. הדוגמה מתחילה בגיליון קיים עם חלון שכבר מציג את השרטוט.', 'כאן כל יחידה במודל היא ס״מ וכל יחידה בגיליון היא מ״מ. ס״מ אחד הוא 10 מ״מ, ולכן מקדם החלון הוא 10 חלקי 120. אם גם המודל במ״מ, המקדם הוא 1 חלקי 120.','הגיליון עצמו יודפס ביחס 1:1. בחירת 1:120 גם בהדפסת הגיליון תקטין שוב את התוכנית.'],
    trouble:['אין מסגרת לתצוגה? בגיליון מפעילים MVIEW, לוחצים בשתי פינות נגדיות ליצירת חלון ומוודאים שהתוכנית נראית בו.', 'הגלגלת שינתה את הגודל? חזרו למאפייני החלון, תקנו את קנה המידה ונעלו את התצוגה.'],
    practice:'במודל ששורטט בס״מ סמנו אורך של 1200. אחרי הגדרת החלון והדפסת הגיליון בגודל אמיתי, האורך על הנייר צריך להיות 100 מ״מ.',
    refs:ref
  },paperView,r=>{
    r.put(rectangle([0,0],[1200,600]),'model');
    const modelView=view(600,300,1600);
    r.frame('הרחבה לדוגמה של 1:120','במודל שרטטנו מלבן באורך 1200 ס״מ. בגיליון המוגדר במ״מ יש חלון קיים. נרצה שהמלבן יודפס באורך 100 מ״מ.');
    startLayout(r);
    r.frames[0].camera=r.frames[1].camera=modelView;
    r.drawing.clear();sheet(r,0.05);
    r.click([76,24],'עובדים בשטח הנייר','אם אתם בתוך חלון התצוגה לחצו פעמיים מחוץ לו. ודאו שמופיע PAPER בשורת המצב.',{mouse:'double-left'});
    r.click([21,110],'בוחרים את מסגרת חלון התצוגה','לוחצים פעם אחת על המסגרת הפנימית המקיפה את התוכנית.',{selected:['viewport']});
    const fields=['Viewport','Display Locked    No','Custom Scale    0.05'];
    r.frame('פותחים מאפיינים עם Ctrl+1','מוודאים שמופיע Viewport. אם Display Locked מסומן Yes, מחליפים זמנית ל־No.',{keys:'Ctrl+1',...panel('Properties',fields,1,false)});
    r.frame('לוחצים בערך של Custom Scale','במודל כל יחידה היא ס״מ ובגיליון מ״מ. לכן מחלקים 10 ב־120 ומקבלים בערך 0.0833333333.',panel('Properties',fields,2));
    sheet(r);
    r.frame('מקלידים 0.0833333333 ומאשרים ב־Enter','רוחב המלבן בגיליון הוא כעת 100 מ״מ.',{keys:['0.0833333333','Enter'],recent:['plan']});
    r.frame('בודקים את המיקום בתוך החלון','אם צריך למרכז, נכנסים לחלון בלחיצה כפולה, גוררים בגלגלת לחוצה וחוזרים לנייר בלחיצה כפולה מחוץ לחלון. כאן המלבן כבר במרכז.',{point:[125,55]});
    r.frame('נועלים את התצוגה','בוחרים שוב במסגרת אם צריך. במאפיינים מעבירים את Display Locked למצב Yes כדי לשמור על קנה המידה.',panel('Properties',['Viewport','Display Locked    Yes','Custom Scale    0.0833333333'],1));
    r.end('Esc','מסיימים את הבחירה','במודל האורך עדיין 1200 ס״מ. בהדפסת הגיליון ביחס 1:1 נקבל על הנייר 100 מ״מ, כלומר 10 ס״מ.');
    paperMode(r);
  });
  add({
    id:'title-block',group:'extra',name:'Title Block',he:'עדכון טבלת כותרת בגיליון',icon:'tool-layout',
    keys:'לחיצה כפולה',direct:true,path:'Layout › Title Block',aliases:['כותרת','חותמת','טבלת פרטים','Attributes','EATTEDIT'],
    does:'תרגיל משלים במילוי טבלת כותרת קיימת. בדוגמה הטבלה היא בלוק עם שדות עריכים לשם התוכנית ולקנה המידה.',
    tips:['טבלת הכותרת נמצאת בשטח הנייר מחוץ לחלון התצוגה. אם חסרה טבלה ויש לכם בלוק כותרת מתאים לגודל הדף, מציבים אותו בשטח הנייר בעזרת Insert.', 'מספר קנה המידה בטבלה הוא כיתוב. בודקים בנפרד את הגדרת חלון התצוגה.'],
    trouble:['השדות לא הופיעו? הטבלה עשויה להיות טקסט רגיל או בלוק בלי שדות. אם אלה שורות טקסט נפרדות, עורכים כל שורה בלחיצה כפולה.'],
    practice:'בעותק תרגול של גיליון עם טבלת כותרת עריכה, עדכנו את שדה קנה המידה. בדקו שהכיתוב השתנה ושהתוכנית עצמה נשארה באותו גודל.',
    refs:ref
  },paperView,r=>{
    r.frame('הרחבה למילוי כותרת מוכנה','בדוגמה קנה המידה בחלון כבר הוגדר ל־1:120. נעדכן את הכיתוב בטבלה. שמות השדות תלויים בבלוק שלכם.');
    startLayout(r);sheet(r);titleBlock(r,'—');
    r.click([171,28],'פותחים את טבלת הכותרת','בשטח הנייר לוחצים פעמיים על הכותרת. בבלוק עם שדות עריכים נפתח עורך המאפיינים של הבלוק.',{mouse:'double-left'});
    r.frame('בוחרים את שדה קנה המידה','בדוגמה שם התוכנית הוא PLAN ושדה קנה המידה נקרא SCALE.',panel('Enhanced Attribute Editor',['TITLE      PLAN','SCALE     —','Value','OK'],1));
    r.frame('לוחצים בשדה Value','מחליפים את הערך הקיים ב־1:120. באותה דרך אפשר לעדכן גם את שם התוכנית.',panel('Enhanced Attribute Editor',['TITLE      PLAN','SCALE     —','Value      1:120','OK'],2));
    r.frame('לוחצים על OK','השינוי יופיע בטבלה בגיליון.',panel('Enhanced Attribute Editor',['TITLE      PLAN','SCALE     1:120','Value      1:120','OK'],3));
    titleBlock(r,'1:120');
    r.frame('בודקים את הטבלה','מימין למטה מופיע 1:120. התוכנית שבתוך החלון נשארה באותו גודל.',{recent:['ratio'],point:[100,48]});
    paperMode(r);
  });
  add({
    id:'plot',group:'extra',name:'Plot',he:'שמירת גיליון להדפסה ב־PDF',icon:'tool-print',
    keys:'Ctrl+P',direct:true,path:'Layout › Plot',aliases:['הדפסה','PDF','Print','תצוגה מקדימה','Preview','1:120'],
    does:'תרגיל משלים בייצוא גיליון שכבר הוכן להדפסה. בודקים את גבולות הדף ואת קנה המידה לפני השמירה.',
    tips:['בדוגמה חלון התצוגה מציג את המודל בקנה מידה 1:120. הגיליון עצמו כבר מסודר במידות הנייר ומודפס ביחס 1:1.', 'גם בהדפסה מתוך קורא PDF בוחרים גודל אמיתי או 100% כדי לשמור על המידות.'],
    trouble:['חלק מהמסגרת חסר בתצוגה המקדימה? בדקו את כיוון הדף, גודלו ושולי ההדפסה. חזרו לגיליון וסדרו את התוכן בתוך האזור הניתן להדפסה.'],
    practice:'שמרו PDF ופתחו אותו. ודאו שכל המסגרת והכותרת מופיעות. בדוגמת 1:120, אורך של 12 מטר במציאות צריך להיות 10 ס״מ בהדפסה בגודל אמיתי.',
    refs:ref
  },paperView,r=>{
    r.frame('הרחבה להדפסה מגיליון מוכן','מתחילים מגיליון שקנה המידה בחלון שלו כבר הוגדר. בדוגמה בחרנו דף A4 לרוחב.');
    startLayout(r);sheet(r);titleBlock(r,'1:120');
    const rows=['Printer    DWG To PDF.pc3','Paper    ISO A4 · Landscape','Plot area    Layout','Plot scale    1:1','Preview','OK'];
    // Keep the active setting and its neighbours visible on small screens.
    function plotPanel(i, click=true) {
      const start=Math.max(0,Math.min(i-1,rows.length-3));
      return panel('Plot · Layout1',rows.slice(start,start+3),i-start,click);
    }
    r.frame('פותחים את חלון ההדפסה','מקישים Ctrl+P כשהגיליון הרצוי פעיל.',{keys:'Ctrl+P'});
    r.frame('בוחרים מדפסת PDF','ברשימת Printer/plotter בוחרים למשל DWG To PDF.pc3 או מדפסת AutoCAD PDF זמינה.',plotPanel(0));
    r.frame('מתאימים את הדף לגיליון','בוחרים את גודל הנייר ואת הכיוון המתאימים. בדוגמה A4 במצב Landscape. אם אפשרויות הכיוון מוסתרות מרחיבים את החלון בחץ התחתון.',plotPanel(1));
    r.frame('בוחרים את אזור ההדפסה','בשדה What to plot בוחרים Layout כדי להדפיס את הגיליון המוכן.',plotPanel(2));
    r.frame('מוודאים שקנה המידה של הגיליון הוא 1:1','בדוגמה כל מ״מ בגיליון יודפס כמ״מ אחד על הנייר. קנה המידה של התוכנית כבר נקבע בחלון התצוגה.',{...plotPanel(3,false)});
    r.frame('לוחצים על Preview','בודקים שכל המסגרת נכנסת, שהטקסט קריא ושהקווים הדרושים מופיעים.',plotPanel(4));
    r.frame('בודקים וחוזרים עם Esc','השרטוט כאן ממחיש את מיקום התוכנית והכותרת. בתצוגה המקדימה במחשב בודקים גם את צבעי ההדפסה ועובי הקווים.',{keys:'Esc'});
    r.frame('לוחצים על OK','אם נדרש תיקון חוזרים קודם לגיליון, מתקנים ובודקים שוב.',plotPanel(5));
    r.frame('בוחרים תיקייה ושומרים','נותנים לקובץ שם ולוחצים Save. פותחים את ה־PDF ובודקים שהדף שלם.',panel('Save As',['File name    plan.pdf','Save'],1));
    r.frame('בודקים את קנה המידה על הנייר','מדפיסים בגודל אמיתי. בדוגמה אורך המלבן במציאות הוא 12 מטר, ולכן בהדפסה בקנה מידה 1:120 הוא צריך להיות 10 ס״מ.');
    paperMode(r);
  });
  return result;
}

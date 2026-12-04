// Each written walkthrough follows the same clicks as its recording. Prompts
// belong to the screen *before* a click. The frame shows the screen after it.
export function modifyGuides({builder, line, rectangle, view}) {
  const link = (n, id, label) => ['technical-drawing/' + n + '/' + id, 'שיעור ' + n + ' · ' + label];
  const doorLesson = link(3, 'door-placement', 'התאמת דלת לפתח');
  const chair = link(2, 'armchair', 'הכורסה מדף 13');
  const arc = (a, c, b, cw = false) => ({type:'arc', a, b, c, cw, color:'wall'});
  const block = parts => ({type:'block', parts, color:'wall'});
  const idle = r => Object.assign(r.state, {tool:'', prompt:'Command:'});
  const guide = ({camera, run, ...c}) => {
    const make = () => {
      const r = builder(c.name + ' · ' + c.he, c.id, camera);
      run(r);
      return r;
    };
    const {frames} = make();
    const steps = [];
    for (const [i,f] of frames.entries()) {
      const ask = frames[i-1]?.afterPrompt || frames[i-1]?.prompt;
      // In the written guide, keep the value and its confirming Enter in one instruction.
      if (f.keys === 'Enter' && frames[i-1]?.typed) {
        steps.at(-1)[1] += ' לוחצים Enter. ' + f.detail;
        continue;
      }
      const text = f.target === 'tool' ? f.detail : f.title + '. ' + f.detail;
      steps.push([ask && ask !== 'Command:' ? ask : null, text]);
    }
    return {group:'modify', path:'Home › Modify', ...c, steps, make};
  };
  const choose = (r, word, detail, prompt, extra={}) => {
    r.frame('בוחרים ' + word, detail, {mouse:'left', target:'prompt', option:word.replace(' שוב',''), afterPrompt:prompt, ...extra});
    r.state.prompt = prompt;
  };
  // Rectangle outline as separate straight segments. Transform each vertex,
  // including the door stops, so rotation by an arbitrary angle stays accurate.
  const edges = ([x,y], [u,v]) => {
    const p = [[x,y],[u,y],[u,v],[x,v]];
    return p.map((a,i) => line(a,p[(i+1)%4]));
  };
  const door = (factor=1, angle=0, reflect=false) => {
    const a = angle*Math.PI/180, c = Math.cos(a), s = Math.sin(a);
    const map = ([x,y]) => {
      if (reflect) x = 80-x;
      return [factor*(c*x-s*y),factor*(s*x+c*y)];
    };
    const parts = [...edges([0,0],[4,80]), ...edges([-5,-10],[0,0]), ...edges([80,-10],[85,0])];
    return block([...parts.map(p => line(map(p.a),map(p.b))), arc(map([80,0]),map([0,0]),map([0,80]),reflect)]);
  };
  const selectedDoor = {selected:['door']};
  function selectDoor(r, tool, factor=1) {
    r.pick(tool,'Modify','הדלת היא בלוק אחד.', 'Select objects:');
    r.click([0,40*factor], 'בוחרים את הדלת', 'לוחצים על הכנף. גם הקשת ושני המשקופים מסומנים.', selectedDoor);
    r.state.prompt = tool === 'Mirror' ? 'Specify first point of mirror line:' : 'Specify base point:';
    r.frame('מאשרים ב־Enter','סיימנו לבחור את החלקים שישתנו.', {keys:'Enter', ...selectedDoor});
  }
  function hinge(r, prompt) {
    r.state.prompt = prompt;
    r.click([0,0],'נצמדים לציר הדלת','לוחצים עם Endpoint בתחתית הכנף משמאל. נקודה זו תישאר במקום.', {...selectedDoor,snap:true});
  }
  const filletPrompt = 'Select first object or [Undo/Polyline/Radius/Trim/Multiple]:';
  const second = 'Select second object or shift-select to apply corner:';
  const radius = (r, n) => {
    choose(r, 'Radius', 'בשורת הפקודה למטה לוחצים על Radius כדי לקבוע את רדיוס הפינה.', 'Specify fillet radius:');
    r.type(n, 'מקלידים ' + n, 'זה המרחק ממרכז העיגול אל הקשת.', () => {
      r.state.prompt = filletPrompt;
      return {note:'הרדיוס נשמר. עכשיו בוחרים מה לעגל.'};
    });
  };
  const rounded = (w,h,d) => block([
    line([d,0],[w-d,0]),arc([w-d,0],[w-d,d],[w,d]),
    line([w,d],[w,h-d]),arc([w,h-d],[w-d,h-d],[w-d,h]),
    line([w-d,h],[d,h]),arc([d,h],[d,h-d],[0,h-d]),
    line([0,h-d],[0,d]),arc([0,d],[d,d],[d,0])
  ]);
  const rotation = 'Specify rotation angle or [Copy/Reference]:';
  const scaling = 'Specify scale factor or [Copy/Reference]:';
  return [
    guide({
      id:'explode',name:'Explode',he:'פירוק לחלקים',keys:'X',icon:'tool-explode',aliases:['פיצוץ','פירוק בלוק'],
      does:'מפרקים מלבן כדי לערוך כל צלע בנפרד. הציור נראה זהה, והשינוי מתגלה כשלוחצים על צלע.',
      tips:['אפשר לפרק גם מופע של בלוק שמאפשר פירוק. שאר העותקים בשרטוט נשארים בלוקים.'],
      trouble:['כל המלבן עדיין מסומן? לחצו Esc ונסו לבחור צלע אחת. בבלוק שמכיל בלוקים נוספים ייתכן שהפירוק הראשון חשף רק את החלקים הפנימיים הגדולים.'],
      practice:'צרו מלבן ב־Rectangle. פרקו אותו, בחרו רק את הצלע העליונה ומחקו אותה ב־Delete. צריכות להישאר שלוש צלעות.',
      lessons:[link(3,'use-explode','פירוק מלבני הקיר'),link(3,'car','פירוק מופע המכונית')],
      camera:view(100,42,275),
      run(r) {
        const a=[0,0], b=[200,84];
        r.put(rectangle(a,b),'box');
        r.frame('רוצים לערוך רק את הצלע העליונה','המלבן נוצר ב־Rectangle. כרגע לחיצה על צלע בוחרת את כל המסגרת.');
        r.pick('Explode','Modify','מפעילים את הכלי עם סמל הקובייה המפורקת.','Select objects:');
        r.click([65,84],'בוחרים את המלבן','לוחצים על הצלע העליונה. שימו לב שכל ארבע הצלעות מסומנות יחד.',{selected:['box']});
        r.drawing.delete('box');
        edges(a,b).forEach((s,i)=>r.put(s,'side'+i));
        r.end('Enter','מפרקים ב־Enter','אין רווח בין הקווים, ולכן המלבן נראה בדיוק כמו קודם.');
        r.click([65,84],'בודקים בלחיצה על אותה צלע','עכשיו רק הקו העליון נבחר. רואים נקודות אחיזה בקצוות ובאמצע שלו.',{selected:['side2'],grips:true,gripPoints:[[0,84],[100,84],[200,84]]});
        r.end('Esc','מנקים את הבחירה ב־Esc','נשארו ארבעה קווים עצמאיים. כעת אפשר להזיז כל אחד בנפרד.');
      }
    }),
    guide({
      id:'break',name:'Break',he:'פתיחת רווח בין שתי נקודות',keys:'BR',icon:'tool-break',path:'Home › Modify ▾ › Break',aliases:['קטיעה','שבירה'],
      does:'מסירים קטע מקו לפי נקודת התחלה ונקודת סוף. אפשר לקבוע את רוחב הפתח בהקלדה.',
      tips:['נוח לבחור First point כדי לקבוע בדיוק איפה מתחיל הרווח, גם אם לחצנו במקום אחר בבחירת הקו. בקיר שמצויר בשני קווים חוזרים גם על הפן השני.'],
      trouble:['הפתח התחיל במקום הלא נכון? בלי First point, מקום הלחיצה שבחרה את הקו משמש גם כנקודת החיתוך הראשונה.'],
      practice:'שרטטו קו אופקי באורך 300. התחילו ב־Midpoint וסיימו בהקלדת @60,0 ואחריה Enter. יישארו 150 משמאל ו־90 מימין.',
      lessons:[link(3,'use-break','פתיחת רווח בקיר')],camera:view(150,0,410),
      run(r) {
        r.put(line([0,0],[300,0]),'wall');
        r.frame('פותחים רווח ברוחב 90','יש קו אופקי באורך 300. נתחיל בדיוק באמצע ונפתח ממנו רווח ימינה.');
        r.frame('מרחיבים את Modify','בלשונית Home לוחצים על החץ שליד שם הקבוצה Modify כדי לראות את הכלים הנוספים.',{tool:'Modify',target:'tool',mouse:'left'});
        r.pick('Break','Modify','בוחרים בסמל הקו עם הרווח באמצע.','Select object:');
        r.state.prompt='Specify second break point or [First point]:';
        r.click([45,0],'בוחרים את הקו','אפשר ללחוץ גם קרוב לצד שמאל. בצעד הבא נבחר מחדש איפה יתחיל הפתח.',{selected:['wall']});
        choose(r,'First point','לוחצים על האפשרות בשורת הפקודה. כעת אפשר לקבוע התחלה מדויקת.','Specify first break point:');
        r.state.prompt='Specify second break point:';
        r.click([150,0],'מסמנים את תחילת הפתח','מקרבים את הסמן לאמצע הקו. לוחצים כשמופיע המשולש של Midpoint.',{snap:'mid'});
        r.type('@90,0','מקלידים @90,0','הסימן @ מתחיל מהנקודה שבחרנו. מתקדמים 90 ימינה ונשארים באותו גובה.',()=>{
          idle(r); r.drawing.delete('wall');
          r.put(line([0,0],[150,0]),'left'); r.put(line([240,0],[300,0]),'right');
          return {title:'לוחצים Enter',note:'בהדמיה הקטע הכתום מסמן מה הוסר. הפקודה מסתיימת עם קביעת הנקודה השנייה.',extra:{cut:line([150,0],[240,0])}};
        },{point:[240,0],guide:line([150,0],[240,0])});
        r.frame('בודקים את הרווח','הקטע מ־150 עד 240 נעלם. נשארו שני קווים, באורך 150 משמאל ו־60 מימין.');
      }
    }),
    guide({
      id:'fillet',name:'Fillet',he:'עיגול פינות ברצף',keys:'F',icon:'cad-fillet',aliases:['רדיוס','Multiple','Radius','פילה'],
      does:'מעגלים פינה בין שני קווים. בעזרת Multiple אפשר לעגל כמה פינות באותו רצף.',
      tips:['אם מופיע Chamfer, פתחו את החץ לידו ובחרו Fillet.','רדיוס 0 עם Trim מחבר שני קווים מתאימים לפינה חדה. בכורסה בוחרים 19 בחוץ ו־3 בפנים, כי עובי המסגרת 16.'],
      trouble:['נשארה פינה חדה מתחת לקשת? ודאו שבאפשרות Trim נבחר Trim. אם הקשת פונה לצד הלא נכון, בחרו בכל קו בצד שצריך להישאר.'],
      practice:'שרטטו בצורת ח שלושה קווים באורך 60 כל אחד. עגלו את שתי הפינות העליונות ברדיוס 10. החלק הישר של הגג יתקצר ל־40.',
      lessons:[chair,link(2,'cushions','רדיוסים שונים בכרית')],camera:view(50.5,34,180),
      run(r) {
        r.put(line([0,0],[0,69]),'left'); r.put(line([0,69],[101,69]),'top'); r.put(line([101,69],[101,0]),'right');
        r.frame('מעגלים שתי פינות בכורסה','זה החלק החיצוני של הכורסה מדף 13. נעגל את שתי הפינות העליונות ברדיוס 19.');
        r.pick('Fillet','Modify','מחפשים את סמל הפינה המעוגלת.',filletPrompt);
        choose(r,'Trim','לוחצים על Trim בשורת הפקודה כדי לקבוע מה יקרה לקצוות הישרים.','Enter Trim mode option [Trim/No trim]:');
        choose(r,'Trim שוב','כך הקצוות הישרים יתקצרו בדיוק עד הקשת.',filletPrompt);
        radius(r,19);
        choose(r,'Multiple','בשורת הפקודה מפעילים עיגול של כמה פינות ברצף.',filletPrompt);
        r.state.prompt=second;
        r.click([0,43],'לוחצים בצד שמאל','בוחרים את הקו האנכי ליד הפינה העליונה.',{selected:['left']});
        r.put(line([0,0],[0,50]),'left'); r.put(line([19,69],[101,69]),'top');
        r.put(arc([0,50],[19,50],[19,69],true),'a');
        r.state.prompt=filletPrompt;
        r.click([25,69],'לוחצים על הקו העליון משמאל','הפינה הוחלפה בקשת. בזכות Multiple אפשר להמשיך ישר לפינה השנייה.',{recent:['a']});
        r.state.prompt=second;
        r.click([101,43],'עוברים לצד ימין','בוחרים את הקו האנכי הימני ליד הפינה העליונה.',{selected:['right']});
        r.put(line([101,50],[101,0]),'right'); r.put(line([19,69],[82,69]),'top');
        r.put(arc([82,69],[82,50],[101,50],true),'b');
        r.state.prompt=filletPrompt;
        r.click([76,69],'לוחצים על הקו העליון מימין','שתי הפינות מעוגלות עכשיו באותו רדיוס.',{recent:['b']});
        r.end('Enter','מסיימים ב־Enter','רוחב המסגרת נשאר 101. החלק הישר למעלה הוא 63, כי כל קשת תופסת 19 מהרוחב.');
      }
    }),
    guide({
      id:'fillet-parallel',name:'Fillet',he:'חצי מעגל בין קווים מקבילים',keys:'F',icon:'cad-fillet',aliases:['ידית','קווים מקבילים'],
      does:'סוגרים קצה של ידית בקשת. בשני קווים ישרים ומקבילים המרחק ביניהם קובע את הקוטר.',
      tips:['בכורסה המרחק הוא 16. חצי המרחק הוא 8, ולכן יתקבל רדיוס 8 גם אם הקלדנו קודם רדיוס 3.'],
      trouble:['הקשת נוצרה למעלה? בטלו ב־Ctrl+Z ובחרו את שני הקווים קרוב לקצוות התחתונים. ודאו שהקווים מקבילים.'],
      practice:'שרטטו שני קווים אנכיים נפרדים באותו גובה וברווח 20. חברו למטה בעזרת Fillet. הקשת צריכה לרדת 10 מתחת לקצוות.',
      lessons:[chair],camera:view(8,8,86),
      run(r) {
        r.put(line([0,0],[0,24]),'a'); r.put(line([16,0],[16,24]),'b');
        r.frame('סוגרים את תחתית הידית','נביט רק בקצה של ידית הכורסה. שני הקווים מקבילים וביניהם 16.');
        r.pick('Fillet','Modify','המרחק בין הקווים קובע כאן את הרדיוס אוטומטית.',filletPrompt);
        r.state.prompt=second;
        r.click([0,3],'לוחצים קרוב לתחתית הקו השמאלי','בוחרים את הקו ליד הקצה שרוצים לחבר.',{selected:['a']});
        idle(r); r.put(arc([0,0],[8,0],[16,0]),'cap');
        r.click([16,3],'לוחצים קרוב לתחתית הקו הימני','שני הקצוות מתחברים בחצי מעגל.',{recent:['cap']});
        r.frame('בודקים את הרדיוס','הקוטר הוא 16 ולכן הרדיוס הוא 8. הנקודה הנמוכה של הידית נמצאת 8 מתחת לקצות הקווים המקוריים.');
      }
    }),
    guide({
      id:'fillet-polyline',name:'Fillet',he:'עיגול כל פינות המלבן יחד',keys:'F',icon:'cad-fillet',aliases:['Polyline','כרית'],
      does:'מעגלים בבת אחת את ארבע הפינות של מלבן שנוצר כיחידה אחת.',
      tips:['מלבן רגיל שנוצר ב־Rectangle הוא קו רציף סגור שנקרא Polyline. אם כל פינה צריכה רדיוס אחר, מעגלים בזוגות של צלעות.'],
      trouble:['נבחרה רק צלע אחת? ייתכן שהמלבן מורכב מקווים נפרדים או שכבר פירקתם אותו ב־Explode. אם הרדיוס גדול מדי, הקטינו אותו ובדקו שיש מקום לשתי קשתות לאורך הצלע הקצרה.'],
      practice:'צרו מלבן חד פינות בגודל 60 על 10. עגלו את כל הפינות ברדיוס 4. בצד הקצר יישאר קטע ישר באורך 2.',
      lessons:[link(2,'cushions','כריות מעוגלות מדף 13')],camera:view(30,7,82),
      run(r) {
        r.put(rectangle([0,0],[60,14]),'pad');
        r.frame('מעגלים כרית בארבע הפינות','הכרית היא מלבן אחד בגודל 60 על 14. בכל ארבע הפינות נרצה רדיוס 4.');
        r.pick('Fillet','Modify','מפעילים את כלי עיגול הפינות במצב Trim.',filletPrompt);
        radius(r,4);
        choose(r,'Polyline','לוחצים על Polyline בשורת הפקודה כדי לטפל בכל הפינות יחד.','Select 2D polyline:');
        idle(r); r.put(rounded(60,14,4),'pad');
        r.click([30,14],'לוחצים על צלע אחת של המלבן','כל ארבע הפינות התעגלו בלחיצה אחת. הכרית עדיין נבחרת כיחידה אחת.',{recent:['pad']});
        r.frame('בודקים את הצלע הקצרה','מתוך 14 נשאר קטע ישר באורך 6 בין שתי הקשתות, כי כל קשת תופסת 4.');
      }
    }),
    guide({
      id:'mirror',name:'Mirror',he:'שיקוף והחלפת צד הציר',keys:'MI',icon:'tool-mirror',aliases:['מראה','היפוך','שיקוף דלת'],
      does:'הופכים את צד הציר של דלת בעזרת קו מראה. בסוף בוחרים אם להשאיר גם את המקור.',
      tips:['בפתח אופקי קו המראה עובר אנכית באמצע הפתח. בפתח אנכי הוא עובר אופקית באמצע.','לשמירת שתי הצורות בוחרים No. אם כיתוב רגיל מתהפך בזמן שיקוף, בודקים שהערך של MIRRTEXT הוא 0 לפני שיקוף חדש.'],
      trouble:['הדלת עברה לפתח אחר? ודאו שנצמדתם ל־Midpoint של קו העזר החוצה את הפתח ושבחרתם את כיוון המראה הנכון.'],
      practice:'שרטטו צורת ר וקו עזר אופקי מתחתיה. שקפו לפי שני קצות קו העזר ובחרו No. בדקו שיש שתי צורות משני צדי הקו במרחקים שווים.',
      lessons:[link(3,'use-mirror','שיקוף'),doorLesson],camera:view(40,35,230),
      run(r) {
        const axis=line([40,0],[40,80]), reflected=door(1,0,true);
        r.put(door(),'door');r.put(line([-5,0],[85,0],'window'),'helper');
        r.frame('מעבירים את הציר משמאל לימין','הדלת פתוחה כלפי מעלה. קו העזר הצהוב מחבר בין קצות הפתח. הוא יעזור למצוא את האמצע.');
        selectDoor(r,'Mirror');
        r.state.prompt='Specify second point of mirror line:';
        r.click([40,0],'מסמנים את אמצע הפתח','לוחצים על המשולש של Midpoint באמצע קו העזר. זו הנקודה הראשונה של קו המראה.',{...selectedDoor,snap:'mid'});
        r.state.ortho=true;
        r.frame('מוודאים ש־Ortho פעיל','אם הוא כבוי, לוחצים F8. כך הנקודה הבאה תהיה בדיוק מעל הראשונה.',{...selectedDoor,target:'status',keys:'F8'});
        r.state.prompt='Erase source objects? [Yes/No] <No>:';
        r.click([40,80],'לוחצים ישר מעל האמצע','שתי הנקודות קובעות קו מראה אנכי. הקו המקווקו מדגים את הכיוון. בודקים שהכנף עברה לימין.',{guide:axis,preview:[reflected]});
        r.type('Y','מקלידים Y לבחירת Yes','השאלה היא אם למחוק את המקור. כאן רוצים להשאיר רק את הדלת המשוקפת.',()=>{
          idle(r); r.put(reflected,'door');
          return {title:'מאשרים ב־Enter',note:'הציר עבר ימינה. הקשת נשארה מעל הפתח, כך שהדלת נפתחת לאותו חדר.',extra:{recent:['door'],motion:{type:'mirror',origin:[40,0]}}};
        },{preview:[reflected]});
        r.click([30,0],'בוחרים את קו העזר','לוחצים על החלק הישר בין המשקופים ובודקים שרק הוא מסומן.',{selected:['helper']});
        r.drawing.delete('helper');
        r.end('Delete','מוחקים ב־Delete','נשארת דלת אחת עם הציר בצד ימין.');
      }
    }),
    guide({
      id:'rotate',name:'Rotate',he:'סיבוב בזווית ידועה',keys:'RO',icon:'tool-rotate',aliases:['ציר','זווית סיבוב'],
      does:'מסובבים פריט סביב נקודה שנשארת במקום. בדלת בוחרים את הציר כנקודת הבסיס.',
      tips:['בהגדרה הרגילה זווית חיובית מסובבת נגד כיוון השעון. לרבע סיבוב בכיוון השעון מקלידים מינוס 90.','אם הזווית אינה ידועה, אפשר להעתיק את הכיוון מקו קיים בעזרת Reference.'],
      trouble:['הדלת זזה רחוק מהפתח? נקודת הבסיס היא מרכז הסיבוב. בטלו ובחרו את הציר בעזרת Endpoint.'],
      practice:'שרטטו קו אופקי ימינה. סובבו אותו ב־90 סביב הקצה השמאלי. הקצה השמאלי נשאר במקום והקו פונה למעלה.',
      lessons:[link(3,'use-rotate','סיבוב סביב ציר'),doorLesson],camera:view(0,35,245),
      run(r) {
        const result=door(1,90);
        r.put(door(),'door');
        r.frame('מסובבים דלת ברבע סיבוב','הפתח אופקי והכנף פונה למעלה. נרצה פתח אנכי וכנף שפונה שמאלה.');
        selectDoor(r,'Rotate'); hinge(r,rotation);
        r.type(90,'מקלידים 90','בהגדרות הזווית הרגילות זה רבע סיבוב נגד כיוון השעון. בהדמיה הקווים המקווקווים מראים את הכיוון המבוקש.',()=>{
          idle(r); r.put(result,'door');
          return {title:'מסובבים ב־Enter',note:'הכנף פונה שמאלה. הנקודה שבה בחרנו כציר נשארה בדיוק במקום.',extra:{recent:['door'],selected:[],motion:{type:'rotate',origin:[0,0],angle:90}}};
        },{...selectedDoor,preview:[result]});
      }
    }),
    guide({
      id:'rotate-reference',name:'Rotate',he:'סיבוב לפי קו קיים',keys:'RO',icon:'tool-rotate',aliases:['Reference','Points','יישור לקיר אלכסוני'],
      does:'מתאימים את כיוון הדלת לקיר אלכסוני לפי שתי נקודות על הדלת ושתי נקודות בקיר.',
      tips:['בכל זוג מסמנים תחילה את הצד של הציר. הסדר קובע לאן תפנה הדלת.','בסיום אפשר להעביר את הדלת לפתח ב־Move.'],
      trouble:['הדלת מקבילה לקיר אבל הפוכה? בדקו אם סדר הנקודות בקיר תואם לסדר שבחרתם בדלת.'],
      practice:'שרטטו קו אופקי וקו אלכסוני נפרד. סובבו את האופקי בעזרת Reference ואז Points. בסוף שני הקווים יהיו מקבילים.',
      lessons:[doorLesson],camera:view(65,43,280),
      run(r) {
        const a=[105,0],b=[185,60],angle=Math.atan2(60,80)*180/Math.PI;
        r.put(door(),'door');r.put(line(a,b,'window'),'wall');
        r.frame('מתאימים כיוון בלי לחשב זווית','הקו הצהוב מימין מראה את כיוון הקיר. נסובב את הדלת במקומה עד שהפתח יהיה מקביל אליו.');
        selectDoor(r,'Rotate'); hinge(r,rotation);
        choose(r,'Reference','לוחצים בשורת הפקודה. קודם מראים מהו הכיוון הקיים של הפתח.','Specify the reference angle:',selectedDoor);
        r.state.prompt='Specify second point:';
        r.click([0,0],'נצמדים שוב לציר','לוחצים על אותו Endpoint. הפעם הוא מסמן את תחילת הכיוון הנוכחי.',{...selectedDoor,snap:true});
        r.state.prompt='Specify the new angle or [Points]:';
        r.click([80,0],'מסמנים את הקצה השני של הפתח','נצמדים לפינה הפנימית העליונה במשקוף הימני, במפגש עם הקשת. הכיוון הקיים הוא ימינה.',{...selectedDoor,snap:true,guide:line([0,0],[80,0])});
        choose(r,'Points','בשורת הפקודה בוחרים להגדיר את הכיוון החדש בעזרת שתי נקודות על קו אחר.','Specify first point:',selectedDoor);
        r.state.prompt='Specify second point:';
        r.click(a,'מסמנים את תחילת הקיר','לוחצים עם Endpoint על הקצה התחתון של הקו הצהוב. זה הצד שנבחר עבור הציר.',{...selectedDoor,snap:true});
        idle(r);r.put(door(1,angle),'door');
        r.click(b,'מסמנים את סוף הקיר','לוחצים על הקצה העליון עם Endpoint. הדלת מסתובבת סביב הציר המקורי.',{snap:true,recent:['door'],motion:{type:'rotate',origin:[0,0],angle}});
        r.frame('בודקים את הכיוון','הקו המקווקו בין המשקופים מקביל לקיר הצהוב. הוא מסומן כאן להמחשה. להצבה בקיר ממשיכים ב־Move.',{guide:line([0,0],[64,48])});
      }
    }),
    guide({
      id:'stretch',name:'Stretch',he:'מתיחה או קיצור של קצה אחד',keys:'S',icon:'tool-stretch',aliases:['חלון חוצה','Crossing'],
      does:'מזיזים רק את הקצה שנמצא בתוך מסגרת הבחירה. כך מקצרים חלון ושומרים על עובי הפרופיל.',
      tips:['בוחרים מימין לשמאל. קצה שבתוך המסגרת נע, וקצה שמחוץ לה נשאר במקום. קו שנמצא כולו בפנים עובר בשלמותו.','בתרגיל המכונית מקיפים את כל הגלגל וחוצים את קווי המרכב. כך הגלגל זז ונשאר עגול.'],
      trouble:['כל החלון זז? בדקו אם הוא עדיין בלוק אחד. בתרגיל מפרקים את המופע ב־Explode ומוודאים שהמסגרת הירוקה משאירה את הצד השמאלי בחוץ.'],
      practice:'ציירו מלבן ברוחב 100 ובגובה 30. מתחו את קצהו הימני ב־20 ימינה. בדקו שהרוחב עכשיו 120 והגובה נשאר 30.',
      lessons:[link(3,'use-stretch','קיצור חלון'),link(3,'car','מתיחת המכונית')],camera:view(60,10,174),
      run(r) {
        const a=[135,37],b=[94,-17], selected=['rail0','rail1','rail2','rail3','end','end2'];
        function frame(width) {
          [0,7,13,20].forEach((y,i)=>r.put(line([0,y],[width,y]),'rail'+i));
          for(const [id,x] of [['start',0],['start2',4],['end',width],['end2',width-4]])r.put(line([x,0],[x,20]),id);
        }
        frame(120);
        r.frame('מקצרים חלון מ־120 ל־80','החלון כבר מפורק לקווים. נזיז רק את הקצה הימני 40 שמאלה ונשאיר את הקצה השמאלי במקומו.');
        r.pick('Stretch','Modify','מחפשים את הסמל מתחת ל־Copy.','Select objects:');
        r.state.prompt='Specify opposite corner:';
        r.click(a,'מתחילים בשטח ריק מימין ולמעלה','לוחצים פעם אחת מעבר לקצה הימני. עכשיו מזיזים את העכבר שמאלה ולמטה.');
        r.state.prompt='Select objects:';
        r.click(b,'סוגרים את המסגרת הירוקה','לוחצים מתחת לחלון. שני הקווים האנכיים מימין בפנים. המסגרת חוצה את הקווים האופקיים ומשאירה את הקצה השמאלי בחוץ.',{crossing:[a,b],selected});
        r.state.prompt='Specify base point or [Displacement]:';
        r.frame('מאשרים ב־Enter','הקווים שצריך להזיז או לקצר מסומנים יחד.',{keys:'Enter',selected});
        r.state.prompt='Specify second point:';
        r.click([120,0],'בוחרים נקודת בסיס','לוחצים עם Endpoint בפינה הימנית התחתונה של החלון. מכאן נמדוד את התנועה.',{selected,snap:true});
        r.state.ortho=true;
        r.frame('מוודאים ש־Ortho פעיל','אם הוא כבוי לוחצים F8 כדי לשמור על תנועה אופקית.',{keys:'F8',target:'status',selected});
        r.type(40,'מכוונים שמאלה ומקלידים 40','מזיזים את העכבר שמאלה בלי ללחוץ. מקלידים את ההפרש בין הרוחב הקיים לרוחב הרצוי.',()=>{
          idle(r);frame(80);
          return {title:'מקצרים ב־Enter',note:'הצד הימני זז 40 שמאלה. הצד השמאלי נשאר במקומו. הרוחב עכשיו 80 והעובי נשמר.',extra:{selected:[],recent:selected}};
        },{selected,point:[80,0],guide:line([120,0],[80,0])});
      }
    }),
    guide({
      id:'scale',name:'Scale',he:'שינוי גודל לפי מקדם',keys:'SC',icon:'door-scale-tool',aliases:['הגדלה','הקטנה','קנה מידה'],
      does:'מכפילים את כל האורכים באותו מספר. נקודת הבסיס נשארת קבועה.',
      tips:['המקדם שווה לאורך הרצוי חלקי האורך הקיים. 2 מכפיל את המידות, 0.5 מקטין לחצי ו־1 משאיר את הגודל המקורי.','אם חשוב לשמור על עובי המסגרת ורק לשנות רוחב, בדקו אם מתאים להשתמש ב־Stretch.'],
      trouble:['הציור גדל מאוד? בשאלה על Scale factor מקלידים מקדם. כדי להקליד אורך סופי בוחרים קודם Reference.'],
      practice:'צרו מלבן בגודל 100 על 40 והגדילו אותו במקדם 1.2 מהפינה השמאלית התחתונה. בדקו שהפינה נשארה במקום והמלבן הוא 120 על 48.',
      lessons:[link(3,'use-scale','שינוי גודל ביחס קבוע'),link(3,'use-scale-insert','מקדם בזמן הכנסת בלוק')],camera:view(60,30,190),
      run(r) {
        const after=rectangle([0,0],[120,60]);
        r.put(rectangle([0,0],[60,30]),'box');
        r.frame('מכפילים גודל של מלבן','המלבן בגודל 60 על 30. נרצה להגדיל גם את הרוחב וגם את הגובה פי שניים.');
        r.pick('Scale','Modify','מפעילים את כלי שינוי הגודל.','Select objects:');
        r.click([30,30],'בוחרים את המלבן','לוחצים על הצלע העליונה.',{selected:['box']});
        r.state.prompt='Specify base point:';
        r.frame('מאשרים ב־Enter','כעת בוחרים איזו נקודה תישאר במקום.',{keys:'Enter',selected:['box']});
        r.state.prompt=scaling;
        r.click([0,0],'נצמדים לפינה השמאלית התחתונה','לוחצים על סימן Endpoint כדי לקבע את הפינה הזאת.',{snap:true,selected:['box']});
        r.type(2,'מקלידים את המקדם 2','כל אורך יוכפל פי שניים. בהדמיה הקווים המקווקווים מראים את הגודל הצפוי.',()=>{
          idle(r);r.put(after,'box');
          return {title:'מאשרים ב־Enter',note:'המלבן גדל ל־120 על 60. הפינה השמאלית התחתונה נשארה במקום.',extra:{selected:[],recent:['box']}};
        },{selected:['box'],preview:[after]});
      }
    }),
    guide({
      id:'scale-reference',name:'Scale',he:'התאמה לאורך מדויק',keys:'SC',icon:'door-scale-tool',aliases:['Reference','אורך ייחוס','שינוי גודל דלת'],
      does:'מצביעים על אורך קיים ומקלידים את האורך הרצוי. AutoCAD מחשבת את המקדם ומשנה את כל הדלת באותו יחס.',
      tips:['בדוגמה הכנף והמשקופים גדולים פי 10. אחרי ההתאמה נקבל כנף 80 ושני משקופים ברוחב 5 כל אחד. יחד הם מתאימים לפתח 90.'],
      trouble:['רק הכנף במידה שגויה והמשקופים כבר ברוחב הנכון? Scale ישנה גם אותם. במקרה כזה בוחרים בלוק במידה המתאימה או עורכים את הגאומטריה בנפרד.'],
      practice:'צרו מלבן בגודל 150 על 60. בחרו Reference והצביעו על שני קצות הצלע הארוכה. הזינו אורך חדש 100. התוצאה צריכה להיות 100 על 40.',
      lessons:[link(3,'use-scale','שינוי גודל הדלת'),doorLesson],camera:view(400,350,2200),
      run(r) {
        r.put(door(10),'door');
        r.frame('מתאימים כנף לאורך 80','בתוכנית שעובדת בסנטימטרים מדדנו כנף 800 ומשקוף 50. שניהם גדולים פי עשרה. נשתמש בכנף כדי לתקן את כל הדלת.');
        selectDoor(r,'Scale',10); hinge(r,scaling);
        choose(r,'Reference','לוחצים על האפשרות בשורת הפקודה כדי לתת אורך קיים ואורך רצוי.','Specify reference length:',selectedDoor);
        r.state.prompt='Specify second point:';
        r.click([0,0],'לוחצים שוב על הציר','נצמדים עם Endpoint לתחתית הכנף. זו תחילת האורך שנמדוד.',{...selectedDoor,snap:true});
        r.state.prompt='Specify new length or [Points]:';
        r.click([0,800],'נצמדים לקצה העליון של הכנף','לוחצים על Endpoint במפגש עם הקשת. שתי הנקודות שבחרנו מגדירות את האורך הקיים 800.',{...selectedDoor,snap:true});
        r.type(80,'מקלידים 80','בחרנו Reference, ולכן המספר הוא אורך הכנף הרצוי בסנטימטרים.',()=>{
          idle(r); r.put(door(),'door');
          return {title:'מאשרים ב־Enter',note:'הדלת קטנה פי עשרה סביב הציר. כעת נתקרב כדי לבדוק את התוצאה.',extra:{selected:[],recent:['door'],point:[0,0]}};
        },{...selectedDoor,preview:[door()]});
        r.frame('מתקרבים בגלגלת ובודקים','ההגדלה משנה רק את התצוגה. בבדיקה עם Distance צריך לקבל כנף 80, משקופים ברוחב 5 ופתח כולל 90.',{camera:view(40,35,220),point:[0,0]});
      }
    })
  ];
}

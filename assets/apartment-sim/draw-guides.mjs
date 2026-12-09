// Each page and its recording follow the same clicks. Coordinates are in drawing units.
export function drawGuides({builder, line, rectangle, view}) {
  const pages = [];
  const circle = (c,r) => ({type:'circle',c,r,color:'wall'});
  const arc = (c,a,b,cw=false,large=false) => ({type:'arc',c,a,b,cw,large,color:'wall'});
  const idle = 'Command:';
  const first = 'Specify first point:';
  const next = 'Specify next point or [Undo]:';
  const select = 'Select objects:';
  const base = 'Specify base point:';
  const second = 'Specify second point or [Array]:';
  const more = 'Specify second point or [Exit/Undo] <Exit>:';
  const corner = 'Specify first corner point or [Chamfer/Elevation/Fillet/Thickness/Width]:';
  const opposite = 'Specify other corner point or [Area/Dimensions/Rotation]:';
  const tools = {
    Line:['draw','cad-line','L'], Rectangle:['draw','cad-rectangle','REC'],
    Circle:['draw','cad-circle','C'], Arc:['draw','cad-arc','A'],
    Copy:['modify','cad-copy','CO'], Array:['modify','cad-array','ARRAY'],
    Offset:['modify','cad-offset','O']
  };
  const draw = (n,anchor,label) => ['technical-drawing/'+n+'/'+anchor,'שיעור '+n+' · '+label];
  function add({id,tool,method,he,does,tip,trouble,practice,lessons,aliases=[],icon,keys,camera,direct=false,location},run) {
    const [group,symbol,shortcut] = tools[tool];
    const name = method ? tool+' · '+method : tool;
    const path = 'Home › '+(group==='draw'?'Draw':'Modify')+' › '+tool;
    function make() {
      const r = builder(name+' · '+he,id,camera);
      run(r);
      return r;
    }
    pages.push({id,name,he,group,icon:icon||symbol,keys:keys||shortcut,direct,path:location||path,does,aliases,lessons,
      tips:[tip],trouble:[trouble],practice,make,
      get steps() {
        // The prompt on screen after a click belongs to the *next* instruction.
        const {frames} = make();
        return frames.map((f,i)=>{
          const ask=f.option ? f.prompt : (frames[i-1]?.nextPrompt || frames[i-1]?.prompt);
          return [ask && ask!==idle && f.target!=='panel' && f.keys!=='Enter' ? ask : null, f.title+'. '+f.detail];
        });
      }});
  }
  function aim(r,tool,detail,prompt,dropdown=false) {
    Object.assign(r.state,{tool,prompt});
    r.frame(dropdown?'פותחים את החץ של '+tool:'לוחצים על '+tool,
      'בלשונית Home, בקבוצת '+(tools[tool][0]==='draw'?'Draw':'Modify')+'. '+detail,
      {mouse:'left',target:'tool',dropdown});
  }
  function panel(r,title,rows,active,heading,detail,prompt,extra={}) {
    r.state.prompt=prompt;
    r.frame(heading,detail,{panel:{title,rows,active},target:'panel',mouse:'left',...extra});
  }
  function menu(r,tool,rows,label,detail,prompt) {
    aim(r,tool,'החץ פותח את רשימת השיטות.',idle,true);
    panel(r,tool==='Arc'?'Arc · Selected methods':tool,rows,rows.indexOf(label),'בוחרים '+label,detail,prompt);
  }
  function click(r,p,title,detail,prompt,extra={}) {
    r.state.prompt=prompt;
    r.click(p,title,detail,extra);
  }
  function option(r,label,detail,prompt) {
    r.frame('לוחצים על '+label,'בשורת הפקודה למטה. '+detail,{target:'prompt',mouse:'left',option:label,nextPrompt:prompt});
    r.state.prompt=prompt;
  }
  function type(r,value,title,detail,prompt,note,change=()=>[],extra={}) {
    r.type(value,title,detail,()=>{
      r.state.prompt=prompt;
      const recent=change();
      return {note,extra:{recent,selected:[]}};
    },extra);
  }
  function selectOne(r,p,detail,prompt) {
    click(r,p,'בוחרים את המקור',detail,select,{selected:['source']});
    r.state.prompt=prompt;
    r.frame('מאשרים בחירה ב־Enter','הבחירה הסתיימה. המקור נשאר במקום.',{keys:'Enter',selected:['source']});
  }

  for(const polar of [false,true]) {
    const a=[0,0], b=polar?[20,20*Math.sqrt(3)]:[20,-15], c=polar?[20-20*Math.sqrt(3),20*Math.sqrt(3)+20]:[40,0];
    add({
      id:polar?'line-polar':'line-relative',tool:'Line',method:polar?'Polar':'XY',
      he:polar?'קו לפי אורך וזווית':'קו לפי תזוזה ימינה ולמעלה או למטה',
      aliases:polar?['קואורדינטות פולריות','זוויות','@40<60']:['קואורדינטות יחסיות','@X,Y','אלכסון'],
      does:polar?'מקלידים אורך ואחריו זווית כדי לשרטט קו אלכסוני מדויק.':'מקלידים כמה להתקדם בכל ציר מהנקודה האחרונה. כך אפשר לצייר אלכסון גם כשהאורך שלו לא נתון.',
      tip:polar?'בכיוונים הרגילים, ימינה 0°, למעלה 90°, שמאלה 180° ולמטה 270°. גם הזווית של הקו השני נמדדת מימין.':'הסימן @ מתחיל בנקודה האחרונה. המספר הראשון הוא X והשני Y. כשאין תזוזה בציר מסוים מקלידים בו 0.',
      trouble:polar?'הקו פנה לצד השני? בדקו שהקלדתם את זווית הכיוון מהאופק ימינה נגד השעון, ושהפרדתם בין האורך לזווית בסימן ״קטן מ־״.':'הקו עלה במקום לרדת? סימן מינוס לפני המספר השני מוריד את הקו. הפרידו בין המספרים בפסיק.',
      practice:polar?'שרטטו מנקודה פנויה קו באורך 40 בזווית 150°. בהקלדת @40<150 הקו יעלה שמאלה.':'הקלידו אחרי נקודת התחלה @30,0 ואחר כך @0,-10. יתקבלו קו של 30 ימינה וקו של 10 למטה.',
      lessons:polar?[draw(1,'angles','איך קוראים זווית'),draw(1,'ex-polar','ריבוע מסובב')]:[draw(1,'ex-zigzag','הצורה המשוננת')],
      camera:polar?view(3,27,150):view(20,-7,66)
    },r=>{
      r.frame(polar?'שני קווים באורך 40':'שני אלכסונים מדויקים','בדוגמה Ortho כבוי. אם F8 כבר כבוי, משאירים אותו כך. מקלידים כל ערך ברצף בשורת הפקודה.');
      aim(r,'Line','נבחר נקודת התחלה אחת.',first);
      click(r,a,'לוחצים במקום פנוי','מכאן מתחיל הקטע הראשון.',next);
      type(r,polar?'@40<60':'@20,-15',polar?'מקלידים @40<60':'מקלידים @20,-15',
        polar?'אחרי @ מקלידים אורך 40, את הסימן ״קטן מ־״ ואז זווית 60. אין צורך בסימן מעלות.':'זזים 20 ימינה ו־15 למטה. שני המספרים מתארים תזוזה. אורך האלכסון הוא 25.',
        next,polar?'הקו עולה ימינה. הקצה שלו הוא תחילת הקו הבא.':'הקו יורד ימינה. הקצה שלו הוא תחילת הקו הבא.',()=>[r.put(line(a,b))],{point:b,guide:line(a,b)});
      type(r,polar?'@40<150':'@20,15',polar?'מקלידים @40<150':'מקלידים @20,15',
        polar?'אותו אורך, הפעם בכיוון 150° מהאופק ימינה.':'ממשיכים מהקצה האחרון עוד 20 ימינה ועולים 15.',
        'Specify next point or [Close/Undo]:',polar?'הקו השני עולה שמאלה. הזווית בין הקווים היא 90°.':'חזרנו לגובה ההתחלה, במרחק 40 ימינה.',()=>[r.put(line(b,c))],{point:c,guide:line(b,c)});
      r.end('Enter','עוד Enter לסיום','שני הקווים נשארים בשרטוט. אפשר לבחור כל אחד בנפרד.');
    });
  }

  add({id:'rectangle',tool:'Rectangle',he:'מלבן לפי שתי פינות',aliases:['מלבן יחסי','RECTANG'],
    does:'יוצרים מלבן שלם בפעולה אחת. בוחרים פינה ומקלידים כמה רחוקה ממנה הפינה הנגדית.',
    tip:'למלבן בגודל הדירה מקלידים @700,600. המספר הראשון קובע רוחב והשני גובה כשהמלבן מקביל לצירים.',
    trouble:'המלבן הופיע במקום אחר? בדקו שהקלדתם @ לפני שני המספרים. אם הפינות מעוגלות, הפעילו שוב Rectangle ובחרו Fillet בערך 0 לפני הפינה הראשונה.',
    practice:'צרו ריבוע בעזרת @70,70. לחיצה אחת על צלע צריכה לבחור את כל ארבע הצלעות.',
    lessons:[draw(1,'ex-circles','מסגרת למעגלים'),draw(3,'use-rectangle','מעטפת הדירה')],camera:view(350,300,1420)},r=>{
    const box=rectangle([0,0],[700,600]);
    r.frame('מסגרת ברוחב 700 ובגובה 600','מתחילים בפינה השמאלית התחתונה. הפינה השנייה תהיה מימין ומעליה.');
    aim(r,'Rectangle','הסמל הוא מלבן עם שתי פינות מסומנות.',corner);
    click(r,[0,0],'בוחרים את הפינה הראשונה','לוחצים במקום פנוי ומשאירים מקום למעלה ומימין.',opposite);
    type(r,'@700,600','מקלידים @700,600','הסימן @ מודד מהפינה שבחרנו. מזינים 700 ימינה, פסיק, ואז 600 למעלה.',idle,'המסגרת נסגרה. הפקודה הסתיימה.',()=>[r.put(box,'box')],{point:box.b,preview:[box]});
    click(r,[350,600],'בודקים בלחיצה על צלע אחת','כל המלבן מסומן יחד. אם צריך לערוך כל קו בנפרד, אפשר לפרק אותו בעזרת Explode.',idle,{selected:['box'],grips:true,gripPoints:[[0,0],[0,600],[700,0],[700,600]]});
    r.end('Esc','מנקים את הבחירה ב־Esc','המלבן נשאר במקומו.');
  });
  add({id:'rectangle-dimensions',tool:'Rectangle',method:'Dimensions',he:'מלבן לפי אורך וגובה',aliases:['פילט אפס','Length','Width'],
    does:'קובעים שתי מידות ואז בוחרים בעכבר לאיזה צד המלבן ייפתח.',
    tip:'כשהמלבן ישר, Length הוא המרחק האופקי ו־Width הוא האנכי. בשיטה הזאת אין צורך להקליד @.',
    trouble:'אם מופיע מלבן שמסתובב בזווית, בדקו שבאפשרות Rotation מוגדרת זווית 0. אם המידות נכונות והכיוון הפוך, בדקו באיזה צד לחצתם בסוף.',
    practice:'צרו מלבן ברוחב 60 ובגובה 14 שנפתח ימינה ולמטה. הפינה שבחרתם ראשונה צריכה להיות השמאלית העליונה.',
    lessons:[draw(2,'armchair','מושב הכורסה'),draw(2,'cushions','הכריות')],camera:view(31,23,119)},r=>{
    const box=rectangle([0,0],[63,47]);
    r.frame('מושב מלבני של 63 על 47','נתרגל את המושב של הכורסה לבדו, עם פינות חדות.');
    aim(r,'Rectangle','לפני בחירת הפינה אפשר לקבוע את העיגול בפינות.',corner);
    option(r,'Fillet','כאן קובעים את רדיוס הפינות של המלבן.','Specify fillet radius for rectangles:');
    type(r,0,'מקלידים 0','רדיוס אפס נותן פינות חדות.',corner,'עכשיו אפשר לבחור את הפינה הראשונה.');
    click(r,[0,0],'לוחצים על הפינה הראשונה','כאן היא תהיה הפינה השמאלית התחתונה של המושב.',opposite);
    option(r,'Dimensions','נגדיר את שתי המידות לפני שנבחר את צד הפתיחה.','Specify length for rectangles:');
    type(r,63,'מקלידים 63 בשדה Length','זה המרחק האופקי.','Specify width for rectangles:','עוברים למידה האנכית.');
    type(r,47,'מקלידים 47 בשדה Width','זה גובה המושב.',opposite,'שתי המידות נקבעו. עדיין צריך לבחור כיוון.');
    r.frame('מכוונים ימינה ולמעלה','מזיזים את העכבר לרבע הרצוי. בודקים את הכיוון בתצוגה המקדימה.',{point:[42,31],preview:[box]});
    click(r,[42,31],'לוחצים פעם אחת','המושב נוצר בגודל 63 על 47. הלחיצה האחרונה קבעה רק את הצד.',idle,{recent:[r.put(box)]});
  });

  const circles=['Center, Radius','Center, Diameter','2-Point','3-Point','Tan, Tan, Radius','Tan, Tan, Tan'];
  const circleLesson=draw(1,'ex-circles','שיטות לבניית מעגלים');
  const openCircle=(r,i,why,prompt)=>menu(r,'Circle',circles,circles[i],why,prompt);
  for(const diameter of [false,true]) {
    add({id:diameter?'circle-diameter':'circle',tool:'Circle',method:circles[+diameter],he:diameter?'מרכז וקוטר':'מרכז ורדיוס',
      aliases:diameter?['Ø','Diameter']:['Radius','מרכז גאומטרי'],
      does:diameter?'מציירים מעגל כשידוע המרחק המלא מצד לצד דרך המרכז.':'מציירים מעגל כשידוע המרחק מהמרכז עד ההיקף.',
      tip:diameter?'הסימן Ø מציין קוטר. קוטר 50 שווה לרדיוס 25.':'הסימון R35 פירושו רדיוס 35. הקוטר המלא הוא 70.',
      trouble:diameter?'המעגל יצא גדול פי שניים? אם שורת הפקודה מבקשת Radius, לחצו על Diameter לפני הזנת הקוטר.':'אין סימון במרכז הריבוע? ודאו שהוא מלבן סגור אחד, הפעילו F3 וסמנו Geometric Center. רחפו על המסגרת לפני המעבר למרכז.',
      practice:diameter?'צרו מעגל בקוטר 30. המרחק מהמרכז להיקף צריך להיות 15.':'צרו ריבוע של 60 על 60 ומעגל ברדיוס 30 במרכזו. המעגל צריך לגעת בארבע הצלעות.',
      lessons:[circleLesson,draw(1,'osnap','מציאת המרכז')],camera:view(35,35,162)},r=>{
      const center=[35,diameter?25:35],radius=diameter?25:35;
      r.put(rectangle([0,0],[70,70]));
      if(diameter)r.put(line([35,0],center));
      r.frame(diameter?'מעגל בקוטר 50':'מעגל ברדיוס 35',diameter?'מכינים ריבוע של 70 וקו עזר של 25 כלפי מעלה מאמצע הצלע התחתונה. מפעילים Endpoint.':'מכינים ריבוע של 70 בעזרת Rectangle. מפעילים Object Snap ומסמנים Geometric Center.');
      openCircle(r,+diameter,diameter?'בשיטה זו מזינים את הקוטר המלא.':'בשיטה זו מזינים את הרדיוס.','Specify center point for circle:');
      if(!diameter)r.frame('מרחפים על צלע בלי ללחוץ','כך התוכנה מזהה את המלבן. מעבירים את הסמן אל מרכז הריבוע עד שמופיע Geometric Center.',{point:[0,35]});
      click(r,center,'לוחצים על המרכז',diameter?'נצמדים לקצה העליון של קו העזר בעזרת Endpoint.':'לוחצים כשהסימון מופיע בדיוק במרכז המסגרת.',diameter?'Specify diameter of circle:':'Specify radius of circle or [Diameter]:',{snap:diameter?true:'geometric'});
      const result=circle(center,radius);
      type(r,diameter?50:35,diameter?'מקלידים קוטר 50':'מקלידים רדיוס 35',diameter?'מזינים 50 כפי שכתוב במידה Ø50.':'מזינים 35 כפי שכתוב במידה R35.',idle,diameter?'המעגל נוגע בצלע התחתונה ומגיע לגובה 50. אפשר למחוק את קו העזר.':'המעגל נוגע באמצע כל אחת מארבע הצלעות.',()=>[r.put(result)],{point:[35+radius,center[1]],preview:[result]});
    });
  }
  add({id:'circle-2p',tool:'Circle',method:circles[2],he:'מעגל לפי קצות הקוטר',aliases:['2P','שתי נקודות','Quadrant'],
    does:'בוחרים שתי נקודות נגדיות על ההיקף. המרחק ביניהן הוא הקוטר.',
    tip:'המרכז נמצא בדיוק באמצע הדרך בין שתי הלחיצות. אין צורך לסמן אותו מראש.',
    trouble:'נתפסתם במרכז במקום בראש המעגל? סמנו Quadrant בהצמדות והתקרבו ממש לשפה העליונה.',
    practice:'שרטטו קו באורך 40 ובחרו בשני קצותיו בעזרת Endpoint. אמור להתקבל מעגל ברדיוס 20.',
    lessons:[circleLesson],camera:view(35,35,162)},r=>{
    r.put(circle([35,35],35));r.put(circle([35,25],25));
    r.frame('מעגל קטן בין שני מעגלים','בדוגמה שני המעגלים נוגעים למטה. ראשיהם בגבהים 50 ו־70. מפעילים F3 ומסמנים Quadrant.');
    openCircle(r,2,'נבחר שני קצוות של קוטר.','Specify first end point of circle’s diameter:');
    click(r,[35,50],'לוחצים בראש המעגל הפנימי','מחכים לסימון Quadrant בנקודה העליונה. זו תחתית המעגל החדש.','Specify second end point of circle’s diameter:',{snap:'quadrant'});
    click(r,[35,70],'לוחצים בראש המעגל החיצוני','זו הנקודה העליונה של המעגל החדש. שתי הלחיצות מספיקות.',idle,{snap:'quadrant',recent:[r.put(circle([35,60],10),'small')]});
    r.frame('בודקים את הקוטר','ההפרש בין הגבהים הוא 20. לכן קוטר המעגל החדש 20 והרדיוס שלו 10.',{recent:['small']});
  });
  add({id:'circle-3p',tool:'Circle',method:circles[3],he:'מעגל דרך שלוש נקודות',aliases:['3P','שלוש פינות'],
    does:'מציירים מעגל שעובר דרך שלוש נקודות ידועות על ההיקף.',
    tip:'כאן כל לחיצה נותנת נקודה על המעגל. בשיטת שלושה משיקים בוחרים עצמים שהמעגל צריך לגעת בהם.',
    trouble:'שלוש נקודות על קו ישר אינן קובעות מעגל. בחרו שלוש פינות שונות והמתינו לסימון Endpoint בכל פינה.',
    practice:'הקיפו מלבן של 80 על 60 דרך שלוש פינות. המעגל יעבור גם ברביעית וקוטרו יהיה 100.',
    lessons:[draw(1,'osnap','מעגל דרך שלוש פינות')],camera:view(30,30,195)},r=>{
    r.put(rectangle([0,0],[60,60]));
    r.frame('מקיפים ריבוע במעגל','מכינים ריבוע של 60 ומפעילים Endpoint בהצמדות.');
    openCircle(r,3,'כל אחת משלוש הנקודות תהיה על ההיקף.','Specify first point on circle:');
    click(r,[0,0],'פינה ראשונה','לוחצים בפינה השמאלית התחתונה.','Specify second point on circle:',{snap:true});
    click(r,[60,0],'פינה שנייה','לוחצים בפינה הימנית התחתונה.','Specify third point on circle:',{snap:true});
    click(r,[60,60],'פינה שלישית','לוחצים בפינה הימנית העליונה. המעגל עובר גם בפינה הרביעית של הריבוע.',idle,{snap:true,recent:[r.put(circle([30,30],30*Math.SQRT2))]});
  });
  for(const three of [false,true]) {
    add({id:three?'circle-ttt':'circle-ttr',tool:'Circle',method:circles[three?5:4],he:three?'מעגל המשיק לשלושה עצמים':'שני משיקים ורדיוס',
      aliases:[three?'TTT':'TTR','השקה'],does:three?'בוחרים שלושה עצמים שהמעגל צריך לגעת בהם. התוכנה מחשבת את הרדיוס.':'בוחרים שני עצמים שהמעגל ייגע בהם ומקלידים את הרדיוס הרצוי.',
      tip:'השקה פירושה מגע בנקודה אחת בלי חצייה. לוחצים על כל עצם ליד המקום שבו רוצים את המגע.',
      trouble:'המעגל נוצר בצד אחר? ייתכנו כמה פתרונות. בטלו ב־Ctrl+Z ובחרו שוב ליד הפינה הרצויה, על כל צלע בנפרד.',
      practice:three?'חזרו על הפעולה בפינה השמאלית העליונה. יתקבל מעגל נוסף באותו גודל, ברדיוס של כ־6.':'בחרו את הצלע התחתונה והשמאלית והזינו 5. מרכז המעגל צריך להיות במרחק 5 מכל צלע.',
      lessons:[circleLesson],camera:view(35,35,162)},r=>{
      r.put(line([0,0],[70,0]));r.put(line([70,0],[70,70]));r.put(line([70,70],[0,70]));r.put(line([0,70],[0,0]));
      if(three)r.put(circle([35,35],35));
      r.frame(three?'ממלאים את הפינה הימנית העליונה':'מעגל קטן בפינה הימנית התחתונה',three?'מכינים ריבוע של 70 ובתוכו מעגל ברדיוס 35 במרכז. ניצור מעגל שייגע בשתי הצלעות ובמעגל הגדול.':'מכינים ריבוע של 70. רוצים מעגל ברדיוס 5 שייגע בשתי הצלעות של הפינה.');
      openCircle(r,three?5:4,three?'התוכנה תמצא את הרדיוס לפי שלושת העצמים.':'נבחר שני עצמים ונקבע את הרדיוס בעצמנו.',three?'Specify first point on circle: TAN':'Specify point on object for first tangent of circle:');
      click(r,[64,three?70:0],three?'לוחצים על הצלע העליונה':'לוחצים על הצלע התחתונה','לוחצים קרוב לקצה הימני, מעט לפני הפינה.',three?'Specify second point on circle: TAN':'Specify point on object for second tangent of circle:');
      click(r,[70,three?64:6],'לוחצים על הצלע הימנית',three?'בוחרים אותה מעט מתחת לפינה העליונה.':'בוחרים אותה מעט מעל הפינה התחתונה.',three?'Specify third point on circle: TAN':'Specify radius of circle:');
      if(three){
        const p=35+35/Math.SQRT2, radius=35*(3-2*Math.SQRT2);
        click(r,[p,p],'לוחצים על המעגל הגדול','לוחצים על ההיקף מול הפינה שבחרנו. המעגל החדש נוגע בשלושת העצמים והרדיוס שלו כ־6.',idle,{recent:[r.put(circle([70-radius,70-radius],radius))]});
      }else{
        type(r,5,'מקלידים רדיוס 5','הרדיוס הוא גם המרחק ממרכז המעגל לכל אחת מהצלעות.',idle,'המעגל נוגע בשתי הצלעות וקוטרו 10.',()=>[r.put(circle([65,5],5))]);
      }
    });
  }

  const arcs=['3-Point','Start, Center, End','Start, End, Direction','Continue'];
  add({id:'arc',tool:'Arc',method:arcs[1],icon:'cad-arc-center',he:'קשת לפי התחלה, מרכז וסוף',
    does:'מחברים שני קצוות בקשת סביב מרכז ידוע. זו השיטה שמתאימה למניפה או לדלת כשהציר ידוע.',
    tip:'המרחק מההתחלה למרכז קובע את הרדיוס. הנקודה האחרונה קובעת את כיוון הסיום ביחס למרכז.',
    trouble:'יצאה קשת ארוכה בצד השני? בכיוון הרגיל הקשת נבנית נגד השעון. בטלו והחליפו בין נקודת ההתחלה לנקודת הסיום.',
    practice:'שרטטו מאותה פינה קו של 40 ימינה וקו של 40 למעלה. בחרו את הקצה הימני, הפינה ואז הקצה העליון. יתקבל רבע מעגל.',
    lessons:[draw(2,'fans','המניפה העליונה'),draw(3,'use-arc','קשת פתיחת דלת')],camera:view(0,18,102)},r=>{
    const c=[0,0],a=[20*Math.sqrt(3),20],b=[-a[0],20];
    r.put(line(c,a));r.put(line(c,b));
    r.frame('סוגרים את המניפה בקשת','מכינים שני קווים באורך 40 מאותה נקודה, בכיוונים 30° ו־150°. מפעילים Endpoint.');
    menu(r,'Arc',arcs,arcs[1],'נבחר התחלה, מרכז וסוף, בדיוק בסדר הזה.','Specify start point of arc:');
    click(r,a,'מתחילים בקצה הימני','לוחצים על קצה הקו הימני כשמופיע ריבוע ההצמדה.','Specify center point of arc:',{snap:true});
    click(r,c,'בוחרים את המרכז','לוחצים בנקודה התחתונה שבה הקווים נפגשים. מכאן נמדד הרדיוס 40.','Specify end point of arc:',{snap:true});
    click(r,b,'מסיימים בקצה השמאלי','לוחצים בקצה החופשי של הקו השמאלי. הקשת עוברת מעל המרכז ומשלימה מניפה של 120°.',idle,{snap:true,recent:[r.put(arc(c,a,b))]});
  });
  add({id:'arc-direction',tool:'Arc',method:arcs[2],icon:'cad-arc-direction',he:'קשת לפי כיוון היציאה',aliases:['משיק','קשת דלת'],
    does:'בוחרים את שני קצות הקשת וקובעים לאיזה כיוון היא יוצאת מהנקודה הראשונה.',
    tip:'דמיינו חץ קצר בתחילת הקשת. ימינה 0°, למעלה 90°, שמאלה 180° ולמטה 270°. כאן החץ פונה שמאלה.',
    trouble:'אם הכיוון מפתיע, בדקו באיזה קצה התחלתם. הזווית מתארת את כיוון המשיק בתחילת הקשת והיא תלויה בסדר הלחיצות.',
    practice:'הפכו את הסדר בדוגמה. התחילו במשקוף השמאלי, סיימו בראש הכנף והקלידו 90. אותה קשת תצא כעת כלפי מעלה.',
    lessons:[draw(2,'doors','ארבע דלתות')],camera:view(-35,34,176)},r=>{
    const a=[0,70],b=[-70,0],c=[0,0];
    r.put(rectangle([-5,0],a));r.put(line(c,b),'helper');r.put(line([-76,0],b));r.put(line(b,[-70,-10]));
    r.frame('קשת הפתיחה של הדלת','הכנף עולה 70 מהציר וקו עזר יוצא ממנו 70 שמאלה אל המשקוף. מפעילים Endpoint.');
    menu(r,'Arc',arcs,arcs[2],'כאן מזינים את כיוון היציאה אחרי בחירת שני הקצוות.','Specify start point of arc:');
    click(r,a,'מתחילים בראש הכנף','נצמדים לפינה העליונה הימנית, ישר מעל הציר.','Specify end point of arc:',{snap:true});
    click(r,b,'מסיימים במשקוף שמאל','לוחצים בקצה השמאלי של קו העזר. עכשיו צריך לקבוע איך הקשת יוצאת מראש הכנף.','Specify tangent direction for the start point of arc:',{snap:true});
    type(r,180,'מקלידים 180','הקשת צריכה לצאת שמאלה מהנקודה העליונה. זה הכיוון של קו ההמחשה המקווקו.',idle,'נוצר רבע מעגל ברדיוס 70.',()=>[r.put(arc(c,a,b))],{point:[-35,70],guide:line(a,[-35,70])});
    click(r,[-35,0],'בוחרים רק את קו העזר האופקי','בודקים שרק קו העזר הארוך מסומן.',idle,{selected:['helper']});
    r.drawing.delete('helper');
    r.end('Delete','מוחקים את קו העזר','נשארת קשת שמחברת את ראש הכנף למשקוף.');
  });
  add({id:'arc-continue',tool:'Arc',method:'Continue',icon:'cad-arc-continue',he:'המשך חלק מהקו האחרון',
    does:'ממשיכים מסוף הקו או הקשת האחרונים באותו כיוון. בוחרים רק איפה לסיים.',
    tip:'אפשר להתחיל גם אחרי קשת. נקודת המפגש נשארת חלקה כי הכיוון המקומי נשמר.',
    trouble:'הקשת מתחילה במקום אחר? בדקו מה שרטטתם אחרון ובאיזה כיוון. בתרגיל הזה הקו האחרון חייב להסתיים למעלה בצד שמאל.',
    practice:'שרטטו שלושה קווים ברצף, 20 למטה, 10 שמאלה ו־30 למעלה. המשיכו בקשת עד הנקודה הראשונה. יתקבלו שלושה רבעים של מעגל ברדיוס 10.',
    lessons:[draw(2,'p11-row','הצורה הראשונה בשורה')],camera:view(100,200,900)},r=>{
    const a=[0,300],b=[100,200];
    r.put(line(b,[100,0]));r.put(line([100,0],[0,0]));r.put(line([0,0],a),'last');
    r.frame('ממשיכים מראש הקו השמאלי','ב־Line יורדים 200, פונים שמאלה 100 ועולים 300. מסיימים ב־Enter. הקו האחרון מסומן כאן בירוק.',{recent:['last']});
    menu(r,'Arc',arcs,arcs[3],'הקשת מתחילה בראש הקו השמאלי וממשיכה כלפי מעלה.','Specify end point of arc:');
    click(r,b,'לוחצים בראש הקו הימני הקצר','ממתינים לסימון Endpoint. זאת הלחיצה היחידה בשרטוט.',idle,{snap:true,recent:[r.put(arc([100,300],a,b,true,true),'curve')]});
    r.frame('בודקים את ההמשך','הקשת עולה משמאל, מקיפה את הצד הימני ומגיעה לקצה הקצר. התקבלו שלושה רבעים של מעגל ברדיוס 100.',{recent:['curve']});
  });

  add({id:'copy',tool:'Copy',he:'העתקה מנקודת בסיס',aliases:['העתק','COPY','נקודת אחיזה'],
    does:'משאירים את המקור במקומו ויוצרים עותק במקום מדויק בעזרת שתי נקודות תואמות.',
    tip:'נקודת הבסיס יכולה להיות גם מחוץ למה שמעתיקים. כאן משתמשים בפינת המסגרת כדי להעביר את מיקום המעגל.',
    trouble:'גם המסגרת הועתקה? בשלב בחירת העצמים סמנו רק את המעגל. את פינת המסגרת בוחרים רק אחרי Enter.',
    practice:'שרטטו שני ריבועים זהים ומעגל ליד הפינה של הראשון. העתיקו אותו לפי פינות תואמות. המרחקים מהצלעות צריכים להישמר.',
    lessons:[draw(1,'move-copy','העתקה בין מסגרות'),draw(3,'use-copy','העתקת דלת')],camera:view(110,45,290)},r=>{
    r.put(rectangle([0,0],[90,90]));r.put(rectangle([130,0],[220,90]));r.put(circle([30,55],18),'source');
    r.frame('מעבירים את המיקום למסגרת זהה','מכינים שתי מסגרות זהות ומעגל בתוך השמאלית. מפעילים Endpoint. נעתיק את המעגל בלבד.');
    aim(r,'Copy','מחפשים את סמל העיגולים.',select);
    selectOne(r,[48,55],'לוחצים על היקף המעגל בלבד.',base);
    click(r,[0,0],'נקודת בסיס במסגרת השמאלית','לוחצים בפינה השמאלית התחתונה של המסגרת. זו נקודת הייחוס.',second,{snap:true,selected:['source']});
    click(r,[130,0],'לוחצים בפינה התואמת מימין','נצמדים לפינה השמאלית התחתונה של המסגרת השנייה. המרחק של המעגל מהפינה נשמר.',more,{snap:true,recent:[r.put(circle([160,55],18))],motion:{type:'move',from:[0,0],to:[130,0]}});
    r.end('Esc','מסיימים ב־Esc','נשאר מעגל בכל מסגרת באותו מיקום יחסי. במצב Multiple אפשר לבחור עוד יעדים לפני הסיום.');
  });
  for(const fit of [false,true]){
    add({id:fit?'copy-fit':'copy-array',tool:'Copy',method:fit?'Array › Fit':'Array',he:fit?'חלוקה בין הראשון לאחרון':'עותקים במרווח קבוע',aliases:['שכפול','שורה',fit?'מרחק כולל':'מרחק בין שכנים'],
      does:fit?'מחלקים פריטים באופן שווה כשידוע המרחק מהראשון לאחרון.':'יוצרים שורה של פריטים כשידוע המרחק בין שני שכנים.',
      tip:fit?'ארבעה פריטים יוצרים שלושה מרווחים. בתרגיל בכיתה היו שמונה צורות לאורך 130, ולכן Fit חילק את 130 בשבעה.':'כדי לקבל רווח פנוי של 20 אחרי ריבוע ברוחב 10 מזינים 30. מודדים מפינה לפינה תואמת.',
      trouble:fit?'השורה יצאה ארוכה מדי? ודאו שבחרתם Fit לפני הקלדת המרחק הכולל.':'ציפיתם לעותק נוסף? הכמות כוללת את המקור. למקור ועוד שלושה עותקים מזינים 4.',
      practice:fit?'פזרו חמישה ריבועים לאורך 100 בעזרת Fit. המרחק בין פינות תואמות בשכנים יהיה 25.':'צרו חמישה ריבועים ברוחב 10 במרחק 25 בין פינות תואמות. הרווח הפנוי יהיה 15.',
      lessons:[draw(2,'i-shapes','שמונה צורות בשורה'),draw(2,'tools-ref','אפשרויות בתוך Copy')],camera:view(50,5,132)},r=>{
      r.state.ortho=true;r.put(rectangle([0,0],[10,10]),'source');
      r.frame('ארבעה ריבועים בשורה',fit?'מכינים ריבוע של 10 ומפעילים Ortho. ידוע המרחק מהפינה הראשונה לפינה התואמת בריבוע האחרון, 90.':'מכינים ריבוע של 10 ומפעילים Ortho. נציב ריבוע כל 30 ימינה.');
      aim(r,'Copy','האפשרות Array תופיע בתוך הפקודה אחרי בחירת נקודת הבסיס.',select);
      selectOne(r,[5,10],'לוחצים על צלע של הריבוע.',base);
      click(r,[0,0],'בוחרים נקודת בסיס','נצמדים לפינה השמאלית התחתונה. נמדוד ממנה לפינות התואמות.',second,{snap:true,selected:['source']});
      option(r,'Array','זו אפשרות בתוך Copy. נשארים בשורת הפקודה.','Enter number of items to array:');
      type(r,4,'מקלידים 4','סופרים גם את המקור, לכן יתווספו שלושה עותקים.','Specify second point or [Fit]:',fit?'עכשיו נבחר מדידה עד האחרון.':'כעת התוכנה מחכה למיקום השכן הראשון.');
      if(fit)option(r,'Fit','כך המרחק שנזין יימדד עד הפריט האחרון.','Specify end point of array:');
      const copies=[30,60,90].map(x=>rectangle([x,0],[x+10,10]));
      type(r,fit?90:30,fit?'מכוונים ימינה ומקלידים 90':'מכוונים ימינה ומקלידים 30',
        fit?'זה המרחק מהפינה הראשונה לפינה האחרונה.':'זה המרחק מהפינה הראשונה לפינה השנייה.',more,'עכשיו רואים ארבעה ריבועים. המרחק בין פינות תואמות בשכנים הוא 30.',
        ()=>copies.map(s=>r.put(s)),{point:[fit?90:30,0],preview:copies});
      r.end('Enter','אם Copy עדיין פעילה, מסיימים ב־Enter','בדיקה קצרה. שלושה מרווחים של 30 נותנים 90 מהראשון לאחרון. הרווח הפנוי בין שני ריבועים הוא 20.');
    });
  }

  const arrays=['Rectangular Array','Path Array','Polar Array'];
  function setField(r,values,show,draw,i,value,name,why){
    r.frame('לוחצים בשדה '+name,'מסמנים את המספר הקיים להחלפה. '+why,{...show(i),target:'tool',mouse:'left'});
    values[i]=value;
    r.frame('מקלידים '+value,'בודקים את הערך בשדה המסומן לפני האישור.',{...show(i),keys:String(value)});
    draw();
    r.frame('מאשרים ב־Enter',why,{...show(i),keys:'Enter'});
  }
  add({id:'array',tool:'Array',method:'Rectangular',he:'שורות ועמודות',keys:'ARRAYRECT',aliases:['מערך מלבני','Between','Columns','Rows'],
    does:'מסדרים עותקים בשורות ובעמודות וקובעים את המרחק ביניהם.',
    tip:'Between נמדד בין נקודות תואמות. לריבוע ברוחב 60 ורווח ריק של 30 מזינים 90. בתרגיל שטוח משאירים Levels על 1.',
    trouble:'הריבועים חופפים? בדקו שהזנתם מרחק בין התחלות ולא רק את הרווח הריק. לעריכת מערך מקושר לחצו עליו שוב ושנו את השדות למעלה.',
    practice:'קבעו שורה אחת וחמש עמודות, עם Between של 90. בין תחילת הריבוע הראשון לתחילת האחרון יהיו 360.',
    lessons:[draw(1,'array','מרווחים ברשת'),draw(2,'p11-row','שכפול לחמש צורות')],camera:view(120,75,350)},r=>{
    r.put(rectangle([0,0],[60,60]),'source');
    r.frame('מריבוע אחד לשישה','מכינים ריבוע של 60. ניצור שלוש עמודות ושתי שורות עם רווח פנוי של 30 לכל כיוון.');
    menu(r,'Array',arrays,arrays[0],'בוחרים סידור בשורות ובעמודות.',select);
    selectOne(r,[30,60],'לוחצים על צלע אחת של הריבוע.','Array Creation');
    const v=[2,75,1,75,1],show=i=>({arrayFields:[...v],activeField:i,tool:'Array',tab:'Array Creation'});
    const draw=()=>{
      r.drawing.clear();
      for(let col=0;col<v[0];col++)for(let row=0;row<v[2];row++){
        const x=col*v[1],y=row*v[3];
        r.put(rectangle([x,y],[x+60,y+60]),col||row?'box-'+col+'-'+row:'source');
      }
    };
    // A real array displays copies immediately on confirmation of the selection.
    draw();
    Object.assign(r.frames.at(-1),show(-1),{scene:[...r.drawing.values()],selected:[],detail:'נפתחת תצוגה מקדימה. כאן מתחילים בשתי עמודות ושורה אחת. ערכי ההתחלה אצלכם עשויים להיות שונים.'});
    setField(r,v,show,draw,0,3,'Columns','סופרים שלוש עמודות כולל הריבוע הראשון.');
    setField(r,v,show,draw,1,90,'Between מתחת ל־Columns','כל צעד ימינה הוא צלע 60 ועוד רווח 30.');
    setField(r,v,show,draw,2,2,'Rows','כעת יש שתי שורות של שלושה ריבועים.');
    setField(r,v,show,draw,3,90,'Between מתחת ל־Rows','גם לגובה עוברים 90 בין פינות תואמות. משאירים Levels על 1.');
    r.state.prompt=idle;
    r.frame('לוחצים על Close Array','סוגרים את לשונית העריכה. העותקים נשארים בשרטוט.',{...show(5),target:'tool',mouse:'left'});
    r.frame('סופרים שישה ריבועים','שלוש עמודות כפול שתי שורות. מהפינה השמאלית של הראשון עד הפינה התואמת באחרון יש 180 לרוחב ו־90 לגובה.');
  });
  add({id:'array-grips',tool:'Array',method:'Row Count',he:'שינוי מספר השורות בידית',aliases:['ידיות כחולות','עריכת מערך','Grips'],
    direct:true,keys:'Esc לסיום הבחירה',location:'Array › Row Count',
    does:'מוסיפים שורה למערך קיים בעזרת הידית הכחולה. המרווחים ומספר העמודות נשמרים.',
    tip:'באותה שיטה אפשר לשנות את מספר העמודות בידית Column Count. אפשר גם לבחור את המערך ולערוך את השדות בסרגל העליון.',
    trouble:'נבחר רק פריט אחד? בדקו שזהו מערך מקושר (Associative). אם השתנה המרווח במקום הכמות, בטלו ובחרו בידית את Row Count.',
    practice:'התחילו משתי שורות ושלוש עמודות ושנו את מספר השורות לארבע. יתקבלו 12 פריטים באותו מרווח.',
    lessons:[draw(1,'array','עריכה בעזרת הידיות הכחולות')],camera:view(90,90,490)},r=>{
    const row=y=>[0,90,180].map(x=>r.put(circle([x,y],22)));
    const selected=[...row(0),...row(90)];
    const gripPoints=[[0,0],[0,90],[180,0],[180,90]];
    r.frame('מוסיפים שורה למערך קיים','מתחילים במערך מלבני מקושר של שלוש עמודות ושתי שורות. בדוגמה מוצגות הידיות הדרושות לתרגיל.');
    click(r,[22,0],'לוחצים על פריט אחד','כל המערך נבחר ומופיעות ידיות כחולות. מחפשים את הידית בצד שמאל למעלה.',idle,{selected,gripPoints});
    r.frame('מרחפים מעל הידית השמאלית העליונה','מחכים לרשימת האפשרויות של הידית. חפשו את הכיתוב Row Count, גם אם צורת הידית שונה אצלכם.',{selected,gripPoints,point:[0,90]});
    panel(r,'Array',['Row Count','Total Row Spacing','Axis Angle'],0,'בוחרים Row Count','אפשרות זו משנה את מספר השורות.','Specify number of rows:',{selected,gripPoints});
    type(r,3,'מקלידים 3','זו הכמות הכוללת אחרי השינוי. שתי שורות כבר קיימות ולכן תתווסף שורה אחת.',idle,'כעת יש תשעה מעגלים, שלושה בכל שורה.',()=>row(180),{selected,gripPoints});
    r.frames.at(-1).gripPoints=[[0,0],[0,180],[180,0],[180,180]];
    r.end('Esc','מנקים את הבחירה ב־Esc','השורה השלישית נשארת והמרחק בין השורות נשמר.');
  });
  add({id:'array-polar',tool:'Array',method:'Polar',he:'עותקים סביב מרכז',icon:'cad-polar-array',keys:'ARRAYPOLAR',aliases:['מערך מעגלי','Fill Angle','Rotate Items'],
    does:'מסדרים עותקים סביב נקודה אחת. בוחרים כמה פריטים יופיעו ואם כל פריט יסתובב עם המערך.',
    tip:'ארבעה פריטים בסיבוב מלא מחלקים 360° לארבעה מרווחים של 90°. מרכז הסיבוב יכול להיות רחוק מהפריט.',
    trouble:'כל המלבנים נשארו באותו כיוון? הפעילו Rotate Items. אם הם חופפים, בדקו שלא בחרתם את מרכז המלבן עצמו כציר.',
    practice:'צרו שישה פריטים סביב אותה נקודה בזווית מילוי 360°. בין כל שני שכנים צריכה להיות זווית של 60°.',
    lessons:[draw(2,'p11-loops','ארבע לולאות סביב נקודה')],camera:view(0,0,256)},r=>{
    r.put(line([-10,0],[0,0]));r.put(rectangle([-6,25],[6,55]),'source');
    r.frame('ארבעה מלבנים סביב נקודה','מכינים קו עזר קצר ומלבן עומד מעל הקצה הימני שלו. הקצה ישמש מרכז. מפעילים Endpoint.');
    menu(r,'Array',arrays,arrays[2],'בוחרים סידור סביב מרכז.',select);
    selectOne(r,[6,40],'לוחצים רק על המלבן שמעל הקו.','Specify center point of array:');
    click(r,[0,0],'קובעים את מרכז הסיבוב','לוחצים בקצה הימני של קו העזר. נפתחת לשונית Array Creation. אם מופיעה כמות אחרת בתצוגה המקדימה, נשנה אותה מיד.','Array Creation',{snap:true});
    const v=[3,180,false],show=i=>({polarFields:[...v],activeField:i,tool:'Array',tab:'Array Creation'});
    const draw=()=>{
      for(const k of [...r.drawing.keys()])if(k.startsWith('copy-'))r.drawing.delete(k);
      for(let i=1;i<v[0];i++){
        const t=i*v[1]*Math.PI/180/(v[1]===360?v[0]:v[0]-1);
        const x=Math.round(-40*Math.sin(t)*1000)/1000,y=Math.round(40*Math.cos(t)*1000)/1000;
        const [dx,dy]=v[2]&&i%2?[15,6]:[6,15];
        r.put(rectangle([x-dx,y-dy],[x+dx,y+dy]),'copy-'+i);
      }
    };
    draw();Object.assign(r.frames.at(-1),show(0),{scene:[...r.drawing.values()],detail:'לוחצים בקצה הימני של קו העזר. בדוגמה נפתחת תצוגה של שלושה מלבנים בחצי סיבוב. הערכים אצלכם יכולים להיות שונים.'});
    setField(r,v,show,draw,0,4,'Items','סופרים ארבעה מלבנים כולל המקור.');
    setField(r,v,show,draw,1,360,'Fill Angle','סיבוב מלא מחלק את המעגל לארבעה מרווחים של 90°. בינתיים כל המלבנים עומדים.');
    v[2]=true;draw();
    r.frame('מפעילים Rotate Items','לוחצים רק אם הכפתור כבוי. המלבנים שבצדדים מסתובבים כעת עם המערך.',{...show(2),target:'tool',mouse:'left'});
    r.state.prompt=idle;
    r.frame('לוחצים על Close Array','מסיימים את העריכה בסרגל העליון.',{...show(3),target:'tool',mouse:'left'});
    r.frame('בודקים את הכיוון','ארבעה מלבנים סביב מרכז אחד. העליון והתחתון עומדים, הימני והשמאלי שוכבים.');
  });
  add({id:'offset-series',tool:'Offset',he:'סדרה של קווים וקשתות מקבילים',aliases:['שכפול קשתות','לולאות','קווים מקבילים'],
    does:'מזינים מרחק פעם אחת ובוחרים בכל סבב את העותק החדש. בקשתות נשמר המרכז והרדיוס משתנה.',
    tip:'אותו עיקרון עובד גם לקווים ישרים. לקו אחד ועוד ארבעה קווים במרווח 50, בוחרים בכל פעם את הקו החדש ולוחצים באותו צד.',
    trouble:'נראה שאין עותק חדש? אם בחרתם שוב את הקשת המקורית, ייתכן שנוצר עותק על הקודם. בטלו ובחרו את הקשת החיצונית ביותר.',
    practice:'הוסיפו קשת רביעית באותו מרחק. הרדיוסים צריכים להיות 50, 100, 150 ו־200 סביב אותו מרכז.',
    lessons:[draw(2,'p11-loops','קווים וקשתות בלולאה')],camera:view(0,70,375)},r=>{
    const curve=rad=>arc([0,0],[rad,0],[-rad,0]);
    const choose='Select object to offset or [Exit/Undo]:',side='Specify point on side to offset:';
    r.put(curve(50),'a');
    r.frame('שלוש קשתות סביב אותו מרכז','מתחילים מחצי מעגל עליון ברדיוס 50. בכל צעד נוסיף קשת בחוץ.');
    aim(r,'Offset','נגדיר מרחק אחד לכל הסדרה.','Specify offset distance:');
    type(r,50,'מקלידים מרחק 50','זה ההפרש בין הרדיוסים של שתי קשתות שכנות.',choose,'המרחק נשמר להמשך הפקודה.');
    click(r,[0,50],'בוחרים את הקשת המקורית','לוחצים על ההיקף.',side,{selected:['a']});
    click(r,[0,81],'לוחצים מעל הקשת','הצד החיצוני מגדיל את הרדיוס מ־50 ל־100.',choose,{recent:[r.put(curve(100),'b')]});
    click(r,[0,100],'הפעם בוחרים את הקשת החדשה','המרחק 50 עדיין שמור. לוחצים על הקשת ברדיוס 100.',side,{selected:['b']});
    click(r,[0,130],'לוחצים שוב מבחוץ','הרדיוס גדל בעוד 50 ומגיע ל־150.',choose,{recent:[r.put(curve(150))]});
    r.end('Enter','מסיימים ב־Enter','נשארו שלוש קשתות עם מרכז משותף ורווח קבוע של 50.');
  });
  return pages;
}

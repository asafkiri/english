// The local origin of win 100 is its lower left corner. A clockwise quarter turn
// maps (x,y) to (y,-x), putting that corner at the upper left of the wall opening.
export function axesGuide({builder,rectangle,line,palette,windowParts,block}) {
  const id='axes', name='X, Y, Z', he='הארכת חלון בלי לשנות את העובי';
  return {
    id,name,he,group:'blocks',icon:'tool-axes',path:'win 100',keys:'XYZ',direct:true,showShortcut:false,
    aliases:['צירים','הכרת הצירים','ציר X','ציר Y','ציר Z','צירי הבלוק','צירי השרטוט','עומק חלון','עובי חלון','מקדם הגדלה','Scale X','Scale Y','Scale Z','חלון מסובב','win 100','קואורדינטות','axes','שינוי גודל חלון','הארכת חלון'],
    does:'נאריך חלון מ־100 ל־160 ס״מ ונשאיר את העובי כמו שהוא.',
    steps:[
      ['Home › Block › Insert ▾','פותחים Recent Blocks. ב־Options מסמנים Insertion Point, Scale ו־Rotation. ברשימה בוחרים Scale כדי לשנות כל כיוון בנפרד.'],
      ['win 100','לוחצים על החלון. מצמידים את הפינה שלו לקצה השמאלי העליון של הפתח ולוחצים כשמופיע הריבוע של Endpoint.'],
      ['Enter X scale factor','מקלידים 1.6 ולוחצים Enter. החלון מתארך מ־100 ל־160 ס״מ.'],
      ['Enter Y scale factor <use X scale factor>','מקלידים 1 ולוחצים Enter כדי לשמור על העובי. אם מופיעה גם שאלה על Z, מקלידים 1 ומאשרים.'],
      ['Specify rotation angle','בקיר האנכי שבהדמיה מקלידים מינוס 90 ולוחצים Enter. החלון מסתובב רבע סיבוב כלפי מטה.']
    ],
    practice:'נסו להאריך את אותו חלון ל־120 ס״מ. הפעם הקלידו 1.2 ב־X ו־1 ב־Y. בדקו שהעובי נשאר 20 ס״מ.',
    tips:['כדי למצוא מה להקליד ב־Scale מחלקים את המידה הרצויה במידה המקורית. משתמשים באותן יחידות לשתיהן.','הערך 1 שומר על הגודל המקורי. אם כבר שיניתם את העובי בעבר ורוצים לשמור עליו כמו שהוא עכשיו, השאירו את הערך הקיים ב־Properties.'],
    trouble:['החלון כבר בשרטוט? בחרו אותו, לחצו עליו בלחצן הימני ופתחו Properties. תחת Geometry אפשר לשנות את Scale X בלבד.','העובי גדל בטעות ל־32 ס״מ? החזירו את Scale Y ל־1 כדי לחזור לעובי המקורי.','כל המידות משתנות יחד? בחרו Scale במקום Uniform Scale ובדקו שהבלוק מאפשר לשנות כל כיוון בנפרד.'],
    lessons:[['technical-drawing/1/ex-zigzag','שיעור 1 · תנועה לאורך הצירים'],['technical-drawing/3/use-scale-insert','שיעור 3 · התאמת חלון לפתח של 120 ס״מ']],
    sources:[['https://help.autodesk.com/view/ACD/2026/ENU/?caas=caas%2Fdocumentation%2FACD%2F2014%2FENU%2Ffiles%2FGUID-E658D5E7-EE5C-4A06-BF34-F71CDB363A71-htm.html','Autodesk · מערכת הצירים בשרטוט'],['https://help.autodesk.com/cloudhelp/2020/ENG/AutoCAD-Core/files/GUID-E3413A03-8EEF-44D5-B5C7-8B345A9257FE.htm','Autodesk · אפשרויות הצבה בחלונית הבלוקים']],
    make(){
      const r=builder(name+' · '+he,id,[60,-75,450,260]);
      const origin=[0,0], original=windowParts(100), longer=windowParts(160,4.8);
      const turn=([x,y])=>[y,-x||0];
      const upright=longer.map(s=>line(turn(s.a),turn(s.b),'window'));
      r.put(rectangle([0,0],[20,44]));
      r.put(rectangle([0,-204],[20,-160]));
      r.frame('מתאימים חלון לקיר אנכי','נאריך חלון מ־100 ל־160 ס״מ. בסוף נסובב אותו כדי שייכנס לפתח.');
      palette(r,'windows','win 100',true);
      r.state.prompt='Enter X scale factor, specify opposite corner, or [Corner XYZ] <1>:';
      r.click(origin,'נצמדים לפינה השמאלית העליונה של הפתח','לוחצים כשמופיע ריבוע Endpoint בקצה השמאלי של הקיר שמעל הפתח. הפינה הזאת תישאר קבועה בזמן הסיבוב.',{snap:true,preview:original});
      r.type(1.6,'ב־X מקלידים 1.6','מחלקים 160 ב־100. מקלידים 1.6 כדי לקבל אורך של 160 ס״מ.',()=>{
        r.state.prompt='Enter Y scale factor <use X scale factor>:';
        return {note:'עכשיו התוכנה שואלת מה לעשות עם העובי.',extra:{preview:longer}};
      },{point:origin,preview:original});
      r.type(1,'ב־Y מקלידים 1','מקלידים 1. אם לוחצים רק Enter, התוכנה משתמשת שוב במקדם 1.6 והעובי גדל מ־20 ל־32 ס״מ.',()=>{
        r.state.prompt='Specify rotation angle <0>:';
        return {note:'העובי נשאר 20 ס״מ. אם מופיעה גם בקשה למקדם Z, מזינים 1 ומאשרים. כעת בוחרים את הזווית.',extra:{preview:longer}};
      },{point:origin,preview:longer});
      r.type(-90,'מסובבים רבע סיבוב עם כיוון השעון','מקלידים מינוס 90. הקצה הימני של החלון יפנה למטה, אל הקצה השני של הפתח.',()=>{
        const key=r.put(block('win 100',upright,'window'));
        r.state.prompt='Command:';
        return {title:'החלון מתאים לפתח',note:'האורך 160 ס״מ והעובי 20 ס״מ. גם עכשיו Scale X שולט באורך כי צירי החלון הסתובבו איתו.',extra:{recent:[key],motion:{type:'rotate',angle:-90,origin}}};
      },{point:origin,preview:longer});
      return r;
    }
  };
}

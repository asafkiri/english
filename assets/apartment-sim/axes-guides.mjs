// The local origin of win 100 is its lower left corner. A clockwise quarter turn
// maps (x,y) to (y,-x), putting that corner at the upper left of the wall opening.
export function axesGuide({builder,rectangle,line,palette,windowParts,block}) {
  const id='axes', name='X, Y, Z', he='הכרת הצירים';
  return {
    id,name,he,group:'foundations',icon:'tool-axes',path:'דוגמה מתוכנית הדירה',keys:'XYZ',direct:true,showShortcut:false,
    aliases:['מושגי יסוד','צירים','ציר X','ציר Y','ציר Z','צירי הבלוק','צירי השרטוט','עומק חלון','עובי חלון','מקדם הגדלה','Scale Z','חלון מסובב','win 100','קואורדינטות','axes'],
    does:'איך יודעים באיזה ציר להאריך חלון כשהקיר אנכי? נכיר את שלושת הכיוונים, נסובב חלון ונראה מה נשאר קבוע.',
    steps:[
      ['Home › Block › Insert ▾ › Recent Blocks…','פותחים את חלונית הבלוקים בקובץ התרגול. ב־Options מסמנים Insertion Point, Scale ו־Rotation. בוחרים Scale ברשימה כדי להזין כל ציר בנפרד.'],
      ['Specify insertion point','לוחצים פעם אחת על win 100. בעזרת Endpoint מצמידים את פינת הבסיס לפינה השמאלית העליונה של הפתח האנכי.'],
      ['Enter X scale factor','רוצים 160 ס״מ במקום 100. מחלקים את האורך הרצוי במקורי ומקבלים 1.6. מקלידים 1.6 ולוחצים Enter.'],
      ['Enter Y scale factor <use X scale factor>','מקלידים במפורש 1 ולוחצים Enter. כך שומרים על העובי גם אם לא יודעים מהו. Enter לבד כאן היה מעתיק את 1.6 גם לעובי. אם מופיעה בקשה למקדם Z, מקלידים 1 ולוחצים Enter.'],
      ['Specify rotation angle','בהגדרות הזווית הרגילות מקלידים מינוס 90 ולוחצים Enter. החלון מסתובב עם כיוון השעון ויורד מהפינה שבחרנו. בודקים ב־Distance שהאורך 160 ס״מ והעובי 20 ס״מ.']
    ],
    practice:'נסו פתח אחר בדירה ברוחב 120 ס״מ. התחילו שוב מ־win 100 ושמרו על העובי. בבדיקת Distance צריכים להתקבל 120 לאורך הפתח ו־20 לרוחב הקיר.',
    tips:['נקודה מתארת מיקום. למשל בנקודה (30,20,0) נמצאים 30 יחידות בכיוון X, עוד 20 בכיוון Y ובגובה אפס ביחס לראשית הצירים.','מקדם מתאר פי כמה לשנות מידה. למשל מיקום Z של 0 מציב את נקודת הבסיס במישור השרטוט, ומקדם Scale Z של 1 שומר על המידה המקורית בכיוון הזה.','בתרגיל העצמאי מקלידים 1.2 עבור X כי 120 חלקי 100 שווה 1.2. עבור Y מקלידים 1.'],
    trouble:['העובי גדל ל־32 ס״מ? בחרו את החלון, לחצו עליו בלחצן הימני ופתחו Properties. תחת Geometry קבעו Scale Y שווה 1. בדקו ש־Scale X נשאר 1.6.','מופיע Type a command? כרגע התוכנה מחכה לפקודה חדשה. אם החלון כבר מוצב אפשר לערוך אותו ב־Properties. בהצבה חדשה סמנו את התיבה ליד Scale ולחצו על האריח בלי לגרור.','כל המידות משתנות יחד? ודאו שבחרתם Scale במקום Uniform Scale ושהבלוק מאפשר מקדמים נפרדים.'],
    lessons:[['technical-drawing/1/ex-zigzag','שיעור 1 · תנועה לאורך הצירים'],['technical-drawing/3/use-scale-insert','שיעור 3 · התאמת חלון לפתח של 120 ס״מ']],
    sources:[['https://help.autodesk.com/view/ACD/2026/ENU/?caas=caas%2Fdocumentation%2FACD%2F2014%2FENU%2Ffiles%2FGUID-E658D5E7-EE5C-4A06-BF34-F71CDB363A71-htm.html','Autodesk · מערכת הצירים בשרטוט'],['https://help.autodesk.com/cloudhelp/2020/ENG/AutoCAD-Core/files/GUID-E3413A03-8EEF-44D5-B5C7-8B345A9257FE.htm','Autodesk · אפשרויות הצבה בחלונית הבלוקים']],
    make(){
      const r=builder(name+' · '+he,id,[60,-75,450,260]);
      const origin=[0,0], original=windowParts(100), longer=windowParts(160,4.8);
      const turn=([x,y])=>[y,-x||0];
      const upright=longer.map(s=>line(turn(s.a),turn(s.b),'window'));
      r.put(rectangle([0,0],[20,44]));
      r.put(rectangle([0,-204],[20,-160]));
      r.frame('מתאימים חלון לקיר אנכי','הפתח בקיר הוא 160 ס״מ. באריח של החלון ציר X עובר לאורך החלון. נאריך אותו בכיוון הזה ואז נסובב אותו.');
      palette(r,'windows','win 100',true);
      r.state.prompt='Enter X scale factor, specify opposite corner, or [Corner XYZ] <1>:';
      r.click(origin,'נצמדים לפינה השמאלית העליונה של הפתח','לוחצים כשמופיע ריבוע Endpoint בקצה השמאלי של הקיר שמעל הפתח. הפינה הזאת תישאר קבועה בזמן הסיבוב.',{snap:true,preview:original});
      r.type(1.6,'מאריכים בציר X','מחלקים 160 ב־100. מקלידים 1.6 כדי לקבל אורך של 160 ס״מ.',()=>{
        r.state.prompt='Enter Y scale factor <use X scale factor>:';
        return {note:'האורך נקבע. עכשיו השורה התחתונה מבקשת את מקדם העובי.',extra:{preview:longer}};
      },{point:origin,preview:original});
      r.type(1,'שומרים על העובי בציר Y','מקלידים 1. אם לוחצים רק Enter, התוכנה משתמשת שוב במקדם 1.6 והעובי גדל מ־20 ל־32 ס״מ.',()=>{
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

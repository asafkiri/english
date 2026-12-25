export function register(link){
 const r=String.raw;
 const book=(ids,page,tex,detail)=>link('2022-summer-b-2',ids,page,tex,detail);
 const phase=r`\begin{gathered}U_{phA}\angle0^\circ\\U_{phB}\angle-120^\circ\\U_{phC}\angle120^\circ\end{gathered}`;
 const line=r`U_{\rm line}=\sqrt{3}\cdot U_{\rm ph}`;
 const current=r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\I_a=I\cdot\cos\varphi^\circ,\quad I_r=I\cdot\sin\varphi^\circ\end{gathered}`;
 const sum=r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`;
 const star=r`\overline U_N=\frac{\dfrac{U_{phA}}{\overline Z_A}+\dfrac{U_{phB}}{\overline Z_B}+\dfrac{U_{phC}}{\overline Z_C}}{\dfrac{1}{\overline Z_A}+\dfrac{1}{\overline Z_B}+\dfrac{1}{\overline Z_C}}`;
 const ab=r`I_{AB}=\frac{U_{AB}\angle30^\circ}{Z_{AB}\angle\varphi_{AB}^\circ}`;
 const ca=r`I_{CA}=\frac{U_{CA}\angle150^\circ}{Z_{CA}\angle\varphi_{CA}^\circ}`;
 const iA=r`I_A=I_{AB}\angle\varphi_{AB}-I_{CA}\angle\varphi_{CA}`;
 book('notation reference volts',3,phase,'האותיות שבנוסחאון מציינות את שלושת המופעים לפי הסדר. באיור הבחינה משתמשים במספרי קווים כדי להבדיל בינם לבין קצות הצלע הכוללת את המפסק.');
 book('book phN root phaseV',3,line,'במערכת סימטרית גודל מתח המופע הוא המתח השלוב חלקי שורש שלוש. סכום וקטורי של מתחי המופעים מתאפס.');
 book('difference line12 reverse21',3,r`U_{AB}=U_A-U_B\qquad(\angle30^\circ)`,'הפרש מתחי המופע הראשון והשני נותן את מתח 12. החלפת סדר החיסור הופכת את הסימן ומסובבת את החץ ב־180 מעלות.');
 book('line13 reverse31',3,r`U_{CA}=U_C-U_A\qquad(\angle150^\circ)`,'בשורת הנוסחאון הכיוון הוא מקו 3 לקו 1. כדי לחשב בכיוון ההפוך בסעיף א׳ מחסרים חצי מעגל ומקבלים מינוס 30 מעלות.');
 book('directions addY',5,iA,'שורת הנוסחאון מתייחסת למשולש בלבד. כיוון 31 הפוך לכיוון 13 ולכן החסרת זרם 31 שווה להוספת זרם 13. לזרם הקו הכולל מוסיפים אחר כך את הכוכב.');
 book('polar ratio first divide angle i12 start12 flip21 value21',5,ab,'בצלע 12 מציבים מתח שלוב ועכבת צלע אחת. בחילוק בכתיב קוטבי הגדלים מתחלקים והזוויות מתחסרות. בכיוון 21 מכפילים את התוצאה במינוס אחד.');
 book('second one31',5,ca,'בכיוון 31 משתמשים בזווית 150 מעלות. בכיוון 13 הופכים את מתח הצלע, כך שהזווית במונה היא מינוס 30 מעלות. עכבת הצלע אינה משתנה.');
 book('breakdown',5,r`\begin{gathered}`+ab+r`\\`+ca+r`\end{gathered}`,'כדי לחבר שתי תרומות היוצאות מקו 1 הופכים את הכיוון של הזרם בשורה השנייה. מחברים רכיבים ממשיים ומדומים לחוד.');
 book('components deltaSum deltaValue rect1 sum1 lineAnswer threeRect signs3 secondQ trueQ answer3 real2 imag2 third answer2 recall1 recall3 recall2',6,current,'גודל כפול קוסינוס הזווית נותן את הרכיב הממשי. לגודל כפול הסינוס של הזווית החתומה יש כבר הסימן המתאים לרכיב המדומה. בהמרה חזרה בודקים את שני הסימנים כדי לזהות רביע.');
 book('millman numerator denominator meaning weight arms balanced cancel zero',4,star,'בכוכב הזה שלוש העכבות שוות. מוציאים במונה את ההופכי המשותף ומקבלים סכום של שלושה מתחי מופע סימטריים. הסכום מתאפס. המכנה שווה לשלוש חלקי עכבת הזרוע.');
 for(const [ids,n,letter] of [['arm1 i1y',1,'A'],['arm2',2,'B'],['arm3',3,'C']]){
  book(ids,4,r`\overline I_{l`+n+r`}=\overline I_{ph`+letter+r`}=\frac{\overline U_{ph`+letter+r`}-\overline U_N}{\overline Z_`+letter+'}',
   'מחסרים ממתח המופע את מתח מרכז הכוכב שחושב לעיל. מחלקים את ההפרש בעכבה של הזרוע בקו '+n+'. סימוני העכבות בעמוד הזה מתייחסים לענפי הכוכב בלבד.');
 }
 book('bookN questionArrow minus turn resultN neutralAnswer recallN',3,sum,'בתרשים שבעמוד זה חץ האפס חוזר שמאלה. באיור הבחינה החץ נבחר ימינה. בכיוון השאלה מהפכים את סימן הזרם החוזר, שמקורו כאן רק בעומס היחיד.');
 book('singleI orient z3load natural',3,r`\overline I_{l2}=\overline I_{phB}=\frac{U_{phB}\angle-120^\circ}{Z_B\angle\varphi_B^\circ}`,'מיישמים את שורת קו 2 לעומס היחיד שמחובר לאפס, בנפרד משאר העומסים. במכנה מציבים את העכבה השלישית של השאלה. הזרם הזה הוא רק תרומה לזרם הכולל בקו 2.');
 book('threeSum',5,r`I_C=I_{CA}\angle\varphi_{CA}-I_{BC}\angle\varphi_{BC}`,'הצלע בין קווים 2 ו־3 נפתחה, ולכן האיבר השני אפס. לצלע שנשארה בין קווים 3 ו־1 מוסיפים את הזרם בזרוע הכוכב של קו 3.');
}

export function register(link){
 const r=String.raw;
 const book=(ids,p,tex,note)=>link('2022-summer-a-2',ids,p,tex,note);
 const current=r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\I_a=I\cdot\cos\varphi^\circ\\I_r=I\cdot\sin\varphi^\circ\end{gathered}`;
 const zero=r`\begin{gathered}I_0=\frac{U_{\rm high}-U_{\rm low}}{\sqrt3\cdot(Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2})}\\{}=\frac{U_{\rm high}-U_{\rm low}}{\sqrt3\cdot Z_\Sigma}\end{gathered}`;
 const z=r`\begin{gathered}R_\Sigma=\frac{\rho}{A}\cdot\sum l_i\\X_\Sigma=X_0\cdot\sum l_i\\Z_\Sigma=R_\Sigma+jX_\Sigma\end{gathered}`;
 const split=r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(Z_{AB}+Z_{BC}+Z_{CU2})\\{}+\overline I_B\cdot(Z_{BC}+Z_{CU2})\\{}+\overline I_C\cdot(Z_{CU2})\end{gathered}}{Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2}}\pm I_0`;
 const lengths=r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B\cdot(l_{BC}+l_{CU2})\\{}+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`;
 const voltage=r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_1^n I_{ai}\cdot l_i\\\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_1^n I_{ri}\cdot l_i\end{gathered}`;
 book('lag lead loadB loadE loadC loadD parts signC signD allLoads',6,current,'משתמשים במתח המופע כייחוס. זווית שלילית לצרכן השראתי וחיובית לצרכן קיבולי. הקוסינוס ההפוך נותן את גודל הזווית ואת הסימן בוחרים לפי הסימון שבשאלון.');
 book('material rho whyMeters',6,r`\rho_{\rm AL}=34^{-1}\frac{\Omega\cdot\mathrm{mm^2}}{\mathrm m}`,'ההתנגדות הסגולית של חמרן. החזקה מינוס אחת נותנת אחד חלקי 34. האורך במטרים ושטח החתך במילימטרים רבועים.');
 book('impedance metres sumL rBuild rValue xBuild xValue zSum ohm',8,z,'האות A בנוסחה מציינת שטח חתך. מחשבים התנגדות לפי אורך במטרים והיגב לפי אורך בקילומטרים. בכתיבת עכבה למטר מחלקים את ההיגב לקילומטר באלף מראש.');
 book('iRule highLow threePhase insert answerA saveI currentA answerOne',8,zero,'זרם משלים ברשת תלת־פאזית. במונה הפרש מתחי קו באותו מופע. במכנה שורש שלוש כפול סכום העכבות למופע. בשאלה יש חמישה קטעים שיש לכלול בסכום. הזרם מחושב מ־F אל A.');
 book('phase',3,r`U_{\rm line}=\sqrt3\cdot U_{\rm ph}`,'במערכת סימטרית מחלקים את גודל המתח השלוב בשורש שלוש כדי לקבל מתח מופע. בהנחת מקורות באותו מופע עושים זאת גם להפרש המתחים.');
 book('same cancel stillLoads',8,r`U_1=U_2\quad\Longrightarrow\quad I_0=0\,\mathrm A`,'בשורה התחתונה בעמ׳ 8 מתאפס הזרם המשלים כאשר מתחי המקורות שווים בגודל ובזווית. צרכנים מחוברים ממשיכים לצרוך זרם.');
 book('yesLoads',8,r`I_{U1}+I_{U2}=I_A+I_B+I_C`,'זוהי שורת המאזן לשלושה צרכנים בנוסחאון. בשאלה ארבעה צרכנים, ולכן סכום ההזנות הוא סכום הזרמים היוצאים בצמתים B עד E.');
 book('power pc sd calcC',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'בשורה הראשונה האינדקס מציין עומס מרבי. כאן משתמשים בקשר בין הזרם להספק של כל עומס בנקודת העבודה הנתונה. ממירים קילוואט לוואט וקילו־וולט־אמפר לוולט־אמפר.');
 book('impedanceForm',8,split,'נוסחת הזרם מהמקור השמאלי לפי עכבות. במונה מכפילים כל זרם צרכן בסכום העכבות עד הקצה הנגדי. כשהעכבה למטר זהה בכל הקטעים מצמצמים אותה.');
 book('lengths threeLoads addFourth farLoad fromF lever cLoad dLoad eLoad fullSum ab400',8,lengths,'בשורת האורכים בעמ׳ 8 המקורות הם בשני קצות הרשת ויש שלושה צרכנים. בשאלה הם ארבעה. מחליפים את האיברים לפי שמות הצמתים, מוסיפים את הצרכן הרביעי ומחלקים באורך כל חמשת הקטעים. במתחים שווים הזרם המשלים אפס.');
 book('opposed signs negative minus plus corrected once',8,lengths,'הסימן שלפני הזרם המשלים נקבע לפי הכיוון. כאן מתח F גבוה יותר והזרם המשלים מחושב שמאלה. בכיוון הייחוס מ־A אל F יש לחסר את כולו פעם אחת.');
 book('drop reactive example',7,voltage,'טבלת מפל מתח בוולטים, שורה תלת־פאזית בשיטת זרמי קטעים. עמודת המפל האקטיבי משתמשת בחלק הממשי. לעמודת המפל הריאקטיבי מחליפים את סימן החלק המדומה של הזרם לפי ההערה בתחתית העמוד.');
 book('method difference',7,voltage,'עד צומת C מציבים רק את זרמי הקטעים AB ו־BC. רכיבי המפל לפי הטבלה הם 13.77259 ו־1.98109 וולט בקירוב. מחסרים את סכומם מ־400. בגישה המרוכבת מחשבים גם את הרכיב הניצב לפני לקיחת הגודל.');
}

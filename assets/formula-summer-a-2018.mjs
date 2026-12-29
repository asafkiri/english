// Source cards are scoped to a question and its exact expressions.
// The app and the static reading pages use the same derivation.
export function summerA18Proofs({key, card, step}) {
  const papers = new Map();
  function add(n, source, why, base, example, lines, includeBase=false) {
    const id = '2018-summer-a-' + n;
    if (!papers.has(id)) papers.set(id, new Map());
    const entries = papers.get(id);
    const proof = card(source,
      step('מה הקשר בין הגדלים?', why, ...base) +
      step('מציבים בשאלה', example, ...lines));
    for (const tex of includeBase ? [...base, ...lines] : lines) {
      if (entries.has(key(tex))) throw Error('Duplicate formula in ' + id);
      entries.set(key(tex), proof);
    }
  }

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 12–13 · מחולל ושיקוף עכבה",
    "תחת ״גנרטור״ מציבים את אחוז ההיגב במונה ואת 100 במכנה. למחולל בשאלה יש היגב בלבד ולכן משתמשים במתח הקצר הנתון באחוזים.", [
      String.raw`X_G^\prime=X_G(U_K/U_G)^2`
    ],
    "מחשבים את ההיגב בצד המחולל ואז משקפים אותו לצד הקצר.", [
      String.raw`X_G=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`,
      String.raw`X_G=\frac{\textcolor{#1d4e89}{10}\cdot\textcolor{#087066}{16^2}}{100\cdot25}=1.024\,\Omega`,
      String.raw`X'_G=1.024\left(\frac{161}{16}\right)^2`,
      String.raw`X'_G=103.684\,\Omega`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 12 · שנאי",
    "בשורה עם מתח הקצר הכולל מחשבים את גודל העכבה של שנאי אחד. נתון בשאלה שההתנגדות זניחה, ולכן גודל העכבה שווה להיגב.", [
      String.raw`Z_{TR}=jX_{TR}`
    ],
    "מציבים במונה את המספר שלפני סימן האחוז. החלוקה ב־100 כבר מופיעה במכנה.", [
      String.raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 12 · עכבת השנאי",
    "בעכבה השראתית טהורה כל מתח הקצר שייך להיגב. המחולל והשנאי נושאים אותו זרם במעגל השקול ולכן העכבות מסתכמות.", [
      String.raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`
    ],
    "מחשבים את העכבה לפי המתח הנקוב של השנאי בצד הקצר.", [
      String.raw`X_{T1}=\frac{8\cdot161^2}{100\cdot10}`,
      String.raw`X_{T1}=207.368\,\Omega`,
      String.raw`Z_K=j(103.684+207.368)`,
      String.raw`Z_K=j311.052\,\Omega`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 11 · זרם קצר מרבי",
    "לכל מופע אותה עכבה. מחלקים את מתח המופע המתוקן בגודל עכבת המסלול.", [
      String.raw`U_{ph}=U_n/\sqrt3`,
      String.raw`I_{k,\max}=1.1U_{ph}/\lvert Z_k\rvert`
    ],
    "ממירים 161 קילו־וולט לוולט. מקדם המתח נכנס למונה פעם אחת בלבד.", [
      String.raw`I_{k,\max}=\frac{\textcolor{#1d4e89}{1.1}\,U_n}{\sqrt3\,\textcolor{#087066}{|Z_K|}}`,
      String.raw`I_k(K)=\frac{\textcolor{#1d4e89}{1.1}\cdot161000}{\sqrt3\cdot \textcolor{#087066}{311.052}}`,
      String.raw`I_k(K)\approx328.72\,\mathrm A`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 13 · קו חלוקה וחיבור במקביל",
    "נתוני הקו הם לאורכו של קילומטר אחד. כופלים באורך הקו ורק אז מחברים במקביל.", [
      String.raw`Z=(r_0+jx_0)\ell`,
      String.raw`Z\parallel Z=\frac{Z^2}{2Z}=\frac Z2`
    ],
    "לשני הענפים אותו מתח. כל אחד מוליך חצי מזרם הקצר המגיע לפס.", [
      String.raw`Z_{L1}=Z_{L2}=(0.70+j0.35)10`,
      String.raw`Z_{L1}=7+j3.5\,\Omega`,
      String.raw`Z_{12}=Z_{L1}/2=3.5+j1.75\,\Omega`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 11 · זרם קצר תלת־מופעי",
    "מחברים חלק ממשי לממשי ומדומה למדומה. את גודל הסכום מוצאים לפי פיתגורס.", [
      String.raw`Z_L=Z_K+Z_{12}`,
      String.raw`\lvert Z_L\rvert=\sqrt{R_L^2+X_L^2}`,
      String.raw`I_k(L)=\frac{1.1U_L}{\sqrt3\lvert Z_L\rvert}`
    ],
    "שומרים את העכבה המרוכבת עבור הסעיף הבא. משתמשים בגודל שלה רק לחישוב גודל הזרם.", [
      String.raw`Z_L=3.5+j(311.052+1.75)`,
      String.raw`Z_L=3.5+j312.802\,\Omega`,
      String.raw`|Z_L|=\sqrt{3.5^2+312.802^2}`,
      String.raw`|Z_L|\approx312.82158\,\Omega`,
      String.raw`I_k(L)\approx\frac{1.1\cdot161000}{\sqrt3\cdot312.82158}`,
      String.raw`I_k(L)\approx326.86\,\mathrm A`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 13 · שיקוף עכבות",
    "משקפים את העכבה בנקודה L לצד של M. יחס המתחים בריבוע מכפיל גם את ההתנגדות וגם את ההיגב.", [
      String.raw`Z'_L=Z_L\left(\frac{U_M}{U_L}\right)^2`
    ],
    "המתח הרצוי במונה והמתח המקורי במכנה.", [
      String.raw`Z'_L=(3.5+j312.802)\left(\frac{22}{161}\right)^2`,
      String.raw`Z'_L\approx0.06535+j5.84068\,\Omega`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 12 · שנאי אחד",
    "לפי השאלה לשנאי יש היגב בלבד, ולכן ההיגב שווה לגודל העכבה.", [
      String.raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`
    ],
    "לשנאי T4 מתח קצר של 7% והספק של 6 מגה־וולט־אמפר. מציבים 7 במונה ומשאירים את 100 במכנה. המתח בצד M הוא 22 קילו־וולט. לשנאי T5 אותם נתונים.", [
      String.raw`X_{T4}=\frac{7\cdot22^2}{100\cdot6}`,
      String.raw`X_{T4}=X_{T5}=5.64666\ldots\,\Omega`
    ]);

  add(1, "חיבור במקביל אחרי חישוב כל שנאי לפי נוסחאון מה״ט, פברואר 2026, עמ׳ 12",
    "שני השנאים מחוברים בין אותם פסים. ההיגבים שלהם שווים, ולכן ההיגב השקול הוא חצי מההיגב של שנאי אחד.", [
      String.raw`X_{45}=\frac{X_{T4}\cdot X_{T5}}{X_{T4}+X_{T5}}`
    ],
    "מחלקים את תוצאת השנאי היחיד ב־2. ממשיכים עם הערך המלא עד לעיגול התוצאה.", [
      String.raw`X_{45}=\frac{X_{T4}}{2}`,
      String.raw`X_{45}=\frac{5.64666\ldots}{2}`,
      String.raw`X_{45}\approx2.82333\,\Omega`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 13 · קו הולכה",
    "ההתנגדות וההיגב נתונים לקילומטר. כופלים את שניהם באורך הקו.", [
      String.raw`Z=(r_0+jx_0)\ell`
    ],
    "אורך הקו L4 הוא 6 ק״מ. הקו כבר נמצא בצד של M.", [
      String.raw`Z_{L4}=(0.7+j0.35)\cdot6`,
      String.raw`Z_{L4}=4.2+j2.1\,\Omega`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 11 · גודל הזרם המחזורי",
    "כל רכיב נכלל פעם אחת במסלול עד נקודת הקצר.", [
      String.raw`Z_M=Z'_L+jX_{45}+Z_{L4}`,
      String.raw`I_k(M)=\frac{1.1U_M}{\sqrt3\lvert Z_M\rvert}`
    ],
    "מחברים עכבות לפני שמחשבים גודל. המתח הנקוב בצד זה הוא 22 ק״ו. גם כאן מחילים את מקדם המתח על המונה בלבד.", [
      String.raw`Z_M=Z^\prime_L+jX_{45}+Z_{L4}`,
      String.raw`R_M\approx0.06535+4.2`,
      String.raw`R_M\approx4.26535\,\Omega`,
      String.raw`X_M\approx5.84068+2.82333+2.1`,
      String.raw`X_M\approx10.76401\,\Omega`,
      String.raw`|Z_M|=\sqrt{4.26535^2+10.76401^2}`,
      String.raw`|Z_M|\approx11.5783\,\Omega`,
      String.raw`I_k(M)\approx\frac{1.1\cdot22000}{\sqrt3\cdot11.5783}`,
      String.raw`I_k(M)\approx1206.73\,\mathrm A`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 13 · זרם הלם וטבלת שאלה 1 בעמ׳ 2",
    "הכפלה בשורש שתיים עוברת מערך אפקטיבי לשיא הסינוס. מקדם ההלם מביא בחשבון את הרכיב החולף.", [
      String.raw`k_{\rm sh}=f(R_M/X_M)`,
      String.raw`i_p=\sqrt2\,k_{\rm sh}I_k`
    ],
    "היחס חסר יחידות. אם מבצעים אינטרפולציה בין 0.3 ל־0.4 מקבלים כ־1.304 ולכן שיא של כ־2.23 קילו־אמפר. בתשובה השתמשנו בערך הטבלה הקרוב, 1.30.", [
      String.raw`R_M/X_M\approx4.26535/10.76401`,
      String.raw`R_M/X_M\approx0.3963`,
      String.raw`i_p=\sqrt2\,k_{\rm sh}I_k(M)`,
      String.raw`i_p\approx\sqrt2\cdot \textcolor{#1d4e89}{1.30}\cdot \textcolor{#087066}{1206.73}`,
      String.raw`i_p\approx2219\,\mathrm A\approx2.22\,\mathrm{kA}`
    ]);

  add(2, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6 · משולש ההספקים",
    "הספק פעיל הוא הניצב הצמוד לזווית. היחס בין הניצב שמול הזווית לניצב הצמוד הוא הטנגנס.", [
      String.raw`\tan\varphi=Q/P`,
      String.raw`\varphi=\cos^{-1}(c)`,
      String.raw`Q=P\tan(\cos^{-1}c)`
    ],
    "לכל צרכן ערך אחר של מקדם ההספק. את הזווית מוצאים לפני הכפל בהספק הפעיל.", [
      String.raw`Q=\textcolor{#1d4e89}{P}\tan(\cos^{-1}\textcolor{#087066}{c})`,
      String.raw`Q_A=\textcolor{#1d4e89}{6}\tan(\cos^{-1}\textcolor{#087066}{0.72})`,
      String.raw`Q_A\approx5.78312\,\mathrm{MVAr}`,
      String.raw`Q_B=\textcolor{#1d4e89}{10}\tan(\cos^{-1}\textcolor{#087066}{0.88})`,
      String.raw`Q_B\approx5.39743\,\mathrm{MVAr}`,
      String.raw`P=6+10=16\,\mathrm{MW}`,
      String.raw`Q=Q_A+Q_B\approx11.18055\,\mathrm{MVAr}`
    ]);

  add(2, "נוסחאון מה״ט, פברואר 2026, עמ׳ 4 ו־6 · הספק תלת־מופעי מאוזן",
    "לוקחים את מתח המופע כייחוס. בחיבור שלושת המופעים מתקבל שורש שלוש כפול המתח הקווי כפול הזרם הצמוד.", [
      String.raw`S=3U_{ph}\overline I^{\,*}`,
      String.raw`\overline I=(P-jQ)/(\sqrt3\,U)`
    ],
    "שני הגדלים חיוביים. הסימן השלילי בביטוי המרוכב מציין פיגור. היחס בין מגה־ואט לקילו־וולט נותן קילו־אמפר.", [
      String.raw`I_a=\frac{\textcolor{#1d4e89}{P}}{\sqrt3\,\textcolor{#087066}{U}}\quad I_r=\frac{\textcolor{#1d4e89}{Q}}{\sqrt3\,\textcolor{#087066}{U}}`,
      String.raw`I_a=\frac{\textcolor{#1d4e89}{16\cdot10^3}}{\sqrt3\cdot\textcolor{#087066}{22}}\approx419.89\,\mathrm A`,
      String.raw`I_r\approx\frac{\textcolor{#1d4e89}{11.18055\cdot10^3}}{\sqrt3\cdot\textcolor{#087066}{22}}`,
      String.raw`I_r\approx293.41\,\mathrm A`,
      String.raw`\bar I\approx419.89-j293.41\,\mathrm A`,
      String.raw`|\bar I|=\sqrt{I_a^2+I_r^2}`,
      String.raw`|\bar I|\approx512.25\,\mathrm A`
    ]);

  add(2, "נוסחאון מה״ט, פברואר 2026, עמ׳ 13 · עכבת קו וחיבור בטור",
    "ההתנגדות וההיגב של הקו נקובים לקילומטר. לקבל נתון היגב כולל באוהם.", [
      String.raw`Z=(r_0+jx_0)\ell-jX_C`
    ],
    "כיוון שהיגב הקבל שלילי, הוא מפחית את החלק המדומה. אחרי הפיצוי הקו עדיין השראתי.", [
      String.raw`R=r_0\ell,\quad X=x_0\ell-X_C`,
      String.raw`R=0.2\cdot20=4\,\Omega`,
      String.raw`X=0.4\cdot20-5=3\,\Omega`
    ]);

  add(2, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6–7 · טבלת מפל מתח בוולטים, תלת־מופעית, זרמי קטעים",
    "מכפילים זרם בעכבה ולוקחים את הרכיב שבכיוון מתח הצרכנים. זהו הקירוב האורכי.", [
      String.raw`\Delta U\approx\sqrt3\,\Re[(I_a-jI_r)(R+jX)]`,
      String.raw`\Re[(I_a-jI_r)(R+jX)]=I_aR+I_rX`
    ],
    "מחלקים את סכום שני רכיבי המפל במתח הקווי של הצרכנים ומכפילים במאה. משתמשים באותן יחידות בשבר.", [
      String.raw`\Delta U\simeq\sqrt3(\textcolor{#1d4e89}{I_aR}+\textcolor{#087066}{I_rX})`,
      String.raw`\Delta U_a\approx\sqrt3\cdot419.891\cdot4`,
      String.raw`\Delta U_a\approx2909.09\,\mathrm V`,
      String.raw`\Delta U_r\approx\sqrt3\cdot293.413\cdot3`,
      String.raw`\Delta U_r\approx1524.62\,\mathrm V`,
      String.raw`\Delta U\approx2909.09+1524.62`,
      String.raw`\Delta U\approx4433.71\,\mathrm V`,
      String.raw`\Delta U_\%\approx\frac{4433.71}{22000}\cdot100\approx20.15\%`
    ]);

  add(2, "נוסחאון מה״ט, פברואר 2026, עמ׳ 12 · שנאי",
    "מתח הקצר באחוזים קובע את גודל העכבה. המתח הוא המתח הנקוב בצד שבו מחושבים הזרמים, כאן הצד המשני.", [
      String.raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
      String.raw`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`
    ],
    "בעמוד 3 של השאלון נתונה עכבה השראתית בלבד. מציבים אפס בהתנגדות ומקבלים היגב השווה לגודל העכבה.", [
      String.raw`Z_{TR}=\frac{7\cdot24^2}{100\cdot25}=1.6128\,\Omega`,
      String.raw`X_{TR}=\sqrt{1.6128^2-0^2}=1.6128\,\Omega`
    ], true);

  add(2, "נוסחאון מה״ט, פברואר 2026, עמ׳ 21 · מפל המתח בשנאי, ועמ׳ 6 · רכיבי הזרם",
    "השורה הראשונה בסעיף 8 מציעה שתי דרכים לאותו מפל. בוחרים בזרם כי מסעיף א׳ כבר ידועים הרכיב הפעיל והרכיב העיוור.", [
      String.raw`\begin{aligned}\Delta U_{TR}&=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\&=\sqrt3\cdot I\cdot\big(R_{TR}\cos\varphi\\&\hspace{4.25em}{}+X_{TR}\sin\varphi\big)\end{aligned}`,
      String.raw`I_a=I\cdot\cos\varphi,\quad I_r=I\cdot\sin\varphi`
    ],
    "מכפילים את ההתנגדות ברכיב הפעיל ואת ההיגב ברכיב העיוור. השנאי השראתי בלבד, ולכן התרומה של ההתנגדות מתאפסת.", [
      String.raw`\Delta U_{TR}=\sqrt3\,(R_{TR}I_a+X_{TR}I_r)`,
      String.raw`\begin{aligned}\Delta U_{TR}&\approx\sqrt3\,\big(0\cdot419.891\\&\quad+1.6128\cdot293.413\big)\\&\approx819.64\,\mathrm V\end{aligned}`
    ], true);

  add(2, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6 · סעיף 2.1, המרה לאחוזים",
    "מחלקים את המפל במתח הייחוס באותן יחידות. כופלים במאה כדי לעבור מיחס לאחוזים.", [
      String.raw`\Delta U_\%=\frac{\Delta U}{U}\cdot100`
    ],
    "מייחסים את המפל למתח המשני הנקוב של השנאי. ממירים 24 קילו־וולט לוולטים לפני החלוקה.", [
      String.raw`\Delta U_{TR\%}\approx\frac{819.64}{24000}\cdot100\approx3.42\%`
    ], true);

  add(2, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6 ו־21 · מאזן מתחים בין שתי נקודות",
    "מפל המתח שווה להפרש בין המתח בתחילת הקו למתח בסופו. מעבירים את מתח הסיום לאגף השני.", [
      String.raw`\Delta U_L=U_B-U_{\rm load}`,
      String.raw`U_B=U_{\rm load}+\Delta U_L`,
      String.raw`K=U_{1n}/U_{2n}\Rightarrow U_{20}=U_A/K`
    ],
    "כדי לקבל את המתח הזה בעומס צריך מתח ריקם גבוה יותר. בודקים בנפרד מה מתקבל בדרגה הנקובה.", [
      String.raw`U_B\approx U_{\rm load}+\Delta U`,
      String.raw`U_B\approx22+4.43371=26.43371\,\mathrm{kV}`,
      String.raw`U_{20}=U_A\,\frac{U_{2n}}{U_{1n}}`,
      String.raw`U_{20}=165\cdot\frac{24}{161}\approx24.60\,\mathrm{kV}`
    ]);

  add(3, "נוסחאון מה״ט, פברואר 2026, עמ׳ 19 · שטף אור ונצילות אורית",
    "הנצילות היא כמות הלומן לכל ואט. מכפילים בהספק של פנס יחיד.", [
      String.raw`\eta=\Phi/P\Rightarrow\Phi=P\eta`,
      String.raw`I_\alpha=i_\alpha\Phi_{\rm klm}`
    ],
    "האות הקטנה מייצגת קריאה לכל אלף לומן והגדולה את העוצמה בפועל בקנדלה. כופלים ב־30 פעם אחת.", [
      String.raw`\Phi=\textcolor{#1d4e89}{200}\cdot\textcolor{#087066}{150}=30000\,\mathrm{lm}`,
      String.raw`\Phi_{\rm klm}=30000/1000=30`
    ]);

  add(3, "נוסחאון מה״ט, פברואר 2026, עמ׳ 19 · תאורת חוץ, רמת הארה בנקודה מסוימת",
    "המרחק האופקי הוא הניצב מול הזווית והגובה הוא הניצב הצמוד. בעוצמה אלכסונית גם המרחק גדל וגם זווית הפגיעה משתנה.", [
      String.raw`\tan\alpha=d/h`,
      String.raw`s=h/\cos\alpha`,
      String.raw`E=I_\alpha\cos\alpha/s^2`,
      String.raw`E=I_\alpha\cos^3\alpha/h^2`
    ],
    "משתמשים באותה נוסחה לכל פנס. תרומות שוות אפשר לכפול במספר הפנסים השווים ואז לחבר.", [
      String.raw`E=\frac{\textcolor{#1d4e89}{i_\alpha}\cdot30\cdot\cos^3\alpha}{\textcolor{#087066}{12^2}}`,
      String.raw`E_2=\frac{\textcolor{#1d4e89}{45}\cdot30}{\textcolor{#087066}{12^2}}=9.375\,\mathrm{lx}`,
      String.raw`\alpha=\tan^{-1}(24/12)\approx63.435^\circ`,
      String.raw`E_1=E_3=\frac{\textcolor{#1d4e89}{151}\cdot30\cos^3\alpha}{\textcolor{#087066}{12^2}}`,
      String.raw`E_1=E_3\approx2.814\,\mathrm{lx}`,
      String.raw`E_A\approx9.375+2\cdot2.814\approx15.0\,\mathrm{lx}`
    ]);

  add(3, "נוסחאון מה״ט, פברואר 2026, עמ׳ 19 · חתך צד בתאורת חוץ ונתוני איור א׳",
    "מוצאים תחילה את המרחק על הקרקע לפי פיתגורס. עוברים לחתך אנכי כדי למצוא את זווית הקרן.", [
      String.raw`d=\sqrt{x^2+y^2}`,
      String.raw`\alpha=\tan^{-1}(d/h)`
    ],
    "לנקודה B אין הסטה לרוחב. לנקודה C יש הסטה בשני הצירים ולכן הזווית שלה גדולה יותר.", [
      String.raw`d_B=24/2=12\,\mathrm m`,
      String.raw`\alpha_B=\tan^{-1}(12/12)=45^\circ`,
      String.raw`d_C=\sqrt{12^2+12^2}=12\sqrt2\,\mathrm m`,
      String.raw`\alpha_C=\tan^{-1}(\sqrt2)\approx54.736^\circ`
    ]);

  add(3, "נוסחאון מה״ט, פברואר 2026, עמ׳ 19 · סכום ההארות בנקודה",
    "לכל נקודה שתי תרומות שוות בגובה ובמרחק. גורם שתיים סופר פנסים ואילו גורם 30 ממיר את קריאת הגרף לעוצמה ממשית.", [
      String.raw`E_{\rm total}=E_2+E_3`,
      String.raw`E_{\rm total}=2i_\alpha\Phi_{\rm klm}\cos^3\alpha/h^2`
    ],
    "שומרים בזיכרון את הזווית המלאה. דיוק התוצאה מוגבל על ידי הקריאה בגרף.", [
      String.raw`E_B=\frac{2\cdot \textcolor{#1d4e89}{192}\cdot30\cos^3 45^\circ}{12^2}`,
      String.raw`E_B\approx28.28\,\mathrm{lx}`,
      String.raw`E_C=\frac{2\cdot \textcolor{#1d4e89}{174}\cdot30\cos^3\alpha_C}{12^2}`,
      String.raw`E_C\approx13.95\,\mathrm{lx}`
    ]);

  add(5, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6 · רכיבי זרם פעיל ועיוור",
    "הגודל והקוסינוס נתונים. מחשבים את הסינוס לפי פיתגורס ובוחרים סימן לפי אופי הצרכן.", [
      String.raw`I_a=I\cos\varphi`,
      String.raw`I_r=I\sqrt{1-\cos^2\varphi}`,
      String.raw`\bar I=I_a\pm jI_r`
    ],
    "ב־C הזרם מקדים. בשני הצרכנים האחרים הוא מפגר. משתמשים במקדם 0.707 כפי שנדפס.", [
      String.raw`\bar I=I(c\pm j\sqrt{1-c^2})`,
      String.raw`\bar I_C=\textcolor{#1d4e89}{50}(\textcolor{#087066}{0.6}+j\sqrt{1-0.6^2})`,
      String.raw`\bar I_C=30+j40\,\mathrm A`,
      String.raw`\bar I_D=\textcolor{#1d4e89}{100}(\textcolor{#087066}{0.8}-j\sqrt{1-0.8^2})`,
      String.raw`\bar I_D=80-j60\,\mathrm A`,
      String.raw`\bar I_E=\textcolor{#1d4e89}{70}(\textcolor{#087066}{0.707}-j\sqrt{1-0.707^2})`,
      String.raw`\bar I_E\approx49.490-j49.505\,\mathrm A`
    ]);

  add(5, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6 ו־8 · מעבר לחתך אחיד",
    "משווים בין התנגדות הקטע הנתון להתנגדות מוליך מנחושת בשטח הייחוס. המוליכות שווה בשניהם ולכן מצטמצמת.", [
      String.raw`R_i=\frac{\ell_i}{\gamma S_i}=\frac{\ell_i^\prime}{\gamma S_0}`,
      String.raw`\ell_i^\prime=\ell_i S_0/S_i`
    ],
    "בקטעים החיצוניים החתך כבר שווה לשטח הייחוס. רק האורכים של שני הקטעים הפנימיים מוכפלים.", [
      String.raw`\ell_i^\prime=\ell_i\frac{S_0}{S_i}`,
      String.raw`\ell^\prime_{CD}=\textcolor{#1d4e89}{50}\cdot\frac{\textcolor{#087066}{50}}{25}=100\,\mathrm m`,
      String.raw`\ell^\prime_{DE}=\textcolor{#1d4e89}{20}\cdot\frac{\textcolor{#087066}{50}}{25}=40\,\mathrm m`
    ]);

  add(5, "נוסחאון מה״ט, פברואר 2026, עמ׳ 8 · חלוקת זרמים לפי העכבות",
    "בחלוקת זרם בין שני מסלולים החלק שמגיע מצד A נקבע לפי התנגדות המסלול שמצד B. אחרי המעבר לחתך אחיד ההתנגדויות יחסיות לאורכים השקולים.", [
      String.raw`\bar I_{A,k}=\bar I_k\frac{R_{kB}}{R_{AB}}`,
      String.raw`\bar I_{AC}=\frac{\sum_k \bar I_k\ell^\prime_{kB}}{\ell^\prime_{AB}}`
    ],
    "מציבים כל זרם מרוכב עם המשקל שלו. האות M מסמנת את סכום מכפלות הזרמים באורכים, ביחידות אמפר כפול מטר.", [
      String.raw`L^\prime=60+100+40+50=250\,\mathrm m`,
      String.raw`\ell^\prime_{CB}=100+40+50=190\,\mathrm m`,
      String.raw`\ell^\prime_{DB}=40+50=90\,\mathrm m`,
      String.raw`\ell^\prime_{EB}=50\,\mathrm m`,
      String.raw`M=\textcolor{#1d4e89}{190}\bar I_C+\textcolor{#087066}{90}\bar I_D+\textcolor{#733b94}{50}\bar I_E`,
      String.raw`\begin{aligned}M&\approx190(30+j40)\\&+90(80-j60)\\&+50(49.490-j49.505)\end{aligned}`,
      String.raw`M\approx15374.5-j275.2474\,\mathrm{A\,m}`,
      String.raw`\bar I_{AC}=\frac{M}{250}`,
      String.raw`\bar I_{AC}\approx61.498-j1.101\,\mathrm A`
    ]);

  add(5, "נוסחאון מה״ט, פברואר 2026, עמ׳ 8 · מאזן זרמים בצמתים",
    "בכל צומת חלק מהזרם עובר לצרכן. את היתרה רושמים לפי הכיוון הקבוע משמאל לימין.", [
      String.raw`\bar I_{\rm out}=\bar I_{\rm in}-\bar I_{\rm load}`,
      String.raw`\bar I_{YX}=-\bar I_{XY}`
    ],
    "כשמשנים את כיוון החץ הופכים את שני הסימנים. הגודל נשאר זהה.", [
      String.raw`\bar I_{CD}=\bar I_{AC}-\bar I_C`,
      String.raw`\bar I_{CD}\approx61.498-j1.101-(30+j40)`,
      String.raw`\bar I_{CD}\approx31.498-j41.101\,\mathrm A`,
      String.raw`\bar I_{DE}=\bar I_{CD}-\bar I_D`,
      String.raw`\begin{aligned}\bar I_{DE}&\approx31.498-j41.101\\&-(80-j60)\end{aligned}`,
      String.raw`\bar I_{DE}\approx-48.502+j18.899\,\mathrm A`,
      String.raw`\bar I_{EB}=\bar I_{DE}-\bar I_E`,
      String.raw`\begin{aligned}\bar I_{EB}&\approx-48.502+j18.899\\&-(49.490-j49.505)\end{aligned}`,
      String.raw`\bar I_{EB}\approx-97.992+j68.404\,\mathrm A`
    ]);

  add(5, "נוסחאון מה״ט, פברואר 2026, עמ׳ 8 · זרם משלים ברשת תלת־מופעית",
    "חוק אוהם חל על מסלול של מופע אחד. המתח הנתון הוא בין קווים ולכן עוברים למתח מופעי לפני החלוקה בהתנגדות.", [
      String.raw`R_\Sigma=\frac{L^\prime}{\gamma S_0}`,
      String.raw`I_0=\frac{U_B-U_A}{\sqrt3\,R_\Sigma}`
    ],
    "המתח ב־B גבוה יותר. בהיעדר היגב הזרם הזה ממשי, וכל ארבעת הקטעים נושאים אותו.", [
      String.raw`R_\Sigma=\frac{\textcolor{#1d4e89}{250}}{\textcolor{#087066}{57}\cdot50}\approx0.087719\,\Omega`,
      String.raw`I_0=\frac{\textcolor{#1d4e89}{400-394}}{\sqrt3\cdot\textcolor{#087066}{0.087719}}`,
      String.raw`I_0\approx39.491\,\mathrm A`
    ]);

  add(5, "נוסחאון מה״ט, פברואר 2026, עמ׳ 8 · זרם עומס וזרם משלים",
    "בוחרים כיוון חיובי אחד לכל החישוב. בקטע שבו זרם העומס כבר פנה שמאלה, החיסור מגדיל את גודל הרכיב הפעיל.", [
      String.raw`\bar I^{(c)}_{XY}=\bar I^{(a)}_{XY}-I_0`
    ],
    "בסעיף א׳ עברו לכיוון D כ־31.5 אמפר פעילים מצד C. זרם ההשוואה בכיוון ההפוך גדול יותר ולכן כיוון ההזנה בקטע זה מתחלף.", [
      String.raw`\bar I_{AC}\approx(61.498-39.491)-j1.101`,
      String.raw`\bar I_{CD}\approx(31.498-39.491)-j41.101`,
      String.raw`\bar I_{DE}\approx-48.502-39.491+j18.899`,
      String.raw`\bar I_{EB}\approx-97.992-39.491+j68.404`
    ]);

  add(5, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6 ו־8 · גודל וכיוון זרם",
    "היפוך החץ שקול לכפל במספר מינוס אחת, כלומר לסיבוב של 180 מעלות. אורך הווקטור נשמר.", [
      String.raw`\bar I_{DC}=-\bar I_{CD}`,
      String.raw`I=\sqrt{I_a^2+I_r^2}`
    ],
    "הזרם הכולל גדול מהרכיב הפעיל לבדו. מחשבים באותו אופן את יתר הגדלים בטבלה.", [
      String.raw`\bar I_{DC}\approx7.993+j41.101\,\mathrm A`,
      String.raw`I_{DC}\approx\sqrt{7.993^2+41.101^2}`,
      String.raw`I_{DC}\approx41.87\,\mathrm A`
    ]);

  add(5, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6–7 · מפל מתח אורכי בוולטים",
    "כאשר היגב הקו זניח רק הרכיב הפעיל תורם למפל האורכי. מחשבים את ההפרש בין המתחים הקוויים.", [
      String.raw`\Delta U\simeq\sqrt3(I_aR+I_rX)`,
      String.raw`X=0\Rightarrow\Delta U\simeq\sqrt3\,I_aR`,
      String.raw`U_C\simeq U_A-\Delta U_{AC}`
    ],
    "מציבים את הרכיב הממשי של הזרם מסעיף ג׳ ואת ההתנגדות של קטע AC בלבד.", [
      String.raw`R_{AC}=\frac{60}{57\cdot50}\approx0.021053\,\Omega`,
      String.raw`\Delta U_{AC}\approx\sqrt3\cdot \textcolor{#1d4e89}{22.007}\frac{\textcolor{#087066}{60}}{57\cdot50}`,
      String.raw`\Delta U_{AC}\approx0.80248\,\mathrm V`,
      String.raw`U_C\approx394-0.80248`,
      String.raw`U_C\approx393.20\,\mathrm V`
    ]);

  add(6, "הגדרת נצילות והספקי הצרכנים · שאלון 90624, עמ׳ 8 · נוסחאון מה״ט במכונות חשמל והינע, מרץ 2025, עמ׳ 20, סעיף 2.2",
    "מספר הצרכנים כפול ההספק של כל אחד נותן את הספק היציאה הכולל. הפסדי המנוע מגדילים את ההספק הנדרש מהרשת.", [
      String.raw`\eta=P_{\rm out}/P_{\rm in}`,
      String.raw`P_{\rm in}=\frac{nP_{\rm shaft}}{\eta}`
    ],
    "ממירים לפי 736 ואט לכוח סוס, כלומר 0.736 קילוואט. למנועי הלוח הראשון נתונה נצילות 82%. בלוח השני הנצילות 88% ואילו 0.82 הוא מקדם ההספק שלו.", [
      String.raw`P_1=\frac{\textcolor{#1d4e89}{20}\cdot\textcolor{#087066}{15}}{0.82}\approx365.854\,\mathrm{kW}`,
      String.raw`P_{2,\rm out}=15\cdot16\cdot0.736`,
      String.raw`P_{2,\rm out}=176.64\,\mathrm{kW}`,
      String.raw`P_2=\frac{176.64}{0.88}\approx200.727\,\mathrm{kW}`,
      String.raw`P_3=10\cdot12.5=125\,\mathrm{kW}`
    ]);

  add(6, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6 ו־20 · זרם קווי מצריכה פעילה",
    "ההספק הפעיל שווה להספק המדומה כפול מקדם ההספק. מבטאים את ההספק המדומה באמצעות המתח הקווי והזרם.", [
      String.raw`P=S\cos\varphi`,
      String.raw`S=\sqrt3\,U I`,
      String.raw`I=\frac{P}{\sqrt3\,U\cos\varphi}`
    ],
    "מציבים את ערכי מקדם ההספק לפני השיפור. שומרים במחשבון את ההספק המלא לפני העיגול.", [
      String.raw`I=\frac{\textcolor{#1d4e89}{P_{\rm in}}}{\sqrt3\,U\,\textcolor{#087066}{\cos\varphi}}`,
      String.raw`I_1\approx\frac{365.854\cdot1000}{\sqrt3\cdot400\cdot0.80}`,
      String.raw`I_1\approx660.08\,\mathrm A`,
      String.raw`I_2\approx\frac{200.727\cdot1000}{\sqrt3\cdot400\cdot0.82}`,
      String.raw`I_2\approx353.32\,\mathrm A`,
      String.raw`I_3=\frac{125000}{\sqrt3\cdot400\cdot1}`,
      String.raw`I_3\approx180.42\,\mathrm A`
    ]);

  add(6, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6 ו־16 · ממקדם ההספק ליחס שבין ההספקים",
    "תחילה מוצאים את זווית העומס בעזרת קוסינוס הפוך. הטנגנס של אותה זווית נותן את היחס הדרוש.", [
      String.raw`\cos\varphi=c`,
      String.raw`\varphi=\cos^{-1}c`,
      String.raw`\tan\varphi=Q/P`
    ],
    "מסמנים את הטנגנס הרצוי באות t עם כוכבית. שומרים את מלוא הספרות לשלב הבא.", [
      String.raw`t_1=\tan(\cos^{-1}0.80)=0.75`,
      String.raw`t_2=\tan(\cos^{-1}0.82)\approx0.698004`,
      String.raw`t_*=\tan(\cos^{-1}0.92)\approx0.425998`
    ]);

  add(6, "נוסחאון מה״ט, פברואר 2026, עמ׳ 16 · הספק הסוללה לשיפור מקדם ההספק",
    "גודל ההספק הקיבולי הדרוש מתקבל מחיסור שני ההספקים העיוורים. אם המקדם כבר עומד ביעד, אין צורך להוסיף קבלים.", [
      String.raw`Q=P\tan\varphi`,
      String.raw`Q_C=Q_{\rm before}-Q_{\rm target}`,
      String.raw`Q_C=P(t-t_*)`
    ],
    "בלוח החימום מקדם ההספק שווה לאחד. קבלים רק יוסיפו רכיב קיבולי מיותר.", [
      String.raw`Q_C=P(\textcolor{#1d4e89}{t}-\textcolor{#087066}{t_*})`,
      String.raw`Q_{C1}\approx365.854(0.75-0.425998)`,
      String.raw`Q_{C1}\approx118.54\,\mathrm{kvar}`,
      String.raw`Q_{C2}\approx200.727(0.6980-0.4260)`,
      String.raw`Q_{C2}\approx54.60\,\mathrm{kvar}`,
      String.raw`Q_{C3}=0\,\mathrm{kvar}`
    ]);

  add(6, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6 ו־16 · מאזן ההספקים בפס הראשי",
    "ללוחות מקדמי הספק שונים. את הסכום מקבלים לפי שני הצירים המשותפים של משולשי ההספקים.", [
      String.raw`P_\Sigma=\sum_iP_i`,
      String.raw`Q_\Sigma=\sum_i P_i\tan\varphi_i`
    ],
    "סוכמים לפני עיגול הספקי הלוחות. לשני סוגי המנועים אופי השראתי ולכן התרומות העיוורות מצטרפות.", [
      String.raw`P_\Sigma=\frac{300}{0.82}+\frac{176.64}{0.88}+125`,
      String.raw`P_\Sigma\approx691.5809\,\mathrm{kW}`,
      String.raw`Q_1=\frac{300}{0.82}\cdot0.75\approx274.3902\,\mathrm{kvar}`,
      String.raw`Q_2\approx\frac{176.64}{0.88}\cdot0.698004`,
      String.raw`Q_2\approx140.1085\,\mathrm{kvar}`,
      String.raw`Q_\Sigma=Q_1+Q_2+0`,
      String.raw`Q_\Sigma\approx414.4987\,\mathrm{kvar}`
    ]);

  add(6, "נוסחאון מה״ט, פברואר 2026, עמ׳ 16 · פיצוי מרכזי",
    "מכפילים את כלל ההספק הפעיל ביחס הרצוי. מה שהרשת צריכה לספק אחרי התיקון נקבע לפי המפעל כולו.", [
      String.raw`Q_* = P_\Sigma t_*`,
      String.raw`Q_{C,\Sigma}=Q_\Sigma-Q_*`
    ],
    "ההפרש הוא גודל הסוללה המרכזית. הסוללות המקומיות אינן מחוברות בחלופה הזו.", [
      String.raw`Q_*\approx691.5809\cdot0.425998`,
      String.raw`Q_*\approx294.6122\,\mathrm{kvar}`,
      String.raw`Q_{C,\Sigma}\approx414.4987-294.6122`,
      String.raw`Q_{C,\Sigma}\approx119.89\,\mathrm{kvar}`
    ]);

  add(6, "נוסחאון מה״ט, פברואר 2026, עמ׳ 16 · קיבול לצלע בחיבור משולש",
    "בכל צלע ההספק העיוור הוא מכפלת התדירות הזוויתית, הקיבול וריבוע המתח. סכום שלוש הצלעות שווה להספק הסוללה.", [
      String.raw`\omega=2\pi f`,
      String.raw`Q_{C,\Sigma}=3\omega C_\Delta U^2`,
      String.raw`C_\Delta=\frac{Q_{C,\Sigma}}{3\cdot2\pi f U^2}`
    ],
    "ממירים מקילו־ואר לוואר לפני ההצבה. הקיבול המתקבל הוא של צלע אחת. לא מחלקים אותו שוב בשלוש.", [
      String.raw`C_\Delta=\frac{\textcolor{#1d4e89}{Q_{C,\Sigma}}}{3\cdot2\pi f\,\textcolor{#087066}{U^2}}`,
      String.raw`C_\Delta\approx\frac{119886.50}{3\cdot2\pi\cdot50\cdot400^2}`,
      String.raw`C_\Delta\approx0.0007950220\,\mathrm F`,
      String.raw`C_\Delta\approx795.02\,\mu\mathrm F`
    ]);

  add(6, "נוסחאון מה״ט, פברואר 2026, עמ׳ 16 · מתח התחלתי ומתח סופי",
    "מתח השיא של סינוס גדול פי שורש שתיים מהערך היעיל. לעומת זאת אחוז היעד מתייחס למתח העבודה הנתון.", [
      String.raw`U_0=\sqrt2\,U`,
      String.raw`U_f=0.06\,U`
    ],
    "מכאן שהיחס בלוגריתם הוא 24 חלקי 565.685. הצבה של 0.06 לבדו הייתה מתייחסת לשישה אחוזים ממתח השיא.", [
      String.raw`U_0=\sqrt2\cdot400\approx565.685\,\mathrm V`,
      String.raw`U_f=0.06\cdot400=24\,\mathrm V`
    ]);

  add(6, "נוסחאון מה״ט, פברואר 2026, עמ׳ 16 · התנגדות מרבית לפריקה",
    "מתח הקבל דועך מעריכית. מחלקים במתח ההתחלתי ומפעילים לוגריתם טבעי כדי להוריד את הזמן מהמעריך.", [
      String.raw`U(t)=U_0e^{-t/(R C_\Delta)}`,
      String.raw`\ln(U_f/U_0)=-\frac{t}{RC_\Delta}`,
      String.raw`R_{\max}=\frac{t}{C_\Delta\ln(U_0/U_f)}`
    ],
    "הלוגריתם של היחס הקטן מאחד שלילי. סימן המינוס בנוסחה משאיר התנגדות חיובית. מחשבים עם הקיבול בפאראד.", [
      String.raw`R_{\max}=\frac{-t}{C_\Delta\ln(U_f/U_0)}`,
      String.raw`R_{\max}\approx\frac{-60}{0.0007950220\ln\left(\tfrac{24}{565.685}\right)}`,
      String.raw`R_{\max}\approx23882.91\,\Omega`,
      String.raw`R_{\max}\approx23.883\,\mathrm{k}\Omega`
    ]);

  add(6, "נוסחאון מה״ט, פברואר 2026, עמ׳ 16 · בדיקה באמצעות משוואת הפריקה",
    "מחזירים את ההתנגדות שנבחרה למשוואת הדעיכה ומוודאים שמתח הקבל אינו עולה על היעד.", [
      String.raw`\tau=R C_\Delta`,
      String.raw`U(t)=U_0e^{-t/\tau}`
    ],
    "הערך 22 קילו־אוהם הוא דוגמה לחישוב. השאלה מבקשת את ערך הנגדים לפי זמן הפריקה.", [
      String.raw`\tau\approx22000\cdot0.0007950220`,
      String.raw`\tau\approx17.490\,\mathrm s`,
      String.raw`U(60)\approx565.685\,e^{-60/17.490}`,
      String.raw`U(60)\approx18.31\,\mathrm V<24\,\mathrm V`
    ]);

  add(7, "נוסחאון מה״ט, פברואר 2026, עמ׳ 20 · זרם הקו מההספק הפעיל",
    "מסדרים את משוואת ההספק כך שהזרם יהיה לבדו. המתח בין הקווים כולל את היחס בין מתח קווי למתח מופעי.", [
      String.raw`P=\sqrt3\,U I\cos\varphi`,
      String.raw`I=P/(\sqrt3\,U\cos\varphi)`
    ],
    "משתמשים בוואט ובוולט כדי לקבל אמפר. מחלקים במקדם ההספק פעם אחת.", [
      String.raw`I=\frac{\textcolor{#1d4e89}{P}}{\sqrt3\,U\,\textcolor{#087066}{\cos\varphi}}`,
      String.raw`I=\frac{\textcolor{#1d4e89}{33\cdot10^6}}{\sqrt3\cdot36000\cdot\textcolor{#087066}{0.88}}`,
      String.raw`I\approx601.40653\,\mathrm A`
    ]);

  add(7, "נוסחאון מה״ט, פברואר 2026, עמ׳ 6 ו־23 · התנגדות מופע",
    "ככל שהמוליך ארוך יותר ההתנגדות גדלה. הגדלת החתך מקטינה אותה.", [
      String.raw`R=\rho\ell/A`,
      String.raw`\rho=1/\gamma`
    ],
    "האורך בנוסחה במטרים. נסמן את אורך הקו בקילומטרים באות L.", [
      String.raw`R=\frac{\textcolor{#1d4e89}{\ell}}{\gamma\,\textcolor{#087066}{A}}`,
      String.raw`R=\frac{\textcolor{#1d4e89}{12000}}{57\cdot\textcolor{#087066}{240}}`,
      String.raw`R\approx0.877193\,\Omega`
    ]);

  add(7, "נוסחאון מה״ט, פברואר 2026, עמ׳ 23 · מרחק בין מוליכים ורדיוס",
    "האות d בטבלה מציינת קוטר. בנוסחאות להיגב ולקיבול מופיע הרדיוס r. את המנה מחשבים ביחידות זהות.", [
      String.raw`D_m=\sqrt[3]{D_{RS}D_{ST}D_{TR}}`,
      String.raw`r=d/2`
    ],
    "מחלקים את הקוטר בשניים וממירים ממילימטרים לסנטימטרים. מחשבים לוגריתם עשרוני פעם אחת ושומרים להמשך.", [
      String.raw`D_m=\sqrt[3]{3\cdot3\cdot3}=3\,\mathrm m`,
      String.raw`D_m=300\,\mathrm{cm}`,
      String.raw`r=\frac{20.3}{2}=10.15\,\mathrm{mm}`,
      String.raw`r=1.015\,\mathrm{cm}`,
      String.raw`g=\log_{10}\frac{\textcolor{#1d4e89}{300}}{\textcolor{#087066}{1.015}}`,
      String.raw`g\approx2.4706552`
    ]);

  add(7, "נוסחאון מה״ט, פברואר 2026, עמ׳ 23 · היגב השראתי של הקו",
    "המרחק והרדיוס נכנסים דרך הלוגריתם שחושב. המקדם בנוסחה כבר מותאם לתדר השאלה.", [
      String.raw`x_0=0.144\log_{10}(D_m/r)+0.016`,
      String.raw`X=x_0 L`
    ],
    "התוספת 0.016 נמצאת מחוץ ללוגריתם. כופלים את כל ההיגב לקילומטר באורך.", [
      String.raw`x_0\approx0.144\cdot \textcolor{#1d4e89}{2.4706552}+0.016`,
      String.raw`x_0\approx0.37177435\,\Omega/\mathrm{km}`,
      String.raw`X\approx0.37177435\cdot12`,
      String.raw`X\approx4.461292\,\Omega`
    ]);

  add(7, "נוסחאון מה״ט, פברואר 2026, עמ׳ 23 · קיבול הקו",
    "בקיבול מחלקים באותה תוצאת לוגריתם. יחידת התוצאה הראשונה היא מיקרופאראד לקילומטר.", [
      String.raw`C_0=0.0242/\log_{10}(D_m/r)`,
      String.raw`C=C_0L`
    ],
    "הקיבול כאן מתייחס למופע אחד לאורך כל הקו.", [
      String.raw`C_0\approx\frac{0.0242}{\textcolor{#1d4e89}{2.4706552}}`,
      String.raw`C_0\approx0.00979497\,\mu\mathrm F/\mathrm{km}`,
      String.raw`C\approx0.00979497\cdot12`,
      String.raw`C\approx0.11754\,\mu\mathrm F`
    ]);

  add(7, "נוסחאון מה״ט, פברואר 2026, עמ׳ 23 · מעגל תמורה T",
    "החלק הטורי כולל התנגדות והיגב. סכום העכבות משני הצדדים שווה לעכבת המוליך המלאה.", [
      String.raw`Z=R+jX`,
      String.raw`Z_1=Z_2=Z/2`
    ],
    "האות j מסמנת את הרכיב ההשראתי. הערכים בשרטוט מעוגלים רק לאחר החלוקה.", [
      String.raw`R/2\approx0.877193/2\approx0.43860\,\Omega`,
      String.raw`X/2\approx4.461292/2\approx2.23065\,\Omega`
    ]);

  add(7, "נוסחאון מה״ט, פברואר 2026, עמ׳ 23 · הפסד הספק פעיל בקו",
    "בכל מופע מתפתח חום בשיעור ריבוע הזרם כפול ההתנגדות. שלושת המופעים זהים.", [
      String.raw`\Delta P=3 I^2 R_0 L`,
      String.raw`R_0 L=R`
    ],
    "משתמשים בערכי הביניים המלאים. מוואט לקילוואט מחלקים באלף.", [
      String.raw`\Delta P=3\,\textcolor{#1d4e89}{I^2}\,\textcolor{#087066}{R}`,
      String.raw`\Delta P\approx3\cdot601.40653^2\cdot0.877193`,
      String.raw`\Delta P\approx951815.30\,\mathrm W`,
      String.raw`\Delta P\approx951.82\,\mathrm{kW}`
    ]);

  add(7, "נוסחאון מה״ט, פברואר 2026, עמ׳ 23 · הספק עיוור השראתי",
    "ההיגב מחליף את ההתנגדות בנוסחת ההפסד. התוצאה מתקבלת בוואר.", [
      String.raw`\Delta Q_L=3 I^2 x_0 L`,
      String.raw`x_0 L=X`
    ],
    "אין צורך להכפיל שוב באורך הקו או במספר הזרועות.", [
      String.raw`\Delta Q_L=3\,\textcolor{#1d4e89}{I^2}\,\textcolor{#087066}{X}`,
      String.raw`\Delta Q_L\approx3\cdot601.40653^2\cdot4.461292`,
      String.raw`\Delta Q_L\approx4840811.86\,\mathrm{var}`,
      String.raw`\Delta Q_L\approx4840.81\,\mathrm{kvar}`
    ]);

  add(7, "נוסחאון מה״ט, פברואר 2026, עמ׳ 23 · זרם הטעינה למופע",
    "מכפילים את המתח המופעי בתדירות הזוויתית ובקיבול בפאראד. הקיבול C כולל את כל האורך.", [
      String.raw`\omega=2\pi f`,
      String.raw`I_C=\frac{U}{\sqrt3}\omega C_0L\cdot10^{-6}`
    ],
    "ממירים ממיקרופאראד לפאראד פעם אחת. מתח הקו 36,000 וולט.", [
      String.raw`\omega=2\pi\cdot50=100\pi\,\mathrm{rad/s}`,
      String.raw`C\approx0.11753967\cdot10^{-6}\,\mathrm F`,
      String.raw`\begin{aligned}I_C&\approx\frac{36000}{\sqrt3}\cdot100\pi\\&\cdot0.11753967\cdot10^{-6}\end{aligned}`,
      String.raw`I_C\approx0.767496\,\mathrm A`
    ]);

  add(7, "נוסחאון מה״ט, פברואר 2026, עמ׳ 23 · גודל ההספק הקיבולי",
    "מסכמים שלושה מופעים. שלוש כפול מתח המופע שווה לשורש שלוש כפול מתח הקו.", [
      String.raw`\Delta Q_C=3 U_{ph} I_C`,
      String.raw`\Delta Q_C=\sqrt3\,U I_C`
    ],
    "מציגים גודל חיובי עבור כל אחת משתי התוצאות בשאלה. במאזן העיוור תרומת הקבל מקטינה את הצריכה.", [
      String.raw`\Delta Q_C\approx\sqrt3\cdot36000\cdot0.767496`,
      String.raw`\Delta Q_C\approx47856.32\,\mathrm{var}`,
      String.raw`\Delta Q_C\approx47.86\,\mathrm{kvar}`
    ]);

  add(8, "נוסחאון מה״ט, פברואר 2026, עמ׳ 20–21 · זרמי הקו בשני צדי השנאי",
    "משווים הספקים מדומים ומצמצמים את שורש שלוש משני הצדדים. מחלקים במתח של הצד המבוקש.", [
      String.raw`S=\sqrt3\,U I`,
      String.raw`\sqrt3 U_1 I_1\simeq\sqrt3 U_2 I_2`,
      String.raw`I_2\simeq I_1 U_1/U_2`
    ],
    "שני המתחים באותה יחידה ולכן יחס המתחים חסר יחידות. המספר 50 הוא זרם הייחוס בצד הראשוני.", [
      String.raw`U_1 I_1\approx U_2 I_2`,
      String.raw`I_2\approx I_1\frac{U_1}{U_2}`,
      String.raw`I_2\approx \textcolor{#1d4e89}{50}\cdot\frac{\textcolor{#087066}{170}}{22}`,
      String.raw`I_2\approx386.36\,\mathrm A`
    ]);

  add(8, "שאלון 90624, קיץ 2018, עמ׳ 10, סעיף ב׳ · בדיקת יחסי המדידה של משני הזרם",
    "מחלקים את זרם הקו ביחס של משנה הזרם באותו צד. מסמנים את זרמי המדידה באות הקטנה i.", [
      String.raw`n_{CT}=I_{primary}/i_{secondary}`,
      String.raw`i=I/n_{CT}`
    ],
    "מקבלים שני אותות קרובים. בממסר שמאפשר התאמת יחס אפשר להביא אותם לבסיס זהה לפני ההשוואה.", [
      String.raw`i_{A1}=50/50=1\,\mathrm A`,
      String.raw`i_{A2}\approx386.36/400`,
      String.raw`i_{A2}\approx0.96591\,\mathrm A`,
      String.raw`\Delta i\approx1-0.96591=0.03409\,\mathrm A`
    ]);
  return papers;
}

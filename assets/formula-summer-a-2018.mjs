// Source cards are scoped to a question and its exact expressions.
// The app and the static reading pages use the same derivation.
export function summerA18Proofs({key, card, step}) {
  const papers = new Map();
  function add(n, source, why, base, example, lines) {
    const id = '2018-summer-a-' + n;
    if (!papers.has(id)) papers.set(id, new Map());
    const entries = papers.get(id);
    const proof = card(source,
      step('מה הקשר בין הגדלים?', why, ...base) +
      step('מציבים בשאלה', example, ...lines));
    for (const tex of lines) {
      if (entries.has(key(tex))) throw Error('Duplicate formula in ' + id);
      entries.set(key(tex), proof);
    }
  }

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 12–13 · מחולל ושיקוף עכבה",
    "אחוז ההיגב מתייחס לעכבת הבסיס של המכונה. מעבר לצד אחר של שנאי מכפיל את המתח ביחס ההשנאה ואת הזרם ביחס ההפוך.", [
      String.raw`Z_b=U_n^2/S_n`,
      String.raw`X_G=(u_G/100)Z_b`,
      String.raw`X_G^\prime=X_G(U_K/U_G)^2`
    ],
    "משתמשים בהספק המחולל בשני הצדדים. אפשר גם להציב ישירות את מתח הפס החדש כי מתח המחולל מצטמצם.", [
      String.raw`X_G=\frac{\textcolor{#1d4e89}{u_G}}{100}\frac{\textcolor{#087066}{U_G^2}}{S_G}`,
      String.raw`X_G=\frac{\textcolor{#1d4e89}{10}}{100}\frac{\textcolor{#087066}{16^2}}{25}=1.024\,\Omega`,
      String.raw`X'_G=1.024\left(\frac{161}{16}\right)^2`,
      String.raw`X'_G=103.684\,\Omega`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 11–12 · שנאי וקצר תלת־מופעי",
    "בעכבה השראתית טהורה כל מתח הקצר שייך להיגב. המחולל והשנאי נושאים אותו זרם במעגל השקול ולכן העכבות מסתכמות.", [
      String.raw`X_T=\frac{u_k U_n^2}{100S_n}`,
      String.raw`U_{ph}=U_n/\sqrt3`,
      String.raw`I_k=U_{ph}/\lvert Z_k\rvert`
    ],
    "במכנה מציבים את גודל עכבת המסלול. המתח הנתון קווי ולכן מחלקים בשורש שלוש לקבלת מתח המופע.", [
      String.raw`X_{T1}=0.08\frac{161^2}{10}=207.368\,\Omega`,
      String.raw`Z_K=j(103.684+207.368)`,
      String.raw`Z_K=j311.052\,\Omega`,
      String.raw`I_k=\frac{\textcolor{#1d4e89}{U_n}}{\sqrt3\,\textcolor{#087066}{|Z_K|}}`,
      String.raw`I_k(K)=\frac{\textcolor{#1d4e89}{161000}}{\sqrt3\cdot \textcolor{#087066}{311.052}}`,
      String.raw`I_k(K)\approx298.84\,\mathrm A`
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
      String.raw`I_k(L)=\frac{U_L}{\sqrt3\lvert Z_L\rvert}`
    ],
    "שומרים את העכבה המרוכבת עבור הסעיף הבא. משתמשים בגודל שלה רק לחישוב גודל הזרם.", [
      String.raw`Z_L=3.5+j(311.052+1.75)`,
      String.raw`Z_L=3.5+j312.802\,\Omega`,
      String.raw`|Z_L|=\sqrt{3.5^2+312.802^2}`,
      String.raw`|Z_L|\approx312.82158\,\Omega`,
      String.raw`I_k(L)\approx\frac{161000}{\sqrt3\cdot312.82158}`,
      String.raw`I_k(L)\approx297.15\,\mathrm A`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 12–13 · מעבר לצד 22 ק״ו",
    "אותו יחס מתחים בריבוע חל על שני חלקי העכבה. לשני שנאים זהים במקביל יש מחצית מהיגב שנאי אחד.", [
      String.raw`Z'_L=Z_L(U_M/U_L)^2`,
      String.raw`X_{45}=\frac12\,\frac{u_k U_M^2}{100 S_T}`
    ],
    "לשנאי בודד הספק 6 מגה־וולט־אמפר. לקו האחרון משתמשים באורכו בפועל ללא שיקוף נוסף.", [
      String.raw`Z'_L=(3.5+j312.802)\left(\frac{22}{161}\right)^2`,
      String.raw`Z'_L\approx0.06535+j5.84068\,\Omega`,
      String.raw`X_{45}=\frac{0.07\cdot22^2}{2\cdot6}\approx2.82333\,\Omega`,
      String.raw`Z_{L4}=(0.7+j0.35)6=4.2+j2.1\,\Omega`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 11 · גודל הזרם המחזורי",
    "כל רכיב נכלל פעם אחת במסלול עד נקודת הקצר.", [
      String.raw`Z_M=Z'_L+jX_{45}+Z_{L4}`,
      String.raw`I_k(M)=\frac{U_M}{\sqrt3\lvert Z_M\rvert}`
    ],
    "מחברים עכבות לפני שמחשבים גודל. זהו הערך האפקטיבי של זרם הקצר.", [
      String.raw`Z_M=Z^\prime_L+jX_{45}+Z_{L4}`,
      String.raw`R_M\approx0.06535+4.2=4.26535\,\Omega`,
      String.raw`X_M\approx5.84068+2.82333+2.1`,
      String.raw`X_M\approx10.76401\,\Omega`,
      String.raw`|Z_M|=\sqrt{4.26535^2+10.76401^2}`,
      String.raw`|Z_M|\approx11.5783\,\Omega`,
      String.raw`I_k(M)\approx\frac{22000}{\sqrt3\cdot11.5783}`,
      String.raw`I_k(M)\approx1097.03\,\mathrm A`
    ]);

  add(1, "נוסחאון מה״ט, פברואר 2026, עמ׳ 13 · זרם הלם וטבלת שאלה 1 בעמ׳ 2",
    "הכפלה בשורש שתיים עוברת מערך אפקטיבי לשיא הסינוס. מקדם ההלם מביא בחשבון את הרכיב החולף.", [
      String.raw`k_{\rm sh}=f(R_M/X_M)`,
      String.raw`i_p=\sqrt2\,k_{\rm sh}I_k`
    ],
    "היחס חסר יחידות. אם מבצעים אינטרפולציה בין 0.3 ל־0.4 מקבלים כ־1.304 ושוב כ־2.02 קילו־אמפר.", [
      String.raw`R_M/X_M\approx4.26535/10.76401`,
      String.raw`R_M/X_M\approx0.3963`,
      String.raw`i_p=\sqrt2\,k_{\rm sh}I_k(M)`,
      String.raw`i_p\approx\sqrt2\cdot \textcolor{#1d4e89}{1.30}\cdot \textcolor{#087066}{1097.03}`,
      String.raw`i_p\approx2017\,\mathrm A\approx2.02\,\mathrm{kA}`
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

  add(2, "נוסחאון מה״ט, פברואר 2026, עמ׳ 12 ו־21 · שורת מפל המתח בשנאי",
    "הנוסחה כוללת התנגדות והיגב. התנגדות השנאי אפס לפי נתוני השאלה. הרכיב העיוור של הזרם הוא שמייצר את המפל האורכי.", [
      String.raw`X_T=\frac{u_k}{100}\frac{U_{2n}^2}{S_n}`,
      String.raw`\Delta U_T=\sqrt3(I_aR_T+I_rX_T)`,
      String.raw`R_T=0\Rightarrow\Delta U_T=\sqrt3I_rX_T`
    ],
    "כדי להציג אחוזים צריך לבחור מתח ייחוס. כאן מחלקים במתח הנקוב של צד השנאי שאליו שיקפנו את ההיגב.", [
      String.raw`X_T=\frac{u_k}{100}\frac{U_{2n}^2}{S_n}`,
      String.raw`X_T=0.07\frac{24^2}{25}=1.6128\,\Omega`,
      String.raw`\Delta U_T=\sqrt3\,I_r X_T`,
      String.raw`\Delta U_T\approx\sqrt3\cdot293.413\cdot1.6128`,
      String.raw`\Delta U_T\approx819.64\,\mathrm V`,
      String.raw`\frac{819.64}{24000}\cdot100\approx3.42\%`
    ]);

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
  return papers;
}

// Shared presentation for the interactive exam bank and its public reading page.
export const bookOrganization = {
  id: 'book-organization',
  title: 'הצעה לסידור ספר תקנות החשמל',
  description: '20 נושאים בסימניות צבעוניות וקיצור לטבלת גדלי המפסקים בעמ׳ 138.'
};
const folder = 'content/exams/book-organization/';

export function bookOrganizationContent(prefix = '') {
  const image = prefix + folder + 'book-layout.png?v=blue300';
  return `<section class="card book-organization">
    <div class="book-organization-actions">
      <a class="btn" href="${image}" target="_blank" rel="noopener" download>שמירת ההדמיה (PNG)</a>
    </div>
    <a class="book-organization-image" href="${image}" target="_blank" rel="noopener" aria-label="פתיחת ההדמיה בגודל מלא"><img src="${image}" width="1500" height="1988" alt="הדמיית ספר תקנות החשמל עם 7 סימניות למעלה, 5 משמאל ו-4 פתקים כפולים על הכריכה. בפינה השמאלית העליונה של הכריכה פתק ורוד גדלי מפסקים 138. למעלה שלוש כחולות מימין וארבע ירוקות משמאל. שלושה פתקים כחולים מימין, מהם אחד מתחת לכותרת, ושני ורודים משמאל."></a>
    <p class="small muted">לחצו על התמונה לפתיחה בגודל מלא.</p>
    <h2>איך מסדרים?</h2>
    <ul>
      <li><strong>למעלה</strong> התחילו מימין בשלוש הסימניות הכחולות (174, 199, 214) והמשיכו שמאלה עם ארבע הירוקות (112, 128, 135, 154).</li>
      <li><strong>משמאל</strong> שימו 5 סימניות מלמעלה למטה, ממבטחים ועומס יתר (372) עד שיטות התקנה (397).</li>
      <li><strong>על הכריכה</strong> הדביקו למעלה משמאל את ״גדלי מפסקים 138״ ומיד מתחתיו את הפתק הוורוד של המוליכים והכבלים.</li>
      <li><strong>מימין על הכריכה</strong> הדביקו את שני הפתקים הכחולים העליונים זה מתחת לזה. מתחת לכותרת ״חשמל״ הדביקו את הפתק הכחול של גנרטורים (300) ואתר בנייה (319).</li>
    </ul>
    <details>
      <summary>איפה מוצאים את הטבלאות ואת שאר הנושאים שאוחדו?</summary>
      <ul>
        <li><strong>הארקות והגנות · 112</strong> כולל הארקת שיטה.</li>
        <li><strong>מוליך הארקה · 128</strong> כולל בחירת חתך המוליך.</li>
        <li><strong>הגנה בפני חישמול · 135</strong> כולל איפוס, לולאת תקלה, <bdi dir="ltr">TT / IT</bdi> ומפסק מגן (פחת).</li>
        <li><strong>גדלי מפסקים · 138</strong> בטבלה שבתקנה 42 מופיעים הזרמים הנקובים בעמודה הימנית (<bdi dir="ltr">I<sub>N</sub></bdi>) באמפר. הטבלה מתייחסת למא״זים בעלי אופיין L בלבד.</li>
        <li><strong>מעגלים סופיים · 174</strong> כולל מנועים וקבלים.</li>
        <li><strong>מובלים ותיול · 214</strong> כולל התקנה באדמה.</li>
        <li><strong>התקנת מוליכים · 241</strong> כולל צבעי מוליכים ובדיקת בידוד.</li>
        <li><strong>כבלים במתח נמוך · 271</strong> כולל צבעי הגידים בכבל.</li>
        <li><strong>מקדמי תיקון · 380</strong> לטמפרטורה, לתנאי הקרקע ולקיבוץ כבלים.</li>
        <li><strong>טבלאות העמסה <bdi dir="ltr">Iz</bdi> · 384</strong> לשתי סדרות הטבלאות, <bdi dir="ltr">70°C</bdi> ו־<bdi dir="ltr">90°C</bdi>.</li>
      </ul>
    </details>
    <p>השתמשו בסימניות דביקות מוכנות בארבעת הצבעים שבתמונה, וכתבו עליהן את הנושא ומספר העמוד בטוש דק. בדקו שמספרי העמודים מתאימים למהדורה שלכם.</p>
    <p class="small muted">זו הצעה ללימוד ולתרגול, לא אישור לשימוש בכריכה מסומנת בבחינת מה״ט. לפני הבחינה יש לברר אילו סימניות מותרות והאם מותר להדביקן על הכריכה.</p>
  </section>`;
}

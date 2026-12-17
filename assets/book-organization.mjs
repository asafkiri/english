// Shared presentation for the interactive exam bank and its public reading page.
export const bookOrganization = {
  id: 'book-organization',
  title: 'הצעה לסידור ספר תקנות החשמל',
  description: '20 נושאים בסימניות צבעוניות. כל סימנייה מפנה לעמוד שבו הנושא מתחיל.'
};
const folder = 'content/exams/book-organization/';

export function bookOrganizationContent(prefix = '') {
  const image = prefix + folder + 'book-layout.png';
  return `<section class="card book-organization">
    <div class="book-organization-actions">
      <a class="btn" href="${image}" target="_blank" rel="noopener" download>שמירת ההדמיה (PNG)</a>
    </div>
    <a class="book-organization-image" href="${image}" target="_blank" rel="noopener" aria-label="פתיחת ההדמיה בגודל מלא"><img src="${image}" width="1500" height="1988" alt="הדמיית ספר תקנות החשמל עם 6 סימניות למעלה, 6 משמאל ו-4 פתקים כפולים על הכריכה. עמודים 112–199 למעלה מימין לשמאל, ועמודים 214–397 משמאל מלמעלה למטה."></a>
    <p class="small muted">לחצו על התמונה לפתיחה בגודל מלא.</p>
    <h2>איך מסדרים?</h2>
    <ul>
      <li><strong>למעלה</strong> שימו 6 סימניות מימין לשמאל, מהארקות והגנות (112) עד לוחות חשמל (199).</li>
      <li><strong>משמאל</strong> שימו 6 סימניות מלמעלה למטה, ממובלים ותיול (214) עד שיטות התקנה (397).</li>
      <li><strong>על הכריכה</strong> הדביקו 4 פתקים עם שני נושאים בכל פתק.</li>
    </ul>
    <details>
      <summary>איפה מוצאים את הטבלאות ואת שאר הנושאים שאוחדו?</summary>
      <ul>
        <li><strong>הארקות והגנות · 112</strong> כולל הארקת שיטה.</li>
        <li><strong>מוליך הארקה · 128</strong> כולל בחירת חתך המוליך.</li>
        <li><strong>הגנה בפני חישמול · 135</strong> כולל איפוס, לולאת תקלה, טבלת גדלי המבטחים, <bdi dir="ltr">TT / IT</bdi> ומפסק מגן (פחת).</li>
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

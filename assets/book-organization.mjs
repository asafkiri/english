// Shared presentation for the interactive exam bank and its public reading page.
export const bookOrganization = {
  id: 'book-organization',
  title: 'הצעה לסידור ספר תקנות החשמל',
  description: '28 נושאים בסימניות צבעוניות, עם הדמיה וקובץ A4 נקי להדפסה ולגזירה.'
};
const folder = 'content/exams/book-organization/';

export function bookOrganizationContent(prefix = '') {
  const image = prefix + folder + 'book-layout.png';
  const pdf = prefix + folder + 'bookmarks-a4.pdf';
  return `<section class="card book-organization">
    <div class="book-organization-actions">
      <a class="btn" href="${pdf}" target="_blank" rel="noopener" download>הדפסת סימניות (PDF · A4)</a>
      <a class="btn ghost" href="${image}" target="_blank" rel="noopener" download>שמירת ההדמיה (PNG)</a>
    </div>
    <a class="book-organization-image" href="${image}" target="_blank" rel="noopener" aria-label="פתיחת ההדמיה בגודל מלא"><img src="${image}" width="1500" height="1988" alt="הדמיית ספר תקנות החשמל עם 7 סימניות למעלה, 7 משמאל ו-7 פתקים כפולים על הכריכה. הירוקים בצד שמאל והוורודים בצד ימין."></a>
    <p class="small muted">לחצו על התמונה לפתיחה בגודל מלא.</p>
    <h2>איך מסדרים?</h2>
    <ul>
      <li><strong>למעלה:</strong> 7 סימניות לנושאי מבטחים, כבלים והעמסה. מתחילים מימין בעמוד 138.</li>
      <li><strong>משמאל:</strong> 7 סימניות לעמודים שימושיים בהארקות, הגנות, מעגלים ולוחות.</li>
      <li><strong>על הכריכה:</strong> 7 פתקים עם שני נושאים בכל פתק, לפי הסידור שבתמונה.</li>
    </ul>
    <p>הדפיסו בגודל 100% (A4), וגזרו לפי המסגרות. בסימניות הבולטות השאירו את החלק הלבן להדבקה בתוך הספר. בדקו שמספרי העמודים והמידות מתאימים למהדורה שלכם.</p>
    <p class="small muted">זו הצעה ללימוד ולתרגול, לא אישור לשימוש בכריכה מסומנת בבחינת מה״ט. לפני הבחינה יש לברר אילו סימניות מותרות והאם מותר להדביקן על הכריכה.</p>
  </section>`;
}

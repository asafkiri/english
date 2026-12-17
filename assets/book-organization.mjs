// Shared presentation for the interactive exam bank and its public reading page.
export const bookOrganization = {
  id: 'book-organization',
  title: 'הצעה לסידור ספר תקנות החשמל',
  description: 'הדמיה לסידור הספר עם 26 הפניות לעמודים בסימניות צבעוניות.'
};
const folder = 'content/exams/book-organization/';

export function bookOrganizationContent(prefix = '') {
  const image = prefix + folder + 'book-layout.png';
  return `<section class="card book-organization">
    <div class="book-organization-actions">
      <a class="btn" href="${image}" target="_blank" rel="noopener" download>שמירת ההדמיה (PNG)</a>
    </div>
    <a class="book-organization-image" href="${image}" target="_blank" rel="noopener" aria-label="פתיחת ההדמיה בגודל מלא"><img src="${image}" width="1500" height="1988" alt="הדמיית ספר תקנות החשמל עם 6 סימניות למעלה, 6 משמאל ו-7 פתקים כפולים על הכריכה. הירוקים בצד שמאל והוורודים בצד ימין."></a>
    <p class="small muted">לחצו על התמונה לפתיחה בגודל מלא.</p>
    <h2>איך מסדרים?</h2>
    <ul>
      <li><strong>למעלה:</strong> 6 סימניות לנושאי מבטחים, כבלים והעמסה. הסימנייה הימנית מפנה לטבלת המבטחים בעמ׳ 138. תקנה 42 על עכבת לולאת התקלה מתחילה בעמ׳ 137.</li>
      <li><strong>משמאל:</strong> 6 סימניות לעמודים שימושיים בהארקות, הגנות, מעגלים ולוחות.</li>
      <li><strong>על הכריכה:</strong> 7 פתקים עם שני נושאים בכל פתק, לפי הסידור שבתמונה.</li>
    </ul>
    <p>השתמשו בסימניות דביקות מוכנות בארבעת הצבעים שבתמונה, וכתבו עליהן את הנושא ומספר העמוד בטוש דק. בדקו שמספרי העמודים מתאימים למהדורה שלכם.</p>
    <p class="small muted">זו הצעה ללימוד ולתרגול, לא אישור לשימוש בכריכה מסומנת בבחינת מה״ט. לפני הבחינה יש לברר אילו סימניות מותרות והאם מותר להדביקן על הכריכה.</p>
  </section>`;
}

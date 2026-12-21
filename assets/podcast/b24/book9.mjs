export function register(link){
 const paper='2024-spring-b-9',r=String.raw;
 const point=r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
 link(paper,'eff givenEff watts distinguish',19,r`\eta_E=\frac{\phi}{P}`,
  'שטף האור בלומן מחולק בהספק הנורה בוואט. בהצבות להארה נקודתית עוצמת האור בקנדלה נתונה ישירות.');
 link(paper,'cd',19,r`I_\alpha=\frac{\phi}{\omega}`,
  'בפיזור אחיד בתחום הנדון מחלקים את השטף בזווית המרחבית בסטרדיאנים. כאן העוצמה נתונה.');
 link(paper,'lux',19,r`E_A=\frac{\phi}{A}`,
  'בשורה הזאת A מסמן שטח במטרים רבועים. הנוסחה נותנת הארה ממוצעת בשטח, ואילו בתרגיל A הוא שם של נקודה.');
 link(paper,'provided formula num candela cube height2 repeat why recover inverse combine paren stepKey oneLux',19,point,
  'האות P מציינת נקודה כללית על המישור האופקי. את הזווית מודדים מהאנך, והגובה h נמדד במטרים. הנוסחה נותנת את התרומה של פנס יחיד בלוקס.');
 link(paper,'timesSix whole resultA vertical useAgain zeroB nearB farB oppB countB sumB totalB only angleEffect summary endB',19,point,
  'מפעילים את הנוסחה על כל פנס בנפרד. במרכז כל שש התרומות שוות. ליד העמוד מקבצים רק פנסים עם אותו מרחק אופקי ואותה עוצמה זוויתית.');
 link(paper,'lambert replace',19,point,
  'הרחבה בלבד. בנוסחה המקורית משאירים את גורם הזווית בשלישית. במודל למברטי גם העוצמה שבמונה משתנה לפי קוסינוס הזווית.');
}

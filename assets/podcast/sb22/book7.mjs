export function register(link){
 const id='2022-summer-b-7',r=String.raw;
 const line=r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`;
 const polar=r`\overline S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 link(id,'voltage',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'במערכת הסימטרית המתח השלוב הוא בין שני קווים. ה־400 וולט כאן הם הנחה.');
 link(id,'cos which check sdiv sval',6,polar,'גודל ההספק המדומה הוא אורך הווקטור. בוחרים את ביטוי הקוסינוס כשידועים ההספק הפעיל ומקדם ההספק.');
 link(id,'page formula va divide denom answer checkI same need finalFan',20,line,'במפוח בודד מציבים הספק כניסה חשמלי מלא. אפשר להשתמש בגודל ההספק המדומה ולהשמיט את הקוסינוס רק בביטוי הימני המלא.');
 link(id,'fanSum auxI unmix',20,line,'הזרם התלת־מופעי מחושב לכל קבוצת צרכנים בנפרד. רק במפוחים ממירים תחילה הספק מכני לחשמלי.');
}

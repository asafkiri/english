// Page 14 derives the thermal relation for busbars. For insulated conductors
// the guide points directly to section 10 and its table on pp. 375–376.
export function register(link){
 link('2023-spring-a-7','thermal square time heat numerator divide power raw convert result rightUnit rc check',14,
   String.raw`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`,
   'הקשר בנוסחאון מופיע בפרק פסי צבירה. למוליך מבודד משתמשים בתקנה 10(א), עמ׳ 375–376, ומציבים את מקדם הנחושת בבידוד רגיל. בזמנים קצרים מעשירית השנייה או במפסק מגביל בודקים גם את ערך המעבר לפי תקנה 10(ב).');
}

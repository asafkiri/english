import {sheetTools} from './theory.mjs?v=2';
import {render as room} from './lux02/start.mjs';
import {render as distribution} from './lux02/mid.mjs';
import {render as point} from './lux02/end.mjs';
import {rows,duration} from './lux02/cues.mjs';
import {terms} from './lux02/formulas.mjs';

const draw = [room,distribution,point];
const references = [
  null,
  {topic:'תאורת פנים',detail:'סיכום השיעור · 25.10.2026'},
  {page:19,detail:'נצילות אורית · שטף נפלט והספק'},
  {page:19,detail:'רמת הארה בשטח מסוים · השטף הפוגע'},
  {page:18,detail:'האיורים של תאורה ישירה ובלתי ישירה'},
  {page:18,detail:'מדידת גבהים לפי האיורים · סימוני עזר מהכיתה'},
  {page:18,detail:'שתי הנוסחאות למקדם האולם'},
  {topic:'טבלאות נצילות',detail:'אביב 2026 ב׳ שאלה 6 עמ׳ 6 · קיץ 2022 ב׳ שאלה 5 עמ׳ 7'},
  {topic:'אינטרפולציה לפי שיטת הכיתה',detail:'קיץ 2022 ב׳ שאלה 5 עמ׳ 7'},
  {topic:'טבלת מקדמי הפחתה',detail:'קיץ 2022 ב׳ שאלה 5 עמ׳ 7'},
  {page:18,detail:'שטף אור ושטף כולל בתאורת פנים'},
  {page:18,detail:'מספר גופים ושטף כולל · בידוד השטף לגוף הוא פיתוח'},
  {page:19,detail:'נצילות אורית · פיתוח להספק של גוף וקבוצה'},
  {topic:'שיטת מרכזי התאים',detail:'אביב 2026 ב׳ שאלה 6 עמ׳ 6'},
  {topic:'פריסת גופים בכיתה',detail:'בדיקת מרווחי הקצה לאורך ולרוחב'},
  {page:18,detail:'רמת הארה ממוצעת לפי מספר הגופים בפועל'},
  {page:19,detail:'עוצמת אור · הרחבה על הזווית המרחבית'},
  {page:19,detail:'איור ההארה בנקודה · פיתוח המרחק והזווית'},
  {page:19,detail:'הארה בנקודה · הרחבה על חוק המרחק הפוטומטרי'},
  {page:19,detail:'תרומת מקור יחיד · יישום בקיץ 2024 א׳ שאלה 9 עמ׳ 10'},
  {page:19,detail:'פיתוח לגוף הנייד · קיץ 2024 א׳ שאלה 9 עמ׳ 10'}
];

export const tools = sheetTools(async () => (await import('./lux02/atlas.mjs')).pages);
export const chapters = rows.map(row => [row.start,row.title]);
export const cues = rows.map((row,i) => [
  row.start,'lux02',i,row.title,row.note,terms[row.formula],references[row.page]
]);

export function onCue(panel,phase) {
  const row = rows[phase];
  const button = panel.querySelector('.class-sheet');
  button.dataset.page = row.page;
  button.title = 'פתיחת דף ' + row.page + ' מתוך 20';
  panel.querySelector('.pod-drawing').setAttribute('viewBox','0 0 720 430');
  panel.querySelector('.pod-caption').classList.toggle('is-precision',/^(דיוק|תיקון|חשוב|הבהרה|דגש)/.test(row.note));
}

export function commonScene(kind,phase,seconds) {
  const row = rows[phase];
  const span = (rows[phase+1]?.start ?? duration) - row.start;
  return draw[row.part](row.scene,Math.min(span,seconds),row,span);
}

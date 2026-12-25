import {sheetTools} from './theory.mjs?v=2';
import {render as opening} from './sel03/start.mjs';
import {render as power} from './sel03/power.mjs';
import {render as cables} from './sel03/cable.mjs';
import {render as loop} from './sel03/loop.mjs';
import {render as details} from './sel03/extra.mjs';
import {rows} from './sel03/cues.mjs';
import {terms} from './sel03/formulas.mjs';

const draw = [opening,power,cables,loop,details];
const installation = 'תקנות החשמל (העמסה והגנה במתח נמוך)';
const earth = 'תקנות החשמל (הארקות ואמצעי הגנה בפני חישמול)';
const references = {
  terms:[installation,'תקנה 1 · עמ׳ 369–371 · תקנה 6(א) · עמ׳ 372–373'],
  breaking:[installation,'תקנה 9(ב) · עמ׳ 375 · כושר הפסקה ותנאי הגיבוי'],
  board:[installation,'תקנה 6(ב) · עמ׳ 373 · טמפרטורת הסביבה של המבטח'],
  overload:[installation,'תקנה 6(א) · עמ׳ 372–373'],
  test:[installation,'תקנה 6(א) · עמ׳ 372 · טבלת זרם הבדיקה · עמ׳ 373'],
  fuses:[installation,'תקנה 6(א)(2) · עמ׳ 372 · נתיכים · עמ׳ 373'],
  insulation:[installation,'תקנה 6(ג)(1) · עמ׳ 373 · מבנה לפי מפרטי היצרנים'],
  tray:[installation,'שיטה י״ד · עמ׳ 398 · טבלה 70.7 · עמ׳ 388 · טבלה 90.7 · עמ׳ 395'],
  temp:[installation,'טבלה 1 · עמ׳ 380 · טבלה 4 · עמ׳ 382'],
  grouping:[installation,'טבלה 4 והערות 1–3 · עמ׳ 382'],
  ground:[installation,'טבלאות 2–3 · עמ׳ 381 · טבלאות 5–7 · עמ׳ 382–383 · שיטה ל״א · עמ׳ 400'],
  parallel:[installation,'תקנה 8(א)–(ב) · עמ׳ 374–375 · טבלה 4 · עמ׳ 382'],
  fault:[earth,'תקנה 42(א)–(ב) · עמ׳ 137–138'],
  abb:['ABB S200/S200M','IEC/EN 60898 · זרם חילופין, 6–63 A · עמ׳ 9'],
  groups:['סימוני הכיתה','קבוצת צרכנים זהים ומקדם בו־זמניות'],
  eff:['פיתוח בכיתה','נצילות · הספק מכני והספק פעיל חשמלי']
};
function citation({source,formula}) {
  if (!source) return;
  if (typeof source === 'number') {
    const notes = {groupTime:'פיתוח ליממה לקבוצה אחידה',groupMotor:'הצבת נצילות בקבוצה אחידה',angle:'קביעת גודל הזווית',resolve:'פיתוח לפי רכיבים',total:'פיתוח לחיבור הספקים',group:'פיתוח בכיתה לקבוצת צרכנים',triangle:'משולש ההספקים · פיתוח גאומטרי',cosine:'פיתוח לפי משולש ההספקים',parts:'פיתוח לפי רכיבים',day:'המעבר ליממה הוא פיתוח',motor:'הצבת נצילות לפי הכיתה',current:'בשילוב עמ׳ 3 · מערכת מאוזנת',phase:'סעיף 1.1 · מתח הענף'};
    return {page:source,detail:notes[formula] ?? ''};
  }
  const [topic,detail] = references[source];
  return {printed:topic===installation || topic===earth,topic,detail};
}
export const tools = sheetTools(async () => (await import('./sel03/atlas.mjs')).pages);
export const chapters = rows.map(row => [row.start,row.title]);
export const cues = rows.map((row,i) => [
  row.start,'sel03',i,row.title,row.note,terms[row.formula],citation(row)
]);
export function onCue(panel,phase) {
  const row = rows[phase];
  const button = panel.querySelector('.class-sheet');
  button.dataset.page = row.page;
  button.title = 'פתיחת דף ' + row.page + ' מתוך 23';
  panel.querySelector('.pod-drawing').setAttribute('viewBox','0 0 720 410');
  panel.querySelector('.pod-caption').classList.toggle('is-precision',/^(?:דיוק|תיקון|חשוב|הבהרה|דגש כיתה)/.test(row.note));
}
export function commonScene(kind,phase,seconds) {
  const row = rows[phase];
  return draw[row.part](row,seconds);
}

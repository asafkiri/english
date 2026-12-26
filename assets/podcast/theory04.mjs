import {sheetTools} from './theory.mjs?v=2';
import {render as opening} from './sel04/first.mjs';
import {render as coordination} from './sel04/middle.mjs';
import {render as loads} from './sel04/last.mjs?v=voice2';
import {rows} from './sel04/cues.mjs?v=voice2';
import {terms} from './sel04/formulas.mjs?v=voice2';

const draw = [opening,coordination,loads];
const installation = 'תקנות החשמל (העמסה והגנה במתח נמוך)';
const final = 'תקנות החשמל (מעגלים סופיים)';
const guide = 'Schneider Electric · Electrical Installation Guide';
const references = {
  overload:[installation,'תקנה 6(א) · עמ׳ 372–373'],
  test:[installation,'תקנה 6(א) · עמ׳ 372 · טבלת זרם הבדיקה · עמ׳ 373'],
  parallel:[installation,'תקנה 8 · עמ׳ 374–375'],
  pvc:[installation,'שיטה ט״ו · עמ׳ 398 · טבלה 70.8 · עמ׳ 389'],
  xlpe:[installation,'שיטה ט״ו · עמ׳ 398 · טבלה 90.8 · עמ׳ 396'],
  temp:[installation,'טבלה 1 · עמ׳ 380 · טבלה 4 · עמ׳ 382'],
  grouping:[installation,'טבלה 4, שורה 4 והערות 1–3 · עמ׳ 382'],
  board:[installation,'טבלה 90.3 · עמ׳ 392 · התאמת שיטה · עמ׳ 399'],
  room:[final,'תקנה 13 · עמ׳ 182'],
  earth:['תקנות החשמל (הארקות ואמצעי הגנה בפני חישמול)','תקנה 1 · הארקת הגנה עמ׳ 113 · לולאת תקלה עמ׳ 114'],
  abb:['ABB S200/S200M','IEC/EN 60898 · זרם חילופין, 6–63 A · עמ׳ 9'],
  current:[guide,'איורים H48–H52'],
  time:[guide,'איור H52(b) · הפרש זמנים באותו זרם'],
  arc:[guide,'איור H53 וההסבר לאיור H54'],
  logic:[guide,'תיאום אזורי ZSI · איור H55'],
  class:['סימוני הכוונון בכיתה','בסיס הכפל תלוי בדגם המפסק'],
  groups:['הרחבה לימודית','קבוצת עומסים לפי סימוני השיעור']
};
function citation({source,formula}) {
  if (!source) return;
  if (typeof source === 'number') {
    const combined = ['voltage','roots','combined','cancel'].includes(formula);
    if (formula==='activeLink'||formula==='conversion') return {page:source,detail:'בשילוב משולש ההספקים · עמ׳ 6'};
    return {page:source,detail:combined ? 'בשילוב עמ׳ 3 · מערכת מאוזנת' : ''};
  }
  const [topic,detail] = references[source];
  const printed = [installation,final,references.earth[0]].includes(topic);
  return {printed,topic,detail};
}
export const tools = sheetTools(async () => (await import('./sel04/atlas.mjs')).pages);
export const chapters = rows.map(row => [row.start,row.title]);
export const cues = rows.map((row,i) => [
  row.start,'sel04',i,row.title,row.note,terms[row.formula],citation(row)
]);
export function onCue(panel,phase) {
  const row = rows[phase];
  const button = panel.querySelector('.class-sheet');
  button.dataset.page = row.page;
  button.title = 'פתיחת דף ' + row.page + ' מתוך 19';
  panel.querySelector('.pod-drawing').setAttribute('viewBox','0 0 720 410');
  panel.querySelector('.pod-caption').classList.toggle('is-precision',/^(?:דיוק|תיקון|חשוב|הבהרה|דגש כיתה)/.test(row.note));
}
export function commonScene(kind,phase,seconds) {
  const row = rows[phase];
  return draw[row.part](row,seconds);
}

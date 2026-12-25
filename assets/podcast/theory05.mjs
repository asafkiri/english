import {sheetTools} from './theory.mjs?v=2';
import {render as factory} from './pf05/first.mjs';
import {render as compensation} from './pf05/middle.mjs';
import {render as protection} from './pf05/last.mjs';
import {rows} from './pf05/cues.mjs';
import {terms} from './pf05/formulas.mjs';

const draw = [factory,compensation,protection];
export const chapters = rows.map(row => [row.start,row.title]);
function citation({source,formula,law,printed}) {
  if (law) return {printed:true,topic:'תקנות החשמל (מעגלים סופיים)',detail:(law.includes(',') ? 'תקנות ' : 'תקנה ')+law+' · עמ׳ '+printed};
  if (source) return {page:source,detail:['power','current','angle'].includes(formula) ? 'בשילוב עמ׳ 6' : ''};
}
export const cues = rows.map((row,i) => [
  row.start,'pf05',i,row.title,row.note,terms[row.formula],citation(row)
]);
export const tools = sheetTools(async () => (await import('./pf05/atlas.mjs')).pages);
export function onCue(panel,phase) {
  const current = rows[phase];
  const button = panel.querySelector('.class-sheet');
  button.dataset.page = current.page;
  button.title = 'פתיחת דף ' + current.page + ' מתוך 19';
  panel.querySelector('.pod-drawing').setAttribute('viewBox','0 0 720 410');
  panel.querySelector('.pod-caption').classList.toggle('is-precision',/^(?:דיוק|חשוב|הבהרה|דגש כיתה)/.test(current.note));
}
export function commonScene(kind,phase,seconds) {
  const row = rows[phase];
  return draw[row.part](row,seconds);
}

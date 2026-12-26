import {spatial} from './busbars/spatial.mjs';
import {sheetTools} from './theory.mjs?v=2';
import {render as supply} from './busbars/first.mjs';
import {render as mechanics} from './busbars/middle.mjs';
import {render as vibration} from './busbars/last.mjs';
import {rows} from './busbars/cues.mjs';

// All times used by the player are in the edited recording. The board and the
// KaTeX line share one cue; no wall clock animation can drift after a seek.
const raw = String.raw;
const nominal = raw`I_{K3ph}=\frac{U_n}{\sqrt{3}\cdot Z_K}`;
const maximum = raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt{3}\cdot Z_k}`;
const thermal = raw`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`;
const upright = raw`W=\frac{b^2\cdot h}{6}`;
const flat = raw`W=\frac{h^2\cdot b}{6}`;
const bothW = upright+raw`\qquad `+flat;
const peak = raw`I_{shok}=\sqrt{2}\cdot I_{K\Sigma}\cdot K_{shok}`;
const force = raw`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot\ell}{d\cdot100}`;
const stress = raw`\sigma=\frac{F\cdot\ell}{12\cdot W}`;
const allowable = raw`\sigma\leq\sigma_{max}`;
const substitute = raw`\sigma_{max}=\frac{\left(\frac{1.76\cdot I_{sh}^2\cdot\ell_{max}}{d\cdot100}\right)\cdot\ell_{max}}{12\cdot W}`;
const quotient = raw`\frac{\sigma_{max}\cdot12\cdot W\cdot d\cdot100}{1.76\cdot I_{sh}^{2}}`;
const span = raw`\ell_{max}=\sqrt{`+quotient+'}';
const inertia = raw`J=\frac{b^3\cdot h}{12}\qquad J=\frac{b\cdot h^3}{12}`;
const weight = raw`G=g_0\cdot h\cdot b`;
const elasticity = raw`E_{Cu}=1.1\cdot10^6\ \mathrm{kgf/cm^2}`;
const density = raw`g_{0Cu}=8.9\cdot10^{-3}\ \mathrm{kg/cm^3}`;
const frequency = raw`f_0=\frac{112}{\ell^2}\cdot\sqrt{\frac{E\cdot J}{G}}`;
const bands = raw`50\,\mathrm{Hz}\pm10\%\quad 100\,\mathrm{Hz}\pm10\%`;
const mark = (formula,term) => formula.replaceAll(term,raw`\textcolor{#65f4d5}{`+term+'}');
const lines = (a,b) => raw`\begin{gathered}`+a+raw`\\[2pt]`+b+raw`\end{gathered}`;

// Sheet numbers in the classroom atlas and page numbers in the exam formula
// booklet are independent. Full expressions stay visible while terms light up.
const terms = {
  nominal, maximum, thermal, bothW, upright, flat, peak, force, stress, allowable,
  substitute, span, inertia, weight, elasticity, density, frequency, bands,
  voltage:mark(nominal,'U_n'), denominator:mark(nominal,raw`\sqrt{3}\cdot Z_K`),
  once:mark(maximum,'1.1'),
  heatTop:mark(thermal,raw`I_K^2\cdot t`), heatBase:mark(thermal,'k^2'),
  amperes:mark(thermal,'I_K^2'), time:thermal.replace(' t}', ' '+mark('t','t')+'}'),
  squared:mark(mark(bothW,'b^2'),'h^2'),
  rms:mark(peak,raw`I_{K\Sigma}`), factor:mark(peak,'K_{shok}'),
  ratio:lines(peak,raw`R_k/X_k\quad\longrightarrow\quad K_{sh}`),
  forceBase:mark(force,raw`d\cdot100`), units:mark(force,'I_{sh}^2'),
  longer:mark(force,raw`\ell`), wider:mark(force,raw`d\cdot100`),
  double:lines(mark(force,raw`\ell`),mark(stress,raw`\ell`)),
  compareStress:lines(stress,allowable),
  startDerive:lines(force,stress),
  square:raw`\ell_{max}^2=`+quotient,
  numerator:mark(span,raw`\sigma_{max}\cdot12\cdot W\cdot d\cdot100`),
  spanBase:mark(span,raw`1.76\cdot I_{sh}^{2}`),
  cube:mark(mark(inertia,'b^3'),'h^3'),
  outside:mark(frequency,raw`\frac{112}{\ell^2}`),
  inside:mark(frequency,raw`\sqrt{\frac{E\cdot J}{G}}`),
  dimension:mark(frequency,raw`\ell^2`)
};
const draw = [supply,mechanics,vibration];
export const chapters = rows.map(row => [row.start,row.title]);
export const cues = rows.map(({start,title,note,formula,source},i) => [
  start,'busbars',i,title,note,terms[formula],source ? {page:source,detail:''} : undefined
]);
export const tools = sheetTools(async () => (await import('./busbars/atlas.mjs')).pages);
export function onCue(panel,phase) {
  const current = rows[phase];
  const button = panel.querySelector('.class-sheet');
  button.dataset.page = current.page;
  button.title = 'פתיחת דף ' + current.page + ' מתוך 17';
  panel.querySelector('.pod-drawing').setAttribute('viewBox','0 0 720 410');
  panel.querySelector('.pod-caption').classList.toggle('is-precision',/^(?:דיוק|חשוב|הבהרה|דגש כיתה)/.test(current.note));
}
export function commonScene(kind,phase,seconds) {
  const row=rows[phase];
  return spatial(row,seconds) ?? draw[row.part](row,seconds);
}

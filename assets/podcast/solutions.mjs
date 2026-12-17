// The lesson already loads the shared question cards. Read the same worked
// equations as the guided lesson, without fetching the papers a second time.
import { workedLines } from '../fault-work.mjs?v=6';

const exercises = {
  shop: '2026-spring-b-6', hall: '2022-summer-b-5', photo: '2024-summer-a-9',
  ship: '2024-summer-a-1', ward: '2023-summer-a-6',
  2019: '2019-summer-a-6', 2023: '2023-spring-a-1'
};

// The photography exercise stores calculator readings next to the equations.
// Keep the displayed precision, including trailing zeroes, from the same card.
const readings = {
  angle: n => '\\alpha\\approx'+n+'^\\circ',
  sum: n => 'E_A\\approx'+n+'\\,\\mathrm{lx}',
  lamp: n => 'P_1\\approx'+n+'\\,\\mathrm W',
  mobile: n => '\\alpha\\approx'+n+'^\\circ',
  gap: n => '\\ell\\approx'+n+'\\,\\mathrm m',
  wall: n => 'L\\approx'+n+'\\,\\mathrm m'
};

export function equation(ref, read) {
  if (!ref?.startsWith('bank:')) return ref;
  const [,source,key,n] = ref.split(':');
  const lines = read(exercises[source],key);
  const index = n === undefined ? (lines?.length ?? 0)-1 : Number(n);
  let step = lines?.at(index);
  if (key.startsWith('value-')) {
    const value = step?.match(/[\d.]+/)?.[0];
    return value && readings[key.slice(6)](value);
  }
  // A continuation on the printed solution needs its left-hand side when
  // that line is presented on its own during the conversation.
  // A group can start with the total and then solve for a single lamp.
  // Follow the nearest equation above the continuation, not the first one.
  if (/^(?:=|\\approx)/.test(step)) {
    const previous = lines.slice(0,index).reverse().find(line => !/^(?:=|\\approx)/.test(line));
    if (previous) step = previous.split(/=|\\approx/)[0] + step;
  }
  // Colour annotations in the lighting cards assume a white background.
  return step?.replace(/\\textcolor\{#\w+\}/g,'');
}

export function lessonFormula(ref,root) {
  return equation(ref,(id,key) => {
    const card = root?.querySelector(`[data-exam-question="${id}"]`);
    if (key.startsWith('value-')) {
      const el = card?.querySelector(`[data-light-value="${key.slice(6)}"]`);
      return el && [el.textContent];
    }
    const group = card?.querySelector(`[data-pf-eq="${key}"], [data-demand-eq="${key}"], [data-load-eq="${key}"], [data-light-eq="${key}"]`);
    return group && workedLines(group);
  });
}

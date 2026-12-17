// The lesson already loads the shared question cards. Read the same worked
// equations as the guided lesson, without fetching the papers a second time.
import { workedLines } from '../fault-work.mjs?v=6';

const exercises = {
  ship: '2024-summer-a-1', ward: '2023-summer-a-6',
  2019: '2019-summer-a-6', 2023: '2023-spring-a-1'
};

export function equation(ref, read) {
  if (!ref?.startsWith('bank:')) return ref;
  const [,source,key,n] = ref.split(':');
  const lines = read(exercises[source],key);
  const step = lines?.at(n === undefined ? -1 : Number(n));
  // A continuation on the printed solution needs its left-hand side when
  // that line is presented on its own during the conversation.
  if (/^(?:=|\\approx)/.test(step)) return lines[0].split(/=|\\approx/)[0] + step;
  return step;
}

export function lessonFormula(ref,root) {
  return equation(ref,(id,key) => {
    const card = root?.querySelector(`[data-exam-question="${id}"]`);
    const group = card?.querySelector(`[data-pf-eq="${key}"], [data-demand-eq="${key}"]`);
    return group && workedLines(group);
  });
}

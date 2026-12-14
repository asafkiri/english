// Read the worked lines of part A from the same exam card that the learner opens.
// Match the mathematical content, not row numbers or a second set of answers.
const raw = String.raw;
export function workedValues(lines, polar, result) {
  const find = prefix => lines.find(line => line.startsWith(prefix));
  const mOhms = line => line?.match(/(?:=|\\approx)\s*([\d.]+)\\ \s*\\mathrm\{m\\Omega\}/)?.[1];
  const transformer = lines.find(s => /^Z_\{TR\}=\\frac\{\d/.test(s))?.replaceAll('\\,','');
  const resistance = lines.find(s => /^R_\{TR\}=\\frac\{\d/.test(s));
  const milli = prefix => mOhms(lines.find(s => s.startsWith(prefix) && s.endsWith(raw`\mathrm{m\Omega}`)));
  const values = {
    xs: mOhms(find('X_s=0.')),
    zt: milli('Z_{TR}='),
    rt: milli('R_{TR}='),
    xt: mOhms(find(raw`\begin{aligned}X_{TR}`)),
    zk: polar?.match(/^([\d.]+)∠/)?.[1],
    zkAngle: polar?.match(/∠([\d.]+)°/)?.[1],
    ik: result?.match(/([\d.]+)\s*kA/)?.[1],
    u: find(raw`X_s=\frac`)?.match(/\{(\d+)\^2\}/)?.[1],
    sk: find(raw`X_s=\frac`)?.match(/\{(\d+)\\cdot10\^6/)?.[1],
    uk: transformer?.match(/\\frac\{([\d.]+)\\cdot/)?.[1],
    sn: transformer?.match(/\{100\\cdot(\d+)\}/)?.[1],
    p: resistance?.match(/\{(\d+)\\cdot/)?.[1]
  };
  if (!Object.values(values).every(v => Number.isFinite(+v) && +v > 0)) return null;
  if (!(+values.ik > 25 && +values.ik < 36)) return null;
  return values;
}

export function workedLines(part) {
  return [...part.querySelectorAll('.tex-block')]
    .filter(el => !el.closest('.formula-proof,.concept-card,.formula-source,.number-source'))
    .map(el => el.querySelector('annotation')?.textContent ?? el.textContent);
}

export function readWork(exam) {
  const part = exam?.querySelector('.worked-part');
  if (!part) return null;
  const lines = workedLines(part);
  return workedValues(lines, part.querySelector('.calc-conversion .phasor')?.textContent,
    part.querySelector('.worked-result')?.textContent);
}

export function independentCurrent(result) {
  return result?.match(/([\d.]+)\s*A\b/)?.[1];
}

// Use the same substitutions as the original worked answer, in a smaller player.
export function independentSteps(lines) {
  const plain = lines.map(line => line.replace(/\\textcolor\{#[\da-fA-F]+\}\{([^{}]+)\}/g,'$1'));
  const expressions = [
    /^X_G=.*U_/, /^X_G=.*\\Omega$/, /^X'_G=.*\\left/, /^X'_G=.*\\Omega$/,
    /^Z_\{TR\}=/, /^X_\{T1\}=\\frac/, /^X_\{T1\}=\d/, /^Z_K=j\(/, /^Z_K=j[\d.]+/, /^I_k\(K\)=/
  ].map(pattern => plain.find(line => pattern.test(line)));
  return expressions.every(Boolean) ? expressions : [];
}

export function readIndependent(exam) {
  const part = exam?.querySelector('.worked-part');
  if (!part) return null;
  const solo = independentCurrent(part.querySelector('.worked-result')?.textContent);
  return solo ? {solo, steps:independentSteps(workedLines(part))} : null;
}

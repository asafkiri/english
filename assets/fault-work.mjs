// Read the worked lines of part A from the same exam card that the learner opens.
// Match the mathematical content, not row numbers or a second set of answers.
const raw = String.raw;
export function workedValues(lines, polar, result) {
  const find = prefix => lines.find(line => line.startsWith(prefix));
  const mOhms = line => line?.match(/(?:=|\\approx)\s*([\d.]+)\\ \s*\\mathrm\{m\\Omega\}/)?.[1];
  const transformer = lines.find(s => s.startsWith(raw`\frac{`) && s.includes('}{100}'));
  const resistance = lines.find(s => s.startsWith(raw`\frac{`) && s.includes('^2}') && s.includes('cdot1000=') && s !== transformer);
  const values = {
    xs: mOhms(find('X_s=0.')),
    zt: mOhms(transformer),
    rt: mOhms(resistance),
    xt: mOhms(find(raw`\begin{aligned}X_T`)),
    zk: polar?.match(/^([\d.]+)∠/)?.[1],
    ik: result?.match(/([\d.]+)\s*kA/)?.[1],
    u: find(raw`X_s=\frac`)?.match(/\{(\d+)\^2\}/)?.[1],
    sk: find(raw`X_s=\frac`)?.match(/\{(\d+)\\cdot10\^6/)?.[1],
    uk: transformer?.match(/\{([\d.]+)\}\{100\}/)?.[1],
    sn: transformer?.replaceAll('\\,', '').match(/\{(\d+)\}\\cdot1000/)?.[1],
    p: resistance?.match(/\{(\d+)\\cdot/)?.[1]
  };
  if (!Object.values(values).every(v => Number.isFinite(+v) && +v > 0)) return null;
  if (!(+values.ik > 25 && +values.ik < 36)) return null;
  return values;
}

export function readWork(exam) {
  const part = exam?.querySelector('.worked-part');
  if (!part) return null;
  const lines = [...part.querySelectorAll('.tex-block')]
    .filter(el => !el.closest('.formula-proof,.concept-card,.formula-source,.number-source'))
    .map(el => el.querySelector('annotation')?.textContent ?? el.textContent);
  return workedValues(lines, part.querySelector('.calc-conversion .phasor')?.textContent,
    part.querySelector('.worked-result')?.textContent);
}

export function independentCurrent(result) {
  return result?.match(/([\d.]+)\s*A\b/)?.[1];
}

// Accept decimal commas and calculators that use the Arabic decimal point.
// Check the requested unit separately so a correct calculation in Ω or A gets a useful hint.
export function checkNumber(input, answer, tolerance) {
  const value = input.trim().replace(/[،,٫]/g, '.').replace(/^[.]/, '0.');
  if (!/^\d+(?:\.\d+)?$/.test(value)) return 'invalid';
  const close = n => Math.abs(n - Number(answer)) <= tolerance + 1e-9;
  const rounded = decimals => +Number(answer).toFixed(decimals);
  if (Number(value) === rounded(2) || (Number(answer) >= 100 && Number(value) === rounded(0))) return 'ok';
  if (close(Number(value))) return 'ok';
  if (close(Number(value) * 1000)) return 'small';
  if (close(Number(value) / 1000)) return 'large';
  return 'retry';
}

// Time in periods T. Current in units of √2 I_K. α = 0, φ_K = 75°.
const turn = 2 * Math.PI;
const phi = 75 * Math.PI / 180;
export const tauInCycles = Math.tan(phi) / turn; // X_K / (ω R_K T)
export function waveAt(cycles) {
  const periodic = Math.sin(turn * cycles - phi);
  const transient = Math.sin(phi) * Math.exp(-cycles / tauInCycles);
  return [periodic, transient, periodic + transient];
}

const x = t => 32 + 104 * t;
const y = (v, i) => [39, 96, 154][i] - 21 * v;
const samples = Array.from({ length: 481 }, (_, j) => waveAt(j / 160));
const paths = [0, 1, 2].map(i => samples.map((values, j) =>
  (j ? 'L' : 'M') + x(j / 160).toFixed(2) + ' ' + y(values[i], i).toFixed(2)).join(''));
const signed = v => (Math.abs(v) < .0005 ? '0.000' : (v < 0 ? '−' : '+') + Math.abs(v).toFixed(3));
const mounted = new WeakSet();

export function mountWave(figure) {
  if (mounted.has(figure)) return;
  mounted.add(figure);
  const get = selector => figure.querySelector(selector);
  const svg = get('svg'), input = get('input'), play = get('[data-iw-play]');
  const cursor = get('[data-iw-cursor]'), dots = cursor.querySelectorAll('circle');
  const outputs = figure.querySelectorAll('[data-iw-value]');
  const time = get('[data-iw-time]'), note = get('[data-iw-note]');
  const initial = note.textContent;
  const equality = get('[data-iw-equal]');
  const tau = get('[data-iw-tau]');
  tau.setAttribute('transform', 'translate(' + x(tauInCycles) + ' 0)');
  tau.querySelector('circle').setAttribute('cy', y(waveAt(tauInCycles)[1], 1));
  get('[data-iw-lines]').querySelectorAll('path').forEach((path, i) => path.setAttribute('d', paths[i]));

  let t = 0, frame = null;
  function render(value) {
    t = Math.max(0, Math.min(3, value));
    const atTau = Math.abs(t - tauInCycles) < .0005;
    const values = waveAt(t);
    input.value = String(t);
    cursor.setAttribute('transform', 'translate(' + x(t) + ' 0)');
    values.forEach((v, i) => {
      dots[i].setAttribute('cy', y(v, i));
      outputs[i].textContent = signed(v);
    });
    // Display an approximation when independent rounding changes the last digit.
    const [ip, ia, ik] = values.map(v => Math.round(v * 1000));
    equality.textContent = ip + ia === ik ? '=' : '≈';
    time.textContent = 't = ' + (atTau ? 'τ' : t === 0 ? '0' : t.toFixed(3) + 'T');
    input.setAttribute('aria-valuetext', time.textContent + ', ' + outputs[2].textContent);
    const caption = t === 0 ? initial : atTau ? 'בקבוע זמן אחד נשארו כ־37% מהרכיב הזמני ההתחלתי.'
      : 'נותרו ' + (100 * Math.exp(-t / tauInCycles)).toFixed(1) + '% מהרכיב הזמני ההתחלתי.';
    if (note.textContent !== caption) note.textContent = caption;
  }
  function pause() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    play.textContent = 'הפעלה';
  }
  function seek(value) { pause(); render(value); }
  play.addEventListener('click', () => {
    if (frame !== null) return pause();
    if (t >= 3) render(0);
    play.textContent = 'עצירה';
    let last;
    function update(now) {
      if (!figure.isConnected) return pause();
      render(t + (last == null ? 0 : Math.min(100, now - last) / 4000));
      last = now;
      if (t >= 3) pause();
      else frame = requestAnimationFrame(update);
    }
    frame = requestAnimationFrame(update);
  });
  get('[data-iw-reset]').addEventListener('click', () => seek(0));
  get('[data-iw-jump]').addEventListener('click', () => seek(tauInCycles));
  input.addEventListener('pointerdown', pause);
  input.addEventListener('input', () => seek(Number(input.value)));
  function scrub(e) {
    const rect = svg.getBoundingClientRect();
    if (rect.width) seek(((e.clientX - rect.left) * 360 / rect.width - 32) / 104);
  }
  svg.addEventListener('pointerdown', e => {
    if (e.button !== 0 || !e.isPrimary) return;
    svg.setPointerCapture(e.pointerId);
    scrub(e);
  });
  svg.addEventListener('pointermove', e => {
    if (svg.hasPointerCapture(e.pointerId)) scrub(e);
  });
  render(0);
}

// February 2026 booklet. Keep the printed form intact above any derived line.
const raw = String.raw;
export const polar = raw`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
export const compensation = raw`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`;
export const bank = raw`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`;
export const resistor = raw`R=-\frac{t}{C\cdot\ln\!\left(\frac{U_C}{U_0}\right)}`;
export const peak = raw`U_0=\sqrt{2}\cdot U_{ph}\quad[\mathrm{V}]`;
const power = raw`P_\Sigma=P_{l1}=\sqrt{3}\cdot U\cdot I_{a1}`;
const loss = raw`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`;
const capacitance = raw`C=\frac{Q_C}{3\cdot 2\pi\cdot f\cdot U_{ph}^2}`;
const rating = raw`Q'_C=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`;
const mark = (line,term) => line.replaceAll(term,raw`\textcolor{#65f4d5}{`+term+'}');
export const steps = (...lines) => raw`\begin{gathered}`+lines.join(raw`\\[3pt]`)+raw`\end{gathered}`;
export const terms = {
  polar, active:mark(polar,'P'), reactive:mark(polar,'Q'),
  square:steps(polar,raw`S^2=P^2+Q^2`),
  root:steps(polar,raw`S=\sqrt{P^2+Q^2}`),
  cos:steps(polar,raw`\cos\varphi=\frac{P}{S}`),
  components:steps(raw`\bar I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,
    raw`I_a=I\cdot\cos\varphi^\circ\quad I_r=I\cdot\sin\varphi^\circ`),
  power:steps(power,raw`P=\sqrt{3}\cdot U\cdot I\cdot\cos\varphi`),
  current:steps(power,raw`I=\frac{P}{\sqrt{3}\cdot U\cdot\cos\varphi}=\frac{S}{\sqrt{3}\cdot U}`),
  loss, amps:mark(loss,'I^2'), wire:mark(loss,raw`\frac{\rho\cdot l}{A}`),
  complex:mark(raw`S=U\cdot I^{*}`,'I^{*}'),
  net:steps(compensation,raw`Q_2=Q_1-Q_C`),
  delta:raw`U_{ph}=U_{line}`,
  star:steps(raw`U_{line}=\sqrt{3}\cdot U_{ph}`,raw`U_{ph}=\frac{U_{line}}{\sqrt{3}}`),
  compensation, before:mark(compensation,raw`\tan\varphi_{\text{קיים}}`),
  after:mark(compensation,raw`\tan\varphi_{\text{רצוי}}`),
  angle:steps(compensation,raw`|\varphi_i|=\cos^{-1}(\mathrm{PF}_i)\quad Q_i=P\cdot\tan\varphi_i`),
  bank, total:mark(capacitance,'Q_C'),
  omega:mark(capacitance,raw`3\cdot 2\pi\cdot f`), volts:mark(capacitance,'U_{ph}^2'),
  ratio:steps(capacitance,raw`\left(\frac{U}{\sqrt{3}}\right)^2=\frac{U^2}{3}`),
  triple:steps(capacitance,raw`C_Y=3\cdot C_\Delta`),
  rating, supply:mark(rating,"U'"), plate:mark(rating,'U_n'),
  squared:mark(rating,raw`\left(\frac{U'}{U_n}\right)^2`),
  peak, resistor, time:resistor.replace('{t}',raw`{\textcolor{#65f4d5}{t}}`),
  ln:mark(resistor,raw`\ln\!\left(\frac{U_C}{U_0}\right)`),
  divisor:mark(resistor,raw`C\cdot\ln\!\left(\frac{U_C}{U_0}\right)`),
  fraction:mark(resistor,raw`\frac{U_C}{U_0}`),
  minus:mark(resistor,'-'),
  decay:raw`U_C(t)=U_0\,e^{-t/(R\cdot C)}`,
  branch:raw`I_C=\frac{Q}{\sqrt{3}\cdot U}`,
  flux:raw`\Phi\propto\frac{U}{f}`
};

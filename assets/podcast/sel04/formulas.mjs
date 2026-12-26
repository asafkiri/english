// The printed expression stays visible while its factors change below it.
const raw = String.raw;
const stack = (...items) => raw`\begin{gathered}`+items.join(raw`\\[3pt]`)+raw`\end{gathered}`;
const mark = (math,x) => math.replaceAll(x,raw`\textcolor{#65f4d5}{` + x + '}');

const chain = raw`I_b\leq I_n\leq I'_z`;
const limit = raw`I_2\leq 1.45\cdot I'_z`;
const ampacity = raw`I'_z=I_z\cdot C`;
const thermal = raw`I_R=x_R\cdot I_n`;
const magnetic = raw`I_m=x_m\cdot I_n`;
const polar = raw`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
const efficiency = raw`\eta_E=\frac{\phi}{P}`;
const current = raw`I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}`;
const phase = raw`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`;
const voltage = raw`U_{line}=\sqrt{3}\cdot U_{ph}`;
const numerator = raw`P_{max}=3\cdot P_{ph}`;
const cosine = raw`\cos\varphi`;
const expanded = raw`I_{max}=\frac{3\cdot P_{ph}}{\sqrt{3}\cdot \sqrt{3}\cdot U_{ph}\cdot\cos\varphi}`;
const combined = raw`I_{max}=\frac{3\cdot P_{ph}}{3\cdot U_{ph}\cdot\cos\varphi}`;
const direct = raw`R_K=\frac{2a+b}{6h'}`;
const indirect = raw`R_K=\frac{2a+b}{4h}`;
export const terms = {
  chain, load:mark(chain,'I_b'), nominal:mark(chain,'I_n'), cable:mark(chain,"I'_z"),
  ampacity:stack(chain,ampacity), limit,
  mcb:stack(limit,raw`I_2=1.45\cdot I_n`),
  adjustable:stack(limit,raw`I_2=1.3\cdot I_n`),
  checks:stack(chain,limit,ampacity),
  ratio:raw`x=\frac{I}{I_n}`,
  thermal, magnetic, dials:stack(thermal,magnetic),
  time:raw`\Delta t=t_{\mathrm{up}}-t_{\mathrm{branch}}`,
  environment:stack(ampacity,raw`C=C_1\cdot C_4`),
  group:raw`P_i=n_i\cdot k_i\cdot P_{0i}`,
  polar, active:mark(polar,'P'), reactive:mark(polar,'Q'),
  triangle:stack(polar,raw`S=\sqrt{P^2+Q^2}`),
  angle:stack(polar,raw`\cos\varphi=\frac{P}{S}`),
  flux:raw`\phi_T=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}}`,
  beam:raw`I_{\alpha o}=\frac{\phi}{\omega}`,
  lux:raw`E_A=\frac{\phi}{A}`,
  room:raw`${direct}\qquad ${indirect}`, direct, indirect, efficiency,
  fixture:stack(efficiency,raw`P_0=\frac{\phi_0}{\eta_E}`),
  phase, current,
  wanted:mark(current,'I_{max}'),
  givenP:mark(current,'P_{max}'),givenS:mark(current,'S_{max}'),
  second:mark(current,raw`\frac{S_{max}}{\sqrt{3}\cdot U_n}`),
  factor:mark(current,cosine),
  activeLink:stack(current,raw`P_{max}=S_{max}\cdot\cos\varphi`),
  conversion:stack(mark(current,cosine),raw`S_{max}=\frac{P_{max}}{\cos\varphi}`),
  branchP:mark(phase,raw`\frac{P_{ph}}{U\cdot\cos\varphi}`),
  branchS:mark(phase,raw`\frac{S_{ph}}{U_{ph}}`),
  branchZ:mark(phase,raw`\frac{U_{ph}}{Z_{ph}}`),
  total:stack(mark(current,'P_{max}'),numerator),
  denominator:stack(mark(current,cosine),numerator),
  voltage:stack(mark(current,'U_n'),voltage),
  roots:stack(current,mark(expanded,raw`\sqrt{3}`)),
  combined:stack(current,mark(combined,raw`3\cdot`)),
  cancel:stack(combined,raw`I_{max}=\frac{P_{ph}}{U_{ph}\cdot\cos\varphi}=I_{ph}`)
};

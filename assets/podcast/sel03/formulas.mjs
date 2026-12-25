// Original expressions from the February 2026 booklet precede the class derivations.
const raw = String.raw;
const stack = (...items) => raw`\begin{gathered}`+items.join(raw`\\[3pt]`)+raw`\end{gathered}`;
const chain = raw`I_b\leq I_n\leq I'_z`;
const limit = raw`I_2\leq 1.45\cdot I'_z`;
const ampacity = raw`I'_z=I_z\cdot C`;
const polar = raw`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
const current = raw`I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}`;
const phase = raw`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`;
const voltage = raw`U_{line}=\sqrt{3}\cdot U_{ph}`;
const ratio = raw`x=\frac{I}{I_n}`;
const installed = raw`P_{\mathrm{inst}}=n\cdot P`;
const eff = raw`\eta=\frac{P_{out}}{P_{in}}\quad\Rightarrow\quad P_{in}=\frac{P_{out}}{\eta}`;
const sum = raw`S=U\cdot I^*`;
const parts = raw`P_T=\sum_i P_i,\quad Q_T=\sum_i Q_i`;
export const terms = {
  splitCurrent:stack(raw`I_{\mathrm{path}}=\frac{I_b}{N}`,raw`I_b=N\cdot I_{\mathrm{path}}`),
  parallelCapacity:stack(ampacity,raw`I'_{z,\Sigma}=N\cdot I'_z=N\cdot I_z\cdot C_T`),
  maxRule:stack(raw`I_b\leq I_n\leq I'_{z,\Sigma}`,raw`I_2\leq 1.45\cdot I'_{z,\Sigma}`,ampacity),
  maxPick:stack(raw`I'_{z,\Sigma}=N\cdot I_z\cdot C_T`,raw`I'_{z,\Sigma}\geq\max\left(I_n,\frac{I_2}{1.45}\right)`),
  divide:raw`I_z\geq\frac{\max\left(I_n,\frac{I_2}{1.45}\right)}{N\cdot C_T}`,
  adjustable:stack(limit,raw`I_2=1.3\cdot I_n`),
  chain, ampacity, limit, limits:stack(chain,limit,ampacity),
  fuseBounds:stack(limit,raw`I_2=1.6\,I_n\quad (I_n>25\,\mathrm{A})`,raw`I_2=1.75\,I_n\quad (10\,\mathrm{A}<I_n\leq25\,\mathrm{A})`),
  mcb:stack(limit,raw`I_2=1.45\cdot I_n`),
  mcbStep:stack(limit,raw`1.45\cdot I_n\leq1.45\cdot I^\prime_z`,raw`I_n\leq I^\prime_z`),
  fuse25:stack(limit,raw`I_2=1.6\cdot I_n\quad(I_n>25\,\mathrm A)`),
  fuse10:stack(limit,raw`I_2=1.75\cdot I_n\quad(10\,\mathrm A<I_n\le25\,\mathrm A)`),
  air:stack(ampacity,raw`C=C_T=C_1\cdot C_4`),
  soil:stack(ampacity,raw`C=C_T=C_2\cdot C_3\cdot C_g`,raw`C_g\in\{C_5,C_6,C_7\}`),
  phase, polar, ratio, bcd:ratio,
  current:stack(voltage,current),
  sum:stack(polar,sum,raw`\underline S_T=\sum_i\underline S_i`),
  parts:stack(sum,parts,raw`|\underline S_T|=\sqrt{P_T^2+Q_T^2}`),
  triangle:stack(polar,raw`|S|=\sqrt{P^2+Q^2}`),
  cosine:stack(polar,raw`\cos\varphi=\frac{P}{|S|}`),
  eff, installed,
  motor:stack(current,eff,raw`I_b=\frac{P_{out}/\eta}{\sqrt{3}\cdot U_n\cdot\cos\varphi}`),
  group:stack(polar,raw`P_g=n\cdot P\cdot K,\quad S_g=\frac{n\cdot P\cdot K}{\cos\varphi}\angle\varphi^\circ`),
  groupMotor:stack(polar,raw`\underline S_g=\frac{n\cdot P_{out}\cdot K}{\eta\cdot\cos\varphi}\angle\varphi^\circ`),
  groupTime:stack(raw`P_{AV}=\frac{W_{ya}}{t},\quad P_{AV,day}=\frac{W_{day}}{24\ \mathrm h}`,raw`\underline S_g=\frac{n\cdot P\cdot K}{\cos\varphi}\angle\varphi^\circ`,raw`\underline S_{avg}=\left(\frac{n\cdot P\cdot K}{\cos\varphi}\cdot\frac{h}{24\,\mathrm{h}}\right)\angle\varphi^\circ`),
  angle:stack(polar,raw`|\varphi|=\arccos(P/|S|)\qquad (|S|>0)`),
  resolve:stack(polar, raw`P_i=|S_i|\cdot\cos\varphi_i`,raw`Q_i=|S_i|\cdot\sin\varphi_i=P_i\tan\varphi_i`),
  total:stack(parts,raw`\underline S_T=P_T+jQ_T`,raw`|\underline S_T|=\sqrt{P_T^2+Q_T^2}`,raw`\cos\varphi_T=\frac{P_T}{|\underline S_T|}`,raw`\varphi_T=\arctan\left(\frac{Q_T}{P_T}\right)\ (P_T>0)`),
  day:stack(raw`W_{ya}=\sum_i P_i\cdot t_i,\quad P_{AV}=\frac{W_{ya}}{t}`,raw`W_{day}=P\cdot h,\quad P_{AV,day}=\frac{W_{day}}{24\ \mathrm h}`),
  loop:raw`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`
};

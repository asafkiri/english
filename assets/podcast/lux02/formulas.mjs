// The printed expressions come first. Subsequent lines are classroom derivations.
const f = String.raw;
const lines = (...rows) => f`\begin{gathered}` + rows.join(f`\\[4pt]`) + f`\end{gathered}`;
const direct = f`R_K=\frac{2a+b}{6h'}`;
const indirect = f`R_K=\frac{2a+b}{4h}`;
const efficacy = f`\eta_E=\frac{\phi}{P}`;
const total = f`\phi_T=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}}`;
const group = f`\phi_T=n\cdot\phi_0`;
const point = f`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
const cosine = f`E_P=\frac{I_\alpha\cdot\cos\alpha}{r^2}`;
const tangent = f`\tan\alpha=\frac{\ell}{h}`;
const root = f`\cos\alpha=\sqrt[3]{\frac{\Delta E\cdot h^2}{I_\alpha}}`;
const ratio = f`\frac{\eta^+-\eta^-}{\eta^+-X}=\frac{R_K^+-R_K^-}{R_K^+-R_K}`;
const omega = f`\omega=\frac{A_s}{r^2}`;
export const terms = {
  efficacy,
  area:lines(f`E_A=\frac{\phi}{A}`,f`1\,\mathrm{lx}=1\,\frac{\mathrm{lm}}{\mathrm{m}^2}`),
  heights:lines(f`h'=H-d-h_s`,f`h=H-h_s`),
  roomDirect:direct,roomIndirect:indirect,roomBoth:lines(direct,indirect),
  utilization:f`\eta_{\%}\quad(\mathrm{CU}\%)`,
  ratio,
  cross:lines(ratio,f`(\eta^+-\eta^-)(R_K^+-R_K)`,f`=(R_K^+-R_K^-)(\eta^+-X)`),
  interpolate:lines(ratio,f`X=\eta^+-\frac{R_K^+-R_K}{R_K^+-R_K^-}\cdot(\eta^+-\eta^-)`),
  loss:f`0<k\leq 1`,
  fluxArea:f`\phi=\frac{E\cdot A\cdot100}{k\cdot\eta}`,
  fluxTotal:lines(f`A=a\cdot b`,total),
  fluxGroup:group,
  count:lines(group,f`n=\frac{\phi_T}{\phi_0}`,f`n=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}\cdot\phi_0}`),
  single:lines(group,total,f`\phi_0=\frac{\phi_T}{n}=\frac{E\cdot a\cdot b\cdot100}{n\cdot k\cdot\eta_{\%}}`),
  power:lines(efficacy,f`\eta_E\cdot P=\phi`,f`P=\frac{\phi}{\eta_E}`),
  watts:lines(efficacy,f`P_0=\frac{\phi_0}{\eta_E}\qquad P_T=n\cdot P_0`,f`\frac{\mathrm{lm}}{\mathrm{lm}/\mathrm{W}}=\mathrm{W}`),
  layout:f`n=n_b\cdot n_a`,
  along:f`L=\frac{b}{n_b}\qquad\ell=\frac{L}{2}`,
  across:f`W=\frac{a}{n_a}\qquad w=\frac{W}{2}`,
  checkL:lines(f`b=\ell+(n_b-1)\cdot L+\ell`,f`2\ell=L\quad\Rightarrow\quad b=n_b\cdot L`),
  checkW:lines(f`a=w+(n_a-1)\cdot W+w`,f`2w=W\quad\Rightarrow\quad a=n_a\cdot W`),
  average:lines(f`E=\frac{k\cdot\eta_{\%}\cdot\phi_T}{100\cdot a\cdot b}`,group,f`E=\frac{k\cdot\eta_{\%}\cdot n\cdot\phi_0}{100\cdot a\cdot b}`),
  intensity:lines(f`I_{\alpha\mathrm{o}}=\frac{\phi}{\omega}`,f`1\,\mathrm{cd}=1\,\frac{\mathrm{lm}}{\mathrm{sr}}`),
  omega,sphere:lines(omega,f`\omega=\frac{4\pi r^2}{r^2}=4\pi\,\mathrm{sr}`),
  half:lines(omega,f`\omega=\frac{2\pi r^2}{r^2}=2\pi\,\mathrm{sr}`),
  plan:lines(f`\ell^2=(\Delta x)^2+(\Delta y)^2`,f`\ell=\sqrt{(\Delta x)^2+(\Delta y)^2}`),
  angle:lines(tangent,f`\alpha=\arctan\left(\frac{\ell}{h}\right)`),
  point,
  cosine:lines(point,cosine),
  ray:lines(point,f`\cos\alpha=\frac{h}{r}\quad\Rightarrow\quad r=\frac{h}{\cos\alpha}`,cosine),
  cube:lines(point,f`E_P=\frac{I_\alpha\cdot\cos\alpha}{(h/\cos\alpha)^2}`,f`E_P=I_\alpha\cdot\cos\alpha\cdot\frac{(\cos\alpha)^2}{h^2}`),
  sum:lines(point,f`E_{P,\mathrm{total}}=E_{P,1}+E_{P,2}+\ldots+E_{P,n}`),
  equal:lines(point,f`E_{P,1}=\ldots=E_{P,n}`,f`E_{P,\mathrm{total}}=n\cdot E_{P,1}`),
  delta:lines(point,f`\Delta E=E_{\mathrm{target}}-E_{\mathrm{existing}}`),
  invert:lines(point,f`\Delta E\cdot h^2=I_\alpha\cdot(\cos\alpha)^3`,f`(\cos\alpha)^3=\frac{\Delta E\cdot h^2}{I_\alpha}`),
  cuberoot:lines(point,f`(\cos\alpha)^3=\frac{\Delta E\cdot h^2}{I_\alpha}`,root),
  acos:lines(point,root,f`\alpha=\arccos\left(\sqrt[3]{\frac{\Delta E\cdot h^2}{I_\alpha}}\right)`),
  tangent:lines(tangent,f`\ell=h\cdot\tan\alpha`),
  wall:lines(tangent,f`\ell=h\cdot\tan\alpha`,f`L=x_P+\ell\qquad L=x_P-\ell`)
};

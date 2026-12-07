// All geometry starts in the window's own XY plane. Rotate the plan around
// its insertion point, then tilt the view to make the perpendicular Z visible.
const initial = {x:1,y:1,turn:0,tilt:0};
const colors=['#ff998b','#65e2b2','#8ccaff'];
export const dimensions = ({x,y}) => [100*x,20*y];
const options = (key,label,items) => `<div class="ax-row" role="group" aria-label="${label}"><strong>${label}</strong><div>${items.map(([v,t])=>`<button type="button" data-${key}="${v}" aria-pressed="${initial[key]===v}">${t}</button>`).join('')}</div></div>`;
const example = `<h2>מה מקלידים?</h2>
  <p><bdi>Scale X</bdi> · כדי להאריך, מקלידים <strong>1.6</strong>.</p>
  <p><bdi>Scale Y</bdi> · כדי לשמור על העובי, מקלידים <strong>1</strong>.</p>
  <p>לא צריך לדעת מה העובי. כל מידה כפול 1 נשארת כמו שהיא.</p>`;
const why = `<details><summary>איך הגענו ל־1.6?</summary>
  <p>השדה <bdi>Scale</bdi> שואל פי כמה להגדיל. מחלקים את האורך שרוצים באורך שיש, שניהם בסנטימטרים.</p>
  <p><bdi dir="ltr">160 ÷ 100 = 1.6</bdi></p>
  <p>אם החלון המקורי היה באורך 80 ס״מ, היינו מקלידים 2 כדי להגיע לאותו פתח.</p></details>
  <details><summary>אפשר פשוט ללחוץ Enter בשדה Y?</summary>
  <p>אם כתוב <code dir="ltr">&lt;use X scale factor&gt;</code>, לחיצה על Enter תעתיק את 1.6 גם לעובי. לכן מקלידים <strong>1</strong> ואז לוחצים Enter.</p></details>
  <details><summary>מה עושים אם מופיע גם Z?</summary>
  <p>דמיינו את התוכנית על שולחן. הכיוון של Z הוא למעלה מהשולחן. החלון כאן מצויר במבט מלמעלה. אם נשאלים על <bdi>Scale Z</bdi>, מקלידים <strong>1</strong> ולוחצים Enter.</p></details>`;
function figure(content=''){
  return `<div class="ax-figure"><svg viewBox="0 0 400 274" direction="ltr" role="img" aria-label="חלון במבט מלמעלה בתוך פתח בקיר">
    <defs><pattern id="ax-wall" patternUnits="userSpaceOnUse" width="8" height="8"><path d="M0 8L8 0" stroke="#62809a"/></pattern></defs>
    <g data-art>${content}</g></svg></div>`;
}
export function axesLab(){
  return `<section class="card axes-lab" aria-label="שינוי אורך החלון">
    ${example}
    <div class="ax-grid">${figure()}<div>
      <div class="ax-controls">${options('x','נסו בעצמכם',[[1,'לפני'],[1.6,'אחרי ההארכה']])}</div>
      <p class="ax-result" role="status" aria-atomic="true"></p>
    <details class="ax-more"><summary>מה קורה כשמסובבים את החלון?</summary>
      <p>סובבו את החלון לקיר אנכי. החץ של X מסתובב איתו, ולכן X עדיין משנה את האורך.</p>
      <div class="ax-controls">
        ${options('turn','כיוון הקיר',[[0,'אופקי'],[1,'אנכי']])}
        ${options('tilt','מבט',[[0,'מלמעלה'],[1,'אלכסוני עם Z']])}
        ${options('x','Scale X',[[0.5,'0.5'],[1,'1'],[1.2,'1.2'],[1.6,'1.6']])}
        ${options('y','Scale Y',[[1,'1'],[1.6,'1.6']])}
        <button type="button" data-reset>חזרה להתחלה</button>
      </div>
      <div class="ax-quiz"><strong>אחרי הסיבוב, מה משנים כדי להאריך את החלון?</strong>
        <div role="group" aria-label="בחירת ציר">${['X','Y','Z'].map(a=>`<button type="button" data-answer="${a}" aria-pressed="false">Scale ${a}</button>`).join('')}</div>
        <p role="status" data-feedback></p><p class="ax-paper">גם אחרי הסיבוב משנים את Scale X.</p>
      </div>
    </details>
    </div></div>
    ${why}
  </section>`;
}
function drawing(s){
  const [w,d]=dimensions(s), a=-s.turn*Math.PI/2, t=s.tilt;
  // The two basis vectors project a horizontal plane. +Z points toward the
  // viewer in plan and upward in the oblique view.
  function project(x,y,z=0){
    const u=x*Math.cos(a)-y*Math.sin(a),v=x*Math.sin(a)+y*Math.cos(a);
    return [u*(1-.16*t)+v*.54*t,u*.29*t-v*(1-.41*t)-z*.81*t];
  }
  const bounds=[[-30,0],[190,0],[190,42],[-30,42],[0,64],[0,0,76],[0,-26],[-54,d+23],[-54,0],[w,-24],[0,d]].map(p=>project(...p));
  const range=i=>[Math.min(...bounds.map(p=>p[i])),Math.max(...bounds.map(p=>p[i]))];
  const [l,r]=range(0),[b,h]=range(1);
  const k=Math.min(316/(r-l),198/(h-b));
  const pt=(...p)=>{const [x,y]=project(...p);return [200+k*(x-(l+r)/2),137+k*(y-(b+h)/2)]};
  const path=(ps,attrs)=>`<path d="M${ps.map(p=>pt(...p)).join('L')}" ${attrs}/>`;
  const box=(x,y,u,v,attrs)=>path([[x,y],[u,y],[u,v],[x,v],[x,y]],attrs);
  const label=([x,y],value,c)=>`<text x="${x}" y="${y}" fill="${c}" stroke="#142638" paint-order="stroke" stroke-width="5" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="700">${value}</text>`;
  function arrow(from,to,txt,c,side){
    const [x,y]=pt(...from),[u,v]=pt(...to),len=Math.hypot(u-x,v-y);
    const dx=(u-x)/len,dy=(v-y)/len;
    return path([from,to],`stroke="${c}" stroke-width="2.7"`)+
      `<path d="M${u} ${v}l${-9*dx-5*dy} ${-9*dy+5*dx}l${10*dy} ${-10*dx}Z" fill="${c}"/>`+
      label(side?[(u+x)/2-dy*side,(v+y)/2+dx*side]:[u+(15+19*Math.abs(dx))*dx-(c===colors[1]?32*t*(1-s.turn):0),v+(15+19*Math.abs(dx))*dy],txt,c);
  }
  const wall='fill="url(#ax-wall)" stroke="#adc1d5" stroke-width="1.6"';
  const [ox,oy]=pt(0,0);
  const zAxis=t>.2 ? arrow([0,0],[0,0,76],'Z',colors[2],0)+
    `<circle cx="${ox}" cy="${oy}" r="4" fill="${colors[2]}"/>` : '';
  return box(-30,0,0,20,wall)+box(160,0,190,20,wall)+
    box(0,0,160,20,'fill="none" stroke="#8fa5bb" stroke-dasharray="5 5"')+
    box(0,0,w,d,'stroke="#e6f9ff" stroke-width="2" fill="#28516a"')+
    [0.3,0.7].map(f=>path([[0,d*f],[w,d*f]],'stroke="#b2eafa" stroke-width="1.5"')).join('')+
    [.03,.97].map(f=>path([[w*f,0],[w*f,d]],'stroke="#e6f9ff" stroke-width="2"')).join('')+
    arrow([0,-13],[w,-13],'X',colors[0],18)+
    arrow([-42,0],[-42,d],'Y',colors[1],0)+
    zAxis;
}
export function axesReading(){
  return `<section class="axes-lab">${example}
    <div style="max-width:420px;margin:auto">${figure(drawing({...initial,x:1.6}))}</div>
    <p>החלון התארך מ־100 ל־160 ס״מ. העובי נשאר 20 ס״מ.</p>
    ${why}
    <p><a href="../../#/autocad/axes">השוו בין החלון לפני ההארכה ואחריה</a></p>
    <h2>הצבה בקיר אנכי</h2>
    <p>כשמסובבים את החלון, X מסתובב איתו ועדיין קובע את האורך.</p></section>`;
}
export function mountAxesLab(page){
  const root=page.querySelector('.axes-lab'), art=root.querySelector('[data-art]');
  let s={...initial}, current={...s}, animation;
  function update(animate){
    cancelAnimationFrame(animation);
    const [w,d]=dimensions(s);
    const fit=d>20?'החלון עבה מדי. החזירו את Y ל־1.':w===160?'החלון מתאים לפתח.':`נשאר רווח של ${160-w} ס״מ.`;
    const result=`אורך ${w} ס״מ, עובי ${d} ס״מ. ${fit}`;
    root.querySelector('.ax-result').textContent=result;
    art.ownerSVGElement.setAttribute('aria-label',result+(s.turn?' החלון אנכי.':' החלון אופקי.')+(s.tilt?' החץ הכחול מסמן את Z.':''));
    for(const key of Object.keys(s))for(const el of root.querySelectorAll('[data-'+key+']'))el.setAttribute('aria-pressed',+el.dataset[key]===s[key]);
    const start=performance.now(),from=current;
    function render(now){
      const f=Math.min(1,Math.max(0,(now-start)/420)),p=f*f*(3-2*f);
      current=Object.fromEntries(Object.keys(s).map(key=>[key,from[key]+(s[key]-from[key])*p]));
      art.innerHTML=drawing(current);
      if(f<1)animation=requestAnimationFrame(render);
    }
    render(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches?start:start+420);
  }
  const answers={X:'נכון. X מסתובב עם החלון ונשאר לאורכו.',Y:'בחלון הזה Y משנה את העובי. נסו שוב.',Z:'נסו שוב. Z מצביע אל מחוץ לדף. נסו שוב.'};
  root.addEventListener('click',e=>{
    const btn=e.target.closest('button');
    if(!btn)return;
    if(btn.hasAttribute('data-reset')||btn.dataset.answer){
      for(const el of root.querySelectorAll('[data-answer]'))el.setAttribute('aria-pressed',el===btn);
      root.querySelector('[data-feedback]').textContent=answers[btn.dataset.answer]||'';
      if(btn.dataset.answer)return;
      s={...initial};
    }
    for(const key of Object.keys(s))if(key in btn.dataset)s[key]=+btn.dataset[key];
    update(true);
  });
  // Keep the simple before/after comparison independent of experiments.
  root.querySelector('.ax-more').addEventListener('toggle',e=>{
    if(e.target.open)return;
    s={...initial,x:s.x===1.6?1.6:1};
    root.querySelector('[data-feedback]').textContent='';
    for(const el of root.querySelectorAll('[data-answer]'))el.setAttribute('aria-pressed','false');
    update(false);
  });
  update(false);
}

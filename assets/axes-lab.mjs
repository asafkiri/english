// All geometry starts in the window's own XY plane. Rotate the plan around
// its insertion point, then tilt the view to make the perpendicular Z visible.
const initial = {x:1,y:1,turn:0,tilt:0};
const colors=['#ff998b','#65e2b2','#8ccaff'];
export const dimensions = ({x,y}) => [100*x,20*y];
const options = (key,label,items) => `<div class="ax-row" role="group" aria-label="${label}"><strong>${label}</strong><div>${items.map(([v,t])=>`<button type="button" data-${key}="${v}" aria-pressed="${initial[key]===v}">${t}</button>`).join('')}</div></div>`;
export function axesLab(){
  return `<section class="card axes-lab" aria-label="ניסוי בצירי החלון">
    <h2>מה משנה כל ציר?</h2>
    <p>דמיינו את תוכנית הדירה מונחת על שולחן. במבט הרגיל מלמעלה, הכיוון החיובי של <bdi>X</bdi> הוא ימינה ושל <bdi>Y</bdi> למעלה בדף. <bdi>Z</bdi> עולה מהדף אליכם. עברו למבט אלכסוני כדי לראות אותו.</p>
    <p>החלון המוכן <bdi dir="ltr">win 100</bdi> באורך 100 ס״מ ובעובי 20 ס״מ. נסו להתאים אותו לפתח של <strong>160 ס״מ</strong>. החצים מסמנים את הצירים של החלון עצמו.</p>
    <div class="ax-grid"><div class="ax-figure">
      <svg viewBox="0 0 400 274" direction="ltr" role="img" aria-label="צירי החלון ופתח בקיר">
        <defs><pattern id="ax-wall" patternUnits="userSpaceOnUse" width="8" height="8"><path d="M0 8L8 0" stroke="#62809a"/></pattern></defs>
        <g data-art></g>
      </svg>
      <div class="ax-key"><span>X · אורך</span><span>Y · עובי</span><span>Z · גובה</span></div>
    </div><div class="ax-controls"><p>ב־<bdi>Scale</bdi> בוחרים פי כמה לשנות כל מידה. <strong>מקדם 1 שומר על המידה המקורית.</strong></p>
      ${options('tilt','מבט',[[0,'מלמעלה'],[1,'אלכסוני']])}
      ${options('x','Scale X',[[0.5,'0.5'],[1,'1'],[1.2,'1.2'],[1.6,'1.6']])}
      ${options('y','Scale Y',[[1,'1'],[1.6,'1.6']])}
      ${options('turn','כיוון הקיר',[[0,'אופקי'],[1,'אנכי']])}
      <button type="button" data-reset>איפוס</button>
    </div></div>
    <div class="ax-result" role="status" aria-atomic="true"></div>
    <p><strong>ומה מקלידים ב־Z?</strong> בתוכנית השטוחה כל קווי החלון נמצאים באותו מישור. אם מתבקשים להזין <bdi>Scale Z</bdi>, משאירים <bdi>1</bdi>. גובה החלון במציאות אינו מסומן באיור הזה.</p>
    <details><summary>למה לפעמים גם העובי גדל?</summary><p>כשמופיע <code dir="ltr">&lt;use X scale factor&gt;</code>, לחיצה על Enter בלבד מעתיקה את המקדם של X גם ל־Y. נסו לבחור <bdi>1.6</bdi> בשניהם. כדי להחזיר את העובי המקורי, הקלידו <bdi>1</bdi> ב־Y. כל מידה כפול 1 נשארת כפי שהייתה.</p></details>
    <div class="ax-quiz"><strong>בדיקה עצמית</strong><p>סובבנו את החלון לקיר אנכי. באיזה שדה משנים עכשיו את האורך שלו?</p>
      <div role="group" aria-label="בחירת ציר">${['X','Y','Z'].map(a=>`<button type="button" data-answer="${a}" aria-pressed="false">Scale ${a}</button>`).join('')}</div>
      <p role="status" data-feedback></p><p class="ax-paper">התשובה היא Scale X. הציר הזה נשאר לאורך החלון גם אחרי הסיבוב.</p>
    </div>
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
      label(side?[(u+x)/2-dy*side,(v+y)/2+dx*side]:[u+(15+22*Math.abs(dx))*dx-(c===colors[1]?38*t*(1-s.turn):0),v+(15+22*Math.abs(dx))*dy],txt,c);
  }
  const wall='fill="url(#ax-wall)" stroke="#adc1d5" stroke-width="1.6"';
  const [ox,oy]=pt(0,0);
  return box(-30,0,0,20,wall)+box(160,0,190,20,wall)+
    box(0,0,160,20,'fill="none" stroke="#8fa5bb" stroke-dasharray="5 5"')+
    box(0,0,w,d,'stroke="#e6f9ff" stroke-width="2" fill="#28516a"')+
    [0.3,0.7].map(f=>path([[0,d*f],[w,d*f]],'stroke="#b2eafa" stroke-width="1.5"')).join('')+
    [.03,.97].map(f=>path([[w*f,0],[w*f,d]],'stroke="#e6f9ff" stroke-width="2"')).join('')+
    arrow([0,-13],[w,-13],'X · '+Math.round(w),colors[0],18+18*s.turn)+
    arrow([-42,0],[-42,d],'Y · '+Math.round(d),colors[1],0)+
    (t>.2?arrow([0,0],[0,0,76],'Z',colors[2],0):label([ox-17+58*s.turn,oy+20],'Z',colors[2]))+
    `<circle cx="${ox}" cy="${oy}" r="7" fill="#142638" stroke="${colors[2]}" stroke-width="2"/><circle cx="${ox}" cy="${oy}" r="2.7" fill="${colors[2]}"/>`;
}
export function axesReading(){
  return `<section><h2>הצירים של החלון מסתובבים איתו</h2>
    <p>במבט הרגיל מלמעלה ציר X של השרטוט פונה ימינה, Y למעלה בדף ו־Z יוצא מהדף אלינו. לחלון יש גם צירים משלו. בחלון הזה X עובר לאורכו ו־Y עובר בעובי הקיר. גם כשהחלון אנכי משנים את אורכו בעזרת Scale X.</p>
    <figure class="ax-figure" style="max-width:440px;margin:auto"><svg viewBox="0 0 400 274" direction="ltr" role="img" aria-label="חלון במבט אלכסוני. אורכו 160 ס״מ בציר X, עוביו 20 ס״מ בציר Y וציר Z ניצב לתוכנית"><defs><pattern id="ax-wall" patternUnits="userSpaceOnUse" width="8" height="8"><path d="M0 8L8 0" stroke="#62809a"/></pattern></defs>${drawing({x:1.6,y:1,turn:1,tilt:1})}</svg></figure>
    <p>המידות באיור בסנטימטרים. מקדם 1 שומר על המידה המקורית גם כשלא יודעים מהי. <a href="../../#/autocad/axes">נסו לשנות את המקדמים ולסובב את החלון</a>.</p></section>`;
}
export function mountAxesLab(page){
  const root=page.querySelector('.axes-lab'), art=root.querySelector('[data-art]');
  let s={...initial}, current={...s}, animation;
  function update(animate){
    cancelAnimationFrame(animation);
    const [w,d]=dimensions(s);
    const direction=s.turn?'בקיר האנכי ציר X של החלון פונה למטה וציר Y פונה ימינה. הצירים של השרטוט נשארו במקומם.':'בחלון האופקי ציר X פונה ימינה וציר Y פונה למעלה בתוכנית.';
    const fit=w<160?`חסרים עוד ${160-w} ס״מ לאורך הפתח.`:d>20?'האורך מתאים, אבל החלון בולט מעבר לעובי הקיר. החזירו את Y ל־1.':'החלון מתאים בדיוק לפתח. החליפו את כיוון הקיר ועקבו אחרי X.';
    root.querySelector('.ax-result').innerHTML=`<div><span>אורך <bdi dir="ltr">100 × ${s.x} = ${w}</bdi> ס״מ</span><span>עובי <bdi dir="ltr">20 × ${s.y} = ${d}</bdi> ס״מ</span></div><p>${fit}</p><p>${direction} ${s.tilt?'החץ הכחול מראה את הכיוון שניצב לתוכנית.':'הנקודה בעיגול מסמנת את Z שיוצא מהמסך אלינו.'}</p>`;
    art.ownerSVGElement.setAttribute('aria-label',`חלון באורך ${w} ובעובי ${d} ס״מ. ${direction} ${fit}`);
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
  const answers={X:'נכון. הציר המקומי X הסתובב יחד עם החלון ולכן הוא עדיין עובר לאורכו.',Y:'נסו שוב. בקיר האנכי Y של השרטוט פונה למעלה, אבל Y של החלון הזה עובר לרוחב הקיר ומשנה את העובי.',Z:'נסו שוב. Z ניצב לתוכנית. עברו למבט אלכסוני כדי לראות אותו.'};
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
  update(false);
}

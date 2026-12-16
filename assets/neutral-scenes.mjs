// Teaching diagrams use the same numerical results as the worked exam card.
// Trigonometry below only places those values on the drawing; it does not
// replace or independently solve the source exercise.
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;');
const finite = value => {
  const n=Number(value);
  if (!Number.isFinite(n)) throw new TypeError('A diagram value is missing');
  return n;
};
const point = (x=0,y=0) => ({x,y});
const plus = (a,b) => point(a.x+b.x,a.y+b.y);
const minus = (a,b) => point(a.x-b.x,a.y-b.y);
const polar = value => {
  const r=finite(value.r),a=finite(value.a);
  return {r,a,x:r*Math.cos(a*Math.PI/180),y:r*Math.sin(a*Math.PI/180)};
};
const fixed = (value,places=2) => {
  const rounded=Number(finite(value).toFixed(places));
  return String(Object.is(rounded,-0)?0:rounded).replace('-','−');
};
const number = value => `<bdi dir="ltr">${escape(value)}</bdi>`;
const phaseNames=['L₁','L₂','L₃'];
const currentNames=['I₁','I₂','I₃'];
const phaseLetters=['U₁','U₂','U₃'];
const degrees = p => `${fixed(p.r)} ∠ ${fixed(p.a)}°`;

/** Pure geometry/state, also used by the accessible SVG renderer. */
export function sceneModel(scene) {
  const {type,stage,data}=scene;
  if (type==='currents') {
    if (data.currents.length!==3) throw new TypeError('Three phase currents are required');
    const currents=data.currents.map(polar);
    let end=point();
    const vectors=currents.map((v,index)=>{
      const from=end;
      end=plus(from,v);
      return {...v,index,from,to:end};
    });
    const total=polar(data.total);
    const counts={branches:3,sum1:1,sum2:2,sum3:3,result:3,reverse:3};
    if (!(stage in counts)) throw new TypeError('Unknown current-diagram stage');
    return {type,stage,vectors,sum:end,total,visibleCount:counts[stage],reverse:stage==='reverse'};
  }
  if (type==='neutral') {
    if (data.phases.length!==3) throw new TypeError('Three phase voltages are required');
    const phases=data.phases.map(polar),neutral=polar(data.neutral),source=point();
    const joined=stage==='connected',known=['floating','load'].includes(stage);
    if (!['connected','cut','floating','load'].includes(stage)) throw new TypeError('Unknown neutral-diagram stage');
    const index=data.loadIndex??0;
    if (![0,1,2].includes(index)) throw new TypeError('Unknown load phase');
    const vector=minus(phases[index],neutral);
    const voltage=data.loadVoltage?polar(data.loadVoltage):null;
    return {type,stage,phases,neutral,source,joined,known,
      displayNeutral:joined?source:known?point(neutral.x,neutral.y):null,
      load:{index,from:point(neutral.x,neutral.y),to:point(phases[index].x,phases[index].y),vector,voltage}};
  }
  if (type==='capacitors') {
    if (!['before','star','voltage','delta','over'].includes(stage)) throw new TypeError('Unknown capacitor-diagram stage');
    const lineVoltage=finite(data.lineVoltage),qLoad=finite(data.qLoad),qStar=finite(data.qStar),qDelta=finite(data.qDelta),p=finite(data.p);
    const connection=['voltage','delta','over'].includes(stage)?'delta':'Y';
    const qCap=stage==='before'?0:connection==='Y'?qStar:qDelta;
    return {type,stage,count:3,connection,lineVoltage,connected:stage!=='before',
      qCapKnown:['star','delta','over'].includes(stage),qNetKnown:['before','star','over'].includes(stage),
      capacitorVoltage:connection==='Y'?lineVoltage/Math.sqrt(3):lineVoltage,
      qLoad,qStar,qDelta,qCap,qNet:qLoad-qCap,p};
  }
  throw new TypeError('Unknown teaching diagram');
}

function fit(points,{x,y,width,height}) {
  const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
  const left=Math.min(...xs),right=Math.max(...xs),bottom=Math.min(...ys),top=Math.max(...ys);
  const sx=right-left||1,sy=top-bottom||1;
  const scale=Math.min(width/sx,height/sy);
  return p=>point(x+(width-sx*scale)/2+(p.x-left)*scale,
    y+(height-sy*scale)/2+(top-p.y)*scale);
}
const xy = p => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
function text(x,y,value,cls='',anchor='middle',direction='ltr') {
  // Callers choose the physical edge. SVG reverses start/end in RTL text.
  const edge=direction==='rtl' && anchor!=='middle'?(anchor==='end'?'start':'end'):anchor;
  return `<text x="${finite(x).toFixed(2)}" y="${finite(y).toFixed(2)}" class="${cls}" text-anchor="${edge}" direction="${direction}">${escape(value)}</text>`;
}
function arrow(from,to,cls='',fresh=false,dashed=false) {
  const dx=to.x-from.x,dy=to.y-from.y,length=Math.hypot(dx,dy);
  if (length<.4) return '';
  const ux=dx/length,uy=dy/length,head=Math.min(8,length*.24),half=head*.47;
  const a=point(to.x-head*ux+half*uy,to.y-head*uy-half*ux);
  const b=point(to.x-head*ux-half*uy,to.y-head*uy+half*ux);
  return `<g class="ns-vector ${cls}${dashed?' ns-ghost':''}">
    <path d="M${xy(from)}L${xy(to)}" pathLength="1"${fresh?' data-ns-new':''}/>
    <path class="ns-head" d="M${xy(to)}L${xy(a)}L${xy(b)}Z"/>
  </g>`;
}
function dot(p,label,cls='',dx=0,dy=-10,anchor='middle') {
  return `<g class="ns-point ${cls}"><circle cx="${p.x}" cy="${p.y}" r="3.4"/>${text(p.x+dx,p.y+dy,label,'',anchor)}</g>`;
}
const frame = (height,label,body) => `<svg class="ns-canvas" role="img" aria-label="${escape(label)}" viewBox="0 0 360 ${height}">
  <title>${escape(label)}</title>${body}</svg>`;
const caption = (value,explain) => `<figcaption><div class="ns-value">${value}</div><p>${explain}</p></figcaption>`;
const heading = title => `<div class="ns-heading">${title}</div>`;

function currentScene(m) {
  const origin=point(),reverse=point(-m.sum.x,-m.sum.y);
  const locations=[origin,reverse,m.sum,...m.vectors.flatMap(v=>[v,v.to])];
  const map=fit(locations,{x:45,y:28,width:265,height:165});
  const zero=map(origin),end=map(m.sum);
  let drawing=`<g class="ns-axes"><path d="M24 ${zero.y}H336M${zero.x} 15V211"/>
    ${text(337,zero.y-7,'Re','', 'end')}${text(zero.x+9,15,'Im','','start')}</g>`;
  const branch=m.stage==='branches';
  const final=['result','reverse'].includes(m.stage);
  for (const v of m.vectors.slice(0,m.visibleCount)) {
    const from=map(branch?origin:v.from),to=map(branch?v:v.to);
    const newest=!final && v.index===m.visibleCount-1;
    const cls=`ns-i${v.index+1}${final?' ns-quiet':''}`;
    if (!branch && newest && v.index>0) {
      drawing+=arrow(zero,map(v),`ns-i${v.index+1}`,false,true);
    }
    drawing+=arrow(from,to,cls,newest);
    const dx=to.x-from.x,dy=to.y-from.y,length=Math.hypot(dx,dy)||1;
    const sign=v.index===1?-1:1;
    const lx=(from.x+to.x)/2-sign*dy/length*12;
    const ly=(from.y+to.y)/2+sign*dx/length*12;
    drawing+=text(lx,ly,currentNames[v.index],`ns-i${v.index+1} ns-vector-label`);
  }
  drawing+=dot(zero,'0','',-8,15,'end');
  if (final) {
    drawing+=arrow(zero,end,'ns-result',!m.reverse,m.reverse);
    drawing+=dot(end,'Iₙ','ns-result',9,14,'start');
    if (m.reverse) {
      const opposite=map(reverse);
      drawing+=arrow(zero,opposite,'ns-reverse',true);
      drawing+=dot(opposite,'−Iₙ','ns-reverse',9,-7,'start');
    }
  }
  const comments={
    branches:'לכל זרם גודל וכיוון משלו. שלושת החצים מתחילים באותה נקודת ייחוס.',
    sum1:'מתחילים בזרם הראשון. הקצה שלו יהיה נקודת ההתחלה של החץ הבא.',
    sum2:'מצמידים את תחילת I₂ לקצה I₁. מזיזים את החץ בלי לשנות את אורכו או את כיוונו.',
    sum3:'מצמידים גם את I₃. הקצה האחרון הוא קצה הסכום של שלושת הזרמים.',
    result:'החץ מתחילת המסלול לקצה האחרון הוא זרם האפס בכיוון החזרה למקור.',
    reverse:'היפוך כיוון הייחוס מסובב את החץ ב־180°. גודל הזרם נשאר זהה.'
  };
  const active=m.vectors[Math.max(0,m.visibleCount-1)];
  const value=final?`${m.reverse?'−Iₙ':'Iₙ'} = ${degrees(m.reverse?{r:m.total.r,a:m.total.a+180}:m.total)} A`:
    branch?'I₁ + I₂ + I₃':`${currentNames[active.index]} = ${degrees(active)} A`;
  return heading('מחברים את זרמי הפאזות')+frame(221,comments[m.stage],drawing)+caption(number(value),escape(comments[m.stage]));
}

function neutralCircuit(m) {
  // A circuit sketch and a voltage map are intentionally separate: only
  // electrical potential changes, not the physical position of a conductor.
  const y=71,xs=[157,235,313],neutralX=124;
  let s=`<g class="ns-circuit"><path d="M43 48V71H84M102 71H327"/>
    <circle cx="43" cy="44" r="4"/>
    <path d="M43 71V85m-12 0h24m-8 5H35m4 5h8"/>
    ${text(43,34,'N₁')}${text(43,112,'0 V','ns-small')}
    ${text(neutralX,92,'N₂')}`;
  for (let i=0;i<3;i++) {
    const active=m.stage==='load' && i===m.load.index;
    s+=`<g class="ns-i${i+1}${active?' ns-emphasis':''}">
      <path d="M${xs[i]} 19V28m0 27v16"/>
      <rect x="${xs[i]-8}" y="28" width="16" height="27" rx="2"/>
      ${text(xs[i],13,phaseNames[i])}${text(xs[i]+14,47,'Z'+['₁','₂','₃'][i],'ns-small','start')}
      <circle cx="${xs[i]}" cy="${y}" r="2.5"/>
    </g>`;
  }
  if (m.joined) s+='<path class="ns-neutral-link" d="M84 71H102" pathLength="1" data-ns-new/>';
  else s+='<path class="ns-cut" d="M84 71l18 -13m-11 9 8 8m-8 0 8-8"/>';
  s+=text(92,106,m.joined?'אפס מחובר':'נתק באפס','ns-small', 'middle','rtl');
  return s+'</g>';
}

function neutralScene(m) {
  const map=fit([m.source,m.neutral,...m.phases],{x:67,y:139,width:226,height:111});
  const zero=map(m.source),nodes=m.phases.map(map);
  let drawing=neutralCircuit(m);
  drawing+=`<path class="ns-separator" d="M18 120H342"/>${text(340,137,'מפת מתחים','ns-small','end','rtl')}`;
  drawing+=`<path class="ns-reference-triangle" d="M${nodes.map(xy).join('L')}Z"/>`;
  for(let i=0;i<3;i++) {
    drawing+=arrow(zero,nodes[i],`ns-i${i+1} ns-quiet`);
    const p=nodes[i],dx=p.x-zero.x,dy=p.y-zero.y,len=Math.hypot(dx,dy)||1;
    drawing+=text(p.x+dx/len*13,p.y+dy/len*13+4,phaseLetters[i],`ns-i${i+1}`);
  }
  drawing+=dot(zero,m.joined?'N₁ = N₂':'N₁','',-8,-8,'end');
  if(m.known) {
    const star=map(m.neutral);
    drawing+=arrow(zero,star,'ns-star',m.stage==='floating');
    drawing+=dot(star,'N₂','ns-star',-9,16,'end');
    if(m.stage==='load') {
      drawing+=arrow(map(m.load.from),map(m.load.to),'ns-load-voltage',true);
      const to=map(m.load.to),from=map(m.load.from);
      drawing+=text((from.x+to.x)/2,(from.y+to.y)/2-12,'U'+['Z₁','Z₂','Z₃'][m.load.index],'ns-load-voltage');
    }
  } else if(!m.joined) {
    drawing+=`<g class="ns-unknown"><rect x="220" y="254" width="123" height="23" rx="6"/>${text(281,270,'Uₙ = ?')}</g>`;
  }
  const values={
    connected:'Uₙ = 0 V',cut:'Iₙ = 0 A · Uₙ = ?',
    floating:`Uₙ = ${degrees(m.neutral)} V`,
    load:m.load.voltage?`U${['Z₁','Z₂','Z₃'][m.load.index]} = ${degrees(m.load.voltage)} V`:`U${['Z₁','Z₂','Z₃'][m.load.index]} = ${phaseLetters[m.load.index]} − Uₙ`
  };
  const comments={
    connected:'האפס מחבר את שתי נקודות הכוכב. במפת המתחים שתיהן באפס.',
    cut:'הדרך במוליך האפס נקטעה. מתח N₂ עדיין לא ידוע. מתחי המקור נשארים קבועים.',
    floating:'מילמן נותן את המתח של N₂ ביחס ל־N₁. המיקום במפה מייצג מתח, לא תנועה של מוליך.',
    load:'מתח העומס הוא ההפרש בין קצותיו: החץ מתחיל ב־N₂ ומסתיים במתח הפאזה.'
  };
  return heading('נתק באפס ומתח נקודת הכוכב')+frame(282,comments[m.stage],drawing)+caption(number(values[m.stage]),escape(comments[m.stage]));
}

function capacitor(from,to,index,active=false,muted=false) {
  const middle=point((from.x+to.x)/2,(from.y+to.y)/2);
  const dx=to.x-from.x,dy=to.y-from.y,length=Math.hypot(dx,dy),ux=dx/length,uy=dy/length;
  const along=d=>point(middle.x+d*ux,middle.y+d*uy);
  const plate=(center,side)=>point(center.x-side*uy,center.y+side*ux);
  const left=along(-4),right=along(4);
  const labelOffset=active?25:20;
  const labelPoint=point(middle.x-uy*labelOffset,middle.y+ux*labelOffset);
  return `<g class="ns-capacitor ${active?'ns-selected-cap':''}${muted?' ns-quiet':''}" data-capacitor="${index+1}">
    <path d="M${xy(from)}L${xy(left)}M${xy(right)}L${xy(to)}"/>
    <path class="ns-plates" d="M${xy(plate(left,-10))}L${xy(plate(left,10))}M${xy(plate(right,-10))}L${xy(plate(right,10))}"/>
    ${text(labelPoint.x,labelPoint.y,'C'+['₁','₂','₃'][index],'ns-small')}
  </g>`;
}

function capacitorScene(m) {
  if(m.stage==='before') {
    const source=`<g class="ns-circuit">
      <rect x="24" y="44" width="76" height="59" rx="8"/>
      ${text(62,80,'רשת','','middle','rtl')}
      <path d="M170 48V107"/>
      ${[0,1,2].map(i=>`<g class="ns-i${i+1}"><path d="M170 ${48+i*29}H235"/>
        <rect x="235" y="${37+i*29}" width="64" height="22" rx="3"/>
        ${text(267,53+i*29,'Z'+['₁','₂','₃'][i])}</g>`).join('')}
      </g>`;
    const explain='לפני חיבור הקבלים, הרשת מספקת את כל ההספק התגובתי של שלושת העומסים.';
    const drawing=source+arrow(point(102,75),point(168,75),'ns-q-load',true)+
      text(180,146,'ההספק התגובתי של העומסים','ns-small','middle','rtl')+
      arrow(point(45,183),point(315,183),'ns-q-load',true)+text(45,207,'0','ns-small')+
      text(221,207,`${fixed(m.qLoad)} kvar`,'ns-q-load');
    return heading('לפני חיבור הקבלים')+frame(218,explain,drawing)+caption(number(`Q = ${fixed(m.qLoad)} kvar`),explain);
  }
  const nodes=[point(63,43),point(296,43),point(179,150)],star=point(179,85);
  let drawing='';
  for(let i=0;i<3;i++) {
    const next=(i+1)%3;
    drawing+=capacitor(nodes[i],m.connection==='Y'?star:nodes[next],i,i===0,m.stage==='before');
  }
  for(let i=0;i<3;i++) drawing+=dot(nodes[i],phaseNames[i],`ns-i${i+1}`,i===2?15:0,i===2?5:-27,i===2?'start':'middle');
  if(m.connection==='Y') drawing+=dot(star,'N','',12,13,'start');
  const to=m.connection==='Y'?star:nodes[1];
  const offset=m.connection==='Y'?point(7,-17):point(0,-18);
  drawing+=arrow(plus(nodes[0],offset),plus(to,offset),'ns-cap-voltage',true);
  const connection=m.connection==='Y'?'כוכב Y':'משולש Δ';
  drawing+=text(336,77,connection,'ns-small','end','rtl');
  drawing+=text(336,96,'אותם 3 קבלים','ns-small','end','rtl');
  if(m.stage==='voltage') {
    drawing+=text(180,184,'U(C₁, Y) = Uline / √3','ns-small');
    drawing+=text(180,207,'U(C₁, Δ) = Uline','ns-cap-voltage');
    const explain='אותו קבל ואותו קיבול. בחיבור משולש הוא נמצא בין שתי פאזות ומקבל מתח בין פאזות.';
    return heading('מכוכב למשולש — המתח על קבל אחד')+
      frame(223,explain,drawing)+caption(number(`U(C₁) = ${fixed(m.capacitorVoltage)} V`),explain);
  }
  drawing+=`<path class="ns-separator" d="M18 173H342"/>`;
  if(m.stage==='delta') {
    const start=40,span=199;
    drawing+=text(340,201,'בכוכב','ns-small','end','rtl')+
      text(340,248,'במשולש','ns-small','end','rtl')+
      arrow(point(start,207),point(start+span*m.qStar/m.qDelta,207),'ns-q-load')+
      arrow(point(start,250),point(start+span,250),'ns-q-cap',true)+
      text(96,195,`${fixed(m.qStar)} kvar`,'ns-q-load ns-small')+
      text(139,239,`${fixed(m.qDelta)} kvar`,'ns-q-cap ns-small');
    const explain='אותו קיבול ואותו תדר. המתח על כל קבל גדל פי √3, ולכן הסוללה מספקת פי 3 הספק תגובתי.';
    return heading('אותם קבלים — פי שלושה הספק תגובתי')+
      frame(266,explain,drawing)+caption(number(`Q(C, Δ) = 3 · Q(C, Y) ≈ ${fixed(m.qDelta)} kvar`),explain);
  }
  // The second row shows a signed vector subtraction, not a stack of
  // positive magnitudes. Crossing the zero line therefore means leading Q.
  const left=Math.min(0,m.qLoad-m.qDelta),right=Math.max(m.qLoad,0);
  const map=x=>43+190*(x-left)/(right-left||1);
  const zero=map(0),load=map(m.qLoad),net=map(m.qNet);
  drawing+=`<path class="ns-q-axis" d="M${zero} 187V266"/>
    ${text(zero,282,'0','ns-small')}
    ${text(340,208,'עומסים','ns-small','end','rtl')}
    ${text(340,255,'אחרי הפיצוי','ns-small','end','rtl')}`;
  drawing+=arrow(point(zero,204),point(load,204),'ns-q-load');
  drawing+=text((zero+load)/2,198,`${fixed(m.qLoad)} kvar`,'ns-q-load ns-small');
  drawing+=arrow(point(load,225),point(net,225),'ns-q-cap',true);
  drawing+=arrow(point(zero,251),point(net,251),`ns-q-net${m.qNet<0?' ns-leading':''}`,true);
  drawing+=text((load+net)/2,219,`−${fixed(m.qCap)} kvar`,'ns-q-cap ns-small');
  drawing+=text(net,266,`${fixed(m.qNet)} kvar`,m.qNet<0?'ns-leading ns-small':'ns-q-net ns-small');
  const descriptions={
    star:'בכוכב כל קבל מקבל מתח פאזה. Q של הקבלים מקטין את Q שהרשת מספקת.',
    over:'הקבלים מספקים יותר Q מהעומסים. התוצאה עוברת את האפס, ולכן המקדם מקדים.'
  };
  const sign=m.qNet<0?' < 0':m.qNet>0?' > 0':' = 0';
  const value=m.stage==='over'?number(`Q = ${fixed(m.qNet)} kvar${sign}`):
    number(`U(C₁) = ${m.connection==='Y'?fixed(m.lineVoltage)+' / √3':fixed(m.lineVoltage)} = ${fixed(m.capacitorVoltage)} V`);
  return heading('אותם קבלים — חיבור אחר')+frame(288,descriptions[m.stage],drawing)+caption(value,escape(descriptions[m.stage]));
}

/** Inner markup: createNeutralScene owns the single persistent figure. */
export function sceneMarkup(scene) {
  const model=sceneModel(scene);
  return model.type==='currents'?currentScene(model):model.type==='neutral'?neutralScene(model):capacitorScene(model);
}

export function createNeutralScene() {
  const figure=document.createElement('figure');
  figure.className='nt-scene';
  return figure;
}

export function finishNeutralScene(figure) {
  figure.classList.remove('ns-enter');
}

export function updateNeutralScene(figure,scene,{animate=true}={}) {
  finishNeutralScene(figure);
  const signature=JSON.stringify(scene);
  if(figure.dataset.sceneSignature!==signature) {
    figure.innerHTML=sceneMarkup(scene);
    figure.dataset.sceneSignature=signature;
    figure.dataset.scene=scene.type;
    figure.dataset.stage=scene.stage;
    if(animate && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) figure.classList.add('ns-enter');
  }
  return figure;
}

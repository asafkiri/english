import {borrow} from './energy-visuals.mjs?v=pf5';

const ink='var(--text)',grey='var(--muted)',blue='var(--blue)',green='var(--teal)',red='var(--bad)',gold='var(--amber)',purple='var(--purple)';
const svg=(h,alt,body)=>`<svg class="en-drawing" viewBox="0 0 330 ${h}" role="img" aria-label="${alt}">${body}</svg>`;
const t=(x,y,s,c=ink,n=16)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" style="fill:${c};font-size:${n}px">${s}</text>`;
const p=(d,c=grey,w=2,mode='')=>`<path d="${d}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" fill="none" ${mode==='dash'?'stroke-dasharray="5 5"':mode==='draw'?'class="en-line" pathLength="1"':''}/>`;
const l=(d,c=green,w=4)=>p(d,c,w,'draw');
const dot=(x,y,c=green,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const rect=(x,y,w,h,c,a=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}" opacity="${a}"/>`;
const wireCap=(x,y,c)=>p(`M${x} ${y}v22m-13 0h26m-26 7h26m-13 0v18`,c,3);
const arrow=(x,y,dy,c)=>l(`M${x} ${y}v${dy}`,c)+p(`M${x-6} ${y+dy-Math.sign(dy)*8}l6 ${Math.sign(dy)*8}l6 ${-Math.sign(dy)*8}`,c,3);

// Pixel coordinates in the original 1201px photograph and in a 960px-wide
// reference view of the 2023 scan. The question-only viewer stays unmarked.
const zones={
 mainScan:[40,208,483,55,[[75,218,210,36]],'המיקום בלוח הראשי'],
 pfScan:[509,204,274,117,[[539,221,165,35],[540,277,163,32]],'מקדמי ההספק לפני ואחרי'],
 endScan:[413,549,626,68,[[820,565,148,37],[468,565,143,37]],'מתח ההתחלה ומתח הסיום'],
 time:[105,552,360,62,[[168,572,124,34]],'חמש דקות'],
 ohm:[636,358,301,60,[[686,370,165,36]],'נגד פריקה מופעי'],
 deltaScan:[291,307,510,62,[[465,321,97,37]],'שלושה קבלים במשולש'],
 delta:[240,415,406,57,[[294,425,133,34]],'מתח הזינה'],
 frequency:[813,463,269,56,[[899,472,145,36]],'תדר הרשת'],
 excess:[460,748,585,55,[[742,757,216,35]],'עודף הספק קיבולי'],
 netScan:[164,110,484,51,[[187,119,99,33],[458,118,184,34]],'ההספק שנותר אחרי החיבור'],
 angle:[580,81,367,35,[[770,87,93,26]],'מקדם ההספק המפגר'],
 net:[726,75,229,80,[[833,118,108,29]],'הספק הסוללה המקורית'],
 restore:[169,198,446,51,[[247,206,259,30]],'לפני החיבור'],
 polar:[415,231,392,44,[[451,240,160,30]],'נדרש ההספק המדומה המקורי'],
 nameScan:[174,303,477,39,[[223,307,68,27]],'המתח הנקוב של הסוללה החלופית'],
 rated:[290,46,377,43,[[312,54,66,28]],'מתח העבודה במפעל'],
 feeder:[410,338,545,48,[[536,344,176,32]],'המפסק הראשי של המפעל'],
 choice1:[278,594,373,41,[[369,600,56,28]],'הדרגה המתאימה לפני הקיזוז'],
 choice2:[278,594,373,41,[[306,600,55,28]],'הדרגה המתאימה אחרי הקיזוז'],
 branch:[23,81,255,36,[[118,87,57,25]],'המתח הנקוב של הסוללה המקורית'],
 fuse:[634,561,238,39,[[755,566,56,27]],'הדרגה למבטח הקבל']
};
const anchors={'1a':'mainScan','1ctrl':'mainScan','1b':'endScan','1q':'deltaScan','1c':'pfScan','1d':'excess',
 '2a':'netScan','2b':'restore','2c':'polar','2d':'nameScan','2e':'feeder','2f':'branch'};
export function scan(image,chapter,view){
  const [x,y,w,h,marks,description]=zones[view]||zones[anchors[chapter.key]];
  const width=chapter.number===1?1201:960;
  const height=width*+image.getAttribute('height')/+image.getAttribute('width');
  return `<div class="nt-scan"><svg viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="בשאלת המקור · ${description}"><image href="${image.src}" width="${width}" height="${height}"/>${marks.map(a=>rect(...a,'#ffd236',.43)).join('')}</svg></div>`;
}

function placement(view){
  const x={each:288,group:192,central:96}[view];
  const body=p('M12 48H288')+l(`M12 48H${x}`,green,6)
    +[96,192,288].map((u,i)=>t(u,26,['לוח ראשי','לוח משנה','מנוע'][i],u===x?green:ink)+dot(u,48,u<=x?green:grey)).join('')
    +t(23,26,'רשת')+wireCap(x,48,blue)+t(x,116,'קבל',blue)
    +(x===288?'':p('M288 48V75M244 48V75')+dot(244,48,grey)+t(288,93,'M₂',grey)+t(244,93,'M₁',grey));
  return svg(152,'הקו העבה מסתיים בנקודת החיבור של הסוללה',body+t(165,145,'הקו העבה נושא פחות זרם',green));
}

function controller(n){
  let s=t(171,25,'בקר',purple)+p('M119 6H223V36H119Z',purple)+p('M8 79H320',ink,3)
    +t(30,64,'רשת')+t(291,64,'עומס')+p('M49 79a12 12 0 1 0 24 0a12 12 0 1 0 -24 0',blue)
    +p('M61 67V21H119M105 79V49H140V36',blue,2,'dash')+t(77,15,'I',blue)+t(115,64,'U',blue)
    +dot(105,79,blue)+t(57,123,'משנה זרם',blue,15);
  for(let k=0;k<3;k++){
    const x=138+k*66,on=k<n,c=on?green:grey;
    s+=dot(x,79,ink)+p(`M${x} 79V95`,ink)+dot(x,95,c,3)+dot(x,113,c,3)
      +p(`M${x} 113l${on?0:14} -18`,c,3)+wireCap(x,113,c)
      +p(`M${177+14*k} 36V${45+k*9}H${x-13}V104h10`,on?purple:grey,1.6,'dash')
      +t(x,179,on?'מחובר':'פתוח',c,14);
  }
  return svg(188,'איור עקרוני של משנה זרם, בקר ומגענים. דרגות מחוברות '+n,s);
}

function rc(d,view){
  const {start,end,seconds,R,C}=d;
  if(view==='rc'||view==='ohm')return svg(144,'קבל ונגד מחוברים במקביל אחרי ניתוק המקור',
    p('M31 33H55M85 33H251V58M104 33V49M104 96V115H251V86',ink,2.5)+p('M55 33L80 12',red,3)+dot(55,33,red)+dot(85,33,red)+
    wireCap(104,49,blue)+p('M239 58H263V86H239Z',green,3)+
    l('M106 33H251V55',green)+arrow(251,88,26,green)+l('M250 115H105',green)+
    t(35,60,'ניתוק',red,14)+t(72,80,'C',blue,20)+t(291,79,'R',green,20)+t(164,81,'פריקה',green)+t(165,139,view==='ohm'?R+' Ω':'ענף אחד'));
  const pos=v=>`${34+v/seconds*261} ${134-102*Math.exp(-v/(R*C))}`;
  const at=view==='rule'?60:seconds;
  const [x,y]=pos(at).split(' ').map(Number);
  let s=p('M34 24V134H305',grey)+t(32,16,'U (V)',blue,14)+t(305,155,'t (s)',ink,13)+
    p('M35 32H295',grey,1,'dash')+t(77,27,start+' V',blue,14)+
    p('M35 125H295',gold,1,'dash')+t(61,119,end+' V',gold,14);
  const path=(dur)=>Array.from({length:51},(_,i)=>(i?'L':'M')+pos(i*dur/50)).join('');
  if(view==='rule')s+=p(path(seconds),grey,2,'dash')+t(190,65,'דקה אחת',red)+t(270,151,seconds,grey,14);
  const color=view==='rule'?red:green;
  s+=l(path(at),color,3.5)+p(`M${x} 134V${y}`,color,2,'dash')+dot(x,y,color,5)+t(at===60?x:270,151,at,color,14);
  if(view==='log'||view==='isolate')s+=arrow(290,33,82,gold)+t(208,64,view==='log'?'Uc / U₀ < 1':'ln < 0',gold);
  if(view==='cap')s+=t(210,62,'C = '+(C*1000).toFixed(4)+' mF',green);
  return svg(162,'דעיכת מתח הקבל בזמן. הנקודה מסמנת '+at+' שניות',s);
}

function connection(d,view){
  const star=view==='star',center=[161,101],pts=[[161,18],[77,162],[245,162]];
  let s=t(198,20,'L1')+t(49,168,'L2')+t(274,168,'L3');
  for(const [k,[x,y]] of pts.entries()){
    const [X,Y]=star?center:pts[(k+1)%3],len=Math.hypot(X-x,Y-y);
    const rot=Math.atan2(Y-y,X-x)*180/Math.PI;
    const c=k===0||view==='three'||view==='sum'?green:grey;
    s+=`<g transform="translate(${x},${y}) rotate(${rot})">`+
      p(`M0 0H${len/2-5}M${len/2+5} 0H${len}`,c,2)+
      p(`M${len/2-5} -14v28M${len/2+5} -14v28`,c,3.3)+'</g>'+dot(x,y,ink);
    if(view==='three'||view==='sum')s+=t([83,161,241][k],[78,198,78][k],'C'+['₁','₂','₃'][k],blue);
  }
  if(star)s+=dot(...center,blue)+t(184,106,'O',blue);
  s+=t(60,28,star?'Y':'Δ',blue,24)+t(star?78:164,star?62:114,(star?(d.U/Math.sqrt(3)).toFixed(1):d.U)+' V',green);
  return svg(view==='three'||view==='sum'?205:178,star?'בכוכב מודדים מול המרכז':'במשולש כל קבל מחובר בין שני מופעים',s);
}

function scales(view,d){
  const by={micro:['F','mF','μF'],units:['var','kvar'],va1:['kVA','VA'],va2:['kVA','VA'],branch:['kvar','var']};
  const labels=by[view],dx=labels.length===3?110:181,x0=165-(labels.length-1)*dx/2;
  return svg(85,'המרת יחידות, משמאל לימין',labels.map((u,i)=>{
    const x=x0+i*dx;
    return rect(x-35,28,70,39,blue,.1)+t(x,54,u,blue,20)+(i?
      p(`M${x-dx+38} 47H${x-39}l-7 -5m7 5l-7 5`,green,2.5)+t(x-dx/2,20,view==='units'?'÷ 1000':'× 1000',green):'');
  }).join(''));
}

function sinWave(d){
  const wave=Array.from({length:101},(_,i)=>`${i?'L':'M'}${33+i*2.64} ${79-55*Math.sin(i*Math.PI/50)}`).join('');
  return svg(169,'מחזור אחד של מתח חילופין. השיא לעומת המתח היעיל',
    p('M33 15V143M33 79H308',grey)+p('M33 40H292',green,2,'dash')+l(wave,blue,3)+
    dot(99,24,blue)+t(168,23,d.start+' V',blue)+t(251,36,d.U+' V',green)+t(165,164,'מחזור אחד',ink));
}

function powerTriangle(view,d){
  const first=!!d.pf1,dx=166,x=197,y=158;
  const q1=first?Math.tan(Math.acos(d.pf1)):(d.Q+d.qc)/d.P;
  const q2=first?Math.tan(Math.acos(d.pf2)):d.Q/d.P;
  const old=y-dx*q1,now=y-dx*q2;
  const focus1=['initial','oldAngle','oldPF','oldS','power','restore'].includes(view);
  const focus2=['angle','sine','active','complex','target','net'].includes(view);
  const both=!['angle','sine','active','complex','initial'].includes(view);
  const top=focus1?old:now,phi=Math.atan(focus1?q1:q2);
  let s=p(`M31 ${y}H${x}V${top}Z`,grey,1.6);
  if(both)s+=p(`M31 ${y}L${x} ${focus1?now:old}V${y}`,grey,1.8,'dash');
  s+=l(`M31 ${y}H${x}`,blue,view==='solveP'||view==='active'?6:3)
    +l(`M31 ${y}L${x} ${top}`,purple,view==='sine'||view==='oldS'?5:3)
    +l(`M${x} ${y}V${top}`,green,3)
    +t(114,184,first?'P':view==='angle'||view==='sine'||view==='net'||view==='restore'?'P = ?':`P = ${d.P.toFixed(2)} kW`,blue)
    +t(73,focus1?71:97,focus1?'S₁':'S₂',purple,18);
  if(both&&!focus1&&!focus2)s+=t(97,68,'S₁',grey);
  if(['initial','target','angle','sine','oldAngle','oldPF','oldS'].includes(view)){
    s+=l(`M76 158A45 45 0 0 0 ${31+45*Math.cos(phi)} ${158-45*Math.sin(phi)}`,gold,2.7)
      +t(109,149,focus1?'φ₁':'φ₂',gold);
  }
  if(both&&['difference','solveP','power','restore','net','target'].includes(view)){
    s+=arrow(215,view==='restore'?now:old,view==='restore'?old-now:now-old,gold)+t(269,(old+now)/2+5,first?'Qc':(view==='restore'?'+':'−')+d.qc,gold,18);
    s+=t(265,(y+now)/2+4,first?'Q₂':'Q₂ = '+d.Q,green);
  }else{
    const val=focus1?d.Q+d.qc:d.Q;
    s+=t(261,(top+y)/2+4,(focus1?'Q₁':'Q₂')+(first?'':' = '+val),green);
  }
  return svg(195,'משולש הספקים עם בסיס פעיל קבוע. '+(focus1?'לפני הקיזוז':'אחרי הקיזוז'),s);
}


function motor(view){
  if(view==='excess'||view==='other'){
    const over=view==='excess';
    return svg(162,over?'אחרי פיצוי יתר ההספק התגובתי שלילי':'הגדלת ההספק הפעיל בהשוואה לקיזוז ההספק ההיגבי',
      p('M25 99H300',grey)+l('M25 99H166',blue)+p('M25 99L166 22V99',grey,2,'dash')+
      arrow(166,22,over?115:51,gold)+l('M25 99L166 '+(over?137:73),purple,3)+
      (over?t(244,133,'Q < 0',gold)+t(229,30,'Q > 0',ink):l('M166 99H295',blue)+p('M25 99L295 22V99',grey,2,'dash')+t(237,120,'P גדל',blue))+
      t(90,118,'P',blue)+t(242,70,over?'פיצוי עודף':'קיזוז',gold));
  }
  if(view==='sat')return svg(174,'קרוב לרוויה תוספת קטנה בשטף דורשת תוספת גדולה של זרם מגנוט',
    p('M37 18V136H310',grey)+t(18,25,'Φ',green,19)+t(227,161,'זרם מגנוט',blue)+
    l('M37 136C74 106 101 52 141 38C180 24 243 21 302 19',green)+
    p('M37 38H141V136M37 20H277V136',grey,1.5,'dash')+dot(141,38)+dot(277,20,red,5)+
    p('M141 110H277l-9 -6m9 6l-9 6',red,3)+t(211,98,'תוספת זרם',red)+t(215,57,'רוויה',gold));
  const extra=view==='field';
  return svg(161,'חתך עקרוני במנוע השראה עם רוטור וסלילי סטטור',
    p('M86 20a60 60 0 1 1 -.1 0',grey,8)+dot(86,80,grey,32)+dot(86,80,'var(--surface)',26)+
    [0,1,2,3,4,5].map(i=>dot(86+46*Math.cos(i*Math.PI/3),80+46*Math.sin(i*Math.PI/3),extra?gold:red,9)).join('')+
    (extra?[-1,0,1].map(k=>l(`M49 ${79+k*8}q37 ${k*50} 74 0`,green,2)).join('')+p('M64 62A29 29 0 0 1 107 61l-8 -1',green,3):p('M147 80H183',red,2)+t(86,85,'רוטור',ink,14))+
    t(244,49,extra?'תדר קבוע':'מתח יתר',red,18)+t(244,84,extra?'יותר שטף':'סלילי הסטטור',gold)+
    t(244,120,extra?'Φ ∝ U / f':'סכנת חימום',extra?green:red,17));
}

function rated(d,view,atRated=false){
  const given=view==='rated'||view==='actual';
  const points=[d.U,d.Un];
  if(given)return svg(111,'הצמדת הספק לכל מתח',
    points.map((v,i)=>rect(5+165*i,10,154,96,i?purple:blue,.1)+t(82+165*i,33,i?'לוחית':'מפעל')+
    t(82+i*165,62,v+' V',i?purple:blue,19)+t(82+i*165,91,view==='rated'?(i?'Qc':'Q′c'):(i?'?':d.qc+' kvar'),i?purple:blue)).join(''));
  const max=d.rated,sel=atRated?1:0;
  return svg(154,'ההספק של אותה סוללה גדל ביחס לריבוע המתח',
    points.map((v,i)=>{
      const value=i?max:d.qc,color=i===sel?green:grey,base=i*65;
      return t(58,base+38,v+' V',color)+rect(105,base+17,211,27,grey,.13)+rect(105,base+17,211*value/max,27,color,i===sel?.9:.4)+t(196,base+65,value+' kvar',color);
    }).join(''));
}

function feeder(view,d){
  const cap=['branch','branchI','switch','fuse','cable'].includes(view);
  const on=(name)=>view===name?green:grey;
  return svg(197,'ההזנה הראשית לפני ההסתעפות ומעגל הקבל היוצא מהלוח',
    p('M16 44H313M172 44V145',grey,2)+l(cap?'M172 44V145':'M16 44H172',green,5)+dot(172,44)+
    t(27,24,'רשת')+t(102,23,'ראשי',cap?grey:green)+rect(76,32,52,24,cap?grey:green)+
    t(280,24,'מפעל')+dot(312,44,grey)+t(276,68,'עומס')+
    rect(158,66,28,21,on('fuse'))+t(218,83,'מבטח',on('fuse'))+
    rect(158,99,28,21,on('switch'))+t(224,115,'מגעון',on('switch'))+
    l('M172 122V145',on('cable'),5)+t(224,139,'מוליך',on('cable'))+
    wireCap(172,145,cap?green:grey)+t(223,172,'קבלים',cap?green:grey)+
    (cap?arrow(136,59,97,green)+t(77,105,view==='branch'?'Ic = ?':d.branch+' A',green):t(82,88,'I = ?',green,18)));
}
function amps(view,d){
  const after=view.endsWith('2');
  const item=(i,y)=>{
    const current=d['i'+i],x=19+current/d.trip1*276;
    return t(87,y-12,current+' A',i===1?purple:green)+t(193,y-12,i===1?'לפני':'אחרי')+
      rect(19,y,x-19,21,i===1?purple:green,.8)+dot(x,y+10,i===1?purple:green);
  };
  return svg(162,'שני זרמי הכניסה בהשוואה לערכי המפסקים ברשימה',item(1,32)+(after?item(2,94):'')+
    [d.trip2,d.trip1].map(n=>{
      const x=19+n/d.trip1*276;return p(`M${x} 27V129`,ink,1.8,'dash')+t(x,149,n+' A',ink,14);
    }).join('')+p('M19 128H303',grey));
}

export function drawing(view,d){
  if(['each','group','central'].includes(view))return placement(view);
  if(['meter','connect','release'].includes(view))return controller({meter:0,connect:3,release:1}[view]);
  if(['rc','time','ohm','log','isolate','cap','rule'].includes(view))return rc(d,view);
  if(['star','delta','three','sum'].includes(view))return connection(d,view);
  if(['micro','units','va1','va2','branch'].includes(view))return scales(view,d);
  if(view==='frequency')return sinWave(d);
  if(['other','excess','motor','field','sat'].includes(view))return motor(view);
  if(['rated','nameplate','verify','actual'].includes(view))return rated(d,view,view==='nameplate');
  if(['feeder','branchI','switch','fuse','cable'].includes(view))return feeder(view,d);
  if(['amps1','amps2','choice1','choice2'].includes(view))return amps(view,d);
  if(['initial','target','difference','solveP','power','angle','sine','net','restore','active','complex','oldAngle','oldPF','oldS'].includes(view))return powerTriangle(view,d);
  return '';
}

function choice(el,labels,draw){
  el.innerHTML=`<div class="en-choice">${labels.map(label=>`<button type="button">${label}</button>`).join('')}</div><div role="status"></div>`;
  const buttons=el.querySelectorAll('button'),chart=el.querySelector('[role="status"]');
  for(const [i,button] of buttons.entries())button.onclick=()=>{
    chart.innerHTML=draw(i);
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(button===b)));
  };
  buttons[0].click();
}
export function renderVisual(el,{view,data:d},{chapter,root,image,parts,setupDiagramViews,animate}){
  el.dataset.view=view;
  el.classList.toggle('en-run',animate);
  if(view==='before'||view==='after'){
    borrow(el,root.querySelector('#p2-example ~ figure[data-study-view]'),view==='before'?'initial':'compensated',setupDiagramViews,animate);
    el.insertAdjacentHTML('afterbegin','<small class="en-ref">דוגמת הכנה מהסיכום · המספרים להמחשה בלבד</small>');
  }else if(view==='compare'){
    const figure=parts['א'].node.closest('.worked-example').querySelector('figure[data-study-view]');
    borrow(el,figure,'before',setupDiagramViews,animate);
  }else if(view==='polar'){
    const out=document.createElement('div');
    out.className='pf-display';
    out.dir='ltr';
    const [input,answer]=d.conversion;
    const [size,angle]=answer.split('∠');
    const label=document.createElement('strong');
    label.textContent=size;
    out.append(input,document.createElement('br'),label,' ∠ '+angle);
    el.append(out);
  }else if(view==='release')choice(el,['עומס קטן','עומס גדול'],i=>controller(i?3:1));
  else if(view==='verify')choice(el,[d.U+' V',d.Un+' V'],i=>rated(d,view,!!i));
  else el.innerHTML=drawing(view,d);
  const direct=!el.children.length||['time','ohm','delta','frequency','angle','choice1','choice2','net','fuse','excess','branch','feeder'].includes(view);
  const detail=scan(image,chapter,view);
  if(direct)el.insertAdjacentHTML('afterbegin',detail);
  else el.insertAdjacentHTML('beforeend',`<details class="nt-source"><summary>סימון בשאלת המקור</summary>${detail}</details>`);
}

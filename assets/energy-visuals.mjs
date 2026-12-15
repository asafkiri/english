// Coordinates are in the bank scans scaled to 970 units in width.
// A is BELOW the N tap. The break never opens the branch to the loads.
const teal='var(--teal)',blue='var(--blue)',red='var(--bad)',gray='var(--muted)',ink='var(--text)';
const fmt=(n,k=2)=>n.toFixed(k);
const txt=(x,y,s,color=ink,size=15)=>`<text x="${x}" y="${y}" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" style="fill:${color};font-size:${size}px" text-anchor="middle">${s}</text>`;
const line=(d,color=teal,width=3,draw=true)=>`<path d="${d}" pathLength="1" class="${draw?'en-line':''}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const bar=(x,y,w,h,color,opacity=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${color}" opacity="${opacity}"/>`;
const dot=(x,y,color=teal,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const svg=(h,title,body)=>`<svg class="en-drawing" viewBox="0 0 330 ${h}" role="img" aria-label="${title}">${body}</svg>`;
const mark=(x,y,w,h)=>bar(x,y,w,h,'#ffce32',.55);
const path=(d,c='#00877a')=>`<g opacity=".75">${line(d,c,8)}</g>`;
const nRoute=path('M768 524V401H393V280H136','#2261d4');
const peRoute=path('M802 555H813V423H477V552H410V564H393');
const bridge=path('M393 564V401H393V280H136');
const cross=line('M379 508L406 536M379 536L406 508','#bb1c20',7);
const earthRoute=path('M393 565H388V608M137 401V256H241','#b75413')+'<path d="M388 623Q140 642 137 416" stroke="#b75413" stroke-width="6" stroke-dasharray="11 8" fill="none"/>';
const earthCuts={
  full:['89 164 810 478',''],
  devices:['89 164 810 478',mark(303,295,575,196)],
  star:['83 164 211 274',path('M242 205H137V401')],
  backpath:['93 258 793 383',peRoute+bridge],
  splitN:['337 263 547 329',peRoute+bridge+nRoute],
  meter2:['120 162 446 263',mark(150,172,103,97)+mark(493,299,51,96)],
  loads:['561 303 320 308',mark(578,522,94,79)+mark(723,522,81,79)+path('M592 523V470M614 523V470M636 523V470M746 523V470','#b75413')],
  bars:['350 383 225 211',mark(447,452,85,31)+mark(359,554,96,30)+path('M477 424V552H410V564')],
  electrodes:['80 256 380 388',mark(94,357,73,66)+mark(332,574,89,57)],
  pen:['270 252 292 345',path('M270 280H393V401')+path('M393 401H560','#2261d4')+path('M393 401V564','#b75413')],
  readC:['304 780 519 61',mark(326,784,97,30)+mark(752,814,43,25)],
  cut:['341 257 544 366',nRoute+peRoute+cross],
  both:['85 176 807 477',path('M241 256H415V379H746V531L759 545L752 548L766 555H803','#b02c23')+peRoute+cross+earthRoute],
  restore:['336 254 544 351',peRoute+bridge],
};
const energyCuts={
  heading:['299 278 430 104',mark(400,282,205,50)],
  shaft:['299 278 430 104',mark(302,334,93,45)+mark(402,334,201,45)],
  pq:['67 273 343 118',mark(193,282,107,98)],
  breaker:['282 661 411 43',mark(354,663,63,33)],
  soil:['10 115 949 107',mark(247,119,442,32)+mark(686,187,182,30)],
  factors:['8 148 950 47',mark(183,154,106,30)+mark(693,154,52,30)],
  limit:['148 744 318 40',mark(231,747,36,36)],
  length:['532 78 376 39',mark(683,84,43,30)],
  reactance:['553 785 286 45',mark(580,791,106,29)],
  before:['489 859 325 45',mark(571,866,46,28)],
  three:['310 927 513 41',mark(446,934,89,29)],
  oneTrip:['366 632 250 34',mark(471,638,43,26)],
  allFeed:['623 632 317 34',mark(814,638,49,26)],
  board:['8 960 942 79',mark(288,969,251,29)]
};
for(let i=0;i<3;i++)energyCuts['group'+i]=['68 271 810 215',mark(81,336+i*47,780,43)];
const defaults={'1a':'heading','1b':'soil','1v':'limit','1c':'three','1f':'three','1r':'three','1d':'board',loop:'full',bond:'full','2a':'full','2b':'devices','2c':'readC','2d':'cut'};
export function scan(image,key,view){
  const [area,overlay]=earthCuts[view]||energyCuts[view]||earthCuts[defaults[key]]||energyCuts[defaults[key]];
  const height=970*Number(image.getAttribute('height'))/Number(image.getAttribute('width'));
  return `<div class="nt-scan"><svg viewBox="${area}" role="img" aria-label="קטע משאלת המקור עם סימון הנתונים או מסלול המוליכים"><image href="${image.src}" width="970" height="${height}"/>${overlay}</svg></div>`;
}

function triangle(view,d){
  const {P,Q,required,step,count}=d;
  const amount=({goal:required,three:step*(count-1)/1000,four:step*count/1000,after:step*count/1000})[view]||0;
  const y=q=>163-q*135/Q,top=y(Q-amount),goal=y(Q-required);
  const first=['sum','phasor','current','pq'].includes(view);
  const q=Q-amount, s=Math.hypot(P,q);
  let body=line('M15 163H216V28Z',gray,1.5,false);
  if(!first)body+=line(`M143 ${goal}H227`,red,1.8,false)+txt(273,goal+5,'יעד',red);
  body+=line('M15 163H216',blue)+line(`M216 163V${top}`)+txt(115,184,view==='pq'?'P':`P = ${fmt(P)} kW`,blue);
  if(view!=='sum'){
    body+=line(`M15 163L216 ${top}`,ink)+txt(85,60,view==='pq'?'S':`${fmt(s)} kVA`,ink);
    const angle=Math.atan2(q,P);
    body+=line(`M60 163A45 45 0 0 0 ${15+45*Math.cos(angle)} ${163-45*Math.sin(angle)}`,blue,2)+txt(82,155,'φ',blue);
  }
  body+=txt(273,129,view==='pq'?'Q':`Q = ${fmt(q)}`,teal,14)+txt(273,148,'kvar',gray,14);
  if(amount)body+=line(`M216 28V${top}`,red,5)+txt(271,21,`−${fmt(amount)}`,red);
  if(!first)for(let i=0;i<count;i++)body+=bar(24+i*44,201,38,10,i*step/1000<amount&&view!=='goal'?teal:gray,.8);
  return svg(first?195:222,'משולש הספקים. P באופק, Q לגובה, S באלכסון',body);
}
function loadBars(view,d){
  const end=Number(view.at(-1));
  return svg(123,'הצטברות ההספקים לפי הסדר בטבלה',d.groups.map(({name,P,Q},i)=>
    `<g opacity="${i<=end?1:.22}">${txt(288,28+i*39,name)}${bar(14,7+i*39,P*1.32,12,blue)}${bar(14,22+i*39,Q*1.32,12,teal)}${txt(211,19+i*39,i<=end?'P '+fmt(P):'P',blue,14)}${txt(211,34+i*39,i<=end?'Q '+fmt(Q):'Q',teal,14)}</g>`).join(''));
}
function wires(view,d){
  const {A,Iz,n,K,L,R,X,In}=d;
  const heat=['soil','split','verify'].includes(view);
  const label={soil:'כבלים צמודים בקרקע',split:`${In} A ÷ ${n}`,verify:`${n} × ${Iz} A × ${K}`,resistance:`A = ${A} mm²`,reactance:`X = ${fmt(X,6)} Ω`,length:`${L} m = ${L/1000} km`}[view];
  if(view==='soil')return svg(115,label,bar(9,35,312,72,gray,.13)+line('M10 35H320',gray,2,false)+txt(165,23,label)+
    Array.from({length:n},(_,i)=>`<g transform="translate(${84+54*i} 70)">${dot(0,0,ink,27)}${dot(0,0,'var(--surface)',24)}${dot(0,-10,teal,9)}${dot(10,8,blue,9)}${dot(-10,8,gray,9)}</g>`).join(''));
  return svg(155,label,txt(165,19,label,blue,17)+line('M22 89H52M278 89H308M52 40V136M278 40V136',gray,3,false)+
    Array.from({length:n},(_,i)=>{
      const y=40+i*32;
      const info=heat?(view==='verify'?fmt(Iz*K)+' A':In/n+' A'):view==='resistance'?fmt(n*R,6)+' Ω':view==='length'?L+' m':fmt(X*n,4)+' Ω';
      return line(`M52 ${y}H278`,teal)+dot(52,y)+dot(278,y)+bar(106,y-13,118,25,'var(--surface)')+txt(165,y+5,info);
    }).join(''));
}
function grid(headers,data,active){
  return `<table class="en-grid"><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${data.map((r,i)=>`<tr class="${i===active?'en-hit':''}">${r.map(s=>`<td>${s}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function dropChart(view,d){
  const {U,drop,R,X,angle}=d,limit=U*3/100;
  const r=drop*R*Math.cos(angle)/(R*Math.cos(angle)+X*Math.sin(angle));
  const w=285/limit;
  const second=view!=='knappR';
  const both=['drop','compare'].includes(view);
  return svg(132,'חלקי המפל מתוך הגבול המותר',txt(161,23,'מפל מתח לאורך הקו',ink,16)+bar(20,52,285,23,gray,.16)+
    (view==='limit'?'':bar(20,52,w*r,23,blue)+(second?bar(20+w*r,52,w*(drop-r),23,teal):''))+
    line('M305 41V81',red,2,false)+txt(24,95,'0 V')+txt(290,95,limit+' V',red)+
    (both?txt(20+w*drop,45,fmt(drop,3)+' V',teal):'')+
    (view==='limit'?txt(165,121,'כל הרצועה היא המפל המותר',blue):txt(88,121,'R · התנגדות',blue)+(second?txt(246,121,'X · היגב',teal):'')));
}
function feed(view,d,parts){
  const {count,step}=d;
  const lines=parts['ג'].lines;
  const single=!['allFeed','largeCable'].includes(view);
  const breaker=i=>lines[i].match(/Rightarrow(\d+)/)[1];
  const label=single?`${step/1000} kvar`:`${count*step/1000} kvar`;
  let body=txt(162,18,'לוח קבלים',ink)+line('M165 26V71M39 71H291',single?gray:teal)+bar(124,32,82,29,'var(--surface-2)')+txt(165,52,single?'QF2':breaker(23)+' A',ink);
  for(let i=0;i<count;i++){
    const x=39+84*i,c=single&&i?gray:teal;
    body+=line(`M${x} 71V110M${x-15} 110h30M${x-15} 118h30M${x} 118v11`,c,3)+dot(x,71,c);
    if(!single||!i)body+=txt(x,149,view==='oneFeed'?label:(view==='oneCurrent'?lines[20].match(/=([\d.]+)\\,A/)[1]:breaker(21))+' A',c);
  }
  return svg(160,'הקו המשותף והיציאות לארבע הסוללות',body);
}
function delta(view,d){
  let body='';
  for(const [x,y,a] of [[82,151,-60],[165,7,60],[82,151,0]]){
    const emphasis=view!=='single'||!a;
    body+=`<g transform="translate(${x} ${y}) rotate(${a})" opacity="${emphasis?1:.42}">${line('M0 0H79M79 -15V15M87 -15V15M87 0H166',blue)}${dot(0,0,ink)}${dot(166,0,ink)}</g>`;
  }
  return svg(202,'במשולש כל קבל מחובר בין שתי פאזות',body+txt(134,19,'L1')+txt(53,157,'L2')+txt(279,157,'L3')+
    txt(165,188,view==='micro'?fmt(d.C*1e6)+' µF':d.U+' V',blue));
}
function decay(view,d){
  const {peak,C,resistor}=d, r=-60/C/Math.log(50/peak);
  const y=v=>156-v*126/peak;
  const curve=R=>Array.from({length:61},(_,i)=>`${i?'L':'M'}${39+i*4.3} ${y(peak*Math.exp(-i/(R*C)))}`).join('');
  return svg(190,'מתח הקבל כתלות בזמן מאז הניתוק',line('M39 22V156H309',gray,1.6,false)+txt(49,16,fmt(peak,1)+' V',blue)+txt(34,177,'0')+txt(296,178,'60 s')+
    line(`M39 ${y(50)}H309`,red,1.8,false)+txt(19,142,'50',red,14)+dot(39,30,blue)+
    (view==='peak'?'':line(curve(r),blue)+dot(297,y(50),blue)+txt(234,55,'R max',blue))+
    (view==='example'?line(curve(resistor),teal)+dot(297,y(peak*Math.exp(-60/(resistor*C))),teal)+txt(234,79,resistor/1000+' kΩ',teal)+txt(234,102,fmt(peak*Math.exp(-60/(resistor*C)))+' V',teal):''));
}


function safety(view){
  const ground=(x,y)=>line(`M${x} ${y}v10m-14 0h28m-23 5h18m-13 5h8`,teal,2);
  if(view==='bolts')return svg(117,'חמישה חיבורים ושני ברגים פנויים',bar(16,57,298,25,'#af6934',.46)+
    Array.from({length:7},(_,i)=>dot(39+i*42,69,i<5?teal:gray,7)+(i<5?line(`M${39+i*42} 69V31`)+txt(39+i*42,20,i+1):'')).join('')+txt(268,104,'פנויים',gray));
  if(view==='double')return svg(131,'סימון ציוד מסוג שתיים',line('M107 9H223V123H107ZM130 32H200V100H130Z',ink,4));
  if(['it','isolated'].includes(view))return svg(155,'דגם עקרוני של הפרדת המקור והארקת גוף',txt(59,19,'שנאי')+
    line('M20 38V94M27 38V94M40 38q-17 6 0 14q-17 6 0 14q-17 6 0 14q-17 6 0 14',gray,3)+
    line('M40 38H234V52M40 94H234V82',blue)+bar(200,26,100,88,gray,.13)+bar(224,52,20,30,gray)+txt(273,73,'עומס',ink,13)+
    (view==='it'?line('M299 74H310V121')+ground(310,121)+txt(155,139,'הגוף מוארק',teal):txt(156,139,'המעגל המופרד',blue)));
  const leak=view!=='equal';
  return svg(185,'השוואת הזרמים היוצאים והחוזרים בטבעת הפחת',bar(222,30,84,101,gray,.15)+txt(264,21,'צרכן')+
    line('M30 42H260V66M135 35l12 7-12 7',blue)+bar(248,66,24,29,gray)+line('M260 95V116H30M151 109l-12 7 12 7',blue,leak?2:3)+
    '<ellipse cx="98" cy="80" rx="20" ry="64" stroke="currentColor" stroke-width="3" fill="none"/>'+txt(99,166,'פחת')+
    (leak?line('M260 53L282 64L274 78L305 87V135M299 126L305 135L311 126',red)+ground(305,135)+txt(202,88,'IΔ > 0',red):txt(190,87,'IΔ = 0',teal)));
}
function divider(view,parts,rg){
  const [u,r0]=parts['ג'].lines[0].match(/=\\frac\{(\d+)\}\{(\d+)\+/).slice(1).map(Number);
  const limit=Number(parts['ג'].lines[2].split('\\lt').at(-1));
  const exact=limit*r0/(u-limit);
  const value=rg??({equalDrop:r0,threshold:exact,bound:exact})[view],known=value!=null;
  const v=known?u*value/(r0+value):null,w=known?282*v/u:141;
  const body=txt(165,19,`Uph = ${u} V`)+line('M14 54H35M143 54H187M295 54H316',gray)+bar(35,35,108,37,blue,.14)+bar(187,35,108,37,teal,.15)+
    txt(89,59,`R₀ = ${r0} Ω`,blue)+txt(241,59,known?`RG ≈ ${fmt(value,3)} Ω`:'RG = ?',teal)+
    dot(165,54,gray)+line('M165 54V79M153 79H177M157 84H173M161 89H169',gray,2)+
    txt(279,93,'מעטפת',teal)+txt(51,93,'מקור',blue);
  return svg(known?174:131,'מחלק מתח רק בחזרה דרך האדמה',body+(known?
    bar(24,110,282-w,18,blue)+bar(306-w,110,w,18,teal)+txt(165,154,`UT = ${fmt(v)} V   ${value<exact?'&lt;':value===exact?'=':'>'}   ${limit} V`,value<exact?teal:red,17)
    :txt(165,119,'אותו זרם בשתי האלקטרודות',teal)));
}

function visual(view,d,parts) {
  if(view.startsWith('group'))return loadBars(view,d);
  if(['before','goal','three','four','after','phasor','pq','sum','current'].includes(view))return triangle(view,d);
  if(['length','soil','split','resistance','verify','reactance'].includes(view))return wires(view,d);
  if(['limit','knappR','knappX','drop','compare'].includes(view))return dropChart(view,d);
  if(['oneFeed','oneCurrent','oneTrip','allFeed'].includes(view))return feed(view,d,parts);
  if(['delta','single','micro'].includes(view))return delta(view,d);
  if(['peak','decay','example'].includes(view))return decay(view,d);
  if(['it','isolated','double','equal','leak','rcd','bolts'].includes(view))return safety(view);
  if(['divider','threshold','bound','equalDrop'].includes(view))return divider(view,parts);
  if(view==='shock')return svg(122,'הדוגמה מהכיתה · הזרם במסלול דרך הגוף',line('M32 20H101M229 20H299V100H32',red)+dot(32,20,red)+dot(32,100,red)+bar(101,5,128,30,red,.12)+txt(165,26,'2,500 Ω',red)+txt(35,66,'50 V')+txt(165,75,'20 mA',red,19)+line('M187 92L172 100L187 108',red));
  if(view==='penSize')return grid(['בכבל','שורת הבדיקה','PEN'],[['מינימום','נחושת','10 mm²'],['מינימום','אלומיניום','16 mm²'],['תלת־מופעי','מופע 95 ממ״ר','50 mm²']],2);
  if(view==='limits')return grid(['מיקום','תנאי','גבול'],[['מקור','כללי','5 Ω'],['מקור','לאיפוס בלבד','20 Ω'],['מבנה','איפוס','20 Ω'],['מבנה','TT','5 Ω']],3);
  if(view==='factors')return grid(['טבלה','שורה ועמודה','מקדם'],[['2','40°C · XLPE 90°C',d.t2],['3','2 K·m/W',d.t3],['5','4 כבלים · רווח 0',fmt(d.t5)]],2);
  if(view==='table')return grid(['חתך בממ״ר','זרם בטבלה','מול '+fmt(d.In/d.n/d.K)+' A'],[[150,'195 A','נמוך'],[d.A,d.Iz+' A','מתאים']],1);
  if(['smallCable','largeCable'].includes(view)){
    const step=view==='smallCable',i=parts['ג'].lines[step?20:22].match(/=([\d.]+)\\,A/)[1];
    return grid(['חתך בממ״ר','זרם בטבלה','מול '+i+' A'],step?[[6,'26 A','נמוך'],[10,'37 A','מתאים']]:[[50,'98 A','נמוך'],[70,'125 A','מתאים']],1);
  }
  return '';
}

// Borrow diagrams from the current worked part or classroom figure, preserving
// their own controls. Do not duplicate document IDs inside the dialog.
export function borrow(el,src,state,setup,animate){
  const fig=src.cloneNode(true);
  fig.removeAttribute('id');
  fig.querySelectorAll('[id]').forEach(child=>child.removeAttribute('id'));
  const diagram=fig.querySelector('svg');
  if(diagram?.hasAttribute('aria-labelledby')){
    diagram.removeAttribute('aria-labelledby');
    diagram.setAttribute('aria-label',src.querySelector('title').textContent);
  }
  fig.classList.add('nt-shared-figure');
  if(state)fig.dataset.studyView=state;
  fig.classList.remove('study-started');
  el.append(fig);
  if(setup)setup(fig);
  if(animate&&state)fig.classList.add('study-started');
  return fig;
}
export function renderVisual(el,{view,data:d},{chapter,root,image,parts,setupDiagramViews,setupFaultLoop,animate}){
  el.dataset.view=view;
  el.classList.toggle('en-run',animate);
  const bank=(letter,state)=>borrow(el,parts[letter].node.querySelector('figure[data-study-view]'),state,setupDiagramViews,animate);
  const art=visual(view,d,parts);
  const source=()=>scan(image,chapter.key,view);
  if(art)el.innerHTML=art;
  else if(view==='bankSteps')bank('ג','v4');
  else if(view==='board'||view==='detail')bank('ד',view==='board'?'v0':'v1');
  else if(['meter','order','on'].includes(view)){
    const fig=borrow(el,root.querySelector('#q2-d-sld'),view==='meter'?'idle':view,setupDiagramViews,animate);
    if(view==='meter')fig.querySelector('svg').setAttribute('viewBox','0 0 380 211');
    fig.querySelector('svg').setAttribute('aria-label','הזנה, מדידה ופיקוד לפי סכמת הכיתה');
    fig.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>fig.querySelector('svg').setAttribute('viewBox','0 0 380 486')));
  } else if(['normal','tt','tn-s','alternative'].includes(view)){
    const fig=borrow(el,root.querySelector('#earth-loop'),null,null,false);
    fig.dataset.method=view==='tn-s'?view:'tt';
    fig.dataset.state=view==='normal'?'normal':'fault';
    fig.querySelector('input').checked=true;
    setupFaultLoop(fig);
    if(animate)fig.querySelector('.loop-strokes path').classList.add('draw-loop');
  } else if(view==='combined')borrow(el,root.querySelector('#tn-c-s + figure'));
  else if(view==='foundation')borrow(el,root.querySelector('#foundation figure'));
  else if(view==='intact'||view==='openLoop')bank('ג',view==='intact'?'v0':'v1');
  else if(view==='try'){
    el.innerHTML='<div class="en-choice" role="group" aria-label="התנגדות האלקטרודה המקומית"><button type="button">1 Ω</button><button type="button">2 Ω</button></div><div role="status"></div>';
    const buttons=el.querySelectorAll('button'),chart=el.querySelector('[role=status]');
    for(const [i,b] of buttons.entries())b.onclick=()=>{
      chart.innerHTML=divider(view,parts,i+1);
      buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));
    };
    buttons[0].click();
  }
  if(chapter.theory)return;
  const show=(!el.children.length||view.startsWith('group')||['limit','length','reactance','oneTrip','allFeed','before','three'].includes(view));
  if(show)el.insertAdjacentHTML('afterbegin',source());
  else el.insertAdjacentHTML('beforeend',`<details class="nt-source"><summary>סימון בשאלת המקור</summary>${source()}</details>`);
}

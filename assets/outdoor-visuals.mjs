import {borrow} from './energy-visuals.mjs?v=pf5';
import {ink,grey,blue,green,gold,violet,seq,svg,t,p,l,dot,rect,tag,meter} from './load-visuals.mjs?v=1';

const fmt=(v,k=2)=>Number(v.toFixed(k));
const rad=a=>a*Math.PI/180;
const sun=(x,y)=>dot(x,y,gold,10)+dot(x,y,'#ffe6a0',6);
const base=(x,y,z,w,c)=>l(`M${x} ${y}L${z} ${w}`,c,4);
const field=[null,[148,275,602,502,373,389],null,[231,235,643,439,436,337]];
// All coordinates use a 900-unit wide view of the bank scan. Highlights live
// in this viewport only. The quick question never receives overlays.
function crop(img,[x,y,w,h],marks=[],lines='',alt='נתונים מודגשים בשאלון'){
  const height=900*img.getAttribute('height')/img.getAttribute('width');
  return `<div class="nt-scan"><svg viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${alt}"><image href="${img.src}" width="900" height="${height}"/>${marks.map(m=>rect(...m,'#ffca0a',.44)).join('')}${lines}</svg></div>`;
}
function original(img,{view:w,d}){
  const first=d.n===1;
  switch(w){
    case 'watts':return first?crop(img,[225,84,575,36],[[238,89,94,26],[737,89,57,26]]):crop(img,[298,75,570,36],[[308,78,97,29],[802,78,55,29]]);
    case 'down':return first?crop(img,[562,119,331,34],[[579,121,159,28]]):crop(img,[620,106,274,35],[[636,110,151,26]]);
    case 'scale':return first?crop(img,[177,986,277,83],[[234,1021,102,38]]):crop(img,[190,918,270,70],[[245,942,100,36]]);
    case 'roadInput':return crop(img,[167,40,450,34],[[176,44,100,29]])+crop(img,[445,108,447,39],[[455,112,78,26]]);
    case 'roadW':return crop(img,[227,74,336,35],[[289,77,90,28]]);
    case 'goal':return crop(img,[145,1150,535,42],[[159,1157,65,32],[269,1157,26,34]]);
    case 'roadA':case 'across':case 'long':{
      const across=w==='across',far=w==='long';
      const lines=across?l('M550 297V366','#087066',7):
        far?l('M292 283H463','#6734a5',6)+l('M463 283H540','#12569d',6):
        l('M467 285H539M562 285H629','#087066',6);
      return crop(img,[57,212,659,260],across?[[67,349,39,50]]:[],lines+
        [291,463,635].map((x,i)=>t(x,330,i+1,'#16273d',28)).join(''),'העמודים ממוספרים משמאל לימין לפי סדר הכיתה');
    }
  }
  if(!['center','halfX','halfY','halves','diagonal','nearMap','farMap'].includes(w))return '';
  const [left,top,right,bottom,x,y]=field[d.n],near=w==='nearMap',far=w==='farMap';
  const dest=near||far?(first?[x,top]:[left,y]):[x,y];
  const marks=first?[[333,547,97,34],[606,347,35,96]]:[[390,478,98,35],[645,298,34,96]];
  const horizontal=base(left,top,x,top,'#1058a3'),vertical=base(x,top,x,y,'#087066');
  const poles=first?[[left,top],[right,top],[left,bottom],[right,bottom]]:[[left,top],[left,bottom],[right,top],[right,bottom]];
  const lines=near||far?poles.slice(near?0:2,near?2:4).map(pt=>base(...pt,...dest,near?'#1058a3':'#743ba7')).join(''):
    w==='center'?'':horizontal+(w==='halfX'?'':vertical)+(w==='diagonal'?base(left,top,x,y,'#1058a3'):'');
  return crop(img,first?[103,231,574,363]:[146,194,559,321],
    w==='halfX'?[marks[0]]:w==='halfY'?[marks[1]]:w==='halves'?marks:[],
    lines+`<circle cx="${dest[0]}" cy="${dest[1]}" r="29" fill="none" stroke="#cb5d00" stroke-width="6"/>`,
    'מבט על במגרש · סימון '+(near||far?'B והעמודים '+(near?'הקרובים':'הרחוקים'):'A והמידות עד המרכז'));
}
function ray(d,w){
  const far=w.startsWith('far')||w==='longSide'||w==='small',near=w.startsWith('near');
  const intro=w==='side'||w==='tangent';
  const a=far?d.far:near?d.near:d.a;
  const dist=far?d.farD:near?d.nearD:Math.hypot(d.x,d.y);
  const k=Math.min(217/dist,128/d.h),x=64,y=25,h=k*d.h,x2=x+dist*k,y2=y+h;
  const u=rad(a),r=31;
  const text=intro?'α':(d.n===2?'β₁':'α')+' ≈ '+fmt(a)+'°';
  return svg(y2+42,'חתך אנכי · הזווית בין האנך לקרן. המרחק הכחול על הקרקע',
    p(`M20 ${y2}H310`)+p(`M${x} ${y2-11}h11v11`,grey,1.4)
    +base(x,y2,x2,y2,blue)+base(x,y,x,y2,green)+base(x,y,x2,y2,gold)
    +p(`M${x} ${y+r}A${r} ${r} 0 0 0 ${x+r*Math.sin(u)} ${y+r*Math.cos(u)}`,violet,3)
    +sun(x,y)+dot(x2,y2,blue,6)+t(x-30,y+h/2+7,intro?'h':fmt(d.h)+' m',green,14)
    +t((x+x2)/2,y2+24,intro?'ℓ · מול':fmt(dist)+' m',blue,17)
    +t(207,18,text,violet,17)+(intro?t(40,55,'ליד',green,14)+t((x+x2)/2+34,y+h/2-4,'r · יתר',gold):'')
    +(w==='tangent'?p(`M${x} ${y}V${y2}H${x2}`,blue,2,'dash')+t(242,50,'מול ÷ ליד',ink):'')
    +(w==='small'?t(270,36,'+'+d.farLux+' lx',violet,14):''));
}
function lamp(w){
  const i=['power','emit','aim','receive'].indexOf(w);
  return svg(171,'מהשקע אל הפנס, הקרן ומד האור',
    p('M20 141H310',grey)+p('M62 140V34H126',grey,6)+rect(108,28,43,13,ink)
    +rect(30,106,30,23,grey,.18)+t(45,124,'W',i===0?blue:grey,17)
    +(i===0?l('M44 105H62V34H110',blue):'')
    +(i>=1?seq(7,k=>p('M129 44L'+(34+k*43)+' 140',gold,i===1?2.6:1.1,'dash')):'')
    +(i>=2?base(129,43,249,140,gold):'')+sun(129,43)
    +(i===3?rect(226,132,48,10,green)+t(249,163,'lux',green,18):'')
    +tag(174,16,144,['P · W','Φ · lm','Iα · cd','E · lux'][i],[blue,gold,gold,green][i]));
}
function ground(space){
  return svg(176,'האלכסון הכחול נשאר על הדשא כאשר מוסיפים את הגובה',
    p(space?'M35 102L196 72L301 118L138 151Z':'M55 25H275V145H55Z',green,2)
    +(space?base(35,102,301,118,blue)+base(35,102,35,19,green)+base(35,19,301,118,gold)+sun(35,19)+t(16,66,'h',green)+t(169,63,'r',gold):
    p('M55 25H275V145',green,3,'dash')+p('M262 25V38H275',green)+base(55,25,275,145,blue)+dot(55,25,green,7)+t(165,19,'x',green)+t(294,90,'y',green))
    +t(157,space?132:105,'ℓ',blue,21)+dot(space?301:275,space?118:145,blue,7)+t(space?305:294,space?145:157,'A',blue));
}
function pole(w,d){
  const k=['down','perpendicular','square','height'].indexOf(w);
  const h=k===3?fmt(d.h)+' m':'h = ?';
  return svg(150,'הארה ישירות מתחת לעמוד בודד',
    p('M30 120H301')+p('M85 120V22H122',grey,5)+base(122,22,122,119,gold)+sun(122,22)
    +rect(106,114,32,9,green)+t(124,143,d.E0+' lx',green)
    +p('M62 22V120M56 22H68M56 120H68',green,2)+t(31,78,h,green,14)
    +tag(164,16,144,k>0?d.I0+' cd':'α = 0°',gold)
    +(k>0?tag(164,60,144,['','cos 0° = 1','h² ≈ '+fmt(d.I0/d.E0)+' m²',h][k],k===1?violet:green):''));
}
function fieldPlan(w,d){
  const x=38,b=292,c=165,y=29,z=y+254*d.y/d.x,m=(y+z)/2;
  const spots=[[b,y],[x,y],[x,z],[b,z]];
  const center=w==='oneA',near=d.n===1?[1,2]:[2,3];
  const end=center?[c,m]:d.n===1?[c,y]:[x,m];
  let ids=spots.map((_,i)=>i+1).filter(id=>center||w==='both'||near.includes(id)===w.startsWith('near'));
  if(w.endsWith('One')||center)ids=ids.slice(0,1);
  const lines=ids.map(id=>base(...spots[id-1],...end,center?green:near.includes(id)?blue:violet)).join('');
  return svg(z+46,'תרומות העמודים המסומנים ליעד '+(center?'A':'B'),
    rect(x,y,b-x,z-y,green,.07)+p(`M${x} ${y}H${b}V${z}H${x}Z`,grey,1.8)
    +p(`M${c} ${y}V${z}`,grey,1,'dash')+lines
    +spots.map(([a,b],j)=>dot(a,b,ids.includes(j+1)?ink:grey,13)+t(a,b+5,j+1,'var(--surface)',15)).join('')
    +dot(...end,green,14)+t(end[0],end[1]+5,center?'A':'B','var(--surface)')
    +t(c,z+35,ids.length===1?'עמוד אחד':'ארבעה עמודים',ink));
}
function street(w,d){
  const pos=[32,167,302],a=234.5,edge=54,b=100;
  const long=w==='longPlan'||w==='streetSum';
  const one=w==='roadSingle',sum=w==='streetSum';
  return svg(148,'מעבר משפת הכביש אל B וחיבור תרומות העמודים',
    rect(5,edge,320,90,grey,.08)+p('M5 54H325M5 144H325')+p('M5 100H325',grey,1,'dash')
    +p('M234.5 54V100',green,3,'dash')
    +(long?base(pos[0],edge,a,b,violet):'')+(sum||!long?base(pos[1],edge,a,b,blue)+(one?'':base(pos[2],edge,a,b,blue)):'')
    +pos.map((x,i)=>dot(x,edge,ink,11)+t(x,edge+5,i+1,'var(--surface)',14)).join('')
    +t(a,42,'A',green)+dot(a,edge,green)+dot(a,b,green,6)+t(a,b+23,'B',green)
    +(long?t(102,26,'L',violet):'')+t(198,26,'L/2',blue)
    +(sum?t(99,127,'+'+d.farLux+' lx',violet):''));
}
function roadLength(w,d){
  const count=w==='whole'?2:1;
  return svg(147,'מבסיס העמוד לנקודת האמצע וחזרה למרווח השלם',
    p('M18 105H312M35 105V25M295 105V25',grey,4)
    +sun(35,25)+sun(295,25)+base(35,25,165,105,gold)+base(35,105,165,105,blue)
    +(count===2?base(295,25,165,105,gold)+base(165,105,295,105,green):'')
    +dot(165,105,ink,5)+t(165,96,'A')+t(98,132,w==='leg'?'L/2':fmt(d.L/2)+' m',blue)
    +t(230,132,count===2?fmt(d.L/2)+' m':'L/2',count===2?green:grey)
    +t(165,27,count===2?'L ≈ '+fmt(d.L)+' m':'L = ?',ink,18));
}
function solid(w,d){
  const full=w==='sphere';
  return svg(180,'זווית מרחבית של כדור וחצי כדור',
    `<ellipse cx="115" cy="90" rx="77" ry="17" fill="none" stroke="${grey}" stroke-dasharray="4 4"/>`
    +p('M38 90A77 77 0 0 1 192 90',full?gold:grey,2,full?'':'dash')
    +p('M38 90A77 77 0 0 0 192 90',gold,3)
    +seq(full?16:9,j=>base(115,90,115+74*Math.cos(j*Math.PI/8),90+74*Math.sin(j*Math.PI/8),gold))
    +sun(115,90)+tag(209,54,116,full?'4π sr':'2π sr',violet)
    +(w==='roadFlux'?t(266,117,fmt(d.lm,0)+' lm',green):''));
}
function features(w){
  if(w==='warm')return svg(128,'גוון חם וגוון קר',
    ['#ffc16f','#b6dbff'].map((c,i)=>`<path fill="${c}" d="M${82+i*165} 24l-54 64h108Z"/>`+rect(57+i*165,10,50,15,grey)+t(82+i*165,115,i?'6000 K':'3000 K')).join(''));
  if(['dust','water','impact'].includes(w)){
    const i=['dust','water','impact'].indexOf(w);
    return svg(126,'מיקום הסימון להגנה מאבק, ממים או ממכה',
      t(85,43,'IP',ink,24)+[0,1].map(k=>tag(109+k*44,20,38,'#',i===k?green:grey)).join('')
      +tag(222,20,70,'IK',i===2?green:grey)
      +l(`M${[128,172,257][i]} 52V75H165V88`,green,3)
      +t(165,112,['גופים מוצקים ואבק','מים','פגיעה מכנית'][i],green,19));
  }
  if(w==='spin'||w==='still')return svg(129,'אילו מצבים של הגלגל נראים ברגעי ההארה',
    seq(4,i=>{
      const a=w==='spin'?i*Math.PI/2:0,x=44+80*i;
      return dot(x,52,grey,31)+dot(x,52,'var(--surface)',28)+base(x,52,x+23*Math.sin(a),52-23*Math.cos(a),gold)
        +dot(x+23*Math.sin(a),52-23*Math.cos(a),gold,6)+t(x,111,w==='spin'?90*i+'°':360*i+'°',ink,15);
    }));
  if(w==='driver')return svg(150,'דוגמה לתנודות חזקות וחלשות באור עם הזמן',
    t(165,19,'תנודה גדולה',gold)+t(165,94,'תנודה קטנה',green)+[22,4].map((a,j)=>l('M'+Array.from({length:161},(_,i)=>(5+2*i)+' '+(50+70*j+a*Math.cos(i*Math.PI/16))).join('L'),j?green:gold,3)).join(''));
  const titles={saving:'אותה הארה על הכביש',life:'מועדי החלפה לדוגמה',dimming:'עמעום לפי הצורך'};
  return svg(143,titles[w],t(165,20,titles[w])+
    seq(2,i=>{
      const y=58+i*51;
      const label=w==='dimming'?(i?'לילה':'ערב'):i?'LED':'נל״ג';
      return t(288,y+4,label,i?green:blue)+(w==='life'?p('M18 '+y+'h229')+seq(i?1:3,k=>sun(67+73*k,y)):
        w==='dimming'?rect(23,y-15,215,29,gold,i?.23:.84):
        meter(23,y-7,215,i?.52:.88,i?green:blue)+t(42,y-15,'W',ink,14));
    }));
}
function target(w,d){
  const ratio=d.sum/d.goal;
  const stage=['goal','scaleUp','ratio','newPower'].indexOf(w);
  const lines=stage===0?[[d.sum,d.P],[d.goal,'?']]:[[d.sum,d.P],[2*d.sum,2*d.P],[d.goal,stage===3?d.watts:'?']];
  return svg(53*lines.length+13,'הספק של נורה אחת מול ההארה של כל המגרש במרכז',
    lines.map(([v,power],j)=>t(62,25+53*j,power+' W',ink,15)+t(210,25+53*j,fmt(v)+' lx',j===0?blue:green)
      +meter(15,33+53*j,296,v/d.goal,j===0?blue:green)).join('')+
    (stage===2?p('M'+(15+296*ratio)+' 33V153',blue,2,'dash'):''));
}
function ratioScale(w,d){
  const cos=Math.cbrt(d.target*d.h*d.h/(2*d.I));
  return svg(130,'מיחס בחזקה שלישית לקוסינוס ומשם לזווית',
    t(74,28,'(cos α)³',violet)+meter(132,17,183,cos**3,violet)+
    (w!=='cube'?t(74,66,'cos α',blue)+meter(132,55,183,cos,blue):'')+
    (w==='inverse'?t(74,109,'α',green)+t(216,109,fmt(d.a)+'°',green,21):
      t(165,108,w==='cube'?'עדיין בחזקה שלישית':'יחס בין אפס לאחת',ink)));
}
function flow(a,b,c){
  return svg(70,a+' · '+b+' · '+c,tag(3,20,93,a,blue)+l('M98 35H123M117 30L123 35L117 40',grey,2)
    +t(164,41,b,ink,15)+l('M205 35H224M218 30L224 35L218 40',grey,2)+tag(230,20,97,c,green));
}
export function art({view:w,d}){
  switch(w){
    case 'power':case 'emit':case 'aim':case 'receive':return lamp(w);
    case 'top':case 'space':return ground(w==='space');
    case 'side':case 'tangent':case 'tilt':case 'farTilt':case 'nearTilt':case 'longSide':case 'small':return ray(d,w);
    case 'lumens':return flow(d.P+' W','× '+d.eff,d.lm+' lm');
    case 'scale':return flow(d.lm+' lm','÷ 1000',d.klm+' klm');
    case 'down':case 'perpendicular':case 'square':case 'height':return pole(w,d);
    case 'vertical':case 'readA':{
      const val=w==='vertical'?d.i0:d.i;
      return flow(val+' cd/klm','× '+d.klm,fmt(val*d.klm)+' cd');
    }
    case 'oneA':case 'nearOne':case 'farOne':case 'both':return fieldPlan(w,d);
    case 'compare':return svg(126,'השפעת הקריאה לזוג הקרוב על התוצאה',
      [d.classB,d.bankB].map((v,j)=>t(76,27+j*57,(j?d.bankRead:d.classRead)+' cd/klm',j?green:blue)+t(238,27+j*57,v+' lx')+
       meter(12,37+j*57,305,v/d.bankB,j?green:blue)).join(''));
    case 'cube':case 'root':case 'inverse':return ratioScale(w,d);
    case 'leg':case 'halfLength':case 'whole':return roadLength(w,d);
    case 'roadSingle':case 'roadDouble':case 'longPlan':case 'streetSum':return street(w,d);
    case 'sphere':case 'hemi':case 'roadFlux':return solid(w,d);
    case 'roadW':return flow(fmt(d.lm,0)+' lm','÷ '+d.eff,fmt(d.watts,1)+' W');
    case 'saving':case 'life':case 'dimming':case 'warm':case 'dust':case 'water':case 'impact':case 'spin':case 'still':case 'driver':return features(w);
    case 'goal':case 'scaleUp':case 'ratio':case 'newPower':return target(w,d);
    default:return '';
  }
}
// Select existing solution layers, including the original polar plot. The
// full set of controls and alternative readings remain in the worked answer.
function shared({view:w,d}){
  if(d.n===2)return {oneStreet:['א','one'],twoStreet:['א','two'],roadPlan:['ב','plan'],roadSide:['ב','tilt']}[w];
  const first=d.n===1;
  const graph=first?'א':'intro',plan=first?'intro':'ב';
  return {
    zero:[graph,first?'below':'zero'],rayA:[graph,first?'center':'mid'],
    nearRead:[graph,'near'],farRead:[graph,'far'],
    four:[plan,first?'center':'mid'],nearPlan:[plan,'near'],farPlan:[plan,'far'],
    nearPair:[plan,'near'],farPair:[plan,'far']
  }[w];
}
export function renderVisual(el,row,{image,parts,setupDiagramViews,animate}){
  const {view:w,d}=row;
  el.dataset.view=w;
  el.classList.toggle('en-run',animate);
  const layer=shared(row);
  if(layer){
    const [letter,state]=layer;
    const src=letter==='intro'?parts['א'].node.closest('.worked-example').querySelector('figure[data-study-view]'):parts[letter].node.querySelector('figure[data-study-view]');
    const fig=borrow(el,src,state,setupDiagramViews,animate);
    fig.querySelectorAll('figcaption,.study-controls,.study-status').forEach(e=>e.remove());
    if(w.endsWith('Pair')){
      const val=w==='nearPair'?d.closePair:d.distantPair;
      el.insertAdjacentHTML('beforeend',svg(46,'חלק הזוג מסך ההארה בנקודה B',meter(12,6,306,val/d.classB,w==='nearPair'?blue:violet)+t(165,39,val+' lx')));
    }
    return;
  }
  el.innerHTML=original(image,row)+art(row);
}

import {borrow} from './energy-visuals.mjs?v=pf5';
import {renderVisual as workshop,ink,grey,blue,green,gold,violet,seq,svg,t,p,l,dot,rect,tag,meter,table} from './load-visuals.mjs?v=shop26b';

// Crops in the coordinate system of a 900 px wide scan. These annotations
// never modify the image used by the full-question viewer.
const crops={
  hall:[63,43,824,102,[[652,44,34,29],[262,45,72,29],[356,81,87,32],[778,81,106,32],[449,116,267,27]]],
  convert:[304,145,443,34,[[324,148,67,28],[631,149,63,27]]],
  index:[406,114,478,34,[[454,116,244,30]]],
  reflect:[440,177,428,35,[[482,180,195,28]]],
  column:[155,759,306,65,[[169,767,139,28],[262,796,46,21]]],
  cross:[68,759,689,202,[[263,796,45,147],[77,897,668,21],[77,918,668,20]]],
  mercury:[235,545,333,88,[[242,550,159,52],[323,603,77,24]]],
  dust:[235,544,606,164,[[322,603,79,55],[242,628,588,30]]],
  type:[218,43,422,34,[[258,46,124,27],[503,47,132,28]]],
  air:[337,179,153,32,[[340,181,144,27]]],
  surface:[340,81,408,34,[[357,82,92,30]]],
  efficiency:[647,80,245,35,[[782,84,103,27]]],
  directions:[31,266,441,37,[[44,269,260,30]]],
  supply:[360,364,446,37,[[382,369,197,26],[653,367,46,27]]],
  install:[577,424,238,38,[[650,428,153,30]]],
  fixed:[118,299,535,213,[[346,329,23,23],[575,329,23,23],[346,469,23,23],[575,469,23,23],[459,400,25,22]]],
  across:[315,293,312,84,[[350,331,243,21],[454,344,37,27]]],
  down:[48,190,402,448,[[56,394,55,42],[349,253,45,42],[348,528,46,45]]],
  fixedHeight:[231,730,577,38,[[713,737,35,28],[238,737,39,27]]],
  half:[470,103,418,37,[[537,108,67,25],[723,108,108,25]]],
  identical:[373,891,382,34,[[698,895,47,27]]],
  efficacy:[58,701,298,35,[[69,705,104,27]]],
  target:[166,858,456,35,[[266,862,75,28],[343,862,21,28]]],
  mobileHeight:[464,923,285,38,[[665,927,55,29]]],
  center:[114,359,390,107,[[128,397,165,42]]],
  direction:[288,956,465,40,[[322,960,140,29],[505,960,112,29]]]
};
export function crop(img,key){
  const [x,y,w,h,marks]=crops[key];
  const height=900*img.getAttribute('height')/img.getAttribute('width');
  const route=key==='down'?l('M357 345V476M347 345H367M347 476H367','#087066',4):key==='fixed'?[[357,341],[586,341],[357,480],[586,480]].map(([a,b])=>l('M'+a+' '+b+'L472 411','#087066',4)).join(''):'';
  return `<div class="nt-scan"><svg viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="קטע משאלת המקור עם הדגשת הנתונים"><image href="${img.src}" width="900" height="${height}"/>${marks.map(a=>rect(...a,'#ffcc00',.48)).join('')}${route}</svg></div>`;
}
const colors=[blue,green,violet];
const paper='var(--surface)';
const bulb=(x,y,on=true)=>dot(x,y,on?gold:grey,9)+p('M'+(x-5)+' '+(y-5)+'l10 10m-10 0l10 -10',paper,2);
function inputs(view){
  const i=['input','emit','aim','receive'].indexOf(view);
  const rays=seq(7,k=>l('M165 53L'+(51+k*38)+' 147',i===2&&k!==4?grey:gold,i===2&&k!==4?1.2:2.6));
  return svg(187,'מכניסת החשמל לגוף ועד המדידה על השולחן',
    p('M14 150H316M45 150V179M284 150V179')+p('M165 13V42M126 43H204',ink,5)
    +tag(12,6,91,'P · W')+l('M105 21H159M152 16L159 21L152 26',blue,3)
    +bulb(165,52,i>0)+(i?rays:'')
    +(i===1?tag(215,28,103,'Φ · lm',gold):i===2?tag(212,31,102,'I · cd',gold):i===3?
      l('M179 148H227',green,8)+t(203,177,'E · lx',green,18):t(164,100,'?',grey,22)));
}
function section(view){
  const hall=['convert','clearance','fixedHeight'].includes(view),fixed=view==='fixedHeight',up=view==='indirect';
  const H=fixed?4.8:hall?7:6.5,d=fixed?0:hall?.2:.3,work=fixed?1:hall?.8:.7;
  const y=18+d*164/H,bottom=182-work*164/H;
  const show=!['direct','convert'].includes(view);
  const start=up?18:y;
  return svg(207,'מבט צד · התקרה, התלייה, גובה השולחן והמרחק המואר',
    p('M16 18H310M16 182H310M105 18V'+y,ink)
    +p('M50 '+bottom+'H162M58 '+bottom+'V182M153 '+bottom+'V182',ink)
    +p('M85 '+y+'H125',gold,6)
    +p('M24 18V82M24 112V182M19 18H29M19 182H29',blue)+t(27,103,H+' m',blue)
    +(up?l('M104 '+y+'L52 18L91 '+bottom+'M106 '+y+'L160 18L126 '+bottom,gold,2):seq(3,i=>l('M105 '+(y+3)+'L'+(64+i*41)+' '+(bottom-2),gold,2)))
    +(!fixed?p('M133 '+y+'H187V18',violet)+t(246,36,d.toFixed(2)+' m',violet):'')
    +p('M163 '+bottom+'H187V182',violet)+t(242,180,work+' m',violet)
    +(show?l('M187 '+start+'V'+bottom+'m-6 0h12M181 '+start+'h12',green,3)
      +t(254,103,(up||fixed?'h':'h′')+' = '+Number((H-work-(up?0:d)).toFixed(2))+' m',green,17):t(210,100,'h′ = ?',green,19))
    +t(110,201,'רצפה',grey,14));
}
function ramp(view){
  const hall=view==='index',k=view==='quarter'?.25:.5;
  const x=40+250*k,y=115-74*k;
  const a=hall?'שורה 2':'61%',b=hall?'שורה 3':'68%';
  const label=hall||['bounds','ratio'].includes(view)?'X':(61+k*7)+'%';
  return svg(172,'המרחק בין השורות קובע את החלק מהשינוי בנצילות',
    p('M40 115L290 41M40 135H290',grey)+t(39,100,a,blue,15)+t(286,26,b,blue,15)
    +dot(40,115,blue,5)+dot(290,41,blue,5)+t(40,158,'2')+t(290,158,'3')
    +p('M'+x+' 135V'+y,green,2,'dash')+t(x,158,2+k,green)
    +(view==='ratio'?l('M'+x+' '+y+'L290 41',violet):l('M40 115L'+x+' '+y,green))
    +dot(x,y,green,6)+t(x,y-15,label,green,18));
}
function spread(view){
  const full=['globe','candela'].includes(view),lit=['photons','candela'].includes(view);
  return svg(177,'כיווני הפליטה וזווית הפיזור',
    p('M63 86H227',grey,1.4)+p('M63 86A82 82 0 0 1 227 86',full?green:grey,full?3:1.6,full?'draw':'dash')
    +l('M63 86A82 82 0 0 0 227 86',green,3)
    +'<ellipse cx="145" cy="86" rx="82" ry="13" fill="none" stroke="'+grey+'"/>'
    +seq(full?16:8,k=>{const a=Math.PI*(k+.5)/8;return l('M145 86l'+Math.cos(a)*72+' '+Math.sin(a)*72,lit&&k!==2?grey:gold,lit&&k!==2?1.4:3);})
    +bulb(145,86)+t(278,81,full?'4π sr':'2π sr',green,18)+t(278,108,lit?'I = Φ / ω':'ω',blue,16));
}
function flux(view){
  const one=['fixtureFlux','efficiency'].includes(view),back=view==='nominal',unknown=view==='unknown';
  return svg(155,'השטף הנפלט והשטף שמגיע אל משטח העבודה',
    seq(5,i=>bulb(43+61*i,28,!one||i===2)+(!one||i===2?l('M'+(43+61*i)+' 40l-25 58m25 -58l25 58',gold,2):''))
    +l('M13 105H317',green,5)
    +t(165,137,one?(view==='efficiency'?'P₁ = Φ₁ / ηE':'Φ₀ = ?'):back?'E ≈ 600 lx':view==='surface'?'E × A':unknown?'n = 45    ·    Φ₀ = ?':'n = 45',green,18)
    +(one?tag(222,60,97,view==='efficiency'?'ηE · lm/W':'× 1',blue):view==='surface'?'':rect(14,57,302,27,paper)+t(165,76,back?'k · η% / 100':'ΦT = n · Φ₀',blue,17)));
}
function spacing(v){
  const n=v==='length'?9:5,d=288/n;
  return svg(124,'חצי מרווח מהקיר בשני הקצוות',
    p('M21 19V86M309 19V86M21 53H309',grey)
    +seq(n,i=>bulb(21+(i+.5)*d,53))
    +l('M21 32h'+d/2+'M309 32h-'+d/2,green,4)+t(38,20,'2.5 m',green,14)+t(289,20,'2.5 m',green,14)
    +l('M'+(165-d)+' 78h'+d,blue)+t(165,111,n+' × 5 m = '+n*5+' m',blue,17));
}
function distribution(view){
  const branch=view==='parallel',all=view==='line';
  if(branch)return svg(143,'חמש נורות במקביל בין מופע לאפס',
    l('M41 24H305',blue,3)+t(19,29,'L1',blue)+p('M41 108H305',grey,3)+t(19,114,'N')
    +seq(5,i=>p('M'+(65+i*55)+' 24V108',ink,2)+dot(65+i*55,24,blue,3)+dot(65+i*55,108,grey,3)+bulb(65+i*55,66))
    +t(165,136,'230 V',green));
  return svg(164,'חלוקה שווה של 45 נורות בשלושה מופעים',
    seq(3,i=>{
      const y=31+48*i,c=colors[i];
      return t(18,y+5,'L'+(i+1),c)+l('M39 '+y+'H80',c)
        +(all?t(57,y-8,'I',c):'')
        +seq(3,j=>rect(86+j*79,y-15,74,30,c,.1)
          +seq(5,k=>dot(96+79*j+13*k,y,c,4.5))
          +(view==='divide'?t(123+j*79,y+27,'Q'+(1+i*3+j),c,13):''));
    }));
}
function compare(row){
  const {view,eq}=row,trip=view.startsWith('test');
  const out=view==='testOut'||view==='outletSafe';
  const raw=trip?eq.trip[0].split('\\quad;\\quad')[out?0:1]:eq[out?'outletCheck':'feederCheck'][0];
  const values=raw.split('\\le').map(parseFloat);
  const labels=trip?['I₂','1.45 I′z']:['Ib','In','I′z'];
  return svg(values.length*43+10,'השוואת זרמי העבודה, הדירוג או הבדיקה לגבול הכבל',
    values.map((n,i)=>t(39,30+i*43,labels[i],ink,15)+meter(77,19+i*43,161,n/values.at(-1),colors[i])+t(283,31+i*43,n+' A',colors[i])).join(''));
}
function fixedLights(view){
  const all=view==='fourRays'||view==='fourW',watts=view.endsWith('W');
  return svg(171,'ארבעת הגופים הקבועים סביב מרכז השולחן',
    rect(10,6,310,158,blue,.045)
    +seq(4,i=>{
      const x=84+(i%2)*162,y=28+114*Math.floor(i/2),lit=!i||all;
      return (lit&&!watts?l('M'+x+' '+y+'L165 85',gold,3):'')+bulb(x,y,lit)
        +(lit&&watts?t(x,y+(i<2?29:-18),'P'+(i+1),green):'');
    })+dot(165,85,green,5)+t(165,108,'A',green));
}
function target(view,v){
  const fill=view!=='target';
  return svg(120,'ההארה שכבר קיימת והחלק החסר להשגת היעד',
    t(84,23,'ארבעה קבועים',blue)+t(245,23,'נייד אחד',green)
    +rect(9,36,151,40,blue,.12)+rect(168,36,151,40,green,fill?.14:.04)
    +t(84,62,v.sum+' lx',blue,18)+t(245,62,fill?v.sum+' lx':'?',green,18)
    +p('M10 80v8H319v-8',ink)+t(165,111,view==='verify'?'2 × '+v.sum+' lx':'יעד כפול',ink));
}
function mobile(view,v){
  const x=91,y=22,ax=x+120*Math.tan(Number(v.mobile)*Math.PI/180);
  const angle=view==='arc'||view==='near';
  const cos=Math.cos(Number(v.mobile)*Math.PI/180);
  return svg(184,'משולש הגוף הנייד ויחס הגובה לאורך קרן האור',
    p('M45 142H213M91 22V142',grey,2,'dash')+p('M91 133H100V142',grey,1.5)
    +l('M91 22L'+ax+' 142',gold,3)+l('M91 22V142',green,3)+bulb(x,y)
    +t(44,94,'2.5 m',green)+dot(ax,142,blue,5)+t(ax+17,148,'A',blue)
    +l('M91 66A44 44 0 0 0 117.7 57',violet,2.4)+t(118,82,'α',violet,17)
    +(view==='near'?l('M91 142H'+ax,blue)+t(139,169,'ℓ = '+v.gap+' m',blue):'')
    +(angle?tag(194,42,130,v.mobile+'°',violet):
      t(254,37,view==='root'?'cos α':'(cos α)³',violet,18)+meter(203,57,105,view==='root'?cos:cos**3,violet)
      +t(255,92,(view==='root'?cos:cos**3).toFixed(4),violet)));
}
function move(view){
  const far=view==='move',x=far?67:160;
  return svg(166,'הזזת גוף שקרינתו אחידה תוך שמירה על אותה נקודת מדידה',
    p('M18 17H312M18 132H312',grey)
    +(far?p('M160 30L208 132',grey,2,'dash')+l('M146 45H83M89 39L83 45L89 51',blue,2.5):'')
    +p('M'+x+' 30V132',grey,1.6,'dash')+l('M'+x+' 30L208 132',gold,3)+bulb(x,30)
    +t(x+56,31,'I · cd',gold)+dot(208,132,green)
    +(view==='direction'?t(208,154,'A'):l('M180 132H236',green,far?3:9)+t(210,155,far?'A · E ↓':'A · E · lx',green))
    +(far?t(262,71,'I = קבוע',blue):''));
}
export function art(row){
  const {view:w,v}=row;
  if(['input','emit','aim','receive'].includes(w))return inputs(w);
  if(['direct','effective','indirect','convert','clearance','fixedHeight'].includes(w))return section(w);
  if(w==='directIndex')return svg(150,'שתי צלעות רוחב וצלע אורך אחת',
    rect(49,26,230,108,blue,.05)+p('M49 26H279V134H49Z')+l('M49 134V26M279 26V134',green)+l('M49 26H279',blue)
    +t(27,85,'a',green,20)+t(301,85,'a',green,20)+t(164,18,'b',blue,20)+t(165,88,'a + a + b',ink,22));
  if(['bounds','ratio','isolate','quarter','index'].includes(w))return ramp(w);
  if(['unknown','surface','fixtureCount','fixtureFlux','efficiency','nominal'].includes(w))return flux(w);
  if(['globe','candela','half','photons'].includes(w))return spread(w);
  if(['supply','line','divide','parallel'].includes(w))return distribution(w);
  if(['totalW','toKW'].includes(w))return svg(115,'מתשע קבוצות של חמש נורות להספק כולל',
    seq(45,i=>dot(15+i%15*21,11+Math.floor(i/15)*18,colors[Math.floor(i/15)],4.6))
    +tag(8,69,126,'45 × 250 W')+l('M140 84H184M177 77L184 84L177 91',green,3)
    +tag(192,69,128,w==='toKW'?'11.25 kW':'11,250 W',green));
  if(w==='install'||w==='bundle')return svg(118,'כבלים רב־גידיים בשכבה אחת על מגש לא מחורר',
    p('M12 40V73H318V40',grey,5)+seq(w==='install'?1:9,i=>{
      const x=(w==='install'?165:33)+33*i;
      return dot(x,54,blue,16.5)+[green,gold,paper].map((c,j)=>dot(x+(j-1)*7,j===1?48:58,c,4.6)).join('')+(w==='bundle'?t(x,102,i+1):'');
    })+t(165,21,w==='install'?'שיטה י״ג':'שכבה אחת',blue));
  if(w==='cross')return table(['מקדם אולם','נצילות'],[['2','60%'],['3','66%']],-1,1);
  if(w==='temp')return table(['אוויר','70 °C','90 °C'],[['30 °C','1.08','1.04'],['35 °C','1.00','1.00'],['40 °C','0.91','0.95']],1,2);
  if(w==='singleCu'||w==='threeCu')return table(['ממ״ר','חד־מופעי','תלת־מופעי'],[['1.5','23 A','21 A'],['2.5','32 A','29 A'],['4','43 A','38 A']],w==='singleCu'?0:2,w==='singleCu'?1:2);
  if(['outletSafe','mainSafe','testOut','testIn'].includes(w))return compare(row);
  if(['oneRay','fourRays','singleW','fourW'].includes(w))return fixedLights(w);
  if(w==='precision')return svg(110,'שתי התוצאות לפי דיוק הזווית',
    [v.angle+'°','48.5°'].map((a,i)=>tag(10,9+50*i,102,a,colors[i])+l('M122 '+(24+50*i)+'h45',colors[i])+tag(180,9+50*i,135,(i?'362.66':v.sum)+' lx',colors[i])).join(''));
  if(['target','missing','verify'].includes(w))return target(w,v);
  if(['cube','root','arc','near'].includes(w))return mobile(w,v);
  if(['direction','patch','move'].includes(w))return move(w);
  return '';
}

const figures={low:['א','v0'],high:['א','v2'],mid:['א','v1'],plan:['א','plan'],side:['א','side'],mobileHeight:['ג','height'],wall:['ג','wall']};
const marks={column:['reflect','column'],mercury:['type','air','mercury'],identical:['efficacy','identical']};
let boardSource;
// Fetch the single existing class drawing on demand. Never insert the rest
// of lesson 4 or let a late response change the current illustration.
function classBoard(el,row,context){
  el.innerHTML=distribution('line');
  boardSource??=fetch('content/power-systems/lesson-04.html',{cache:'no-cache'}).then(async response=>{
    if(!response.ok)throw Error('Lesson 4 unavailable');
    const root=new DOMParser().parseFromString(await response.text(),'text/html');
    if(!root.querySelector('#q6-sld .bar'))throw Error('Class diagram unavailable');
    return root;
  });
  boardSource.then(root=>{
    if(!el.isConnected||el.dataset.view!==row.view)return;
    el.replaceChildren();
    workshop(el,row,{...context,root,chapter:context.chapter.shared});
  }).catch(()=>{
    boardSource=null;
    if(el.dataset.view===row.view)el.innerHTML='<p>השרטוט משיעור 4 לא נטען. אפשר לחזור לשלב או לפתוח את הקישור בפתרון המלא.</p>';
  });
}
export function renderVisual(el,row,context){
  const {chapter,image,parts,setupDiagramViews,animate}=context;
  const w=row.view;
  el.dataset.view=w;
  el.classList.toggle('en-run',animate);
  if(chapter.shared){
    if(w==='proportion')el.innerHTML=svg(183,'יחס צלעות מלבן האולם ובחירת תשע עמודות וחמש שורות',
      p('M48 20H300V160H48Z',grey)+seq(9,i=>dot(62+28*i,20,blue,5))+seq(5,i=>dot(48,34+i*28,green,5))
      +t(174,56,'9',blue,19)+t(74,96,'5',green,19)+t(175,97,'45 m × 25 m',ink,19));
    else if(w==='length'||w==='wall')el.innerHTML=spacing(w);
    else if(w.startsWith('board'))classBoard(el,row,context);
    else if(w==='unknown')el.innerHTML=art(row);
    else workshop(el,row,{...context,chapter:chapter.shared});
    return;
  }
  if(figures[w]){
    const [letter,state]=figures[w];
    borrow(el,parts[letter].node.querySelector('figure[data-study-view]'),state,setupDiagramViews,animate);
    return;
  }
  if(w==='firstThree'||w==='allNine'){
    const fig=borrow(el,parts['ד'].node.querySelector('figure'),null,null,animate);
    if(w==='firstThree'){
      const diagram=fig.querySelector('svg');
      diagram.setAttribute('viewBox','0 0 484 208');
      diagram.setAttribute('aria-label','שלוש היציאות הראשונות של לוח התאורה');
      fig.querySelector('figcaption').remove();
    }
    return;
  }
  const keys=marks[w]||(crops[w]?[w]:[]);
  el.innerHTML=keys.map(k=>crop(image,k)).join('')+art(row);
}

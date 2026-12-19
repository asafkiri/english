import {summerB26} from './concepts-summer-b-2026.mjs?v=ring3';
import {svg,wire,box,t,dot,ink,muted,green,blue,red,mint,pale,dash,tag,vec,arrow} from './concepts-summer-2026.mjs';

const trace=(d,c=blue,w=3)=>wire(d,c,w,'class="en-line" pathLength="1"');
const center=(y,s,c=ink)=>t(180,y,s,c);
const draw=(h,label,body)=>svg(h,label,body).replace('<svg ','<svg class="en-drawing" style="background:white;border-radius:10px" ');
const amber='#995204';
const highlight=([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd05a" fill-opacity=".24" stroke="#bf6500" stroke-width="3" rx="6"/>`;
const path=(d,c,w=7)=>`<g opacity=".84">${trace(d,c,w)}</g>`;
const circle=(x,y,c,r=10)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="white" stroke="${c}" stroke-width="5"/>`;

// Pixel coordinates of page 8. All routes are superimposed on the original image.
// The upper junction is y=447. Opening A at y=580 must leave N intact.
const star=path('M152 227V443',green)+circle(152,312,green,7);
const pen=path('M152 312H437V447',ink);
const neutral=path('M437 447H855V582',blue);
const body=path('M892 619H905V472H531V615H456V628H437',green);
const link=path('M437 628V447',amber);
const local=path('M437 628H431V674',green);
const network=pen+neutral+circle(437,447,blue);
const opened=path('M437 447V558M437 600V628',amber,6)+
  box(428,564,18,32,'white','none',1)+circle(437,560,red,6)+circle(437,598,red,6)+path('M425 571l24 16M425 587l24 -16',red,5);
const soil=wire('M431 685V718H93V480L152 464',red,6,'stroke-dasharray="12 10"')+
  `<path d="M239 718l26 -14v28z" fill="${red}"/>`;
const fault=path('M152 312V285H462V422H831V582L893 619',red)+circle(892,619,red)+
  path('M152 444V312',red)+body+local+soil;
const anchors=[[169,193,110,105],[549,333,54,105],[799,573,103,103],[636,575,119,102],
  [498,502,90,36],[401,614,103,35],[376,642,89,61],[105,396,79,75],[410,373,37,45]];
const partBoxes=[[113,180,408,151],[413,322,353,146],[623,342,369,347],[550,343,369,344],
  [464,438,516,210],[361,497,251,201],[357,549,229,170],[60,289,340,219],[310,278,309,228]];
const partPaths=[
  star, path('M511 364H559M486 393H559M462 422H559M593 364H705M593 393H705M593 422H705',blue,4),
  path('M728 422H831V582',amber,5)+path('M855 582V447H728',blue,5),
  path('M709 365V584M684 393V584M659 422V584',blue,5),
  body, path('M531 519V615H456V628H431V674',green,5)+link,local,path('M152 312V444',green,5),
  pen+path('M437 447H608',blue,5)+link+circle(437,447,amber,7)
];
const overview=[75,178,921,560];
export const crops={
  scanSupply:[[634,100,444,46],[837,103,124,39]],
  scanStar:[[87,178,398,303],[101,396,85,74]],
  scanPhase:[[115,192,704,144],[749,201,49,123]],
  scanBody:[[374,429,609,273],[494,503,99,34],[400,615,112,28]],
  scanMetal:[[96,274,511,420],[399,557,57,44]],
  scanSplit:[[386,289,594,417],[400,377,55,47],[933,431,45,62]],
  scanLoads:[[596,342,395,345],[641,577,110,98],[803,577,95,98]],
  scanPE:[[483,431,507,255],[930,462,45,34]],
  scanA:[[352,325,379,330],[397,556,61,48]],
  scanGiven:[[357,870,553,42],[361,874,110,35],[574,875,43,34]],
  scanLess:[[10,870,354,40],[16,875,60,32]],
  scanThreshold:[[699,906,292,32],[837,908,75,27]],
  scanLoop:[overview],
  scanOpen:[[477,938,434,42],[667,941,161,34],[482,941,111,32]],
  restoreBond:[[371,327,301,345],[400,561,58,44],[402,615,104,30]]
};
const layers={
  scanStar:star,
  scanPhase:path('M151 227H749',amber,5)+path('M151 312H749',blue,5),
  scanBody:body,
  scanMetal:path('M437 628V447V312H152',green)+circle(437,447,green,7),
  scanSplit:network+body+link,
  scanLoads:path('M709 365V584M684 393V584M659 422V584M831 422V582',blue,5),
  scanPE:body+path('M745 619H757V472',green),
  scanA:path('M437 331V447H724',blue,5)+link+circle(437,447,blue,7),
  scanLoop:fault+opened,
  restoreBond:link+path('M437 335V447H665',blue,5)+path('M437 628H456V615H531V471H663',green,5)
};
function scan(image,label,[area,...marks],art=''){
  return `<div class="nt-scan"><svg viewBox="${area.join(' ')}" role="img" aria-label="${label}">
    <image href="${image.getAttribute('src')}" width="${image.getAttribute('width')}" height="${image.getAttribute('height')}"/>
    ${art}${marks.map(highlight).join('')}</svg></div>`;
}
function component(image,n,label){
  return scan(image,label,[partBoxes[n-1],anchors[n-1]],partPaths[n-1]);
}
const controls=(names,label,cols=names.length)=>`<div class="en-choice" dir="ltr" role="group" aria-label="${label}" style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:4px;margin-top:.5rem">
  ${names.map(s=>`<button type="button" style="min-width:0;min-height:44px;line-height:1.2;padding:4px;font-size:.92rem"><bdi>${s}</bdi></button>`).join('')}
  </div>`;
const status='<div role="status" style="margin:.55rem 0 0;text-align:center;font-weight:650"></div>';
function interactive(scene,names,title,show,start=0,columns=names.length){
  scene.innerHTML='<div data-demo></div>'+controls(names,title,columns)+status;
  const buttons=[...scene.querySelectorAll('button')],area=scene.querySelector('[data-demo]'),note=scene.querySelector('[role=status]');
  function select(i){
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    show(i,area,note);
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i));
  select(start);
}
function explore(scene,image,data){
  interactive(scene,Object.keys(data.numbers),'בחרו רכיב לפי המספר באיור',(i,area,note)=>{
    const n=i+1;
    area.innerHTML=component(image,n,'רכיב '+n+' בשאלה');
    const panel=area.querySelector('svg');
    panel.style.aspectRatio='1.65';
    panel.style.height='auto';
    const answer=document.createElement('details');
    answer.className='nt-supplement';
    const title=document.createElement('summary');
    title.textContent='גילוי התפקיד של רכיב '+n;
    answer.append(title,document.createTextNode(data.numbers[n]));
    note.replaceChildren(answer);
  },0,3);
}
function tryBreak(scene,image){
  const captions=['במצב השלם האפס וחיבור האיפוס רציפים.','האפס בכחול נשאר רציף. הקשר בין פס 6 למוליך 9 נקטע.','תקלה נוספת ממופע לגוף סוגרת את הלולאה דרך הקרקע. הקו המקווקו עובר באדמה.'];
  interactive(scene,['שלם','נתק ב־A','נתק ותקלה'],'מצב חיבור האיפוס והבידוד',(i,area,note)=>{
    const route=network+(i===2?fault:body+local)+(i===0?link:opened);
    area.innerHTML=scan(image,captions[i],[overview],route);
    note.textContent=captions[i];
  });
}

export function resistanceCases({u,r0,limit,num,den,ceiling}){
  const low=Math.floor(limit*100)/100;
  return [1,low,limit,low+.01,2].map(r=>{
    const i=u/(r0+r);
    const at=r===limit;
    const v=at?ceiling:i*r;
    return {r,i,v,at,less:r<limit,name:at?num+'/'+den:String(+r.toFixed(2))};
  });
}
function tryResistance(scene,data){
  const list=resistanceCases(data);
  interactive(scene,list.map(x=>x.at?'גבול':x.name),'התנגדות המתקן באוהם',(i,area,note)=>{
    const s=list[i],c=s.less?green:s.at?amber:red;
    const len=285*s.v/75,cut=285*data.ceiling/75;
    const symbol=s.less?'&lt;':s.at?'=':'&gt;';
    const value=Number(s.v.toFixed(3));
    const message=s.less?'מתחת לסף':s.at?'בדיוק בסף. נדרש פחות ממנו.':'מעל הסף';
    area.innerHTML=draw(191,message,
      tag(12,9,161,'RG = '+s.name+' Ω',blue)+tag(186,9,161,'If ≈ '+Number(s.i.toFixed(3))+' A')+
      center(73,'מתח מגע בוולטים')+box(35,94,285,27,'#edf2f7','none',1)+box(35,94,len,27,c,'none',1)+
      wire(`M${35+cut} 84V131`,ink,3)+t(35,146,'0')+t(35+cut,146,data.ceiling)+t(320,146,'75')+
      center(178,`${value} V  ${symbol}  ${data.ceiling} V`,c));
    note.textContent=message;
  },1);
}

// The earth between the electrodes is the reference, not a third resistance.
function series(view,label,data){
  const equal=view.startsWith('fault');
  const moving=['current','substitute','faultI','ttLoop'].includes(view);
  const mark=['touch','substitute'].includes(view);
  const {u,r0,same,faultA}=data;
  const rg=equal||view==='ttLoop'?'RG = '+same+' Ω':'RG';
  const caption=mark?'UT':moving?(equal||view==='ttLoop'?faultA+' A':'If'):'';
  return draw(212,label,
    tag(5,13,95,'כוכב')+tag(260,13,95,'גוף',green)+wire('M52 47V105H308V47',ink,2.5)+
    (moving?trace('M308 47V105H52V47',blue,4)+arrow(180,105,180,blue):'')+
    tag(64,88,93,'R₀ = '+r0+' Ω')+tag(203,88,93,rg,green)+
    (mark?wire('M180 80V68H308V80',green,3)+t(242,58,caption,green):center(64,caption,blue))+
    dot(180,105)+wire('M180 111V134',muted,2,dash)+center(155,'אדמה מרוחקת',muted)+
    wire('M52 167v9h256v-9',ink,2)+center(201,u+' V'));
}
function numberLine(label,data,closed=false){
  const limit=data.limit,x=34+290*limit/2;
  return draw(159,label,center(26,'התנגדות המתקן באוהם')+
    wire('M31 79H331',ink,2)+arrow(331,79,0,ink)+
    trace(`M${x-7} 79H34`,green,6)+
    `<circle cx="${x}" cy="79" r="7" fill="white" stroke="${closed?red:green}" stroke-width="3"/>`+
    wire('M34 73v12M179 73v12M324 73v12',ink,2)+
    t(34,105,'0')+t(179,105,'1')+t(324,105,'2')+t(x,60,data.num+' / '+data.den,green)+
    center(139,closed?'בנקודה הריקה מתקבלים בדיוק 50 וולט':'רק ערכים משמאל לעיגול הפתוח',green));
}
function algebra(view,label,d){
  const {u,r0,ceiling:k,num,den}=d;
  const a=`${u} RG`,b=`${k} RG`;
  if(view==='expand')return draw(173,label,tag(28,10,90,k,green)+t(145,32,'×')+tag(172,10,160,`(${r0} + RG)`)+
    trace('M74 45V76H91V108',green)+trace('M74 76H268V108',green)+
    arrow(91,108,90,green)+arrow(268,108,90,green)+tag(10,122,160,k+' × '+r0+' = '+num,blue)+tag(190,122,160,k+' × RG = '+b,blue));
  const sides={
    multiply:[a+' / ('+r0+' + RG)',k,'× ('+r0+' + RG)', a,num+' + '+b],
    subtract:[a,num+' + '+b,'− '+b,a+' − '+b,num],
    collect:[a+' − '+b,num,'',den+' RG',num],
    divide:[den+' RG',num,'÷ '+den,'RG',num+' / '+den]
  }[view];
  const [left,right,op,newLeft,newRight]=sides;
  return draw(157,label,
    tag(7,9,151,left)+tag(202,9,151,right)+center(32,'&lt;')+
    [83,277].map(x=>trace('M'+x+' 46V100',green)+arrow(x,99,90,green)+
      (op?box(x-59,58,118,26,mint,'none',4)+t(x,77,op,green):'')).join('')+
    tag(7,115,151,newLeft,blue)+tag(202,115,151,newRight,blue)+center(138,'&lt;'));
}

function differential(leak,label){
  const flow=leak?'I − IΔ':'I';
  return draw(205,label,tag(7,66,70,'מקור')+tag(276,66,77,'צרכן')+
    wire('M44 66V40H313V66M44 100V131H313V100',ink,2)+
    box(134,12,74,146,'#f4f7fc',muted,30)+
    trace('M44 40H313',blue,4)+trace('M313 131H44',green,4)+
    arrow(176,40,0,blue)+arrow(176,131,180,green)+
    t(88,28,'I',blue)+t(85,154,flow,green)+t(171,90,'חיישן')+
    (leak?trace('M341 100V182H254',red)+arrow(254,182,180,red)+t(292,171,'IΔ',red)+t(200,188,'לקרקע',red):center(189,'הזרמים מאזנים זה את זה',green)));
}

export function diagram(view,label,d){
  if(['series','current','touch','substitute','faultR','faultI','ttLoop'].includes(view))return series(view,label,d);
  if(['multiply','expand','subtract','collect','divide'].includes(view))return algebra(view,label,d);
  if(['conclusion','endpoint'].includes(view))return numberLine(label,d,view==='endpoint');
  switch(view){
    case 'statute':return draw(144,label,center(24,'תנאי להארקת המבנה באיפוס')+
      tag(75,34,210,'RG ≤ 20 Ω',blue)+center(94,'דרישת מתח המגע בשאלה')+tag(75,102,210,'UT &lt; '+d.ceiling+' V',green));
    case 'examples':return draw(162,label,center(25,'אלקטרודת המקור נשארת קבועה')+
      [1,2].map((r,i)=>tag(18,41+i*60,132,'R₀ = '+d.r0+' Ω',blue)+wire('M150 '+(58+i*60)+'H210')+
        dot(180,58+i*60)+tag(210,41+i*60,132,'RG = '+r+' Ω',green)).join(''));
    case 'less':return draw(152,label,
      center(27,'מתח מגע בוולטים')+wire('M22 82H338',ink)+trace('M22 82H211',green,6)+
      wire('M228 82H338',red,5)+`<circle cx="220" cy="82" r="7" fill="white" stroke="${red}" stroke-width="3"/>`+
      t(220,62,d.ceiling)+t(111,117,'קטן מהסף',green)+t(281,117,'מעל הסף',red));
    case 'time':case 'checkTime':{
      const check=view==='checkTime';
      return draw(159,label,
        tag(8,15,144,check?'עכבת לולאה':d.faultA+' A',blue)+vec(157,32,192,32)+tag(202,15,148,'אופיין המבטח')+
        trace('M276 50V79H180V100')+arrow(180,99,90,blue)+tag(70,111,220,check?'t ≤ 5 s':'t = ?',check?green:red));
    }
    case 'stop':return draw(144,label,tag(100,11,160,'ליקוי בהגנה',red)+vec(180,48,180,86,red)+tag(49,98,262,'הפסקת השימוש בחלק הפגום',red));
    case 'ttPath':return draw(190,label,tag(6,14,137,'גוף מתכתי',green)+tag(209,14,144,'כוכב המקור')+
      trace('M75 49V113',green)+wire('M281 49V113')+
      [75,281].map(x=>wire(`M${x-15} 113h30m-25 6h20m-15 6h10`,ink,2.5)).join('')+
      wire('M75 134V164H281V134',muted,2,dash)+t(111,92,'RG',green)+t(252,92,'R₀')+
      box(139,148,83,30,'white','none')+center(169,'אדמה'));
    case 'ttLimit':return draw(146,label,
      center(24,'שני תנאים להארקת הגנה')+tag(13,40,152,'אלקטרודה',green)+tag(195,40,152,'ניתוק במועד',amber)+
      trace('M89 75V92',green)+trace('M271 75V92',amber)+tag(13,94,152,d.same+' Ω ≤ 5 Ω',green)+tag(195,94,152,'דורש בדיקה',amber));
    case 'balanced':case 'leak':return differential(view==='leak',label);
    case 'review':return draw(180,label,
      center(21,'אותו גוף · שתי בדיקות')+tag(7,36,162,'זרם הפעלה',blue)+tag(191,36,162,'זרם תקלה',red)+
      t(88,97,d.sample+' A',blue)+t(272,97,d.faultA+' A',red)+
      t(88,120,'× '+d.same+' Ω',blue)+t(272,120,'× '+d.same+' Ω',red)+
      tag(7,136,162,d.product+' V',blue)+tag(191,136,162,d.faultV+' V',red));
    default:throw Error('No earthing view for '+view);
  }
}

export function renderVisual(scene,row,{parts,image,animate,chapter,setupDiagramViews}){
  const {view,label,data}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(view==='explore')return explore(scene,image,data);
  if(view==='tryBreak')return tryBreak(scene,image);
  if(view==='tryResistance')return tryResistance(scene,data);
  if(/^loop[01]$/.test(view)){
    const figure=parts.ג.node.querySelector('figure[data-study-view]').cloneNode(true);
    figure.classList.add('nt-shared-figure');
    figure.classList.remove('study-started');
    figure.dataset.studyView='v'+view.at(-1);
    setupDiagramViews(figure);
    scene.append(figure);
    return;
  }
  if(crops[view]){
    scene.innerHTML=scan(image,label,crops[view],layers[view]);
    if(view==='scanGiven')scene.insertAdjacentHTML('beforeend',scan(image,'מתח המגע יהיה פחות',crops.scanLess)+scan(image,'סף מתח המגע מהשאלה',crops.scanThreshold));
  }
  else if(/^part[1-9]$/.test(view))scene.innerHTML=component(image,Number(view.at(-1)),label);
  else{
    const bank=/^bank(\d)(\d)$/.exec(view);
    const shared=summerB26.get(chapter.id);
    scene.innerHTML=bank?shared[bank[1]].states[bank[2]].art:view==='blind'?shared[0].check.art:diagram(view,label,data);
    const drawing=scene.querySelector('svg');
    drawing.classList.add('en-drawing');
    drawing.style.background='white';
    drawing.style.borderRadius='10px';
  }
  if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches||scene.querySelector('.en-line'))return;
  scene.querySelector('rect[stroke="#bf6500"],:scope > svg rect:last-of-type')?.animate(
    [{opacity:.25},{opacity:1},{opacity:.4},{opacity:1}],{duration:1500});
}

// Narrated view uses the same original scan coordinates and routes.
export function narrationCrop(view){
  if(/^part[1-9]$/.test(view)){
    const i=+view.at(-1)-1;
    return {area:partBoxes[i],marks:[anchors[i]],art:partPaths[i]};
  }
  const [area,...marks]=crops[view];
  return {area,marks,art:layers[view]||''};
}

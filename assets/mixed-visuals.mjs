import {summerB26} from './concepts-summer-b-2026.mjs?v=ring3';
import {svg,wire,box,t,dot,ink,muted,green,blue,red,mint,pale,dash,tag,arrow} from './concepts-summer-2026.mjs';

const trace=(d,c=blue,w=3)=>wire(d,c,w,'class="en-line" pathLength="1"');
const mid=(y,s,c=ink)=>t(180,y,s,c);
const draw=(h,label,body)=>svg(h,label,body).replace('<svg ','<svg class="en-drawing" style="background:white;border-radius:10px" ');
const mark=([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd05a" fill-opacity=".28" stroke="#bf6500" stroke-width="1.8" rx="3"/>`;

// Scan rectangles are in a 72% preview of each original. Scale them together
// with the image to keep bridges, wires and text aligned at every zoom level.
export const crops={
  scanTime:[[40,562,359,44],[103,568,185,26]],
  scanMetal:[[387,74,360,31],[474,76,258,23]],
  scanSize:[[548,612,207,133],[574,649,147,27]],
  scanGarage:[[91,813,377,46],[111,820,175,31]],
  scanDistance:[[307,853,441,40],[336,858,241,29]],
  scanBond:[[311,972,415,36],[488,977,193,27]],
  scanCap:[[423,5,364,66],[472,10,112,30],[541,38,62,27]],
  scanCapValue:[[484,36,277,33],[544,39,58,26]],
  scanFormula:[[269,60,190,60],[308,62,113,51]],
  scanR:[[445,145,304,138],[665,215,35,30]],
  scanUnits:[[550,175,194,113],[637,184,68,29],[637,250,69,29]],
  scanRChoice:[[513,145,225,138],[632,216,100,28]],
  scanPumps:[[177,470,465,222],[309,650,236,34]],
  scanC20:[[192,492,245,120],[225,502,62,72]],
  scanBranch:[[181,493,403,189],[311,599,53,56]],
  scanOther:[[335,731,394,140],[697,735,26,26],[697,792,26,23],[697,846,26,22]],
  scanRule:[[345,754,391,41],[570,761,157,31]],
  scanPlate:[[33,46,401,207],[58,103,350,33]],
  scanDelta:[[46,92,369,56],[79,108,31,22],[187,109,23,22],[301,108,41,23]],
  scanStar:[[46,92,369,56],[119,108,46,22],[216,109,27,22],[346,108,46,23]],
  scanSupply:[[174,254,418,66],[246,259,60,29],[302,286,272,27]],
  scanEnds:[[302,342,270,117],[356,360,141,38],[361,364,31,31],[407,403,34,34]],
  scanAnswer:[[295,342,276,121],[359,399,136,42]]
};
const routes={
  scanC20:trace('M205 558H235L264 547',blue,4)+trace('M278 558H420',blue,4),
  scanBranch:trace('M203 558H235L264 547M278 558H336V604',blue,4)+arrow(336,599,90,blue),
  scanAnswer:trace('M376 412H474',green,5)
};
function scan(image,label,[area,...marks],art=''){
  const size=a=>Number(image.getAttribute(a))*.72;
  return `<div class="nt-scan"><svg viewBox="${area.join(' ')}" role="img" aria-label="${label}">
    <image href="${image.getAttribute('src')}" width="${size('width')}" height="${size('height')}"/>
    ${marks.map(mark).join('')}${art}</svg></div>`;
}

const interval=(size,d)=>(d.k*size/d.amps)**2;
function endurance(size,d){
  const time=interval(size,d),ok=time>=d.seconds,c=ok?green:red;
  const scale=284/Math.max(1,time*1.15),threshold=33+d.seconds*scale;
  return draw(153,'זמן עמידה של כבל בחתך '+size+' ממ״ר',
    mid(23,'חתך בממ״ר וזמן עמידה בשניות')+
    tag(24,34,133,size+' mm²',blue)+tag(194,34,142,time.toFixed(3)+' s',c)+
    box(33,85,284,20,'#edf2f7')+box(33,85,time*scale,20,ok?mint:'#ffe7df',c)+
    wire(`M${threshold} 73v45`,ink,2,dash)+t(threshold,137,d.seconds+' s')+t(33,136,'0'));
}

export function discharge(d,rms){
  const peak=rms*Math.SQRT2;
  return {peak,end:peak*Math.exp(-d.seconds/(d.resistor*d.C)),
    max:-d.seconds/(d.C*Math.log(d.target/peak))};
}
function voltage(d,rms){
  const {peak,end,max}=discharge(d,rms),c=end>d.target?red:green;
  const x=180+980*(end-d.target);
  return draw(202,'מתח הקבל בסוף הדקה ביחס לסף',
    tag(9,10,158,'U₀ = '+peak.toFixed(2)+' V',blue)+tag(184,10,167,'R = '+d.resistor/1000+' kΩ',blue)+
    mid(70,'הגדלה סביב סף הפריקה')+wire('M20 115H340',muted,2)+
    wire('M180 84V128',ink,2,dash)+t(180,148,d.target+' V')+
    t(x,98,end.toFixed(2)+' V',c)+dot(x,115,c)+mid(181,'Rmax = '+(max/1000).toFixed(2)+' kΩ',c));
}
function demo(scene,title,choices,render,initial=0){
  scene.innerHTML=`<div data-demo></div><div role="group" dir="ltr" aria-label="${title}" class="en-choice" style="margin:.5rem 0;gap:4px">
    ${choices.map(n=>`<button type="button" style="min-width:0;min-height:44px;padding:5px;flex:1;font-size:.94rem"><bdi>${n}</bdi></button>`).join('')}
    </div><div role="status" style="text-align:center;font-weight:650"></div>`;
  const buttons=[...scene.querySelectorAll('button')];
  function choose(i){
    const [art,text]=render(i);
    scene.querySelector('[data-demo]').innerHTML=art;
    scene.querySelector('[role=status]').textContent=text;
    buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
  }
  buttons.forEach((b,i)=>b.onclick=()=>choose(i));
  choose(initial);
}

function experiment(scene,image,view,d){
  switch(view){
    case 'trySize':{
      const sizes=[35,...d.sizes,120,150];
      return demo(scene,'שטח חתך במילימטרים רבועים',sizes,i=>{
        const size=sizes[i];
        return [endurance(size,d),interval(size,d)<d.seconds?'זמן העמידה קצר מדי':
          size===d.sizes[1]?'החתך המזערי שעומד בדרישה':'עומד בדרישה, אך קיים חתך מתאים קטן יותר'];
      },2);
    }
    case 'tryBond':return demo(scene,'מסלולי זרם העבודה',['קשר יחיד','קשר נוסף'],i=>[
      draw(155,'מוליך האפס ומוליך ההגנה אחרי האיפוס',
        t(59,24,'מקור')+t(302,24,'צרכן')+t(24,55,'N',blue)+t(23,120,'PE',green)+
        wire('M44 50H321',blue)+wire('M44 114H321',green)+wire('M66 50V114',ink,5)+
        arrow(140,50,180,blue)+arrow(280,50,180,blue)+dot(66,50)+dot(66,114)+
        (i?trace('M255 50V114H66V50',red,4)+arrow(255,84,90,red)+arrow(168,114,180,red)+arrow(66,84,-90,red)+dot(255,50,red):'')+
        mid(144,i?'נוצר מסלול מקביל':'מסלול חזרה יחיד',i?red:green)),
      i?'חלק מהזרם עלול לחזור דרך ההגנה.':'זרם העבודה חוזר דרך האפס.'
    ]);
    case 'tryR':return demo(scene,'מתח מופע יעיל',[d.rms+' V','400 / √3 V'],i=>{
      const rms=i?400/Math.sqrt(3):d.rms;
      return [voltage(d,rms),discharge(d,rms).end>d.target?'מעל הגבול אחרי דקה':'מתחת לגבול אחרי דקה'];
    });
    case 'tryPump':return demo(scene,'זרם המנוע בדוגמה',['7 A','10 A'],i=>{
      const current=[7,10][i];
      return [draw(160,'השוואת זרם המנוע לדירוגים שונים',
        [7,20].map((limit,j)=>{
          const y=32+74*j,c=current>limit?red:green;
          return t(180,y-9,j?'הקו המשותף':'המנוע הפעיל')+
            box(32,y,294,19,'#e8eff7')+box(32,y,14*current,19,c,c)+
            wire('M'+(32+limit*14)+' '+(y-6)+'v32',ink,2,dash)+
            t(32+limit*14,y+42,limit+' A')+t(61,y+15,current+' A','white');
        }).join('')),i?'מעל דירוג המנוע ועדיין מתחת לדירוג המא״ז.':'המנוע בזרם הנקוב שלו.'];
    });
    case 'tryLinks':return demo(scene,'איור מתוך הבחינה',[1,2,3,4],i=>{
      const y=[355,467,588,701][i];
      const notes=['כוכב. שלושת הקצוות התחתונים מחוברים יחד.',
        'משולש. כל גשר מחבר קצה של סליל לכניסה של סליל אחר.',
        'גם הכניסות העליונות מגושרות. כך נוצר קצר בין המופעים.',
        'כל סליל מגושר בין שני קצותיו שלו. אין נקודת כוכב.'];
      return [scan(image,'איור '+(i+1),[[298,y-9,276,119],[359,y+20,137,49]]),notes[i]];
    },1);
    default:throw Error('Unknown experiment '+view);
  }
}

export function diagram(view,label,d){
  switch(view){
    case 'factor':return draw(125,label,
      tag(4,51,140,'אלומיניום',blue)+tag(191,4,160,'90 °C',blue)+
      trace('M144 68H190M271 38V51')+box(191,51,160,35,mint,green)+
      t(271,74,'k = '+d.k,green)+mid(113,'שורת המוליך ועמודת הבידוד'));
    case 'timeLimit':return draw(145,label,
      t(172,24,'עד הניתוק')+wire('M32 47H324',muted,2)+
      trace('M32 47H206',blue,7)+wire('M206 33V114',ink,2,dash)+
      t(32,75,'0')+t(245,53,d.seconds+' s',blue)+
      trace('M32 99H206',green,6)+wire('M206 99H320',green,4,dash)+arrow(320,99,0,green)+
      mid(134,'זמן העמידה הדרוש לכבל',green));
    case 'root':case 'isolate':return draw(121,label,
      mid(23,view==='root'?'אותה פעולה בשני האגפים':'כפל בזרם ואז חילוק במקדם')+
      [9,209].map((x,i)=>tag(x,39,142,view==='root'?'√':'× Iₖ  ÷ k',blue)+
        t(x+71,102,(view==='root'?['√t','kS / Iₖ']:['Iₖ √t / k','S'])[i],green)).join('')+
      mid(62,'≤')+mid(102,'≤'));
    case 'minimum':{
      const [a,b]=d.sizes,x=51+258*(d.minimum-a)/(b-a);
      return draw(121,label,mid(23,'חתך במילימטרים רבועים')+
        wire('M51 72H309',muted,3)+trace('M'+x+' 72H309',green,6)+
        dot(x,72,ink)+t(x,57,d.minimum.toFixed(2))+dot(51,72,red)+dot(309,72,green)+
        t(51,101,a,red)+t(309,101,b,green));
    }
    case 'thin':return endurance(d.sizes[0],d);
    case 'capStar':return draw(185,label,
      [[180,18],[55,161],[305,161]].map(([x,y],i)=>{
        const c=i?muted:blue;
        return `<g transform="translate(180 101) rotate(${[0,-118,118][i]})">`+
          wire('M0 0V-36M-17 -36H17M-17 -46H17M0 -46V-'+(i?112:78),c,i?2.5:4)+'</g>'+
          t(x,y,'L'+(i+1),c);
      }).join('')+dot(180,101)+t(273,60,'C = '+d.micro+' µF',blue)+t(273,84,d.rms+' V',blue)+
      mid(173,'נקודת כוכב'));
    case 'wave':{
      const u0=d.rms*Math.SQRT2;
      const sine=Array.from({length:121},(_,i)=>(i?'L':'M')+(20+2.62*i)+' '+(114-66*Math.sin(Math.PI*i/60))).join('');
      return draw(201,label,wire('M15 114H344',muted,2)+wire('M20 67H341',green,2,dash)+
        trace(sine)+dot(98.6,48,red)+t(100,31,u0.toFixed(2)+' V',red)+t(273,55,d.rms+' V',green)+
        t(80,154,'שיא',red)+t(80,179,'ערך יעיל',green));
    }
    case 'target':return draw(166,label,
      t(67,25,'ניתוק')+t(283,25,'סוף הדקה')+
      tag(5,38,133,'0 s',blue)+tag(218,38,137,d.seconds+' s',blue)+
      trace('M138 55H208')+arrow(208,55,0,blue)+
      tag(5,86,133,(d.rms*Math.SQRT2).toFixed(2)+' V',ink)+tag(218,86,137,'≤ '+d.target+' V',green)+
      mid(148,'מתח בין הדקי הקבל'));
    case 'log':return draw(146,label,
      mid(22,'היחס בין המתח הסופי להתחלתי')+
      wire('M35 60H320',muted,2)+dot(35,60)+dot(320,60)+dot(35+285*d.target/(d.rms*Math.SQRT2),60,blue)+
      t(35,86,'0')+t(320,86,'1')+t(84,49,'≈ '+(d.target/(d.rms*Math.SQRT2)).toFixed(3),blue)+
      tag(8,101,142,'ln < 0',red)+tag(208,101,144,'R > 0',green)+mid(124,'−'));
    case 'resLimit':{
      const max=discharge(d,d.rms).max/1000,x=36+5.65*max;
      return draw(116,label,mid(24,'התנגדות בקילו־אוהם לפי זמן הפריקה')+
        trace('M36 69H'+x,green,6)+wire('M'+x+' 69H319',red,5)+dot(x,69)+
        t(36,95,'0')+t(x,54,max.toFixed(2))+t(319,95,'50')+t(124,53,'בתחום',green));
    }
    case 'loss':return draw(144,label,
      mid(22,'הספק בנגד אחד בזמן ההזנה')+
      [d.resistor,24.7].map((r,i)=>{
        const y=37+51*i,c=i?red:green;
        return tag(9,y,135,r+' Ω',blue)+wire('M144 '+(y+17)+'h63',c)+
          arrow(202,y+17,0,c)+tag(214,y,137,(d.rms**2/r).toFixed(i?0:2)+' W',c);
      }).join(''));
    case 'exceptions':return draw(161,label,
      mid(22,'גבולות ההקלה לעומת הנתונים')+
      t(83,48,'הספק מנוע')+t(277,48,'דירוג המבטח')+
      tag(8,60,151,'≤ 0.5 kW',green)+tag(200,60,151,'≤ 10 A',green)+
      tag(8,111,151,'3 kW',red)+tag(200,111,151,'20 A',red));
    default:throw Error('Unknown diagram '+view);
  }
}

export function renderVisual(scene,row,{parts,image,animate,chapter,setupDiagramViews}){
  const {view,label,data}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(view.startsWith('try'))return experiment(scene,image,view,data);
  if(view.startsWith('shared')){
    const figure=parts[chapter.letter].node.querySelector('figure[data-study-view]').cloneNode(true);
    figure.classList.add('nt-shared-figure');
    figure.classList.remove('study-started');
    figure.dataset.studyView='v'+view.at(-1);
    setupDiagramViews(figure);
    scene.append(figure);
    return;
  }
  if(crops[view])scene.innerHTML=scan(image,label,crops[view],routes[view]);
  else if(view.startsWith('bank')){
    scene.innerHTML=summerB26.get(chapter.id)[view[4]].states[view[5]].art;
    const drawing=scene.querySelector('svg');
    drawing.classList.add('en-drawing');
    drawing.style.background='white';
    drawing.style.borderRadius='10px';
  }else scene.innerHTML=diagram(view,label,data);
  if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!scene.querySelector('.en-line')){
    scene.querySelector('rect[stroke="#bf6500"]')?.animate(
      [{opacity:.25},{opacity:1},{opacity:.45},{opacity:1}],{duration:1350});
  }
}

// Keep all highlights in the original coordinate system of this preview.
export function narrationCrop(view){
  const [area,...marks]=crops[view];
  return {area,marks,art:routes[view]||''};
}

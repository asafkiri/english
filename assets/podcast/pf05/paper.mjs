// The 2019 paper has one photograph. Both overlays use its original pixel grid.
import {C,B,G,O,S,V,P,PO,W,box,line,dot,arrow,path,label,ramp} from '../busbars/ink.mjs';

const src='content/exams/2019/originals/summer-a/q6-original.webp';
const width=1201,height=987,title='קיץ 2019 מועד א׳ · שאלה 6';
const prompts=[[462,650,575,32],[689,688,348,31],[523,724,514,31],[221,760,816,66]];
// First rectangle is the readable excerpt. The others locate the spoken data in it.
const fields={
  intro:[[839,149,271,62],[891,161,168,41]],
  pfScan:[[537,214,167,103],[542,219,161,38],[539,274,161,39]],
  mainScan:[[99,210,362,54],[101,220,115,34]],
  deltaScan:[[466,314,350,52],[468,323,88,36]],
  ohm:[[681,361,390,58],[683,369,160,36]],
  time:[[144,551,315,66],[166,570,128,33]],
  endScan:[[458,539,510,90],[821,563,144,40],[470,565,131,38]],
  delta:[[291,415,355,54],[292,423,134,37]],
  frequency:[[846,462,231,58],[899,472,146,37]],
  excess:[[519,757,436,40],[701,761,212,31]],
  a:[[453,637,598,49],prompts[0]],
  b:[[680,684,371,37],prompts[1]],
  c:[[515,720,537,39],prompts[2]],
  d:[[217,756,835,81],prompts[3]]
};
const sections=['a','b','c','d'];
const targets={
  a:['mainScan'],b:['deltaScan','ohm','time','endScan','delta','frequency'],
  c:['pfScan'],d:['excess']
};
const marks=phase=>fields[phase].slice(1);
const subject=phase=>sections.find(key=>phase===key||targets[key].includes(phase));
const round=x=>Math.round(x*10)/10;
const sectionTitle=k=>'סעיף '+'אבגד'[sections.indexOf(k)]+'׳';
function mark([x,y,w,h],colour,t=60,delay=0,stroke=3.5) {
  const q=ramp(t,delay,.82),size=round(w*(.08+.92*q));
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+colour+'" fill-opacity=".08" stroke="'+colour+'" stroke-width="'+stroke+'"/>'+
    '<rect x="'+round(x+w-size)+'" y="'+y+'" width="'+size+'" height="'+h+'" rx="4" fill="#ffc62e" fill-opacity=".29"/>';
}

// A player with no source metadata calls (viewer, phase) directly.
export function markPaper(viewer,section,phase) {
  const pages=viewer?.querySelector('.fi-pages'), image=pages?.querySelector('img');
  if(!image||+image.getAttribute('width')!==width||+image.getAttribute('height')!==height||
    pages.querySelector('[data-pf05-marks]'))return;
  const name=phase??section;
  const key=Object.hasOwn(fields,name)?name:sections[section]??'intro';
  const part=subject(key);
  const heading=part?title+' · '+sectionTitle(part):title;
  const focus=(sections.includes(key)?targets[key]:[key]).flatMap(marks);
  const rects=focus.map(r=>mark(r,O)).join('')+(part?
    '<g fill="'+G+'" stroke="'+G+'" fill-opacity=".1" stroke-width="3.5">'+
      box(...prompts[sections.indexOf(part)],G,5,G,3.5)+'</g>':'');
  viewer.setAttribute('aria-label',heading);
  pages.style.position='relative';
  pages.insertAdjacentHTML('beforeend','<svg data-pf05-marks aria-hidden="true" viewBox="0 0 '+width+' '+height+'" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">'+rects+'</svg>');
  const overlay=pages.lastElementChild;
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.style.cssText='font-size:.85rem;padding-inline:5px;';
  const show=visible=>{
    overlay.style.display=visible?'':'none';
    toggle.setAttribute('aria-pressed',String(visible));
    toggle.textContent=visible?'הסתר סימון':'הצג סימון';
  };
  show(true);
  toggle.onclick=()=>show(overlay.style.display==='none');
  viewer.querySelector('[data-close]').before(toggle);
  const subtitle=document.createElement('strong');
  subtitle.dir='rtl';
  subtitle.textContent=heading;
  subtitle.style.cssText='display:block;text-align:center;color:#143652;background:#eef9f6;font-size:.88rem;padding:4px 2px;';
  const view=viewer.querySelector('.bank-viewer-scroll');
  view.before(subtitle);
  // On a short landscape display the target may be below the fold.
  const [,y,,h]=sections.includes(key)?prompts[sections.indexOf(key)]:focus[0];
  view.scrollTop=(y+h/2)/height*pages.clientHeight-view.clientHeight/2;
}

function capacitor(x,y) {
  return line(x,y-24,x,y-7,G,4)+line(x-19,y-7,x+19,y-7,G,5)+
    line(x-19,y+7,x+19,y+7,G,5)+line(x,y+7,x,y+24,G,4);
}

function legend(phase,t) {
  const f=ramp(t,0,2.15);
  if(phase==='intro'){
    return ['שיטות קיזוז','הספק הסוללה','הספק פעיל','פיצוי יתר'].map((word,i)=>{
      const x=621-i*174,on=t>=i*.55;
      return dot(x,279,31,on?G:P)+label(x,289,'אבגד'[i]+'׳',30,on?W:S)+label(x,358,word,25,on?C:S)+
        (i<3?arrow(x-45,279,x-125,279,on?G:S,3):'');
    }).join('');
  }
  if(phase==='pfScan'){
    return [0.78,0.92].map((v,i)=>{
      const y=255+i*89,c=i?G:V;
      return label(604,y+10,i?'אחרי':'לפני',29,c)+box(146,y-12,359,25,P)+
        box(146,y-12,round(359*v*(.35+.65*ramp(t,i*1.18,.9))),25,c)+label(81,y+10,v.toFixed(2),29,c);
    }).join('');
  }
  if(phase==='mainScan'||phase==='a'){
    const names=['לוח ראשי','לוח משנה',phase==='a'?'צרכן':'מנוע'];
    let s=label(65,262,'רשת',25)+arrow(34,294,123,294,C,4)+line(122,294,622,294,C,5);
    for(const [i,x] of [174,401,623].entries()){
      const lit=phase==='mainScan'?i===0:i===Math.round(f*2);
      s+=label(x,262,names[i],27,lit?G:C)+dot(x,294,lit?11:7,lit?G:C);
      if(lit)s+=line(x,294,x,332,G,4)+capacitor(x,351)+dot(x,294,17+6*f,'none',G,3);
    }
    return s;
  }
  if(phase==='deltaScan'||phase==='delta'){
    let s='';
    for(let i=0;i<3;i++){
      const x=[171,258,84][i],y=[230,371,371][i],a=[58.3,180,301.7][i],d=i===1?174:166;
      s+='<g transform="translate('+x+' '+y+') rotate('+a+')">'+line(0,0,d/2-24,0,C,4)+
        line(d/2+24,0,d,0,C,4)+'<g transform="translate('+d/2+' 0) rotate(90)">'+capacitor(0,0)+'</g></g>'+
        dot(x,y,8,C);
      if(f*3>=i)s+=dot(x,y,15,'none',G,3);
    }
    return s+label(484,289,'חיבור משולש',29,G)+label(486,348,phase==='delta'?'400 V':'כל קבל בין שני מופעים',29);
  }
  if(phase==='ohm'){
    return path('M98 282V240H264V306M98 330V371H264V306',C,4)+
      capacitor(98,306)+box(243,267,42,78,PO,3,O,4)+
      dot(264,306,51+7*f,'none',O,3)+label(491,287,'נגד במקביל לכל קבל',28)+label(491,344,'62.5 kΩ',32,O);
  }
  if(phase==='time'){
    let clock=dot(155,306,77,P,S,4)+dot(155,306,6,C);
    for(let i=0;i<12;i++)clock+='<g transform="rotate('+(i*30)+' 155 306)">'+line(155,238,155,249,S,3)+'</g>';
    clock+='<g transform="rotate('+round(30*f)+' 155 306)">'+arrow(155,306,155,244,G,5,13)+'</g>';
    return clock+label(464,284,'זמן הפריקה בשאלה',28)+label(464,339,'חמש דקות',32,G);
  }
  if(phase==='endScan'){
    const point=q=>[round(90+318*q),round(372-136*Math.exp(-Math.log(566/50)*q))];
    let s=arrow(90,372,457,372,C,3)+arrow(90,372,90,217,C,3)+label(46,246,'566',25,V)+label(46,363,'50',25,G);
    s+=path('M'+Array.from({length:61},(_,i)=>point(i/60).join(' ')).join('L'),B,5)+
      line(90,360,408,360,G,2,'5 4')+dot(...point(0),6,V)+dot(...point(f),10,G);
    return s+label(576,271,'בתחילת הפריקה',24,V)+label(576,307,'566 V',30,V)+label(576,351,'כעבור חמש דקות',24,G)+label(576,386,'50 V',30,G);
  }
  if(phase==='frequency'){
    const point=q=>[round(35+347*q),round(301-54*Math.sin(4*Math.PI*q))];
    return line(35,301,391,301,S,2)+path('M'+Array.from({length:91},(_,i)=>point(i/90).join(' ')).join('L'),B,5)+
      dot(...point(ramp(t,0,1.9)),9,G)+label(549,284,'תדר הרשת',29)+label(549,343,'50 Hz',35,B);
  }
  if(phase==='excess'||phase==='d'){
    const y=304+round(65*f);
    return line(38,304,345,304,C,3)+arrow(91,304,91,230,O,6)+label(66,258,'Q',25,O)+
      line(91,230,244,230,S,2,'4 6')+arrow(244,230,244,y,G,6)+label(280,273,'Q',26,G)+label(299,281,'C',19,G)+
      label(506,283,'פיצוי יתר',30,G)+label(506,337,'מה יקרה למנועים?',27,C);
  }
  return label(360,307,phase==='b'?'מהו ההספק של שלושת הקבלים יחד?':'מהו ההספק הפעיל בקו המזין?',28,G);
}

// The crop, the highlighter stroke and the drawing are all driven by the same media time.
export function crop(phase,seconds=0) {
  const key=Object.hasOwn(fields,phase)?phase:'intro';
  const [[x,y,w,h],...regions]=fields[key];
  const scale=Math.min(680/w,144/h),sw=round(w*scale),sh=round(h*scale);
  const note=sections.includes(key)?sectionTitle(key):'צילום השאלה';
  return box(0,0,720,410,W,0)+label(489,39,title,26,C)+label(125,39,note,25,G)+
    box(10,53,700,152,P,12)+
    '<svg x="'+round((720-sw)/2)+'" y="'+round(129-sh/2)+'" width="'+sw+'" height="'+sh+'" viewBox="'+[x,y,w,h].join(' ')+'" overflow="hidden">'+
      '<image href="'+src+'" width="'+width+'" height="'+height+'"/>'+
      regions.map((r,i)=>mark(r,O,seconds,i*1.19,round(3.4/scale))).join('')+
    '</svg>'+legend(key,seconds);
}

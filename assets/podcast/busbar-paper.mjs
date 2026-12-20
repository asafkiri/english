// Lesson 9. These two immutable scans are shared with the exam bank.
// Rectangles were measured on half-size copies. A single scale transform
// aligns them to the original page, even when the question viewer zooms.
const office='2023-spring-b-2', panels='2026-summer-a-3';
export const busbarPapers = {
  [office]: {id:office,label:'השאלה המלאה',title:'אביב 2023 מועד ב׳ · שאלה 2',width:1699,height:2206},
  [panels]: {id:panels,label:'השאלה המלאה',title:'קיץ 2026 מועד א׳ · שאלה 3',width:1738,height:1740}
};
const prompts = {
  [office]: [[157,448,680,30],[13,599,824,59],[11,940,826,59],[36,1002,801,58],[134,1062,703,30]],
  [panels]: [[43,283,785,59],[85,345,743,60],[49,407,779,91]]
};
function offices(n,p,kind) {
  const loads=[69,197,707,157], hours=[192,77,102,276], impedance=[381,386,104,29],
    row5=[340,877,435,45], rating=[251,540,58,29], bus=[69,665,706,257];
  if(n===0) {
    if(kind==='day'||['blank','work','on','off','energy','mean','noon','peak'].includes(p))
      return [[192,228,102,33],[400,228,121,33]];
    if(['first','compare'].includes(p))return [hours,[756,509,61,29]];
    if(p==='pair')return [[756,509,61,29],rating];
    if(p==='pick')return [rating];
    if(['unknown','numer','denom','load'].includes(p))return [[25,508,796,60]];
    if(['varied','sim'].includes(p))return [[293,197,108,64]];
    if(['typeA','installed','multiplication','active','loads'].includes(p))
      return [[400,197,376,32],...(['multiplication','active','loads'].includes(p)?[[293,197,107,64]]:[])];
    if(['pf','outline','base','height','hyp','angle','cos','tan','correct'].includes(p))
      return [[69,197,124,32],[652,197,124,32]];
    if(['typeB','double'].includes(p))return [[400,229,376,32],[69,229,124,32],[293,197,107,64]];
    if(p==='other')return [[69,290,707,63]];
    return [loads];
  }
  if(n===1){
    if(['four','limit'].includes(p)) return [[340,831,435,46],rating];
    return p==='copper'?[bus]:[row5,rating];
  }
  if(n===2){
    if(p==='coeff')return [[70,713,128,209]];
    if(p==='top'||p==='short')return [[588,971,174,25]];
    if(['chosen','both'].includes(p))return [row5];
    if(p==='result')return [[340,741,435,45],[70,713,128,209]];
    return [impedance];
  }
  if(n===3){
    if(['peak','ratio','k','multiply','bottom'].includes(p)||kind==='wave')return [impedance];
    if(['cm','vertical','w'].includes(p))return [[482,877,160,45],[165,1034,267,23]];
    if(p==='centers')return [[429,1034,46,23]];
    return [row5,[427,1034,54,23]];
  }
  if(kind==='hours'||['all','energy','avg','formula','compare'].includes(p))return [hours];
  return [[69,77,124,276],[183,1064,46,24]];
}
function boards(n,p,kind) {
  const source=[374,147,344,40], voltage=[611,54,58,27], line=[145,643,701,172],
    A=[237,674,136,139],B=[457,674,130,139],C=[685,644,157,169],ab=[221,613,130,60],
    bc=[459,613,89,60], constants=[204,104,467,42],rating=[347,347,50,26];
  if(n===0){
    if(p==='ab'||p==='abz'||['ask','one','two','half'].includes(p)||kind==='core'&&['all','single'].includes(p))
      return [ab,[301,676,222,32],...(['half','single','abz'].includes(p)?[constants]:[])];
    if(['bc','narrow','table'].includes(p))return [bc,[518,676,229,32],constants];
    if(['rated','limit'].includes(p))return [rating,line];
    if(['a','source','i','subtract','angle','value'].includes(p))return [source,voltage,A];
    if(['pair','split'].includes(p))return [ab,[301,676,222,32]];
    if(p==='single')return [bc,[518,676,229,32]];
    if(['z','r','x','field','parts'].includes(p))return [source,constants];
    if(['c','estimate','normal','nom','rise','factor','max'].includes(p))return [C,voltage];
    return [line];
  }
  if(n===1){
    if(p==='a'||p==='faulta')return [rating,A];
    if(p==='b'||p==='faultb')return [rating,B];
    if(p==='c'||p==='split')return [rating,C];
    return [rating,line];
  }
  if(p==='centres')return [[436,439,69,27]];
  if(p==='span')return [[193,439,67,27]];
  if(['mm','cm'].includes(p))return [[73,409,267,25]];
  if(['ok','stress'].includes(p))return [[424,504,126,39],C];
  if(p==='force'||kind==='bar'&&p==='result')return [[193,439,312,27]];
  if(kind==='interp'||p==='x'||['ratio','ends','move','share','value','round'].includes(p))return [constants,C];
  return [C];
}
// The regular podcast supplies a phase. The step-by-step player can also
// provide a complete cue to distinguish repeated phase names in the recap.
function marksFor(id,section,phase){
  const [,code,p] = Array.isArray(phase) ? phase : [null,'',phase];
  const kind=code.slice(2);
  let n=section;
  if(id===office){
    if(n===4&&['pick','move','faults'].includes(p))n=0;
    if(n===4&&p==='bend')n=3;
    return [n,offices(n,p,kind)];
  }
  n=section===4? (kind==='rate'?1:['find','all'].includes(p)?0:2) : Math.max(0,section-1);
  return [n,boards(n,p,kind)];
}
export function busbarFocus(id,section,phase) {
  if(!busbarPapers[id])return '';
  const [n,focus]=marksFor(id,section,phase);
  const box=([x,y,w,h],c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+c+'" fill-opacity=".11" stroke="'+c+'" stroke-width="3.6"/>';
  if(!prompts[id][n])return '';
  return '<g transform="scale(2)">'+box(prompts[id][n],'#007968')+
    focus.map(r=>box(r,'#b9470a')).join('')+'</g>';
}
export function markBusbarPaper(viewer,id,section,phase) {
  const pages=viewer?.querySelector('.fi-pages'), meta=busbarPapers[id];
  const image=pages?.querySelector('img');
  if(!image||!meta||+image.getAttribute('width')!==meta.width||+image.getAttribute('height')!==meta.height
    ||pages.querySelector('[data-busbar-marks]'))return;
  const marks=busbarFocus(id,section,phase);
  if(!marks)return;
  const [n]=marksFor(id,section,phase);
  const title=meta.title+' · סעיף '+'אבגדה'[n]+'׳';
  viewer.setAttribute('aria-label',title);
  pages.style.position='relative';
  pages.insertAdjacentHTML('beforeend','<svg data-busbar-marks aria-hidden="true" viewBox="0 0 '+meta.width+' '+meta.height+'" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">'+marks+'</svg>');
  const overlay=pages.lastElementChild;
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.style.cssText='font-size:.83rem;padding-inline:5px;';
  function show(on) {
    overlay.style.display=on?'':'none';
    toggle.setAttribute('aria-pressed',String(on));
    toggle.textContent=on?'הסתר סימון':'הצג סימון';
  }
  show(true);
  toggle.onclick=()=>show(overlay.style.display==='none');
  viewer.querySelector('[data-close]').before(toggle);
  const heading=document.createElement('strong');
  heading.dir='rtl';
  heading.textContent=title;
  heading.style.cssText='display:block;text-align:center;color:#143652;background:#eef9f6;font-size:.88rem;padding:4px 2px;';
  viewer.querySelector('.bank-viewer-scroll').before(heading);
}
export function trackPaper(id,cues) {
  return (viewer,section,phase)=>{
    const audio=viewer?.closest('.podcast')?.querySelector('audio');
    const row=audio&&cues.findLast(c=>c[0]<=audio.currentTime+.00001);
    markBusbarPaper(viewer,id,section,row?.[2]===phase?row:phase);
  };
}

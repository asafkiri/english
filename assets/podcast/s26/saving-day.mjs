import {mint, sky, gold, pink, pale, dim, box, line, path, dot, arrow, text, lerp} from './board.mjs';

// The same scales are used from the first coordinate axes to the operating plan.
const hours = [0,6,10,14,18,24];
const load = [600,1200,2000,1200,600];
const levels = [600,1200,2000], colors = [mint,sky,gold];
const x = hour => 104 + 24*hour;
const y = p => 330 - .126*p;
const dash = 'stroke-dasharray="6 8"';
const milestones = new Map([[152,0],[160,6],[170,6],[177,10],[193,10],[197,14],[202,14],[206,18],[210,18]]);
const reveal = (s,t,cue,span=1.2) => s<cue?0:s===cue?lerp(t,0,span):1;

function axes(s,t) {
  let out=path('M104 51V330H697',pale,3) + text(48,47,'kW',sky,27);
  if(s===125)out+=arrow(119,313,119,84,sky,t,0,5);
  if(s===131)out+=arrow(108,311,677,311,mint,t,0,5);
  for(const [i,v] of levels.entries()) {
    if (s<[143,170,184][i])continue;
    // Keep the low-load tick clear of the later 786.82 kW operating threshold.
    const shift = s>=1284 && i===0?16:9;
    out+=line(104,y(v),s>=215?x([0,6,10][i]):680,y(v),dim,2,dash)+text(50,y(v)+shift,v,colors[i],26);
  }
  for(const [i,h] of hours.entries()){
    if (s < [116,152,170,193,165,116][i])continue;
    const color=milestones.get(s)===h?pink:pale;
    out+=line(x(h),330,x(h),337,color,3)+text(x(h),365,h,color,25);
    if(i>0 && i<5 && s>=170)out+=line(x(h),70,x(h),328,dim,1.7,dash);
  }
  return out;
}

function buildUp(s,t) {
  const message=s===116?'הספק פעיל לאורך יממה':s===125?'גובה המדרגה מייצג הספק':s===131?'רוחב המדרגה מייצג זמן':'';
  let out=message?text(391,44,message,sky,29):'';
  if(s>=133) {
    for(const [i,name] of ['A','B','C'].entries()){
      const active=s>=[139,160,177][i] && s<[Infinity,206,197][i];
      const c=active || s===136 ? colors[i] : dim;
      const x0=110+i*194;
      out+=box(x0,8,177,48,active?c+'2b':'#10283e',c,11) +
        text(x0+88,41,s<[143,165,181][i]?name:name+'   '+[600,600,800][i]+' kW',c,25);
    }
  }
  if(s===133 || s===136){
    for(const [i,name] of ['A','B','C'].entries()) {
      const cy=120+76*i;
      out+=box(133,cy-28,524,56,'#10283e','none',10) +
        text(171,cy+9,name,colors[i],30) + line(216,cy,619,cy,dim,3,dash);
    }
  }
  if(s===139)out+=arrow(107,275,680,275,mint,t,0,6);
  // Each strip adds only the power of the device named inside it.
  for(const [i,[start,stop,cue]] of [[0,24,143],[6,18,165],[10,14,181]].entries()) {
    if(s<cue)continue;
    const top=y(levels[i]),bottom=y(levels[i-1]||0);
    const k=reveal(s,t,cue), width=(x(stop)-x(start))*k;
    const c=colors[i], inactive=(s>=197 && i===2 || s>=206 && i===1);
    out+=box(x(start),top,width,bottom-top,inactive?c+'19':c+'42','none',0) +
      line(x(start),top,x(start)+width,top,c,5);
    if(k>.63)out+=text(x(12),(top+bottom)/2+10,['A','B','C'][i],c,30);
    if(i>0)out+=line(x(start),bottom,x(start),top,c,4)+line(x(start)+width,top,x(start)+width,bottom,c,4);
  }
  const interval = {152:0,158:0,170:1,193:2,202:3,210:4}[s];
  if (interval!==undefined) {
    const from=x(hours[interval]), to=x(hours[interval+1]), level=y(load[interval]);
    out+=box(from,level,to-from,y(0)-level,'#ffffff10',pale,0) +
      dot(from+(to-from)*lerp(t,0,1.75),level,pale,7);
  }
  if([160,177,197,206].includes(s)) {
    const hour=milestones.get(s);
    const before={160:600,177:1200,197:2000,206:1200}[s];
    const sign=s<197?-1:1;
    out+=line(x(hour),y(before),x(hour),330,pink,3,dash) +
      arrow(x(hour),y(before),x(hour),y(before)+60*sign,pink,t,0,6);
  }
  if(s===193)out+=text(392,410,'14 − 10 = 4 h',gold,28);
  else if(s>=152 && interval!==undefined){
    const start=hours[interval],stop=hours[interval+1];
    out+=text(392,410,[start,stop].map(n=>String(n).padStart(2,'0')+':00').join(' – '),pale,27);
  } else out+=text(392,412,'שעות ביממה',sky,25);
  return out;
}

function selected(s,i) {
  if(s===231||s===239||s===297||s===1290)return load[i]===600;
  if(s===246||s===300||s===281||s===286)return load[i]===1200;
  if(s===253||s===304)return load[i]===2000;
  if(s===1296)return load[i]>600;
  return true;
}

function rectangles(s,t){
  let out='';
  // The closing self-test keeps the same schedule with device C switched off.
  const profile=load.slice();
  if(s>=1385)profile[2]-=800*reveal(s,t,1385);
  for(const [i,p] of profile.entries()) {
    const left=x(hours[i]),w=x(hours[i+1])-left,top=y(p);
    const mid=left+w/2,active=selected(s,i);
    const tint=active ? colors[levels.indexOf(p)] || gold : dim;
    let k=1;
    if(s===220 || s===261 || s===267 || s===274 || s===292 || s===307 || s===1365) k=lerp(t,.19*i,.8);
    else if(active && [231,246,253,297,300,304,1290,1296].includes(s))k=lerp(t,0,.9);
    out+=box(left,top,w,y(0)-top,tint+'16','none',0) +
      box(left,top,w*k,y(0)-top,tint+(active?'46':'0e'),'none',0) +
      line(left,top,left,330,tint,2);
    let label=['A','A+B','A+B+C','A+B','A'][i];
    if(s===220)label=String(i+1);
    if(s>=231 && s<1284)label=(hours[i+1]-hours[i])+' h';
    if(s>=1284)label=s>=1385 && i===2 ? '' : String(p);
    const baseline=s>=1284 ? top+(p===1200?34:47) : (330+top)/2+9;
    if(s>=231 && s<[239,246,253][levels.indexOf(p)])label='';
    if(label)out+=text(mid,baseline,label,active?pale:dim,26);
    if(s===281 && active) out+=arrow(left+12,324,left+12,top+4,mint,t,0,4);
    if(s===286 && active) out+=arrow(left+7,314,left+w-7,314,sky,t,0,4);
    if(s===215 || s===224 || s===257)out+=text(mid,top-12,p,tint,26);
  }
  const outline='M'+x(0)+' '+y(profile[0])+profile.map((v,i)=>
    (i?'V'+y(v):'')+'H'+x(hours[i+1])).join('');
  out+=path(outline,pale,4);
  if(s===215)out+=path(outline,mint,7,'stroke-dasharray="930" stroke-dashoffset="'+930*(1-lerp(t,0,2.4))+'"');
  if(s>=1385) {
    out+=line(x(8),y(1200),x(8),116,mint,3)+dot(x(8),y(1200),mint,7) +
      text(x(8),105,'08:00',mint,27);
  }
  return out;
}

function energy(s,t) {
  const titles={215:'ההספק הכולל לאורך היום',220:'חמישה קטעי זמן',224:'שלוש רמות הספק',231:'מחברים את שני הקטעים הנמוכים',239:'עומס נמוך',246:'עומס ביניים',253:'עומס שיא',257:'בדיקת משך היום',261:'מה מייצג השטח מתחת לגרף?',267:'אנרגיה פעילה',274:'סוכמים את שטחי המלבנים',281:'גובה כל מלבן הוא ההספק',286:'רוחב כל מלבן הוא משך הפעולה',292:'מציבים שעות של יום עבודה אחד'};
  let out=text(392,31,titles[s]||'צריכת האנרגיה ביום עבודה',sky,28);
  const totals={239:'6 + 6 = 12 h',246:'4 + 4 = 8 h',253:'14 − 10 = 4 h',257:'12 + 8 + 4 = 24 h'};
  if(totals[s])return out+text(392,412,totals[s],pale,28);
  if(s>=311)return out+text(392,412,'24,800 kWh',mint,34);
  if(s>=297){
    for (const [i,cue] of [297,300,304].entries()){
      if(s<cue)continue;
      const cx=370-101*(s>=304?2:s>=300?1:0)+202*i;
      out+=text(cx,409,['7,200','9,600','8,000'][i],colors[i],29);
      if(i)out+=text(cx-101,409,'+',pale,27);
    }
    return out+text(s>=304?658:s>=300?557:456,409,'kWh',pale,24);
  }
  return out+text(392,410,'שעות ביממה',sky,25);
}

function schedule(s,t){
  const threshold=y(786.82);
  let out=text(392,39,s>=1385?'יום עבודה ללא מתקן C':'סף הכדאיות על גרף ההספק הפעיל',sky,28) +
    line(99,threshold,99+590*reveal(s,t,1284),threshold,pink,4,'stroke-dasharray="12 7"') +
    text(49,threshold-4,'786.82',pink,25);
  const spans=[[0,6,1290,'T1',mint],[6,18,1302,'T1 + T2',sky],[18,24,1290,'T1',mint]];
  for(const [start,end,cue,label,c] of spans) {
    if(s<cue)continue;
    const k=reveal(s,t,cue);
    const w=x(end)-x(start)-4;
    out+=box(x(start)+2,377,w*k,45,c+'32',c,8);
    if(k>.68)out+=text((x(start)+x(end))/2,409,label,c,27);
  }
  return out;
}

export function daily(s,t) {
  if(s<215)return axes(s,t)+buildUp(s,t);
  return axes(s,t)+rectangles(s,t)+(s>=1284?schedule(s,t):energy(s,t));
}

import {mint, sky, gold, pink, pale, dim, lerp, text, dot, path, line, box, arrow, flow} from './board.mjs';

const ink = '#091827';
const tangent = pf => Math.tan(Math.acos(pf));
const before = tangent(.85), after = tangent(.92);
const dash = 'stroke-dasharray="8 9"';

// The feeder is shown as one line. The capacitor bank is a branch on
// the plant bus, so the motor stays supplied when the branch opens.
function feeder(s, t) {
  const bank = (s >= 364 && s < 380) || s >= 435;
  const closed = s >= 435;
  const progress = closed ? lerp(t, .7, 1.3) : 0;
  const hot = s === 360 || s === 425;
  const title = hot ? 'חלק מהאנרגיה הופך לחום בכבל' :
    closed ? 'הקבלים מספקים חלק מההספק ההיגבי' :
    s === 380 ? 'המנוע זקוק גם להספק היגבי' :
    bank ? 'הוספת קבלים בכניסה למפעל' : 'כבל ההזנה למפעל';
  let out = text(360, 39, title, sky, 29);
  // Source, cable and bus.
  out += box(22, 131, 116, 105, '#10283e', sky) +
    path('M43 183q18-54 37 0t37 0', sky, 5) + text(80, closed ? 100 : 275, 'רשת', sky, 30) +
    path('M138 184H628', dim, 16) + line(446, 126, 446, 240, pale, 7) +
    flow('M140 184H444', t, hot ? gold : sky) + flow('M448 184H568', t, mint) +
    dot(446, 184, pale, 8);
  out += text(291, 141, '500 m', pale, 26) + text(443, 97, 'כניסה למפעל', sky, 25);
  // Motor and impeller, kept running at the same speed after compensation.
  out += '<circle cx="626" cy="184" r="56" stroke="'+mint+'" stroke-width="5" fill="'+ink+'"/>' +
    '<g transform="rotate('+(t*95%120)+' 626 184)">' +
    [0,120,240].map(deg => '<path transform="rotate('+deg+' 626 184)" d="M626 184Q585 159 622 143Q648 146 626 184" fill="'+mint+'"/>').join('') +
    '</g>' + dot(626,184,pale,8) + text(626,277,'משאבה',mint,27);
  if (hot) {
    for (let i=0; i<4; ++i) {
      const x=210+i*51, y=234+5*Math.sin(t*4+i);
      out+=path('M'+x+' '+y+'q-16 14 0 28t0 27',pink,5);
    }
  }
  if (bank) {
    const angle=(1-(closed ? lerp(t,0,.7) : 0))*.68;
    out+=line(446,240,446-48*Math.sin(angle),240+48*Math.cos(angle),pale,5) +
      dot(446,240,pale,6)+dot(446,288,pale,6)+line(446,288,446,315,pale,5) +
      box(377,315,138,92,closed?'#123e42':'#112a3f',closed?mint:dim);
    for(const x of [406,446,486]) {
      const c=closed?mint:dim;
      out+=path('M'+x+' 331v25m-13 0h26m0 11h-26m13 0v24',c,4);
    }
    out+=text(611,372,'קבלים',closed?mint:pale,28);
    if (closed) out+=arrow(490,303,490,218,mint,t,.85,5);
  }
  if (s === 435) {
    out+=text(179,271,'הספק היגבי מהרשת',gold,25) +
      box(33,283,292,28,'#233d53') + box(33,283,292*(1-progress*(1-after/before)),28,gold) +
      text(179,353,'הספק פעיל קבוע',mint,25) + box(33,372,292,28,mint);
  } else if (bank) {
    out+=text(184,318,s===364?'לפני החיבור':'המפעל ממשיך לעבוד',pale,27) +
      text(184,371,'P = const',mint,30);
  } else {
    out+=text(360,373,hot?'ככל שהזרם גדל, הפסדי הכבל גדלים':s===380?'מה עוד עובר בכבל מלבד ההספק הפעיל?':'מהרשת אל המנועים והמשאבות',hot?pink:pale,28);
  }
  return out;
}

function triangle(s,t) {
  const corrected = s===455 || s>=468;
  const k=corrected ? (s===455 || s===468 ? lerp(t,0,1.55) : 1) : 0;
  const x=66, y=345, w=435, right=x+w;
  const y1=y-w*before, top=y1+w*(before-after)*k;
  const q=s>=405, hyp=s>=419;
  const note=s<395?'ההספקים מיוצגים במשולש':!q?'הבסיס · הספק פעיל':!hyp?'הגובה · הספק היגבי':
    s===419?'היתר · גודל ההספק המדומה':s===455?'אותו בסיס, יתר קצר יותר':
    s===460?'מקדם ההספק · היחס בין הבסיס ליתר':
    s===467?'לפני הפיצוי':s===468?'אחרי פיצוי חלקי':s===487?'גובה הקטע הוורוד הוא הפיצוי הדרוש':'הפרש הגבהים בשיא העומס';
  let out=text(360,36,note,sky,28);
  if (s<419) {
    const shown=s===385?lerp(t,0,2.3):1;
    out+='<g opacity="'+(.3+.7*shown)+'">'+path('M66 345L501 '+y1+'V345Z',dim,3,dash)+'</g>';
    if(s===385 || s===392) {
      out+=dot(x,y,pale,6)+dot(right,y,pale,6)+dot(right,y1,pale,6) +
        text(282,397,'פעיל',mint,31)+text(602,231,'היגבי',gold,31) +
        text(211,195,'מדומה',sky,31);
      if(s===392)out+=path('M477 345V321H501',pale,3);
    }
  }
  if (corrected) out+=path('M66 345L501 '+y1+'V345',dim,4,dash);
  if (hyp) {
    out+='<path d="M66 345L501 '+top+'V345Z" fill="#88c4ff13"/>' +
      arrow(x,y,right,top,sky,s===419?t:60) + text(205,201,'|S|',sky,32);
    const a=Math.atan((y-top)/w),r=98;
    out+=path('M164 345A98 98 0 0 0 '+(x+r*Math.cos(a))+' '+(y-r*Math.sin(a)),sky,4) +
      text(198,323,'φ',pale,29);
  }
  if(s>=395)out+=arrow(x,y,right,y,mint,s===395?t:60) +
    text(280,399,s>=482?'P = 2,000 kW':'P  (kW)',mint,32);
  if(q)out+=arrow(right,y,right,top,gold,s===405?t:60) +
    path('M477 345V321H501',pale,3) +
    text(605,251,corrected?'Q₂':'Q',gold,34) + text(605,290,'kVAr',gold,25);
  if(corrected && k>.22)out+=arrow(526,y1,526,top,pink)+text(605,130,'Qc',pink,34);
  if(s===467 || s>=468) {
    out+=box(28,69,254,62,'#142e46',sky) +
      text(155,110,s===467?'cos φ = 0.85':s===491?'tan φ₁ − tan φ₂':'cos φ = 0.92',pale,28);
  }
  return out;
}

function peak(s,t) {
  const width=h=>24.5*h;
  let out=text(360,36,s===471?'איזו מדרגה קובעת את גודל הסוללה?':'בשיא כל שלושת המתקנים פעילים',sky,28);
  const load=[600,1200,2000,1200,600],hours=[0,6,10,14,18,24];
  for(const [i,p] of load.entries()) {
    const x=75+width(hours[i]), w=width(hours[i+1]-hours[i]), h=p*.126;
    const selected=s>=476 && i===2,c=selected?gold:sky;
    out+=box(x,343-h,w,h,c+'30',c,0);
    if(selected)out+=box(x+2,343-h*lerp(t),w-4,h*lerp(t),gold+'77','none',0);
    out+=text(x+w/2,325,i===2?'A+B+C':i===1||i===3?'A+B':'A',pale,24);
    out+=text(x+w/2,331-h,i===2&&s<481?'?':p,c,27);
  }
  out+=path('M75 84V343H681',pale,3)+text(39,82,'kW',pale,24);
  for(const hour of hours)out+=text(75+width(hour),386,hour,pale,25);
  return out;
}

function calculator(s,t) {
  const final=s>=543, swapped=s>=534;
  let label='מקדם הספק', entry='cos φ', focus=-1;
  if(s>=500)entry='0.85  →  0.92';
  if(s===504){label='מחפשים את הזוויות';entry='φ₁ = ?      φ₂ = ?';}
  if(s===508){label='מעלות';entry='DEG';focus=0;}
  if(s>=513){label='קוסינוס הפוך';entry='cos⁻¹(0.85)';focus=1;}
  if(s===519){entry='cos⁻¹(0.85) ≈ 31.78833°';focus=2;}
  if(s===522 || s===524){label='הספק פעיל בשיא';entry=s===522?'P × ( … − … )':'2,000 × ( … − … )';focus=-1;}
  if(s>=527){label=swapped?'מקדם רצוי':'מקדם קיים';entry=swapped?'tan(cos⁻¹(0.92))':'tan(cos⁻¹(0.85))'; focus=3;}
  if(s>=539){label='הספק הקבלים בשיא';entry=final?'387.492245 kVAr':'2,000 × (tan φ₁ − tan φ₂)';focus=4;}
  let out=box(25,11,670,261,'#10293c',dim,24)+box(45,30,630,133,'#082231',final?mint:sky) +
    text(360,69,label,sky,26) + text(360,133,entry,final?mint:pale,final?43:37);
  let key=focus;
  if(s===519 && t<.55)key=1;
  if(s===527||s===534) {
    key=t<.5?3:t<1?1:t<1.5?2:-1;
    if(t<1.5)entry=t<.5?'tan(':t<1?'tan(  SHIFT':'tan(cos⁻¹(';
  }
  for(const [i,v] of ['DEG','SHIFT','cos','tan','='].entries()){
    const x=46+i*128,on=key===i,dy=on?5*Math.sin(Math.PI*lerp(t,0,.55)):0;
    out+=box(x,191+dy,115,61,on?gold:'#1c3c55',on?gold:dim,12) +
      text(x+57.5,231+dy,v,on?ink:pale,29);
  }
  if(s<527) {
    const labels=['cos φ','φ','tan φ'];
    for(const [i,cx] of [120,360,600].entries()){
      const active=s<504?i===0:i===1;
      out+=box(cx-92,319,184,82,'#143049',active?gold:dim) +
        text(cx,371,labels[i],active?gold:pale,32);
      if(i<2)out+=arrow(cx+103,360,cx+137,360,sky,60,0,5);
    }
  } else {
    const results=['0.61974434','0.42599822'];
    [0,1].forEach(i=>{
      const x=35+i*356,c=i===0?gold:mint;
      const start=i===0?527:534;
      const calculated=s>start || (s===start && t>=1.5);
      out+=box(x,297,294,114,'#143049',c) +
        text(x+147,338,i?'tan φ₂':'tan φ₁',c,27) +
        text(x+147,389,calculated?results[i]:'?',pale,34);
    });
    out+=text(360,367,'−',pale,38);
  }
  return out;
}

function price(s,t) {
  const paid=s>=575;
  let out=text(360,40,s===586?'מתי יכסה החיסכון את ההשקעה?':'רכישה חד־פעמית של סוללת קבלים',sky,29);
  // Separate the capacity and the price per unit, then combine them.
  for(const [i,c] of [mint,gold].entries()){
    const x=i?540:180;
    out+=box(x-143,77,286,125,'#10293c',c)+text(x,122,i?'מחיר לקילו־ואר':'הספק הסוללה',c,26) +
      text(x,175,i?(s>=566?'80 ₪':'b'):'387.492… kVAr',pale,30);
    if(s>=560) {
      const k=lerp(t,0,.9);
      out+=path('M'+x+' 202v29H360',c,4,'stroke-dasharray="209" stroke-dashoffset="'+209*(1-k)+'"');
    }
  }
  if(s>=560)out+=text(360,155,'×',pale,39) + arrow(360,231,360,274,sky,t,.8,5);
  out+=box(128,279,464,128,paid?'#13413e':'#153047',paid?mint:dim) +
    text(360,322,'עלות כוללת',pale,26);
  if(paid) {
    const k=s===575?lerp(t,0,1.2):1;
    out+=box(153,390,414*k,6,mint,'none',3);
  }
  out+=text(360,373,paid?'30,999.38 ₪':s>=569?'80 × 387.492…':'B = ?',paid?mint:gold,38);
  return out;
}

export function capacitorBoard(s,t) {
  if(s<385 || s===425 || s===435)return feeder(s,t);
  if(s>=471 && s<=481)return peak(s,t);
  if(s<496)return triangle(s,t);
  if(s<551)return calculator(s,t);
  return price(s,t);
}

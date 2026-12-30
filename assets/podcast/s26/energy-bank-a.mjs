// אביב 2026 א׳, שאלה 2. All motion follows the audio clock, including a seek
// directly to the end of a cue. The player supplies t = 60 while paused.
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box} from './board.mjs';

const navy='#0a1928', ink='#16334a', dash='stroke-dasharray="8 8"';
const P=250.5;
const Q=115.5*Math.tan(Math.acos(.85))+90*Math.tan(Math.acos(.82))+45*Math.tan(Math.acos(.8));
const targetQ=P*Math.tan(Math.acos(.92));
const peak=400*Math.SQRT2, C=20000/(3*2*Math.PI*50*400**2);
const limitR=-60/(C*Math.log(50/peak)), chosenR=180000;

function group(body,opacity=1,transform=''){
  return `<g opacity="${opacity}" transform="${transform}">${body}</g>`;
}
function trace(d,color,k,width=5){
  return path(d,color,width,`pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-k}"`);
}
function rating(x,y,w,label,color=sky,size=26){
  return box(x-w/2,y-18,w,36,ink,color,7)+text(x,y+9,label,color,size);
}

function compensation(id,t){
  const target=id==='target'||id==='goal';
  const n=id==='steps4'?4:id==='four'?3+Number(t>=.55):id==='steps3'?3:Math.floor(3*lerp(t,0,1.7));
  const qc=target?(Q-targetQ)*(id==='goal'?lerp(t,.3,3):1):20*n;
  const q=Q-qc, pf=P/Math.hypot(P,q), phi=Math.atan(q/P);
  const x=40,y=324,u=1.43,end=x+P*u,top=y-Q*u,now=y-q*u;
  const arrowY=Math.min(now-top,15);
  let out=text(216,46,id==='goal'||id==='four'?'הדרישה מהרשת קטנה':'Q = '+q.toFixed(2)+' kvar',mint,30);
  out+=path(`M${x} ${y}L${end} ${top}V${y}`,dim,3,dash);
  out+=`<path d="M${x} ${y}H${end}V${now}Z" fill="#14354a"/>`;
  out+=line(x,y,end,y,sky,6)+line(end,y,end,now,mint,6)+line(x,y,end,now,pale,5);
  out+=path(`M${x+87} ${y}A87 87 0 0 0 ${x+87*Math.cos(phi)} ${y-87*Math.sin(phi)}`,gold,4);
  out+=text(156,310,'φ',gold,25)+text(217,377,'P = 250.5 kW',sky,31);
  if(arrowY>0)out+=line(end+19,top,end+19,now,gold,4)+path(`M${end+11} ${now-arrowY}l8 ${arrowY} 8 -${arrowY}`,gold,4);
  out+=dot(end,now,mint,7);
  const col=576;
  out+=text(col,46,target?'יעד הקיזוז':'דרגות מחוברות',gold,27);
  if(target){
    out+=text(col,99,'cos φ = 0.92',pale,31)+text(col,162,'הפחתה נדרשת',gold,26)
      +text(col,208,id==='goal'?'? kvar':(Q-targetQ).toFixed(2)+' kvar',pale,32);
  }else{
    for(let i=0;i<4;i++){
      const k=Number(n>i);
      out+=box(450+i*64,79,57,60,ink,k?mint:dim,8)
        +box(450+i*64,139-60*k,57,60*k,'#205455','none',8)
        +text(478+i*64,119,'20',k?mint:dim,26);
    }
    out+=text(col,201,id==='four'?'4 × 20 kvar':qc.toFixed(0)+' kvar',gold,33);
  }
  out+=line(466,237,686,237,dim,2);
  if(id==='goal')return out+text(col,291,'זווית קיימת',sky,26)+text(col,357,'33.872°',pale,35);
  if(id==='three'||id==='four')return out+text(col,297,'cos φ = ?',sky,31)+text(col,361,'היעד הוא 0.92',pale,27);
  out+=text(col,289,'φ = '+(phi*180/Math.PI).toFixed(2)+'°',pale,30);
  out+=text(col,333,'cos φ',sky,25)+text(col,378,pf.toFixed(4),!target&&pf<.92?pink:mint,38);
  return out;
}

// Each leg is drawn in its own local coordinates. The two taps of the
// resistor are on the two opposite sides of the same capacitor.
function triangle(x,y,length,t,withR,focus=false){
  const pts=[[x,y],[x+length/2,y+length*Math.sqrt(3)/2],[x-length/2,y+length*Math.sqrt(3)/2]];
  let out='';
  pts.forEach(([a,b],i)=>{
    const [u,v]=pts[(i+1)%3],angle=Math.atan2(v-b,u-a)*180/Math.PI;
    const turn=`translate(${a} ${b}) rotate(${angle}) scale(${length/340})`;
    const k=lerp(t,.35*i,.8);
    const wires='M0 0H163 M177 0H340', short='M102 0V48H143 M197 48H238V0';
    let body=path(wires,sky,4)+path('M163 -23V23 M177 -23V23',mint,7);
    if(withR){
      const r=path(short,gold,4)+box(143,37,54,22,'#664f31',gold,1)
        +dot(102,0,gold,5)+dot(238,0,gold,5);
      body+=group(r,focus?1:.15+.85*lerp(t,.4*i+.25,.9));
    }
    if(focus&&i===0){
      body+=trace('M0 0H163 M177 0H340',pale,lerp(t,0,1.5),5);
      body+=trace('M102 0V48H143 M197 48H238V0',gold,lerp(t,1.6,1.4),8);
    }
    out+=group(body,focus?(i?.3:1):.25+.75*k,turn);
  });
  pts.forEach(([a,b],i)=>{
    out+=dot(a,b,sky,6)+text(a+(i===2?-29:29),b+(i?10:2),'L'+(i+1),sky,27);
  });
  return out;
}
function stage(id,t){
  const detail=id==='detail'||id==='parallel-rc';
  let out=triangle(224,48,331,t,detail,id==='parallel-rc');
  out+=text(224,263,detail?'Δ':'20 kvar',pale,detail?32:27);
  if(detail){
    out+=text(568,61,id==='detail'?'דרגה אחת':'L1 – L2',pale,33)
      +path('M511 119H560 M576 119H625',sky,4)+path('M560 97V141 M576 97V141',mint,6)
      +text(568,185,'132.63 µF',mint,32)
      +path('M511 247H540 M596 247H625',sky,4)+box(540,235,56,24,'#664f31',gold,2)
      +text(568,309,'180 kΩ',gold,32);
  }else{
    out+=text(568,67,'דרגה במשולש',gold,29)+text(568,136,'3 × C',mint,42)
      +text(568,203,'מתח לכל קבל',sky,27)+text(568,250,'400 V',sky,36)
      +text(568,315,'50 Hz',pale,30);
  }
  return out+text(360,391,detail?'נגד במקביל לכל קבל':id==='cap'?'C = 132.63 µF':id==='cap-setup'?'C = ?  ·  20,000 var':'כל ענף בין שני מופעים',mint,30);
}
function count(t){
  let out=text(360,53,'שלושה קבלים בכל דרגה',pale,35);
  for(let i=0;i<4;i++){
    const x=102+i*172;
    out+=text(x,117,'דרגה '+(i+1),sky,27);
    for(let j=0;j<3;j++){
      const u=x-45+45*j;
      const symbol=path(`M${u} 151v42m0 15v42`,sky,4)+path(`M${u-15} 193h30m-30 15h30`,mint,6);
      out+=group(symbol,.18+.82*lerp(t,i*.64+j*.16,.4));
    }
    out+=text(x,291,'20 kvar',gold,27);
  }
  return out+text(360,376,'4 × 3 = 12',mint,42);
}

// Two poles of the stage contactor are visible in this L1–L2 detail.
// The loop on the load side stays intact throughout the switch operation.
function switching(id,t){
  const powered=id==='r-power', k=powered?0:lerp(t,.55,.55);
  const u=powered?1:Math.exp(-60*lerp(t,1.1,4)/(chosenR*C));
  let out=text(359,41,powered?'הדרגה מחוברת':k===1?'המגען פתוח':'ניתוק הדרגה',gold,31);
  for(const [i,y] of [114,291].entries()){
    out+=text(37,y+10,'L'+(i+1),sky,28)+line(68,y,105,y,sky,4)
      +line(105,y,105+76*Math.cos(k*.66),y-76*Math.sin(k*.66),pale,5)
      +dot(105,y,sky,7)+dot(181,y,sky,7)+line(181,y,438,y,sky,4)+dot(269,y,sky,6);
  }
  out+=text(143,180,'KM1',pale,28);
  out+=path('M269 114V193 M269 212V291',sky,4)+path('M226 193H312 M226 212H312',mint,7)
    +path('M438 114V168 M438 237V291',gold,4)+box(422,168,32,69,'#624831',gold,2)
    +text(269,93,'C',mint,28)+text(438,93,'R',gold,28);
  if(powered){
    for(let i=0;i<3;i++){
      const x=472+i*12,y=217-10*Math.sin(3*t+i);
      out+=path(`M${x} ${y}q-7 -9 0 -18t0 -18`,gold,3);
    }
  }else{
    out+=group(path('M269 193V114H438V168 M438 237V291H269V212',gold,6,
      `stroke-dasharray="11 19" stroke-dashoffset="${-t*65%30}"`),k*(.45+.55*u));
    out+=group(text(237,173,'+',mint,31)+text(237,248,'−',mint,31),u);
  }
  const labels=powered?['מתח יעיל','400 V','180 kΩ','0.89 W']:id==='open'?
    ['הפריקה','דרך הנגד','180 kΩ','132.63 µF']:['קבל','132.63 µF','נגד פריקה','R = ?'];
  labels.forEach((s,i)=>out+=text(606,113+i*56,s,i%2?mint:pale,i%2?31:27));
  return out+text(360,372,powered?'בחירה לדוגמה · נגד של 2 ואט':'הנגד נשאר מחובר להדקי הקבל',mint,28);
}

function atPeak(t){
  const k=lerp(t,0,2.5), zero=211,amp=129;
  const point=q=>[58+588*q,zero-amp*Math.sin(2.5*Math.PI*q)];
  const rms=zero-amp/Math.SQRT2;
  let out=text(261,40,'565.69 V',gold,31)+text(444,40,'שיא הגל',pale,31)+line(58,zero,680,zero,dim,3)
    +line(58,65,58,353,dim,3)+text(36,60,'V',sky,25)+text(694,221,'t',sky,26)
    +line(58,rms,646,rms,sky,3,dash)+text(392,rms-14,'400 V',sky,30);
  const curve=Array.from({length:151},(_,i)=>point(i/150));
  const d='M'+curve.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L');
  const [x,y]=point(k);
  out+=path(d,dim,3)+path('M'+[...curve.slice(0,Math.floor(150*k)+1),[x,y]].join('L'),mint,5)
    +line(646,zero,646,zero-amp,gold,3,dash)+dot(x,y,gold,9);
  return out+text(360,391,'ניתוק בשיא החיובי',gold,27);
}
function decay(id,t){
  const final=id==='r-choice',r=final?chosenR:limitR;
  const x=85,y=331,w=551,h=226;
  const point=k=>[x+w*k,y-h*Math.exp(-60*k/(r*C))];
  const k=lerp(t,0,final?1.8:2.8),limitY=y-h*50/peak;
  const symbolic=id==='log',limits=id==='log-values',sign=id==='log-sign';
  const caption=symbolic?'ln(Uc / U₀)':limits?'ln(50 / U₀)':sign?'ln(50 / 565.69) &lt; 0':final?'R = 180 kΩ  ·  RC ≈ 23.87 s':'R ≤ 186.47 kΩ';
  let out=text(360,42,caption,gold,32)+path(`M${x} 97V${y}H680`,dim,3)
    +text(92,84,symbolic||limits?'U₀':'565.69 V',sky,25)+text(78,373,'0',sky,25)+text(636,373,symbolic?'t':'60 s',sky,26)
    +line(x,limitY,660,limitY,gold,3,dash)+text(42,limitY+7,symbolic?'Uc':'50 V',gold,25)
    +line(x+w,166,x+w,y,dim,3,dash);
  const points=Array.from({length:81},(_,i)=>point(k*i/80).map(v=>v.toFixed(2)).join(' '));
  out+=path('M'+points.join('L'),mint,6)+dot(...point(k),mint,8);
  if(symbolic||limits){
    return out+text(510,127,symbolic?'מתח התחלתי':'בתוך דקה',mint,29)
      +text(510,174,symbolic?'ומתח סופי':'Uc ≤ 50 V',pale,29);
  }
  const value=peak*Math.exp(-60*k/(r*C));
  out+=text(510,127,'U = '+value.toFixed(2)+' V',mint,32)+text(510,173,'t = '+(60*k).toFixed(1)+' s',pale,27);
  return out+text(356,378,final?'45.82 V &lt; 50 V':'גבול הפריקה',final?mint:gold,28);
}

function currents(id,t){
  const bank=id.startsWith('bank-'),setup=id.endsWith('-setup');
  let out=text(360,41,bank?'לוח הקבלים כולו':'דרגה אחת',pale,32);
  out+=path('M360 73V162M108 162H612',bank?mint:dim,5)
    +text(229,114,bank?'80 kvar':'',gold,30)+text(510,114,bank?(setup?'? A':'115.47 A'):'',mint,33);
  for(let i=0;i<4;i++){
    const x=108+168*i, active=bank||!i, c=active?sky:dim;
    const d=`M${x} 162V254`;
    out+=dot(x,162,c,6)+path(d,c,5);
    if(active)out+=trace(d,mint,lerp(t,.4+i*.26,.85),7);
    out+=rating(x,272,145,'20 kvar',c,26);
    if(active)out+=text(x,343,setup&&!bank?'? A':'28.87 A',mint,27);
  }
  if(bank)out+=trace('M360 73V162',mint,lerp(t,0,.6),9);
  return out;
}
function protection(id,t){
  const bank=id.startsWith('bank-'),factor=id.endsWith('-factor'),limitOnly=id.endsWith('-limit')||factor;
  const values=bank?[115.47,165.12,200]:[28.87,41.28,50];
  const labels=['זרם נקוב','אחרי הכפלה ב־1.43','מבטח מתוך הרשימה'];
  let out=text(250,40,bank?'80 kvar':'20 kvar',gold,31)+text(445,40,bank?'לוח הקבלים':'דרגה אחת',pale,31);
  for(let i=0;i<3;i++){
    const y=97+i*109,color=[sky,gold,mint][i];
    if(i===2&&limitOnly||i===1&&factor){
      out+=text(677,y,labels[i],sky,28,'start')+text(43,y,'? A',sky,30,'start');
      continue;
    }
    const a=limitOnly||i===2?lerp(t,limitOnly ? .7*i : 0,1.0):1;
    out+=text(677,y,labels[i],color,28,'start')+text(43,y,values[i]+' A',pale,30,'start')
      +box(43,y+19,634,24,ink)+box(43,y+19,634*a*values[i]/values[2],24,color);
  }
  return out;
}
function tray(t){
  let out=text(360,38,'הנחת הדוגמה · שיטה י״ד',gold,30);
  // Cross section of one local multicore cable on its support.
  out+=box(83,250,554,25,dim,'none',3)+path('M83 250V202M637 250V202',dim,8);
  for(let i=0;i<10;i++)out+=box(97+54*i,257,40,11,navy,'none',5);
  const dy=-37*(1-lerp(t,0,1.4));
  let cable=dot(360,170,sky,80)+dot(360,170,ink,72);
  for(const [x,y] of [[360,131],[327,188],[393,188]]){
    cable+=dot(x,y,pale,27)+dot(x,y,'#db9259',20);
    for(let a=0;a<6;a++)cable+=dot(x+12*Math.cos(a*Math.PI/3),y+12*Math.sin(a*Math.PI/3),'#ffd09a',4);
  }
  out+=group(cable,1,`translate(0 ${dy})`)+text(163,148,'Cu',gold,34)+text(561,147,'XLPE',sky,31);
  return out+text(360,326,'מגש מחורר · אוויר 35°C',pale,30)+text(360,379,'ללא הפחתת קיבוץ',mint,28);
}
function sizing(id,t){
  const bank=id==='bank-size',limit=bank?200:50;
  const rows=bank?[[50,184],[70,236]]:[[4,40],[6,52]];
  let out=text(360,35,'טבלה 90.7 · נחושת תלת־מופעית',sky,29);
  const scale=620/(1.25*limit),x=48+scale*limit;
  rows.forEach(([area,I],i)=>{
    const y=151+109*i,c=i?mint:pink;
    out+=text(48,y,area+' mm²',pale,30,'start')+text(668,y,I+' A',c,30,'end')
      +box(48,y+19,620,24,ink)+box(48,y+19,scale*I*lerp(t,.65*i,1.4),24,c);
  });
  return out+line(x,126,x,312,gold,3,dash)+text(x,114,limit+' A',gold,26)
    +text(360,74,'מגש מחורר · בידוד XLPE · אוויר 35°C · ללא קיבוץ',pale,24)
    +text(360,379,bank?'ללוח בדוגמה · 70 ממ״ר':'לדרגה בדוגמה · 6 ממ״ר',mint,30);
}
function comparison(t){
  const rows=[['דרגה אחת','20 kvar','28.87 A','50 A','6 mm²'],['הלוח כולו','80 kvar','115.47 A','200 A','70 mm²']];
  let out=line(230,40,230,368,dim,2)+line(465,40,465,368,dim,2);
  ['','הספק תגובתי','זרם נקוב','מבטח','חתך לדוגמה'].forEach((s,i)=>{
    const y=59+i*77;
    out+=text(591,y,s,pale,26);
    rows.forEach((r,j)=>out+=group(text(345-j*230,y,r[i],j?mint:sky,30),.22+.78*lerp(t,i*.23,.6)));
  });
  return out;
}

// The main bus is common to the motors, bank and F. The dashed blue line
// carries the CT signal, independently of the protected controller supply.
function panel(id,t){
  const level=['d-feed','ask-d','ct','controller','d-split','d-breakers','d-km','bank-board'].indexOf(id);
  const wrong=id==='wrong-ct',hasBranches=level>=2||wrong;
  const full=level>=4;
  const drawn=(d,c,w,first,delay=0)=>path(d,dim,2)+trace(d,c,level===first?lerp(t,delay,.8):1,w);
  let out=drawn('M370 6V117',pale,4,0)+dot(370,6,pale,5)
    +text(230,43,'400 V',sky,28)+rating(370,34,109,'500 A',gold)+text(521,43,'מפסק ראשי',pale,27);
  if(level===0)return out+trace('M370 117V216M116 216H624',pale,lerp(t,.65,1.0),5)
    +text(370,288,'פס צבירה ראשי',sky,31);
  if(!wrong){
    const marker=`<circle cx="370" cy="83" r="17" fill="none" stroke="${sky}" stroke-width="5"/>`;
    out+=group(marker+text(424,92,'CT',sky,27),level===1?.2+.8*lerp(t,0,.75):1);
  }
  out+=drawn('M115 117H651',pale,5,1,.55)+dot(370,117,pale,5)+text(589,101,'פס ראשי',pale,25);
  if(!hasBranches)return out+text(370,216,'שנאי הזרם לפני הפיצול',sky,34)
    +text(370,281,'המדידה כוללת את לוח הקבלים',pale,28);
  const feedX=500;
  if(wrong||level===2){
    out+=drawn('M245 117V242',sky,5,2)+dot(245,117,pale,6)
      +drawn('M500 117V242',mint,5,2,.35)+dot(feedX,117,pale,6)
      +rating(245,261,194,'מנועים',sky)+rating(500,261,194,'לוח קבלים',mint);
    if(wrong){
      out+=`<circle cx="245" cy="178" r="22" fill="none" stroke="${pink}" stroke-width="5"/>`
        +text(187,187,'CT',pink,29)
        +trace('M222 155L268 201M222 201L268 155',pink,lerp(t,0,1.1),6)
        +text(360,355,'מיקום שגוי · רק זרם המנועים נמדד',pink,31);
    }else{
      out+=line(79,83,352,83,sky,3,dash)+text(90,58,'אות המדידה',sky,26);
      out+=text(360,337,'שנאי הזרם מודד את זרם הרשת',pale,30)
        +text(360,380,'אחרי הקיזוז',mint,28);
    }
    return out;
  }
  out+=line(324,117,324,152,pale,4)+dot(324,117,pale,5)
    +rating(324,161,137,'מנועים',pale,24)
    +drawn('M500 117V201',pale,4,3)+dot(feedX,117,pale,5)
    +rating(500,161,106,'200 A',gold)+text(636,169,'לוח קבלים',gold,24);
  out+=drawn('M115 117V197',sky,4,3,.35)+dot(115,117,sky,5)
    +rating(115,159,51,'F',sky,25)+text(181,167,'מתח',sky,24)
    +box(27,197,173,166,ink,sky,10)+text(113,229,'בקר מקדם הספק',sky,21)
    +path('M353 83H12V270H27',sky,3,dash)+text(59,278,'זרם',sky,24);
  if(level===3)out+=group(trace('M353 83H12V270H27',pale,lerp(t,.85,1.4),4),1-lerp(t,2.25,.45));
  if(!full){
    return out+text(455,268,'הזנת הבקר ומדידת המתח',sky,30)
      +text(455,316,'דרך המבטח המסומן F',pale,28);
  }
  const xs=[279,399,519,639];
  out+=drawn('M279 201H639',gold,4,4)+dot(500,201,gold,5);
  xs.forEach((x,i)=>{
    out+=dot(x,201,gold,5)+drawn(`M${x} 201V${level===4?284:level===5?310:level===6?318:359}`,pale,3,4,.2*i);
    if(level>=5)out+=group(rating(x,231,94,'50 A',gold,24),level===5?.25+.75*lerp(t,i*.25,.4):1);
  });
  if(level<=5){
    out+=text(459,362,level===4?'ארבע יציאות נפרדות':'מבטח לכל דרגה',gold,29);
    return out;
  }
  out+=text(82,335,'פיקוד',mint,23);
  xs.forEach((x,i)=>{
    const y=319-i*18,d=`M200 ${y}H${x-61}V329H${x-46}`;
    // A gap marks a nonconnecting crossover of signal and power.
    const k=level===6?lerp(t,.14*i,.6):1;
    out+=path(d,navy,8)+group(path(d,mint,3,'stroke-dasharray="6 5"'),.27+.73*k)
      +dot(200,y,mint,4)+group(rating(x,329,91,'KM'+(1+i),mint,24),.27+.73*k);
    if(level===7){
      out+=group(path(`M${x-14} 385l14 -25 14 25Z`,gold,3)+text(x+42,385,'20',gold,23),
        .2+.8*lerp(t,i*.18,.55));
    }
  });
  if(level===7)out+=text(116,393,'4 × 20 kvar',gold,23);
  return out;
}

export function bankScene(id,t=60){
  switch(id){
    case 'goal': case 'target': case 'three': case 'steps3': case 'four': case 'steps4': return compensation(id,t);
    case 'delta': case 'cap-setup': case 'cap': case 'detail': case 'parallel-rc': return stage(id,t);
    case 'count': return count(t);
    case 'discharge': case 'open': case 'r-power': return switching(id,t);
    case 'peak': return atPeak(t);
    case 'log': case 'log-values': case 'log-sign': case 'resistor': case 'r-choice': return decay(id,t);
    case 'step-setup': case 'bank-setup': case 'step-current': case 'bank-current': return currents(id,t);
    case 'step-factor': case 'bank-factor':
    case 'step-limit': case 'bank-limit': case 'step-protect': case 'bank-protect': return protection(id,t);
    case 'local-cables': return tray(t);
    case 'step-size': case 'bank-size': return sizing(id,t);
    case 'answer-c': return comparison(t);
    case 'd-feed': case 'ask-d': case 'ct': case 'wrong-ct': case 'controller':
    case 'd-split': case 'd-breakers': case 'd-km': case 'bank-board': return panel(id,t);
    default:return '';
  }
}

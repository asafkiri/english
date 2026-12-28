// Energy centre, spring 2026 A. The table and triangle use the same
// unrounded group loads. Only their labels are rounded for the screen.
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,polar} from './board.mjs';

const ink='#173448',dark='#0a1b2a';
const groups=[
  ['מדחסים',3,55,.7,.85],
  ['משאבות',6,20,.75,.82],
  ['מפוחים',10,5,.9,.8]
].map(([name,n,input,k,pf])=>{
  const p=n*input*k,phi=Math.acos(pf);
  return {name,n,input,k,pf,p,phi,q:p*Math.tan(phi)};
});
const P=groups.reduce((v,g)=>v+g.p,0),Q=groups.reduce((v,g)=>v+g.q,0);
const S=Math.hypot(P,Q),I=1000*S/(Math.sqrt(3)*400);
const labelI=I.toFixed(2)+' A',labelS=S.toFixed(5)+' kVA';
const group=(s,transform,opacity=1)=>`<g transform="${transform}" opacity="${opacity}">${s}</g>`;
const wheel=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${ink}" stroke="${c}" stroke-width="4"/>`;

function impeller(x,y,t,c,n=4){
  const blade=`<path d="M-7 0Q-21 -39 0 -42Q24 -44 24 -30Q24 -23 5 0Z" fill="${c}"/>`;
  let blades='';
  for(let j=0;j<n;j++)blades+=group(blade,`rotate(${j*360/n})`);
  return wheel(x,y,52,c)+group(blades,`translate(${x} ${y}) rotate(${(t*118)%360})`)
    +dot(x,y,ink,15)+dot(x,y,pale,7);
}

function room(t){
  let out=box(232,10,256,115,ink,dim)+text(360,51,'מרכז אנרגיה',pale,30)
    +box(246,67,228,45,dark)+text(360,98,'לוח ראשי',sky,28)
    +path('M360 126V158 M120 158H600',sky,5);
  for(let i=0;i<3;i++){
    const x=120+240*i;
    out+=dot(x,158,sky,6)+line(x,158,x,205,sky,4)
      +dot(x,162+36*((t*.85)%1),pale,5)+text(x,383,groups[i].name,[gold,sky,mint][i],31);
  }
  // Motor-driven compressor, pump and fan. Crank and pistons share a phase.
  const angle=t*4.2;
  out+=box(33,289,173,50,ink,gold,24)+path('M64 340v7M172 340v7',gold,6)
    +path('M72 233H48V286M119 234V208',gold,4);
  for(let i=0;i<2;i++){
    const x=83+i*36,y=249+11*Math.sin(angle+i*Math.PI);
    out+=box(x-14,219,28,58,ink,gold,4)+line(x,y,x,286,gold,5)
      +box(x-11,y-5,22,11,gold,'none',2);
  }
  out+=wheel(167,257,28,gold)+line(167,257,167+18*Math.cos(angle),257+18*Math.sin(angle),gold,6);
  out+=path('M265 270H307 M360 218H431V197',sky,14)+impeller(360,271,t,sky,3)
    +path('M321 325H399',sky,7);
  out+=box(531,205,138,133,ink,mint)+impeller(600,271,t,mint);
  return out;
}

function meter(id,t){
  const known=['actual','rating','answer-a'].includes(id);
  const face=id==='nameplate'||id==='rating';
  const frame=face?gold:dim;
  let out=text(180,45,'דירוג המפסק',gold,31)+text(535,45,'זרם העומס',mint,31);
  // Molded-case breaker with three terminals and a fixed rating plate.
  for(const x of [104,180,256])out+=line(x,74,x,349,dim,14);
  out+=box(45,89,270,242,ink,frame,14);
  for(const x of [104,180,256]){
    for(const y of [110,308])out+=dot(x,y,pale,10)+line(x-5,y,x+5,y,dim,3);
  }
  out+=box(120,132,120,87,dark,dim,8)+box(153,137,54,64,dim,'none',4)
    +box(131,145,98,31,pale,'none',5)+line(143,157,217,157,dim,3);
  out+=box(78,235,204,53,face?gold:'#413825',gold,6)+text(180,274,'500 A',face?dark:gold,37);
  if(face)out+=box(78,285,204*lerp(t),4,gold);
  const x=535,y=252;
  out+=path('M391 252A144 144 0 0 1 679 252',known?mint:sky,5);
  for(let j=0;j<=24;j++){
    const a=180-j*7.5;
    out+=line(...polar(x,y,139,a),...polar(x,y,j%4?130:121,a),j%4?dim:pale,3);
  }
  const v=known?I/600*(id==='actual'?lerp(t,0,1.25):1):.52+.20*Math.sin(t*1.4);
  out+=line(x,y,...polar(x,y,116,180*(1-v)),mint,6)+dot(x,y,mint,12);
  out+=text(x,315,known?labelI:'? A',mint,39);
  if(id==='distinction'||known){
    return out+text(180,381,'I<tspan baseline-shift="sub" font-size="23">n</tspan>',gold,31)+text(535,381,'I<tspan baseline-shift="sub" font-size="23">b</tspan>',mint,31);
  }
  return out+text(360,384,face?'הסימון הקבוע על המפסק':'הזרם משתנה לפי פעולת הצרכנים',pale,27);
}

function sequence(t){
  const labels=['זרם הביקוש והמפסק הראשי','חתך הכבלים ומפל המתח','שיפור מקדם ההספק','שרטוט לוח הקבלים'];
  const icons=[path('M32 8V28M32 28L13 52M32 59V71',sky,4)+dot(32,28,sky,5)+dot(32,59,sky,5),
    wheel(32,39,30,sky)+dot(20,44,gold,7)+dot(44,44,gold,7)+dot(32,24,gold,7),
    path('M32 5V32M32 46V73M4 32H60M4 46H60',mint,5),
    path('M32 8V30M4 30H60M4 30V63M32 30V63M60 30V63',gold,4)];
  let out=line(644,56,644,347,dim,4)+line(644,56,644,56+291*lerp(t,0,3),mint,5);
  labels.forEach((s,i)=>{
    const y=56+97*i,k=lerp(t,.83*i,.5);
    out+=dot(644,y,k?mint:dim,29)+text(644,y+10,'אבגד'[i],dark,30)
      +group(icons[i],`translate(44 ${y-39})`,.3+.7*k)+text(563,y+11,s,k?pale:dim,32,'start');
  });
  return out;
}

function efficiency(t){
  let out=text(123,68,'כניסה חשמלית',sky,30)+text(123,115,'55 kW',sky,36)
    +text(586,68,'יציאה מכנית',mint,30)+text(586,115,'הספק ציר',mint,30);
  out+=arrow(30,170,266,170,sky,t,0,10)+arrow(450,170,687,170,mint,t,.62,9)
    +box(273,100,174,140,ink,sky,20)+text(360,141,'מנוע',pale,29);
  out+=wheel(360,188,34,sky)+group(path('M-25 0H25M0 -25V25',sky,6),`translate(360 188) rotate(${(t*120)%360})`);
  out+=arrow(360,242,360,315,gold,t,.62,6)+text(360,352,'הפסדים',gold,30);
  for(let i=0;i<3;i++){
    const dy=287+6*Math.sin(3*t+i);
    out+=path(`M${397+15*i} ${dy}q-8 -10 0 -20t0 -20`,gold,3);
  }
  return out;
}

// Active demand, then reactive demand. Highlight the new group and leave the
// previously calculated values visible without previewing a later answer.
function demandTable(id,t){
  const active=['p','comp-p','pump-p','fan-p','sum-p'];
  const qMode=!active.includes(id),pos=qMode?['comp-q','pump-q','fan-q','totals'].indexOf(id):active.indexOf(id)-1;
  const total=pos===3;
  let out=text(623,42,'צרכנים',pale,28)+text(qMode?440:99,42,'P (kW)',sky,28);
  out+=qMode?text(274,42,'cos φ',gold,28)+text(99,42,'Q (kvar)',mint,28):text(352,42,'n × P₁ × k',gold,28);
  groups.forEach(({name,n,input,k,pf,p,q},i)=>{
    const y=108+i*82,current=i===pos;
    const color=qMode?mint:sky,displayP=Number(p.toFixed(1));
    out+=box(14,y-41,692,72,current?'#204654':ink,current?color:'none',8)
      +text(623,y+3,name,pale,28);
    if(qMode)out+=text(440,y+3,displayP,sky,30)+text(274,y+3,pf.toFixed(2),gold,29);
    else out+=text(352,y+3,n+' × '+input+' × '+k,gold,29);
    out+=text(99,y+3,i>pos?'?':qMode?q.toFixed(2):displayP,i>pos?dim:color,31);
    if(i<=pos){
      const length=qMode?140*q/75:140*p/120;
      out+=box(29,y+15,length*(current?lerp(t,0,1.2):1),6,color,'none',3);
    }
  });
  if(total){
    out+=group(text(623,374,'סה״כ',pale,30)+text(qMode?440:99,374,P,sky,33)
      +(qMode?text(99,374,Q.toFixed(2),mint,33):text(352,374,'הספק פעיל',sky,29)),'',.2+.8*lerp(t,0,1.0));
  }else if(qMode){
    const g=groups[pos];
    out+=text(360,377,Number(g.p.toFixed(1))+' × tan(cos⁻¹('+g.pf.toFixed(2)+'))',mint,29);
  }else out+=text(360,377,'כמות × הספק ליחידה × מקדם ביקוש',gold,29);
  return out;
}

function triangle(id,t){
  const symbolic=['pq','reactive','tan','triangle'].includes(id);
  const onlyP=id==='horizontal', both=id==='vertical',angle=id==='angle';
  const x=42,y=319,u=1.49,a=x+P*u,b=y-Q*u;
  const index=['horizontal','vertical','apparent'].indexOf(id);
  const delay=i=>{
    if(index===i)return 0;
    if(id==='triangle'||id==='pq')return .69*i;
    if(id==='reactive'&&i>0)return (i-1)*.85;
    return -2;
  };
  let out=path(`M${x} ${y}H${a}V${b}Z`,dim,3,'stroke-dasharray="7 7"');
  out+=arrow(x,y,a,y,sky,t,delay(0))+text(228,373,symbolic?'P (kW)':'P = 250.5 kW',sky,32);
  if(!onlyP){
    out+=arrow(a,y,a,b,mint,t,delay(1))+path(`M${a-25} ${y}v-25h25`,pale,3)
      +text(558,191,symbolic?'Q (kvar)':'Q ≈ 168.15 kvar',mint,29);
  }
  if(!onlyP&&!both){
    out+=arrow(x,y,a,b,gold,t,delay(2))+dot(x,y,pale,6);
    const label=id==='complex'||angle?'|S| ≈ 301.703 kVA':'|S| (kVA)';
    out+=group(text(209,70,label,gold,30),'',id==='complex'?.3+.7*lerp(t,0,1):1);
    const phi=Math.atan2(Q,P)*((angle||id==='tan'||id==='pq')?lerp(t,id==='pq'?1.2:0,1.15):1);
    out+=path(`M${x+93} ${y}A93 93 0 0 0 ${x+93*Math.cos(phi)} ${y-93*Math.sin(phi)}`,pale,4)
      +text(157,298,'φ',pale,30);
  }
  if(id==='pq')out+=text(556,264,'הספק פעיל',sky,29)+text(556,309,'זווית',pale,29)
    +text(666,264,'P',sky,29)+text(666,309,'φ',pale,29);
  if(id==='reactive')out+=text(560,258,'הספק תגובתי',mint,29);
  if(id==='tan'){
    out+=text(563,282,`tan φ = <tspan fill="${mint}">Q</tspan> / <tspan fill="${sky}">P</tspan>`,pale,31);
  }
  if(angle)out+=text(562,272,'φ ≈ 33.872°',pale,32)+text(562,330,'DEG',sky,27);
  return out;
}

function squares(t){
  let out=text(360,47,'משפט פיתגורס',gold,33);
  const parts=[[123,P,sky,'P²','250.5²'],[341,Q,mint,'Q²','168.15²'],[582,S,gold,'|S|²','P² + Q²']];
  parts.forEach(([x,v,c,label,calc],i)=>{
    const length=v*.69,a=lerp(t,i*.8,1.2);
    out+=box(x-length/2,302-length,length,length,ink,dim,0)
      +box(x-length/2,302-length*a,length,length*a,c,'none',0)
      +text(x,314-length/2,label,a>.78?dark:pale,36)+text(x,364,calc,c,30);
  });
  return out+text(246,241,'+',pale,40)+text(435,241,'=',pale,41);
}

// Each entry pairs the key on the keypad with what the display appends.
function calculator(id,t){
  const inverse=id==='inverse',divide=id==='divide';
  const angle=[['SHIFT',''],['cos','cos⁻¹('],['0.85'],[')']];
  const keys=inverse?[...angle,['=']]:divide?[['301703.43'],['÷'],['('],['√3'],['×'],['400'],[')'],['=']]:
    [['115.5'],['×'],['tan','tan('],...angle,[')'],['=']];
  const latest=Math.min(keys.length-1,Math.floor(t/(inverse?.62:divide?.38:.72)));
  const input=keys.slice(0,Math.min(latest+1,keys.length-1)).map(([face,typed=face])=>typed).join('');
  const final=latest===keys.length-1;
  let out=box(20,19,680,366,ink,dim,16)+box(42,36,636,140,dark,dim,10);
  out+=text(99,77,'DEG',sky,28)+text(633,77,keys[latest][0]==='SHIFT'?'SHIFT':'',gold,25,'end')
    +text(639,139,input,pale,38,'end');
  const widths=keys.map(([label])=>Math.max(46,19+label.length*15));
  let x=360-(widths.reduce((a,b)=>a+b)+8*(keys.length-1))/2;
  keys.forEach(([label],i)=>{
    const color=i===latest?gold:i<latest?mint:dim,w=widths[i];
    out+=box(x,205,w,58,i===latest?color:dark,color,7)+text(x+w/2,243,label,i===latest?dark:pale,25);
    x+=w+8;
  });
  const answer=inverse?'φ ≈ 31.79°':divide?'I = ? A':'Q₁ = ? kvar';
  const hint=inverse?'מקדם ההספק של המדחסים':divide?'כל המכנה בתוך הסוגריים':'סוגרים את שני זוגות הסוגריים';
  return out+text(360,341,final?answer:hint,final?mint:sky,final?37:30);
}

function conversion(t){
  const digits='30170343',k=lerp(t,.4,2.15);
  let out=text(360,51,labelS,sky,38)+text(360,123,'× 1,000',gold,34);
  for(let i=0;i<8;i++){
    const x=136+i*64;
    out+=box(x-26,155,52,75,ink,dim,7)+text(x,208,digits[i],pale,41);
  }
  const x=296+k*192;
  out+=dot(x,223,gold,6)+path(`M${x} 235l-10 18h20Z`,gold,3);
  out+=arrow(296,276,488,276,gold,t,.3,4);
  return out+text(360,359,(S*1000).toFixed(2)+' VA',mint,39);
}

function supply(id,t){
  const known=id==='current';
  let out=text(360,42,known?'זרם קו בכל מופע':'הספק תלת־מופעי כולל',pale,32);
  out+=box(16,74,127,265,ink,sky)+text(80,186,'רשת',sky,30)+text(80,233,'50 Hz',pale,26)
    +box(580,74,123,265,ink,mint)+text(641,211,'לוח',mint,31);
  const ys=[104,205,307];
  ys.forEach((y,i)=>{
    out+=line(143,y,580,y,sky,5)+text(179,y-13,'L'+(i+1),sky,24);
    const offset=lerp(t,.24*i,1.1);
    out+=dot(147+425*offset,y,sky,7);
    if(known)out+=text(453,y-14,labelI,mint,29);
  });
  out+=path('M266 114V196 M257 126L266 114L275 126 M257 184L266 196L275 184',gold,4)
    +text(341,162,'400 V',gold,28);
  if(!known)out+=text(370,275,'I = ?',mint,37);
  return out+text(360,389,known?'לפני הקיזוז':labelS,known?mint:gold,31);
}

function selectBreaker(id,t){
  const first=id==='small',threshold=42+I*1.12;
  let out=text(360,42,'זרם העבודה המחושב',sky,29)+text(360,94,labelI,sky,40);
  const ratings=first?[400]:[400,500];
  ratings.forEach((rating,i)=>{
    const y=i?277:166,c=rating<I?pink:mint;
    const width=rating*1.12;
    const a=id==='breaker'&&!i?1:lerp(t,i*.15,.92);
    out+=text(44,y,rating+' A',c,30,'start')+text(664,y,i?'מתאים':'קטן מדי',c,28,'start')
      +box(42,y+17,630,29,ink)+box(42,y+17,width*a,29,c);
  });
  out+=line(threshold,119,threshold,337,sky,4,'stroke-dasharray="6 7"');
  return out+text(360,386,first?'400 A &lt; 435.47 A':'435.47 A ≤ 500 A',first?pink:mint,32);
}

export function loadScene(id,t=60){
  switch(id){
    case 'intro': return room(t);
    case 'nameplate': case 'demand': case 'distinction':
    case 'answer-a': case 'actual': case 'rating': return meter(id,t);
    case 'sequence': return sequence(t);
    case 'eta': case 'efficiency': return efficiency(t);
    case 'p': case 'comp-p': case 'pump-p': case 'fan-p': case 'sum-p':
    case 'comp-q': case 'pump-q': case 'fan-q': case 'totals': return demandTable(id,t);
    case 'pq': case 'reactive': case 'tan': case 'triangle': case 'horizontal':
    case 'vertical': case 'apparent': case 'complex': case 'angle': return triangle(id,t);
    case 'pythagoras': return squares(t);
    case 'inverse': case 'comp-keys': case 'divide': return calculator(id,t);
    case 'ib': case 'current': return supply(id,t);
    case 'va': return conversion(t);
    case 'small': case 'breaker': return selectBreaker(id,t);
    default:return '';
  }
}

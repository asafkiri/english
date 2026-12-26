// Lesson four. Explanations follow the measured speech, including the return to the opening hall.
import {B,C,G,O,P,PB,PG,PO,S,V,W,arrow,box,dot,flow,label,line,path,ramp,wave} from '../busbars/ink.mjs';
import {render as opening} from './first.mjs';
import {render as middle, tt4} from './middle.mjs';

const amber='#ffd474', steel='#acbdcd', light='#a6e6cf', lilac='#f3effc';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const fade=(a,s)=>'<g opacity="'+a+'">'+s+'</g>';
const tag=(x,y,w,txt,fg=G,bg=PG,size=25)=>box(x-w/2,y-31,w,46,bg)+label(x,y,txt,size,fg);
const sub=(x,y,name,index,c=C,size=29)=>label(x,y,name,size,c).replace('</text>', '<tspan dy="7" font-size="'+Math.round(size*.69)+'">'+index+'</tspan></text>');
const lamp=(x,y,r,t,c=G)=>dot(x,y,r+7+wave(t,2)*3,'#fff3c9')+dot(x,y,r,amber,c,3)+
  line(x-r*.7,y-r*.7,x+r*.7,y+r*.7,c,3)+line(x+r*.7,y-r*.7,x-r*.7,y+r*.7,c,3);
const source=(x,y,r=28)=>dot(x,y,r,W,B,4)+path('M'+(x-19)+' '+y+'q9 -27 19 0t19 0',B,3.5);

function returnPaths(k,t){
  if(k==='soil')return tt4(t+4.98,'earth');
  if(k==='impedance')return tt4(t+7.92,'earth')+
    tag(264,41,161,'Z  [Ω]',O,PO,28)+box(94,346,571,43,'none',12,O,2+2*wave(t));
  const risk=k==='risk', fault=k==='defect'||risk, compare=k==='compare';
  let s='';
  if(!fault){
    // Alternative loops, not a link between N and PE.
    for(const earth of [true,false]){
      const x=earth?20:374, p=compare&&!earth?ramp(t,.86,.78):1,c=earth?O:B;
      const a=x+43, b=x+279;
      const wire='M'+a+' 132V118H'+b+'V'+(earth?277:221)+'H'+a+'V188';
      s+=box(x,15,326,304,earth?PO:PB,20)+label(x+163,55,earth?'L – PE':'L – N',28,c)+
        label(x+163,89,earth?'דרך האדמה':'דרך האפס',24,c);
      if(earth)s+=box(x+12,250,302,61,'#e8d0b2',10)+[a,b].map(z=>box(z-7,250,14,48,'#b16d37',3,C,2)).join('');
      s+=path(wire,c,5)+fade(p,flow(wire,t,earth?amber:'#91c0ed',4,earth?44:74))+
        arrow(a+56,118,b-50,118,c,4)+arrow(b-47,earth?277:221,a+55,earth?277:221,c,4)+
        source(a,160)+label(a+93,171,'תקלה',25,c)+dot(b,160,21,'#ffeab0')+
        path('M'+(b+4)+' 138l-17 25h12l-4 18 18 -26h-12Z',O,2,amber);
      if(!earth)s+=fade(p,label(x+165,281,'מוליך מתכתי',26,B));
      else s+=label(x+246,221,'PE',24,G);
    }
    return s+tag(360,368,588,compare?'אותו מקור, מסלולי חזרה שונים':'עכבה גבוהה יכולה לנבוע מכמה סיבות',compare?B:O,compare?PB:PO);
  }
  const f=risk?1:ramp(t,.45,2.2);
  s+=label(348,46,'מוליך ההגנה',28,G)+box(35,151,650,66,'#d6efe4',26)+
    box(65,169,590,30,'#dd9755',6,O)+box(270,133,166,103,steel,10,C,3)+
    repeat(2,i=>dot(304+98*i,183,20,'#d9e5ef',C,3)+line(292+98*i,171,316+98*i,195,S,4))+
    fade(.4+.58*f,path('M345 135l15 34 -15 36 7 28',O,4+f*6))+
    arrow(354,100,354,132,O,3)+label(354,91,'מגע פגום אפשרי',24,O)+
    flow('M66 184H260',t,'#ffde9a',5,60)+flow('M445 184H649',t,'#ffde9a',5,60);
  if(!risk)return s+tag(360,324,513,'עכבת החיבור מתווספת ללולאה',O,PO);
  const r=ramp(t,0,2.3);
  return s+label(165,288,'עכבת הלולאה',25,O)+label(543,288,'זרם התקלה',25,B)+
    box(37,305,256,22,P)+box(37,305,110+127*r,22,O)+box(414,305,256,22,P)+box(414,305,235/(1+1.15*r),22,B)+
    tag(360,380,337,'באותו מתח הזנה',S,P);
}

function loads(k,t){
  const sums=k==='loads',x=546;
  let s=label(91,102,'מקור',27,B)+label(216,165,'זרם הקו',25,B)+label(x,47,'תאורה',26,G)+
    label(x,383,'מנועים',26,B)+box(382,62,319,110,PG,18)+box(382,235,319,110,PB,18);
  const feeder='M89 207H307', top='M307 207V117H470', bottom='M307 207V290H470';
  s+=path(feeder,B,6)+path(top,G,6)+path(bottom,B,6)+source(58,207,31)+dot(307,207,7,B)+
    flow(feeder,t,'#9fccef')+flow(top,t,light)+flow(bottom,t,'#9fccef')+arrow(167,207,239,207,B,5,16)+
    lamp(470,117,26,t)+dot(470,290,28,W,B,4)+label(470,300,'M',28,B);
  if(sums){
    for(const i of [0,1]){
      const y=117+i*173;
      s+=fade(ramp(t,.23+i*.75,.65),box(523,y-33,75,66,W)+box(606,y-33,75,66,W)+
        sub(556,y+9,'P',i+1,B)+sub(638,y+9,'Q',i+1,O));
    }
    return s+box(43,280,259,67,P)+sub(98,322,'P','Σ',B)+sub(229,322,'Q','Σ',O)+
      path('M528 208H360V312',V,3,'none','7 6')+arrow(360,312,311,312,V,3,11);
  }
  return s+label(595,126,'ענף א׳',26,G)+label(595,300,'ענף ב׳',26,B)+
    box(77,265,165,82,PB)+label(159,319,'I = ?',35,B);
}

function triangle(k,t){
  const stages=['sum','active','reactive','apparent','angle'],stage=stages.indexOf(k);
  const q=stage===2, p=stage===1, h=stage===3, a=stage===4;
  const u=stage===0?ramp(t,.3,2):1,v=stage===0?ramp(t,1.4,2.2):1,w=stage===0?ramp(t,3.65,1.4):1;
  const tx=393,ty=317;
  let s=path('M60 317H393V83Z','#d6e0ea',3,'#fafcff')+path('M372 317V296H393',S,2)+
    arrow(60,ty,60+333*u,ty,B,p?9:5,16)+arrow(tx,ty,tx,ty-234*v,O,q?9:5,16)+
    arrow(60,ty,60+333*w,ty-234*w,V,h?9:5,16)+
    label(226,363,'P',31,B)+label(420,210,'Q',31,O)+label(196,186,'S',31,V);
  if(p||q||h){
    const coord=p?[60+333*ramp(t,0,1.65),317]:q?[393,317-234*ramp(t,0,1.7)]:[60+333*ramp(t,0,2),317-234*ramp(t,0,2)];
    s+=dot(...coord,8,W,p?B:q?O:V,4);
  }
  if(a||k==='recap'){
    const r=82+6*wave(t,2);
    s+=path('M60 317h'+r+'a'+r+' '+r+' 0 0 0 '+(-.1818*r)+' '+(-.575*r)+'Z',G,3,PG)+label(172,295,'φ',30,G);
  }
  if(stage===0){
    s+=label(360,39,'מחברים לפי רכיבים',26,C);
    for(const [j,x] of [520,633].entries()){
      const c=j?O:B;
      for(let i=0;i<2;i++)s+=box(x-43,67+83*i,86,66,j?PO:PB)+sub(x-5,109+83*i,j?'Q':'P',i+1,c,31);
      s+=line(x-43,234,x+43,234,c,3)+fade(j?v:u,sub(x-5,277,j?'Q':'P','Σ',c,30));
    }
    return s+fade(w,tag(574,356,218,'הגודל הכולל',V,lilac,24));
  }
  s+=label(229,43,a?'זווית ההספק':'משולש ההספקים',27);
  for(const [i,[name,unit,c,bg]] of [['פעיל','W',B,PB],['היגבי','var',O,PO],['מדומה','VA',V,lilac]].entries()){
    const y=36+i*116, focus=i===stage-1;
    s+=box(467,y,225,102,bg,16,focus?c:'none',2.5+wave(t,2)*2)+
      label(579,y+42,name,27,c)+label(579,y+80,unit,29,c);
  }
  return s;
}

function cone(k,t){
  const candela=k==='candela', lux=k==='lux', all=k==='lumens';
  const hue=candela?V:lux?G:O, a=candela?-.27+.53*ramp(t,.13,2.55):0;
  let s=box(21,18,424,370,'#f7fafc',20)+line(233,18,233,54,C,6)+
    path('M185 68L68 323H397L281 68Z','none',0,'#fff1c7')+
    path('M183 68l19 -20h62l19 20Z',C,5,C)+line(190,73,276,73,amber,7)+
    path('M57 317L106 288H406L357 317Z',S,2,lux?'#98d7bf':'#dbe9e7')+
    box(57,317,300,9,S,2)+line(71,327,71,366,S,7)+line(341,327,341,366,S,7);
  for(let i=0;i<7;i++){
    const x=87+i*48;
    const lightPath='M233 79L'+x+' 304';
    if(!candela)s+=path(lightPath,all?'#dd9337':'#eabb63',2.2)+flow(lightPath,t,all?'#f2b249':'#ffdf83',4,77);
    if(lux)s+=dot(x,303,4+2*wave(t),G);
  }
  if(candela){
    const x=233+213*Math.sin(a);
    s+=path('M233 80L'+(x-37)+' 284H'+(x+37)+'Z',V,1.8,'#e1d9fa')+
      arrow(233,80,x,284,V,4,17)+label(300,162,'ω',27,V);
  }
  if(lux)s+=box(108,341,205,36,PG)+label(210,368,'משטח העבודה',22,G);
  for(const [i,[name,u,c,bg]] of [['שטף אור','lm',O,PO],['עוצמת אור','cd',V,lilac],['הארה','lx',G,PG]].entries()){
    const y=30+i*120;
    s+=box(463,y,233,108,bg,15,c===hue&&k!=='lamp'?c:'none',3+1.5*wave(t))+
      label(579,y+44,name,26,c)+label(579,y+86,u,31,c);
  }
  return s;
}

function room(k,t){
  const plan=k==='floor',direct=k==='direct'||plan, top=direct?133:58;
  let s=label(184,35,'מבט על',25)+label(533,35,'חתך החדר',25)+
    box(54,94,269,205,'#f7fafc',3,S,4)+arrow(30,94,30,299,B,2.6,14,true)+
    box(8,173,39,45,W)+label(28,203,'a',27,B)+arrow(54,323,323,323,B,2.6,14,true)+box(165,300,45,46,W)+label(188,332,'b',27,B)+
    line(350,17,350,345,'#dbe6ea',2)+line(374,58,688,58,C,6)+line(374,326,688,326,S,5)+
    line(515,58,515,116,C,3)+path('M469 128l12 -12h68l12 12Z',C,3,C)+
    box(395,248,206,10,G,2)+line(414,259,414,325,C,6)+line(579,259,579,325,C,6)+
    label(500,289,'משטח',22,G)+label(500,315,'העבודה',22,G);
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){
    const x=99+90*i,y=145+102*j;
    s+=dot(x,y,37+wave(t+i*.2,3)*2,'#fff2d3')+lamp(x,y,14,t,O);
  }
  if(direct){
    s+=path('M471 133H559L608 247H423Z','none',0,'#fff1d1')+line(472,130,558,130,amber,6);
    for(let i=0;i<3;i++)s+=flow('M'+(489+i*26)+' 137L'+(447+i*68)+' 238',t,'#e0a239',3,47);
  }else{
    s+=path('M469 116L401 62H630L560 116Z','none',0,'#ffedbb')+line(471,112,559,112,amber,5);
    for(const [a,b,d] of [[491,416,443],[537,605,562]]){
      const ray='M'+a+' 108L'+b+' 63L'+d+' 237';
      s+=path(ray,'#f3c563',2)+flow(ray,t,O,3,62);
    }
  }
  const h=plan?ramp(t,2.4,1.05):ramp(t,.06,1.47), y=248-(248-top)*h;
  if(plan)s+=fade(.6+.4*wave(t),box(50,90,277,213,'none',6,B,3));
  return s+line(607,248,684,248,G,2,'5 4')+line(568,top,684,top,B,2,'5 4')+
    arrow(655,248,655,y,B,3,12,true)+fade(h,box(631,top+(248-top)/2-22,47,43,W)+
      label(654,top+(248-top)/2+10,direct?'h′':'h',27,B))+
    tag(360,384,641,plan?'המידות במטרים והמקדם חסר יחידות':direct?'תאורה ישירה · מהגוף למשטח':'תאורה בלתי ישירה · מהתקרה למשטח');
}
function convert(k,t){
  const rev=k==='watts';
  let s=box(21,20,294,369,P,20)+path('M83 148L113 121H222L252 148Z',C,4,C)+
    path('M88 153H247L290 296H44Z','none',0,'#ffebbb')+line(90,153,245,153,amber,7)+
    label(166,58,'הספק חשמלי',26,B)+label(167,361,'שטף אור',27,O);
  const watts='M167 73V122';
  s+=arrow(167,73,167,122,B,6)+flow(watts,t,'#83b8ed',3,44)+
    label(235,101,'W',26,B)+label(167,283,'lm',28,O);
  for(const dx of [-1,0,1])s+=arrow(166+dx*52,173,166+dx*84,246,O,4)+flow('M'+(166+dx*52)+' 173L'+(166+dx*84)+' 246',t,amber,3,45);
  s+=label(510,59,rev?'מחפשים את ההספק':'יעילות אורית',27,C)+
    box(346,95,331,85,PO)+label(512,132,'שטף אור',26,O)+label(511,163,'lm',25,O)+
    box(346,254,331,85,PB)+label(512,290,'הספק חשמלי',26,B)+label(511,323,'W',25,B);
  if(rev)s+=arrow(384,181,384,251,G,3)+tag(531,225,247,'מחלקים ביעילות',G,PG,24)+
    box(339,247,345,99,'none',13,G,3+wave(t));
  else s+=line(371,215,656,215,C,3)+tag(512,384,253,'lm / W',G,PG,27)+
    fade(1-ramp(t,1.35,.33),box(339,88,345,99,'none',13,G,3+wave(t)))+fade(ramp(t,1.64,.31),box(339,247,345,99,'none',13,G,3+wave(t)));
  return s;
}
function branch(t){
  let s=label(357,50,'כולם מקבלים את אותו מתח מופע',28,C)+
    label(54,125,'L1',26,B)+label(54,300,'N',26,S)+
    line(87,116,645,116,B,5)+line(87,290,645,290,S,5)+
    arrow(128,119,128,287,V,3,12,true)+box(89,180,74,46,W)+sub(119,209,'U','ph',V,26);
  for(let i=0;i<3;i++){
    const x=231+180*i,f=ramp(t,.3+i*.85,.9);
    s+=line(x,116,x,290,G,4)+dot(x,116,6,B)+dot(x,290,6,S)+flow('M'+x+' 117V289',t,light,3,45)+lamp(x,204,31,t);
    s+=fade(f,box(x-77,322,154,56,PB,8)+sub(x-5,358,'P','0',B));
  }
  return s;
}
function panel(k,t){
  const rated=k==='protection', focus=k==='trace'||k==='equal', ask=k==='triple', all=k==='three';
  const pick=focus?(k==='equal'||t>=60?0:Math.min(2,Math.floor(t/2.75))):-1;
  let s=box(108,55,140,280,PB,15,B,2.5)+label(180,35,'מפסק ראשי',25,B)+
    label(411,35,'מפסקי ענף',25,G)+label(596,35,'תאורה',25,C)+
    line(179,95,179,297,B,2,'4 9');
  for(let j=0;j<3;j++){
    const y=95+j*98, highlight=pick<0||pick===j, h=2+wave(t,2)*2;
    const branch='M55 '+y+'H549', term='M585 '+y+'H661';
    if(focus&&highlight)s+=box(14,y-39,684,80,'none',17,G,3.2);
    const color=highlight?G:S;
    s+=fade(highlight?1:.38,label(36,y+9,'L'+(j+1),26,B)+path(branch,B,5)+
      path('M365 '+y+'H548',color,5)+path(term,S,5)+
      flow(branch,t,light,3.4,62)+lamp(566,y,20,t)+label(685,y+9,'N',25,S)+
      box(133,y-24,92,48,W,7,B,rated?h:2)+line(149,y,211,y,B,4)+dot(149,y,5,W,B,3)+dot(211,y,5,W,B,3)+
      box(365,y-30,92,60,PG,9,G,rated?h:2.4)+line(365,y,457,y,G,4)+dot(382,y,5,W,G,3)+dot(439,y,5,W,G,3));
    if(ask||all||focus){
      s+=fade(highlight?ramp(t,j*.27,.59):.24,arrow(253,y,327,y,B,4,14)+label(290,y-14,'I',24,B)+
      arrow(466,y,528,y,G,4,13)+label(501,y-14,'I',24,G));
    }
  }
  const caption=ask?'איזה זרם עובר בכל מוליך מופע?':rated?'לראשי שלושה קטבים, לכל ענף קוטב אחד':
    all?'לכל מופע מסלול משלו':focus?'זרם הקו וזרם הענף שלו שווים':'שלושה ענפים זהים, אחד לכל מופע';
  if(!ask&&!focus&&!all&&!rated)s+=fade(.5+.5*wave(t,2.5),box(354,53,114,282,'none',17,G,3));
  return s+tag(360,382,650,caption,ask?V:G,ask?lilac:PG);
}

// The three loads share a star point. Voltage arrows measure across a
// branch, never along a wire. Identical halos indicate equal RMS values.
function star(k,t){
  const volts=k==='symmetric';
  let s=label(360,40,volts?'בין כל מופע לאפס':'שלושה ענפים ונקודת אפס אחת',28);
  for(let j=0;j<3;j++){
    const y=102+j*108, p=volts?1:ramp(t,j*.78,.78);
    s+=label(52,y+9,'L'+(j+1),26,B)+line(85,y,257,y,B,5)+
      lamp(287,y,30,t)+line(317,y,528,y,S,5)+dot(528,y,6,S)+
      fade(p,flow('M86 '+y+'H253',t,'#9ac9fa',4,52)+line(317,y,528,y,G,5)+dot(528,y,8,G));
    if(volts)s+=line(226,y,226,y+41,S,2,'4 4')+line(348,y,348,y+41,S,2,'4 4')+
      arrow(226,y+41,348,y+41,V,3.5,14,true)+sub(403,y+48,'U','ph',V,25);
  }
  return s+path('M528 102V318M528 210H628',G,5)+dot(528,210,9+3*wave(t),G)+label(659,220,'N',30,G)+
    label(610,160,'אפס',25,G)+(volts?'':tag(280,383,435,'החיבור המשותף בצד ימין'));
}

// Keep the same triangle across the three operations. The foot of the
// perpendicular moves with the angle and the hypotenuse has constant length.
function projection(k,t){
  const rev=k==='reverse', vary=k==='projection', p=ramp(t,.22,2.14);
  const angle=vary?.34+.28*p:.62;
  const x=53,y=312,x1=x+360*Math.cos(angle),y1=y-360*Math.sin(angle);
  const a=rev?p:1-p, v=y1+(y-y1)*(1-a);
  return label(362,40,rev?'מההספק הפעיל לגודל המדומה':'ההיטל של ההספק המדומה',28)+
    path('M53 312L'+x1+' '+y1+'V312Z','#e2eaf2',2,'#f5f9fc')+
    path('M133 312 A80 80 0 0 0 '+(53+80*Math.cos(angle))+' '+(312-80*Math.sin(angle)),G,3)+
    label(164,299,'φ',26,G)+line(x1,y1,x1,y,O,3,'7 6')+path('M'+(x1-17)+' 312v-17h17',O,2)+
    arrow(x,y,x1,y1,V,rev?7:5,15)+arrow(x,y,x1,y,B,rev?5:7,15)+
    label((x+x1)/2-18,(y+y1)/2-21,'S',30,V)+label((x+x1)/2,355,'P',30,B)+
    label(x1+26,(y+y1)/2,'Q',27,O)+dot(x1,v,8+wave(t),W,G,4)+
    box(448,83,242,91,rev?PB:lilac)+label(569,121,rev?'הספק פעיל':'הספק מדומה',26,rev?B:V)+
    label(569,156,rev?'P  [W]':'S  [VA]',26,rev?B:V)+
    arrow(480,181,480,264,G,4,14)+label(586,233,rev?'÷ cos φ':'× cos φ',29,G)+
    box(448,271,242,91,rev?lilac:PB)+label(569,309,rev?'הספק מדומה':'הספק פעיל',26,rev?V:B)+
    label(569,344,rev?'S  [VA]':'P  [W]',26,rev?V:B);
}

function routes(k,t){
  let s=label(360,38,'איך מגיעים לאותו זרם קו?',28);
  for(const j of [0,1]){
    const y=j?280:105, c=j?V:B, on=k==='routes'||(j?k==='fromS':k==='fromP');
    const wire='M167 '+y+'H471L531 193H570';
    s+=fade(on?1:.32,path(wire,c,5)+flow(wire,t,j?'#d3c6fc':'#a6d3fc',4,64)+
      box(24,y-39,144,79,j?lilac:PB,12,c,2)+label(96,y+10,j?'S  [VA]':'P  [W]',27,c)+
      (j?label(310,331,'כבר נתון בוולט־אמפר',23,V):
        box(217,70,177,68,PO,10,O,2.8)+label(305,114,'÷ cos φ',30,O))+
      dot(471,y,7,c));
  }
  return s+box(212,162,269,65,PG,12)+label(347,203,'÷ (√3 × Uₙ)',30,G)+
    arrow(534,193,575,193,G,5)+dot(633,193,55,W,G,4)+label(633,203,'I  [A]',29,G)+
    tag(360,384,656,'בשני המסלולים מחלקים בשורש שלוש ובמתח השלוב',G,PG,23);
}
function totals(k,t){
  const full=k==='full',sum=k==='total';
  let s=label(360,43,'שלושת הענפים המאוזנים',28);
  const a=sum?ramp(t,1.83,1.7):0;
  for(let i=0;i<3;i++){
    const x=130+230*i;
    const active=k==='numerator'?ramp(t,i*.39,.62):1;
    s+=box(x-87,70,174,171,PB,17)+label(x,104,'L'+(i+1),25,B)+
      line(x,112,x,165,B,3)+lamp(x,139,19,t+i*.2)+
      fade(.36+.64*active,box(x-60,176,120,57,W,9)+sub(x-6,211,'P','ph',B));
    if(!full)s+=fade(active,arrow(x,246,x-a*(i-1)*31,285,B,2.6,11)+
      box(x-88-a*(i-1)*50,295,176,56,PB,9,B,2)+sub(x-6-a*(i-1)*50,331,'P','ph',B));
  }
  if(full){
    return s+arrow(360,249,360,289,B,4)+tag(360,335,498,'הספק פעיל תלת־מופעי כולל',B,PB);
  }
  return s+fade(1-a,label(245,335,'+',26,B)+label(475,335,'+',26,B))+
    fade(a,path('M92 359V370H628V359',G,3)+sub(349,395,'3P','ph',G,26));
}
function volts(k,t){
  const vec=k==='phase'||k==='vector', div=k==='divisor', exp=k==='vector';
  if(vec){
    const u=exp?1:ramp(t,.4,2.35), h=exp?wave(t,2):0;
    // Two equal phase-to-neutral voltages 120 degrees apart. The
    // line-voltage phasor is their tip-to-tip difference, U12 = U1 - U2.
    const dx=76*Math.sqrt(3), a=[205+dx,114],b=[205-dx,114],n=[205,190];
    let s=label(206,41,'מתחי המופע',26,B)+
      dot(...n,152,'none','#d2dee8',2)+
      arrow(...n,205,342,steel,4)+
      arrow(...n,...a,B,5,16)+arrow(...n,...b,B,5,16)+dot(...n,6,B)+label(236,224,'N',25,B)+
      label(340,95,'L1',24,B)+label(74,95,'L2',24,B)+
      sub(316,187,'U','ph',B,26)+sub(89,187,'U','ph',B,26)+
      path('M157 162A55 55 0 0 1 253 162',B,2.6)+label(203,166,'120°',22,B)+
      fade(u,arrow(...b,205-dx+u*2*dx,114,V,4+h*1.6,16)+sub(189,96,'U','line',V,26));
    s+=box(401,63,293,235,P,19)+label(547,105,'בין מופע לאפס',25,B)+line(441,132,561,132,B,8)+
      label(547,189,'בין שני מופעים',25,V)+line(441,214,441+Math.sqrt(3)*120*u,214,V,8)+
      fade(u,label(548,269,exp?'√3 × U':'מתח שלוב',27,V).replace('√3 × U</text>','√3 × U<tspan dy="7" font-size="19">ph</tspan></text>'));
    return s+tag(360,386,634,exp?'יחס הגדלים במערכת סימטרית':'החץ הסגול מייצג הפרש בין שני מתחים',V,lilac);
  }
  let s=label(360,42,'המכנה בחישוב לפי הספק פעיל',27,B);
  const ys=[106,177,248,319];
  for(let i=0;i<4;i++){
    const y=ys[i];
    s+=label(48,y+8,i===3?'N':'L'+(i+1),26,i===3?S:B)+line(85,y,359,y,i===3?S:B,4);
  }
  s+=arrow(174,106,174,177,V,3.4,13,true)+sub(220,148,'U','line',V,25)+
    arrow(300,106,300,319,G,3.4,14,true)+sub(332,223,'U','ph',G,24);
  const p=div?ramp(t,.1,1):1;
  s+=box(406,71,271,67,PB,12)+label(541,116,'√3',32,B)+
    box(406,167,271,67,lilac,12,V,div?2:3+wave(t)*2)+sub(530,208,'U','line',V,29)+
    label(541,162,'×',24,S)+label(541,257,'×',24,S)+
    box(406,263,271,67,PO,12,O,div?2+3*p:2)+label(541,306,'cos φ',32,O);
  return s+tag(360,385,623,'מקדם ההספק נשאר במכנה',O,PO);
}
function cancel(k,t){
  const step=['rootOne','rootTwo'].includes(k), roots=k==='replace'||step, product=k==='product';
  const crossed=k==='cancel'||k==='remain', same=k==='matching'||k==='topThree'||k==='bottomThree';
  const prog=step?1:roots?ramp(t,.24,1.33):1, joint=roots?0:product?ramp(t,.56,2.27):1;
  const gone=k==='remain'?1:crossed?ramp(t,.4,1.36):0, emphasis=same?wave(t,2.4):0;
  let s=label(360,42,roots?'מחליפים את המתח השלוב':product?'כפל של שני שורשים שווים':same?'גורם משותף במונה ובמכנה':'מצמצמים במונה ובמכנה',27,C)+
    sub(56,192,'I','max',B,29)+label(113,191,'=',31,C)+line(139,182,681,182,C,3.5);
  const tile=(x,y,w,c,bg,txt,subText='',highlight=false)=>
    box(x-w/2,y-37,w,69,bg,10,highlight?G:'none',2.4+emphasis*2)+
    (subText?sub(x-7,y+8,txt,subText,c,29):label(x,y+9,txt,31,c));
  s+=fade(1-ramp(gone,0,.27),tile(324,116,88,G,PG,'3','',same&&k!=='bottomThree')+label(389,123,'×',25,S))+
    tile(475-63*gone,116,125,B,PB,'P','ph');
  const mult=(x)=>label(x,260,'×',24,S);
  s+=fade(1-ramp(joint,0,.48),tile(190,252,85,B,PB,'√3')+mult(246)+
    fade(1-ramp(prog,0,.48),tile(359,252,172,V,lilac,'U','line'))+
    fade(ramp(prog,.48,.52),tile(303,252,85,V,lilac,'√3')+mult(362)))+
    fade(ramp(joint,.48,.52)*(1-ramp(gone,0,.4)),tile(264,252,88,G,PG,'3','',same&&k!=='topThree')+mult(334))+
    fade(ramp(prog,.48,.52),tile(428-8*joint-85*gone,252,93+21*joint,B,PB,'U','ph'))+
    mult(499-85*gone)+tile(590-85*gone,252,145,O,PO,'cos φ');
  if(step)s+=box(k==='rootOne'?144:257,211,92,77,'none',12,k==='rootOne'?B:V,3+2*wave(t));
  if(k==='remain')s+=box(428,212,155,76,'none',13,O,3+wave(t));
  if(crossed){
    const progress=ramp(t,.03,.45);
    s+=fade(1-ramp(gone,0,.27),line(289,144,289+70*progress,144-62*progress,O,4)+line(229,280,229+70*progress,280-62*progress,O,4));
  }
  return s+tag(361,364,620,roots?'רק המתח השלוב מוחלף בשני גורמים':product?'√3 × √3 = 3':same?'מעל הקו שלושה ענפים, מתחתיו כפל שורשים':'מתח המופע ומקדם ההספק נשארים',G,PG);
}
export function render(row,t){
  const k=row.scene,p=row.page,white=box(0,0,720,410,W,0);
  if(p===15)return white+returnPaths(k,t);
  if(p===12||k==='loads')return white+loads(k,t);
  if(p===11)return white+triangle(k,t);
  if(p===17)return white+cone(k,t);
  if(p===16)return white+room(k,t);
  if(p===18)return white+(k==='parallel'?branch(t):convert(k,t));
  if(p===19){
    if(['star','symmetric'].includes(k))return white+star(k,t);
    if(['projection','projected','reverse'].includes(k))return white+projection(k,t);
    if(['routes','fromP','fromS'].includes(k))return white+routes(k,t);
    if(['full','numerator','total'].includes(k))return white+totals(k,t);
    if(['divisor','line','phase','vector'].includes(k))return white+volts(k,t);
    if(['replace','rootOne','rootTwo','product','matching','topThree','bottomThree','cancel','remain'].includes(k))return white+cancel(k,t);
    return white+panel(k,t);
  }
  // Match the exact drawings encountered earlier in the recording.
  if(p===1){
    const scene={return:'trace',open:'trip',isolate:'isolate',steady:'select',end:'shining'}[k];
    return opening({scene,page:1},t);
  }
  if(k==='copper')return middle({scene:'copper',page:14},t);
  if(k==='time')return middle({scene:'gap',page:8},t);
  return middle({scene:'send',page:10},t);
}

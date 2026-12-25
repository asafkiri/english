// Power diagrams. All geometry, including rotor, field, demand and vector paths,
// is derived from elapsed cue time so scrubbing restores the same frame.
const ink='#142f46',grey='#49647b',P='#185daa',Q='#b74913',S='#7045a4',G='#00745f',
  sky='#e8f3ff',mint='#e2f6ed',peach='#fff0df',violet='#f0eafa',fog='#f0f5f9',w='#fff';
const cycle=t=>.5-.5*Math.cos(t*Math.PI/2), clamp=t=>Math.max(0,Math.min(1,t)), rise=t=>clamp(t)**2*(3-2*clamp(t));
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const group=(x,y,body,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>';
const fade=(a,body)=>'<g opacity="'+a+'">'+body+'</g>';
const box=(x,y,width,height,f=fog,r=14,c='none',th=2)=>'<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" fill="'+f+'" rx="'+r+'" stroke="'+c+'" stroke-width="'+th+'"/>';
const dot=(x,y,r,f,c='none',th=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+th+'"/>';
const path=(d,c=ink,b=4,f='none',dash='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+b+'" fill="'+f+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+(dash||'none')+'"/>';
const line=(x,y,X,Y,c=ink,b=4,dash)=>path('M'+x+' '+y+'L'+X+' '+Y,c,b,'none',dash);
const arrow=(x,y,X,Y,c=ink,b=6)=>{
  const a=Math.atan2(Y-y,X-x),l=Math.min(10+b,Math.hypot(X-x,Y-y)*.45),dx=l*Math.cos(a),dy=l*Math.sin(a);
  return line(x,y,X-dx*.6,Y-dy*.6,c,b)+path('M'+(X-dx+dy*.47)+' '+(Y-dy-dx*.47)+'L'+X+' '+Y+' '+(X-dx-dy*.47)+' '+(Y-dy+dx*.47)+'Z',c,1,c)
};
const tx=(x,y,str,sz=26,c=ink,b=700)=>'<text x="'+x+'" y="'+y+'" style="font: '+b+' '+sz+'px Arial, sans-serif;direction:'+(/[א-ת]/.test(str)?'rtl':'ltr')+';unicode-bidi:isolate;text-anchor:middle;fill:'+c+'">'+str+'</text>';
const heading=str=>tx(360,41,str,29);
const base=(str,c=P,bg=sky)=>box(22,341,676,53,bg,14)+tx(360,376,str,26,c);
const pulse=(x,y,X,Y,t,c=P,n=3,r=5)=>seq(n,i=>{const f=((t+i)/n)%1;return dot(x+(X-x)*f,y+(Y-y)*f,r,c,w,1.4)});
const spin=(x,y,r,t,active=true)=>group(x,y,dot(0,0,r,w,ink,4)+'<g transform="rotate('+(active?100*t:0)+')">'+seq(5,i=>'<g transform="rotate('+i*72+')">'+path('M0 0Q-14 -7 -6 -22Q8 -23 9 -16Q8 -8 0 0',active?P:grey,1,active?'#4b94d6':'#98aabb')+'</g>')+'</g>'+dot(0,0,5,ink),1);
function machine(x,y,t,s=1,on=true){
  const edge=on?P:grey,shade=on?'#bcddee':'#d6e0e8';
  return group(x,y,box(-66,51,137,10,ink,4)+box(-53,32,18,21,ink,1)+box(42,32,18,21,ink,1)+box(-41,-68,66,32,shade,5,ink,3)+box(-44,-72,72,8,ink,3)+box(-85,-40,141,82,shade,24,ink,3)+box(-59,-49,122,98,on?'#87bfdf':'#a5b5c3',23,ink,3)+seq(6,i=>line(-46,-32+13*i,51,-32+13*i,edge,5))+box(39,-48,44,96,shade,22,ink,3)+box(55,-16,56,32,'#d7e3e9',8,ink,3)+line(80,-13+26*cycle(on?t*3:0),106,-13+26*cycle(on?t*3:0),grey,3)+spin(-5,0,28,t,on),s)
}
function circuit(t){
  let f=Math.sin(t*2.2);
  return heading('מנוע חד־מופעי בין מופע לאפס')+
    path('M103 193V98H510V300H103V193',ink,5)+dot(103,201,43,w,ink,4)+path('M73 201q15 -41 30 0t30 0',P,5)+
    tx(100,80,'L',25)+tx(103,330,'N',25)+tx(236,79,'I<tspan dy="5" font-size="70%">ph</tspan>',29,P)+arrow(188,98,308,98,P,6)+arrow(308,300,188,300,P,6)+
    pulse(220+27*f,98,285+27*f,98,0,P,2)+pulse(275-27*f,300,210-27*f,300,0,P,2)+
    arrow(318,198,318,108,Q,4)+arrow(318,198,318,290,Q,4)+tx(259,210,'U<tspan dy="5" font-size="70%">ph</tspan>',30,Q)+
    machine(510,205,t,1.18)+base('החצים מסמנים כיווני ייחוס לזרם החילופין')
}
function combined(t,show){
  const a=show?1:.15+.85*rise((t-.25)/2),x=90,y=297,m=338,n=251,X=581,Y=86;
  return heading(show?'סכום הרכיבים קובע את החץ השקול':'חיבור שני הספקים מרוכבים')+
    arrow(x,y,674,y,grey,3)+arrow(x,y,x,61,grey,3)+tx(664,278,'P',23)+tx(43,65,'Q',23)+
    path('M90 86H581V297',grey,2,'none','5 7')+tx(43,104,'Q<tspan dy="5" font-size="70%">T</tspan>',23,Q)+tx(581,325,'P<tspan dy="5" font-size="70%">T</tspan>',23,P)+
    path('M338 297V251',grey,2,'none','5 7')+
    fade(show?1:.18+.82*rise((t-1.7)/1.15),arrow(x,y,X,Y,S,8)+tx(314,166,'S<tspan dy="5" font-size="70%">T</tspan>',30,S)+pulse(x,y,X,Y,t*1.2,S))+
    arrow(x,y,m,n,P,6)+tx(294,245,'S₁',27,P)+arrow(m,n,m+(X-m)*a,n+(Y-n)*a,G,6)+tx(495,205,'S₂',27,G)+dot(x,y,6,ink)+
    (show?pulse(90,86,581,86,t*1.6,Q,5)+pulse(581,86,581,297,t*1.2,P,2):'')+
    base(show?'מחברים בנפרד את הרכיב הפעיל ואת ההיגבי':'קצה החץ הראשון הוא תחילת החץ השני',S,violet)
}
function tri(x,y,len,h,t,main='all',angle=false,old=0){
  const end=x+len,top=y-h,arc=Math.atan(h/len);
  const col=k=>main===k||main==='all'?1:.5, thick=k=>main===k?9:6;
  const vector=(a,b,c,d,k,hue)=>fade(col(k),arrow(a,b,c,d,hue,thick(k))+(main===k||main==='all'&&k==='S'?pulse(a,b,c,d,t*1.2,hue,3,4.5):''));
  return path('M'+x+' '+y+'H'+end+'V'+top+'Z','none',0,violet)+
    (old?line(x,y,end,y-old,grey,3,'7 6'):'')+path('M'+(end-19)+' '+y+'v-19h19',grey,2)+
    (angle?path('M'+(x+75)+' '+y+'A75 75 0 0 0 '+(x+75*Math.cos(arc))+' '+(y-75*Math.sin(arc)),S,3)+tx(x+104,y-104*Math.tan(arc/2)+7,'φ',27,S):'')+
    vector(x,y,end,y,'P',P)+vector(end,y,end,top,'Q',Q)+vector(x,y,end,top,'S',S)+dot(x,y,5.5,ink)+
    tx(x+len*.52,y+34,'P',27,P)+tx(end+32,y-h*.47+7,'Q',27,Q)+tx(x+len*.47,y-h*.47-16,'S',28,S)
}
function field(t){
  const amp=cycle(t*1.35);
  return group(530,191,seq(3,i=>{let h=29+amp*33+i*10;return fade(.23+.65*amp,path('M-78 0C-153 -'+h+' 153 -'+h+' 78 0C153 '+h+' -153 '+h+' -78 0',Q,2.5))})+
    box(-98,-22,196,44,'#b4cad7',8,ink,3)+seq(7,i=>path('M'+(-67+20*i)+' -21c-13 -30 22 -30 17 0v43c0 24 -24 24 -17 0',Q,6))+
    arrow(amp>.5?-62:62,95,amp>.5?62:-62,95,Q,5))
}
function triangleMode(k,t){
  const [label,hint,key,unit,bottom]={
    work:['הספק פעיל','הבסיס האופקי','P','W','אנרגיה שעוברת לצרכן בכל שנייה'],
    shaft:['הספק פעיל בכניסה','עבודה והפסדים','P','W','חלק מההספק מסובב את הציר'],
    react:['הספק היגבי בעומס השראי','הרכיב האנכי','Q','var','הרכיב ההיגבי ניצב להספק הפעיל'],
    field:['סליל במנוע','אגירה והחזרה','Q','var','השדה המגנטי מתחזק ונחלש'],
    apparent:['הספק מדומה','אורך היתר','S','VA','היתר מבטא את השילוב בין שני הרכיבים'],
    orthogonal:['משולש ישר זווית','משפט פיתגורס','all','S² = P² + Q²','אורך היתר הוא גודל ההספק המדומה'],
    angle:['זווית המופע','מקדם ההספק','S','cos φ = P / S','באותו מתח, ככל שהיתר ארוך יותר הזרם גדל'],
    lowQ:['הבסיס קבוע','הזווית משתנה','Q','P = const','הניצב האנכי גדל כאשר ההספק ההיגבי עולה'],
    highQ:['אותו הספק פעיל','היתר מתארך','S','S ↑    I ↑','במתח קבוע, הספק מדומה גדול דורש יותר זרם']
  }[k];
  let h=177;
  const changing=k==='lowQ'||k==='highQ',c=key==='P'?P:key==='Q'?Q:S,bg=key==='P'?sky:key==='Q'?peach:violet;
  if(changing) h=(k==='lowQ'?95:151)+(k==='lowQ'?56:60)*rise(t/3.4);
  let body=heading(label)+tri(55,282,253,h,t,key,changing||k==='angle',changing?95:0)+
    box(375,68,322,254,bg,22)+tx(536,107,hint,26,c);
  if(key==='P'){
    body+=machine(525,205,t,.83)+tx(536,299,'P   [W]',30,c);
    if(k==='shaft')body+=arrow(618,205,674,205,G,7)+heat(523,139,t,.55);
  }else if(k==='react'||k==='field'){
    body+=field(t)+tx(536,312,'Q   [var]',25,c);
  }else if(changing){
    body+=tx(536,165,unit,29,c)+box(410,190,246,22,w,8)+box(410,190,179.63,22,sky,8,P,3)+
     box(410,244,246,22,w,8)+box(410,244,Math.hypot(h,253)*.71,22,S,8)+tx(538,302,'S',25,S)+tx(537,235,'P',22,P);
  }else{
    body+=tx(536,177,k==='apparent'?'S   [VA]':unit,34,c)+
      (k==='angle'?tx(552,255,'φ',42,c)+path('M447 271H629M447 271L617 208',S,3)+path('M501 271a54 54 0 0 0 -3 -19',S,4):
      group(443,284,path('M0 0H182V-62Z','none',0,w)+line(0,0,182,0,P,4)+line(182,0,182,-62,Q,4)+line(0,0,182,-62,S,4)+dot(182*cycle(t),-62*cycle(t),6,S,w)));
  }
  return body+base(bottom,c,bg)
}
function heat(x,y,t,s=1){
 return group(x,y,seq(3,i=>{let p=(t*.75+i*.3)%1;return fade(1-.56*p,path('M'+(i*29-29)+' '+(-p*13)+'q-11 -7 0 -14t0 -14',Q,4))}),s);
}
function motor(k,t){
 const [title,tag]={
   eta:['נצילות המנוע','η = Pₒᵤₜ / Pᵢₙ'],
   heat:['הפסדים במנוע','חלק מהאנרגיה החשמלית הופך לחום'],
   plate:['הספק כניסה והספק יציאה','במנוע מעשי הספק היציאה קטן מהספק הכניסה'],
   input:['מהספק הציר להספק החשמלי','Pᵢₙ = Pₒᵤₜ / η']
 }[k];
 const warm=k==='heat',inverse=k==='input';
 return heading(title)+
  (warm?dot(352,197,118,peach)+heat(350,111,t,1.1):heat(350,115,t,.8))+
  machine(350,208,t,1.09)+
  box(23,85,210,96,inverse||k==='eta'?sky:fog,14)+tx(128,120,'כניסה חשמלית',25,P)+tx(128,159,'Pᵢₙ',32,P)+
  box(486,85,211,96,!inverse?mint:fog,14)+tx(591,120,'יציאה מכנית',25,G)+tx(591,159,'Pₒᵤₜ',32,G)+
  arrow(44,208,246,208,P,14)+pulse(47,208,218,208,t*2.5,P,4)+
  arrow(481,208,676,208,G,10)+pulse(486,208,654,208,t*2.5,G,3)+
  tx(131,258,'מהרשת',25,P)+tx(588,258,'בציר',25,G)+
  (inverse?arrow(539,302,192,302,G,5)+pulse(530,302,222,302,t*2,G,5):tx(350,316,warm?'הפרש ההספקים הוא ההפסד':'Pᵢₙ > Pₒᵤₜ',25,warm?Q:ink))+
  base(tag,inverse?P:warm?Q:G,inverse?sky:warm?peach:mint)
}
function supply(k,t){
 let b=heading(k==='ib'?'זרם העבודה בקו תלת־מופעי':'עומס מאוזן בחיבור כוכב');
 const cx=555,cy=196;
 for(let i=0;i<3;i++){
   let y=92+104*i,x=i===1?402:487;
   b+=tx(46,y+8,'L'+(i+1),25)+line(76,y,x,y,ink,4)+arrow(215,y,298,y,P,6)+pulse(176,y,340,y,t*1.8+i*.67,P,3)+
   line(x,y,cx,cy,ink,4)+dot(x,y,5,ink)+
   group((x+cx)/2,(y+cy)/2,'<g transform="rotate('+[57,0,-57][i]+')">'+box(-35,-19,70,38,mint,3,G,3)+tx(0,9,'Z',24,G)+'</g>');
 }
 return b+tx(253,78,k==='ib'?'I<tspan dy="5" font-size="70%">b</tspan>':'I',26,P)+dot(cx,cy,7,ink)+tx(625,193,'נקודת',23)+tx(625,219,'כוכב',23)+
  arrow(104,144,104,99,Q,4)+arrow(104,144,104,189,Q,4)+tx(166,152,'U<tspan dy="5" font-size="70%">line</tspan>',24,Q)+
  tx(427,262,'U<tspan dy="5" font-size="70%">ph</tspan>',24,S)+arrow(428,238,466,219,S,3)+
  base(k==='ib'?'את זרם העבודה משווים לזרם המבטח':'מתח הקו נמדד בין שני מופעים',k==='ib'?P:Q,k==='ib'?sky:peach)
}
// A card always expands the exact fraction selected in the formula below the picture.
const sub=(a,b)=>a+'<tspan baseline-shift="sub" font-size="70%">'+b+'</tspan>';
const halo=(x,y,c,t)=>dot(x,y,10+6*cycle(2*t), 'none',c,3)+dot(x,y,5,c,w);
function phaseDetail(k,t){
  const symbols=[['P','W',P,sky,'הספק פעיל'],['S','VA',S,violet,'הספק מדומה'],['Z','Ω',G,mint,'עכבה']];
  const which=['phaseP','phaseS','phaseZ'].indexOf(k);
  const overview=k==='phaseOverview', voltage=k==='phaseU';
  const choice=which<0?Math.floor(t/1.6)%3:which;
  const cap=voltage?'על ענף אחד מודדים מתח בין מופע לאפס':overview?'כל שלוש הדרכים נותנות זרם באמפר':
    ['ואט חלקי מכפלת וולט במקדם ההספק','וולט־אמפר חלקי וולט נותן אמפר','וולט חלקי אוהם נותן אמפר'][choice];
  let g=heading(voltage?'מתח על ענף חד־מופעי':overview?'איזה נתון ידוע על הענף?':symbols[choice][4]+' וזרם המופע');
  // Supply at left, machine on right. Arrows mark reference directions.
  g+=line(93,175,93,91,ink,4)+line(93,91,565,91,ink,4)+line(565,91,565,251,ink,4)+
   line(565,251,93,251,ink,4)+line(93,251,93,175,ink,4)+
   dot(93,172,36,w,ink,4)+path('M68 172q12 -32 25 0t25 0',P,5)+
   tx(57,98,'L',26)+tx(57,258,'N',26)+machine(566,176,t,.78)+
   arrow(285,91,379,91,P,6)+arrow(379,251,285,251,P,6)+
   tx(249,79,sub('I','ph'),25,P)+pulse(122,91,249,91,t*1.8,P)+pulse(250,251,122,251,t*1.8,P);
  g+=arrow(176,171,176,103,Q,4)+arrow(176,171,176,240,Q,4)+tx(221,180,sub('U','ph'),25,Q);
  if(voltage)g+=halo(176,91,Q,t)+halo(176,251,Q,t)+box(267,124,200,92,peach,12)+tx(367,160,'מתח הענף',24,Q)+tx(367,195,'U = '+sub('U','ph'),27,Q);
  else {
    const [num,den]=[[sub('P','ph'),'U · cos φ'],[sub('S','ph'),sub('U','ph')],[sub('U','ph'),sub('Z','ph')]][choice];
    const c=symbols[choice][2], top=overview?cycle(t)>.5:t<[3.25,6.9,3.85][choice];
    g+=box(270,108,198,126,symbols[choice][3],14)+tx(308,179,sub('I','ph')+' =',23,ink)+
      box(337,top?116:177,123,49,w,9,c,2)+tx(399,147,num,27,top?c:ink)+line(339,171,458,171,ink,3)+tx(399,207,den,25,top?ink:c);
  }
  return g+symbols.map(([letter,unit,c,bg],i)=>{
    const active=choice===i&&!voltage,x=40+217*i;
    return box(x,276,204,51,active?bg:fog,12,active?c:'none',3)+tx(x+102,309,sub(letter,'ph')+'   ['+unit+']',25,active?c:grey);
  }).join('')+base(cap);
}
function voltages(k,t){
  const ph=k==='phaseVoltage',cx=188,cy=191,r=107,angs=[-30,90,210];
  const nodes=angs.map(a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)]);
  let g=heading(ph?'מתח בין קו לנקודת הכוכב':'מתח שלוב הוא הפרש בין מתחי המופעים')+box(24,57,330,268,fog,18);
  nodes.forEach(([x,y],i)=>{
    const c=i===0?S:i===2?G:grey;
    g+=arrow(cx,cy,x,y,c,i===0?7:5)+tx(x+(i===0?24:i===2?-22:33),y+(i===1?6:0),'L'+(i+1),23,c);
  });
  g+=dot(cx,cy,6,ink)+tx(cx+28,cy+22,'N',20)+path('M148 168A46 46 0 0 1 228 168',grey,3)+tx(cx,122,'120°',23,ink);
  if(ph)g+=pulse(cx,cy,...nodes[0],t*1.85,S,3,4.5);
  else g+=arrow(nodes[2][0],89,nodes[0][0],89,Q,6)+pulse(nodes[2][0],89,nodes[0][0],89,t*1.6,Q,3)+
     nodes.filter((_,i)=>i!==1).map(([x,y])=>line(x,y,x,89,Q,2,'5 5')).join('');
  const c=ph?S:Q;
  const bars=(y,len,clr,name)=>tx(449,y+7,name,23,clr)+box(494,y-9,len,18,clr,8)+dot(494+len*cycle(t*1.7),y,5,w);
  return g+box(371,57,324,268,ph?violet:peach,18)+tx(533,105,ph?'אורך חץ אחד':'הפרש וקטורי',25,c)+
   bars(154,100,S,sub('U','ph'))+bars(216,Math.sqrt(3)*100,Q,sub('U','line'))+
   tx(533,283,sub('U','line')+' = √3 · '+sub('U','ph'),26,c)+
   base(ph?'בתנאי איזון שלושת מתחי המופעים שווים בגודלם':'החץ הכתום ארוך פי שורש שלוש מחץ המופע',c,ph?violet:peach);
}
function calculation(k,t){
  const motor=k==='motorFraction',watt=k==='toWatt',va=k==='units';
  const c=va?S:P,bg=va?violet:sky;
  let g=heading(motor?'הספק מכני נתון בציר המנוע':watt?'מקילוואט לוואט':va?'שתי דרכים לקבל זרם באמפר':'המכפלה במכנה');
  if(va||watt){
    const row=(y,first)=>{
     const clr=first?P:S,active=first||va;
     return fade(active?1:.3,box(27,y,666,112,first?sky:violet,16)+
       tx(114,y+67,first?'kW':'kVA',31,clr)+arrow(173,y+62,313,y+62,clr,5)+
       pulse(180,y+62,292,y+62,t*2,clr,3)+tx(238,y+38,'× 1000',22,clr)+
       tx(361,y+67,first?'W':'VA',30,clr)+line(410,y+16,410,y+96,clr,2)+
       tx(550,y+43,first?'הספק פעיל':'הספק מדומה',24,clr)+tx(550,y+80,first?'עם מקדם הספק':'מחלקים ישירות',22,ink));
    }
    return g+row(65,true)+row(197,false)+base('כשהמתח בוולט מציבים ואט או וולט־אמפר',c,bg);
  }
  const pieces=motor?['√3',sub('U','n'),'η','cos φ']:['√3',sub('U','n'),'cos φ'];
  const legends=motor?['שורש שלוש','מתח שלוב','נצילות','מקדם הספק']:['שורש שלוש','מתח שלוב','מקדם הספק'];
  const idx=motor?(t<2.9?0:t<4?1:t<5.2?2:3):(t<1.8?0:t<3.4?1:2);
  const step=motor?132:164,start=411-(pieces.length-1)*step/2;
  g+=box(23,58,674,267,fog,18)+tx(85,184,sub('I',motor?'b':'max')+' =',29)+
    tx(410,131,sub('P',motor?'out':'max'),34,G)+line(142,173,679,173,ink,4);
  pieces.forEach((s,i)=>{
    const x=start+i*step,active=idx===i;
    if(i)g+=tx(x-step/2,238,'·',34);
    if(active)g+=box(x-53,190,106,72,sky,14,P,3)+dot(x-30+60*cycle(2*t),255,4,P);
    g+=tx(x,238,s,30,active?P:ink)+tx(x,300,legends[i],21,active?P:grey);
  });
  return g+base(motor?'מתחשבים בנצילות רק כאשר ההספק נתון בציר':'מקדם ההספק במכנה כשבמונה הספק פעיל');
}
function profile(k,t){
 const i=['profile','duty','duration','area','average','operating'].indexOf(k);
 const cap=['עוקבים אחרי יממה אחת','הזמן שבו המנוע פועל קובע את רוחב המלבן','גובה כפול רוחב נותן את שטח המלבן','קילוואט כפול שעות נותן קילוואט־שעה','אותה אנרגיה מתפרסת על פני כל היממה','הממוצע נמוך מההספק בזמן הפעולה'];
 const x=87,b=283,width=520,h=158,left=217;
 const bar=i===0?260*rise(t/1.8):260;
 const f=rise(t/2),spread=i===4?f:0;
 // Keep the area of the shaded region constant while its width doubles.
 const dw=260*(1+spread),dh=h*260/dw;
 let g=heading('הספק לאורך היממה')+arrow(x,b,661,b,ink,3)+arrow(x,b,x,64,ink,3)+
  tx(49,77,'P',24)+tx(45,103,'kW',20)+tx(x,315,'0',23)+tx(607,315,'24',23)+tx(662,314,'t [h]',20);
 if(i===4)g+=box(347-dw/2,b-dh,dw,dh,peach,0,Q,2);
 else g+=box(left,b-h,i===3?260*f:bar,h,sky,0);
 g+=path('M87 283H217V125H477V283H607',P,5)+
  arrow(315,94,217,94,G,3)+arrow(379,94,477,94,G,3)+tx(347,102,'h',24,G);
 if(i===2)g+=arrow(168,202,168,125,P,4)+arrow(168,202,168,283,P,4)+tx(136,210,'P',27,P);
 if(i===3)g+=tx(347,186,'אנרגיה',27,P)+tx(347,227,'P · h',29,P)+tx(347,262,'kWh',25,P);
 if(i>3)g+=line(91,204,607,204,Q,3,'8 7')+tx(552,184,'ממוצע',23,Q)+tx(347,249,i===4?'kWh':'הספק בעבודה',25,i===4?Q:P);
 const px=x+width*((t*.23)%1),py=px>=217&&px<=477?125:283;
 return g+halo(px,py,P,t)+base(cap[i]);
}
function complex(k,t){
 const i=['star','mirror','conjugate','product','magnitude'].indexOf(k);
 const caps=['הכוכבית מסמנת את הפעולה על הזרם','שיקוף הזרם ביחס לציר הממשי','הזרם והצמוד שווים בגודלם','מתח בזווית אפס כפול הזרם הצמוד','אורך החץ הוא גודל ההספק המדומה'];
 const cx=92,cy=198,x=266,top=103,bot=293;
 const title=['מה עושה הכוכבית?','הצמוד המרוכב של הזרם','הזווית מתהפכת והאורך נשמר','מתח וזרם של ענף יחיד','גודל וכיוון של ההספק'];
 let g=heading(title[i])+box(21,59,345,268,fog,15)+
  arrow(48,cy,344,cy,grey,3)+arrow(cx,312,cx,73,grey,3)+tx(56,92,i===4?'Q':'Im',21)+tx(336,227,i===4?'P':'Re',21);
 if(i<4){
   g+=arrow(cx,cy,x,bot,P,6)+tx(289,310,'I',26,P)+pulse(cx,cy,x,bot,t*1.45,P);
   const show=i===0?0:i===1?rise(t/2.5):1;
   g+=fade(.19+.81*show,line(x,top,x,bot,grey,2,'7 7')+arrow(cx,cy,x,top,G,6)+tx(292,95,'I*',26,G));
   if(i>0)g+=halo(x,bot-(bot-top)*show,G,t);
   if(i===3)g+=arrow(cx,cy,312,cy,Q,5)+tx(310,184,'U',25,Q);
 }else{
   g+=path('M92 103H266V198',grey,2,'none','6 6')+arrow(cx,cy,x,top,S,7)+pulse(cx,cy,x,top,2*t,S,3)+
      tx(175,130,'S',27,S)+path('M164 198A72 72 0 0 0 155 164',S,4)+tx(195,181,'φ',22,S);
 }
 g+=box(380,59,315,268,i<3?mint:violet,15);
 if(i<3)g+=tx(535,119,'I = |I| ∠ θ',30,P)+tx(535,185,'I* = |I| ∠ (−θ)',29,G)+tx(535,247,'|I*| = |I|',30,G)+tx(535,296,'הזווית ביחס לציר הממשי',22,ink);
 else g+=tx(535,122,'S = U · I*',34,S)+tx(535,182,'S = |S| ∠ φ',30,S)+tx(535,241,'|S| = |U| · |I|',27,S)+tx(535,296,'זרם מפגר בדוגמה',22,ink);
 return g+base(caps[i],i<3?G:S,i<3?mint:violet);
}
function difference(t){
 return heading('שני יחסים שונים')+box(21,61,326,264,mint,16)+machine(171,170,t,.78)+heat(172,100,t,.55)+
 tx(184,255,'נצילות',24,G)+tx(184,297,'η = Pₒᵤₜ / Pᵢₙ',25,G)+box(369,61,330,264,violet,16)+
 tri(404,181,213,102,t,'all',true)+tx(534,255,'מקדם הספק',24,S)+tx(534,297,'cos φ = P / S',25,S)+
 base('נצילות ומקדם הספק משפיעים על הזרם בדרכים שונות');
}
function signedAngle(t){
 const a=.43*Math.cos(t*1.35),x=391,y=201-280*Math.sin(a);
 const left=a>=0;
 return heading('למקדם ההספק מצרפים את סוג העומס')+
   arrow(89,201,445,201,grey,3)+arrow(111,322,111,62,grey,3)+tx(73,78,'Q',23)+tx(435,229,'P',23)+
   arrow(111,201,x,y,S,7)+line(x,201,x,y,Q,3,'5 5')+dot(x,y,6,S)+
   box(461,66,234,115,left?peach:fog,14)+tx(578,106,'השראי',24,Q)+tx(578,149,'φ > 0',27,Q)+
   box(461,207,234,115,left?fog:mint,14)+tx(578,247,'קיבולי',24,G)+tx(578,290,'φ < 0',27,G)+
   base('בדוגמה ההספק הפעיל קבוע וההספק ההיגבי משתנה');
}
function loads(k,t){
 const factors=k==='factors',inst=k==='installed',last=k==='demand',all=inst||factors;
 const state=i=>all||i!==2;
 const panel=box(370,61,322,261,sky,17)+seq(4,i=>machine(446+(i%2)*150,139+Math.floor(i/2)*118,t,.59,state(i)));
 if(factors)return heading('שתי שאלות שונות')+panel+box(26,61,322,261,mint,17)+machine(173,188,t,1.12)+heat(173,114,t,.86)+
    tx(183,302,'η',31,G)+tx(532,307,'K',29,P)+base('נצילות למנוע יחיד ובו־זמניות לקבוצה');
 let a=inst?rise(t/2):last?1:rise(t/2.2);
 return heading(inst?'קבוצה של צרכנים זהים':last?'הביקוש הצפוי של הקבוצה':'דוגמה לחפיפה חלקית בין צרכנים')+panel+
  tx(190,104,'הספק פעיל מותקן',25,P)+
  seq(4,i=>box(54+i*68,130,63,38,sky,6,P)+box(54+i*68,130,Math.max(.1,63*(inst?clamp(a*4-i):1)),38,P,6))+
  (inst?tx(188,233,'n · P',37,P)+tx(188,288,'הספק הכניסה של כל צרכן',22,grey):
    arrow(190,183,190,225,G,5)+tx(249,216,'× K',26,G)+
    box(54,242,267,38,fog,6)+box(54,242,267-67*a,38,G,6)+tx(188,313,'ביקוש משותף',24,G))+
  base(inst?'סופרים את כל הצרכנים המותקנים':'את המקדם קובעים לפי נתוני ההפעלה של הקבוצה',all?P:G,all?sky:mint)
}
export function render(row,t){
 const k=row.scene;
 let art;
 if(k==='single')art=circuit(t);
 else if(['phaseOverview','phaseU','phaseP','phaseS','phaseZ'].includes(k))art=phaseDetail(k,t);
 else if(['line','ib'].includes(k))art=supply(k,t);
 else if(['phaseVoltage','lineVoltage'].includes(k))art=voltages(k,t);
 else if(['motorFraction','units','toWatt','denominator'].includes(k))art=calculation(k,t);
 else if(['eta','heat','plate','input','shaftPower'].includes(k))art=motor(k==='shaftPower'?'plate':k,t);
 else if(k==='distinguish')art=difference(t);
 else if(['profile','duty','duration','area','average','operating'].includes(k))art=profile(k,t);
 else if(['installed','coincidence','demand'].includes(k))art=loads(k,t);
 else if(k==='signedAngle')art=signedAngle(t);
 else if(['combine','joinArrows','resultant'].includes(k))art=combined(t,k==='resultant');
 else if(['star','mirror','conjugate','product','magnitude'].includes(k))art=complex(k,t);
 else art=triangleMode(k,t);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 410" role="img" aria-label="'+row.title.replaceAll('&','&amp;').replaceAll('"','&quot;')+'">'+box(0,0,720,410,w,20)+art+'</svg>';
}

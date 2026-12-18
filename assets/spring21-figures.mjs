// Geometry in a 360 x 158 board. Moving marks follow the audio clock, including seeks.
const ink='#112f49', blue='#1265c4', green='#007868', orange='#bd4a12', grey='#91a6b5';
const line=(d,c=ink,w=2.2,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
const label=(x,y,s,c=ink,size=14)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${c}">${s}</text>`;
const circle=(x,y,r,c,fill='none')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="2" fill="${fill}"/>`;
const flow=(path,c,delay=0,duration=1.2)=>line(path,c,3.6,`data-flow="${delay}" data-time="${duration}" pathLength="100" stroke-dasharray="100 101" marker-end="url(#${c===blue?'q-blue':'q-green'})"`);
const bolt=(x,y)=>`<path transform="translate(${x} ${y})" fill="#ef762d" stroke="#ab3800" d="M0 -16 L-10 1 H-2 L-5 16 L10 -4 H2 L6 -16Z"/>`;
const arrows=[blue,green].map((c,i)=>`<marker id="q-${i?'green':'blue'}" viewBox="0 0 10 10" markerWidth="3" markerHeight="3" refX="9" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker>`).join('');
// Keep the topology of Fig. 4 visible even while inspecting a winding or a graph.
const networkModes=['fault','route','source','tr1','tr2','l1','reflect','back','below','rule','choice'];
export function network(mode,part){
  const sw=['below','breaker','rule','choice'].includes(mode);
  const motorStep=['normal','open','feed','start','sum'].includes(mode);
  const reverse=part==='ב', open=mode==='open';
  const target=({source:0,tr1:1,tr2:3,l1:2,reflect:2,r:4,x:4,ratio1:1,coil:1})[mode]
    ??(sw?6:motorStep?7:reverse&&mode!=='back'?3:5);
  const done=reverse?(target===1?[2,3,4]:mode==='back'?[]:[4]):part==='ג'?[1,2,3,4]:
    ({tr2:[1],l1:[1,3],reflect:[1,3],r:[1,2,3],x:[1,2,3],z:[1,2,3,4],loop:[1,2,3,4]})[mode]|| (sw?[1,2,3,4]:[]);
  const xs=[13,46,112,178,244,277,327,327];
  const color=i=>target===i?orange:done.includes(i)?green:ink;
  const [cx,cy,w,h]=target===6?[319,70,61,30]:target===7?[327,111,42,34]:
    [xs[target],40,target%5?54:23,70];
  let s=`<rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" rx="9" stroke="${orange}" fill="#fff2da" stroke-width="1.6"/>`;
  s+=line('M13 46H277 M277 32H350 M277 46H327V60 M327 79V99',ink,2);
  s+=line('M343 28L350 32L343 36',ink)+label(317,22,'עומסים',ink,11);
  [13,79,145,211,277].forEach((x,i)=>{
    const c=i===0?color(0):i===4?color(5):ink;
    s+=line(`M${x} 29V62`,c,3)+label(x,21,'ABCDE'[i],c,12);
  });
  for(let i=1;i<=4;i++){
    const x=xs[i],c=color(i);
    s+=label(x,21,['','TR1','L1','TR2','L2'][i],c,13);
    s+=i%2?circle(x-7,46,12,c,'white')+circle(x+7,46,12,c):line(`M${x-29} 46h58`,c,3);
    s+=label(x,73,['','10%','15 km','6%','400 m'][i],c,12);
    if(done.includes(i))s+=line(`M${x-6} 29l4 3 7-7`,green,2.3);
  }
  s+=label(29,103,'161 kV',ink,13)+label(112,103,'22 kV',ink,13)+label(241,103,'400 V',ink,13)
    +label(304,73,'SW1',color(6),11)+circle(327,61,2.5,color(6),'white')+circle(327,79,2.5,color(6),'white')
    +line(open?'M327 77L340 62':'M327 77V63',color(6),3)
    +circle(327,111,12,color(7),'white')+label(327,116,'M',color(7),14)+label(282,116,'100 HP',color(7),11);
  const normal=mode==='normal'||mode==='start';
  if(!normal)s+=sw?`<g transform="translate(327 90) scale(.67)">${bolt(0,0)}</g>`:bolt(277,46);
  // Blue tracks supply; reverse traversal is explicitly labelled as calculation order.
  const d=reverse?`M272 83H${target===3?178:target===1?46:13}`:
    'M13 84H277';
  s+=flow(d,blue,0,mode==='route'?5:1.5);
  if(sw||normal)s+=flow('M279 46H327V'+(sw?78:97),blue,1.5,.65);
  if(['feed','sum','peak'].includes(mode))s+=flow('M327 96V46H290',green,.4,1.2);
  if(open)s+=line('M320 65L334 75M320 75L334 65',orange,2);
  s+=`<text x="131" y="124" fill="${blue}" font-size="11" font-weight="700" direction="rtl" text-anchor="middle">${reverse?'סדר החישוב מהקצר למקור':sw?'זרם הרשת דרך המפסק':normal?'הזנה למנוע':'מסלול זרם הרשת'}</text>`;
  return `<svg class="qnetwork" viewBox="0 0 360 131" dir="ltr" direction="ltr" role="img" aria-label="איור 4, רשת מפס A עד פס E, מפסק ומנוע. מודגש ${['A','TR1','L1','TR2','L2','E','SW1','M'][target]}"><defs>${arrows}</defs>${s}</svg>`;
}
function motor(mode){
  const normal=mode==='normal', open=mode==='open', below=mode==='below';
  const y=below?84:39;
  let s=line('M14 39H325 M227 15V49 M227 69V112',grey,3)+line('M214 39H240',ink,5)
    +label(226,13,'E',orange)+label(45,23,'400 V',blue)+label(282,78,'SW1')
    +circle(227,49,2.6,ink,'white')+circle(227,69,2.6,ink,'white')+line(open?'M227 69L210 50':'M227 69V49',ink,3)
    +circle(227,133,20,green,'white')+label(227,139,'M',green,18)+label(136,138,'100 HP',green)
    +label(310,26,'···',grey);
  if(normal)s+=flow('M17 39H227V109',blue,0,2.4);
  else{
    s+=flow(below?'M17 39H227V73':'M17 39H213',blue,0,1.7);
    if(!open && !below)s+=flow('M227 110V50',green,.5,1.3);
    s+=bolt(227,y);
    if(open)s+=line('M204 46L218 60M218 46L204 60',orange,2.5);
  }
  if(!open && !below){
    s+=`<g data-runner="${normal?'down':'up'}" data-low="${below?1:0}">${circle(0,0,3.3,'white',normal?blue:green)}</g>`;
  }
  return s;
}
function length(mode){
  let s=label(180,22,'L2   ·   400 m',ink,16);
  for(let i=0;i<4;i++)s+=`<g data-at="${i*.75}"><rect x="${15+83*i}" y="52" width="80" height="42" rx="6" fill="${mode==='r'?'#d7eaff':'#c2f2e1'}"/>${label(55+83*i,78,'100 m',mode==='r'?blue:green)}</g>`;
  return s+line('M15 105v9h329v-9')+label(180,140,mode==='r'?'400 / 1000 = 0.4 km':'400 / 100 = 4',mode==='r'?blue:green,17);
}
function delta(mode){
  const focus=['a','b','c'].indexOf(mode);
  let s=line('M90 122L180 28L270 122Z',grey,3);
  s+=flow('M96 116L172 36',blue,0,1.2)+flow('M264 116L188 36',green,.6,1.2);
  s+=label(111,64,'+i',blue,17)+label(250,64,'−i',green,17)+label(180,142,'0',ink,16);
  for(const [i,[x,y]] of [[90,122],[180,28],[270,122]].entries()){
    s+=circle(x,y,5,ink,focus===i?orange:'white');
    if(focus===i || mode==='all'){
      s+=line(['M85 122H30','M180 22V4','M275 122H330'][i],orange,3);
      s+=label([49,212,310][i],[111,19,111][i],['i','−2i','i'][i],orange,17);
    }
    s+=label([74,154,287][i],[144,22,144][i],'ABC'[i]);
  }
  return s;
}
function bars(rows,max){
  return rows.map(([name,v,c],i)=>{
    const y=17+i*48;
    return label(45,y+14,name,c,13)+line(`M90 ${y+9}h${v/max*178}`,c,14,`pathLength="100" stroke-dasharray="100 101" data-flow="${i*.65}" data-time="1.3"`)+label(312,y+14,v+' A',c,13);
  }).join('');
}
function graph(){
  // Use the exam scan itself, in the coordinate system of its 780 px wide preview.
  return `<svg viewBox="145 457 455 245" width="360" height="158">
    <image href="content/exams/2021/originals/spring-b/q4-p4.webp" width="780" height="733.6"/>
    ${line('M261 672V622',blue,4,'data-flow="3.5" data-time="1.5" pathLength="100" stroke-dasharray="100 101"')}
    ${line('M261 622H198',orange,4,'data-flow="5" data-time="1.2" pathLength="100" stroke-dasharray="100 101"')}
    <g data-at="5">${circle(261,622,5,orange,orange)}</g>
    <g data-at="6.3"><rect x="338" y="525" width="165" height="62" rx="8" fill="#fff1dd"/>${label(420,550,'0.3868',blue,20)+label(420,576,'K ≈ 1.31',orange,22)}</g>
  </svg>`;
}
export function diagram(mode,part){
  const map=network(mode,part);
  if(networkModes.includes(mode))return map;
  let s;
  switch(mode){
    case 'r':case 'x':s=length(mode);break;
    case 'normal':case 'open':case 'below':case 'feed':s=motor(mode);break;
    case 'delta':case 'a':case 'b':case 'c':case 'all':s=delta(mode);break;
    case 'loop':s=label(41,84,'400 V')+line('M71 40H310V120H71',grey,3)+label(175,26,'Zₖ',blue,18)+label(175,145,'Zₖ',green,18)+flow('M71 40H310V70',blue,3.7,1.8)+flow('M310 90V120H71',green,5.5,1.8)+bolt(310,80);break;
    case 'sum':s=bars([['Iₖ',1173.35,blue],['Iₛₜ',832.54,green],['IₖΣ',2005.89,orange]],2005.89);break;
    case 'start':s=bars([['Iₙ',138.76,blue],['Iₛₜ',832.54,green]],832.54)+label(180,139,'m = 6',orange,16);break;
    case 'breaker':s=bars([['Iₖ₂',1173.35,blue],['Iₖ max',1490.36,green]],1490.36);break;
    case 'coil':s=bars([['A',.972,blue],['B',1.943,orange],['C',.972,blue]],1.943);break;
    case 'ratio1':case 'ratio2':{
      const one=mode==='ratio1';
      s=label(180,20,one?'TR1':'TR2')+line('M45 106L79 44L113 106Z',blue,3)+line('M280 85V43 M246 107L280 85L314 107',green,3)+label(79,137,one?'161000 V':'22000 V',blue,16)+label(280,137,one?'22000 / √3 V':'400 / √3 V',green,16)+flow('M221 77H139',blue,1,2);break;
    }
    case 'z':s=line('M42 12V137H323',grey)+flow('M42 137H84',blue,0)+flow('M84 137V29',green,1.4)+line('M42 137L84 29',orange,3,'data-flow="3" data-time="1.2" pathLength="100" stroke-dasharray="100 101"')+label(61,154,'R',blue)+label(109,78,'jX',green)+label(43,72,'|Z|',orange)+label(235,58,'R = 0.06148760 Ω',blue,16)+label(235,101,'X = 0.15897521 Ω',green,16);break;
    case 'graph':s=graph();break;
    case 'peak':s=line('M20 86H342M20 10V151',grey)+line('M20 86Q58 -47 97 86T174 86T251 86T328 86',blue,3,'data-flow="0" data-time="4" pathLength="100" stroke-dasharray="100 101"')+line('M58 20H317',orange,2,'stroke-dasharray="4 3"')+label(192,15,'iₚ',orange,16)+circle(58,20,4,orange,orange);break;
    default:throw new Error(mode);
  }
  return map+`<svg class="qdetail" viewBox="0 0 360 158" dir="ltr" direction="ltr" aria-hidden="true">${s}</svg>`;
}

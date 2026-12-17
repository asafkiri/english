// A cutaway of the park. The jets illustrate losses, not measured flow rates.
const white='#eff8ff', mint='#54efda', gold='#ffbf56', water='#84deff', steel='#a6bed0';
const line=(d,c,w=4,attrs='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
const fill=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const tag=(x,s,c)=>`<text x="${x}" y="409" text-anchor="middle" direction="rtl" fill="${c}" font-size="36" font-weight="700">${s}</text>`;
const round=Math.round;
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

function tree(x,y,s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">`+
    fill('M-41-82Q-44-118-17-155Q0-184 17-155Q46-111 40-79A41 41 0 0 1-41-82','#21615e')+
    fill('M0-169Q-33-126-26-88Q-19-57 25-53Q-17-25-39-70Q-55-113 0-169','#2b8076')+
    line('M0 0V-116M0-73l23-24M0-90l-18-20','#0e3745',9)+'</g>';
}

const park=`<defs>
  <linearGradient id="park-sky" x2="0" y2="1">
    <stop stop-color="#0b2037"/><stop offset=".6" stop-color="#254869"/><stop offset="1" stop-color="#e99574"/>
  </linearGradient>
  <linearGradient id="park-soil" x2="0" y2="1">
    <stop stop-color="#523e38"/><stop offset="1" stop-color="#091827"/>
  </linearGradient>
</defs>
<rect x="8" y="7" width="704" height="281" rx="24" fill="url(#park-sky)"/>`+
  dot(598,85,60,'#ffdc7612')+dot(598,85,44,'#ffdc7622')+dot(598,85,30,'#ffdf90')+
  line('M527 103H591M614 117H660M117 52H170M50 67H136','#ccddee70',5)+
  fill('M8 202Q104 120 218 175T411 183Q570 104 712 159V272H8Z','#253956')+
  fill('M8 207Q143 233 284 184T527 188Q615 222 712 180V264H8Z','#164452')+
  tree(114,233,.72)+tree(625,233,.62)+tree(673,240,.94)+tree(55,243,1.1)+
  fill('M8 230Q190 191 365 224Q523 191 712 220V295H8Z','#195452')+
  fill('M8 245Q185 216 335 249T712 240V298H8Z','#227767')+
  line('M377 213H435M377 225H435','#cf9665',8)+line('M383 231V238M429 231V238','#11283b',5)+
  fill('M8 291H712V372H8Z','url(#park-soil)')+
  line('M13 292H707','#5cce91',10)+
  line(repeat(28,i=>`M${i*25+18} 289l-6 -${7+(11*i)%13}m6 ${7+(11*i)%13}l6 -11`),'#83d499',4)+
  fill('M463 204L519 204L586 290H446Z','#8c9aa6')+
  line('M454 248H551M450 267H566M464 205L447 288M518 205L583 288','#596578',3)+
  fill('M444 288H589V315H444Z','#586b7e')+line('M449 290H583','#cbd9da',8)+
  line('M492 295V315M541 295V315','#32475b',4)+
  fill('M582 289Q559 260 584 239Q571 206 599 192Q614 162 644 184Q681 173 689 216Q712 236 695 265L710 291Z','#164938')+
  fill('M581 244Q590 182 635 207Q684 184 694 243Q665 217 635 240Q613 221 581 244','#30925b')+
  line('M584 229Q581 196 606 195Q621 168 648 191Q679 179 689 218','#61b975',6)+
  line('M591 272q7-13 17-11M650 256q4-12 16-11M649 217q7-6 12-2','#91d08f',5);

function hose(time) {
  const valve=ease((time-12.8)/1.1), length=round(307*ease((time-13.45)/1.15));
  const tube='M102 233V258Q102 275 119 275H255Q277 275 277 253V236';
  return line('M38 289V221Q38 203 55 203H86Q102 203 102 221V232',steel,23)+
    line('M34 282V216Q34 199 53 199H89',white,5)+
    line('M69 192V172',steel,9)+line(`M${44+round(16*valve)} 170h${50-round(32*valve)}`,valve>.5?mint:'#ff9872',13)+
    line(tube,'#102a37',18)+line(tube,'#466677',10)+
    (length?line(tube,water,9,`stroke-dasharray="${length} 400"`):'')+
    line('M88 233H116M26 282H50',gold,10)+
    line('M242 284H312M277 277V238','#122c40',14)+
    fill('M250 220H304L293 249H261Z',steel)+line('M251 222H303',gold,10)+
    line('M267 254H287','#f1924a',7);
}

// For flight fraction u the vertical acceleration is constant. The gust
// adds horizontal acceleration. Stop the longest jet at the hedge.
function jet(i,range,time,drift,highlight) {
  const dx=range-277, h=47+.44*Math.abs(dx);
  const duration=Math.sqrt(h/42), age=time-14.6;
  if (age<=0) return '';
  const x=u=>277+dx*u+drift*u*u;
  const y=u=>219+68*u-4*h*u*(1-u);
  let limit=1;
  if (x(1)>580) {
    const side=608/(dx+Math.sqrt(dx*dx+4*drift*304));
    const top=(4*h-68+Math.sqrt((4*h-68)**2-16*h*23))/(8*h);
    limit=Math.max(side,top);
  }
  const head=Math.min(limit,age/duration);
  const tip=u=>`${round(x(u))} ${round(y(u))}`;
  const arc=u=>`M277 219Q${round(277+dx*u/2)} ${round(219+(34-2*h)*u)} ${tip(u)}`;
  const color=highlight?gold:water;
  let drops='';
  const count=round(8*duration);
  for(let j=0;j<count;j++){
    const u=((age/duration+i*.157)+j/count)%1;
    if (u>.16 && u<=head) drops+=`M${tip(u-.017)}L${tip(u)}`;
  }
  let out=line(arc(head),color,2,'opacity=".34"')+line(arc(Math.min(.16,head)),color,6)+
    (drops?line(drops,color,6):'');
  if (head===limit) {
    const x0=round(x(limit)), y0=round(y(limit)), f=(age/duration+i*.3)%1;
    out+=line(`M${x0-11} ${y0}h22`,color,5)+
      [-1,1].map(sign=>dot(x0+sign*round(18*f),y0-round(48*f*(1-f)),3,color)).join('');
  }
  return out;
}

const jets=[[125,45],[188,35],[338,30],[413,79],[492,100],[552,112]];
function roots(time) {
  const u=ease((time-30)/1.6);
  return jets.slice(0,3).map(([range,drift],i)=>{
    const x=range+drift;
    const depth=round(54*u);
    return `<g transform="translate(${x} 296)" opacity="${u.toFixed(2)}">`+
      fill(`M-25 0H25Q29 ${depth} 0 ${depth+6}Q-27 ${depth} -25 0`,'#147886')+
      line('M0 0Q9 16 0 48M3 12L-15 28M3 26L17 37',u>.5?'#f5da95':'#97745c',4)+
      dot(-9,round(depth*((time/2+i*.4)%1)),4,water)+'</g>';
  }).join('');
}

export function sprinklers(phase,t) {
  const start={park:0,spray:10,path:18,wind:24,roots:30}[phase];
  const time=start+Math.min(t,phase==='park'?10:phase==='spray'?8:phase==='roots'?12:6);
  const breeze=ease((time-24)/1.9);
  const path=phase==='path', wet=phase==='roots';
  const birds=round(time*4), wing=round(6*Math.sin(time*3.5));
  return park+
    (time<24?line(`M${179+birds} ${40+wing}q10 -2 17 ${9-wing}q5 -11 17 ${wing-11}m10 -10q8 -2 13 ${7-wing}q5 -8 14 ${wing-8}`,'#bfcedf',4):
      line('M265 28h99a10 10 0 1 0-10-10M224 44H398M286 60h69a11 11 0 1 1-11 11',white,5,
        `stroke-dasharray="116 16" stroke-dashoffset="${round(-time*66)}"`))+
    (path?line('M447 317V292L464 206H518L586 292V317Z',gold,5):'')+
    hose(time)+jets.map(([x,drift],i)=>jet(i,x,time,breeze*drift,path&&x>446)).join('')+
    (wet?roots(time):'')+
    line('M38 302V334L62 358M514 326V358'+(wet?'M295 315V351':'M277 302V354'),'#55728a',3)+
    tag(70,'ברז',phase==='spray'?water:steel)+
    tag(wet?295:277,wet?'שורשי הדשא':'ממטרה',wet?mint:white)+
    tag(514,'שביל',path?gold:steel)+
    (phase==='wind'?tag(647,'שיח',mint):'');
}

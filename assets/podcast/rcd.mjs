// Section "rcd" in lesson 7. The moving traces show a current path at one
// instant. The TEST picture is a conceptual bypass inside the device.
const bg = '#091827', paper = '#f3fafc', soft = '#afcadb', gold = '#ffbf56';
const blue = '#78c7ff', sea = '#54efda', hot = '#ff8063', dull = '#49657b';
const clamp = n => Math.max(0, Math.min(1,n));
const dec = n => +n.toFixed(2);
const path = (d, color, width=6, extra='') =>
  `<path d="${d}" stroke="${color}" stroke-linejoin="round" stroke-width="${width}" stroke-linecap="round" fill="none" ${extra}/>`;
const text = (x,y,s,color=paper,size=31) =>
  `<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" font-weight="bold" font-size="${size}" fill="${color}">${s}</text>`;
const dot = (x,y,r,c,edge='none',w=3) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`;
const box = (x,y,w,h,r,c,edge='none',stroke=2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${edge}" stroke-width="${stroke}"/>`;
const flow = (d,t,c=paper) => path(d,c,4,`stroke-dasharray="8 44" stroke-dashoffset="${dec(-(t*48)%52)}"`);
const arrow = (x,y,sign,c) =>
  `<path transform="translate(${x} ${y}) scale(${sign} 1)" fill="${c}" stroke="${bg}" stroke-width="2" d="M-12 -15L16 0L-12 15Z"/>`;
const paint = `<defs>
  <linearGradient id="p7rc-core" x2="1" y2="0">
    <stop stop-color="#385a70"/><stop offset=".28" stop-color="#b9d5e2"/>
    <stop offset=".67" stop-color="#739cb0"/><stop offset="1" stop-color="#244557"/>
  </linearGradient>
  <linearGradient id="p7rc-cu" x1="0" y1="0" x2="1" y2="1">
    <stop stop-color="#9a461f"/><stop offset=".5" stop-color="#ffcb88"/><stop offset="1" stop-color="#bb5628"/>
  </linearGradient>
</defs>`;

// Draw the back of the toroidal core, then the live conductors, then the front.
// The secondary turns and indicator belong to the sensor, never to PE.
function sensor(front,alert) {
  const d = `M304 92A63 100 0 0 ${front?1:0} 304 292`;
  let art=path(d,'#071620',41)+path(d,'#789bb2',34)+path(d,'url(#p7rc-core)',29);
  if (front) {
    for(let n=0;n<7;n++) {
      const a=(12+n*6)*Math.PI/180;
      const x=304+63*Math.sin(a), y=192-100*Math.cos(a);
      const angle=Math.atan2(100*Math.sin(a),63*Math.cos(a))*180/Math.PI;
      art+=`<g transform="translate(${dec(x)} ${dec(y)}) rotate(${dec(angle)})">
        ${box(-4.9,-21,9.8,42,4.8,'url(#p7rc-cu)','#592f20',1)}</g>`;
    }
    art+=dot(304,292,12,'#0f2131','#29405b',2)+dot(304,292,7,alert?hot:sea);
  }
  return art;
}

function conductor(y,c,sign,t,opening,to=625) {
  const dim=opening>0, wire=dim?dull:c;
  const d=sign>0?`M68 ${y}H${to}`:`M${to} ${y}H68`;
  const arm=`M125 ${y}h66`;
  return path(`M68 ${y}H125`,c,10)+path(`M191 ${y}H${to}`,wire,10)+
    path(arm,c,10,`transform="rotate(${dec(-opening*38)} 125 ${y})"`)+
    (dim?'':flow(d,t)+arrow(228,y,sign,c)+arrow(443,y,sign,c))+
    dot(125,y,8,bg,c,4)+dot(191,y,8,bg,wire,4);
}

function protective(t,leak,emphasis) {
  const wire='M675 307V347H68';
  const bright=leak||emphasis;
  const pointer=emphasis?path(`M505 ${272+dec(5*Math.cos(2*t))}v48m-13 -14l13 14 13 -14`,sea,6):'';
  return (bright?path(wire,leak?hot:sea,23,`opacity="${emphasis?dec(.35+.14*Math.cos(2*t)):.2}"`):'')+
    path(wire,bright?'#22bc88':'#318968',11)+path(wire,'#ffdc6c',8,'stroke-dasharray="16 29"')+
    (leak?flow(wire,t,hot)+arrow(471,347,-1,hot)+arrow(221,347,-1,hot):'')+
    dot(675,307,7,sea,bg)+text(34,357,'PE',sea)+pointer;
}

function appliance(t,fault,off) {
  const c=off?dull:fault?hot:soft;
  return box(555,75,143,232,14,'#193146',c,5)+
    box(578,101,98,179,9,bg,'#35536b')+
    dot(568,88,4,c)+dot(685,88,4,c)+dot(568,294,4,c)+dot(685,294,4,c)+
    path('M625 134V165',off?dull:gold,8)+path('M625 220V250',off?dull:blue,8)+
    box(597,162,56,60,5,'#203849',c,4)+text(625,203,'Z',c,32)+
    (fault?path('M625 134H695',c,8)+dot(625,134,7,c)+
      (off?'':flow('M625 134H694V307H675',t,hot))+
      `<path d="M685 110L661 141H674L666 161L694 128H681Z" fill="${off?dull:'#ffce66'}" stroke="#5a301e" stroke-width="2"/>`:'');
}

// Two simultaneous contacts, with no separate earth return in this example.
function person(t) {
  const arms='M513 134L548 128 579 164H633L593 219 513 250';
  return dot(613,103,30,'#f6b583')+path('M613 128V155','#da8857',21)+
    path('M583 97Q584 61 622 73L643 94Q606 86 590 102','#475e77',11)+
    path('M588 239L580 295 571 349M625 239L649 295 657 349','#6190b3',30)+
    path('M572 350H550M657 350H679',soft,18)+
    box(568,145,78,110,24,'#35778e')+
    path('M513 134L548 128 579 164M633 164L593 219 513 250','#192d3e',31)+
    path('M513 134L548 128 579 164M633 164L593 219 513 250','#f2b681',24)+
    dot(514,134,13,'#f2b681')+dot(514,250,13,'#f2b681')+
    path(arms,hot,7)+flow(arms,t)+dot(514,134,9,hot)+dot(514,250,9,hot);
}

function testBranch(t) {
  // Model one possible test circuit. The test current only crosses
  // the core in N. The arch over L is insulated from that wire.
  const route='M205 134V48H480V118Q510 134 480 150V250';
  return path(route,bg,15)+path(route,hot,7)+flow(route,t)+
    box(318,36,70,24,4,'#783624',gold,4)+
    dot(205,134,7,hot)+dot(480,250,7,hot)+
    path('M253 38H274M263 38V48',gold,4)+
    dot(240,48,6,paper)+dot(287,48,6,paper)+path('M240 48H287',paper,5)+
    text(261,28,'TEST',gold,28);
}

function three(t) {
  const angle=t*Math.PI/4;
  const vals=[1,.72,.46].map((factor,i)=>factor*Math.cos(angle-i*2*Math.PI/3));
  vals.push(-vals.reduce((sum,x)=>sum+x,0));
  let art=box(172,61,262,260,21,'#0e283b','#274760',3)+sensor(false,false);
  for (const [i,v] of vals.entries()) {
    const c=[gold,sea,'#d7a6ff',blue][i], y=122+46*i;
    const x=558+110*v, sign=Math.sign(v);
    art+=text(36,y+10,['L1','L2','L3','N'][i],c,30)+
      path(`M72 ${y}H681`,dull,4)+path(`M72 ${y}H410`,c,8)+
      path(`M558 ${y-15}v30`,soft,2.5)+
      path(`M558 ${y}H${dec(x)}`,c,9);
    if (Math.abs(v)>.12) art+=arrow(dec(x),y,sign,c);
  }
  return art+sensor(true,false)+text(304,43,'ליבה אחת')+text(558,83,'זרמים רגעיים',soft,29)+
    path('M70 347H682','#309b78',10)+path('M70 347H682','#ffdc6c',7,'stroke-dasharray="16 29"')+
    text(34,357,'PE',sea)+status('סכום הזרמים','Σ i = 0',sea);
}

function status(message,value,color) {
  return box(54,374,612,52,14,'#112d42')+text(490,410,message,paper,31)+text(209,410,value,color,34);
}

export function rcd(phase,t) {
  if(phase==='three') return paint+three(t);
  const [mode,out,back]=phase.split(':');
  const state=mode.replace(/5$/,'');
  const incoming=out?Number(out):mode.endsWith('5')?5:0;
  const returning=back?Number(back):state==='balance'?incoming:4.97;
  const residual=Math.round(1000*(incoming-returning));
  const touch=state==='touch', test=state==='test', pe=state==='pe';
  const opening=state==='trip'?clamp((t-1.6)/.5):0;
  const fault=state==='leak'||state==='trip'||pe, leak=fault&&!opening;
  const alert=leak||test;
  const reading=pe?'PE':opening?'I = 0':alert?(incoming?`IΔ = ${residual} mA`:'IΔ ≠ 0'):'IΔ = 0';
  const message=touch?'סכנת התחשמלות':opening?'המגעים נפתחו':test?'בדיקה פנימית':
    pe?'מחוץ לליבה':leak?'זרם שיורי':'זרמים שווים';
  const upper=opening?'0 A':incoming?incoming.toFixed(2)+' A':'';
  const lower=opening?'0 A':incoming?returning.toFixed(2)+' A':'';
  const art=paint+box(99,test?10:63,test?413:322,test?309:256,19,'#102739','#31506a',3)+
    (test?'':text(269,45,'ליבת הפחת',paper))+
    text(34,145,'L',gold,34)+text(34,261,'N',blue,34)+
    (touch?'':text(626,45,'צרכן',soft)+appliance(t,fault,opening))+
    sensor(false,alert)+path('M158 134V250',dull,3,`stroke-dasharray="6 10" transform="translate(0 ${dec(-33*Math.tan(opening*38*Math.PI/180))})"`)+
    conductor(134,gold,1,t,opening,touch?514:625)+conductor(250,blue,-1,t,opening,touch?514:625)+
    sensor(true,alert)+text(482,108,upper,gold,31)+text(482,293,lower,blue,31)+
    (test?testBranch(t):'')+(touch?person(t):protective(t,leak,pe))+
    status(message,reading,touch||alert?hot:sea);
  return art;
}

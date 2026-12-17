// The machines and the charge schedules are illustrative equal-power loads.
const teal='#54efda', sky='#70bcff', amber='#ffbf56', violet='#c5a2ff';
const ink='#091827', grey='#a6bed0', white='#eff8ff', rail='#284258';
const line=(d,c,w=4,more='') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const tag=(x,y,s,c=white,size=34,rtl=true) =>
  `<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="${size}" font-weight="700" direction="${rtl?'rtl':'ltr'}">${s}</text>`;
const bar=(x,y,w,h,c,r=7) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const ramp=(t,duration)=>Math.max(0,Math.min(1,t/duration));

function factory(phase,t){
  // "factory" shows successive snapshots. Only the later planning scenarios
  // assign a coincidence factor, independent of any instantaneous reading.
  const states=['1010100100','1110100110','0011100110','1011011101'];
  const snapshot=phase==='factory';
  const state=snapshot?states[Math.floor(t/3)%states.length]:
    {full:'1111111111',seven:'1111100110',six:'1111100010'}[phase];
  const count=state.split('1').length-1;
  const blades=[0,120,240].map(a=>
    `<path d="M-4-5Q-26-33 5-31Q27-28 7-7L3-3Z" transform="rotate(${a})"/>`).join('');
  let out=tag(526,43,'עשר מכונות זהות')+
    tag(152,43,snapshot?'פועלות עכשיו':`K = ${count/10}`,teal,38,snapshot);
  for(let i=0;i<10;i++){
    const on=state[i]==='1', c=on?teal:'#566e83';
    const x=96+132*(i%5), y=i<5?121:244;
    const a=on?Math.round(t*51+i*13)%120:0;
    out+=`<g transform="translate(${x} ${y})">
      <path d="M-33 39L-38 51H38L33 39" fill="${c}"/>
      <rect x="-46" y="-44" width="92" height="88" rx="15" fill="${on?'#123b46':'#162736'}" stroke="${c}" stroke-width="3"/>
      <circle r="36" fill="${ink}" stroke="${c}" stroke-width="2"/>
      <g transform="rotate(${a})" fill="${c}">${blades}</g>
      <circle r="8" fill="${on?white:grey}" stroke="${ink}" stroke-width="3"/>
      <circle cx="35" cy="-33" r="4" fill="${on?amber:rail}"/>
    </g>`;
  }
  for(let i=0;i<10;i++) out+=bar(36+i*65,322,59,18,i<count?teal:rail,5);
  return out+tag(361,399,snapshot?`${count} מתוך 10`:`${count*10}% מההספק המותקן`,white,38);
}

const left=104, right=674, mid=(left+right)/2, base=196, height=43;
const dash='stroke-dasharray="11 10"';
function axes(){
  let out=tag(61,35,'הספק',grey,31)+tag(595,35,'גבול קבוע',amber,31)
    +line('M430 25h74',amber,4,dash);
  for(let i=0;i<=6;i++)out+=line(`M${left+95*i} 53V358`,'#172f43',2);
  return out+line(`M${left} 52V${base}H${right}M${left} 358H${right}l-14 -8M${right} 358l-14 8`,grey,3)
    +line(`M${left} 93H${right}`,amber,4,dash)
    +tag(117,406,'ערב',grey)+tag(mid,406,'זמן',grey)+tag(641,406,'בוקר',grey);
}
function peaks(t){
  const values=[12,23,18,72,87,26,14,19,52,43,16,9,26,82,62,17,15,13,28,46,13];
  const at=ramp(t,7)*(values.length-1), i=Math.floor(at), step=(right-left)/(values.length-1);
  const x=left+step*at, y=base-values[i]-(at-i)*((values[i+1]??values[i])-values[i]);
  const d='M'+values.slice(0,i+1).map((v,j)=>`${left+step*j} ${base-v}`).join('L')+`L${x} ${y}`;
  return axes()+`<path d="${d}V${base}H${left}Z" fill="${sky}" opacity=".18"/>`
    +line(d,sky,6)+`<circle cx="${x}" cy="${y}" r="8" fill="${white}"/>`
    +tag(mid,261,'שיאים קצרים',sky,37)
    +tag(mid,319,'ביניהם העומס יורד',white,34);
}

function car(y,c){
  return `<g transform="translate(50 ${y})">
    <path d="M-37 7V-3L-27-6L-15-17H10L21-6L35-2L38 7Z" fill="${c}"/>
    <path d="M-21-6L-13-14H-5V-6ZM-1-14H8L16-6H-1Z" fill="${ink}"/>
    <circle cx="-22" cy="7" r="7" fill="${ink}" stroke="${c}" stroke-width="4"/>
    <circle cx="22" cy="7" r="7" fill="${ink}" stroke="${c}" stroke-width="4"/>
  </g>`;
}

// First car charges all night. The two half-night sessions start together,
// then one slides later. Every car gets the same energy in either schedule.
function charging(phase,t){
  const managed=phase==='manage';
  const u=managed?ramp(t-.5,3.2):0;
  const delay=(mid-left)*u*u*(3-2*u);
  const sessions=[[left,right,sky],[left,mid,violet],[left+delay,mid+delay,teal]];
  let out=axes();
  if(managed){
    out+=line(`M${left} ${base-3*height}H${mid}v${2*height}H${right}`,'#697984',3,dash);
    out+=line(`M${left} 329H${mid}`,grey,4,dash);
  }
  for(const [i,[start,end,c]] of sessions.entries()){
    const y=229+i*50;
    out+=car(y,c)+bar(start,y-11,end-start,22,c);
  }
  const top=base-3*height, middle=base-2*height, low=base-height;
  const profile=u===0?`M${left} ${top}H${mid}V${low}H${right}`:
    u===1?`M${left} ${middle}H${right}`:
    `M${left} ${middle}H${left+delay}V${top}H${mid}V${middle}H${mid+delay}V${low}H${right}`;
  out+=`<path d="${profile}V${base}H${left}Z" fill="${teal}" opacity=".10"/>`+line(profile,teal,6);
  if(u<1)out+=line(`M${left+delay} ${top}H${mid}`,'#ff897d',7);
  const x=left+(right-left)*ramp(t-(managed?3.7:0),6);
  return out+line(`M${x} 55V345`,white,2.5)
    +`<circle cx="${x}" cy="${base-height*sessions.filter(([a,b])=>x>=a&&(x<b||b===right)).length}" r="8" fill="${white}"/>`;
}

export function demand(phase,t){
  if(phase==='peaks')return peaks(t);
  if(phase==='night'||phase==='manage')return charging(phase,t);
  return factory(phase,t);
}

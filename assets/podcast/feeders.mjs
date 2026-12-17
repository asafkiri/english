// Lesson 3. The moving marks trace power routes on a single-line diagram.
// A generator shares the ship load. A cable shares the wing's line current.
const mint='#54efda', gold='#ffbf56', sky='#79c7ff', white='#edf9ff';
const base='#091827', slate='#a6bfd2', steel='#54778f', metal='#28465d';
const round=x=>+x.toFixed(1);
const seq=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const path=(d,c,w=4,attrs='')=>`<path fill="none" d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
const shape=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const label=(x,y,s,c=white,size=34)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" fill="${c}" font-size="${size}" font-weight="700">${s}</text>`;
const group=(attr,svg)=>`<g ${attr}>${svg}</g>`;
const fade=(f,svg)=>group(`opacity="${Math.max(0,Math.min(1,f)).toFixed(2)}"`,svg);
const flow=(d,t,c=mint)=>path(d,base,15)+path(d,c,8)+
  path(d,white,6,`stroke-dasharray="11 62" stroke-dashoffset="${round(-t*58%73)}"`);
const cross=(x,y)=>rect(x-9,y-27,18,54,mint,3)+rect(x-27,y-9,54,18,mint,3);

function fan(x,t) {
  return group(`transform="translate(${x} 65)"`,dot(0,0,33,metal)+dot(0,0,28,base)+
    group(`transform="rotate(${round(78*t%360)})"`,
      seq(4,i=>group(`transform="rotate(${90*i})"`,shape('M0 0Q-10-2 -7-22Q5-28 12-20Q2-16 0 0',sky))))+
    dot(0,0,6,white));
}

// A roof unit, lit treatment bay and bedside equipment share the riser.
// The ECG sweep is a visual cue for the monitor, not a power waveform.
function ward(phase,t) {
  const rated=phase==='main';
  const sweep=round((t%3)/3*135), riser='M165 221H287M287 221V68H349M287 221V261H329M287 146H361V130H565V140M390 130V140';
  return `<defs><linearGradient id="fd-light" x2="0" y2="1">
    <stop stop-color="#ffdf88" stop-opacity=".32"/><stop offset="1" stop-color="#ffdb8e" stop-opacity="0"/>
  </linearGradient></defs>`+
    shape('M249 113L283 97H685L650 113Z',slate)+shape('M650 113L685 97V311L650 334Z',metal)+
    rect(249,113,401,221,steel,4)+rect(259,123,381,200,'#123049')+
    rect(346,24,191,80,slate,7)+rect(352,29,179,72,'#7591a4',6)+
    fan(399,t)+fan(483,t)+rect(566,27,72,76,metal,12)+cross(602,64)+
    seq(2,i=>{
      const x=372+i*151;
      return shape(`M${x} 148h84l47 170h-178Z`,'url(#fd-light)')+
        rect(x-5,133,94,15,steel,4)+rect(x,141,84,9,'#ffe199',4);
    })+
    rect(329,173,159,97,'#a2bacb',9)+rect(335,179,147,81,base,6)+
    path('M342 222H366L374 214 382 222H391L398 238 407 189 416 248 425 222H437Q447 203 457 222H476',mint,5)+
    rect(341+sweep,185,3,68,'#e4fffbab')+rect(397,270,23,33,steel)+rect(376,302,66,7,slate,3)+
    path('M511 195V300M511 278H616V246M612 274V299','#d8f0ff',8)+
    rect(516,244,96,29,'#71b4e7',6)+rect(514,228,51,16,white,7)+
    dot(511,304,10,base)+dot(612,304,10,base)+
    flow(riser,t,phase==='wing'?mint:sky)+dot(287,221,11,white)+dot(287,146,8,white)+
    rect(42,121,145,197,'#7a96a9',10)+rect(42,121,135,190,'#d3e7f0',10)+
    rect(55,157,109,110,metal,6)+rect(82,173,55,77,base,5)+
    rect(69,182,81,36,rated?gold:mint,5)+path('M76 191H143',white,4)+
    path('M63 286H155',steel,6,'stroke-dasharray="4 10"')+
    label(110,88,rated?'מפסק ראשי':'לוח מזין',rated?gold:white,32)+
    label(450,393,'אגף רפואי',white,37)+
    (phase==='wing'?label(122,393,'הזנה אחת',mint,34):
      fade(.4+t,label(122,395,rated?'500 A':'438.4 A',rated?gold:sky,45)));
}

function vessel(phase,t) {
  const paired=phase!=='ship', protectedFeed=phase==='breakers';
  const deck=shape('M25 79H539L556 60H700L648 131H65Z','#486780')+
    shape('M48 108H666L648 131H65Z','#df8654')+path('M26 79H539L556 60H697',white,5)+
    rect(70,37,96,41,slate)+rect(60,21,118,24,white,4)+
    seq(5,i=>rect(67+i*22,26,15,12,metal,1))+
    rect(94,55,45,23,steel)+path('M130 20V7H155',slate,4)+
    seq(4,i=>{
      const x=190+i*86;
      return seq(i===3?1:2,j=>{
        const y=51-j*30;
        return rect(x,y,80,26,[sky,'#ec9e63',mint][(i+j)%3],2)+
          path(`M${x+9} ${y+5}v16m15 0v-16m15 0v16m15 0v-16m15 0v16`,metal,3,'opacity=".55"');
      });
    })+dot(628,86,9,base)+dot(628,86,4,white);
  const groups=seq(7,i=>{
    const x=72+96*i;
    return fade(phase==='ship'?.22+(t-i*.48)*1.2:1,
      path(`M${x} 229V197`,sky,6)+dot(x,229,8,sky)+dot(x,170,27,'#244965')+
      label(x,182,String(i+1),white,34));
  });
  const sources=seq(2,i=>{
    const x=197+326*i;
    return flow(`M${x} 324V229`,t)+dot(x,229,10,mint)+
      dot(x,364,42,mint)+dot(x,364,36,'#143240')+
      label(x,376,i?'G₂':'G₁',white,34)+
      (protectedFeed?
        fade(.5+t,rect(x-29,249,58,56,slate,6)+rect(x-21,256,42,42,base,4)+
          rect(x-16,262,32,16,gold,2)+label(x+(i?98:-98),290,'250 A',gold,33)):
        label(x+(i?98:-98),297,'½',mint,52));
  });
  return deck+path('M26 131H686',sky,4,`stroke-dasharray="45 15" stroke-dashoffset="${round(-20*t%60)}"`)+
    path('M40 229H680',sky,9)+groups+
    (paired?fade(protectedFeed?1:.3+t*.6,sources)+label(360,376,'חלוקה שווה',mint,31):
      label(360,303,'שבע קבוצות צרכנים')+label(360,378,'334.13 kVA',sky,46));
}

// The 500 A breaker sets a capacity requirement. It is not the load.
// The capacity phase assumes the class example (table 4, row 2, 95 mm²).
function branches(phase,t) {
  const capacity=phase==='capacity', share=phase==='share';
  const run=seq(3,i=>{
    const y=96+118*i;
    const d=`M161 ${y}H555`;
    // Capacity is a limit. Only the operating flow gets moving dashes.
    const live=(capacity?path(d,gold,9):flow(d,t))+dot(161,y,9,white)+dot(555,y,9,white);
    return fade(phase==='parallel'?.25+(t-i*.8)*.85:1,live+
      (capacity?label(358,y-20,'168.112 A',gold,37):
       share?label(358,y-20,'146.14 A',mint,37):label(358,y-20,'כבל '+(i+1),white,32)));
  });
  return path('M161 88V340M555 88V340',sky,11)+
    (capacity?path('M96 214H161M555 214H621',sky,8):flow('M96 214H161M555 214H621',t,sky))+run+
    rect(25,163,90,102,slate,9)+rect(40,178,60,72,base,5)+rect(48,188,44,27,gold,4)+
    rect(605,167,92,94,metal,12)+cross(651,214)+
    label(70,139,'מפסק',white,32)+label(70,312,'500 A',gold,34)+
    label(649,139,'האגף',white,32)+label(645,312,'438.4 A',sky,32)+
    (capacity?label(360,405,'166.67 A ≤ 168.112 A',white,36):
      label(360,405,share?'זרם העבודה בכל ענף':'שלושה כבלים במקביל',white,34));
}

export function feeders(phase,t) {
  if (['ship','split','breakers'].includes(phase)) return vessel(phase,t);
  if (['parallel','share','capacity'].includes(phase)) return branches(phase,t);
  return ward(phase,t);
}

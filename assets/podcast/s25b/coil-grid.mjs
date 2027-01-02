// Summer B 2025, Q7. Single-line topology, line parameters and the three
// advantages of a resonant neutral. Times are relative to each spoken cue.
import {mint,sky,gold,pink,pale,dim,text,box,dot,line,path,lerp,arrow,flow,ground} from '../s26/board.mjs';

const ink='#081d30',tile='#14334c',grey='#bfd2e4',dash='stroke-dasharray="6 7"';
const title=(s,n=31)=>text(360,39,s,pale,n);
const note=(s,c=mint,n=29)=>box(10,356,700,66,tile)+text(360,399,s,c,n);
const circle=(x,y,r,c,w=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const earth=(x,y,c)=>ground(x,y).replaceAll(sky,c);
const sub=(s,i,v='')=>s+'<tspan dy="7" font-size="71%">'+i+'</tspan>'+(v?'<tspan dy="-7">'+v+'</tspan>':'');
const pulse=(x,y,t,c,r=22)=>circle(x,y,r+3*Math.sin(t*4),c,3);
const coil=(x,y,c)=>path('M'+x+' '+y+'a10 10 0 0 1 0 20'.repeat(4),c,5);
const cap=(x,y,c)=>path('M'+(x-26)+' '+y+'h52m-52 17h52',c,6);
const bolt=(x,y,c)=>path('M'+x+' '+y+'v15l-13 19h26l-13 21v18',c,5);
const net=['grid','five','puzzle','point','end'];
const lineTypes=['air','xAir','ground','cableC','ignore','rBoth'];
export const gridStages=[...net,'star','coil','mix',...lineTypes,'charge','oppose','arc','heat','supply','rise'];

function network(t,id){
 const k=net.indexOf(id),near=k===1,remote=k===2||k===4;
 const label=['שנאי אחד מזין שלושה מעגלים','תקלה לאדמה ליד נקודה A','מה ימדוד השנאי המסכם של מעגל 2?',
  'לפני הפיצול לשלושה מעגלים','מופע שלישי נוגע באדמה בקצה מעגל 2'][k];
 const info=['כל המעגלים מחוברים לאותם פסי צבירה','חמישה אמפר במקום התקלה',
  'הטבעת בראש המעגל · התקלה בקצהו','ההספק לשלושת המעגלים עובר בנקודה A','סליל הכיבוי מקטין את הזרם בתקלה'][k];
 let s=title(label,30)+text(98,98,'161 / 22 kV',sky,27)
  +line(12,192,31,192,grey,5)+circle(67,192,36,sky)+circle(112,192,36,sky)
  +path('M112 224V237',gold,5)+coil(112,237,gold)+earth(112,317,gold)
  +text(51,284,sub('L','P'),gold,31)
  +line(148,192,310,192,pale,5)+circle(193,192,17,grey,4)+text(193,155,'CTΣ',grey,26)
  +line(310,110,310,310,grey,7)+dot(264,192,near?pink:gold,8)+text(264,158,'A',near?pink:gold,32);
 if(k===3||k===0)s+=flow('M148 192H256',t,gold)+pulse(264,192,t,gold);
 for(let i=0;i<3;i++){
  const y=[110,192,310][i],on=remote&&i===1;
  const c=remote||near?(on?mint:dim):[sky,mint,gold][i],tip=remote&&i===2?553:685;
  // Simplified one-line view with the feeder switches conducting.
  s+=line(310,y,tip-16,y,c,5)+arrow(tip-24,y,tip,y,c,60,0,5)
   +dot(310,y,c,6)+circle(405,y,18,c,4)+text(405,y-(on?39:29),'CT'+(i+1)+'Σ',c,24)
   +text(541,y-18,'מעגל '+(i+1),c,26);
  if(!near&&(!remote||on))s+=flow('M315 '+y+'H'+(tip-23),t,c);
  if(on)s+=pulse(405,y,t,mint,26);
 }
 if(near||remote){
  const x=near?264:626;
  s+=bolt(x,192,pink)+earth(x,265,pink)+pulse(x,192,t,pink,18)
   +text(x,334,near?'≈ 5 A':'L3',pink,31);
  if(remote)s+=text(405,245,k===2?'?':'ΣI',mint,31)
   +line(441,228,592,228,grey,2,dash)+dot(441+151*lerp(t,.1,2.3),228,mint,6);
 }
 return s+note(info,near?pink:k===3?gold:mint,28);
}

// Secondary star connection in schematic projection, not a phasor plot.
function star(t,id){
 const focus=id==='coil',c=focus?gold:grey;
 let s=title(focus?'סליל פטרסן בין נקודת הכוכב לאדמה':'שלושת הליפופים בצד המשני של השנאי',30)
  +path('M310 192H142V229',c,5)+coil(142,229,c)+earth(142,309,c)
  +text(78,280,sub('L','P'),c,32)+text(142,146,'נקודת האפס',pale,28)
  +text(277,168,'N',c,30);
 for(let i=0;i<3;i++){
  const color=[sky,gold,pink][i];
  const a=[-60,0,60][i],y=[77,192,307][i];
  const w=i===1?200:133;
  s+='<g transform="translate(310 192) rotate('+a+')">'
    +line(0,0,36,0,color,5)+path('M36 0'+'a9 9 0 0 1 18 0'.repeat(4),color,5)
    +line(108,0,w,0,color,5)+'</g>'
    +line(i===1?510:376.5,y,577,y,color,5)+text(635,y+10,'L'+(i+1),color,32);
  if(!focus)s+=dot(310+Math.cos(a*Math.PI/180)*w*lerp(t,i*.25,1.6),
    192+Math.sin(a*Math.PI/180)*w*lerp(t,i*.25,1.6),pale,6);
 }
 s+=dot(310,192,c,9)+pulse(310,192,t,c);
 if(focus)s+=box(202,245,126,56,tile,gold)+text(265,283,'סליל',gold,28)+arrow(201,271,169,271,gold,t,0,5);
 return s+note(focus?'זרם הסליל מקזז את התרומה הקיבולית':'נקודת המפגש של הליפופים היא נקודת האפס',focus?gold:mint,27);
}

function mix(t){
 let s=title('האורך העילי ואורך הכבל בכל מעגל')
  +text(220,98,'קו עילי',gold,30)+text(488,98,'כבל תת־קרקעי',sky,30);
 for(const [i,[air,cable]] of [[3,12],[0,14],[12,4]].entries()){
  const y=151+i*77,p=lerp(t,i*.26,1.65),w=30;
  s+=text(80,y+10,'מעגל '+(i+1),pale,25)
   +box(151,y-22,(air+cable)*w,44,tile,dim,6);
  if(air)s+=box(151,y-22,w*air*p,44,gold,'none',4)+text(151+w*air/2,y+10,air,p>.6?ink:pale,28);
  s+=box(151+w*air,y-22,w*cable*p,44,sky,'none',4)
   +text(151+w*air+w*cable/2,y+10,cable,p>.6?ink:pale,28)
   +text(674,y+9,'km',grey,26);
 }
 return s+note('במעגל 2 כל 14 הקילומטרים הם כבל',sky);
}

function parameters(t,id){
 const k=lineTypes.indexOf(id),air=k<2,r=k===5,x=k===1,c=k===0||k===2||k===3;
 const label=['קו עילי · קיבול לאדמה','קו עילי · היגב השראי בטור','כבל תת־קרקעי · קיבול לאדמה',
  'לקילומטר כבל יש קיבול גדול יותר','הזנחת ההיגב הטורי בכבל','התנגדות טורית בקו עילי ובכבל'][k];
 const value=['0.01 μF/km','0.4 Ω/km','1 km','0.18 μF/km','X ≈ 0','0.15 Ω/km'][k];
 const bottom=['קיבול למופע אחד בין המוליך לאדמה','הזרם לעומס עובר דרך ההיגב הטורי','משווים אותו אורך של כבל ושל קו עילי',
  '0.18 ÷ 0.01 = 18','הקיבול וההתנגדות נשארים בחישוב','שני סוגי הקטעים משתתפים בהפסדי החום'][k];
 const R=r||k===4?pink:dim,X=x?gold:dim,C=c||k===4?sky:dim;
 let s=title(label)+text(364,100,value,r?pink:c?sky:gold,37);
 if(k===3){
  for(const [i,n] of [1,18].entries()){
   const y=167+98*i;
   s+=text(98,y+11,i?'כבל':'עילי',i?sky:gold,30)
    +box(170,y-19,478,38,tile)+box(170,y-19,478*n/18*lerp(t,i*.2,1.6),38,i?sky:gold,'none',6)
    +text(420,y+62,i?'0.18 μF/km':'0.01 μF/km',i?sky:gold,27);
  }
  return s+note(bottom,sky,33);
 }
 // A sketch of the construction on the left and its one-phase model on
 // the right. A shunt capacitance remains present when series X is omitted.
 if(air){
  s+=path('M58 292L128 133L198 292M79 245H177L95 207H161L79 245M43 163H213M58 163V183M199 163V183',grey,5)
   +path('M24 295H234',mint,5)+flow('M23 184Q128 203 228 184',t,gold)
   +text(128,336,'קו עילי',gold,27);
 }else if(r){
  s+=flow('M42 166H216',t,gold)+text(126,147,'קו עילי',gold,26)
   +box(38,246,179,48,ink,grey,22)+flow('M44 270H212',t,sky)+text(126,229,'כבל',sky,26);
 }else{
  s+=line(26,139,239,139,mint,6)+text(122,181,'אדמה',grey,26)
   +box(26,213,209,76,'#1d4257',sky,20)+box(35,227,191,48,ink,grey,15)
   +flow('M38 251H222',t,gold)+text(129,333,'כבל',sky,27);
 }
 s+=line(264,124,264,329,dim,2,dash)
  +line(294,187,330,187,pale,5)+path('M330 187l10 -15l17 30l17 -30l17 30l10 -15',R,6)
  +line(401,187,440,187,pale,5)+text(365,146,'R',R,32)
  +line(536,187,679,187,pale,5)+text(489,146,'X',X,31)
  +arrow(653,187,686,187,pale,60,0,5)
  +dot(605,187,C,7)+line(605,187,605,241,C,5)+cap(605,241,C)
  +line(605,258,605,303,C,5)+earth(605,303,C)+text(665,263,'C',C,34);
 if(k===4)s+=flow('M440 187H536',t,pale)+line(472,153,504,122,pink,4);
 else s+=path('M440 187'+'a12 12 0 0 1 24 0'.repeat(4),X,6);
 if(c||k===4)s+=flow('M605 190V230',t,sky)+flow('M605 266V300',t,sky);
 if(x||r)s+=arrow(315,248,537,248,x?gold:pink,t,.16,6);
 return s+note(bottom,r?pink:x?gold:sky,27);
}

function charging(t){
 let s=title('התרומה הקיבולית של המופעים התקינים',30);
 // Pulse both healthy branches. The phase arrows refer to AC currents,
 // so their magnitudes must not be added arithmetically.
 for(let i=0;i<3;i++){
  const x=134+225*i,c=[sky,gold,pink][i];
  s+=text(x,102,'L'+(1+i),c,32)+line(x-78,129,x+78,129,c,5)+dot(x,129,c,7);
  if(i<2)s+=flow('M'+x+' 129V206',t,c)+cap(x,211,c)+flow('M'+x+' 234V287',t,c)
    +arrow(x-51,151,x-51,267,c,t,.27*i,5)+text(x+61,227,sub('I','C'+(i+1)),c,29);
  else s+=line(x,129,x,161,c,5)+bolt(x,161,c)+line(x,234,x,287,c,5)
    +pulse(x,192,t,c,28)+text(x+65,204,'0 V',pink,26);
  s+=earth(x,287,c);
 }
 return s+note('מסכמים את שני הזרמים לפי גודל וכיוון',sky,28);
}

function wave(x,y,w,h,shift=0,cycles=1.5){
 let d='';
 for(let i=0;i<=108;i++){
  d+=(i?'L':'M')+(x+i*w/108).toFixed(1)+' '+(y-h*Math.sin(i/108*cycles*2*Math.PI+shift)).toFixed(1);
 }
 return d;
}

function opposed(t){
 // Display the AC phase opposition on a common axis, in slow motion.
 // A slightly shorter coil-current phasor is one of two possible tunings.
 const phase=-t*1.63,x=403,a=83,b=(a-6.25)*lerp(t,0,1.45);
 let s=title('זרם הסליל והרכיב הקיבולי מנוגדים')
  +text(171,94,sub('I','CK'),sky,31)+text(270,94,'קיבולי',sky,29)
  +text(452,94,sub('I','L'),gold,31)+text(546,94,'השראי',gold,29)
  +line(38,201,683,201,dim,3)+line(x,107,x,296,grey,2,dash)
  +path(wave(38,201,645,a,phase),sky,5)+path(wave(38,201,645,-b,phase),gold,5)
  +path(wave(38,201,645,a-b,phase),mint,5);
 const f=Math.sin((x-38)/645*3*Math.PI+phase);
 for(const [h,c] of [[a,sky],[-b,gold],[a-b,mint]])s+=dot(x,201-h*f,c,7);
 return s+text(360,332,'הקו הירוק מציג את הזרם השיורי',mint,29)
  +note('בקיזוז מלא שני הרכיבים שווים בגודלם',pale,28);
}

function arc(t){
 // The arc disappears at the zero crossing. This is the transient case.
 const p=lerp(t,0,2.6),x=297+186*p,y=208-69*Math.sin(p*Math.PI);
 let s=title('כיבוי קשת חולפת במעבר הזרם דרך האפס')
  +text(135,102,'קשת',gold,29)+line(48,133,223,133,sky,7)+dot(135,133,sky,8)
  +line(135,272,135,295,grey,6)+earth(135,295,grey)
  +text(482,99,'זרם התקלה',pale,29)
  +line(294,208,675,208,dim,4)+path(wave(297,208,186,69,0,.5),gold,6)
  +line(483,208,669,208,mint,6)+text(482,309,'I = 0',mint,32)
  +line(483,227,483,266,mint,3,dash)+dot(x,y,pale,9);
 if(p<1){
  const flicker=9*Math.sin(t*22);
  const d='M135 141L'+(122+flicker)+' 193L149 181L'+(142-flicker)+' 236L135 271';
  s+=path(d,gold,8)+path(d,pale,3);
 }else s+=path('M103 193L127 217L171 172',mint,8)+pulse(483,208,t,mint,15);
 return s+note('זרם קטן מפחית את הסיכוי להצתה מחדש',mint,28);
}

function heat(t){
 const p=lerp(t,0,1.9);
 let s=title('החימום קטן עם ריבוע הזרם')
  +text(360,96,'אותה התנגדות · אותו משך תקלה',grey,28);
 // Square area scales with the square of the current. No absolute
 // current amplitudes are assumed for this illustration.
 for(const [i,size] of [146,64].entries()){
  const x=177+366*i,c=i?mint:pink,h=size*p;
  s+=box(x-h/2,278-h,h,h,i?'#155653':'#683d4a',c,2)
   +text(x,331,i?'זרם קטן':'זרם גדול',c,29);
  if(h>53)s+=text(x,284-h/2,'I²',c,31);
 }
 return s+note('שטח הריבוע ממחיש את כמות החום',gold,28);
}

function supply(t){
 let s=title('בתקלה חולפת ייתכן שהאספקה תימשך',30)
  +text(110,107,'מקור',sky,29)+circle(81,168,36,sky)+circle(126,168,36,sky)
  +line(126,201,126,223,gold,5)+coil(126,223,gold)+earth(126,303,gold)
  +flow('M162 168H523',t,mint)+text(269,108,'הגנה',pale,28)
  +box(225,141,89,54,ink,grey,5)+line(238,168,303,168,mint,6)
  +dot(238,168,mint,6)+dot(303,168,mint,6)
  +dot(414,168,mint,7)+line(414,260,414,293,grey,5)+earth(414,293,grey);
 if(t<1.6)s+='<g opacity="'+(1-lerp(t,.9,.7))+'">'+bolt(414,171,gold)+line(414,244,414,260,gold,5)+'</g>';
 else s+=text(414,229,'כבתה',mint,26);
 const shade=lerp(t,.02,1.1);
 s+=path('M504 174L593 100L684 174M522 165V288H665V165M577 288V232H612V288',grey,6)
  +box(545,172,35,35,gold,gold,2)+box(608,172,35,35,gold,gold,2)
  +text(594,331,'צרכנים',gold,26)+dot(593,132,gold,5+5*shade);
 return s+note('המשך ההזנה תלוי בהגנות ובנוהלי התפעול',mint,27);
}

function rise(t){
 // Relative to fixed earth, translate the phase triangle until L3 is
 // grounded. Line-to-line distances remain constant throughout.
 const p=lerp(t,.12,1.95),x=153,y=205,r=115,n=x+p*r,h=r*Math.sqrt(3)/2;
 let s=title('המתח של כל מופע ביחס לאדמה',31)
  +path('M'+(n-r)+' '+y+'L'+(n+r/2)+' '+(y-h)+'V'+(y+h)+'Z',dim,3,dash)
  +line(n-r,y,n,y,grey,3,dash)
  +line(n,y,n+r/2,y-h,grey,3,dash)+line(n,y,n+r/2,y+h,grey,3,dash)
  +text(538,113,'במצב תקין',pale,28)+text(538,161,'22 / √3 ≈ 12.7 kV',pale,31)
  +text(538,229,'מופע תקין בזמן קצר',mint,27)+text(538,284,'≈ 22 kV',mint,36);
 for(const [j,c] of [[-1,sky],[1,gold]]){
  s+=arrow(x,y,n+r/2,y+j*h,c,60,0,6)
   +text(n+r/2,y+j*(h+24)+8,j<0?'L1':'L2',c,28);
 }
 if(p<.92)s+=arrow(x,y,n-r,y,pink,60,0,6);
 s+=dot(x,y,pink,6)+earth(x,y+11,pink)+text(n-r-4,y-26,'L3',pink,28);
 if(p>.32)s+=dot(n,y,pale,6)+text(n+29,y+10,'N',pale,27);
 return s+note('המתח בין המופעים נשמר · המתח לאדמה משתנה',mint,26);
}

export function grid(t,id){
 if(net.includes(id))return network(t,id);
 if(id==='star'||id==='coil')return star(t,id);
 if(id==='mix')return mix(t);
 if(lineTypes.includes(id))return parameters(t,id);
 if(id==='charge')return charging(t);
 if(id==='oppose')return opposed(t);
 if(id==='arc')return arc(t);
 if(id==='heat')return heat(t);
 if(id==='supply')return supply(t);
 if(id==='rise')return rise(t);
 throw Error('Unknown resonant grid illustration '+id);
}

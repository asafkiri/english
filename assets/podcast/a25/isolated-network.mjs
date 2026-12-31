import {box,dim,dot,gold,line,mint,pale,path,pink,sky,text} from './board.mjs';

// 90624 · Spring A 2025 · Q7. Only current paths have travelling arrows.
// A pulsing contact in the VT view identifies a potential, not a current.
const ink='#0e2235',panel='#18374f',metal='#b9cee1',soil='#224039';
const has=(id,keys)=>keys.split(' ').includes(id);
const note=(s,c=pale)=>box(8,369,704,54,panel)+text(360,406,s,c,29);
const pulse=(x,y,c,t,r=15)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(r+3*Math.sin(t*4))+'" fill="none" stroke="'+c+'" stroke-width="4"/>';
const tip=(x,y,deg,c=pale)=>'<g transform="translate('+x+' '+y+') rotate('+deg+')">'+path('M-11 -10L2 0L-11 10',c,6)+'</g>';
const motion=(d,t,c,active,reverse=false)=>active?path(d,c,8)+path(d,'white',4,
 'stroke-dasharray="5 40" stroke-dashoffset="'+((reverse?1:-1)*t*71%45)+'"'):path(d,c,5);
const core=(x,y,w,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="none" stroke="'+c+'" stroke-width="6"/>';
const earth=(x,y,c)=>path('M'+(x-20)+' '+y+'h40m-33 10h26m-19 10h12',c,5);
const capacitor=(x,y,c)=>path('M'+(x-24)+' '+y+'h48m-48 18h48',c,6);
const bridge=y=>'V'+(y-12)+'a12 12 0 0 0 0 24';
const crossing=(x,y)=>dot(x-12,y,ink,8);
const trace=(d,t,c)=>path(d,c,18,'opacity="'+(.20+.14*Math.sin(t*4))+'"');

// A different location, drawn as a single line per three-phase circuit.
// Currents from the two other feeders return inside the faulted feeder.
// The two healthy branches each show their equivalent shunt capacitance.
function feeder(t){
 const c=metal;
 let s=text(360,35,'דוגמה חד־קווית · טבעת על יציאה אחת',pale,30)
  +box(9,72,131,205,panel,c)+text(74,129,'שנאי',pale,29)
  +path('M74 196V152 M74 196L42 227 M74 196L106 227',sky,6)+dot(74,196,sky)
  +line(140,177,219,177,c,6)+line(219,82,219,278,c,9)+dot(219,177,c)
  +text(145,337,'אדמה',mint,28)+box(262,317,442,42,soil,'none',7);
 for(const [x,y,c] of [[653,82,sky],[546,177,gold]]){
  s+=motion('M219 '+y+'H'+x+'V'+(y+38),t,c,true)+dot(219,y,c,7)
   +capacitor(x,y+38,c)+motion('M'+x+' '+(y+56)+'V338',t,mint,true)
   +tip(459,y,0)+tip(x,295,90)+dot(x,338,mint,7);
 }
 return s+motion('M653 338H471',t,mint,true)+motion('M471 338V292L494 299L515 278H219V82',t,pink,true)
  +core(363,278,21+3*Math.sin(4*t),50,mint)
  +dot(219,278,pink,8)+tip(363,278,180)+tip(219,132,-90)+tip(576,338,180)
  +text(363,216,'CTΣ',mint,30)+text(464,254,'קצר',pink,29)
  +note('חלק מהזרם מגיע מהיציאות האחרות');
}

const normalIds='star ring why normalFlow';
const ctIds='paradox location ring walk same kcl zero position';
const captions={
 intro:'היכן נמצא הקצר ומה מודדת הטבעת?',paradox:'הטבעת מקיפה את שלושת המוליכים',
 location:'מקום הקצר ומקום המדידה שונים',star:'נקודת הכוכב מבודדת מהאדמה',
 ring:'שלושת המופעים עוברים באותה טבעת',why:'הזרם חוזר דרך קיבולי המופעים האחרים',
 normalFlow:'כיווני הזרם ברגע לדוגמה',flash:'קצר ישיר בין המופע התחתון לאדמה',
 fault:'זרם התקלה בנקודת המגע עם האדמה',faultKeys:'שני הזרמים מצטרפים במקום הקצר',
 faultValue:'זהו הזרם במקום הקצר',walk:'עוקבים אחרי הזרמים דרך הטבעת',
 out:'שני הזרמים חוצים את הטבעת ימינה',earthPath:'דרך הקיבולים והאדמה אל מקום הקצר',
 back:'חזרה דרך המופע השלישי אל הכוכב',same:'גם זרם החזרה חוצה את הטבעת',
 kcl:'הזרם החוזר מאזן את שני הזרמים היוצאים',
 zero:'הסכום בטבעת מתאפס',position:'במקום הקצר זורם זרם גם כשהסכום אפס'
};
export function loop(t,id){
 if(id==='feeder')return feeder(t);
 const normal=has(id,normalIds),zero=has(id,'zero position');
 const focus=has(id,ctIds),out=has(id,'out earthPath back same kcl zero position');
 const through=out&&id!=='out',back=through&&id!=='earthPath';
 const flow=has(id,'why normalFlow fault faultKeys faultValue');
 const hot=flow||out,soilFlow=flow||through,returning=flow||back;
 const ct=focus||out?mint:metal;
 const ys=[90,166,242],xs=[513,399,284];
 const colors=[sky,gold,hot&&!returning?dim:pink];
 let s=text(81,29,'כוכב',pale,28)+text(221,33,zero?'CTΣ = 0 A':'CTΣ',ct,30)
  +text(519,33,hot?'כיווני זרם ברגע לדוגמה':normal?'שלושה קיבולים לאדמה':'קצר לאדמה',normal||hot?pale:pink,28)
  +box(9,316,702,45,soil)+text(93,348,'אדמה',mint,28)
  +core(221,166,33,119,ct)+motion('M27 242V90',t,metal,returning);
 if(focus)s+=core(221,166,42+2*Math.sin(t*4),125,ct);
 // C1 crosses L2 and L3. C2 crosses L3. The little arches are insulated
 // crossings. C3 stays connected but is bypassed by the metallic fault.
 for(const [i,y] of ys.entries()){
  const c=colors[i],active=i===2?returning:hot,end=i===2&&!normal?675:xs[i];
  const d='M27 '+y+'H52'+'a9 13 0 0 1 18 0'.repeat(4)+'H'+end;
  s+=motion(d,t,c,active,i===2)+text(89,y-24,'L'+(i+1),c,29);
  if(end<675)s+=line(end,y,675,y,c,4);
  if(active)s+=tip(221,y,i===2?180:0);
  if(i<2&&out)s+=text(341,y-16,'23.51 A',c,28);
 }
 s+=dot(27,166,metal,8);
 if(id==='star')s+=pulse(27,166,mint,t);
 if(returning)s+=tip(27,126,-90)+tip(27,202,-90);
 for(const [i,x] of xs.entries()){
  const y=ys[i],bypass=i===2&&!normal,active=!bypass&&(i===2?returning:hot);
  const c=bypass?dim:colors[i],lower=bypass?dim:mint;
  const crosses=ys.slice(i+1);
  for(const v of crosses)s+=crossing(x,v);
  const d='M'+x+' '+y+crosses.map(bridge).join('')+'V274';
  s+=motion(d,t,c,active,i===2)+dot(x,y,colors[i],7)
   +capacitor(x,274,c)+text(x+54,293,'C'+(i+1),c,26)
   +motion('M'+x+' 292V323',t,lower,soilFlow&&!bypass,i===2)+dot(x,323,lower,6);
 }
 if(!normal){
  s+=motion('M675 242L630 282L660 282L638 323',t,pink,soilFlow,true)+dot(675,242,pink)
   +dot(638,323,pink,7)+text(600,215,through||id==='faultValue'?'40.72 A':'קצר',pink,29);
  if(!focus||id==='position')s+=pulse(675,242,pink,t,17);
 }
 if(soilFlow){
  const d=normal?'M513 323V340H284V323 M399 323V340':'M399 323V340H638V323 M513 323V340';
  s+=path(d,mint,6,'stroke-dasharray="8 11" stroke-dashoffset="'+(-t*47%19)+'"')
   +tip(451,340,normal?180:0,mint)+tip(normal?334:576,340,normal?180:0,mint);
  if(!normal)s+=tip(661,254,-42);
 }
 return s+note(captions[id]||captions.intro,zero?mint:pale);
}

// In the original figure the instrument transformers run from V3 on
// the left to V1 on the right. No meter is wired across a primary.
const meters=[{x:85,y:166,c:pink,k:3},{x:281,y:112,c:gold,k:2},{x:477,y:58,c:sky,k:1}];
const leftIds='leadA leadN shorted potentials subtract nil quiz answer';
const middleIds='identify primary primaryValue secondary';
const equalIds='shorted potentials subtract nil answer end';
const meterIds='meters meter1 meter2 meter3';
const labels={
 meter1:'L1   →   V1',meter2:'L2   →   V2',meter3:'L3   →   V3',
 meters:'המדים מחוברים לסלילים המשניים',
 leadA:'ההדק העליון מחובר למופע השלישי',
 leadN:'ההדק התחתון של הראשוני מוארק',
 shorted:'דרך הקצר מגיעים לאותה אדמה',
 potentials:'שני ההדקים בפוטנציאל האדמה',
 subtract:'מודדים את ההפרש בין שני ההדקים',
 nil:'UAN = 0 V',
 identify:'השנאי האמצעי מודד את המופע השני',primary:'הראשוני מחובר בין מופע בריא לאדמה',
 primaryValue:'L2   →   20 kV',secondary:'מד המתח מחובר למשני',
 summary:'כל מד מחובר לשנאי מתח אחר',quiz:'V3 = ?',
 answer:'V3 · L3  0 V'
};
function instrument(t,id,{x,y,c,k},chosen){
 const equal=k===3&&has(id,equalIds);
 const a=!chosen?dim:equal?mint:c,n=chosen&&id!=='leadA'?mint:dim;
 const b=chosen?sky:dim,frame=chosen?metal:dim;
 const crossings=[112,166].filter(v=>y<v);
 const wire='M'+x+' '+y+crossings.map(bridge).join('')+'V215';
 const winding='M'+x+' 215'+'a15 10 0 0 1 0 20'.repeat(4);
 const low='M'+x+' 295V330';
 const secondary='M'+(x+58)+' 215'+'a15 10 0 0 0 0 20'.repeat(4);
 const meter='M'+(x+58)+' 215h70v10m0 60v10H'+(x+58)+'V330';
 let s=crossings.map(v=>crossing(x,v)).join('');
 if(chosen){
  if(has(id,'leadA identify primary primaryValue '+meterIds))s+=trace(wire,t,a);
  if(has(id,'primary primaryValue'))s+=trace(winding,t,a);
  if(has(id,'leadN primary primaryValue'))s+=trace(low,t,n);
  if(has(id,'secondary answer end'))s+=trace(secondary,t,b)+trace(meter,t,b);
 }
 s+=path(wire,a,5)+dot(x,y,a,8)+path(winding,a,5)+path(low,n,5)
  +line(x+26,210,x+26,300,frame,4)+line(x+32,210,x+32,300,frame,4)
  +path(secondary,b,5)+path(meter,b,5)+earth(x,330,n)+earth(x+58,330,n)
  +dot(x+128,255,b,33)+dot(x+128,255,ink,28)+text(x+128,265,'V'+k,b,27);
 if(k===3){
  s+=text(x-37,221,'A',a,31)+text(x-37,314,'N',n,31)
   +text(x+71,203,'a',b,26)+text(x+82,325,'n',b,26);
  if(equal||id==='leadA')s+=pulse(x,199,a,t,11);
  if(equal||id==='leadN')s+=pulse(x,312,n,t,11);
 }
 if(chosen&&has(id,'identify secondary summary quiz answer end '+meterIds)){
  s+=pulse(x+128,255,id==='quiz'?gold:b,t,27);
 }
 return s;
}

export function transformer(t,id){
 const all=!has(id,leftIds+' '+middleIds),focus=has(id,leftIds)?3:2;
 const selected=/^meter[123]$/.test(id)?Number(id.at(-1)):all?0:focus;
 const fault=!has(id,meterIds),equal=has(id,equalIds);
 const description=has(id,leftIds)?'שנאי המתח השמאלי':has(id,middleIds)?'שנאי המתח האמצעי':'שלושת שנאי המתח';
 let s=text(358,32,description,pale,29);
 for(const {x,y,c,k} of meters){
  const live=!selected||k===selected||k===3&&fault;
  const color=live?c:dim;
  s+=text(27,y+10,'L'+k,color,28)+line(58,y,679,y,color,5);
  if(k===3&&equal)s+=trace('M85 166H679V228L658 264H681L661 297V330',t,mint);
  if(k===selected&&has(id,'leadA identify '+meterIds))s+=trace('M58 '+y+'H'+x,t,color);
 }
 for(const item of meters){
  const chosen=!selected||item.k===selected;
  s+=instrument(t,id,item,chosen);
 }
 if(fault){
  s+=path('M679 166V228L658 264H681L661 297V330',pink,6)+earth(661,330,mint)
   +dot(679,166,pink,8);
  if(equal)s+=pulse(679,166,mint,t);
 }
 if(id==='end')return s+meters.map(({x,c,k})=>box(x-53,369,190,54,panel)
  +text(x+42,406,'V'+k+' = '+(k===3?'0':'110')+' V',c,28)).join('');
 return s+note(labels[id]||labels.summary,equal?mint:pale);
}

import {box,dim,dot,gold,line,mint,pale,path,pink,sky,text} from './board.mjs';

const ink='#0e2235',panel='#18374f',metal='#b1c6d9',pe='#9be880';
const has=(id,keys)=>keys.split(' ').includes(id);
const phases=[pink,gold,sky],loads=[635,548,461];
const faultIds='loop scope missing';
const earthIds='left right trace grounded nWire electrode separate tt definition figure which rules limitWhat limit local identify';
const cutA='cutA balance anchor fixed both still sameIn same';
const cutB='cutB ring identify question trip sense other noLeak resultB risk resultBcheck think next end';
const powerIds='perPhase sourceS powerSum kilo units';
const note=(s,c=pale)=>box(8,370,704,53,panel)+text(360,407,s,c,30);
const pulse=(x,y,c,t,r=14)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(r+2*Math.sin(4*t))+'" fill="none" stroke="'+c+'" stroke-width="4"/>';
const tip=(x,y,deg,c)=>'<g transform="translate('+x+' '+y+') rotate('+deg+')">'+path('M-10 -9L3 0L-10 9',c,6)+'</g>';
const moving=(d,t,c,back=false)=>path(d,c,9)+path(d,'white',4.5,
 'stroke-dasharray="5 40" stroke-dashoffset="'+((back?1:-1)*t*74%45)+'"');
const joint=(x,y,c)=>dot(x,y,c,8)+dot(x,y,ink,3);
const winding=y=>'M36 '+y+'H49'+'a9 12 0 0 1 18 0'.repeat(4);

// The four live conductors pass through the same core. The dots at A and B
// are the two possible break points in the question, upstream of the device.
function core(n,focus){
 const c=focus?gold:dim;
 return box(318,43,58,n-19,focus?'#483f32':'#173145',c,29)
  +(focus?box(296,3,102,35,panel,gold,8)+text(347,30,'IΔn',gold,28)
    +line(347,38,347,44,gold,3)+path('M302 38V'+n,gold,3,'stroke-dasharray="5 9"'):'');
}
function point(y,label,open,focus,t){
 const c=open?pink:focus?gold:metal;
 const top=label==='A';
 let s=text(236,top?47:y+35,label,c,31);
 if(open)s+=line(211,y,256,y+(top?30:-30),c,6);
 if(open||focus)s+=pulse(262,y,c,t,16);
 return s+joint(211,y,c)+joint(262,y,c);
}

// No conductor connects N to the enclosure. Leave a gap in the edge of
// the metal for each insulated wire. Only the example of a phase-to-case
// fault adds a path between L1 and the metal and a return through the soil.
function electrodes(id,t,ys,fault){
 const left=has(id,'left grounded'),right=has(id,'right electrode which limitWhat limit local');
 const lc=fault?pink:right||id==='nWire'?dim:sky;
 const rc=fault?pink:left||id==='nWire'?dim:pe;
 const [l,,,n]=ys;
 let s=box(7,385,706,42,'#333c3e','none',10)+path('M410 46H685V305H410',rc,5);
 for(const [i,y] of ys.entries())s+=line(410,i?ys[i-1]+14:46,410,y-14,rc,5);
 s+=line(410,n+14,410,305,rc,5)
   +line(36,n,36,388,lc,6)+line(685,305,685,388,rc,6);
 if(fault){
  // Separate moving dashes under the electrodes represent conduction in
  // soil, not a wire bonding the electrodes.
  s+=moving('M635 '+l+'h10l9 -12 8 24 9 -12H685V388',t,pink)
    +moving('M36 388V'+l,t,pink)
    +path('M685 394V407H36V394',pink,6,'stroke-dasharray="9 18" stroke-dashoffset="'+(-t*74%27)+'"')
    +tip(685,275,90,pale)+tip(475,407,180,pink)+tip(223,407,180,pink)+tip(36,249,-90,pale);
 }else{
  s+=text(360,415,'אדמה',metal,27);
  if(has(id,'tt definition figure rules which limitWhat limit local'))s+=text(360,363,'TT',mint,37);
  if(id==='identify')s+=text(360,363,'PE',pe,32)
   +path('M391 352H419V316H665',pe,3,'stroke-dasharray="6 7"')+tip(669,316,0,pe);
 }
 for(const [x,tx,c,name] of [[36,156,lc,'הארקת שיטה'],[685,561,rc,'הארקת יסוד']]){
  s+=box(x-12,321,24,46,ink,c,3)
   +path('M'+(x-24)+' 387h48m-39 10h30m-21 10h12',c,4)
   +text(tx,344,name,c,27)+text(tx,381,'0.5 Ω',c,28);
  if(c!==dim&&!fault)s+=pulse(x,344,c,t,27);
 }
 return s;
}

function caption(id,a,b,pick){
 if(has(id,powerIds))return box(8,370,704,53,panel)+phases.map((c,i)=>
  text(124+i*236,407,'L'+(i+1)+' → Z'+(i+1),i===pick?c:metal,31)).join('');
 if(has(id,'noLeak resultB resultBcheck delta'))return note('IΔ = 0',mint);
 if(id==='sense')return note('סוכמים את הזרמים בכיוון אחד דרך הטבעת',gold);
 if(id==='other')return note('דוגמה לכיווני הזרמים ברגע אחד');
 if(has(id,'ring hook'))return note('ארבעה מוליכים בתוך הטבעת',gold);
 if(id==='points')return box(8,370,704,53,panel)+text(218,407,'A → L1',gold,30)+text(502,407,'B → N',mint,30);
 if(has(id,'fixed anchor'))return note('מוליך האפס מחבר בין נקודות הכוכב',mint);
 if(has(id,'both still sameIn same'))return note('L2  →  Z2  →  N',gold);
 if(a)return note('נתק במופע הראשון בלבד',pink);
 if(b)return note('נתק במוליך האפס בלבד',pink);
 if(id==='star'||id==='order')return note('נקודה משותפת לשלושת העומסים',mint);
 if(id==='restore'||id==='summary')return note('כל ארבעת המוליכים מחוברים',mint);
 return note('כיווני ייחוס · האפס בחזרה לשנאי',mint);
}

export function starCircuit(t,id){
 const a=has(id,cutA),b=has(id,cutB),fault=has(id,faultIds),earth=fault||has(id,earthIds);
 const ring=has(id,'ring identify question trip sense other noLeak resultB resultBcheck answer return delta');
 const ys=earth?[70,122,174,268]:[70,136,202,323],n=ys[3];
 const select=has(id,powerIds)||id==='order',pick=select?Math.floor(t/1.9)%3:1;
 const focus2=has(id,'balance both still sameIn same');
 const joined=has(id,'nWire anchor fixed'),points=id==='points';
 const nc=b?dim:mint;
 let s=text(80,31,'שנאי',pale,29)+text(548,30,fault?'דוגמה לתקלה בגוף':'כוכב העומסים',fault?pink:pale,28)
  +core(n,ring)+line(36,ys[0],36,n,metal,6);
 if(earth)s+=electrodes(id,t,ys,fault);
 // The return path through the neutral is continuous only when B is shut.
 s+=path(b?'M36 '+n+'H211M262 '+n+'H461':'M36 '+n+'H461',nc,5)
  +line(461,n,635,n,b?metal:nc,6);
 const markNeutral=joined||has(id,'unbalanced returnAmps return delta');
 if(markNeutral)s+=path('M36 '+n+'H635',mint,15,'opacity="'+(.20+.12*Math.sin(t*3))+'"');

 // With the neutral open, one possible instant has I1′ entering and I2′
 // and I3′ returning. This is distinct from the fixed reference directions
 // used for the phasors when all four conductors are connected.
 const split=has(id,'other noLeak resultB risk resultBcheck think next end');
 const forward=has(id,'intact unbalanced returnAmps summary review answer return delta');
 let front='';
 const legs=[];
 for(let i=0;i<3;i++){
  const x=loads[i],y=ys[i],open=a&&i===0;
  const highlight=focus2&&i===1||select&&i===pick;
  const c=open||fault&&i!==0||(select||focus2)&&!highlight?dim:phases[i];
  const wire=winding(y)+'H'+x;
  const active=forward||split||highlight||fault&&i===0;
  const back=split&&i>0;
  const copper=c===dim?dim:metal;
  s+=path(open?winding(y)+'H211M262 '+y+'H'+x:wire,copper,5)+line(x,y,x,n,copper,5);
  if(active){
   s+=moving(wire+(fault?'':'V'+n),t,c,back)
    +tip(285,y,back?180:0,pale);
   if(!fault)s+=tip(x,back?213:221,back?-90:90,pale);
  }
  const ztop=n-(earth?76:88),h=earth?48:55;
  front+=dot(36,y,metal,7)+text(161,y-13,'L'+(i+1),c,27)
   +box(x-32,ztop,64,h,highlight?'#3d4037':ink,c,6)
   +text(x,ztop+h/2+10,'Z'+(i+1),c,31);
  if(highlight)front+=box(x-39,ztop-7,78,h+14,'none',c,8);
  if(highlight&&focus2)front+=pulse(x,y,c,t)+dot(x,y,c,7)+pulse(x,n,c,t);
  if(id==='star')front+=pulse(x,n,mint,t-i*.45);
  if(active)legs.push(i);
 }
 if(split){
  s+=moving('M635 '+n+'H461',t,mint)+tip(593,n,180,pale)+tip(506,n,180,pale)
   +moving('M36 '+ys[2]+'V'+ys[0],t,metal)+tip(36,100,-90,pale)+tip(36,169,-90,pale);
 }else if(!fault&&!b&&legs.length){
  const i=legs[0];
  s+=moving('M'+loads[i]+' '+n+'H36V'+ys[i],t,mint)
   +tip(285,n,180,pale)+tip(36,n-44,-90,pale);
 }
 for(const x of loads)front+=dot(x,n,b?metal:mint,8);
 front+=dot(36,n,nc,8)+text(160,n+35,'N',nc,29)
  +point(ys[0],'A',a,points||id==='restore',t)+point(n,'B',b,points||id==='summary',t);
 if(!earth){
  if(b||joined)front+=text(588,n+35,'N′',b?pink:mint,29);
  if(b)front+=pulse(548,n,pink,t,15);
  if(joined)front+=pulse(36,n,mint,t)+pulse(548,n,mint,t);
 }
 if(ring||id==='hook'){
  front+=box(318,43,58,n-19,'none',gold,29);
  if(ring)for(const y of ys)front+=path('M296 '+(y-6)+'l12 12m0 -12l-12 12',gold,4);
  const y=ys[Math.floor((t*1.85)%4)];
  front+=pulse(347,y,gold,t,16);
 }
 return s+front+(earth?'':caption(id,a,b,pick));
}

// 97162, Spring A 2025, Q7. A and N are on the middle primary (L2).
// The highlighted conductors mark potentials. Only phasors carry arrows.
import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,polar,sky,text,vec} from './board.mjs';

const ink='#0e2235',panel='#18374f',metal='#b9cee1',dash='stroke-dasharray="8 9"';
const on=(id,ids)=>ids.split(' ').includes(id);
const note=(label,c=pale)=>box(8,370,704,54,panel)+text(360,407,label,c,30);
const ring=(x,y,r,c,t)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(r+3*Math.sin(t*3.7))+'" fill="none" stroke="'+c+'" stroke-width="4"/>';
const glow=(d,c,t)=>path(d,c,18,'opacity="'+(.24+.12*Math.sin(3.7*t))+'"');
const ground=(x,c)=>path('M'+(x-19)+' 332h38m-32 10h26m-19 10h12',c,5);
const meters=[
 {k:3,x:77,y:160,c:pink},
 {k:2,x:286,y:108,c:gold},
 {k:1,x:479,y:56,c:sky}
];
const normal='meters meter1 meter2 meter3';
const middle='middle cross leadN earth';
const right='right primary secondary';
const left='ask answer equal';
const captions={
 meters:'כל מד מחובר למשני של שנאי המתח שלו',
 meter1:'L1   →   V1',meter2:'L2   →   V2',meter3:'L3   →   V3',
 panel:'סימן הברק מציין את מקום הקצר',
 middle:'A   ↔   L2',
 cross:'הגשר מציין חצייה ללא מגע',
 leadN:'ההדק התחתון של הראשוני מוארק',
 earth:'N   ↔   L3',
 right:'L1   →   V1',
 primary:'U₁ = 20 kV',
 secondary:'V1 = ?',
 ask:'V3 = ?',
 answer:'V3 = 0 V',
 equal:'שני קצות הראשוני בפוטנציאל האדמה',
 summary:'כל מד מציג מתח בצד המשני'
};

function instrument(t,id,{k,x,y,c},selected){
 const chosen=!selected||selected===k;
 const grounded=k===3&&on(id,'answer equal end');
 const top=chosen?(grounded?mint:c):dim,bottom=chosen?mint:dim;
 const low=chosen?sky:dim,frame=chosen?metal:dim;
 const pin='M'+x+' '+y;
 const crossings=[108,160].filter(v=>v>y);
 const wire=pin+crossings.map(v=>'V'+(v-12)+'a12 12 0 0 0 0 24').join('')+'V216';
 const primary='M'+x+' 216'+'a15 10 0 0 1 0 20'.repeat(4);
 const lower='M'+x+' 296V332';
 const secondary='M'+(x+57)+' 216'+'a15 10 0 0 0 0 20'.repeat(4);
 const meter='M'+(x+57)+' 216h70v10m0 60v10H'+(x+57)+'V332';
 // The gap at the bridge separates the vertical lead from the bus.
 let s=crossings.map(v=>dot(x-12,v,ink,9)).join('');
 if(chosen){
  if(on(id,'middle cross right primary '+normal)||grounded)s+=glow(wire,top,t);
  if(on(id,'leadN earth primary')||grounded)s+=glow(lower,bottom,t);
  if(id==='primary')s+=glow(primary,top,t);
  if(on(id,'secondary answer end summary'))s+=glow(secondary,low,t)+glow(meter,low,t);
 }
 s+=path(wire,top,5)+dot(x,y,top,8)+path(primary,top,5)+path(lower,bottom,5)
  +line(x+26,213,x+26,299,frame,4)+line(x+32,213,x+32,299,frame,4)
  +path(secondary,low,5)+path(meter,low,5)+ground(x,bottom)+ground(x+57,bottom)
  +dot(x+127,256,low,33)+dot(x+127,256,ink,28)+text(x+127,266,'V'+k,low,28);
 if(k===2){
  s+=text(x-32,222,'A',top,31)+text(x-32,320,'N',bottom,31)
   +text(x+67,204,'a',low,26)+text(x+89,325,'n',low,26);
  if(id==='middle')s+=ring(x,202,12,top,t);
  if(id==='cross')s+=ring(x-6,160,26,pale,t);
  if(on(id,'leadN earth'))s+=ring(x,313,12,bottom,t);
 }
 if(grounded&&id!=='end')s+=ring(x,202,12,mint,t)+ring(x,313,12,mint,t);
 if(chosen&&on(id,'meter1 meter2 meter3 right secondary ask answer summary'))
  s+=ring(x+127,256,40,id==='ask'?gold:low,t);
 return s;
}

function circuit(t,id){
 const fault=!on(id,normal),shorted=on(id,'earth answer equal end');
 const selected=/^meter[123]$/.test(id)?Number(id.at(-1)):on(id,middle)?2:on(id,right)?1:on(id,left)?3:0;
 const title=['שלושת שנאי המתח','שנאי המתח הימני','שנאי המתח האמצעי','שנאי המתח השמאלי'][selected];
 const link='V214L671 254H697L675 296V332';
 let s=text(360,31,title,pale,29);
 for(const {k,x,y,c} of meters){
  const active=!selected||selected===k||k===3&&fault;
  const color=active?c:dim;
  if(k===3&&shorted)s+=glow('M77 160H693'+link,mint,t);
  if(k===selected&&on(id,'middle cross right meter1 meter2 meter3'))s+=glow('M56 '+y+'H'+x,color,t);
  s+=text(26,y+10,'L'+k,color,29)+line(56,y,693,y,color,5);
 }
 for(const m of meters)s+=instrument(t,id,m,selected);
 if(fault){
  s+=path('M693 160'+link,pink,6)+dot(693,160,pink,8)+ground(675,mint);
  if(id==='panel'||shorted)s+=ring(693,160,20,shorted?mint:pink,t);
 }
 if(id==='end')return s+meters.map(({k,x,c})=>box(x-49,370,196,54,panel)
  +text(x+49,407,'V'+k+' = '+(k===3?'0':'110')+' V',c,28)).join('');
 return s+note(captions[id]||captions.summary,shorted||id==='leadN'?mint:pale);
}

// The difference starts at the tip of L3 and ends at the tip of L2.
// Translate it to the origin to see the two equal downward components.
function difference(t,id){
 const x=387,y=139,h=107,r=2*h/Math.sqrt(3),u=x-r/2;
 const shifted=on(id,'imaginary volts'),k=shifted?1:id==='real'?lerp(t,0,1.6):0;
 const X=u+(x-u)*k,Y=y-h+h*k;
 const axis=id==='real'?sky:dim;
 let s=line(55,y,632,y,axis,3)+line(x,10,x,359,dim,3)
  +text(669,150,'Re',pale,28)+text(423,36,'j',pale,28)
  +vec(x,y,r,0,dim,t)+text(559,121,'L1',sky,27)
  +vec(x,y,r,120,pink,t)+text(202,43,'L3 ∠120°',pink,31)
  +vec(x,y,r,-120,gold,t,.28)+text(194,258,'L2 ∠−120°',gold,31);
 if(id==='phasors')return s+note('מוצא משותף לשני מתחי המופע');
 s+=path('M'+u+' '+(y-h)+'V'+(y+h),mint,4,dash)
  +line(u,y-h,x,y-h,axis,4,dash)+line(u,y+h,x,y+h,axis,4,dash)
  +arrow(X,Y,X,Y+2*h,mint,id==='difference'?t:60,.6);
 if(id==='difference')return s+note('U₂₃ = U₂ − U₃',mint);
 if(id==='real')return s+ring(u,y,12,sky,t)+note('Re(U₂) = Re(U₃)',sky);
 s+=line(x-10,y+h,x+10,y+h,pale,5)
  +text(489,y+65,'−j10 kV',pink,29)+text(489,y+h+65,'−j10 kV',gold,29);
 return s+note(id==='volts'?'U₂₃ = −j20,000 V     |U₂₃| = 20 kV':'שני הרכיבים פונים כלפי מטה',mint);
}

function gauge(t,id){
 const day=id==='day'||id==='before',jump=id==='jump';
 const c=day?mint:sky,n=110/Math.sqrt(3);
 const base=jump?n:0,limit=day?n:110;
 const position=base+(limit-base)*lerp(t,0,1.25);
 const x=360,y=318,r=214;
 let s=text(x,34,day?'שגרה · המד הימני':'קצר במופע השלישי · המד הימני',pale,30)
  +path('M146 318A214 214 0 0 1 574 318',metal,6);
 for(let v=0;v<=120;v+=10){
  const a=180-1.5*v,big=v%30===0;
  s+=line(...polar(x,y,r,a),...polar(x,y,r-(big?25:13),a),pale,big?5:3);
  if(big){
   const [u,w]=polar(x,y,r+38,a);
   s+=text(u,w+10,v,pale,28);
  }
 }
 if(jump)s+=line(x,y,...polar(x,y,197,180-1.5*n),mint,6,dash);
 if(id!=='day')s+=vec(x,y,182,180-position*1.5,c,60)+dot(x,y,c,13);
 return s+note(id==='day'?'V1 = ?':day?'V1 ≈ 63.51 V':'V1 = 110 V',c);
}

export function vt(t,id){
 if(on(id,'phasors difference real imaginary volts'))return difference(t,id);
 if(on(id,'day before reading jump'))return gauge(t,id);
 return circuit(t,id);
}

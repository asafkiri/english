import {arrow,box,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const muted='#9ab6ce',dim='#68869f',panel='#142e43';
const dash='stroke-dasharray="7 9"';
const stroke=(d,t,c,delay=0)=>path(d,c,7,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,delay,1.2))+'"');
const sub=(letter,index)=>letter+'<tspan baseline-shift="sub" font-size="22">'+index+'</tspan>';
const note=(s,c=mint)=>box(14,375,692,51,panel)+text(360,411,s,c,29);
const ring=(x,y,t,c,delay=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(15+6*lerp(t,delay,.45))+'" fill="none" stroke="'+c+'" stroke-width="4" opacity="'+lerp(t,delay,.45)+'"/>';

function load(x,y,angle,c){
 return '<g transform="translate('+x+' '+y+') rotate('+angle+')">'+box(-35,-13,70,26,panel,c,2)+'</g>';
}
function supply(x,y,c){
 return '<circle cx="'+x+'" cy="'+y+'" r="23" stroke="'+c+'" stroke-width="4" fill="'+panel+'"/>'
  +path('M'+(x-14)+' '+y+'q7-18 14 0t14 0',c,3);
}

// Figure 5. L2 crosses the drop down to B without any electrical contact.
// The source star has an earth connection at O. No neutral goes to the load.
function circuit(t,id){
 if(id==='parallel'||id==='balance')return parallel(t,id);
 const broken=['open','phaseLaw','paths','ref','live'].includes(id);
 const junction=['intro','junction','law','branch'].includes(id);
 const earth=id==='earth'||id==='ref',active=id==='paths'||id==='live';
 const gap=id==='open'?9+22*lerp(t,0,.48):broken?31:0,l=304-gap,r=304+gap;
 const hi=earth?gold:muted,base=broken?dim:pale;
 const left=junction?gold:active?mint:pale,right=junction||id==='data'?sky:active?mint:pale;
 const bottom=active?gold:pale;
 const a='M132 222H24V55H'+l,b='M'+r+' 55H502V148';
 const two='M132 222L209 105H484Q502 74 520 105H686V322H624';
 const three='M132 222L209 322H380';
 let g=path(a,pale,5)+path(b,base,5);
 if(id==='map'||id==='d'||id==='cut')g+=stroke(a,t,mint)+stroke(b,t,mint,1.15);
 g+=dot(502,90,'#091827',10)+path(two,pale,5)+path(three,pale,5);
 if(id==='map'||id==='d')g+=stroke(two,t,sky,.5)+stroke(three,t,gold,1);
 g+=path('M132 222V340M108 340H156M115 350H149M124 360H140',hi,5)
  +supply(75,222,pale)+supply(171,163,pale)+supply(171,272,pale)
  +dot(132,222,hi)+text(109,190,'O',hi,29)
  +text(56,309,earth?'E = 0 V':'E',hi,25)+dot(132,299,hi,6)
  +text(65,39,'L₁',pale,30)+text(241,145,'L₂',pale,30)+text(241,304,'L₃',pale,30)
  +text(304,28,'A',broken?pink:pale,28)+text(462,154,'B',active||broken?mint:pale,30);
 if(earth)g+=stroke('M132 222V339',t,gold)+ring(132,299,t,gold,.8);
 if(broken){
  g+=dot(l,55,pink,8)+dot(r,55,pink,8)
   +stroke('M293 44L315 66',t,pink,.36)+stroke('M315 44L293 66',t,pink,.61)
   +text(412,38,'I₁ = 0',pink,26);
 }else g+=dot(304,55,id==='cut'?mint:pale);
 if(id==='cut')g+=ring(304,55,t,mint)+ring(502,148,t,mint,.7);

 // The original drawing uses three identical impedances Z31, Z12, Z23.
 g+=line(380,322,502,148,left,5)+line(502,148,624,322,right,5)+line(624,322,380,322,bottom,5);
 if(active)g+=stroke('M624 322L502 148L380 322',t,mint)
  +stroke('M624 322H380',t,gold,1.25);
 g+=load(441,235,-55,left)+load(563,235,55,right)+load(502,322,0,bottom)
  +text(381,237,'Z₃₁',left,28)+text(621,237,'Z₁₂',right,28)+text(502,364,'Z₂₃',bottom,28)
  +text(379,360,'3',pale,27)+text(624,360,'2',pale,27)
  +dot(380,322,pale)+dot(624,322,pale)+dot(502,148,broken?mint:pale);
 if(active)g+=ring(502,148,t,mint,.5);
 if(junction){
  g+=arrow(355,55,460,55,mint,t,0,6)+text(407,39,'I₁',mint,28)
   +arrow(465,201,492,162,gold,t,.25,6)+text(417,192,'I₃₁',gold,27)
   +arrow(512,162,539,201,sky,t,.55,6)+text(587,192,'I₁₂',sky,27);
 }
 const labels={intro:'I₁₂ − I₃₁ = ?',junction:'כיווני ייחוס בצומת',branch:'|U₁₂| = |U₂₃| = |U₃₁| = 400 V',law:'I₁ + I₃₁ = I₁₂',
  map:'מקור בכוכב ועומס במשולש',data:'R = 5 Ω     ·     L = 33 mH',cut:'שתי הנקודות על אותו מוליך',earth:'נקודת הכוכב מחוברת לאדמה',
  phaseLaw:'מודדים את מתחי המופעים ביחס לנקודת הכוכב',open:'הנתק במוליך הראשון בלבד',ref:'הארקת המקור נשארת מחוברת',paths:'שני מסלולים בין מופע 2 למופע 3',
  live:'גם לאחר הנתק קיים מתח ביחס לאדמה',d:'במצב התקין כל הקווים מחוברים'};
 return g+note(labels[id]||labels.map,id==='live'?pink:earth?gold:mint);
}

// Redraw the intact part of the load as two parallel paths between L2 and L3.
// The two arrows at B in the second view define positive currents leaving B.
function parallel(t,id){
 const law=id==='balance',bottom=law?dim:gold;
 let g=text(360,36,law?'חוק הזרמים בנקודה הצפה':'אותו עומס לאחר הנתק',pale,30)
  +path('M88 218V135H632V218',mint,5)+path('M88 218V296H632V218',bottom,5)
  +line(36,218,88,218,pale,5)+line(632,218,684,218,pale,5)
  +text(52,197,'L₃',pale,30)+text(668,197,'L₂',pale,30)
  +dot(88,218,pale)+dot(632,218,pale);
 if(!law)g+=stroke('M632 218V135H88V218',t,mint)+stroke('M632 218V296H88V218',t,gold,1.3);
 g+=load(201,135,0,mint)+load(519,135,0,mint)+load(360,296,0,bottom)
  +text(201,103,'Z₃₁',mint,31)+text(519,103,'Z₁₂',mint,31)+text(360,348,'Z₂₃',bottom,31)
  +dot(360,135,mint,10)+text(360,101,'B',mint,32)+ring(360,135,t,mint);
 if(law)g+=arrow(334,135,251,135,mint,t,.2,6)+arrow(386,135,469,135,mint,t,.65,6)
  +text(360,230,'I₁ = 0',pink,32);
 else g+=text(360,221,'Z₃₁ = Z₁₂',pale,33);
 return g+note(law?'מגדירים את שני זרמי הענף כיוצאים מהצומת':'הענף התחתון עוקף את נקודת האמצע');
}

// Polar phasors are referenced to phase 1. The dashed segment is a locus
// of voltages in the complex plane and is not an extra conductor.
function midpoint(t,id){
 const phase=id==='ph',parts=id==='coords',done=id==='center'||id==='order'||id==='eb',eb=id==='eb';
 const x=278,y=213,r=197,b=x-r/2,h=r*Math.sqrt(3)/2;
 const top=y-h,low=y+h;
 let g=line(25,y,435,y,dim,3)+line(x,20,x,408,dim,3)
  +text(400,197,'Re',muted,24)+text(x+32,42,'Im',muted,24)
  +arrow(x,y,b,top,sky,t,0,6)+arrow(x,y,b,low,gold,t,.4,6)
  +text(130,top+9,'V₃',sky,30)+text(130,low+9,'V₂',gold,30)
  +text(x+94,251,'E = O',pale,25);
 if(!phase){
  g+=line(b,top,b,low,muted,3,dash)+dot(b,y,mint,9*lerp(t,.65,.5))
   +text(b-40,y-15,'B',mint,30)+ring(b,y,t,mint,.6);
  if(parts||done)g+=text(91,119,'+j200',sky,28)+text(91,322,'−j200',gold,28);
  if(parts)g+=stroke('M'+b+' '+y+'V'+top,t,sky,.9)+stroke('M'+b+' '+y+'V'+low,t,gold,.9);
  if(done&&id!=='order')g+=eb?arrow(b,y,x-11,y,mint,t,1.1):arrow(x,y,b+25,y,mint,t,1.1);
 }else g+=path('M337 213A59 59 0 0 0 248.5 161.9',sky,3)+path('M337 213A59 59 0 0 1 248.5 264.1',gold,3)
   +text(338,138,'+120°',sky,26)+text(338,304,'−120°',gold,26);
 g+=dot(x,y,pale,7);
 const values=phase?['מתח מופעי','230.94 V','זוויות המופעים','±120°']:
  parts?['רכיב ממשי','−115.47 V','רכיב מדומה','±j200 V']:
  eb?['סדר החיסור',sub('V','E')+' − '+sub('V','B'),sub('U','EB'),'+115.47 V']:
  done?['הרכיב המדומה','0 V',sub('V','B'),'−115.47 V']:
  ['עכבות שוות','Z₁₂ = Z₃₁','נקודת האמצע','B'];
 for(let i=0;i<2;i++){
  const cy=36+184*i;
  g+=box(445,cy,261,164,panel)+text(575,cy+55,values[2*i],pale,28)
   +text(575,cy+119,values[2*i+1],i?mint:sky,32);
 }
 return g;
}

export const deltaNetwork={circuit,midpoint};

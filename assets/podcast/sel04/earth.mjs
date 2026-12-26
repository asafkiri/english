// One TT installation throughout. The winding, both electrodes and the
// machine keep their positions while the camera visits the insulation defect.
import {B,C,G,O,P,PB,S,W,arrow,box,dot,flow,label,line,path,ramp,wave} from '../busbars/ink.mjs';
const copper='#b55f2e',gold='#ffca70',steel='#97b0c0';
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const ghost=(s,f)=>'<g opacity="'+f+'">'+s+'</g>';
function winding(x,y,sign) {
  return 'M'+x+' '+y+'v12'+many(5,()=>'c'+(sign*23)+' 0 '+(sign*23)+' 20 0 20')+'v12';
}
function closeUp(t,f){
  const z=ramp(t,.12,.74)*(1-ramp(t,3.45,.77));
  if(z<=0)return '';
  const y=25-52*f;
  const steelSide=box(-82,-51,164,20,'#c3d0d8',3,S,2)+line(-76,-47,76,-47,W,3);
  const wire='M-94 24 Q-43 24 -21 '+(y+4)+'Q0 '+(y-4)+' 21 '+(y+4)+'Q43 24 94 24';
  const insulation='M-94 24 Q-43 24 -21 '+(y+4)+'M21 '+(y+4)+'Q43 24 94 24';
  const title=f>.92?'מגע במתכת':'בידוד פגום';
  return ghost(path('M213 75L469 75M490 90L336 262',S,2),z)+
    '<g transform="translate('+(484-217*z)+' '+(72+100*z)+') scale('+z+')">'+
    dot(0,0,123,W,S,4)+dot(0,0,116,P)+steelSide+
    path(wire,copper,10)+path(wire,gold,3)+path(insulation,C,25)+path(insulation,S,16)+
    dot(0,y,14+4*wave(t,1.7),'none',O,3)+
    label(0,-65,'מעטפת מתכת',24,C)+label(0,80,title,25,O)+'</g>';
}
function trace(d,p,t){
  if(!p)return '';
  return '<path d="'+d+'" pathLength="1" stroke="'+O+'" stroke-width="8" stroke-linecap="round" fill="none" stroke-dasharray="'+p+' 2"/>'+
    (p===1?flow(d,t,'#ffe4a5',4,70):'');
}
export function tt4(t,mode){
  const live=mode!=='tt',fault=mode==='fault',earth=mode==='earth';
  const touch=fault?ramp(t,1.18,1.57):+earth;
  const pe=fault?ramp(t,4.13,2.37):+earth;
  const soil=earth?ramp(t,.03,2.73):0;
  const back=earth?ramp(t,2.76,1.39):0;
  const bend=110-42*touch;
  const lineIn='M117 95H418Q451 95 484 '+bend;
  const rim='M484 68H596Q623 68 623 95V224H643V341';
  const ground='M643 341C553 381 218 381 117 341';
  const secondary=winding(117,95,-1);
  const returnPath='M117 341V219v-12'+many(5,()=>'c-23 0 -23 -20 0 -20')+'v-12';
  const sourceSide=box(18,65,119,186,PB,15,steel)+
    path('M42 95H27M42 219H27',S,5)+path(winding(42,95,1),copper,7)+
    path('M73 86V226M84 86V226',S,6)+path(secondary,B,7)+
    label(80,43,'שנאי',28,B);
  const cover=box(394,68,229,156,'#cddde7',20,S,7)+
    box(406,82,200,129,W,15,steel,2)+
    path('M394 83v25M394 202v22',W,10)+
    many(5,i=>line(558,115+i*15,593,115+i*15,steel,6))+
    box(423,221,42,12,S,4)+box(556,221,42,12,S,4)+
    box(420,234,49,8,C,3)+box(553,234,49,8,C,3)+
    label(510,43,'מעטפת המנוע',28,C);
  const neutral='M117 219H373V198H484V181';
  let s=box(0,290,720,120,'#f2e5d5',0)+line(0,290,720,290,'#b69068',3)+
    many(42,i=>line(13+(i*103)%685,299+(i*37)%88,19+(i*103)%685,303+(i*37)%88,'#d7bea1',2.5))+
    sourceSide+cover+path(neutral,B,5)+
    path(lineIn,C,7)+path('M484 '+bend+'V125',C,6)+
    dot(484,153,28,W,C,3)+label(484,162,'M',26,C)+
    label(217,81,'פאזה',25,C)+label(217,205,'אפס',25,B)+
    label(331,81,'L',25,C)+label(331,205,'N',25,B)+
    path('M117 219V341M623 224H643V341',G,7)+
    dot(117,95,6,C)+dot(117,219,7,B)+dot(623,224,7,G)+
    label(665,212,'PE',25,G);
  for (const [x,name,dx,delay] of [[643,'אלקטרודת המתקן',-123,0],[117,'הארקת השנאי',107,2.57]]){
    const focus=!live?ramp(t,delay,.8)*(1-ramp(t,delay+2,1)):0;
    s+=box(x-9,294,18,61,copper,3,C,2)+line(x-3,299,x-3,349,gold,4)+
      box(x-14,293,28,6,S,2)+ghost(label(x+dx,278,name,24,G),fault&&x===117?1-ramp(t,.05,.22)+ramp(t,4.17,.32):1)+
      line(x+Math.sign(dx)*17,279,x,297,S,2)+
      ghost(box(x-24,283,48,84,'none',9,G,4),focus);
  }
  if(live){
    s+=trace(lineIn,touch,t)+trace(rim,pe,t)+trace(ground,soil,t)+trace(returnPath,back,t);
    if(touch===1)s+=dot(484,68,8,O,W,2)+dot(484,68,14+3*wave(t,1.35),'none',O,3)+
      arrow(252,95,290,95,O,5,14);
    if(pe===1)s+=arrow(643,244,643,277,O,5,14);
    if(soil>.62)s+=arrow(422,370,346,370,O,5,14);
    if(back>.22)s+=arrow(117,286,117,245,O,5,14);
  }
  s+=label(364,328,earth?'החזרה דרך הקרקע':'שתי אלקטרודות נפרדות',26,earth?O:G);
  if(fault)s+=closeUp(t,touch);
  return s;
}

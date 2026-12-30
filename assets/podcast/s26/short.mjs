import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,bars,lens,highlight} from './board.mjs';
import rows from './times5.mjs?v=tie26b';
export {rows};
export const originalLines=new Set([0,4,8,11,14,16,47,56,72,79,84,91,107,112,115,119]);
export const sections=[[0,'פתיחה'],[173,'א׳'],[407,'ב׳'],[635,'ג׳'],[790,'ד׳'],[1043,'סיכום']];
export const sizes=[[670,982]];
// The scene IDs are stable across edits of the recording.
const closedAt=s=>s>=416&&(s<1006||s>=1021&&s!==1043);
const source=[96,668,105,43],diagram=[91,646,483,184],transformer=[192,651,99,176],
 lines=[286,658,175,78],tie=[427,680,43,46],fault=[521,698,46,46],feeders=[447,644,66,108],
 target=[293,739,113,39],reactance=[411,743,94,29],ratio=[232,77,159,24],
 voltage=[313,32,116,23],zero=[10,54,331,24],open=[384,54,137,24];
function region(s){
 if(s<39)return s===16?[111,106,457,470]:diagram;
 if(s<49)return source;
 if(s<67)return transformer;
 if(s<74)return voltage;
 if(s<81)return lines;
 if(s<86)return reactance;
 if(s<91)return tie;
 if(s<98)return feeders;
 if(s<111)return fault;
 if(s<139)return tie;
 if(s<173)return s<149?fault:voltage;
 if(s<185)return target;
 if(s<192)return open;
 if(s<237)return source;
 if(s<291)return transformer;
 if(s<313)return reactance;
 if(s<349||s===1043)return ratio;
 if(s<407)return target;
 if(s<463)return tie;
 if(s<506)return lines;
 if(s<539)return voltage;
 if(s<635)return fault;
 if(s<682||s>=719&&s<757)return tie;
 if(s<790||s===1068)return feeders;
 if(s<825)return zero;
 if(s<1006)return s>=869&&s<882?voltage:zero;
 if(s<1021)return open;
 return s===1054?fault:diagram;
}
export function marks(s){
 const upper=s===705,closed=closedAt(s);
 const question=s<407||s===1043?[231,845,418,31]:s<635||s===1054?[234,877,415,25]:
  s<790||s===1068?[28,904,623,43]:[180,948,475,28];
 const branches='M132 703H293V721H452'+(closed?'M293 703V685H452V721':'');
 const output=upper?'M452 685H554':'M452 721V738H550';
 const trace=s>=111&&s<1093?path(branches+output,'#00ad9988',7):'';
 return [[0,trace+highlight(region(s))+(s>=173&&s<1093?highlight(question):'')]];
}
function route(s,t){
 const closed=closedAt(s),upper=s===705,target=upper?123:307;
 const split=s>=668&&s<719;
 const label=upper?'תקלה חלופית במוצא העליון':s===694?'I CB1 = 0 kA':split?
  (s<682?'I A ≈ 13.035 kA':'I A ≈ 13.035 kA    ·    I CB2 ≈ 26.07 kA'):
  closed?'S + T + (L1 ∥ L2)':'S + T + L2';
 return text(360,43,closed?'המקשר סגור':'המקשר פתוח',gold)+
 path('M29 211H203M203 123V307M203 123H659M203 307H659M460 123V163M460 268V307',dim,8)+
 flow('M29 211H203',t,sky)+flow('M203 211V307H460',t,mint)+
 (closed?flow('M203 211V123H460',t,gold)+flow(upper?'M460 307V123':'M460 123V307',t,upper?mint:gold):line(460,268,505,172,sky))+
 flow('M460 '+target+'H659',t,sky)+text(413,222,'A',gold,36)+
 dot(98,211,'#183348',38)+text(98,221,'T')+text(105,156,split?'26.07 kA':'400 V',sky,25)+
 text(320,104,split?'13.035 kA':'L1',closed?gold:dim,29)+text(320,350,split?'13.035 kA':'L2',mint,29)+
 text(557,104,'CB1',upper?sky:dim)+text(557,350,'CB2',upper?dim:sky)+
 path('M681 '+(target-40)+'l-35 44h29l-34 39',pink,7)+text(666,target-55,upper?'K′':'K',pink)+
 text(360,403,label,pale,29);
}
function transformerData(s,t){
 const active=s>=261;
 let out=text(360,48,'שנאי בצד המתח הנמוך',pale,33)+box(94,80,532,78,'#183348',sky)
  +text(360,129,'400 V     ·     1,250 kVA',sky,34);
 for(const [x,name,digit,value,c,show,selected] of [
  [191,'גודל העכבה','6%','7.680 mΩ',gold,s>=258,!active],
  [529,'התנגדות','1%','1.280 mΩ',mint,s>=264,active]
 ]){
  out+=arrow(360,162,x,214,selected?c:dim,t,0,5)+box(x-143,222,286,178,'#183348',selected?c:dim)
   +text(x,266,name,c,30)+text(x,320,digit,c,39)+text(x,374,show?value:'?',pale,32);
 }
 return out;
}
// Use the same scale on both sides of the impedance triangle.
const trR=1.28,trX=Math.sqrt(7.68**2-trR**2),openX=.4+trX+3,openR=.3*openX,lineR=openR-trR;
const rk=trR+lineR/2,xk=trX+.4+1.5,zk=Math.hypot(rk,xk),phi=Math.atan2(xk,rk);
const ik=1.1*400/(Math.sqrt(3)*zk),peak=Math.SQRT2*ik,shockFactor=1.5-(rk/xk-.2);
function table(s,t){
 if(s<407||s===1043){
  const active=s>=335,read=s>=341;
  let out=text(360,52,'ממקדם ההלם אל היחס',gold,35)+
   text(360,101,'שתי עמודות מהטבלה בעמ׳ 13',pale,28);
  for(const [i,name,low,high] of [[0,'R/X','0.20',read?'0.30':'?'],[1,'Ksh','1.50','1.40']]){
   const y=137+i*131,c=i?gold:mint,selected=i?active:read;
   out+=box(48,y,615,97,'#183348',dim)+line(223,y,223,y+97,dim,2)+line(446,y,446,y+97,dim,2)
    +(selected?box(447,y,216,97,'#253f52',c):'')+text(135,y+61,name,c,36)
    +text(334,y+61,low,pale,36)+text(552,y+61,high,selected?c:pale,40);
  }
  if(active)out+=arrow(420,317,479,317,gold,t);
  if(read)out+=arrow(553,278,553,225,mint,t);
  return out;
 }
 const k=(rk/xk-.2)/.1,x=172+k*391,y=131+k*143;
 const out=text(360,42,'מהיחס אל המקדם',gold)+path('M116 78V335H642',dim,4)+line(172,131,563,274,sky,6)+text(62,91,'Ksh',sky,26)+text(663,371,'R/X',sky,26)+
  text(66,139,'1.50')+text(66,281,'1.40')+text(172,373,'0.20',pale,29)+text(563,373,'0.30',pale,29);
 return out+arrow(x,329,x,y,mint,t)+arrow(x,y,121,y,mint,t,.6)+dot(x,y,gold)+
  text(417,97,s>=594?'Ksh ≈ '+shockFactor.toFixed(6):'Ksh = ?',mint,31)+text(x,382,(rk/xk).toFixed(6),mint,28);
}
function impedance(s,t){
 const tr=s<291,r=tr?trR:rk,x=tr?trX:xk;
 const u=113+26*r,v=344-26*x;
 const side=s>=851;
 const a=Math.atan2(x,r),dx=43*Math.cos(a),dy=43*Math.sin(a);
 let out=text(360,41,tr?'משולש העכבה של השנאי':side?'זווית העכבה במקשר סגור':'עכבת המסלול במקשר סגור',pale,31)+
  line(51,344,257,344,dim,3)+line(113,378,113,side?97:76,dim,3)+
  arrow(113,344,u,344,mint,t,0,5)+arrow(u,344,u,v,sky,t,.3,5)+arrow(113,344,u,v,gold,t,.6,5)+
  path('M'+(u-12)+' 344v-12h12',pale,2)+line(291,70,291,407,dim,2)+
  text(149,404,side?'R = '+r.toFixed(3)+' mΩ':'R',mint,26)+text(225,222,side?'מול':'X',sky,26)+
  text(u+23,v-9,'Z',gold,28);
 if(side)return out+path('M156 344 A43 43 0 0 0 '+(113+dx)+' '+(344-dy),gold,3)+
  text(134,326,'φ',gold,20)+text(103,82,'X = '+x.toFixed(3)+' mΩ',sky,23)+text(228,332,'ליד',mint,26)+
  text(509,99,'טנגנס = מול / ליד',pale,29)+text(509,156,'tan φ = X / R',gold,33)+
  text(509,211,'tan φ ≈ '+(x/r).toFixed(3),pale,30)+
  text(509,268,'φ = tan⁻¹('+x.toFixed(3)+' / '+r.toFixed(3)+')',gold,27)+
  text(509,330,'φ ≈ '+(a*180/Math.PI).toFixed(2)+'°',mint,36)+text(509,390,'SHIFT → TAN · DEG',pale,27);
 return out+text(505,119,'R = '+(tr?'1.280 mΩ':s>=466?rk.toFixed(6)+' mΩ':'?'),mint,31)
  +text(505,198,'X ≈ '+(s>=(tr?285:473)?x.toFixed(6)+' mΩ':'?'),sky,31)
  +text(505,277,'|Z| = '+(tr?'7.680 mΩ':s>=492?zk.toFixed(6)+' mΩ':'?'),gold,31)
  +text(505,356,tr?'שומרים את הערכים במחשבון':s>=495?'φ ≈ '+(phi*180/Math.PI).toFixed(3)+'°':'φ = ?',pale,28);
}
function waves(s,t){
 const tau=xk/(2*Math.PI*50*rk)*1000;
 const p=x=>peak*Math.sin(Math.PI*x/10-phi),d=x=>-p(0)*Math.exp(-x/tau),sum=x=>p(x)+d(x);
 const y=i=>250-i*3.55;
 const x=7*lerp(t,0,1.9),u=67+x*29;
 let out=path('M67 55V386M67 250H680',dim,3)+text(31,88,'kA',sky,24)+text(678,297,'ms',sky,24)
  +text(66,280,'0',sky,24)+text(357,280,'10',sky,24)+text(647,280,'20',sky,24)
  +line(u,55,u,383,sky,3,'stroke-dasharray="5 6"')+text(u,35,x.toFixed(1)+' ms',sky,27);
 for(const [fn,c,label,pos,on] of [[p,'#ffac56','מחזורי',142,s<845||s>=882&&s<904||s>=977],[d,mint,'דועך',358,s<840||s>=845&&s<882||s>=904],[sum,pale,'סכום',565,s<840||s>=977]]){
  out+=path(Array.from({length:211},(_,i)=>(i?'L':'M')+(67+i*2.9)+' '+y(fn(i/10))).join(''),on?c:'#37526b',on?5:2)
   +dot(u,y(fn(x)),on?c:dim,on?9:5)+text(pos,415,label,on?c:dim,27);
 }
 if(s>=989)return out+text(516,35,'i(7 ms) ≈ '+sum(7).toFixed(2)+' kA',pale,27);
 if(s>=969)return out+text(516,35,'iₐ(7 ms) ≈ '+d(7).toFixed(6)+' kA',mint,26);
 if(s>=897&&s<904)return out+text(516,35,'iₚ(7 ms) ≈ '+p(7).toFixed(6)+' kA','#ffac56',26);
 return out;
}
export function draw(s,t,images){
 if(s<111||s>=192&&s<237){
  const view=s===16?[102,96,476,492]:s===67?[0,0,670,106]:s>=192?[72,630,289,184]:[76,607,510,230];
  return lens(images[0],670,982,view,marks(s)[0][1]);
 }
 if(s>=237&&s<267)return transformerData(s,t);
 if(s>=313&&s<349||s>=565&&s<602||s===1043)return table(s,t);
 if(s>=267&&s<291||s>=463&&s<506||s>=851&&s<869)return impedance(s,t);
 if(s>=291&&s<313){
  const items=[['S','0.400 mΩ',.4,sky],['T','7.572582 mΩ',trX,gold],['L2','3 mΩ',3,mint]];
  if(s>=303)items.push(['Σ X',openX.toFixed(6)+' mΩ',openX,pale]);
  return bars(items,t,11);
 }
 if(s>=349&&s<407){
  const items=[['Σ R',s>=354?openR.toFixed(6)+' mΩ':'?',s>=354?openR:0,sky],['T','1.280 mΩ',trR,gold]];
  if(s>=362)items.push(['L2',s>=373?lineR.toFixed(6)+' mΩ':'?',s>=373?lineR:0,mint]);
  return bars(items,t,3.3);
 }
 if(s>=506&&s<539)return text(360,55,'חישוב זרם קצר יעיל מרבי',gold,31)+
   text(360,146,s===506?'1.1 × Un':'1.1 × 400 V',sky,36)+line(120,185,600,185,pale,5)+
   text(360,250,s>=527?'√3 × 9.74449 mΩ':'√3 × |Zₖ|',mint,35)+
   arrow(360,275,360,339,gold,t)+text(360,398,'Iₖ = ?',gold,32);
 if(s>=539&&s<550||s>=602&&s<635||s===1054){
  const values=[['Ik · RMS','26.07 kA',ik,sky]];
  if(s>=602)values.push(['√2 × Ik','36.87 kA',peak,mint]);
  if(s>=610)values.push(['Peak','53.78 kA',peak*shockFactor,gold]);
  return bars(values,t,54);
 }
 if(s>=719&&s<790||s===1068){
  const values=[['A · Ik','13.035 kA',ik/2,sky],['A',s>=749?'16 kA':'?',s>=749?16:0,mint],
   ['CB · Ik','26.07 kA',ik,sky],['CB1, CB2',s>=757?'36 kA':'?',s>=757?36:0,mint]];
  return bars(values,t,36);
 }
 if(s>=825&&s<1006||s>=1021&&s<1043||s===1079)return waves(s,t);
 return route(s,t);
}

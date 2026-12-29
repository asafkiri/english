// The timeline supplies elapsed seconds within a cue, including after a seek.
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,polar} from './board.mjs';

const ink='#0a1c2d', rail='#29475e', violet='#d0b6ff';
const dashed='stroke-dasharray="7 8"';
const label=(x,y,v,c=pale,size=28)=>text(x,y,v,c,size);
const title=v=>label(360,39,v,pale,31);
const reveal=(t,d,svg)=>'<g opacity="'+lerp(t,d,.35)+'">'+svg+'</g>';
const flag=(v,c=mint)=>box(38,354,644,62,'#112e43',c)+label(360,395,v,c,30);
const pole=(x,y,c,h=36)=>line(x,y,x,y-h,c,4)+dot(x,y-h,c,8);
const fromMetres=m=>62+1.98*m;
const groups=[sky,mint,gold];

function road(y,selected){
  let s=line(62,y,656,y,dim,4)+box(11,y-31,50,45,rail,sky)+label(36,y-1,'לוח',pale,24);
  for(let k=1;k<=20;k++){
    const c=selected(k),x=fromMetres(15*k);
    s+=pole(x,y,c||dim,c?45:23);
    if(c)s+=label(x+(k===10?-10:k===11?10:0),y-64,k,c,26);
  }
  return s;
}

function fullLength(id,t){
  const compare=id==='passed-four'||id==='not-min';
  if(compare){
    const check=id==='not-min';
    let s=title('כל הפנסים בקצה הקו')+
      line(60,123,660,123,dim,5)+label(347,100,'300 m',pale)+
      box(15,95,61,56,rail,sky)+label(45,131,'לוח',pale,25)+
      line(76,123,76+584*lerp(t,0,1.3),123,sky,7)+pole(660,123,gold,45)+label(567,81,'20 × 100 W',gold,25);
    const x=190,ratio=139,limit=x+2*ratio;
    for(const [y,size,pct,c] of [[213,2.5,2.59,pink],[296,4,1.62,mint]]){
      const k=lerp(t,y===213?0:.3,1.15);
      s+=label(93,y+9,size+' mm²',c)+box(x,y-14,375,28,rail)+box(x,y-14,pct*ratio*k,28,c)+label(633,y+10,pct+'%',c,29);
    }
    return s+line(limit,184,limit,325,gold,3,dashed)+label(limit,175,'2%',gold,25)+
      flag(check?'האם אפשר להסתפק בחתך קטן יותר?':'חתך של 4 ממ״ר עומד גם בהחמרה',check?gold:mint);
  }
  const first=id==='first-lamp';
  let s=title('הזרם לכל פנס עובר עד נקודת החיבור שלו');
  for(const [y,k,c] of [[148,20,sky],[284,1,mint]]){
    const x=fromMetres(15*k);
    s+=road(y,n=>n===k&&c)+line(62,y,62+(x-62)*lerp(t,k===1 ? .2 : 0,1.3),y,c,8)+
      label(363,y+40,15*k+' m',c,29);
  }
  return s+flag(first?'לפנס 1 רק 15 מטר מתוך 300':'אותו זרם לפנס, מרחק שונה',gold);
}

function twoLamps(id,t){
  if(id==='pairs'){
    let s=title('עשרים פנסים בעשרה זוגות')+road(274,()=>null);
    for(let j=1;j<=10;j++){
      const a=fromMetres(15*j),b=fromMetres(15*(21-j)),h=18+22*(10-j);
      const d='M'+a+' 251 Q'+(a+(b-a)/2)+' '+(251-h*1.64)+' '+b+' 251';
      const c=[mint,sky,gold,violet][(j-1)%4];
      s+=reveal(t,(j-1)*.19,path(d,c,3)+dot(a,251,c,8)+dot(b,251,c,8));
    }
    return s+label(fromMetres(15),316,'1',mint)+label(fromMetres(300),316,'20',mint)+flag('מתחילים משני הקצוות ומתקרבים למרכז');
  }
  const middle=id==='pair10',second=id==='pair2'||id==='sum2';
  const n=middle?10:second?2:1, m=21-n;
  const solved=id==='sum1'||id==='sum2'||middle;
  const showB=id==='pair1'?2.65:middle ? .85 : 0;
  const sumTime=id==='sum2'?2.55:middle?3.25:0;
  let s=title('המרחק מהלוח לכל פנס בזוג')+road(151,k=>k===n?mint:k===m?sky:null);
  // The two lengths are laid end to end below the road, on a common 315 m scale.
  const x=59,w=602,cut=w*n/21;
  for(const [i,c,k] of [[0,mint,n],[1,sky,m]]){
    const y=i?195:170;
    const f=lerp(t,i?showB:0,1.25);
    s+=line(62,y,62+(fromMetres(k*15)-62)*f,y,c,6);
    s+=reveal(t,i?showB:0,label(i?519:201,252,'פנס '+k,c,26)+label(i?519:201,291,k*15+' m',c,32));
  }
  s+=box(x,313,w,20,rail)+box(x,313,cut*lerp(t,0,1.2),20,mint,'none',3)+
    box(x+cut,313,(w-cut)*lerp(t,showB,1.2),20,sky,'none',3);
  return s+(solved?reveal(t,sumTime,flag(n*15+' + '+m*15+' = 315 m',gold)):flag('מה סכום שני המרחקים?',gold));
}

function ratio(id,t){
  const full=id==='pair-end',result=id==='ratio-value';
  let s=title('אותם שני פנסים בשתי פריסות');
  for(const [y,a,b,name] of [[110,300,300,'שניהם בקצה'],[234,15,300,'פנס ראשון ופנס אחרון']]){
    const start=y===110?0:.45, x=48, mul=1.02;
    s+=label(360,y-19,name,pale,27)+box(x,y,600*mul,25,rail)+
      box(x,y,a*mul*lerp(t,start,.8),25,mint,'none',4)+
      box(x+a*mul,y,b*mul*lerp(t,start+.6,.8),25,sky,'none',4)+
      label(360,y+66,a+' + '+b+' = '+(a+b)+' m',y===110?sky:mint,30);
  }
  return s+flag(full?'בהחמרה שני הפנסים במרחק 300 מטר':result?'315 / 600 = 0.525':'לכל עשרת הזוגות אותו יחס',gold);
}

function dropCheck(id,t){
  const small=id==='ratio-15'||id==='drop-15',both=id==='save';
  const old=small?4.31:2.59,actual=small?2.26:1.36;
  const pending=id==='ratio-15'||id==='ratio-25';
  const progress=id==='drop-15'?lerp(t,.25,2.2):id==='apply-25'?lerp(t,0,3.3):
    id==='choose'||both?1:0;
  const reveal=progress===1&&id!=='apply-25';
  const x=45,w=620/4.6,lim=x+w*2,accent=small?pink:mint;
  let s=title(both?'מפל המתח בפריסה שבשאלה':'חתך של '+(small?'1.5':'2.5')+' ממ״ר');
  const rows=both?[[1.5,2.26,pink],[2.5,1.36,mint]]:[['כל הפנסים בקצה',old,sky],['פנסים לאורך הכביש',old+(actual-old)*progress,!reveal?gold:accent]];
  rows.forEach(([name,amount,c],j)=>{
    const y=133+125*j;
    s+=label(184,y-27,both?name+' mm²':name,pale,26)+
      label(609,y-27,j&&!both&&!reveal?'× 0.525':amount.toFixed(2)+'%',c,30)+
      box(x,y,620,34,rail)+box(x,y,amount*w*(j&&pending?0:pending?lerp(t,0,.95):1),34,c);
  });
  s+=line(lim,119,lim,309,gold,3,dashed)+label(lim,339,'2%',gold,26);
  return s+flag(both?'חתך של 2.5 ממ״ר עומד בדרישה':!reveal?'מכפילים ביחס שבין המרחקים':small?'המפל עדיין גדול מ־2%':'המפל קטן מ־2%',!reveal?sky:accent);
}

const counts=[7,7,6];
const distances=[1050,1155,945];
function byPhase(id,t){
  const countsOnly=id==='unbalanced'||id==='phase-data';
  const active=['l1','l2','l3'].indexOf(id),last=id==='lamp20';
  let s=title(countsOnly?'לאיזו פאזה מחובר כל פנס?':'סכום המרחקים בכל פאזה');
  counts.forEach((count,j)=>{
    const y=105+85*j, c=groups[j],highlight=last?j===1:active===j;
    if(highlight)s+=box(15,y-34,690,68,'#132c42',c);
    s+=label(54,y+9,'L'+(j+1),c,29)+line(95,y,547,y,dim,4);
    for(let k=0;k<count;k++){
      const num=j+1+3*k, x=101+(num-1)*23.3;
      const lit=highlight&&lerp(t,k*.19,.3)>0;
      if(lit)s+=line(95,y,x,y,c,4);
    }
    for(let k=0;k<count;k++){
      const num=j+1+3*k,x=101+(num-1)*23.3;
      if(last&&num===20)s+=dot(x,y,gold,29+2*Math.sin(t*4));
      const color=active!==-1&&j>active||last&&j!==1?dim:c;
      s+=reveal(t,countsOnly ? .075*num : 0,dot(x,y,color,22)+label(x,y+8,num,ink,24));
    }
    const value=countsOnly?count:(last||j<=active?distances[j]+' m':'?');
    s+=label(636,y+9,value,c,26);
  });
  if(id==='phase-data')return s+line(36,334,684,334,violet,5)+label(64,380,'N',violet,30)+label(396,380,'חתך זהה למוליכי הפאזות',violet,27);
  if(active!==-1){
    const list=Array.from({length:counts[active]},(_,j)=>(1+active+j*3)*15);
    return s+flag(list.join(' + ')+' m',groups[active]);
  }
  return s+flag(last?'פנס 20 מחובר לפאזה השנייה ולאפס':countsOnly?'שבעה, שבעה ושישה פנסים':'כל מרחק נמדד מהלוח עד לפנס');
}

const phi=Math.acos(.92)*180/Math.PI;
const angles=[120-phi,-phi,-120-phi];
const lengths=distances.map(m=>100/(400/Math.sqrt(3)*.92)*m/(58*2.5));
const projections=lengths.map((v,i)=>v*Math.cos(angles[i]*Math.PI/180));
function vectors(id,t){
  const angle=id==='angle'||id==='angle-val';
  const parts=id==='components'||id==='neutral',result=id==='neutral';
  const x=175,y=212,scale=43;
  let s=title(angle?'הזרם מפגר אחרי המתח':'היטל בכיוון המתח של פאזה 2')+
    line(36,y,355,y,dim,3,dashed)+label(329,y-15,'U₂',pale,25)+line(378,60,378,336,rail,2);
  angles.forEach((deg,j)=>{
    const c=groups[j],end=polar(x,y,scale*lengths[j],deg),delay=angle?0:.38*j;
    if(!angle||j===1){
      const v=angle?polar(x,y,scale*lengths[j],deg*(id==='angle'?lerp(t,.3,2.3):1)):end;
      s+=arrow(x,y,...v,c,angle&&id==='angle-val'?60:t,delay,6);
      if(!angle)s+=reveal(t,delay+.55,line(end[0],end[1],end[0],y,c,2,dashed)+dot(end[0],y,c,5));
      const lx=[102,329,39][j],ly=[85,310,325][j];
      s+=label(lx,ly,'L'+(j+1),c,25);
    }
    if(!angle){
      const val=parts?(projections[j]>0?'+':'−')+Math.abs(projections[j]).toFixed(3)+' V':deg.toFixed(2)+'°';
      const py=104+86*j;
      s+=label(424,py,'L'+(j+1),c,25)+label(571,py,val,c,28);
      if(parts){
        const x0=546,x1=x0+39*projections[j]*lerp(t,j*.55,.95);
        s+=line(429,py+25,688,py+25,rail,4)+line(x0,py+25,x1,py+25,c,10)+line(x0,py+15,x0,py+35,pale,2);
      }
    }
  });
  s+=dot(x,y,pale,5);
  if(angle){
    const a=polar(x,y,86,-phi);
    s+=path('M261 212 A86 86 0 0 1 '+a.join(' '),gold,3)+label(291,237,'φ',gold,25)+label(540,102,'DEG',gold,27);
    ['SHIFT','cos','0.92'].forEach((v,i)=>{
      const on=lerp(t,.75+i*.9,.25)>0||id==='angle-val',c=on?mint:dim;
      s+=box(436,123+68*i,209,54,rail,c)+label(541,159+i*68,v,c,28);
    });
    return s+flag(id==='angle-val'?'φ ≈ 23.07°':'cos φ = 0.92',gold);
  }
  return s+flag(result?'ΔUₙ ≈ 0.586 V':parts?'מחברים את שלושת ההיטלים':'מקרינים על הציר האופקי',violet);
}

function lastDrop(id,t){
  const sum=id!=='phase-v',ref=id==='reference20'||id==='phase-percent',pct=id==='phase-percent';
  const x=56,w=127,threshold=400/Math.sqrt(3)*.02;
  const k=lerp(t,0,1.4);
  let s=title('פנס 20 בין פאזה 2 לאפס')+
    line(95,99,553,99,mint,6)+line(95,190,553,190,violet,6)+
    label(46,108,'L2',mint,30)+label(46,199,'N',violet,30)+
    line(553,99,553,190,pale,4)+dot(553,144.5,gold,30)+
    path('M536 128 L570 161 M536 161 L570 128',ink,5)+label(634,155,'20',gold,32)+
    label(296,83,'3.449 V',mint,28)+label(296,227,'0.586 V',violet,28)+
    box(x,268,610,34,rail)+box(x,268,3.449*w*(sum?1:k),34,mint,'none',4)+
    box(x+3.449*w,268,.586*w*(sum?1:lerp(t,1.4,1)),34,violet,'none',4);
  if(pct)s+=line(x+w*threshold,248,x+w*threshold,316,gold,4,dashed)+label(644,339,'2%',gold,25);
  return s+flag(pct?'1.75%  &lt;  2%':ref?'4.035 V  /  230.94 V':sum?'3.449 V + 0.586 V = 4.035 V':'מחברים את שתי התרומות',sum?mint:pale);
}

export function pairScene(id,t){
  if(['passed-four','not-min','distance','first-lamp'].includes(id))return fullLength(id,t);
  if(['pairs','pair1','sum1','pair2','sum2','pair10'].includes(id))return twoLamps(id,t);
  if(['pair-end','ratio','ratio-value'].includes(id))return ratio(id,t);
  if(['ratio-15','drop-15','ratio-25','apply-25','choose','save'].includes(id))return dropCheck(id,t);
  if(['unbalanced','phase-data','phase-dist','l1','l2','l3','lamp20'].includes(id))return byPhase(id,t);
  if(['angle','angle-val','projection','components','neutral'].includes(id))return vectors(id,t);
  if(['phase-v','voltage20','reference20','phase-percent'].includes(id))return lastDrop(id,t);
  return '';
}

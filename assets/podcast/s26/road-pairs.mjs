// The timeline supplies elapsed seconds within a cue, including after a seek.
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,polar} from './board.mjs';

const ink='#0a1c2d', rail='#29475e', violet='#d0b6ff';
const dashed='stroke-dasharray="7 8"';
const label=(x,y,v,c=pale,size=28)=>text(x,y,v,c,size);
const title=v=>label(360,39,v,pale,31);
const reveal=(t,d,svg)=>'<g opacity="'+lerp(t,d,.35)+'">'+svg+'</g>';
const flag=(v,c=mint)=>box(38,354,644,62,'#112e43',c)+label(360,395,v,c,30);
const groups=[sky,mint,gold];

// Every distance starts at the same switchboard. First zoom in on two
// spans, then zoom out to see the twenty equal loads on the whole line.
const order=['uniform','distributed','moments','sigma','each-lamp','distance1','distance2','distance20'];
function lineOfLamps(id,t){
  const stage=order.indexOf(id),wide=stage===0||stage===7;
  const end=wide?20:3,dx=wide?29:186,x0=90,y=181;
  const n=stage===5?1:stage===6?2:stage===7?Math.min(20,2+Math.floor(18*lerp(t,.15,2.9))):0;
  const showPower=stage>0&&stage<4;
  let s=title(stage===0?'חתך אחיד לאורך כל הקו':showPower?'ההספק שעובר בכל קטע':'הדרך מהלוח לפנס')+
    box(9,130,81,98,rail,sky)+label(49,189,'לוח',sky);
  for(let i=1;i<=end;i++){
    const x=x0+i*dx,selected=i===n;
    s+=line(x-dx,y,x,y,dim,7);
    if(showPower){
      const p=2100-100*i;
      s+=reveal(t,(i-1)*.36,line(x-dx,y,x,y,sky,12-i*1.5)+label(x-dx/2,y+51,p.toLocaleString('en-US')+' W',sky,27));
    }
    const c=selected?mint:wide&&i>n&&stage===7?dim:gold;
    s+=line(x,y,x,111,c,4)+dot(x,111,c,wide?8:14);
    if(selected)s+=dot(x,111,mint,wide?11:16);
    if(!wide||[1,5,10,15,20].includes(i))s+=label(x,79,i,c,26);
  }
  if(n){
    const X=x0+n*dx;
    s+=line(x0,y,x0+(X-x0)*lerp(t,0,wide?.35:1.05),y,mint,8)+
       line(x0,273,X,273,sky,4)+line(x0,254,x0,288,sky,4)+line(X,254,X,288,sky,4)+
       label((X+x0)/2,322,15*n+' m',mint,32);
    if(n===2)s+=label(x0+dx/2,234,'15 m',gold)+label(x0+dx*1.5,234,'15 m',gold);
    return s+flag(n===2?'15 + 15 = 30 m':n+' × 15 = '+15*n+' m');
  }
  if(showPower){
    if(stage===3)s+=line(x0,181,x0+372*lerp(t,0,1.1),181,mint,6)+line(462,181,462,111,mint,5);
    s+=label(360,302,stage===3?'100 × 15 + 100 × 15 = 100 × 30':'15 m     +     15 m     +     15 m',pale,30);
    return s+flag(stage===3?'תרומת הפנס השני בשני הקטעים':'אחרי כל פנס עוברים 100 ואט פחות');
  }
  if(!wide)for(let j=1;j<=3;j++)s+=reveal(t,j*.18,label(90+j*dx,234,'100 W',gold,29));
  else s+=line(90,273,90+580*lerp(t,0,1.7),273,mint,6)+label(380,325,'300 m',mint,30);
  return s+flag(wide?'רשת תלת־מופעית · 20 פנסים':'הספק פעיל זהה לכל הפנסים');
}

function distanceSum(id,t){
  const sum=id==='sum-distance',key=id==='sum-key';
  if(id==='common'||id==='sequence'){
    let s=title(id==='common'?'אותו הספק, מרחק אחר':'המרחק גדל בקפיצות של 15 מטר');
    [15,30,45,60].forEach((m,i)=>{
      const y=97+i*64;
      s+=label(90,y+9,'100 W',gold,28)+label(169,y+9,'×',pale,30)+
        box(203,y-9,m*5.6*lerp(t,i*.25,.6),18,sky,'none',5)+label(263+m*5.6,y+9,m+' m',sky);
    });
    return s+flag('100 × (15 + 30 + 45 + … + 300)');
  }
  let s=title('20 פנסים · 10 זוגות');
  [1,2,10].forEach((i,j)=>{
    const y=77+j*96,x=204,scale=1.48,k=lerp(t,j*.31,.7);
    const l=15*i,r=315-l;
    s+=label(101,y+20,'פנסים '+i+' ו־'+(21-i),pale,25)+
      box(x,y,315*scale,24,rail,'none',3)+box(x,y,k*l*scale,24,mint,'none',3)+
      box(x+(315-k*r)*scale,y,k*r*scale,24,sky,'none',3)+
      label(325,y+59,l+' m',mint,26)+label(426,y+59,'+',pale,27)+label(526,y+59,r+' m',sky,26);
  });
  return s+flag(sum?'10 × 315 = 3,150 m':key?'20 × (15 + 300) ÷ 2':id==='ends'?'15 + 300 = 315 m':'בכל זוג מחברים מרחק קרוב ורחוק');
}

function product(id,t){
  const result=id!=='multiply';
  let s=title('מחברים מרחקים וכופלים בהספק לפנס');
  for(let j=0;j<2;j++){
    const x=j?531:189,c=j?sky:gold;
    s+=box(x-126,80,252,104,rail,c)+label(x,118,j?'סכום המרחקים':'פנס אחד',pale,26)+label(x,161,j?'3,150 m':'100 W',c,33)+
      arrow(x,196,360+(j?65:-65),273,c,t,j*.1,5);
  }
  return s+label(360,143,'×',pale,40)+label(360,321,result?'315,000 W·m':'?',mint,37)+
    flag(id==='moment-slot'?'הסכום מחליף את הסיגמה בנוסחה':'ואט כפול מטר');
}

function percent(id,t){
  if(id==='reactive'||id==='allowed'){
    const k=lerp(t,0,1.35);
    return title('הגבול הכולל של מפל המתח')+label(360,103,'2%',gold,38)+
      box(63,136,594,62,rail)+box(63,136,594*k,62,mint)+
      label(360,179,'רכיב פעיל',ink,31)+line(360,210,360,253,dim,3)+
      label(360,294,'X₀ = 0',sky,36)+flag(id==='reactive'?'מזניחים את היגב הכבל':'2 − 0 = 2');
  }
  const wrong=id==='fraction'||id==='twice',done=id==='two',factor=done||id==='hundred';
  let s=title('שני אחוזים · שתי צורות כתיבה')+
    box(47,80,268,109,rail,gold)+label(181,119,'באחוזים',pale,25)+label(181,168,'2%',gold,39)+
    box(405,80,268,109,rail,wrong?pink:sky)+label(539,119,'כשבר עשרוני',pale,25)+label(539,168,'0.02',sky,39)+
    label(360,148,'=',pale,39);
  if(wrong){
    s+=arrow(539,198,539,243,pink,t,0,4)+label(539,296,'0.02',pink,34);
    if(id==='twice')s+=line(492,301,492+94*lerp(t,0,.62),265,pink,6);
  }
  if(factor)s+=arrow(181,198,181,242,mint,t,0,4)+label(181,293,done?'2':'?',mint,39)+label(500,287,'× 100',gold,38);
  return s+flag(done?'במכנה מציבים 2':factor?'מקדם האחוזים כבר נמצא במונה':id==='twice'?'המרה כפולה':'מה דורשת נוסחת החתך?',id==='twice'?pink:mint);
}

const keys=['substitute','rho','insert-sum','insert-two','insert-u','equals','fmin'];
function calculator(id,t){
  const phase=keys.indexOf(id);
  const values=['100','(1 ÷ 58)','315000','2','400²'];
  const ops=['','×','×','÷ (','×'];
  let s=title('הצבה במחשבון · שטח חתך אחיד')+
    box(28,67,664,246,'#0c2436',dim)+box(48,83,624,73,'#d6f7e6',mint);
  const display=['100','100 × (1 ÷ 58)','100 × (1 ÷ 58) × 315000','100 × (1 ÷ 58) × 315000 ÷ (2','100 × (1 ÷ 58) × 315000 ÷ (2 × 400²)','100 × (1 ÷ 58) × 315000 ÷ (2 × 400²)','1.697198276'];
  s+=label(360,131,display[phase],ink,phase===6?36:28);
  [95,218,376,488,579,649].forEach((x,i)=>{
    const w=[72,132,123,52,75,35][i],active=i===phase;
    const c=active?gold:i<phase?mint:dim;
    if(i>0&&i<5)s+=label(i===1?141:i===2?299:i===3?450:528,239,ops[i],pale,i===3?18:22);
    s+=box(x-w/2,195,w,69,active?'#513924':rail,c,7)+label(x,238,values[i]||'=',c,24);
    if(active)s+=dot(x,282+5*Math.sin(4*t),gold,6);
  });
  return s+flag(['מקדם האחוזים','התנגדות סגולית של נחושת','הספק כפול מרחק','פותחים סוגריים למכנה','סוגרים אחרי המתח בריבוע','בודקים את הסוגריים','A ≈ 1.6972 mm²'][phase]);
}

function conductor(id,t){
  const next=id==='round-up'||id==='choose',chosen=id==='choose';
  let s=title('השוואת שטחי חתך בנחושת');
  [1.5,1.697198,2.5].forEach((a,i)=>{
    const x=131+i*229,c=i===1?sky:i===2?mint:pink;
    if(i===2&&!next)return;
    const r=Math.sqrt(a)*52*lerp(t,i*.07,.55);
    s+=label(x,96,['קטן מדי','נדרש',chosen?'נבחר':'הבא בטבלה'][i],c,27)+
      dot(x,202,c,r+4)+dot(x,202,'#c68043',r)+dot(x,202,'#efb273',r*.84)+
      label(x,327,i===1?'1.6972 mm²':a+' mm²',c,28);
  });
  if(next)s+=arrow(451,202,493,202,mint,t,.35,5);
  return s+flag(chosen?'נבחר כבל נחושת בחתך 2.5 ממ״ר':'החתך התקני צריך להספיק למפל המותר');
}

function verify(id,t){
  const pct=id==='balanced-pct',volts=pct||id==='check-v';
  const value=volts?(pct?'1.36%':'5.431 V'):'?',c=volts?mint:sky;
  const k=volts?lerp(t,0,.9):0;
  const x=65+590*(5.431/8)*k;
  return title('בדיקת מפל מתח · קירוב מאוזן')+label(360,102,'2.5 mm²',gold,34)+
    box(65,193,590,41,rail)+box(65,193,x-65,41,c)+line(655,162,655,252,gold,4,dashed)+
    label(639,147,pct?'2%':'8 V',gold,32)+label(68,275,'0',pale,27)+
    label(360,303,value,c,39)+flag(id==='check-x'?'הרכיב ההיגבי מתאפס':pct?'עומד בגבול של 2%':'משווים למפל המותר בקו התלת־מופעי');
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

export function distanceScene(id,t){
  if(order.includes(id))return lineOfLamps(id,t);
  if(['common','sequence','twenty','ends','sum-key','sum-distance'].includes(id))return distanceSum(id,t);
  if(['multiply','power-distance','moment-slot'].includes(id))return product(id,t);
  if(['reactive','allowed','percent','fraction','twice','hundred','two'].includes(id))return percent(id,t);
  if(keys.includes(id))return calculator(id,t);
  if(['section','too-small','round-up','choose'].includes(id))return conductor(id,t);
  if(['check-volts','check-x','check-a','check-v','balanced-pct'].includes(id))return verify(id,t);
  if(['unbalanced','phase-data','phase-dist','l1','l2','l3','lamp20'].includes(id))return byPhase(id,t);
  if(['angle','angle-val','projection','components','neutral'].includes(id))return vectors(id,t);
  if(['phase-v','voltage20','reference20','phase-percent'].includes(id))return lastDrop(id,t);
  return '';
}

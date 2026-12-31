// Q5, parts ד–ה. Both alternatives start with the same intact delta, before compensation.
import {arrow, box, dim, dot, gold, lerp, line, mint, pale, path, pink, sky, text} from './board.mjs';

const R=5, L=.033, U=400, target=.95;
function load(f){
  const x=2*Math.PI*f*L, z=Math.hypot(R,x), pf=R/z, branch=U/z;
  const p=3*branch**2*R/1000, q=3*branch**2*x/1000;
  const residual=p*Math.tan(Math.acos(target)), qc=q-residual;
  return {f,x,z,pf,branch,i:Math.sqrt(3)*branch,p,q,residual,qc,
    micro:qc*1000/(3*2*Math.PI*f*U**2)*1e6};
}
const a=load(50), b=load(60);
const sub=s=>'<tspan baseline-shift="-24%" font-size="70%">'+s+'</tspan>';
const XL='X'+sub('L'), QC='Q'+sub('C');
const dash='stroke-dasharray="7 9"';
const fade=(t,d,content)=>'<g opacity="'+lerp(t,d,.45)+'">'+content+'</g>';

// A common 100 ms window makes the change in period visible without revealing the answers.
function change(t){
  let s=text(360,42,'U = 400 V     ·     R = 5 Ω     ·     L = 33 mH',pale,30);
  for(const [j,{f}] of [a,b].entries()){
    const y=134+152*j, c=j?gold:sky;
    s+=text(82,y+9,f+' Hz',c,30)+line(165,y,685,y,dim,2);
    let d='M165 '+y;
    const end=520*lerp(t,.5*j,2.5);
    for(let n=1;n<=end;n++)d+='L'+(165+n)+' '+(y-55*Math.sin(2*Math.PI*f*.1*n/520)).toFixed(2);
    s+=path(d,c,5);
  }
  return s+line(165,65,165,368,dim,2,dash)+line(685,65,685,368,dim,2,dash)
    +line(165,368,685,368,dim,2)+text(165,407,'0',pale,27)+text(685,407,'100 ms',pale,27,'end');
}

function impedance(t,id){
  const showZ=id!=='freq', showPF=id==='newpf';
  let s=text(360,40,'R = 5 Ω     ·     L = 33 mH',pale,30);
  for(const [j,m] of [a,b].entries()){
    const left=12+j*354, x=left+22, y=312, u=x+90;
    const height=18*(a.x+(m.x-a.x)*(showZ?1:lerp(t,.2,1.8)));
    const angle=Math.atan(height/90), c=j?gold:sky;
    s+=box(left,59,342,358,'#10293e',j?dim:'none')
      +text(left+232,103,m.f+' Hz',c,32)
      +line(x,y,u,y,mint,6)+text(x+45,348,'5 Ω',mint,28);
    if(j)s+=line(x,y,u,y-18*a.x,dim,3,dash)+line(u-8,y-18*a.x,u+8,y-18*a.x,dim,3);
    const trace=showZ&&j?lerp(t,0,1.35):1;
    s+=line(u,y,u,y-height,gold,6)+line(x,y,u,y-height,dim,3)
      +line(x,y,x+90*trace,y-height*trace,sky,6)
      +path('M'+(x+46)+' '+y+'A46 46 0 0 0 '+(x+46*Math.cos(angle))+' '+(y-46*Math.sin(angle)),pale,3)
      +text(x+64,y-31,'φ',pale,26)
      +text(left+232,155,XL,gold,27)+text(left+232,192,m.x.toFixed(4)+' Ω',gold,29)
      +text(left+232,248,'|Z|',sky,27)+text(left+232,285,!j||showZ?m.z.toFixed(4)+' Ω':'?',sky,29)
      +text(left+171,394,'cos φ = '+(!j||showPF?m.pf.toFixed(4):'?'),!j||!showPF?pale:pink,31);
  }
  return s;
}

// Each pair shares its own 50 Hz reference. Only the unchanged R–L load has a specified current.
function pair(t,y,title,ratio,labels,c){
  const width=264, end=width*(1+(ratio-1)*lerp(t,.35,1.45));
  return text(360,y,title,pale,29)
    +text(79,y+44,'50 Hz',sky,28)+text(79,y+89,'60 Hz',gold,28)
    +box(151,y+22,width,21,sky)+box(151,y+67,end,21,c)
    +line(151+width,y+13,151+width,y+98,pale,2,dash)
    +text(610,y+44,labels[0],sky,28)+text(610,y+89,labels[1],c,28);
}

function impact(t,id){
  const samePower=id==='constant'||id==='compare'||id==='loss', showCurrent=id==='current'||id==='grid';
  const s=text(171,43,'50 Hz   ·   '+a.pf.toFixed(4),sky,29)+arrow(319,33,393,33,pale,t,0,4)
    +text(544,43,'60 Hz   ·   '+b.pf.toFixed(4),gold,29)+text(360,84,'מקדם ההספק יורד',pink,29);
  const hypothetical=pair(t,133,'השוואה באותו הספק פעיל ובאותו מתח',a.pf/b.pf,['זרם ייחוס','הזרם גדל'],pink);
  const actual=y=>pair(t,y,'בעומס הנתון ובאותו מתח',b.i/a.i,
    showCurrent?[a.i.toFixed(2)+' A',b.i.toFixed(2)+' A']:['זרם ייחוס','הזרם קטן'],mint);
  const rule=line(35,244,685,244,dim,2);
  if(id==='grid')return s+hypothetical+rule+actual(284)+text(360,417,'חלקו של הזרם ההיגבי גדל בשני המצבים',gold,26);
  if(samePower)return s+hypothetical+rule+(id==='loss'
    ?pair(t-.8,296,'הפסדי הקו באותה התנגדות', (a.pf/b.pf)**2,['ייחוס','הפסד גדל'],pink)
    :text(360,301,'רק בהשוואה הזאת ההספק הפעיל קבוע',gold,28)
      +text(360,372,'P = const     ·     U = 400 V',pale,32));
  const z=pair(t,133,'עכבת הענף גדלה',b.z/a.z,[a.z.toFixed(4)+' Ω',b.z.toFixed(4)+' Ω'],gold);
  return s+z+rule+actual(284)+text(360,417,'גם ההספק הפעיל קטן',mint,27);
}

function frequency(t,id){
  if(id==='change')return change(t);
  if(['freq','newZ','newpf'].includes(id))return impedance(t,id);
  return impact(t,id);
}

// P and Q are total three-phase powers. The vertical reduction is the magnitude supplied locally.
function triangle(t,m,correct,id){
  const x=54, y=354, u=x+8*m.p, v=y-8*m.q, h=y-8*m.residual;
  const qTime=['reactive','watts','complex'].includes(id)?t:60;
  const pTime=['active','other','complex'].includes(id)?t:60;
  let s=line(x,y,u,y,dim,3)+line(u,y,u,v,dim,3)+line(x,y,u,v,dim,3)
    +arrow(x,y,u,y,mint,pTime)+arrow(u,y,u,v,sky,qTime,.4)+arrow(x,y,u,v,pale,id==='complex'?t:60,.9,5)
    +text(84,164,'S',pale,30)+text((x+u)/2,400,'P',mint,32)
    +text(u,v-19,correct?'Q₁':'Q',sky,28)
    +text(76,50,m.f+' Hz',pale,29);
  if(correct){
    const reduced=v+(h-v)*lerp(t,.3,1.15);
    s+=line(u,v,u+59,v,dim,2,dash)+line(u,h,u+65,h,dim,2,dash)
      +arrow(u+40,v,u+40,h,gold,t,.3)+text(u+79,(v+h)/2+8,QC,gold,30)
      +arrow(x,y,u,reduced,mint,60,0,5)+line(u,y,u,reduced,mint,6)
      +fade(t,1.42,text(u+41,h+36,'Q₂',mint,27));
    if(id==='target'||id==='ideal'){
      const arc=(r,q,c)=>{
        const angle=Math.atan(q/m.p);
        return path('M'+(x+r)+' '+y+'A'+r+' '+r+' 0 0 0 '+(x+r*Math.cos(angle))+' '+(y-r*Math.sin(angle)),c,3);
      };
      s+=fade(t,1.5,arc(55,m.q,sky)+text(129,296,'φ₁',sky,26)
        +arc(81,m.residual,mint)+text(167,344,'φ₂',mint,25));
    }
  }
  return s+dot(x,y,pale,6);
}

function cap(t,id){
  const m=['other','watts','second'].includes(id)?b:a;
  const done=id==='first'||id==='second', formula=id==='target'||id==='ideal';
  const correct=done||formula||id==='choice'||id==='local';
  const numeric=done||id==='choice', pOnly=id==='active'||id==='other';
  let s=triangle(t,m,correct,id);
  if(!correct){
    const symbolic=id==='complex'||id==='conjugate';
    return s+text(520,56,'לפני הפיצוי',pale,32)
      +text(520,115,symbolic?'S = P + jQ':'I'+sub('Δ')+' = '+m.branch.toFixed(4)+' A',pale,31)
      +box(338,148,364,112,'#10293e',pOnly?mint:'none')
      +text(520,189,'הספק פעיל',mint,28)
      +text(520,236,symbolic?'P':'P = '+m.p.toFixed(3)+' kW',mint,32)
      +box(338,278,364,112,'#10293e',!symbolic&&!pOnly?sky:'none')
      +text(520,319,'הספק היגבי',sky,28)
      +text(520,366,symbolic||pOnly?'Q':'Q = '+m.q.toFixed(3)+' kvar',sky,31);
  }
  if(id==='local')return s+text(523,53,'פיצוי מקומי',gold,32)
    +text(523,106,'ההספק הפעיל נשמר',mint,29)
    +text(523,161,'ההספק ההיגבי בעומס',sky,28)+text(523,199,'Q₁',sky,32)
    +text(523,254,'הקבלים מספקים חלק ממנו',gold,28)+text(523,291,QC,gold,32)
    +text(523,350,'הרשת מספקת את השאר',mint,28)+text(523,393,'Q₂',mint,32);
  return s+text(523,44,done?'הפיצוי הדרוש':formula?'הפרש הטנגנסים':'לאחר הפיצוי',gold,32)
    +text(523,94,numeric?'P = '+m.p.toFixed(3)+' kW':'cos φ₂ = 0.95',pale,29)
    +text(523,149,'העומס לפני הפיצוי',sky,28)
    +text(523,191,numeric?'Q₁ = '+m.q.toFixed(3)+' kvar':'Q₁ = P · tan φ₁',sky,31)
    +text(523,243,'מהרשת לאחר הפיצוי',mint,28)
    +text(523,285,numeric?'Q₂ = '+m.residual.toFixed(3)+' kvar':'Q₂ = P · tan φ₂',mint,31)
    +box(327,316,386,94,'#10293e',gold)
    +text(520,375,QC+' = '+(done?m.qc.toFixed(2)+' kvar':formula?'P · ( tan φ₁ − tan φ₂ )':'Q₁ − Q₂'),gold,formula?27:34);
}

function parentheses(t){
  return text(360,55,'אותו הספק פעיל בשני האיברים',pale,31)
    +box(260,90,399,94,'#10293e',gold)
    +text(147,149,QC+' = P ·',mint,38)+text(460,149,'( tan φ₁ − tan φ₂ )',gold,36)
    +arrow(190,175,208,275,mint,t,0,6)+arrow(190,175,514,275,mint,t,.55,6)
    +text(206,326,'P · tan φ₁',sky,36)+text(361,326,'−',pale,40)+text(514,326,'P · tan φ₂',mint,36)
    +text(206,387,'לפני הפיצוי',sky,28)+text(514,387,'אחרי הפיצוי',mint,28);
}

// Each plate pair is perpendicular to its branch. The three nodes are line terminals.
function capacitor(t,id){
  const m=id==='micro60'?b:a, result=id!=='deltaC';
  const nodes=[[191,78],[41,338],[341,338]];
  let s=text(191,44,'L₁',pale,30)+text(41,394,'L₃',pale,30)+text(341,394,'L₂',pale,30);
  for(const [j,[x,y]] of nodes.entries()){
    const [u,v]=nodes[(j+1)%3], angle=Math.atan2(v-y,u-x)*180/Math.PI, half=Math.hypot(u-x,v-y)/2;
    const reach=18+14*lerp(t,.5*j,.65);
    s+='<g transform="translate('+((x+u)/2)+' '+((y+v)/2)+') rotate('+angle+')">'
      +line(-half,0,-10,0,sky,5)+line(10,0,half,0,sky,5)
      +line(-10,-reach,-10,reach,gold,7)+line(10,-reach,10,reach,gold,7)+'</g>';
  }
  for(const [x,y] of nodes)s+=dot(x,y,pale,8);
  if(result)s+=text(191,410,m.f+' Hz',sky,29);
  return s+text(191,267,'400 V',mint,31)
    +text(533,54,'קבלים במשולש',pale,32)
    +text(533,110,'מתח על כל קבל',mint,28)
    +text(533,153,'U'+sub('ph')+' = 400 V',mint,32)
    +text(533,214,'הספק הסוללה כולה',sky,28)
    +text(533,258,result?QC+' ≈ '+(m.qc*1000).toFixed(1)+' var':QC,sky,29)
    +box(370,290,328,119,'#10293e',gold)
    +text(534,332,'קיבול לכל ענף',gold,28)
    +text(534,382,result?'C ≈ '+m.micro.toFixed(2)+' μF':'C = ?',gold,32);
}

export const frequencyArt={frequency,cap,parentheses,capacitor};

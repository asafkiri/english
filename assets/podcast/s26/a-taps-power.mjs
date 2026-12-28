import {mint,sky,gold,pale,dim,lerp,text,dot,path,line,box,arrow,flow} from './board.mjs';

const ink='#102c42';

function split(scene,t){
  const p=scene!=='complex',q=scene==='reactive-power';
  let out=text(360,48,'העומס בקצה הקו',pale,30)
    +text(144,131,'S₁ = (',pale,43)+text(250,131,'10',sky,46)
    +text(323,131,'+',pale,43)+text(395,131,'j3',mint,46)+text(531,131,') MVA',pale,43);
  for(const [i,x] of [250,395].entries()){
    const c=i?mint:sky,u=i?527:193,show=i?q:p;
    const k=lerp(scene==='complex'?t:60,0,1.05);
    out+=line(x-35,149,x-35+70*k,149,c,5)
      +arrow(x,164,u,237,c,p?60:t,0,5)
      +box(u-142,250,284,130,ink,c)
      +text(u,298,show?(i?'הספק היגבי':'הספק פעיל'):(i?'Q':'P'),c,30)
      +text(u,352,show?(i?'3 MVAr':'10 MW'):'?',pale,36);
  }
  if(p)out+=line(78,396,78+230*lerp(t,0,.9),396,sky,5);
  if(q)out+=line(412,396,412+230*lerp(t,0,.9),396,mint,5);
  return out;
}

// All three legs use the same scale, 45 board units for each MW or MVAr.
// Move the vertical vector without stretching it, then close the triangle.
function triangle(scene,t){
  const x=83,y=266,w=450,h=135,u=x+w,v=y-h;
  const axes=scene==='axes',build=scene==='triangle',hyp=scene==='hypotenuse';
  const cos=scene==='cos',sin=scene==='sin',angle=scene==='angle'||cos||sin;
  const shift=axes?0:build?lerp(t,2.52,1.14):1;
  const qx=x+w*shift,qy=y-h*(axes?lerp(t,1.2,1.05):1);
  const title=axes?'שני רכיבים מאונכים':build?'מזיזים את הצלע האנכית לקצה האופקית':
    hyp?'אורך היתר לפי פיתגורס':scene==='mva'?'גודל ההספק המדומה':
    cos?'צלע סמוכה חלקי היתר':sin?'צלע מול הזווית חלקי היתר':'זווית ההספק';
  let out=text(360,44,title,pale,30);
  if(axes||build){
    out+=path(`M${x} ${v}H${u}V${y}`,dim,3,'stroke-dasharray="6 9"');
  }else{
    out+=`<path d="M${x} ${y}H${u}V${v}Z" fill="#123349"/>`;
  }
  const pc=sin?dim:sky,qc=cos?dim:mint;
  out+=line(x,y,x+w*(axes?lerp(t,0,1.1):1),y,pc,cos?10:7)
    +line(qx,y,qx,qy,qc,sin?10:7)+dot(x,y,pale,6)+dot(u,y,pc,6)+dot(qx,qy,qc,7)
    +text((x+u)/2,309,'P = 10 MW',pc,30);
  if(axes||build){
    out+=text(qx+82,190,'Q = 3',mint,28)+text(qx+82,225,'MVAr',mint,25);
    if(shift===0||shift===1){
      const corner=shift===0?x:u;
      out+=path(`M${corner} ${y-21}h${shift===0?21:-21}v21`,pale,3);
    }
    return out+text(360,393,axes?'הספק פעיל והספק היגבי':'כל צלע שומרת על אורכה',pale,28);
  }
  const k=hyp?lerp(t,0,1.48):1;
  out+=path(`M${u} ${y-21}h-21v21`,pale,3)
    +text(619,190,'Q = 3',qc,28)+text(619,225,'MVAr',qc,25)
    +line(x,y,x+w*k,y-h*k,gold,7)+dot(x+w*k,y-h*k,gold,7)
    +text(278,132,hyp?'|S₁| = ?':'|S₁| = √109 MVA',gold,30);
  if(angle){
    const a=Math.atan2(h,w)*(scene==='angle'?lerp(t,0,1.25):1);
    const r=127;
    out+=path(`M${x+r} ${y} A${r} ${r} 0 0 0 ${x+r*Math.cos(a)} ${y-r*Math.sin(a)}`,pale,4)
      +text(250,249,'φ',pale,31);
    if(cos||sin){
      const f=lerp(t,0,1.15);
      out+=dot(cos?x+w*f:u,cos?y:y-h*f,pale,9);
    }
  }
  const caption=hyp?'|S₁|² = 10² + 3²':scene==='mva'?'|S₁| ≈ 10.44031 MVA':
    cos?'cos φ = 10 / √109':sin?'sin φ = 3 / √109':'φ ≈ 16.699°';
  if(scene==='mva'){
    out+=line(x,y,x+w*lerp(t,0,1.6),y-h*lerp(t,0,1.6),pale,3);
  }
  return out+text(360,391,caption,cos?sky:sin?mint:gold,34);
}

// One single-line feeder, with the meter on a phase of CD. The numeric
// current is intentionally left open until the later result cue.
function current(scene,t){
  const law=scene==='current-law',va=scene==='va',den=scene==='denominator';
  const top=law?'זרם הקו של הצרכן הראשון':va?'המרת ההספק המדומה':den?'מתח שלוב ומקדם תלת־מופעי':'מציבים את גודל ההספק';
  let out=text(360,45,top,pale,31)
    +text(64,101,'C',sky,32)+text(632,101,'D',gold,32)
    +flow('M64 142H309',t,sky)+flow('M411 142H632V167',t,gold)
    +arrow(632,167,632,188,gold,60,0,5)
    +line(64,119,64,166,sky,7)+dot(632,142,gold,8)
    +`<circle cx="360" cy="142" r="51" fill="${ink}" stroke="${mint}" stroke-width="5"/>`
    +text(360,155,'A',mint,37)+text(632,226,'S₁',gold,29)+text(360,238,'I = ?',mint,31);
  if(va||den){
    out+=text(165,314,den?'22 kV':'√109 MVA',gold,32)
      +arrow(281,302,399,302,gold,t,0,5)
      +text(340,286,den?'×10³':'×10⁶',gold,25)
      +text(548,314,den?'22,000 V':'√109 × 10⁶ VA',pale,31)
      +text(360,394,den?'( √3 × 22,000 )':'מגה פירושו מיליון',den?mint:pale,32);
  }else{
    out+=box(37,273,290,122,ink,law?sky:dim)+box(392,273,290,122,ink,gold)
      +text(182,318,'הספק פעיל',law?sky:dim,27)+text(537,318,'הספק מדומה',gold,27)
      +text(182,367,'10 MW',law?sky:dim,32)+text(537,367,'√109 MVA',gold,32);
  }
  return out;
}

export function power(scene,t){
  if(['complex','active','reactive-power'].includes(scene))return split(scene,t);
  if(['axes','triangle','hypotenuse','mva','angle','cos','sin'].includes(scene))return triangle(scene,t);
  if(['current-law','current','va','denominator'].includes(scene))return current(scene,t);
  return '';
}

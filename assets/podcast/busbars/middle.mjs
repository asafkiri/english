// One drawing per spoken beat. Absolute media time owns every position.
import {C,S,B,G,O,V,A,P,PB,PG,PO,W,box,line,path,dot,arrow,label,dim,bar,support,flow,ramp} from './ink.mjs';

const rd = x => Math.round(10*x)/10;
const fade = (u,s) => u<=0 ? '' : u>=1 ? s : '<g opacity="'+rd(u)+'">'+s+'</g>';
const tag = (x,y,w,s,c=G,bg=PG,z=26) => box(x-w/2,y-31,w,47,bg,11)+label(x,y+1,s,z,c);
const around = (x,y,s,q) => '<g transform="translate('+x+' '+y+') rotate('+rd(q)+')">'+s+'</g>';
const two = fn => fn(1)+fn(-1);
const sheet = (x,y,w) => line(x-w/2,y,x+w/2,y,S,2,'8 7');
const trail = (d,t,c,r=54) => t===60 ? '' : flow(d,t,c,5,r);
const beam = (x,X,y,z=24) => bar(x-34,y,X-x+68,z)+support(x,y+z)+support(X,y+z);
const vertical = (x,y,Y,s,c) => arrow(x,y,x,Y,c,2.5,12,true)+line(x-10,y,x+10,y,c,2)+line(x-10,Y,x+10,Y,c,2)+label(x-22,(y+Y)/2+8,s,29,c);
const bolt = (x,y) => dot(x,y,7,W,S,2.5);

function spans(s,t) {
  if (s==='shift') {
    const x=rd(360-106*ramp(t,.9,3.2));
    return label(360,51,'תמיכה פנימית נעה שמאלה',30,C)+beam(80,640,186)+support(x,210)+
      dim(80,x,150,'ℓ₁',G)+dim(x,640,150,'ℓ₂',B)+
      line(360,174,360,298,S,2,'7 6')+fade(ramp(t,.4,.7),arrow(351,89,253,89,O,5,15))+
      fade(ramp(t,3,1),tag(174,345,236,'מפתח מתקצר')+tag(517,345,242,'מפתח מתארך',B,PB));
  }
  const a=ramp(t,.7,3.5);
  return label(360,49,'בין שתי נקודות תמיכה',29,C)+beam(113,607,118)+
    dim(113,607,96,'ℓ',B)+line(113,210,113,308,S,2,'7 6')+line(607,210,607,308,S,2,'7 6')+
    box(86,316,54,55,'#8594a3',4)+box(580,316,54,55,'#8594a3',4)+
    path('M84 309H113 Q360 '+rd(309+102*a)+' 607 309H637',G,13)+arrow(360,243,360,rd(295+51*a),O,6,17)+
    label(155,263,'סרגל',26,G);
}

// The class artwork is kept intact. Crop a half only when that posture is described.
function ruler(s,t) {
  const image='<image x="0" y="0" width="1254" height="1254" href="content/power-systems/img/lesson-09/ruler.webp"/>';
  if (s==='rulerFlat'||s==='rulerEdge') {
    const flat=s==='rulerFlat', x=flat?584:697;
    const a=ramp(t,.5,flat?4:2.3);
    return '<svg x="51" y="13" width="618" height="309" viewBox="0 '+(flat?0:627)+' 1254 627" overflow="hidden">'+image+'</svg>'+
      sheet(360,flat?155:169,365)+
      (flat?arrow(397,160,397,rd(179+40*a),B,3.3,10,true):line(251,rd(160+9*a),468,rd(160+9*a),G,3.2))+
      tag(360,365,x-128,flat?'שוכב על הפאה הרחבה':'נשען על השפה הצרה',flat?B:G,flat?PB:PG,29);
  }
  if (s==='turn') {
    const q=ramp(t,5.8,2.4);
    return label(360,48,'מבט מהקצה',29,C)+arrow(360,71,360,126,O,6,18)+
      around(360,243,box(-94,-19,188,38,'#5cc3b4',4,G,3),90*q)+
      path('M466 243A106 106 0 0 1 360 349',S,2.8,'none','6 7')+arrow(406,339,366,349,S,3.5,14)+
      dot(360,243,5,C)+label(139,251,'90°',31,B)+label(360,387,'אותה לחיצה כלפי מטה',27,O);
  }
  const a=ramp(t,2.5,2.4);
  return '<svg x="14" y="14" width="382" height="382" viewBox="0 0 1254 1254">'+image+'</svg>'+
    box(403,45,293,135,PB)+box(403,230,293,135,PG)+
    label(550,95,'הפאה הרחבה',28,B)+label(550,146,'שקיעה גדולה',26,C)+
    label(550,280,'השפה הצרה',28,G)+label(550,332,'שקיעה קטנה',26,C)+
    line(415,177,rd(415+267*(1-a)),177,B,4)+line(415,362,rd(415+267*a),362,G,4);
}

function sections(s,t) {
  if (s==='switchForce') {
    const a=ramp(t,1,2.7), b=ramp(t,6,2.4);
    return label(360,55,'משווים את כיווני הכוח',28,C)+
      box(24,78,328,296,P)+box(368,78,328,296,P)+
      label(532,121,'סרגל',29,G)+label(188,121,'פס נחושת',29,A)+
      box(440,249,184,40,'#5cc3b4',4,G,3)+arrow(532,149,532,rd(184+54*a),O,6,16)+
      bar(209,152,40,154)+arrow(75,232,rd(128+70*b),232,O,6,16)+
      label(532,349,'מלמעלה',27,C)+label(188,349,'מהצד',27,C);
  }
  const bend=s==='neutral'||s==='axis'||s==='same';
  const marks=s==='squared'||s==='section'||s==='upright'||s==='flat'||s==='rigid';
  return two(sign=>{
    const stand=bend?sign<0:sign>0, active=s==='upright'?stand:s==='flat'?!stand:true;
    const x=360+sign*172, y=206, w=stand?42:170,h=stand?170:42;
    const a=ramp(t,bend&&s==='neutral'?0:sign>0?.1:1.25,1.7);
    let out=box(x-163,20,326,371,active?(stand?PB:PG):P);
    out+=label(x,65,bend?(stand?'על השפה':'על הפאה'):(stand?'פס מאונך':'פס מאוזן'),28,active?C:S);
    out+=bend?box(x-w/2,y-h/2,w,h,'#6dcfb9',4,G,3):bar(x-w/2,y-h/2,w,h);
    if (bend) {
      out+=arrow(x,78,x,rd(y-h/2-7-22*(1-a)),O,4.5,12);
      if (s==='same') out+=label(x,345,'אותו שטח חתך',26,G);
      else {
        out+=sheet(x,y,260);
        const d=(h/2-3)*a;
        out+=dot(x,y-d,6,V)+dot(x,y+d,6,V)+
          label(x,350,stand?'רחוק יותר מהציר':'קרוב יותר לציר',25,V);
      }
    } else {
      const L=x-w/2;
      out+=arrow(x-144,y,rd(L-7-26*(1-a)),y,O,5,13)+label(x-126,y-15,'F',25,O);
      out+=label(x,y-h/2-11,stand?'b':'h',28,B)+label(x+w/2+23,y+9,stand?'h':'b',28,S);
      if(marks&&active) {
        out+=line(L,y-h/2+2,L+rd(w*a),y-h/2+2,B,5);
        out+=tag(x,350,stand?209:246,s==='rigid'?(stand?'קטן יותר':'גדול יותר'):(stand?'b²':'h²'),B,W,29);
        if(s==='rigid') out+=label(x,314,'W',24,B);
      } else out+=fade(a,label(x,354,stand?'העובי בכיוון הכוח':'הצלע הארוכה בכיוון הכוח',24,S));
    }
    return out;
  });
}

function magnetic(s,t) {
  if(s==='puzzle'||s==='field') {
    const a=ramp(t,s==='puzzle'?2.4:0,2.2);
    const ring=s==='field';
    return label(360,47,ring?'מבט מהקצה • זרם אלינו':'שני פסים באותו לוח',29,C)+two(sign=>{
      const x=360+sign*159;
      if(!ring) return bar(x-23,80,46,221)+fade(a,arrow(x-sign*35,194,x-sign*rd(42+60*a),194,O,5,15));
      return [46,83,116].map((r,i)=>{
        const q=(t===60?0:t*.78)+i*.35,X=rd(x+r*Math.cos(q)),Y=rd(210-r*Math.sin(q));
        return fade(ramp(t,.45*i,.75),dot(x,210,r,'none',B,2)+arrow(X,Y,rd(X-16*Math.sin(q)),rd(Y-16*Math.cos(q)),B,3,10));
      }).join('')+dot(x,210,29,'#ffd6ab',A,3)+dot(x,210,7,C);
    })+label(360,375,ring?'כיוון השדה סביב כל מוליך':'מה מקור הכוח?',28,ring?B:O);
  }
  const ac=['ac','sign','reverse','product'].includes(s);
  const hold=['reverse','product'].includes(s);
  const cycle=hold?(s==='reverse'?Math.cos(Math.PI*ramp(t,2.9,2)): -1):ac?(t===60?1:Math.cos(t*Math.PI/2.7)):1;
  const m=Math.abs(cycle),opp=s==='repel';
  const wait=s==='order'?4.4:s==='pair'?2.2:0;
  const coeff=rd(90*m*m*ramp(t,wait,opp?.65:1.35));
  let result=label(360,50,opp?'זרמים מנוגדים':ac?'שני זרמים באותו מופע':'זרמים באותו כיוון',29,C);
  result+=two(sign=>{
    const x=360+sign*146,y=193;
    const dir=opp&&sign===1?-1:Math.sign(cycle),f=opp?sign:-sign;
    const p=rd(86*m),len=coeff+8;
    let part=bar(x-23,73,46,239);
    if(p>3) {
      const z='M'+x+' '+rd(y+p*dir)+'V'+rd(y-p*dir);
      part+=arrow(x,rd(y+p*dir),x,rd(y-p*dir),B,7,16)+trail(z,t,'#95e0ff',66);
      part+=label(x+sign*51,opp?y+65:y+9,'I',30,B);
    }
    if(coeff>1)part+=arrow(x+f*32,y,x+f*(len+32),y,O,6,15)+label(x+f*65,y-20,'F',27,O);
    return part;
  });
  result+=tag(360,367,560,opp?'דחייה':ac?'כוח המשיכה משתנה בגודלו':'משיכה',O,PO,27);
  return result;
}

// Illustrative offset waveform with a decaying transient and first crest.
const period=202;
function signal(frac,dc) {
  const q=frac*2*Math.PI;
  return 238-99*(Math.exp(-q/7)-(dc?0:Math.cos(q)));
}
function curve(dc,stop=1) {
  return Array.from({length:129},(_,i)=>{
    const f=2.74*i/128*stop;
    return (i?'L':'M')+rd(84+period*f)+' '+rd(signal(f,dc));
  }).join('');
}
const shortCircuit=curve(false), offset=curve(true);

function shock(s,t) {
  if(s==='ratio'||s==='lookup') {
    const lookup=s==='lookup', a=lookup?ramp(t,.4,2.6):0;
    const entries=[[.2,1.5],[.3,1.4],[.4,1.3],[.5,1.2],[.6,1.2],[.7,1.1]];
    let out=label(360,53,lookup?'יורדים באותה עמודה':'היחס בשורה העליונה',29,C);
    for(const [i,pair] of entries.entries()) {
      const x=36+i*85;
      out+=box(x,97,81,83,i===2?PB:P,5)+box(x,223,81,83,i===2&&lookup?PG:P,5);
      out+=label(x+40,150,pair[0],27,i===2?B:C)+label(x+40,276,pair[1],27,i===2&&lookup?G:C);
    }
    out+=box(546,97,135,83,B,5)+box(546,223,135,83,G,5)+label(614,150,'Rₖ / Xₖ',27,W)+label(614,276,'Kₛₕ',28,W);
    if(lookup) out+=box(206,rd(97+a*126),81,83,'none',5,a<.55?B:G,4)+arrow(246,181,246,223,G,4,15);
    else out+=box(rd(450-244*ramp(t,.9,2.6)),97,81,83,'none',5,B,4);
    return out+label(360,364,'המחשת קריאה בטבלת מקדם ההלם • עמ׳ 13',25,S);
  }
  if(s==='rms') {
    const x=rd(325+61*ramp(t,.2,1.8));
    return label(360,49,'מסלולים שמזינים את נקודת הקצר',26,C)+
      [132,292].map(y=>{
        const d='M128 '+y+'H308V212';
        return dot(80,y,33,PB,B,3)+path('M59 '+y+'q10 -22 21 0t21 0',B,3)+
          path(d,S,6)+trail(d,t,B,65)+arrow(178,y,246,y,B,4);
      }).join('')+
      path('M308 212H596',S,8)+trail('M308 212H596',t,G,82)+dot(308,212,7,C)+
      arrow(x,212,x+93,212,G,6,18)+label(453,176,'IₖΣ',31,G)+
      path('M623 169L580 224H605L591 262L642 201H615Z',O,3,'#ed9044')+
      label(360,369,'כל תרומה נספרת פעם אחת',28,G);
  }
  const start=s==='surge'||s==='peak', names=s==='twoNames', transient=s==='factor';
  const xmax=rd(84+period*.485), peak=rd(signal(.485,false));
  const a=ramp(t,start?.2:0,start?2.6:1.35);
  let art=arrow(84,238,680,238,S,2.5)+arrow(84,355,84,36,S,2.5)+label(49,56,'i',27,C)+label(657,271,'זמן',23,S);
  if(transient)art+=path(offset,O,3.5,'none','8 6');
  art+=path(shortCircuit,'#bfd6ee',3.8)+path(a<1?curve(false,a):shortCircuit,B,5);
  art+=fade(ramp(t,.25,1.2),dot(xmax,peak,7,O)+line(xmax,peak,xmax,237,O,2,'5 5')+line(xmax,peak,314,peak,O,3));
  art+=label(473,rd(peak+8),transient?'שיא בתחילת הקצר':'זרם ההלם',29,O);
  if(names) art+=tag(244,365,173,'Iₛₕₒₖ',B,PB,29)+fade(ramp(t,3.4,1.2),label(360,368,'=',30,C)+tag(476,365,173,'Iₛₕ',G,PG,29));
  else if(transient)art+=label(360,379,'בכתום • רכיב זמני שדועך',25,O);
  else art+=label(360,379,'זרם הקצר הרגעי לאורך הזמן',25,S);
  return art;
}

// View from above. The arrow on each copper bar spans the same two support axes.
function spanLoads(s,t) {
  if(s==='long'||s==='one'||s==='given') {
    const a=ramp(t,.25,2.8);
    let out=label(360,58,s==='given'?'המרווח הקיים':'קטע בין שתי תמיכות סמוכות',29,C);
    out+=box(212,114,296,212,PG)+bar(38,197,644,28);
    for (const x of [65,223,497,655])out+=support(x,225,.9)+bolt(x,211);
    out+=dim(223,497,162,'ℓ',G);
    const x=rd(224+272*a);
    if(a>.05)out+=line(224,212,x,212,G,5);
    out+=dot(x,212,6,G)+label(360,374,'בודקים כל מפתח לפי אורכו',28,G);
    return out;
  }
  const gap=s==='gap'||s==='wider', ext=s==='longer', rise=s==='units';
  const right=rd(ext?421+213*ramp(t,.6,4):633);
  const lower=rd(s==='wider'?213+92*ramp(t,.2,3.8):289);
  const left=151, upper=99, center=rd((left+right)/2);
  const p=rise?(.55+.45*ramp(t,.6,3)):1;
  const len=rd(Math.min(82,35*190/(lower-upper)*2)*p*p);
  let out=dim(left,right,62,'ℓ',gap?S:G);
  for(const y of [upper,lower]){
    out+=bar(114,y-13,554,26);
    for(const x of [left,right])out+=box(x-17,y-21,34,42,'#bfd1de',4,S,2)+bolt(x,y);
    out+=line(81,y,111,y,S,2,'6 5');
  }
  out+=vertical(85,upper,lower,'d',gap?B:S);
  if(s==='gap')out+=line(84,upper,84,rd(upper+(lower-upper)*ramp(t,.2,2.7)),B,5);
  for(let x=left+40;x<=right-24;x+=56){
    const a=s==='force'||s==='kgf'?ramp(t,(x-left)*.005,1.5):1;
    out+=arrow(x,upper+24,x,upper+24+rd(len*(.3+.7*a)),O,4,12);
  }
  if (!gap) {
    out+=label(center,234,rise?'F ∝ Iₛₕ²':s==='kgf'?'F  [kgf]':'כוח מפוזר על הקטע',27,O);
    out+=line(left+23,upper-2,right-23,upper-2,G,4);
  }
  const caps={force:'מחפשים את הכוח על מפתח אחד',gap:'המרחק בין קווי המרכז',units:'זרם ההלם בקילו־אמפר',longer:'מפתח ארוך אוסף יותר כוח',wider:'הכוח קטן עם הגדלת המרחק',kgf:'הכוח בקילוגרם־כוח'};
  return out+tag(360,363,590,caps[s],gap?B:O,gap?PB:PO);
}

// Link each term in the full expression under the figure to its geometry.
function bounds(s,t) {
  if(s==='numerator'||s==='stressFormula'){
    const num=s==='numerator', w=ramp(t,num?5.9:3.2,1.3), d=ramp(t,num?7.3:.9,1.8);
    const x=rd(305+168*d);
    let out=label(360,51,num?'המונה • מאמץ מותר ונתוני הפסים':'הכוח, המפתח ומומנט ההתנגדות',28,C);
    if(num) {
      out+=bar(194,133,56,145)+bar(x-28,133,56,145)+
        line(222,93,222,290,S,2,'6 6')+line(x,93,x,290,S,2,'6 6')+
        dim(222,x,96,'d',G)+arrow(96,205,184,205,O,5,13)+label(122,183,'F',27,O);
    } else {
      out+=beam(123,428,191)+dim(123,428,306,'ℓ',G);
      for(let i=0;i<6;i++)out+=arrow(146+i*52,87,146+i*52,rd(126+51*d),O,4,14);
      out+=label(88,137,'F',27,O)+bar(564,104,51,176)+
        arrow(476,192,548,192,O,4,12);
    }
    const u=num?222:590,v=num?205:192;
    out+=fade(w,box(u-41,v-(num?84:99),82,num?168:198,'none',8,V,4)+label(u,v+(num?112:130),'W',27,V));
    if(!num)return out+tag(360,368,423,'מאמץ בחתך הפס',B,PB,27);
    return out+fade(ramp(t,2.8,1),tag(360,367,355,'σₘₐₓ   [kgf/cm²]',B,PB,29));
  }
  if(s==='denominator'){
    const a=ramp(t,.5,3.1),x=rd(555-143*a),y=rd(170-75*a);
    return label(360,51,'שיא גבוה יותר מצמצם את המפתח המותר',28,C)+
      arrow(69,210,636,210,S,2.5)+arrow(69,225,69,76,S,2.5)+
      path('M69 210 C121 210 136 '+y+' 181 '+y+' S253 210 309 210',B,5)+
      dot(181,y,7,O)+line(181,y,181,210,O,2,'6 6')+line(181,y,367,y,O,3)+
      label(427,y+8,'Iₛₕ',29,O)+label(610,241,'זמן',23,S)+
      beam(124,x,256)+dim(124,x,372,'ℓₘₐₓ',G);
  }
  if(s==='convert') {
    const a=ramp(t,0,2.1);
    return label(360,50,'המרת זרם ההלם מאמפר לקילו־אמפר',28,C)+
      tag(129,147,143,'A',B,PB,31)+tag(587,147,143,'kA',G,PG,31)+
      arrow(224,141,rd(252+238*a),141,G,5,17)+label(360,112,'÷ 1,000',30,G)+
      beam(108,612,217)+dim(108,612,357,'ℓₘₐₓ   [cm]',B);
  }
  const cls=s==='classLimit',a=ramp(t,cls?.7:1.1,cls?2.8:3.3);
  const x=rd(cls?625-98*a:218+382*a);
  return label(360,53,cls?'הנחיית הכיתה לצד מגבלת הכפיפה':'בין התמיכות מודדים מרחק חיובי',28,C)+
    dim(101,x,133,cls?'ℓ':'ℓₘₐₓ',G)+bar(56,181,606,28)+
    support(101,209)+support(x,209)+bolt(101,195)+bolt(x,195)+
    line(101,142,101,178,S,2,'5 5')+line(x,142,x,178,S,2,'5 5')+
    (cls?tag(360,343,437,'ℓ ≤ 70 cm',B,PB,31):tag(360,343,437,'ℓₘₐₓ > 0',B,PB,31));
}

function bend(s,t) {
  const limit=s==='compareStress'||s==='limit';
  const ext=['twice','whyTwice','distributed','lever','quadratic','unknown','startDerive','replace','square'].includes(s);
  const q=ramp(t,.3,3.1),a=ext?q:1, fixed=s==='lever';
  const l=rd(278+207*a), x=rd(360-l/2), X=rd(360+l/2);
  const y=173, w=rd((s==='unknown'?0:54*q)*(l/485)**3);
  const left=rd(x+25), right=rd(X-25), count=fixed?6:Math.round(l/54);
  const values={stress:'כפיפה תחת כוח מפוזר',twice:'אותו מפתח בשתי נוסחאות',whyTwice:'גם כוח מצטבר וגם זרוע',distributed:'כוח קבוע ליחידת אורך',lever:'כוח כולל קבוע, זרוע מתארכת',quadratic:'המאמץ תלוי בריבוע האורך',compareStress:'בדיקת המאמץ המותר',limit:'הערך ששימש בכיתה',unknown:'איזה מרווח מותר לבחור?',startDerive:'מציבים את הכוח בנוסחת המאמץ',replace:'גם הכוח תלוי במפתח',square:'שני גורמי אורך'};
  let out=label(360,48,values[s],28,C)+sheet(360,y,617);
  out+=support(x,y+12,.91)+support(X,y+12,.91);
  if(s!=='unknown') {
    for(let i=0;i<count;i++) {
      const point=rd(left+i*(right-left)/(count-1)),ratio=(point-x)/l;
      const target=rd(y-24+4*w*ratio*(1-ratio));
      out+=arrow(point,rd(target-48),point,target,O,4,12);
    }
  }
  out+=path('M'+(x-25)+' '+y+'H'+x+' Q360 '+rd(y+2*w)+' '+X+' '+y+'H'+(X+25),A,23);
  out+=path('M'+x+' '+(y-5)+' Q360 '+rd(y-5+2*w)+' '+X+' '+(y-5),'#fcc685',4);
  if(limit) {
    if(s==='limit')return out+tag(360,310,448,'2,500 kgf/cm²',B,PB,31)+label(360,374,'לנחושת בתנאי התרגול',26,S);
    out+=box(93,277,535,24,P,4)+box(93,277,rd(394*q),24,G,4)+line(540,264,540,316,O,4)+
      label(208,350,'מאמץ מחושב',25,G)+label(540,350,'גבול מותר',25,O);
    return out+label(360,387,'השוואה עקרונית',22,S);
  }
  const deriv=['startDerive','replace','square'].includes(s);
  out+=dim(x,X,290,s==='unknown'?'?':deriv?'ℓₘₐₓ':'ℓ',G);
  if(s==='twice'||s==='whyTwice'){
    return out+tag(550,360,274,s==='twice'?'בחישוב הכוח':'הכוח המצטבר',G,PG,26)+
      fade(ramp(t,2.2,1.3),tag(170,360,274,s==='twice'?'בחישוב המאמץ':'אורך הזרוע',V,'#f2eefc',26));
  }
  if(['replace','square','quadratic'].includes(s)) {
    return out+tag(204,359,149,'ℓ',G,PG,30)+label(307,366,'×',31,C)+
      fade(ramp(t,.4,1),tag(410,359,149,'ℓ',V,'#f2eefc',30))+
      fade(ramp(t,1.6,.8),label(510,365,'=',31,C)+tag(595,359,91,'ℓ²',B,PB,30));
  }
  const details={stress:'אותו קטע בשתי הבדיקות',distributed:'המפתח גדל והכוח הכולל עולה',lever:'המאמץ גדל גם באותו כוח כולל',unknown:'מתכננים מפתח בין מבודדים',startDerive:'בגבול המותר'};
  return out+label(360,369,details[s],27,S);
}

export function render(row,t) {
  const s=row.scene;
  if(s==='shift'||s==='bridge')return spans(s,t);
  if(['ruler','rulerFlat','rulerEdge','turn'].includes(s))return ruler(s,t);
  if(row.page<=7)return sections(s,t);
  if(row.page===8)return magnetic(s,t);
  if(row.page===9)return shock(s,t);
  if(row.page===10||s==='given')return spanLoads(s,t);
  if(['stressFormula','positive','numerator','denominator','convert','classLimit'].includes(s))return bounds(s,t);
  return bend(s,t);
}

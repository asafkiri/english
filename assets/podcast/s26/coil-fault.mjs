import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,polar,vec,bars,ground} from './board.mjs';

// Instantaneous scene state depends only on the current narration cue and its
// elapsed media time. A seek finishes the construction, but never a later cue.
const dash='stroke-dasharray="8 8"';
const winding=(x,y)=>'M'+x+' '+y+'c46 0 46 32 0 32'.repeat(4);
function shortCircuit(s,t){
  const zero=s>=414, current=s===807;
  const coil='M110 70V144'+winding(110,144)+'V350';
  return line(110,70,232,70,dim)+line(298,70,610,70,dim)+dot(265,70,pale,36)+dot(265,70,'#102539',32)
    +text(265,82,'∿',sky,37)+text(110,46,'N',gold)+text(610,46,'T',pink)
    +path(coil,gold,6)+text(61,218,'Lₚ',gold)
    +path('M405 70V191m-32 0h64m-64 25h64m-32 0V350',zero?dim:sky)
    +text(341,214,'Cᴛ',sky)+dot(405,70,sky,6)
    +line(60,350,664,350,sky)+ground(360,350)+text(360,414,'E',sky)
    +dot(110,70,gold)+dot(610,70,pink)
    +(s>=405?arrow(610,71,610,350,pink,s===405?t:60)+text(659,218,'Iᴛ',pink):'')
    +(zero?text(506,146,'0 V',pink)+text(493,281,'Iᴄᴛ = 0',sky,28):'')
    +(s===416?arrow(214,322,214,102,gold,t)+text(270,221,'Uɴᴇ',gold):'')
    +(current?flow('M610 78V314',t,pink)+text(504,216,'5.41 A',pink,29):'');
}

function reverseVoltage(s,t){
  // Show the T–N voltage and the opposite neutral displacement at a common origin.
  const k=s<437?0:s===437?lerp(t,0,1.65):1;
  return line(48,205,677,205,dim,3)+vec(353,205,188,-150,pink)
    +text(145,349,'Uᴛɴ  −150°',pink)
    +(s<437?text(500,85,s>=434?'13.856 kV':'Uɴᴇ = ?',gold,37)
      :path('M281 246.57A83 83 0 0 0 425 163.43',dim,3,dash)
        +vec(353,205,188,-150+180*k,gold)+text(565,350,'+180°',pale)
        +text(531,61,s===437?'Uɴᴇ':'Uɴᴇ  +30°',gold,36))
    +dot(353,205,pale,6);
}

function tuning(s,t){
  if(s===641)return tuning(550,t);
  if(s===456||s===460)return shortCircuit(416,t);
  if(s<475){
    // Three times the normal charging current is a magnitude calculation.
    // The actual two healthy phase currents are constructed later.
    return text(360,50,'זרם טעינה תקין כפול שלוש',pale)
      +[0,1,2].map(i=>{
        const y=118+i*85;
        return text(135,y+10,s===465?'Iᴄ':'18.0422 A',sky,31)
          +box(249,y-13,190*lerp(t,i*.45,.7),26,mint);
      }).join('')+path('M477 110H503V296H477',sky,4)
      +text(594,212,'Iᴄᴋ = ?',gold,31)+text(361,396,'Iᴄᴋ = 3 × Iᴄ',mint,38);
  }
  if(s>=507&&s<560){
    const inputs=[
      [s>=535?'13,856.406 V':'13.856 kV','Uɴᴇ',sky,535],
      ['50 Hz','f',pale,540],
      [s>=540?'59.539247 A':'59.54 A','Iʟ',gold,540]
    ];
    // The voltage, frequency and target current feed the booklet's Lp formula.
    // The current reference points from the transformer neutral to earth.
    let out=text(84,42,'N',gold)+dot(84,67,gold)
      +flow('M84 67V143'+winding(84,143)+'V356',t,gold)
      +ground(84,356)+text(138,393,'E',sky)
      +text(39,218,'Lₚ',gold)+arrow(163,98,163,314,gold);
    if(s<531){
      return out+text(445,63,'מתח ותדר קבועים',pale,34)
        +text(445,125,'13.856 kV   ·   50 Hz',sky,34)
        +text(373,221,'Iʟ = 59.54 A',gold,35)+arrow(568,248,568,172,gold,t)
        +text(373,347,s===521?'הקטנת ההיגב':'השראות',mint,34)+arrow(568,299,568,375,mint,t);
    }
    for(const [i,[value,name,c,cue]] of inputs.entries()){
      const y=78+135*i;
      out+=box(199,y-58,292,116,'#142f44',s===cue?c:dim)
        +text(345,y-11,name,c,30)+text(345,y+33,value,c,32)
        +arrow(494,y,544,212+(i-1)*58,c,s===531?t:60,i*.24,5);
    }
    return out+box(549,104,157,216,'#142f44',mint)
      +text(627,194,'Lₚ',mint,42)+text(627,253,s>=550?'0.741 H':'?',mint,31);
  }
  const data=[['Iᴄᴋ   ·   100%','54.13 A',54.13,mint]];
  if(s>=487)data.push([s===487?'Iʟ   ·   +10%':'Iʟ   ·   110%',s>=497?'59.54 A':'?',59.54,gold]);
  if(s>=640)data.push(['Iᴛ   ·   10%','5.41 A',5.41,pink]);
  return bars(data,t,60);
}

function junction(t){
  return text(360,47,'כיוון הייחוס של שלושת הזרמים',pale,32)
    +[['Iʟ',gold],['IΣ',mint],['Iᴛ',pink]].map(([v,c],i)=>{
      const x=135+225*i;
      return text(x,128,v,c,38)+arrow(x,158,360+(i-1)*10,316,c,t,i*.4);
    }).join('')+line(72,316,648,316,sky)+dot(360,316,pale)+ground(360,316)+text(360,390,'E',sky);
}

function voltages(s,t){
  const E=[139,339],N=polar(...E,184,30),R=polar(...N,184,90),S=polar(...N,184,-30);
  const age=id=>s===id?t:60;
  let out=line(56,339,663,339,dim,3)+text(140,394,'E = T',sky)
    +dot(...E,sky,7)+text(611,54,'kV',pale,31);
  if(s>=694)out+=arrow(...E,...N,gold,age(694),0,s>=721?13:7)+text(355,228,'N',gold,34)+text(293,323,'30°',gold,28)
    +text(520,147,'Uɴᴇ ≈ 13.856 kV',gold,30);
  if(s>=706)out+=arrow(...N,...R,mint,age(706))+text(R[0],41,'R',mint,33);
  if(s>=714)out+=arrow(...N,...S,sky,age(714))+text(464,393,'S',sky,33);
  // Both voltages share a line and the same two endpoints. Leave the
  // broader E→N shaft visible on both sides of the returning N→T phasor.
  if(s>=721)out+=arrow(...N,...E,pink,age(721),0,4);
  if(s>=734)out+=arrow(...E,...R,mint,age(734))+arrow(...E,...S,sky,age(734),.7);
  if(s>=746)out+=text(134,125,s>=748?'24 ∠60°':'24',mint,33);
  if(s>=746)out+=text(583,304,s>=753?'24 ∠0°':'24',sky,33);
  return out;
}

function magnitudes(s,t){
  // Magnitudes only. Angles appear on the phasor diagram at the next cue.
  return text(360,54,'שני המופעים התקינים',pale,35)
    +['R','S'].map((phase,i)=>{
      const y=130+102*i;
      return text(72,y+10,phase,sky,35)+box(124,y-18,308*lerp(t,i*.25,1),36,sky)
        +text(565,y+11,s===759?'?':'31.25 A',gold,33);
    }).join('')+text(360,366,'U = 24 kV',mint,38);
}

function currents(s,t){
  const first=s<662, components=!first, resultant=first||s>=831;
  const inductor=first?s>=588:s>=839, residual=first?s>=623:s>=847;
  // One fixed scale through the parallelogram, the opposing inductive
  // current and the short residual phasor. Form the diagonal by addition.
  const x=352,y=211, r=109;
  const R=polar(x,y,r,150), S=polar(x,y,r,90);
  const C=[R[0]+S[0]-x,R[1]+S[1]-y], length=Math.sqrt(3)*r;
  let out=line(48,y,673,y,dim,3);
  if(first)out+=vec(x,y,140,30,pale)+text(555,134,'Uɴᴇ  30°',pale,29);
  if(components){
    out+=arrow(x,y,...R,sky,s===775?t:60)+text(138,142,'R  150°',sky,30);
    if(s>=782)out+=arrow(x,y,...S,sky,s===782?t:60)+text(437,98,'S  90°',sky,30);
    if(s<822)return out+dot(x,y,pale,5)+text(360,345,'31.25 A',gold,38);
    for(const start of [R,S]){
      const k=s===822?lerp(t,0,1.5):1;
      out+=line(...start,...start.map((v,i)=>v+(C[i]-v)*k),dim,3,dash);
    }
  }
  if(resultant){
    out+=arrow(x,y,...C,mint,s===575||s===831?t:60)
      +text(142,48,'IΣ  120°',mint,31)+text(142,90,'54.13 A',mint,29);
  }
  if(inductor)out+=vec(x,y,1.1*length,-60,gold,s===588||s===839?t:60)
    +text(570,345,'Iʟ  −60°',gold,31)+text(570,388,'59.54 A',gold,29);
  if(residual){
    // The residual overlays just the first tenth of the capacitive phasor.
    const end=polar(x,y,length*.1,120);
    const age=s===623||s===847?t:60;
    out+=line(...end,248,261,pink,2,dash)
      +arrow(x,y,...end,pink,age,0,5)
      +box(17,253,245,158,'#142f44',pink)
      +arrow(235,382,...polar(235,382,length*.5,120),pink,age)
      +text(100,296,'Iᴛ   ×5',pink,30)+text(100,345,'5.41 A',pink,30)+text(100,389,'120°',pink,30);
  }else if(first&&s>=597)out+=text(170,313,'Iᴛ = ?',pink,36);
  return out+dot(x,y,pale,5);
}

export function faultScene(s,t){
  if(s<425||s===790||s===807||s===886)return shortCircuit(s,t);
  if(s<456)return reverseVoltage(s,t);
  if(s<560||(s>=640&&s<662))return tuning(s,t);
  if(s<575)return junction(t);
  if(s>=681&&s<759||s===859)return voltages(s,t);
  if(s===759||s===768)return magnitudes(s,t);
  return currents(s,t);
}

import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow} from './board.mjs';

// All stages use media time, with no state carried over from a previous tap.
function circuit(s,t){
  const copper=s===469||s===479, iron=s===469||s===487;
  const series=s===458||s>=515;
  const r=copper?gold:series?mint:dim, x=series?mint:dim, core=iron?gold:dim;
  const resistor='M150 134V170l-15 10 30 20 -30 20 30 20 -15 10V286';
  const coil='M232 134V180q-32 12 0 24q-32 12 0 24q-32 12 0 24V286';
  const winding='M232 134H290l15 -21 26 42 26 -42 26 42 15 -21H435';
  const leakage='M435 134H458q16 -44 32 0q16 -44 32 0q16 -44 32 0q16 -44 32 0H660';
  const loss=iron?flow(resistor,t,core):path(resistor,core);
  const through=s>=523?flow(winding+leakage,t,mint):path(winding,r)+path(leakage,x);
  let svg=text(360,41,'המעגל השקול בצד המשני',pale,32)
    +path('M60 134H232M60 286H660',sky)+loss+path(coil,dim)+through
    +text(345,94,'Rₜ',r)+text(523,94,'jXₜ',x)
    +text(99,220,'RFe',core,27)+text(281,220,'jXm',dim,27)
    +text(60,104,'U₀',sky)+text(660,104,'B',sky);
  for(const px of [60,150,232,660]){
    for(const y of [134,286])svg+=dot(px,y,px===150?core:sky,7);
  }
  if(s===469){
    return svg+text(185,347,'הפסדי ברזל',gold)+text(185,397,'1.1 kW')
      +text(529,347,'הפסדי נחושת',gold)+text(529,397,'10.7 kW');
  }
  if(s===487)return svg+text(360,350,'הפסדי הברזל בענף המקביל',gold)+text(360,399,'1.1 kW');
  if(copper)svg+=flow(winding,t,gold);
  if(s>=515)svg+=arrow(348,212,612,212,mint,t,0,5)
    +text(480,259,s===515?'I = ?':'I = 1000 A',mint);
  const [label,value]=s===458?['דירוג השנאי','1000 kVA   ·   400 V']
    :s===479?['חימום הליפופים','Rₜ = 1.712 mΩ']
    :s===515?['מפל המתח בשנאי','ΔUₜ = ?']
    :s===523?['כל הצרכנים','400 + 300 + 300 A']
    :['מפל המתח בשנאי','ΔUₜ = 11.796 V'];
  return svg+text(360,348,label,gold)+text(360,401,value,pale,36);
}

function impedance(s,t){
  const w=244*1.712/9.6, h=Math.sqrt(244**2-w**2);
  const a=167-w/2, b=a+w, y=325-h;
  const z=s>=503, x=s>=510, k=lerp(t,0,.8);
  return text(360,39,'משולש העכבות של השנאי',pale,32)
    +line(a,325,b,325,gold,7)+text(167,376,'Rₜ',gold)
    +line(a,325,b,y,dim,4)+line(b,325,b,y,dim,4)
    +(z?line(a,325,a+w*(x?1:k),325-h*(x?1:k),sky,7):'')
    +(x?line(b,325,b,325-h*k,mint,7):'')
    +path('M'+(b-16)+' 325v-16h16',pale,3)
    +text(106,217,'Zₜ',sky)+text(244,217,'Xₜ',mint)
    +text(485,116,'Rₜ = 1.712 mΩ',gold,34)
    +text(485,207,z?'Zₜ = 9.6 mΩ':'uₖ = 6%',sky,34)
    +text(485,298,x?'Xₜ ≈ 9.446 mΩ':'Xₜ = ?',mint,34);
}

function requiredVoltage(s,t){
  const done=s===540;
  return text(360,48,'חוזרים מהעומס למתח בריקם',pale,31)
    +box(32,95,245,106)+text(155,135,'בריקם',gold,28)
    +text(155,180,done?'422.14 V':'U₀ = ?',gold,37)
    +box(443,222,245,106)+text(565,262,'בעומס',sky,28)
    +text(565,307,'410.35 V',sky,37)
    +arrow(442,268,278,155,mint,t)+text(360,397,'+ 11.796 V',mint,36);
}

// Schematic tap positions, with the smaller primary winding selected lower down.
function selector(s,t){
  const trial=s>=589, lower=s>=569;
  const n=s>=607?-2:lower?-1:0;
  const change=s===569||s===607;
  const k=change?lerp(t,0,.8):1;
  const y=160-35*n;
  let svg=text(189,41,'ראשוני',sky)+text(532,41,'משני',mint)
    +path('M351 69V316M365 69V316',dim,7)
    +path('M47 160H98M47 307H310',sky)
    +path('M444 81H663M444 307H663',mint);
  for(let i=0;i<5;i++){
    const tap=2-i, pos=90+35*i, color=tap===n?sky:dim;
    svg+=dot(166,pos,color,7)+line(166,pos,310,pos,color,4)
      +text(235,pos-9,tap>0?'+'+tap:String(tap).replace('-','−'),color,27)
      +dot(310,pos,color,5);
    if(i<4)svg+=path('M310 '+pos+'q40 17.5 0 35',pos>=y?sky:dim);
  }
  svg+=path('M310 230q40 19.25 0 38.5q40 19.25 0 38.5',sky)
    +path('M444 81'+'q-60 28.25 0 56.5'.repeat(4),mint)
    +dot(98,160,sky,8)+line(98,160,166,y-(1-k)*35,gold,7)
    +text(81,128,'A',sky)+text(553,161,'U₀',mint,35);
  if(!trial){
    svg+=text(554,226,s===546?'?':s===558?'↑  או  ↓':'עולה',mint,36);
    return svg+text(360,391,s===546?'הפרש של 2.5% מהמתח הנקוב':
      s===558?'מה קורה כשמורידים דרגה?':
      s===569?'פחות ליפופים בראשוני':'מתח ההזנה קבוע',gold,31);
  }
  const tapKV=22*(1+n*.025);
  return svg+text(554,226,s===593?(400*22.32/tapKV).toFixed(2)+' V':'?',mint,36)
    +text(181,356,'מתח הדרגה',gold,28)+text(181,402,tapKV.toFixed(2)+' kV',gold,34)
    +text(532,356,'מתח ההזנה',sky,28)+text(532,402,'22.32 kV',sky,34);
}

function testTap(s,t){
  const second=s===613, v=second?405.03:394.08;
  const color=second?mint:pink;
  const x=360+(v-400)*27;
  return text(360,47,'בדיקת המתח בקצה הרשת',pale,32)
    +text(360,110,second?'n = −2':'n = −1',sky,37)
    +line(60,239,660,239,dim,7)+line(360,187,360,279,gold,5)
    +text(360,321,'400 V',gold,33)
    +arrow(360,239,x,239,color,t)+text(x,180,v.toFixed(2)+' V',color,34)
    +text(360,405,second?'עומד בדרישה':'מתחת למינימום',color,35);
}

function compare(s,t){
  if(s===666)return text(360,54,'מה קבוע ומה נבחר?',pale,34)
    +box(28,100,664,122)+text(537,171,'מתח ההזנה',sky,32)+text(184,175,'22.32 kV',sky,39)
    +box(28,253,664,122)+text(537,324,'דרגה מינוס שתיים',gold,31)+text(184,328,'20.90 kV',gold,39);
  const drops=s<635;
  const cols=drops?['CD','R (mΩ)','ΔU (V)']:['CD','B min (V)','D (V)'];
  const cu=drops?['נחושת','3.655','2.747']:['נחושת','410.35','405.03'];
  const al=drops?[s>=625?'חמרן':'?',s>=625?'6.127':'?',s>=631?'3.800':'?']:['חמרן','411.40',s>=640?'403.98':'?'];
  const row=(cells,y,c)=>cells.map((value,i)=>text(124+236*i,y,value,c,34)).join('');
  const label=drops?'מה משתנה בקטע האחרון?':s===645?'בכל שורה שומרים על אותו חומר':
    s===660?'אותה דרגה בשני המסלולים':'המתח בקצה בדרגה מינוס שתיים';
  const col=s===620?0:s===625||s===635?1:2;
  const left=34+236*col;
  return text(360,50,label,pale,32)+row(cols,124,sky)
    +box(16,152,688,98)+row(cu,214,gold)
    +box(16,275,688,98)+row(al,337,mint)
    +(s>=645?'':line(left,361,left+180*lerp(t,0,.8),361,mint,4));
}

export function transformer(s,t){
  if(s>=620)return compare(s,t);
  if(s===600||s===613)return testTap(s,t);
  if(s>=546)return selector(s,t);
  if(s>=536)return requiredVoltage(s,t);
  if(s>=494&&s<=510)return impedance(s,t);
  return circuit(s,t);
}

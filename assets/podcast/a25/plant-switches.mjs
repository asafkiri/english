import {box,dim,dot,gold,line,mint,pale,path,pink,sky,text} from './board.mjs';

// 90624 · Spring A 2025 · Q6. Everything runs from the audio clock, including
// the reverse paths. Rewinding a cue must also restore its switch highlights.
const ink='#0e2235',panel='#18374f',metal='#b1c6d9',pe='#a3eb88';
const is=(id,keys)=>keys.split(' ').includes(id);
const note=(s,c=pale)=>box(8,369,704,54,panel)+text(360,406,s,c,29);
const pulse=(x,y,c,t,r=16)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(r+3*Math.sin(t*4))+'" stroke="'+c+'" fill="none" stroke-width="4"/>';
const joint=(x,y,c)=>dot(x,y,c,8)+dot(x,y,ink,3);
const tip=(x,y,deg,c=pale)=>'<g transform="translate('+x+' '+y+') rotate('+deg+')">'+path('M-10 -10L2 0L-10 10',c,6)+'</g>';
function travel(d,t,c){
 if(c===dim)return path(d,c,4);
 return path(d,c,8)+path(d,'white',4,'stroke-dasharray="5 40" stroke-dashoffset="'+(-t*72%45)+'"');
}
function breaker(x,y,c,active,t){
 const gap=6+2*Math.sin(t*4);
 return (active?box(x-41-gap,y-22-gap,82+2*gap,44+2*gap,'none',c):'')
  +box(x-41,y-22,82,44,active?panel:ink,c,5)
  +line(x-41,y,x+41,y,c,6)+joint(x-21,y,c)+joint(x+21,y,c)
  +path('M'+(x-29)+' '+(y-14)+'l15 28m0 -28l-15 28',c,3);
}
function transformer(y,n,c,focus,t){
 return [271,314].map(x=>'<circle cx="'+x+'" cy="'+y+'" r="34" stroke="'+c+'" stroke-width="5" fill="none"/>').join('')
  +text(292,y-54,'T'+n,c,32)
  +(focus?box(227,y-44,131,88,'none',c,19)+pulse(292,y,c,t,8):'');
}

// The plant is a single-line diagram. Arrows track power delivery to the
// loads and reactive support from the bank, not instantaneous AC polarity.
const captions={
 intro:'שני מפסקים · שני מתחי עבודה',
 sources:'שני שנאים מחוברים לאותה רשת',first:'T1  ·  1,600 kVA',second:'T2  ·  800 kVA',
 assume:'שני הענפים עובדים בו־זמנית',common:'המפסק הראשי מזין את שני השנאים',
 levels:'לכל משני מתח משלו',current:'זרם העבודה בכניסה המשותפת',
 high:'12.6 kV   ·   I ≈ 57.34 A',reason:'מתח גבוה יותר מקטין את הזרם באותו הספק',
 secondary:'מתאימים כל זרם למתח המשני שלו',
 simple:'הפסדי הברזל וזרם המגנוט לא נמסרו',expanded:'12.6 kV   ·   I ≈ 58.58 A',
 switch:'עוקבים אחרי היציאה של שנאי 1',lvOnly:'המפסק ביציאה מזין שלושה לוחות',
 lvLaw:'משתמשים בהספק היציאה של שנאי 1',low:'400 V   ·   I ≈ 1,116.19 A',
 fault:'עוברים לבדיקת תקלה בצד המתח הגבוה',factor:'חוזרים לעומסי העבודה של שני השנאים',
 extra:'כעת כוללים גם את צריכת שני השנאים',differentBuses:'אין פס משותף בצד המשני',
 local:'קיזוז מקומי בענף של שנאי 1',central:'קיזוז מרכזי בפס המשותף לשני השנאים',
 bus:'הסוללה מספקת חלק מההספק התגובתי'
};
export function grid(t,id){
 const lv=is(id,'switch lvOnly lvLaw low local'),cap=is(id,'central bus');
 const hv=is(id,'common current high reason expanded fault');
 const both=id==='intro',tap=lv||both;
 const c1=id==='second'?dim:sky,c2=lv||id==='first'?dim:gold,main=lv?dim:mint;
 const a=is(id,'first simple extra'),b=is(id,'second simple extra');
 const wires=(d,c)=>travel(d,t,c);
 let s=wires('M12 197H203',main)+breaker(86,197,main,hv||both,t)
  +text(86,146,'12.6 kV',main,30)+text(86,253,'מפסק',main,28)
  +wires('M203 197V100H237',c1)+wires('M203 197V300H237',c2)
  +dot(203,197,main,8)+transformer(100,1,c1,a,t)+transformer(300,2,c2,b,t)
  +wires('M348 100H543',c1)+breaker(434,100,c1,tap,t)
  +text(434,48,'400 V',c1,30)+text(434,156,'מפסק',c1,28)
  +wires('M543 100V34 M543 100V166',c1)
  +wires('M348 300H573',c2)+text(434,272,'6.9 kV',c2,30)
  +box(574,270,133,60,ink,c2)+text(641,310,'עומס',c2,29);
 for(const [i,y] of [34,100,166].entries()){
  s+=wires('M543 '+y+'H592',c1)+dot(543,y,c1,7)
   +box(592,y-25,115,50,ink,c1,9)+text(649,y+10,'לוח '+(i+1),c1,28);
  if(c1!==dim)s+=tip(578,y,0);
 }
 if(c2!==dim)s+=tip(526,300,0)+tip(203,253,90);
 if(c1!==dim)s+=tip(203,142,-90);
 if(main!==dim)s+=tip(157,197,0);
 if(id==='secondary')s+=pulse(371,100,c1,t)+pulse(371,300,c2,t);
 if(cap||id==='local'){
  const x=cap?157:543,y=cap?197:166,c=mint,plate=cap?284:227;
  s+=wires('M'+x+' '+plate+'V'+y,c)+dot(x,y,c,8)+tip(x,y+32,-90)
   +line(x-30,plate,x+30,plate,c,7)+line(x-30,plate+16,x+30,plate+16,c,7)
   +line(x,plate+16,x,plate+32,c,6)+text(x+(cap?-68:68),plate+16,'Qᴄ',c,32);
 }
 return s+note(captions[id]||'תרשים חד־קווי של הזנת המפעל',lv?sky:hv||cap?mint:pale);
}

// The same phase current crosses R and jX. The current path is continuous.
// Heat leaves the resistance while magnetic energy in the reactance oscillates.
export function circuit(t,id){
 const r=is(id,'copper activeLoss lossLaw res ratioLoss'),x=is(id,'react square varLoss');
 const cr=x?dim:pink,cx=r?dim:gold;
 const resistor='M119 175l17 -25 30 50 30 -50 30 50 30 -50 30 50 17 -25';
 const coil='M417 175'+'a22 38 0 0 1 44 0'.repeat(4);
 let s=text(360,36,'מעגל תמורה למופע אחד · צד משני',pale,30)
  +travel('M31 175H119 M303 175H417 M593 175H684',t,sky)
  +tip(85,175,0)+tip(372,175,0)+tip(669,175,0)
  +text(57,144,'I',sky,31)+text(211,87,'R',cr,32)+text(505,87,'jX',cx,32)
  +travel(resistor,t,cr)+travel(coil,t,cx);
 if(!x)for(let j=0;j<3;j++){
  const dy=7*Math.sin(t*4+j);
  s+=path('M'+(177+j*35)+' '+(134+dy)+'q10 -7 0 -15t0 -15',cr,4);
 }
 if(!r)for(let j=0;j<3;j++){
  const w=27+j*15+5*Math.sin(t*4);
  s+=path('M'+(505-w)+' 122q'+w+' -'+(18+j*11)+' '+(w*2)+' 0',cx,3);
 }
 s+=box(25,226,322,122,ink,cr)+box(373,226,322,122,ink,cx)
  +text(186,269,'הפסד בנחושת',cr,29)+text(534,269,'הספק תגובתי',cx,29)
  +text(186,324,'ΔP   [W]',cr,32)+text(534,324,'ΔQ   [var]',cx,32);
 return s+note(r?'הזרם מחמם את התנגדות הליפופים':x?'היגב הדליפה קשור לשדה המגנטי':'אותו זרם עובר בשני הרכיבים',r?cr:x?cx:pale);
}

// Matching diagrams keep L1, L2, L3 and the transformer case in place.
// Insulated bushings separate all terminals from the metal enclosure.
const ys=[99,178,257];
function faultBase(body){
 let s=text(93,44,'רשת',sky,30)+text(610,44,'גוף השנאי',metal,30)
  +box(12,62,161,231,panel,sky)+box(516,62,185,231,panel,metal)
  +text(92,161,'12.6',sky,36)+text(92,202,'kV',sky,32);
 for(const [i,y] of ys.entries()){
  const c=body&&i?dim:pale;
  s+=box(498,y-16,36,32,ink,metal,6)+line(173,y,583,y,c,5)
   +dot(583,y,c,8)+text(228,y-12,'L'+(i+1),c,27);
 }
 return s;
}

export function phaseFault(t,id){
 // One instantaneous example: L1 supplies the fault and the other two
 // phases carry the opposing currents. No current flows into the case.
 const highlight=id==='ik'?'Iₖ₃ ≈ 9.1643 kA':id==='different'?'החזרה דרך המופעים האחרים':
  is(id,'max voltage')?'חישוב מרבי מעכבה · מקדם מתח 1.1':'שלושת המופעים נפגשים בנקודת הקצר';
 let s=faultBase(false)+text(339,44,'קצר תלת־מופעי',pink,30)
  +travel('M173 99H378V257H173 M378 178H173',t,pink)
  +text(345,343,'כיווני הזרם ברגע לדוגמה',metal,27);
 for(const [i,y] of ys.entries())s+=dot(378,y,pink,11)+tip(303,y,i?180:0);
 return s+pulse(378,178,pink,t,21)+note(highlight,id==='ik'?mint:pale);
}
export function bodyFault(t,id){
 const highlight={body:'התקלה מחברת בין מופע אחד לגוף המתכתי',
  missing:'מסלול החזרה למקור ועכבתו אינם ידועים',
  condition:'זרם התקלה בגוף אינו ידוע',estimate:'אומדן בלבד · מניחים שוויון בין הזרמים',
  answer:'זרם התקלה במוליך ההארקה אינו ידוע',
  last:'העמידות תלויה בזרם במוליך ובזמן הניתוק'};
 // The solid green segment is the conductor in the question. The dashed
 // continuation represents all unknown return paths, not a drawn earth wire.
 return faultBase(true)+text(339,44,'קצר לגוף',pink,30)
  +travel('M173 99H701V293H625',t,pink)
  +'<path d="M646 72h17l-14 21h16l-34 35 8 -23h-15Z" fill="'+gold+'" stroke="'+ink+'" stroke-width="2"/>'
  +pulse(701,99,pink,t,12)+tip(378,99,0)+tip(701,211,90)
  +travel('M625 293V347H404',t,pe)+dot(625,293,pe)+tip(517,347,180)
  +text(493,329,'מוליך הארקה',pe,27)
  +path('M404 347H91V293',metal,6,'stroke-dasharray="11 13" stroke-dashoffset="'+(-t*51%24)+'"')
  +tip(172,347,180,metal)+text(232,329,'חזרה למקור?',metal,27)
  +note(highlight[id]||'דרך החזרה למקור אינה נתונה',id==='estimate'?gold:pale);
}

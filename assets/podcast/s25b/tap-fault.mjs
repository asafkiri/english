// Summer B 2025 · Q5(c). All impedances below are in mΩ on the 400 V side.
import {mint,sky,gold,pink,pale,dim,text,box,dot,line,path,lerp,arrow,flow} from '../s26/board.mjs';
import {keys} from './tap-loads.mjs';

const ink='#081d30',tile='#14334c',grey='#b9ccdc',violet='#ccafff';
const title=(s,n=32)=>text(360,40,s,pale,n);
const note=(s,c=mint,n=29)=>box(10,358,700,65,tile)+text(360,401,s,c,n);
const sub=(s,i,v='')=>s+'<tspan dy="7" font-size="70%">'+i+'</tspan>'+(v?'<tspan dy="-7">'+v+'</tspan>':'');
const frac=(x,y,w,a,b,c,n=34)=>text(x,y-15,a,c,n)+line(x-w/2,y,x+w/2,y,c,3)+text(x,y+42,b,c,n);
const model=['model','series','xs'];
const network=['xsKeys','mva','convert','network'];
const total=['combine','magnitude'];
const maximum=['max','factor','meaning','current','result'];
const duty=['rating','prospective','breaker'];
export const faultStages=[...model,...network,...total,...maximum,...duty];

const U=400,Sn=1.6e6,Sk=250e6,Xs=1000*U**2/Sk,R=1000*12500*U**2/Sn**2;
const Xt=Math.sqrt((1000*.078*U**2/Sn)**2-R**2),X=Xt+Xs,Z=Math.hypot(R,X);
const I=1.1*U/(Math.sqrt(3)*Z),current=I.toFixed(2)+' kA';
const zs=sub('jX','s'),ztr=sub('Z','TR'),zk=sub('Z','k'),ik=sub('I','kmax');
const source=(x,y)=>dot(x,y,sky,35)+dot(x,y,ink,30)+path('M'+(x-22)+' '+y+'q11 -25 22 0t22 0',sky,4);
const bolt=(x,y,t)=>'<path transform="translate('+x+' '+y+') scale('+(1+.04*Math.sin(t*5))+')" d="M17 -40L-23 5H-3L-14 40L24 -6H5Z" fill="'+gold+'"/>';

function equivalent(t,id){
 const k=model.indexOf(id),c=k===2?grey:violet;
 let s=title(['קצר תלת־מופעי בלוח הראשי','מחברים את שתי העכבות בטור','מייחסים את עכבת הרשת לצד הנמוך'][k])
  +source(58,173)+flow('M93 173H128',t,sky)
  +text(197,102,'רשת',sky,29)+text(400,102,'שנאי',c,29)+text(628,102,'לוח ראשי',pink,28)
  +box(128,137,138,72,tile,sky)+text(197,182,zs,sky,32)
  +flow('M266 173H331',t,sky)+box(331,137,138,72,tile,c)+text(400,182,ztr,c,32)
  +flow('M469 173H614',t,pink)+line(614,127,614,222,pink,10)+bolt(648,176,t);
 if(!k)return s+path('M473 232v10h134v-10',grey,3)
  +text(518,299,'מזניחים את הקטע הזה',gold,28)+note('לפי נתוני השאלה מתעלמים מעכבת הקו');
 if(k===1)return s+path('M128 222v14h341v-14',gold,3)
  +text(300,305,sub('Z','k',' = ')+sub('Z','TR',' + ')+zs,gold,34)
  +note('משתמשים בעכבת השנאי ששמרנו בסעיף א׳',mint,27);
 return s+arrow(198,226,198,270,sky,t,0,5)+text(198,327,'400 V',sky,37)
  +text(507,302,'אותו בסיס מתח',mint,31)+note('נוסחאון מה״ט · פברואר 2026 · עמ׳ 12',grey,26);
}

function grid(t,id){
 const k=network.indexOf(id),show=k===3;
 if(k<2){
  return title('היגב הרשת בצד המתח הנמוך')
   +text(178,157,sub('X','s',' ='),sky,40)
   +frac(430,143,310,k?'400²':sub('U','n','²'),k?'250 × 10⁶':sub('S','k'),sky,39)
   +keys(t,k?['400','x²','÷','(','250','×10ˣ','6',')','=']:['400','x²','÷','(','Sₖ',')'],244,k?.32:.47)
   +note(k?'250 MVA = 250 × 10⁶ VA':'מציבים מתח שלוב בוולט והספק קצר בוולט־אמפר',gold,k?33:25);
 }
 return title('מאוהם למיליאוהם')
  +text(360,112,sub('X','s',' = ')+(Xs/1000).toFixed(5)+' Ω',sky,40)
  +text(220,184,'× 1,000',gold,33)+arrow(360,137,360,202,gold,t,0,5)
  +box(121,217,478,81,tile,show?mint:dim)
  +text(360,272,sub('X','s',' = ')+(show?Xs.toFixed(2):'?')+' mΩ',show?mint:pale,38)
  +text(360,337,'1 Ω = 1,000 mΩ',grey,27)
  +note(show?'עכבת הרשת היא מדומה במודל הנתון':'מכפילים את הערך באוהם באלף',show?violet:gold,28);
}

function vector(t,id){
 const abs=id==='magnitude',unit=224/X,x=91+R*unit,y=305-Xt*unit;
 let s=title(abs?'גודל העכבה השקולה':'היגב הרשת מתווסף להיגב השנאי')
  +line(91,324,91,65,dim,3)+line(69,305,242,305,dim,3)
  +text(48,90,'jX',violet,26)+text(237,338,'R',mint,25)
  +line(91,305,x,305,mint,7)+line(x,305,x,y,violet,6)
  +line(x,y,x,y-Xs*unit*lerp(t,0,.77),sky,7)+dot(x,y,sky,4)
  +path('M'+(x+7)+' 81h16l20 -11',sky,2)+text(203,81,zs,sky,25)
  +text(178,203,sub('jX','TR'),violet,25)
  +text(474,112,'R = '+R.toFixed(5)+' mΩ',mint,31)
  +text(474,174,'X = '+Xt.toFixed(6)+'… + '+Xs,violet,29)
  +text(474,227,'≈ '+X.toFixed(6)+' mΩ',violet,31);
 if(!abs)return s+text(474,304,sub('Z','k',' = R + jX'),gold,33)
  +note('מחברים את החלקים המדומים ושומרים את הערך המלא',grey,24);
 return s+arrow(91,305,x,81,gold,t,.15,4)+text(49,210,zk,gold,28)
  +text(474,303,sub('|Z','k','| = √(R² + X²)'),gold,33)
  +note(sub('|Z','k','| ≈ ')+Z.toFixed(6)+' mΩ',gold,34);
}

function calculation(t,id){
 const k=maximum.indexOf(id);
 if(k===2){
  const a=lerp(t,.3,1.25);
  return title('מקדם מתח לחישוב קצר מרבי')
   +text(360,98,'מתח נקוב',sky,29)+box(98,121,470,46,sky)
   +text(333,155,'400 V',ink,30)+text(360,222,'מתח שקול לחישוב',gold,29)
   +box(98,243,470,46,sky)+box(568,243,47*a,46,gold,'none',5)
   +text(333,277,'1.1 × 400 = 440 V',ink,30)
   +text(594,330,'+10%',gold,27)
   +note('המקדם מייצג הנחת חישוב לגבי המתח לפני התקלה',gold,26);
 }
 if(k<2)return title(k?'המקדם לחישוב המרבי':'נוסחאון מה״ט · עמ׳ 11 · קצר תלת־מופעי',30)
  +text(169,155,(k?ik:sub('I','K3ph'))+' =',sky,38)
  +frac(464,142,322,k?sub('1.1 × U','n'):sub('U','n'),sub('√3 × Z',k?'k':'K'),k?gold:sky,37)
  +arrow(463,214,463,260,gold,t,0,5)
  +text(360,318,k?'כופלים את המתח הנקוב פעם אחת':'איזה מקדם נדרש לחישוב המרבי?',gold,31)
  +note(k?'1.1 × 400 V':'זרם הקצר תלוי בעכבה הכוללת',mint,31);
 return title('זרם הקצר התלת־מופעי המרבי')
  +text(132,155,sub('|I','kmax','| ='),sky,35)
  +frac(463,141,400,'1.1 × 400','√3 × '+Z.toFixed(6)+'…',pale,34)
  +keys(k===4?t+5.5:t,['1.1','×','400','÷','(','√3','×','|Zₖ|',')','='],231,.55)
  +text(360,334,'V ÷ mΩ = kA',grey,27)
  +note(k===4?current+'  ·  RMS':'משתמשים בגודל העכבה השמור במחשבון',k===4?mint:gold,k===4?36:27);
}

function interrupt(t,id){
 const k=duty.indexOf(id),open=k===2?lerp(t,.55,.8):0,c=open===1?dim:pink;
 const X=308+101*Math.cos(.78*open),Y=164-101*Math.sin(.78*open);
 const wire=d=>open===1?path(d,dim,6):flow(d,t,pink);
 let s=title(['זרם קצר צפוי וכושר הפסקה','כמה זרם עלול להתפתח בקצר?','איזה זרם המפסק מסוגל להפסיק?'][k])
  +source(62,164)+wire('M97 164H131')+box(131,133,94,62,tile,sky)+text(178,173,zk,sky,30)
  +wire('M225 164H308')+wire('M409 164H616')
  +line(308,164,X,Y,k===2?gold:mint,8)+dot(308,164,mint,8)+dot(409,164,mint,8)
  +line(616,117,616,212,c,9)+bolt(644,164,t)
  +text(174,98,'רשת ושנאי',sky,26)+text(377,226,'מפסק',mint,28)+text(620,102,'קצר',pink,27);
 if(open>0&&open<1)s+=path('M'+X+' '+Y+'L394 139L415 148L409 164',gold,4);
 return s+box(20,251,330,89,tile,k===2?dim:pink)+box(370,251,330,89,tile,k===1?dim:mint)
  +text(185,282,'זרם קצר צפוי',pink,26)+text(185,324,current,pale,33)
  +text(535,282,'כושר הפסקה',mint,26)+text(535,321,'נתון של המפסק',pale,26)
  +note(['מבחינים בין תוצאת חישוב לנתון ציוד','המתח והעכבה קובעים את הזרם הצפוי','בודקים את כושר ההפסקה במתח העבודה'][k],k===2?mint:gold,28);
}

export function fault(t,id){
 if(model.includes(id))return equivalent(t,id);
 if(network.includes(id))return grid(t,id);
 if(total.includes(id))return vector(t,id);
 if(maximum.includes(id))return calculation(t,id);
 if(duty.includes(id))return interrupt(t,id);
 throw Error('Unknown fault current cue '+id);
}

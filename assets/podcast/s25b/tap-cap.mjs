// Summer B 2025, Q5 · Capacitor output and transformer utilisation.
// The selected example and the ideal compensation target are separate cases.
import {mint,sky,gold,pink,pale,dim,box,text,dot,path,line,lerp,flow,arrow} from '../s26/board.mjs';
import {keys} from './tap-loads.mjs';

const P=797.8,Q=[[400,.82],[210,.9],[360,.78]].reduce((a,[s,f])=>a+s*Math.sqrt(1-f*f),0);
const pf=.92,S=P/pf,Sn=1600,Q2=P*Math.tan(Math.acos(pf)),Qc=Q-Q2;
const rated=Qc*(440/400)**2,example=250,actual=example*(400/440)**2,before=Math.hypot(P,Q);
const tile='#14334c',ink='#081d30',grey='#b9ccdc';
const title=s=>text(360,41,s,pale,32);
const note=(s,c=mint)=>box(10,356,700,67,tile)+text(360,400,s,c,29);
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+ink+'" stroke="'+c+'" stroke-width="5"/>';
const triangles=['goal','diff','input','qc','pf'];
const circuit=['local','supply','reduced'];
const voltage=['plate','actual','square','less','reverse','invert','choose','check','output'];
const calculation=['ans','open','ratio','keys','need'];
const gauges=['ask','compare','beta','before','after','divide','result','rounded'];
export const capStages=[...triangles,...circuit,...voltage,...calculation,...gauges];

function triangle(t,id){
 const initial=id==='pf',final=id==='qc',labels=id==='input';
 const k=initial?0:final?1:lerp(t,.15,1.72),x=70,y=310,w=358,v=w*Q/P,u=w*Q2/P,h=v-(v-u)*k;
 let s=title(initial?'מקדם הספק בעומס המקורי':'משולש ההספקים של המפעל');
 s+=path('M70 310L428 '+(y-v)+'V310',dim,4,'stroke-dasharray="8 9"')
   +arrow(x,y,x+w,y,mint,t,0,6)+arrow(428,y,428,y-h,gold,60,0,6)
   +line(x,y,428,y-h,sky,6)+dot(428,y-h,sky,7)
   +path('M143 310A73 73 0 0 0 '+(x+73*Math.cos(Math.atan(h/w)))+' '+(y-73*Math.sin(Math.atan(h/w))),pale,3)
   +text(189,292,'φ',pale,28)+text(250,342,'P = 797.8 kW',mint,28)
   +text(221,281-h*.49,'S',sky,35);
 if(initial){
  return s+text(567,131,'הספק תגובתי',gold,28)+text(567,177,Q.toFixed(2)+' kvar',gold,31)
    +text(567,250,'הספק מדומה',sky,27)+text(567,292,before.toFixed(2)+' kVA',sky,30)
    +note('P / S ≈ 0.82536',sky);
 }
 s+=line(440,y-v,495,y-v,dim,3)+line(440,y-h,495,y-h,dim,3);
 if(k>.03)s+=arrow(477,y-v,477,y-h,pink,60,0,5);
 s+=text(598,107,final?Qc.toFixed(2)+' kvar':'הפחתה',pink,27)
   +text(579,221,'לאחר הפיצוי',gold,26)
   +text(579,265,labels||final?Q2.toFixed(2)+' kvar':'Q₂',gold,30);
 return s+note(final?'הסוללה מספקת את ההפרש':labels?'797.8 × (0.684085… − 0.425998…)':'cos φ  ≈  0.82536   →   0.92');
}
function supply(t,id){
 const active=id!=='local',r=active?lerp(t,0,.93):0;
 let s=title('מהיכן מגיע ההספק התגובתי?')+text(90,99,'רשת',sky,30)+text(622,99,'לוחות',pale,30)
  +circle(89,161,43,sky)+path('M59 161Q74 116 89 161T119 161',sky,5)
  +box(558,120,128,86,tile,pale,8);
 for(let i=0;i<3;i++)s+=box(572+36*i,135,26,56,dim)+dot(585+i*36,150,mint,5);
 s+=flow('M134 161H355',t,sky)+flow('M355 161H556',t,gold)
  +arrow(180,134,291,134,sky,60,0,11-5*r)+arrow(406,134,515,134,gold,60,0,11)
  +text(240,99,'Q'+(active?'₂':'₁'),sky,31)+text(460,99,'Q₁',gold,31)
  +dot(355,161,gold)+path('M355 161V262M315 262H395M315 282H395M355 282V311M321 311H389',active?mint:dim,5)
  +text(225,287,'סוללת קבלים',active?mint:grey,28);
 if(active)s+=flow('M355 252V171',t,mint)+arrow(389,244,389,181,mint,t)+text(437,231,'Qc',mint,30);
 return s+note(active?'Q₂ + Qc = Q₁':'לפני הפיצוי הרשת מספקת את כל הדרישה',active?mint:sky);
}
function voltageRatio(t,id){
 const selecting=['reverse','invert'].includes(id),demo=['choose','check','output'].includes(id);
 const show=id==='output',at400=id!=='plate'&&id!=='choose';
 const k=lerp(t,.1,1.35),scale=(400/440)**2;
 let s=title(demo?'בדיקת סוללה לדוגמה':selecting?'מהתפוקה הדרושה אל הלוחית':'אותה סוללה בשני מתחים');
 const a=demo?'250 kvar':selecting?'?':'דירוג נקוב';
 const b=show?actual.toFixed(2)+' kvar':selecting?Qc.toFixed(2)+' kvar':['less','square'].includes(id)?'82.64%':'?';
 const fill=(y,v,col)=>box(199,y,478,44,tile)+box(199,y,478*v,44,col,'none',7);
 s+=text(99,117,'440 V',sky,32)+fill(84,selecting?scale+(1-scale)*k:1,sky)
   +text(420,116,a,ink,27)
   +text(99,295,'400 V',at400?mint:grey,32)+fill(262,at400?(selecting?scale:1-(1-scale)*k):0,mint)
   +text(395,294,b,at400?ink:grey,27);
 if(at400){
  s+=arrow(650,selecting?244:146,650,selecting?146:244,gold,t)
    +text(377,208,selecting?'× (440 / 400)²':'× (400 / 440)²',gold,36);
 }
 return s+note(({plate:'מתח נקוב על לוחית הסוללה',choose:'דוגמה בלבד · אין טבלת דגמים בשאלה',
  check:'250 × (400 / 440)²',output:actual.toFixed(2)+' kvar > '+Qc.toFixed(2)+' kvar',
  square:'Q ∝ U²',less:'(400 / 440)² ≈ 0.8264',reverse:'מחלקים בריבוע של יחס המתחים',
  invert:'1 / (400 / 440)² = (440 / 400)²'})[id]||'תפוקת הסוללה קטנה במתח נמוך יותר',gold);
}
function input(t,id){
 const i=calculation.indexOf(id),finished=i===4;
 const stages=['Ans','Ans × (','Ans × (440 ÷ 400','Ans × (440 ÷ 400)²',rated.toFixed(2)+' kvar'];
 const buttons=['Ans','×','(','440','÷','400',')','x²','='];
 const ranges=[[0,0],[1,2],[3,5],[6,7],[8,8]], [first,last]=ranges[i];
 const keytime=Math.min(last+.5,first+t/.46);
 let s=title('דירוג הסוללה במתח הנקוב')+box(24,68,672,97,tile,mint)
   +text(360,130,stages[i],finished?mint:pale,38)
   +keys(keytime*.4,buttons,224,.4);
 if(i===3)s+=path('M239 183V194H539V183',gold,4);
 return s+note(finished?'דירוג מחושב ב־440 וולט':i===3?'רק יחס המתחים נמצא בסוגריים':'Ans = '+Qc.toFixed(5)+'… kvar');
}
function gauge(t,id){
 const i=gauges.indexOf(id),after=i>=4,show=i>=6,read=i===7?Math.hypot(P,Q-actual):after?S:before;
 const f=after?lerp(t,0,1.45):0,load=(before+(read-before)*f)/Sn;
 if(id==='compare'){
  const k=lerp(t,0,1.42);
  return title('מה משווים בכל מקדם?')+
   text(189,104,'מקדם הספק',sky,29)+text(530,104,'מקדם העמסה',mint,29)+line(360,72,360,318,dim,3)
   +text(189,173,'P',sky,38)+line(92,195,286,195,sky,4)+text(189,245,'S',sky,38)
   +text(530,173,'S',mint,38)+line(433,195,627,195,mint,4)+text(530,245,'Sₙ',mint,38)
   +box(50,280,280,20,tile)+box(50,280,280*P/before*k,20,sky)
   +box(390,280,280,20,tile)+box(390,280,280*before/Sn*k,20,mint)+note('לפני הפיצוי · שני היחסים חסרי יחידות');
 }
 const px=v=>52+616*v,C=after?mint:sky;
 let s=title(after?'ניצול השנאי אחרי הפיצוי':'ניצול השנאי לפני הפיצוי')
  +text(360,102,'Sₙ = 1,600 kVA',pale,33)+box(52,166,616,54,tile)
  +box(52,166,616*load,54,C);
 for(let n=0;n<=4;n++)s+=line(px(n/4),224,px(n/4),239,grey,3)+text(px(n/4),271,n*25+'%',grey,25);
 s+=line(px(load),139,px(load),221,C,5)+dot(px(load),139,C,7);
 if(after)s+=line(px(before/Sn),145,px(before/Sn),226,sky,4,'stroke-dasharray="6 5"');
 s+=text(360,326,id==='ask'?'S / Sₙ = ?':'S ≈ '+read.toFixed(2)+' kVA',C,31);
 return s+note(show?'60.41%   →   '+(100*read/Sn).toFixed(2)+'%':id==='divide'?'867.17391… / 1,600':id==='after'?'797.8 / 0.92':id==='ask'?'מה משתנה כשמוסיפים סוללה?':'β = S / Sₙ',C);
}
export function cap(t,id){
 if(triangles.includes(id))return triangle(t,id);
 if(circuit.includes(id))return supply(t,id);
 if(voltage.includes(id))return voltageRatio(t,id);
 if(calculation.includes(id))return input(t,id);
 if(gauges.includes(id))return gauge(t,id);
 throw Error('Unknown capacitor illustration '+id);
}

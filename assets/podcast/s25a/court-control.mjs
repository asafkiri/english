import {mint,sky,gold,pink,pale,dim,text,box,dot,path,line,arrow,lerp,flow} from '../s26/board.mjs';

const ink='#091827',tile='#17364d',muted='#a5c3d7',violet='#d2adff';
const title=s=>text(360,44,s,pale,33);
const hint=(s,c=mint)=>box(10,364,700,56,tile)+text(360,402,s,c,31);
const dash=(d,c=muted)=>path(d,c,4,'stroke-dasharray="7 10"');
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const device=(x,y,w,name,col)=>box(x-w/2,y-25,w,50,ink,col,8)+text(x,y+10,name,col,30);
const circuit=(d,on,t,col=gold)=>on?flow(d,t,col):path(d,dim,5);
const mark=(x,y,w,h,t,c=gold)=>box(x,y,w,h,'none',c,12).replace('stroke-width="2"','stroke-width="'+(5+2*Math.sin(4*t))+'"');
function contact(x,y,w,closed,c){
 const a=(1-closed)*.45;
 return line(x,y,x+w*Math.cos(a),y-w*Math.sin(a),c,7)
  +dot(x,y,c,9)+dot(x+w,y,c,9)+dot(x,y,ink,4)+dot(x+w,y,ink,4);
}
function lamp(x,y,on,t,r=26){
 const d=r*.7;
 return (on?dot(x,y,'#ffcf732e',r+11+3*Math.sin(3*t)):'')+dot(x,y,on?gold:muted,r)
  +dot(x,y,on?'#ffe1a5':ink,r-4)+path(`M${x-d} ${y-d}l${2*d} ${2*d}m0 ${-2*d}l${-2*d} ${2*d}`,on?ink:muted,4);
}
function sun(x,y,t){
 return dot(x,y,gold,24)+`<g transform="rotate(${t*7} ${x} ${y})">`+
  repeat(8,i=>line(x,y-36,x,y-46,gold,5,`transform="rotate(${45*i} ${x} ${y})"`))+'</g>';
}

function weather(id,t){
 const move=id==='off'?0:id==='cloud'?lerp(t,0,1.5):1;
 const lit=id==='shade'||id==='disconnect';
 const cloud=dot(0,0,muted,31)+dot(-36,9,muted,22)+dot(31,6,muted,25)+box(-38,8,72,23,muted);
 return title(lit?'הפעלה ללא מגע יד אדם':'הפנסים כבויים ביום')
  +sun(210,122,t)+`<g transform="translate(${395-185*move} 126)">${cloud}</g>`
  +box(60,284,600,15,dim)+path('M532 284V109H619',muted,15)
  +box(586,110,72,24,ink,lit?gold:muted)
  +(lit?`<path d="M586 135H658L708 284H425Z" fill="${gold}" opacity=".23"/>`:'')
  +box(123,210,174,74,ink,sky)+text(210,258,'חיישן אור',sky)
  +(lit?arrow(321,247,509,247,violet,id==='shade'?t:2)+text(416,226,'פקודה',violet,29):'')
  +text(210,339,'החיישן מוזן',sky,29)+text(566,339,lit?'דולק':'כבוי',lit?gold:muted,29)
  +hint(id==='disconnect'?'דרוש ניתוק מקומי לפני טיפול':lit?'פחות אור עלול לגרום להדלקה':'הכיבוי תלוי באור שבחוץ',lit?pink:sky);
}
function purpose(id,t){
 const guard=id==='overcurrent',cut=id==='isolate',qf=id==='qf';
 const open=cut?lerp(t,0,.65):1;
 return title(qf?'מא״ז מתאים במגש העמוד':'שני תפקידים במגש העמוד')
  +box(16,79,330,256,tile)+box(374,79,330,256,tile)
  +text(181,127,'הגנה',gold)+text(539,127,'ניתוק',sky)
  +path('M58 218H304',gold)+device(181,218,136,'I >',gold)
  +text(181,307,'זרם יתר',pale,30)
  +path('M417 218H487M591 218H661',sky)+contact(487,218,104,1-open,sky)
  +text(539,307,'הפסקה יזומה',pale,30)
  +(guard||qf?mark(16,79,330,256,t,gold):'')+(cut||qf?mark(374,79,330,256,t,sky):'')
  +hint(qf?'QF · התקן אחד לשני התפקידים':guard?'המבטח פועל גם ללא התערבות אדם':cut?'מפסיקים את ההזנה לגופים':'מה תפקידו של כל אמצעי?');
}
function disconnect(id,t){
 const k=id==='double'?lerp(t,0,.8):1,pe=!['double','ln'].includes(id);
 const link=78*Math.tan(.45*k);
 let s=title('מפסק מקומי דו־קוטבי')+text(199,103,'QF',sky)+text(579,103,'גופי התאורה',pale,29);
 for(const [y,name] of [[151,'L'],[253,'N']]){
  const c=name==='L'?gold:sky;
  s+=text(32,y+10,name,c)+line(66,y,207,y,c)+contact(207,y,156,1-k,sky)+line(363,y,579,y,dim);
 }
 s+=dash(`M285 ${151-link}V${253-link}`,sky)+line(579,151,579,253,dim)+lamp(579,202,false,t,29);
 if(pe){
  s+=text(32,334,'PE',mint,29)+line(66,324,454,324,mint,7)+device(570,324,232,'מתכת העמוד',mint);
  if(id!=='answerD')s+=path('M66 324H454',mint,12,`pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-lerp(t,0,1.4)}"`);
 }
 return s+hint(pe?'מוליך ההגנה נשאר מחובר':'שני הקטבים נפתחים יחד',pe?mint:sky);
}

// The sensor output drives only A1. The dotted linkage never carries current.
function command(id,t){
 const start=['concept','control'].includes(id);
 const day=['day','open'].includes(id),out=['output','coil','magnetic'].includes(id);
 const showContact=['open','rest','magnetic'].includes(id);
 const k=id==='magnetic'?lerp(t,0,.72):0;
 const name=start||id==='supply'||id==='sensor'?'פיקוד ההדלקה':day?'אור יום':id==='rest'?'מצב מנוחה':'חשכה';
 let s=title(name)+box(182,98,191,135,tile,sky)
  +text(278,153,'PC',sky,35)+text(278,196,'חיישן אור',pale,30);
 if(start){
  s+=sun(86,159,t)+dot(634,159,pale,39)+dot(651,144,ink,38)
   +arrow(110,215,166,192,sky,t)+arrow(582,170,391,170,violet,t)
   +text(273,289,'החיישן מזהה את כמות האור',pale,31);
  return s+hint(id==='control'?'פיקוד וכוח הם שני מעגלים נפרדים':'הדלקה אוטומטית בחושך');
 }
 s+=text(25,151,'L',gold)+line(50,140,182,140,gold)+device(108,140,77,'Fc',sky)
  +text(25,274,'N',sky)+path('M50 264H567M278 233V264',sky)+dot(278,264,sky)
  +text(437,118,'OUT',out?violet:muted,27)
  +circuit('M373 140H567V173',out,t,violet)+circuit('M567 223V264H50',out,t,violet)
  +device(567,198,94,'K',out?violet:muted)+text(653,164,'A1',pale,28)+text(653,247,'A2',pale,28)
  +dot(567,264,out?violet:sky);
 if(showContact){
  s+=dash('M532 224V251M532 278V'+(325-50*Math.tan(.45*(1-k))),violet)
   +text(368,336,'K.1',violet,30)+path('M421 325H482M582 325H687',dim)+contact(482,325,100,k,violet);
 }
 if(id==='supply')s+=mark(41,78,350,204,t,sky);
 if(id==='coil')s+=mark(504,156,126,84,t,violet);
 if(id==='dark'||id==='sensor')s+=mark(169,85,217,161,t,violet);
 return s+hint(({sensor:'חיישן אור בעל שלושה חיבורים',supply:'החיישן מוזן בקביעות',day:'יציאת החיישן אינה פעילה',open:'מגע הכוח פתוח',dark:'כמות האור יורדת',output:'היציאה מעבירה מופע לסליל',coil:'מתח על הסליל · 230 וולט',rest:'ללא מתח בסליל המגע פתוח',magnetic:'המגען סוגר את מגע הכוח'})[id],out?violet:sky);
}
function power(id,t){
 const fail=id==='burn'&&t>.55;
 if(id==='power'||id==='branch'){
  const k=id==='power'?lerp(t,0,.55):1;
  return title('מעגל הכוח · מוליך המופע')
   +text(34,194,'L',gold)+circuit('M63 184H234',k===1,t)
   +device(137,184,79,'F',sky)+text(289,128,'K.1',violet)
   +contact(234,184,110,k,violet)+circuit('M344 184H473',k===1,t)
   +box(473,132,225,104,tile,k===1?gold:muted)
   +text(585,195,id==='power'?'לתאורה':'לעמוד 1',pale)
   +text(137,280,'מבטח הזנה',sky,29)+text(297,280,'מגע כוח',violet,29)
   +mark(201,84,171,148,t,violet)
   +hint(id==='power'?'זרם התאורה עובר במגע הכוח':'מגע אחד מזין עמוד אחד',gold);
 }
 let s=title('כוח · ענף לעמוד אחד')+text(24,140,'L',gold)+text(24,287,'N',sky)
  +text(84,92,'F',sky)+text(183,92,'K.1',violet)+text(310,92,'QF',sky)
  +flow('M47 130H145',t,gold)+box(59,113,50,34,ink,sky,4)+line(59,130,109,130,gold)
  +contact(145,130,76,1,violet)+flow('M221 130H269',t,gold)
  +contact(269,130,82,1,sky)+contact(269,277,82,1,sky)+dash('M310 135V272',sky)
  +flow('M269 277H47',t,sky)+flow('M351 130H660',t,gold)+flow('M660 277H351',t,sky);
 if(id==='breaker'){
  s+=mark(248,63,125,236,t,sky)+box(408,107,292,184,tile,gold)
   +text(554,191,'גופי התאורה')+text(554,238,'בעמוד',gold);
 }else for(let i=0;i<4;i++){
  const x=411+83*i,gap=i===1&&fail,lit=!gap;
  s+=circuit('M'+x+' 130V178',lit,t)+circuit('M'+x+' 230V277',lit,t,sky)
   +dot(x,130,gold)+dot(x,277,sky)+lamp(x,204,lit,t);
  if(gap)s+=mark(x-36,167,72,74,t,pink)+text(x,96,'נתק',pink,29);
 }
 s+=text(32,341,'PE',mint,29)+line(66,331,454,331,mint,6)+device(570,331,232,'מתכת העמוד',mint);
 if(id==='parallel')s+=text(539,92,'230 V',gold,32);
 return s+hint(({breaker:'הגנה וניתוק מקומי משותף',parallel:'מתח שווה על כל גוף',burn:'נתק בגוף אחד · האחרים מאירים',poleW:'ארבעה גופים של 400 ואט'})[id],id==='burn'?pink:gold);
}
function group(id,t){
 if(id==='all')return title('שלושה עמודים')+repeat(3,i=>{
  const x=127+i*233;
  return `<g opacity="${lerp(t,i*.3,.4)}">`+box(x-106,89,212,238,tile)
   +text(x,141,'עמוד '+(i+1))+repeat(4,j=>lamp(x-41+82*(j%2),197+80*Math.floor(j/2),true,t))+'</g>';
 })+hint('בכל עמוד ארבעה גופים',gold);
 const k=id==='contacts'?lerp(t,0,.64):1;
 let s=title(id==='answerE'?'החיישן מפעיל את המגען':'מגען אחד לשלושה ענפים');
 for(let i=0;i<3;i++){
  const y=111+99*i;
  s+=text(24,y+10,'L',gold)+circuit('M50 '+y+'H197',k===1,t)+device(103,y,64,'F',sky)
   +contact(197,y,79,k,violet)+text(181,y-22,'K.'+(i+1),violet,28)
   +circuit('M276 '+y+'H501',k===1,t)+device(380,y,93,'QF',sky)
   +box(501,y-30,194,60,tile,k===1?gold:muted)+text(597,y+10,'עמוד '+(i+1),pale,30);
 }
 return s+dash('M236 '+(94+17*k)+'V'+(292+17*k),violet)
  +hint(id==='total'?'שלושה עמודים · 12 גופים':'מגע לכל ענף · מוצג המופע בלבד',violet);
}

export function control(id,t){
 if(['off','cloud','shade','disconnect'].includes(id))return weather(id,t);
 if(['roles','overcurrent','isolate','qf'].includes(id))return purpose(id,t);
 if(['double','ln','pe','continuity','answerD'].includes(id))return disconnect(id,t);
 if(['power','branch','breaker','parallel','burn','poleW'].includes(id))return power(id,t);
 if(['all','contacts','answerE','total'].includes(id))return group(id,t);
 return command(id,t);
}

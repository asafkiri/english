import {box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

// 90624, Spring A 2025, question 2. Preserve the paper's positions:
// both generators share A, BB1 is on the right and BB2 is shorter.
// The highlighted lines trace contributions, not their relative magnitudes.
const panel='#153147',muted='#7891a8',bg='#091827';
const inSet=(id,keys)=>keys.split(' ').includes(id);
const circle=(x,y,r,c,w=4,fill='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'"/>';
const contact=(x,y,c)=>circle(x,y,6,c,4,bg);
const head=(x,y,angle,c)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')">'
  +path('M-9 -10L3 0L-9 10',c,6)+'</g>';
const pulse=(x,y,r,c,t)=>circle(x,y,r+3*Math.sin(3*t),c,3);
const switchLabel=(s,c)=>box(442,311,164,48,panel,c)+text(524,344,s,c,26);

function fault(x,y,t){
 return pulse(x,y,29,pink,t)+circle(x,y,23,pink,3,'#582538')
   +path('M'+(x+5)+' '+(y-15)+'l-13 16h16l-13 14',pale,5);
}

// Moving beads and arrowheads are emitted only on a conducting route.
// The one-line transformer symbol interrupts the stroke between windings.
function track(d,t,c,active=true,w=7){
 if(!active)return path(d,dim,5);
 return path(d,c,w)+path(d,pale,3.7,'stroke-dasharray="5 39" stroke-dashoffset="'+(-t*74%44)+'"');
}
function generator(y,n,t,teaser){
 return circle(58,y,36,mint,4,panel)+text(58,y+9,teaser?'G':'G'+n,pale,29)
   +track('M94 '+y+'H169',t,mint)+head(140,y,0,mint);
}
function transformer(y,n,c,teaser){
 return circle(269,y,31,c,5)+circle(307,y,31,c,5)
  +text(288,y-47,teaser?'TR':'TR'+n,c,27);
}
function isolate(x,y,end){
 // An inactive transformer is isolated on both sides, so even a closed
 // bus tie cannot backfeed its secondary or put current in its reactor.
 return line(x,y,end-6,y-26,pink,5)+contact(x,y,pink)+contact(end,y,pink);
}

const reactor='H392'+'a12 18 0 0 1 24 0'.repeat(4);
function feeder(t,n,enabled,isolated,coil,teaser,focus){
 const upper=n===1,y=upper?126:284,c=enabled?(upper?sky:gold):muted;
 let g=transformer(y,n,c,teaser);
 if(upper&&coil)g+=text(440,86,'משרן',c,27);
 if(isolated){
  g+=line(169,y,184,y,dim,5)+line(225,y,238,y,dim,5)+isolate(184,y,225);
  if(upper)g+=path('M338 126'+reactor+'H522',dim,5)+line(576,y,622,y,dim,5)+isolate(522,y,576);
  else g+=line(338,y,355,y,dim,5)+line(397,y,422,y,dim,5)+isolate(355,y,397);
  return g;
 }
 const out=upper?'M338 126'+(coil?reactor:'')+'H622':'M338 284H422';
 g+=track('M169 '+y+'H238',t,c,enabled)+track(out,t,c,enabled);
 if(enabled)g+=head(211,y,0,c)+head(upper?554:385,y,0,c);
 if(focus&&enabled)g+=path(out,c,16,'opacity=".18"')
   +path(out,pale,5,'pathLength="1" stroke-dasharray=".18 1.82" stroke-dashoffset="'+(0.18-lerp(t,.1,1.65)*1.18)+'"');
 return g;
}

function tie(t,k,direction,teaser,focus){
 const closed=k===1,c=direction>0?gold:direction<0?sky:pale;
 let g='';
 if(focus)g+=box(465,262,118,43,panel,c);
 if(closed&&direction){
  const right=direction>0;
  g+=track(right?'M422 284H622':'M622 284H422',t,c)
    +head(right?535:511,284,right?0:180,c);
 }else{
  const angle=.62*(1-k);
  g+=line(422,284,483,284,muted,6)+line(563,284,622,284,muted,6)
    +line(483,284,483+80*Math.cos(angle),284-80*Math.sin(angle),c,6);
 }
 g+=contact(483,284,c)+contact(563,284,c);
 if(teaser)return g+switchLabel('מקשר סגור',c);
 return g+box(444,310,161,50,panel,c)+text(478,344,'Q1',c,26)
    +text(555,344,closed?'סגור':k?'נסגר':'פתוח',c,26);
}

// Guide the eye first to the local branch, then across the tie. This
// overlay only applies to a fault at B with both transformers in service.
function follow(t,id){
 const local=id==='local';
 const trace=(d,c,delay,span)=>{
  const f=lerp(t,delay,span);
  return f?path(d,c,22,'opacity=".28" pathLength="1" stroke-dasharray="'+f+' 2"'):'';
 };
 return trace('M338 126'+reactor+'H622V213',sky,0,local?1.7:2.5)
   +trace('M338 284H622V213',gold,local?2.1:3.2,local?2.2:3.25);
}

// Loads are sinks in normal operation. During a fault the drawing shows
// only fault-current components; no contribution is assumed from loads.
function loads(t,up,down,backup){
 const a=backup?gold:sky;
 let g='';
 if(up){
  g+=track(backup?'M622 284V166':'M622 126V166',t,a)
    +track('M622 166H696',t,a)+head(696,166,0,a);
  if(backup)g+=head(622,210,-90,a);
 }
 if(down)g+=track('M422 284V222H477',t,gold)+head(477,222,0,gold);
 return g;
}

const captions={
 intro:'האם כל זרם הקצר עובר במקשר?',
 puzzle:'הענף הכחול מגיע ישירות · הזהוב חוצה את המקשר',
 generators:'שני הגנרטורים מזינים פס משותף',
 equipment:'כל שנאי מזין פס מתח נמוך אחר',
 analogy:'שני מקורות מתחברים לאותו פס',
 atA:'הקצר נמצא על פס המקורות',
 upstream:'ללא תרומה מהעומסים, השנאים מחוץ למסלול',
 down:'מהפס המשותף דרך השנאי העליון',
 pathB:'A  →  TR1  →  B',
 prospective:'זרם הקצר הצפוי שונה מזרם העבודה',
 limit:'כל הזרם אל הקצר עובר במשרן',
 verify:'A  →  TR1  →  L  →  B',
 tieOpen:'כשהקישור פתוח אין דרכו זרם',
 shut:'בודקים מה קורה בסגירת הקישור',
 both:'לשני הענפים אותן נקודות קצה',
 firstBranch:'בענף הראשון יש שנאי ומשרן בטור',
 secondBranch:'בענף השני יש שנאי ללא משרן',
 equivalent:'מחליפים את שני הענפים בעכבה שקולה',
 common:'היגב המקורות משותף לשני הענפים',
 combine:'את היגב המקורות מוסיפים פעם אחת',
 total:'שני הענפים מזינים את הקצר',
 question:'איזה זרם חוצה את מפסק הקישור?',
 divide:'מפל המתח שווה בשני הענפים',
 crossing:'BB2  →  Q1  →  BB1',
 bridge:'רק הזרם מהפס הנגדי עובר במקשר',
 local:'הענף העליון מגיע ישירות לנקודת הקצר',
 remote:'TR2  →  BB2  →  Q1  →  BB1',
 divider:'בקישור זורם זרם הענף ללא המשרן',
 current:'IΣ ≈ 48.22 kA     ·     I'+sub('Q1')+' ≈ 38.56 kA',
 reverse:'BB1  →  Q1  →  BB2',
 outage:'השנאי העליון מנותק משני צדדיו',
 reserve:'השנאי התחתון מזין כעת את שני הפסים',
 fullBackup:'כל הזרם אל הקצר עובר דרך המקשר',
 backupCalc:'TR2  →  BB2  →  Q1  →  BB1',
 backupValue:'IΣ = I'+sub('Q1')+' ≈ 42.35 kA',
 reverseBackup:'הגיבוי בכיוון ההפוך עובר דרך המשרן',
 minimum:'בודקים אילו מצבי גיבוי מותרים',
 ordinary:'גם זרם העבודה עובר במשרן בענף העליון',
 answer:'שני הענפים מתחילים באותו פס',
 shared:'הגנרטורים משותפים לשני הענפים',
 once:'מוסיפים את היגב המקורות פעם אחת',
 end:'בכל תרחיש בודקים מי חוצה את הקישור'
};
function sub(s){return '<tspan baseline-shift="-24%" font-size="73%">'+s+'</tspan>'}
function caption(id){
 const panelBar=box(7,372,706,53,panel);
 if(id==='backupRating'){
  return panelBar+text(192,408,'42.35 kA &gt; 40 kA',pink,31)
    +text(541,408,'לא מספיק בגיבוי',pink,28);
 }
 return panelBar+text(360,409,captions[id],pale,28);
}

export function network(t,id){
 // Keep the winding legible beside the two-line conversion and its quiz.
 if(id==='micro'){
  const winding='M42 228H160'+'a50 74 0 0 1 100 0'.repeat(4)+'H678';
  return text(360,96,'50 Hz',pale,86)
   +track(winding,t,gold,true,15)+dot(42,228,sky,16)+dot(678,228,sky,16)
   +text(360,376,'34.83 µH',mint,104);
 }
 const teaser=inSet(id,'intro puzzle');
 const coil=!inSet(id,'generators equipment analogy atA upstream down pathB prospective');
 const faultA=inSet(id,'atA upstream'),reverse=inSet(id,'reverse reverseBackup');
 const single=inSet(id,'pathB prospective limit verify');
 const backup=inSet(id,'outage reserve fullBackup backupCalc backupValue backupRating minimum');
 const lowerOff=id==='reverseBackup';
 const normal=inSet(id,'generators equipment analogy down tieOpen ordinary outage reserve');
 const closing=id==='shut'||id==='reserve';
 const k=closing?lerp(t,.12,1.05):Number(!faultA&&!single&&!normal);
 const closed=k===1;
 const short=!normal&&!faultA&&(id!=='shut'||t>=2.25);
 const up=!faultA&&!backup,down=!faultA&&!single&&!lowerOff;
 // A power-flow arrow across Q1 is possible only after contact closure.
 const direction=closed&&(short||id==='reserve')?(reverse?-1:1):0;
 const common=inSet(id,'generators analogy common combine shared answer once');
 const high=inSet(id,'down pathB limit verify firstBranch local ordinary');
 const low=inSet(id,'secondBranch remote divider');
 const focus=inSet(id,'question bridge crossing remote current backupValue backupRating');
 const title=id==='backupRating'?'כושר ניתוק ב־400 וולט · גיבוי':
   faultA?'קצר בפס הגנרטורים':reverse?'קצר בפס השמאלי':id==='outage'?'הוצאת השנאי העליון משירות':
   backup?(short?'גיבוי דרך השנאי התחתון · קצר מימין':'גיבוי דרך השנאי התחתון'):
   single?'קצר בפס הימני · הקישור פתוח':short?'קצר בפס הימני · הקישור סגור':
   id==='shut'?'חיבור שני הפסים':'עבודה רגילה · שני פסים נפרדים';
 let g=text(360,38,title,pale,30);
 if(common)g+=box(9,60,184,298,panel,mint);
 if(high||id==='equipment')g+=box(229,54,coil?277:120,109,panel,sky);
 if(low||id==='equipment')g+=box(229,204,120,124,panel,gold);
 if(inSet(id,'puzzle bridge local end'))g+=follow(t,id);
 g+=line(169,81,169,346,mint,11)+text(115,218,'A',mint,30)
   +line(622,89,622,350,muted,11)+line(422,206,422,350,muted,11)
   +text(622,77,teaser?'ימין':'BB1',pale,28)
   +text(422,190,teaser?'שמאל':'BB2',pale,28)
   +generator(126,1,t,teaser)+generator(284,2,t,teaser);
 if(faultA){
  g+=track('M169 126V212',t,mint)+track('M169 284V212',t,mint)
    +head(169,166,90,mint)+head(169,256,-90,mint);
 }else if(!down||!up){
  // With just one active branch, the other generator still feeds it via A.
  g+=track(up?'M169 284V126':'M169 126V284',t,mint)
    +head(169,208,up?-90:90,mint);
 }
 g+=feeder(t,1,up,backup,coil,teaser,high)
  +feeder(t,2,down,lowerOff,false,teaser,low)
  +tie(t,k,direction,teaser,focus);
 if(faultA)g+=fault(169,212,t);
 else if(short){
  if(reverse){
   g+=track('M622 126V284',t,sky)+head(622,210,90,sky)
     +track('M422 284V228',t,lowerOff?sky:pink)
     +head(422,267,-90,lowerOff?sky:pink)+fault(422,228,t);
  }else{
   if(up)g+=track('M622 126V213',t,sky)+head(622,168,90,sky);
   if(direction)g+=track('M622 284V213',t,gold)+head(622,256,-90,gold);
   g+=fault(622,213,t)+text(680,224,'B',pink,30);
  }
  if(!teaser&&closed){
   if(up)g+=text(557,108,'I₁',sky,30);
   if(down)g+=text(374,258,'I₂',gold,30);
   if(focus||reverse)g+=text(523,245,'I'+sub('Q1'),reverse?sky:gold,30);
  }
 }else{
  g+=loads(t,up||closed,down,backup);
  if(!backup)g+=dot(622,213,pale,6)+text(664,223,'B',pale,28);
 }
 g+=dot(169,126,mint)+dot(169,284,mint)+dot(422,284,down?gold:lowerOff?sky:muted);
 if(common)g+=pulse(169,205,15,mint,t);
 return g+caption(id);
}

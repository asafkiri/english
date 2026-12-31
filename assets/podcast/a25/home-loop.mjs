import {box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const panel='#153147',metal='#adc7db',ink='#091827';
const bottom=(s,c=pale)=>box(8,374,704,51,panel)+text(360,410,s,c,29);
const trace=(d,c,k,w=8)=>k<=0?'':path(d,c,w,k>=1?'':'pathLength="1" stroke-dasharray="'+k+' 2"');
const ring=(x,y,c,t,r=14)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(r+3*Math.sin(4*t))+'" stroke="'+c+'" stroke-width="4" fill="none"/>';
const terminal=(x,y,c)=>dot(x,y,c,8)+dot(x,y,ink,3);

// Part C starts by counting conductors. The tracing here is a cable
// identification aid. Only the loop view below has current-direction arrows.
const wireNotes={
 connect:'מה קורה למוליך הרביעי בפילר?',
 system:'TN-C-S',
 combined:'מוליך אחד משמש לאפס ולהגנה',
 common:'C  ·  Combined',
 sep:'S  ·  Separated',
 split:'בפילר מחברים את המוליך המשולב לפס ההארקות',
 separate:'מוליך הגנה ומוליך אפס נפרדים',
 five:'שלושה מופעים, אפס והגנה',
 tn:'נקודת איפוס אחת בפילר',
 ban:'בבית אסור לגשר בין האפס להארקה',
 wiringSum:'TN-C-S'
};
export function wiring(t,id){
 const count=id==='connect',early=count||id==='system';
 const shared=id==='combined'||id==='common',divided=!early&&!shared;
 const all=id==='five'||id==='wiringSum',ban=id==='ban';
 let g=box(285,56,125,304,panel,id==='split'?gold:dim)
   +text(136,40,'רשת · 4 גידים',pale,29)+text(347,40,'פילר',gold,30)
   +text(574,40,'בית · 5 גידים',pale,29);
 for(let i=0;i<3;i++){
  const y=87+i*54,label='L'+(i+1),c=all||count?gold:metal;
  g+=text(53,y+10,label,c,28)+text(666,y+10,label,c,28)
    +line(103,y,612,y,dim,5)
    +trace('M103 '+y+'H612',c,lerp(t,i*.42,1.1),6)
    +terminal(103,y,c)+terminal(612,y,c);
 }
 const pen='M103 296H'+(divided?347:285);
 const penColor=early?metal:mint;
 g+=text(53,306,early?'4':'PEN',penColor,28)+path(pen,penColor,7)
   +terminal(103,296,penColor);
 if(!early)g+=trace(pen,sky,lerp(t,0,1.25),8)
    +path(pen,mint,8,'stroke-dasharray="14 16"');
 if(!divided)g+=text(347,313,'?',gold,51);
 else g+=line(347,259,347,333,metal,15)+dot(347,296,gold,9);
 for(const [i,y] of [259,333].entries()){
  const c=divided?(i?mint:sky):metal,x=divided?347:410;
  const delay=all?1.35+i*.39:id==='separate'?(i?0:1.28):id==='split'?1.3:0;
  const k=lerp(t,delay,1.12);
  g+=line(x,y,612,y,dim,5)+trace('M'+x+' '+y+'H612',c,k,8)
    +terminal(612,y,c)+text(666,y+10,divided?['N','PE'][i]:String(i+4),c,29);
  if(divided&&i&&k>0)g+=line(x,y,x+265*k,y,'#ffe266',4,'stroke-dasharray="10 12"');
  if(divided)g+=terminal(347,y,c);
 }
 if(divided&&!ban)g+=ring(347,296,gold,t,19);
 if(ban){
  // The crossed-out symbol floats in the gap. No N–PE wire is drawn.
  g+=ring(514,296,pink,t,24)+path('M502 284l24 24m0 -24l-24 24',pink,6);
 }
 return g+bottom(wireNotes[id],ban?pink:early?gold:mint);
}

// One secondary winding of the transformer. The oven is the example used
// in the recording. It has a resistive load between L and N and a separate
// PE terminal on its casing. Only the fault bridges L to the metal.
const winding='M78 277V249'+'a19 17 0 0 0 0 -34'.repeat(4)+'V86';
const load='M577 114V212H274V277';
const fault='M577 114H600L618 97L630 131L649 114H691';
const body='M691 114V277H560',pe='M560 277H426';
// Each entry starts at the previous endpoint. Highlight the next conductor
// only on its own spoken cue, including the last turn back to the L terminal.
const route=[
 ['phase','M78 86H192',gold,1.45],
 ['mainFuse','M192 86H291',gold,1.2],
 ['bus','M291 86H343V114H389',gold,1.35],
 ['branch','M389 114H483',gold,1.35],
 ['oven','M483 114H577',gold,.72],
 ['oven',fault,pink,1.05,.72],
 ['protect',body,pink,1.25],
 ['protect',pe,mint,1.32,1.25],
 ['pillar','M426 277H274',mint,2],
 ['return','M274 277H221',sky,1.45],
 ['star','M221 277H78',sky,3.1],
 ['coil',winding,sky,3.35]
];
const cues=['outline','touch','origin','phase','mainFuse','bus','branch','oven',
 'protect','house','pillar','return','star','coil','closed','earthPath'];
const captions={
 normal:'בפעולה תקינה הזרם חוזר במוליך האפס',
 outline:'מופע אחד של השנאי ומעגל התנור',
 touch:'פגם בבידוד · המופע נוגע במעטפת',
 origin:'מתחילים בהדק המופע של השנאי',
 phase:'מוליך המופע אל לוח הבית',
 mainFuse:'דרך המבטח הראשי של הבית',
 bus:'מפס הצבירה אל המעגל היוצא',
 branch:'דרך המא״ז של מעגל התנור',
 oven:'ממוליך המופע לגוף המתכתי',
 protect:'מהמעטפת למוליך ההגנה של השקע',
 house:'אל פס ההארקות בלוח הבית',
 pillar:'מפס ההארקות בבית לנקודת האיפוס בפילר',
 return:'דרך המוליך המשותף ברשת',
 star:'נקודת הכוכב של השנאי מוארקת',
 coil:'מהכוכב דרך הליפוף להדק המופע',
 closed:'לולאת התקלה · המסלול המתכתי העיקרי',
 earthPath:'מסלול מקביל דרך הקרקע'
};
function oven(){
 // Break the left edge of the case twice for the insulated L and N entries.
 return box(540,66,151,211,panel,'none',4)
  +path('M540 96V66H691V277H560M540 258V231M540 193V132',metal,6)
  +box(611,151,61,78,ink,dim,6)+line(620,166,663,166,metal,5)
  +path('M622 211q-6 -6 0 -13t0 -13m19 26q-6 -6 0 -13t0 -13m19 26q-6 -6 0 -13t0 -13',gold,3)
  +dot(628,254,metal,8)+dot(658,254,metal,8)
  +line(577,114,577,212,metal,4)+box(565,136,24,54,ink,metal,2)
  +box(500,89,27,210,'#233d52','none',6);
}
function tip(x,y,angle,c){
 return '<g transform="translate('+x+' '+y+') rotate('+angle+')">'+path('M-10 -10L4 0L-10 10',c,6)+'</g>';
}
function moving(d,t){
 return path(d,pale,4,'stroke-dasharray="5 49" stroke-dashoffset="'+(-t*72%54)+'"');
}
const join=parts=>parts.map((s,i)=>i?s.replace(/^M\d+ \d+/,''):s).join('');

export function loop(t,id){
 const normal=id==='normal',step=cues.indexOf(id);
 const reached=k=>step>=cues.indexOf(k);
 const active=k=>normal||reached(k)?gold:metal;
 const onCase=reached('touch'),full=reached('closed');
 let g=box(180,55,314,92,panel,dim)
   +text(78,39,'שנאי',sky,27)+text(235,39,'ראשי',active('mainFuse'),27)
   +text(344,39,'פס צבירה',active('bus'),26)+text(449,39,'מא״ז',active('branch'),26)
   +text(615,39,'תנור',onCase?pink:pale,28)
   +box(192,63,99,46,ink,active('mainFuse'),6)+box(389,91,94,46,ink,active('branch'),6)
   +line(343,68,343,132,active('bus'),12)
   +line(36,113,36,248,dim,6)+line(48,113,48,248,dim,6)
   +text(123,70,'L',gold,30)+oven()+text(522,39,'שקע',metal,25)
   +text(238,138,'63 A',active('mainFuse'),24)+text(438,83,'C16',active('branch'),24)
   +path('M577 212H274V277',sky,5,'stroke-dasharray="11 10"')
   +text(377,199,'N',sky,27)+text(168,257,'PEN',sky,28)
   +text(349,257,'PE',mint,27)+text(473,257,'PE',mint,27)
   +text(144,314,'כוכב',sky,26)+text(274,314,'פילר',mint,26)
   +text(481,314,'פס ביתי',mint,25)+text(622,314,'מעטפת',metal,26)
   +line(252,277,296,277,metal,15)+line(403,277,449,277,metal,15);
 // A separate earth path is optional. No soil current is depicted by a
 // solid line and the main return never depends on the two electrodes.
 g+=box(16,327,681,36,'#3d3427')+text(594,354,'קרקע',metal,25);
 for(const x of [78,426]){
  g+=path('M'+x+' 277V350',metal,4)+line(x,329,x,353,gold,11);
 }
 if(id==='earthPath')g+=path('M426 341Q251 365 78 341',gold,4,'stroke-dasharray="7 12" stroke-dashoffset="'+(-t*42%19)+'"');
 for(const [i,[key,d,c,span,delay=0]] of route.entries()){
  if(d===fault&&!onCase)continue;
  if(d!==body)g+=path(d,d===fault?pink:d===winding?metal:dim,d===fault?6:5);
  const k=normal?(i<5||i>=9?1:0):id===key?lerp(t,delay,span):Number(reached(key));
  g+=trace(d,c,k);
 }
 if(normal){
  g+=path('M577 114V136M577 190V212H274V277',sky,6)
    +moving(join([...route.slice(0,5).map(a=>a[1]),load,'M274 277H78',winding]),t)
    +tip(433,212,180,sky);
 }else if(full||id==='coil'&&t>=3.35){
  g+=moving(join(route.map(a=>a[1])),t);
 }
 for(const [x,y] of [[208,86],[275,86],[404,114],[468,114]]){
  g+=terminal(x,y,x<300?active('mainFuse'):active('branch'));
 }
 // Three distinct contacts in the socket, no link across them.
 for(const [y,c] of [[114,gold],[212,sky],[277,mint]])g+=terminal(513,y,c);
 g+=dot(78,86,gold)+dot(78,277,sky)+dot(577,114,gold,6)
  +dot(274,277,gold,9)+dot(426,277,mint)+terminal(560,277,mint);
 if(onCase)g+=dot(691,114,pink,8);
 if(id==='touch'||id==='oven')g+=ring(691,114,pink,t,17);
 if(id==='origin'||id==='coil')g+=ring(78,86,gold,t);
 if(id==='house')g+=ring(426,277,mint,t);
 if(id==='pillar'&&t>=2)g+=ring(274,277,gold,t);
 if(id==='star'&&t>=3.1)g+=ring(78,277,sky,t);
 // Arrowheads follow the current trace and stop short of the next device.
 const advance=(key,delay,span)=>id===key?lerp(t,delay,span):1;
 if(normal||reached('phase'))g+=tip(92+60*advance('phase',.15,.8),86,0,gold);
 if(reached('protect')){
  if(id!=='protect'||t>.1)g+=tip(691,135+80*advance('protect',.1,.4),90,pink);
  if(id!=='protect'||t>1.9)g+=tip(492-30*advance('protect',1.9,.38),277,180,mint);
 }
 if(reached('pillar')&&(id!=='pillar'||t>.5))g+=tip(387-49*advance('pillar',.5,.8),277,180,mint);
 if(normal||reached('star'))g+=tip(221-73*advance('star',0,1.7),277,180,sky);
 if(normal||reached('coil'))g+=tip(114,234-74*advance('coil',.35,1.65),-90,sky);
 const c=id==='touch'||id==='oven'?pink:full?mint:pale;
 return g+bottom(captions[id],c);
}

import {box,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const panel='#142f45',soil='#3d3427',metal='#bed2e2';
const footer=(s,c=pale)=>box(10,377,700,48,panel)+text(360,411,s,c,28);
const head=(s,c=pale)=>text(360,42,s,c,32);

// A highlight follows the narration; the circuit remains complete even on seek.
function trace(d,t,delay,span,c){
 const f=lerp(t,delay,span);
 if(!f)return '';
 return path(d,c,9,'pathLength="1" stroke-dasharray="'+f+' 2"');
}
function incoming(t){
 let g=head('מארון החלוקה אל הבית')
   +box(18,87,176,252,panel,sky)+box(526,87,176,252,panel,mint)
   +text(106,197,'ארון',pale,30)+text(106,236,'חלוקה',sky,30)
   +text(614,197,'לוח',pale,30)+text(614,236,'ראשי',mint,30);
 for(const [i,label] of ['L1','L2','L3','?'].entries()){
  const y=118+63*i,c=i===3?gold:sky;
  g+=line(194,y,526,y,'#3e5869',5)
    +trace('M194 '+y+'H526',t,[10,11,12,14][i],1.35,c)
    +dot(194,y,c,7)+dot(526,y,c,7)
    +box(310,y-23,100,46,i===3?'#533a23':panel,c)+text(360,y+11,label,c,32);
 }
 return g+footer('מה תפקיד המוליך הרביעי?',gold);
}
function recap(t){
 let g=head('ארבעה מוליכים בשתי האפשרויות');
 for(const [i,x] of [14,368].entries()){
  const c=i?sky:mint;
  g+=box(x,71,338,275,panel,c)
    +text(x+169,123,i?'TT':'TN-C-S',c,39)
    +text(x+169,176,i?'אפס בלבד':'אפס והגנה יחד',pale,29)
    +text(x+169,234,i?'N':'PEN',c,40)
    +line(x+51,262,x+51+236*lerp(t,.35*i),262,c,5)
    +text(x+169,310,i?'חזרה דרך הקרקע':'בעיקר דרך המתכת',pale,28);
 }
 return g+footer('לא פותחים לוח לצורך הזיהוי',gold);
}

// One phase of the transformer and the washing machine mentioned in the
// recording. L and N feed the load through insulated gaps in the metal case.
const winding='M73 229V217q42 0 42 -12t-42 -12q42 0 42 -12t-42 -12q42 0 42 -12t-42 -12V116';
const live='M73 116H550',neutral='M73 229H350';
const fault='M550 116H608L627 104L641 130L658 116H684V285H554';
const pe='M554 285H350',bond='M350 285V229',pen='M350 229H73';
const earth='M350 285V337Q211 376 73 337V229';
function appliance(){
 return box(504,93,180,192,'#132b3c','none',0)
   +path('M504 99V93H684V285H504V245M504 213V132',metal,6)
   +path('M550 116V143M550 199V229',pale,5)
   +box(536,143,28,56,'#293f54',pale,3)
   +dot(624,189,metal,41)+dot(624,189,'#142f45',34)
   +path('M599 193Q612 178 624 193T649 193',sky,4)
   +box(535,250,87,11,metal)+dot(652,255,mint,7)
   +text(595,78,'מכונת כביסה',pale,26);
}
function network(t,tt,active){
 const method=tt?'TT':'TN-C-S';
 let g=box(14,4,173,53,panel,tt?sky:mint)+text(100,42,method,tt?sky:mint,32)
  +text(450,41,tt?'אפס נפרד ממוליך ההגנה':'אפס והגנה עד נקודת הפיצול',pale,29)
  +text(97,91,'ליפוף שנאי',pale,26)+text(235,102,'L1',pink,28)
  +appliance()+path(winding,pale,5)+path(live,pink,5)
  +path(neutral,tt?sky:gold,5)+line(350,229,550,229,sky,5)
  +text(217,212,tt?'N':'PEN',tt?sky:gold,31)+text(431,212,'N',sky,29)
  +path(pe,mint,5)+text(431,272,'PE',mint,29)
  +text(184,267,'אפס השנאי',pale,25)
  +box(10,315,700,53,soil)+text(535,352,'שתי אלקטרודות באדמה',gold,26)
  +line(73,229,73,346,metal,5)+line(350,285,350,346,metal,5)
  +line(73,326,73,351,gold,13)+line(350,326,350,351,gold,13)
  +path('M312 285H387',mint,9)
  +text(247,308,'פס השוואה',mint,24);
 if(!tt)g+=path(bond,gold,6)+text(346,202,'איפוס',gold,26);
 if(!active){
  // Emphasize the fourth conductor first and then the separated branches.
  g+=trace(neutral,t,tt?1.2:3.5,2.4,tt?sky:gold)
    +trace('M350 229H550',t,tt?3.6:10,1.75,sky)
    +trace(tt?'M350 337V285H554':'M350 229V285H554',t,tt?7.7:8.2,1.7,mint);
 }else{
  // Show one instantaneous direction. In TN the metallic route is the
  // dominant branch, with a parallel path through the bonded electrode.
  const steps=tt?
    [[winding,0,.45,sky],[live,.45,.75,pink],[fault,1.2,.8,pink],
     [pe,2,.5,mint],[earth,2.5,1.95,gold]]:
    [[winding,1.5,1.85,sky],[live,3.35,2,pink],[fault,5.35,3.75,pink],
     [pe,9.1,3.7,mint],[bond,12.8,2.7,gold],[pen,15.5,4.4,gold]];
  g+=path(fault,pink,4,'stroke-dasharray="8 7"')+dot(684,116,pink,11);
  for(const [d,delay,span,c] of steps)g+=trace(d,t,delay,span,c);
  // White markers move along the continuous loop after the first trace.
  const circuit=steps.map(([d],i)=>i?d.replace(/^M\d+ \d+/,''):d).join('');
  const end=tt?4.45:19.9;
  if(t>=end)g+=path(circuit,pale,5,'stroke-dasharray="5 50" stroke-dashoffset="'+(-((t-end)*74)%55)+'"');
  g+=text(358,162,'מגע מופע בגוף',pink,26)
    +path('M295 107L309 116L295 125M481 276L467 285L481 294',pale,5);
  if(tt)g+=path('M211 344L197 355L211 364',pale,5);
  else g+=path('M261 220L247 229L261 238',pale,5);
 }
 g+=dot(73,229,pale)+dot(550,116,pink)+dot(554,285,mint)+dot(350,285,mint);
 if(!tt)g+=dot(350,229,gold);
 if(tt)return g+footer(active?'חזרה דרך שתי אלקטרודות והקרקע':'אין גישור בין האפס לפס ההשוואה',sky);
 return g+footer(active?'המסלול העיקרי עובר במוליך המשולב':'אחרי הפיצול האפס וההגנה נפרדים',mint);
}

export function evReturn(t,id){
 if(id==='e')return incoming(t);
 if(id==='safe')return recap(t);
 return network(t,id==='tt'||id==='soilReturn',id==='return'||id==='soilReturn');
}

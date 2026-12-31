import {arrow,box,dim,dot,gold,ground,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const panel='#152f46',bg='#091827',muted='#92acc4';
const note=(s,c=pale)=>box(10,375,700,50,panel)+text(360,410,s,c,30);
const halo=(x,y,c,t,d=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(14+6*lerp(t,d,.6))+'" fill="none" stroke="'+c+'" stroke-width="4" opacity="'+lerp(t,d,.6)+'"/>';
function trace(points,c,t,d=0,span=1.4){
 const k=lerp(t,d,span);
 return k?path(points,c,8,'pathLength="1" stroke-dasharray="'+k+' 2"'):'';
}
function ac(x,y){
 return dot(x,y,pale,25)+dot(x,y,bg,21)+path('M'+(x-14)+' '+y+'q7-19 14 0t14 0',pale,3);
}
function impedance(x,y,angle,c){
 return '<g transform="translate('+x+' '+y+') rotate('+angle+')">'+box(-37,-14,74,28,panel,c,1)+'</g>';
}

const views={
 division:'fractions',
 warning:'safety',danger:'safety',
 full:'why',plug:'why',reactance:'why',
 labels:'law',
 branchSize:'one',oneAngle:'one',oneResult:'one',
 twoAngle:'two',twoResult:'two',
 cutA:'c',
 parallel:'paths',
 equation:'node',
 grounded:'direction',
 fixed:'map',condition:'map',
 line60:'smaller',
 star:'change',ratio:'change',watts:'change',triple:'change'
};
const captions={
 intro:'אין לגעת במוליך מנותק',safety:'גם אחרי הנתק עלול להישאר מתח מסוכן',
 map:'מקור בכוכב ועומס במשולש',marks:'שתי הנקודות על הקו הראשון',
 a:'זרם הקו מגיע לקודקוד המשולש',law:'I₁ + I₃₁ = I₁₂',fractions:'כיווני הייחוס של זרמי הענפים',
 one:'I₁₂  ·  B → 2',two:'I₃₁  ·  3 → B',whyNot:'לזרמים שווי גודל יש זוויות שונות',
 result:'זרם הקו מתקבל מהפרש זרמי הענפים',check:'חיסור של שני זרמים בעלי גודל שווה',
 verify:'משווים את גודל זרם הקו לגודל זרם הענף',
 c:'רק הקו הראשון נפתח בנקודה A',paths:'שני מסלולים בין מופע 2 למופע 3',
 direction:'מתח בנקודה O ביחס לנקודה B',answer:'החלפת סדר הנקודות הופכת את הסימן',
 impedance:'מתח הענף נשמר כשהתדר משתנה',smaller:'זרם הענף וזרם הקו בתדר החדש'
};

// The crossover above B is insulated. A gap at A interrupts only L1.
// Paths are traced with respect to time in the current cue, including on seek.
export function deltaCircuit(t,cue){
 const id=views[cue]||cue;
 if(id==='node'||id==='simplify')return junction(t,id);
 if(id==='why')return series(t);
 if(id==='change')return comparison(t);
 const warning=id==='intro'||id==='safety',polarity=id==='direction'||id==='answer';
 const open=warning||polarity||id==='c'||id==='paths';
 const both=['law','fractions','whyNot','result','check','verify'].includes(id);
 const right=both||id==='one'||id==='impedance'||id==='smaller',left=both||id==='two';
 const lineCurrent=both||id==='a'||id==='smaller';
 const gap=id==='c'||id==='intro'?18+18*lerp(t,0,.5):open?36:0;
 const L1='M116 210H22V52H'+(306-gap),stub='M'+(306+gap)+' 52H500V150';
 const L2='M116 210L224 106H481Q500 72 519 106H692V322H629';
 const L3='M371 322H224L116 210';
 const viaB='M629 322L500 150L371 322',direct='M629 322H371';
 let g=path(L1,pale)+path(stub,open?muted:pale)+text(66,35,'L₁',pale,30)
   +text(306,27,'A',open?pink:pale,29);
 if(open){
  g+=dot(306-gap,52,pink)+dot(306+gap,52,pink)+path('M296 42l20 20m0-20l-20 20',pink,4);
  if(!warning)g+=text(422,35,'I₁ = 0',pink,29);
 }else{
  if(id==='marks'||id==='map')g+=trace(L1,mint,t)+trace(stub,mint,t,1.4)+halo(306,52,mint,t,.9)+halo(500,150,mint,t,2.3);
  g+=dot(306,52,pale);
  if(lineCurrent)g+=arrow(355,52,460,52,mint,t)+text(410,35,'I₁',mint);
 }
 g+=dot(500,89,bg,8)+path(L2,pale)+path(L3,pale)
   +path(viaB,muted)+path(direct,muted);
 if(open){
  // Follow both closed paths through the star winding pair. There is no
  // grounding conductor in the current loop and no path across the break.
  const u=warning?t-.4:t;
  g+=trace(L2,sky,u,0,1.6)+trace(viaB,mint,u,1.6,1.6)
    +trace(L3,sky,u,3.2,.8)+trace(direct,gold,u,4,1.1)
    +halo(500,150,mint,u,2.1);
 }else{
  if(right)g+=trace('M500 150L629 322',sky,t)+arrow(510,163,537,199,sky,t)+text(586,183,'I₁₂',sky);
  if(left)g+=trace('M371 322L500 150',gold,t)+arrow(463,199,490,163,gold,t,.25)+text(414,183,'I₃₁',gold);
  if(id==='a')g+=halo(500,150,mint,t,.7);
 }
 const c31=open?mint:left?gold:muted,c12=open?mint:right?sky:muted,c23=open?gold:muted;
 g+=ac(68,210)+ac(170,158)+ac(170,266)
   +line(116,210,116,339,muted,4)+ground(116,339)+dot(116,210,pale)
   +text(107,172,'O',polarity?gold:pale)+text(246,146,'L₂')+text(252,304,'L₃')
   +impedance(435.5,236,-53.13,c31)+impedance(564.5,236,53.13,c12)+impedance(500,322,0,c23)
   +text(358,246,'Z₃₁',c31)+text(642,246,'Z₁₂',c12)+text(500,366,'Z₂₃',c23)
   +dot(371,322,pale)+dot(629,322,pale)+dot(500,150,mint)
   +text(371,360,'3')+text(629,360,'2')+text(459,151,'B',mint);
 if(polarity)g+=halo(116,210,gold,t)+text(78,173,'+',gold,37)+text(430,152,'−',mint,37);
 return g+note(captions[id]||captions.map,warning?pink:open?mint:pale);
}

// Redraw the two paths between L2 and L3. The current references here
// point out of B by definition, unlike the cyclic references before the cut.
function junction(t,id){
 const equal=id==='simplify',left=equal?mint:gold,right=equal?mint:sky;
 const head=equal?'שתי העכבות בטור שוות':'כיווני הייחוס בצומת B';
 const g=text(360,43,head)+path('M78 199V129H360',left)+path('M642 199V129H360',right)
   +path('M78 199V290H642V199',dim)+text(38,210,'L₃')+text(682,210,'L₂')
   +dot(78,199,pale)+dot(642,199,pale)+dot(360,129,mint,10)+text(360,91,'B',mint)
   +impedance(180,129,0,left)+impedance(540,129,0,right)+impedance(360,290,0,muted)
   +text(180,94,'Z₃₁',left)+text(540,94,'Z₁₂',right)+text(360,347,'Z₂₃',muted)
   +halo(360,129,mint,t)+arrow(331,129,234,129,left,t,.35)+arrow(389,129,486,129,right,t,.7)
   +text(360,230,equal?'Z₁₂ = Z₃₁':'I₁ = 0',equal?mint:pink,38);
 return g+note(equal?'אפשר לכפול את המשוואה בעכבה המשותפת':'מגדירים את שני הזרמים כיוצאים מהצומת');
}

function series(t){
 const wire='M65 197H655',coil='M400 197'+('a19 23 0 0 1 38 0').repeat(4);
 return text(360,45,'הגדלה של ענף אחד במשולש')
   +path(wire,pale)+trace(wire,sky,t)+box(171,174,132,46,panel,sky,2)
   +box(400,165,152,46,bg,'none',0)+path(coil,gold)
   +dot(65,197,mint)+dot(655,197,mint)+text(65,160,'L₁')+text(655,160,'L₂')
   +text(237,130,'R',sky,36)+text(476,130,'L',gold,36)
   +path('M65 244v30H655V244',muted,4)+text(360,337,'|U₁₂| = 400 V',mint,38)
   +note('המתח השלוב פועל על הנגד והסליל יחד');
}

// Same components, different terminals. Follow one highlighted branch
// from a line-to-star voltage to a line-to-line voltage.
function comparison(t){
 let g=line(360,23,360,356,dim,2)+text(181,44,'כוכב',sky,34)+text(539,44,'משולש',mint,34);
 for(const [x,delta,c] of [[181,false,sky],[539,true,mint]]){
  const a=x-126,b=x+126;
  g+=text(x,92,'L₁')+text(a,355,'L₃')+text(b,355,'L₂')
    +dot(x,113,pale)+dot(a,312,pale)+dot(b,312,pale);
  if(delta){
   g+=path('M'+x+' 113L'+a+' 312H'+b+'Z',muted)
     +trace('M'+x+' 113L'+b+' 312',c,t,.7)
     +impedance(x-63,212.5,-57.66,muted)+impedance(x+63,212.5,57.66,c)+impedance(x,312,0,muted);
  }else{
   g+=path('M'+a+' 312L'+x+' 230L'+b+' 312M'+x+' 230V113',muted)
     +trace('M'+x+' 113V230',c,t)+dot(x,230,c)+impedance(x,171.5,90,c)
     +impedance(x-63,271,-33.06,muted)+impedance(x+63,271,33.06,muted);
  }
 }
 return g+note('אותן עכבות באותה רשת, מתח שונה על כל ענף');
}

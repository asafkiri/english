import {arrow,box,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const muted='#adc7d9',track='#325168',panel='#142e43',ink='#091827';
const reveal=(d,t,delay=0,span=1.1,c=mint,w=7)=>path(d,c,w,
 'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,delay,span))+'"');
const sub=(v,s)=>v+'<tspan baseline-shift="sub" font-size="21">'+s+'</tspan>';

// Add the resistive and reactive terms with the same 400 V denominator.
function dropTR(t,id){
 const P=935550,Q=340000*Math.sqrt(1-.92**2)+406000*Math.tan(Math.acos(.95))+255000*Math.sqrt(1-.85**2);
 const p=P*.002352/400,q=Q*Math.sqrt(.012**2-.002352**2)/400;
 const known=id!=='fall',total=id==='dropTotal'||id==='target',scale=620/(p+q);
 let g='';
 for(const [i,c,f,value,num] of [[0,sky,'P · R',known?P+' W':'935.55 kW',p],
                                 [1,gold,'Q · X',known?Q.toFixed(2)+' var':'401.03 kvar',q]]){
  const y=16+i*107;
  g+=box(16,y,688,94,panel)
   +text(553,y+37,i?'הספק היגבי':'הספק פעיל',c,27)+text(553,y+76,value,pale,29)
   +arrow(416,y+47,357,y+47,c,t,.5*i,5)
   +text(274,y+31,sub(f,'TR'),c,28)+line(210,y+47,338,y+47,c,2)
   +text(274,y+81,'400 V',pale,28);
  if(known)g+=text(180,y+56,'=',muted,29)+text(93,y+56,num.toFixed(2)+' V',pale,29);
 }
 if(!known)return g+text(360,300,'מחברים את שתי המכפלות',pale,32)
  +text(360,367,'ומחלקים במתח היעד',mint,32);
 g+=box(50,254,620,34,track)+box(50,254,p*scale*lerp(t,0,.8),34,sky,'none',5)
  +box(50+p*scale,254,q*scale*lerp(t,.8,1.1),34,gold,'none',5)
  +text(360,343,p.toFixed(2)+' V + '+q.toFixed(2)+' V'+(total?' = '+(p+q).toFixed(2)+' V':''),pale,32);
 return g+(id==='target'?text(360,407,'400 V + 17.30 V = 417.30 V',mint,35)
  :text(360,404,'מפל המתח בשנאי',mint,29));
}

// Schematic winding: taps are spaced for legibility, not by turn count.
// Each selection is a separate unloaded setting, never a live changeover.
function winding(t,step,plate){
 const y=97+step*34;
 const primary=n=>'c48 0 48 34 0 34'.repeat(2-n)+'c47 0 47 13.6 0 13.6'.repeat(5);
 let g=box(12,8,696,242,panel)
  +text(89,39,'רשת',muted,27)+text(89,76,'22 kV',pale,30)
  +line(48,97,138,97,sky,5)+line(48,233,284,233,sky,5)
  +dot(48,97,sky,7)+dot(48,233,sky,7)
  +path('M284 29'+primary(-2),track,5)
  +line(342,26,342,236,muted,6)+line(362,26,362,236,muted,6)
  +path('M469 29H422'+'c-55 0 -55 51 0 51'.repeat(4)+'H469',mint,6)
  +dot(469,29,mint,7)+dot(469,233,mint,7);
 for(let i=-2;i<=2;i++){
  const pos=97+i*34,selected=i===step,c=selected?gold:muted;
  g+=line(196,pos,284,pos,selected?gold:track,4)+dot(196,pos,c,7)
   +box(212,pos-15,56,30,selected?gold:panel,'none',5)
   +text(240,pos+9,['+2','+1','0','−1','−2'][i+2],selected?ink:c,26);
 }
 g+=line(138,97,196,y,gold,6)+dot(138,97,gold,8)
  +path('M284 '+y+primary(step),sky,5)
  +reveal('M284 '+y+primary(step),t,0,1.3,gold,5);
 if(plate)g+=text(88,163,'לוחית',gold,26)+text(88,202,'20.9 kV',gold,29);
 else g+=text(88,163,'גודל צעד',muted,26)+text(88,202,'2.5%',gold,29);
 return g;
}

function taps(t,id){
 const step=['twoIdle','nameplate','two','summary'].includes(id)?2:['oneIdle','one'].includes(id)?1:0;
 const plate=['nameplate','two','summary'].includes(id);
 const pending=['oneIdle','twoIdle','nameplate'].includes(id);
 const initial=['intro','a','transformer'].includes(id);
 const idle=['400.00 V','410.26 V','421.05 V'],loaded=['382.70 V','392.96 V','403.75 V'];
 let g=winding(t,step,plate)
  +text(578,56,'בריקם',mint,27)+text(578,103,idle[step],pale,35)
  +line(478,127,678,127,track,3)
  +text(578,166,'בעומס',gold,27)+text(578,213,pending||initial?'?':loaded[step],pale,35);
 if(initial)return g+text(360,320,'משנה הדרגות בצד המתח הגבוה',pale,32)
  +text(360,390,'כל צעד משנה את מתח הלוחית ב־2.5%',gold,29);
 if(!step)return g+text(360,303,'מתח היעד בריקם',muted,27)
  +text(360,350,'417.30 V',mint,35)
  +text(360,407,id==='minus'?'פחות ליפופים בראשוני מעלים את מתח המשני':
   id==='desired'?'52.72 &lt; 55':'מתח הכניסה קבוע',pale,29);
 // Signed deviation bars all start at the same 400 V target.
 const x=401;
 g+=text(x,283,'400 V',pale,26)+line(x,294,x,416,pale,3,'stroke-dasharray="5 7"')
  +text(600,283,'סטייה מהיעד',muted,26)+text(60,283,'דרגה',muted,26);
 for(let i=0;i<=step;i++){
  const y=309+44*i,c=i===step?gold:sky;
  g+=text(60,y+10,['0','−1','−2'][i],c,29);
  if(i===step&&pending)continue;
  const delta=[-17.30,-7.04,3.75][i],w=delta*16*(i===step?lerp(t,.5,1.3):1);
  g+=line(x,y,x+w,y,c,12)+dot(x+w,y,c,10)
   +text(600,y+10,(delta>0?'+':'−')+Math.abs(delta).toFixed(2)+' V',c,29);
 }
 return g;
}

// The transformer, feeder order and locations of A and BB1 follow Figure 3.
const bolt=(x,y)=>'<path fill="'+pink+'" d="M'+x+' '+y+'l-23 30h15l-11 28 36-38h-18l12-20Z"/>';
function supply(t,id){
 const highlightGrid=['grid','gridVal'].includes(id),highlightLine=['cable','line','lineVal'].includes(id);
 const source=highlightGrid?gold:sky,wire=highlightLine?gold:mint;
 const route='M116 91H230M342 91H579V181';
 let g=text(79,35,'רשת',source,28)+text(286,35,'שנאי',pale,28)
  +text(497,70,'L₀ = 10 m',wire,30)
  +path(route,track,8)+reveal(route,t,0,1.5,wire)
  +box(40,54,76,74,panel,source,12)
  +path('M51 91q13-36 27 0t27 0',source,5)
  +'<g stroke="'+pale+'" stroke-width="5" fill="none"><circle cx="267" cy="91" r="37"/><circle cx="305" cy="91" r="37"/></g>'
  +path('M245 146L327 40h21',gold,4)
  +line(63,181,631,181,sky,9)+text(110,165,'BB1',sky,25)
  +dot(579,181,wire,11)+text(614,163,'A',pale,30);
 return g;
}

function feeders(t,id){
 const far=['longest','extra','value','loop'].includes(id),all=['side','c','lengths','map'].includes(id);
 let g=far?bolt(670,268):all?'':bolt(670,135);
 for(const [i,m] of [34,53,68].entries()){
  const x=141+219*i,y=205+m*1.42,active=far&&i===2,c=active?gold:all?sky:muted;
  g+=line(x,181,x,y,track,5)+dot(x,181,active?gold:sky,7);
  if(all||active)g+=reveal('M'+x+' 181V'+y,t,all?.65+.2*i:.4,1,c,6);
  g+=text(x-60,228,m+' m',c,27)
   +box(x-64,y,128,48,active?'#3b3426':panel,c,8)+text(x,y+34,'לוח '+(3-i),c,29);
 }
 return g;
}

// Entries appear only after the corresponding calculation in the narration.
const routeNotes={
 side:'כל העכבות מיוחסות לצד המתח הנמוך',
 route:'הקצר בפס הצבירה לפני שלוש היציאות',
 grid:sub('S','k')+' = 350 MVA',gridVal:sub('X','s')+' ≈ 0.000457 Ω',
 cable:'10 m = 0.010 km',line:'L₀ = 0.010 km',
 lineVal:'R₀ = 0.00030 Ω     ·     X₀ = 0.00120 Ω',
 c:'משווים רק את שלושת הקטעים שאחרי הפס',
 longest:'ללוח 1 נוסף הקטע הארוך ביותר',
 extra:'10 m + 68 m = 78 m',
 value:'|Z₁| ≈ 0.0220885 Ω',
 loop:'לקצר לאדמה חסרים נתוני מסלול החזרה'
};
function routeZ(t,id){
 let g=supply(t,id);
 if(!['sum','sumR','sumX','abs','absVal'].includes(id)){
  return g+feeders(t,id)+text(360,404,routeNotes[id]||'רשת, שנאי וקטע משותף',pale,29);
 }
 const r=id!=='sum',x=r&&id!=='sumR';
 g+=bolt(670,135)+text(360,231,'רכיבי העכבה עד פס הצבירה במילי־אוהם',pale,27);
 for(const [i,label,parts,show,c] of [[0,'R','2.352 + 0.300',r,sky],[1,'X','0.457 + 11.767 + 1.200',x,gold]]){
  const y=243+i*62;
  g+=box(20,y,680,54,panel)
   +text(65,y+37,sub(label,'A'),c,28)+text(278,y+37,parts,pale,27)
   +arrow(459,y+27,516,y+27,c,t,i*.4,5)+text(604,y+37,show?(i?'13.424':'2.652'):'?',c,30);
 }
 return g+text(360,405,id==='absVal'?sub('|Z','A')+'| ≈ 0.013684 Ω':'מסכמים התנגדות והיגב בנפרד',mint,29);
}

function fault(t,id){
 const setup=id==='max'||id==='ampSetup';
 if(setup||id==='amps'||id==='maxA'){
  const base=550;
  let g=text(360,48,'מתח החישוב בקצר המרבי',pale,31)
   +box(55,87,base*1.1,36,track)
   +box(55,87,base,36,sky,'none',5)
   +box(55+base,87,base*.1*lerp(t,0,1.15),36,gold,'none',5)
   +text(311,166,'400 V',sky,31)+text(632,166,'+10%',gold,28)
   +text(360,231,id==='max'?'1.1 × 400 V':'1.1 × 400 V = 440 V',pale,35);
  if(id==='max')return g+text(360,345,'העכבה עד הפס נשארת קבועה',mint,30);
  g+=box(24,269,672,131,panel)
   +text(545,313,'עכבה בפס',muted,26)+text(545,368,'0.013684 Ω',pale,30)
   +arrow(418,338,313,338,mint,t,.5,6)
   +text(165,313,'זרם מרבי',muted,26)+text(165,368,setup?'?':'18.56 kA',mint,35);
  return g;
 }
 const board=id==='result'||id==='resultSetup',end=id==='end';
 const data=[['פס הצבירה','440 V',18.56,sky]];
 if(!board)data.push(['פס הצבירה','400 V',16.88,mint]);
 if(board||end)data.push(['לוח 1','440 V',id==='resultSetup'?null:11.50,gold]);
 const rowH=end?117:149;
 let g=text(360,44,board?'אותו מתח חישוב בשתי נקודות הקצר':
  end?'זרם קצר לפי מיקום ומתח חישוב':'אותו פס צבירה בשני מתחי חישוב',pale,30);
 data.forEach(([place,u,current,c],i)=>{
  const y=66+i*rowH,filled=i===data.length-1?lerp(t,0,1.22):1;
  g+=box(16,y,688,rowH-13,panel)
   +text(558,y+44,place,pale,29)+text(338,y+44,u,c,29)
   +text(137,y+44,current===null?'?':current.toFixed(2)+' kA',c,33)
   +box(50,y+63,620,21,track,'none',5);
  if(current!==null)g+=box(50,y+63,620*current/20*filled,21,c,'none',5);
 });
 if(board)g+=text(138,405,'0.013684 Ω',sky,29)
  +arrow(251,395,453,395,mint,id==='result'?60:t,0,5)
  +text(352,381,'+68 m',mint,24)
  +text(579,405,'0.0220885 Ω',gold,29);
 else if(!end)g+=text(360,404,'במתח הנקוב לא כופלים במקדם 1.1',muted,28);
 return g;
}

export const transformerArt={taps,routeZ,fault,dropTR};

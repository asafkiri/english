// 2025 summer B, question 3. A single line represents the three balanced phases.
// All arrows are directions of reference. Animation time is local to each cue.
import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,sky,text} from '../s26/board.mjs';

const ink='#0b1c2c',tile='#153449',quiet='#afc6dc',violet='#c6aeff';
const hue={O:gold,A:sky,B:mint,C:violet};
const title=value=>text(360,40,value,pale,33);
const strip=(value,c=gold)=>box(10,362,700,61,tile)+text(360,404,value,c,31);
const dash='stroke-dasharray="7 9"';
const node=(x,y,k,c=hue[k])=>dot(x,y,ink,27)+dot(x,y,c,23)+text(x,y+10,k,ink,30);
const pulse=(x,y,t,c=gold)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(31+3*Math.sin(4*t))+'" fill="none" stroke="'+c+'" stroke-width="4"/>';
const trace=(d,c,t,start=0,span=1,w=6)=>path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,start,span))+'"');
function route([x,y],[u,v],c,t,delay=0){
 const d='M'+x+' '+y+'L'+u+' '+v;
 const f=lerp(t,delay,.86);
 const head=.59;
 return path(d,c,8)+path(d,pale,4,'stroke-dasharray="7 46" stroke-dashoffset="'+(-Math.max(t-delay,0)*55%53)+'"')
   +'<path fill="'+c+'" transform="translate('+(x+head*(u-x))+' '+(y+head*(v-y))+') rotate('+(Math.atan2(v-y,u-x)*180/Math.PI)+') scale('+(1+.22*f)+')" d="M11 0L-9 12V-12Z"/>';
}
const loads={
 A:['P = 60 kW','0.84',103.09826,'86.6025 − 55.9397i'],
 B:['S = 80 kVA','0.78',115.47005,'90.0666 − 72.2588i'],
 C:['Q = 50 kVAr','0.90',165.56654,'149.0099 − 72.1688i']
};

// The 46 kVA branch is on the source bus, never on a ring segment.
function overview(t,stage){
 const local=stage==='source',all=stage==='loads',feed=stage==='feeds';
 const [O,A,B,C]=[[328,135],[122,229],[367,260],[533,201]];
 const c=local?gold:quiet;
 let s=title(local?'הצרכן שמחובר ישירות למקור':all?'שלושה צרכנים לאורך הטבעת':feed?'שתי יציאות מנקודת ההזנה':'רשת טבעתית עם מקור אחד');
 s+=line(328,81,...O,c,6)+dot(328,77,sky,25)+dot(328,77,ink,21)
  +path('M312 77q8-21 16 0t16 0',pale,4)+text(228,89,'3~ 400 V',sky,29)
  +path('M328 135L437 100L469 75',c,5)
  +arrow(437,100,469,75,c,60,0,5)
  +text(583,87,'46 kVA',c,32)+text(583,125,'cos φ = 0.95',c,28);
 if(local)s+=trace('M328 109V135L437 100L469 75',gold,t);
 for(const [a,b,col] of [[O,A,sky],[O,C,mint],[A,B],[C,B]]){
  s+=feed&&col?route(a,b,col,t):line(...a,...b,dim,6);
 }
 if(!local&&!all&&!feed)s+=trace('M328 135L122 229L367 260L533 201Z',sky,t,0,2);
 const points=[
  ['A',A,50,265,112,304],['B',B,367,312,367,348],['C',C,623,246,603,286]
 ];
 for(const [key,coord,x,y,lx,ly] of points){
  const color=local?dim:hue[key];
  s+=arrow(...coord,x,y,color,60,0,5)+node(...coord,key,color);
  if(all){
   s+=text(lx,ly,loads[key][0],color,30);
   if(lerp(t,.35*points.findIndex(p=>p[0]===key),.4)<1)s+=pulse(...coord,t,color);
  }
 }
 return s+node(...O,'O')+(local?pulse(...O,t):'')
   +strip(local?'הזרם לעומס הזה אינו עובר בטבעת':all?'החצים החוצה מסמנים עומסים':feed?'שני הענפים מחוברים לאותו מקור':'שלושה מקומות צריכה לאורך הטבעת');
}

function conductor(t){
 return title('נתוני מוליכי הנחושת')
  +path('M122 97H584A39 63 0 0 1 584 223H122Z','#bd805b',4)
  +'<rect x="122" y="97" width="462" height="126" fill="#a86037"/>'
  +'<ellipse cx="584" cy="160" rx="39" ry="63" fill="#a86037"/>'
  +'<ellipse cx="122" cy="160" rx="39" ry="63" fill="#ffbf87" stroke="#e99659" stroke-width="5"/>'
  +line(195,113,564,113,'#e99659',5)+trace('M192 160H543',pale,t)
  +text(122,174,'Cu',ink,38)+text(366,207,'X ≈ 0 Ω',pale,37)
  +text(251,306,'ρ =',sky,42)+text(341,275,'1',gold,35)+line(300,286,382,286,gold,4)
  +text(341,326,'58',gold,36)+text(506,304,'Ω·mm²/m',sky,38)
  +strip('ההיגב זניח, ההתנגדות נשארת');
}

// The positive real axis is in phase with the phase voltage. All three loads lag.
function phasor(t,key,stage){
 const common=stage==='phase',projection=stage==='projection'||stage==='active';
 const [power,pf,magnitude,rect]=loads[key];
 const c=projection?sky:hue[key];
 const theta=projection?Math.atan2(61.0681277,95.6987451):Math.acos(Number(pf));
 const angle=(theta*180/Math.PI).toFixed(2);
 const detail=stage==='rect'||stage==='active';
 const amp=stage==='magnitude'||stage==='polar'||stage==='rect';
 const degrees=stage==='angle'||stage==='polar'||stage==='rect';
 const [x,y]=[46,115],radius=297;
 const u=x+radius*Math.cos(theta),v=y+radius*Math.sin(theta);
 const caption=common?'עומס השראתי':projection?'רכיבי הזרם בקטע OA':'צרכן '+key+'  ·  עומס השראתי';
 let s=title(caption)+line(x,69,x,342,dim,3)
  +arrow(x,y,393,y,quiet,60,0,4)+text(367,94,'U',quiet,32)
  +trace('M128 115A82 82 0 0 1 '+(x+82*Math.cos(theta))+' '+(y+82*Math.sin(theta)),gold,t,0,.6,4)
  +text(179,162,'−φ',gold,30)
  +arrow(x,y,u,v,c,projection||stage==='rect'?60:t*1.3)+dot(x,y,pale,6)
  +text(u-24,v+32,'I',c,32);
 if(detail||projection){
  s+=line(u,v,u,y,detail?mint:dim,4,dash)+line(u-16,y+16,u,y+16,quiet,3)+line(u-16,y,u-16,y+16,quiet,3)
    +trace('M46 115H'+u,gold,t,0,.95,9)+text((x+u)/2,97,'Re',gold,30);
  if(!projection)s+=text(u+31,(y+v)/2+18,'Im',mint,29);
 }
 let right,foot;
 if(common){
  right=['מתח הייחוס','0°','הזרם מפגר','−φ'];
  foot='החץ הכחול נמצא מתחת לציר הממשי';
 }else if(projection){
  right=['גודל הזרם','113.52 A','רכיב ממשי',detail?'95.6987 A':'?'];
  foot=detail?'המפל האורכי תלוי כאן ברכיב הממשי':'כאשר ההיגב זניח מחפשים את ההיטל';
 }else{
  right=[power,'cos φ = '+pf,amp?magnitude.toFixed(3)+' A':'I = ?',degrees?'φ = '+angle+'°':'φ = ?'];
  foot=stage==='rect'?rect+'  A':stage==='polar'?magnitude.toFixed(3)+' ∠ −'+angle+'°  A':
   degrees?'זווית הזרם שלילית ביחס למתח':amp?'הגודל באמפרים, הכיוון לפי הזווית':'נתוני הצרכן לפי האיור בשאלה';
 }
 return s+box(410,67,299,273,tile)+right.map((v,i)=>text(559,119+63*i,v,[pale,c,c,gold][i],33)).join('')
   +line(441,207,678,207,dim,2)+strip(foot,detail||stage==='polar'?c:gold);
}
// In an unrolled ring, both O marks denote the same source. The sketch is
// topological. Distances are given by the dimensions, not by screen pixels.
const positions={O:[360,90],A:[92,205],B:[360,319],C:[628,205]};
const xs=[43,261,402,526,677],order='OABCO';
const lengths=[150,35,25,55];
function openRing(t){
 const f=lerp(t,.22,1.65),k=f*f*(3-2*f);
 const points=xs.map((u,i)=>{
  const [x,y]=positions[order[i]];
  return [x+(u-x)*k,y+(188-y)*k];
 });
 let s=title('פורשים את הטבעת לקו');
 for(let i=0;i<4;i++)s+=line(...points[i],...points[i+1],i<2?sky:mint,6);
 if(f>.86){
  s+=trace('M43 162V82H677V162',gold,t,1.63,.9,3);
 }else if(f<.12)s+=pulse(...positions.O,t);
 // Hide the second copy of O until its two labels are far enough apart.
 points.forEach((pt,i)=>{if(i!==4||pt[0]-points[0][0]>54)s+=node(...pt,order[i]);});
 return s+strip('שני הקצוות הם אותה נקודת הזנה');
}
function linear(t,stage){
 const idx='ABC'.indexOf(stage.at(-1))+1;
 const result=stage.startsWith('dist');
 const weighted=stage==='weighted',left=stage==='left';
 const name=idx?'המרחק מצרכן '+order[idx]+' לקצה הנגדי':weighted?'שלושת המרחקים הנגדיים':left?'מחפשים את הזרם בקצה השמאלי':'אותו מתח בשני הקצוות';
 let s=title(name);
 const labels=['','35 + 25 + 55','25 + 55','55'];
 const totals=[0,115,80,55];
 for(let i=0;i<4;i++){
  const c=idx?(i>=idx?hue[order[idx]]:dim):left&&i===0?sky:pale;
  s+=line(xs[i],158,xs[i+1],158,dim,5)
   +text((xs[i]+xs[i+1])/2,121,lengths[i]+' m',c,29);
  if(i>=idx)s+=trace('M'+xs[i]+' 158H'+xs[i+1],c,t,(i-idx)*.28,.45,6);
 }
 if(left)s+=route([xs[0],158],[xs[1],158],sky,t);
 xs.forEach((x,i)=>{
  const k=order[i];
  s+=node(x,158,k);
  if(i===0||i===4)s+=text(x+(i===0?17:-17),72,'400 V',gold,26);
  else if(!weighted)s+=arrow(x,181,x,235,hue[k],60,0,5);
 });
 if(idx)s+=pulse(xs[idx],158,t,hue[order[idx]]);
 if(weighted||idx){
  [1,2,3].forEach(i=>{
   if(!weighted&&i!==idx)return;
   const y=weighted?218+(i-1)*54:285,c=hue[order[i]],x=xs[i];
   s+=line(x,y-11,x,y+11,c,4)+trace('M'+x+' '+y+'H677',c,t,weighted?(i-1)*.22:0,.94,5)+line(677,y-11,677,y+11,c,4);
   if(weighted)s+=text(x-96,y+10,order[i]+'   '+totals[i]+' m',c,29);
  });
 }else s+=line(43,272,43,302,gold,4)+trace('M43 287H677',gold,t)+line(677,272,677,302,gold,4)
   +text(360,337,left?'265 m':'150 + 35 + 25 + 55',gold,33);
 const answer=stage==='pathC'?'נותר רק הקטע האחרון עד למקור':
  idx?(labels[idx]+(result&&idx!==3?' = '+totals[idx]:'')+' m'):'';
 return s+strip(answer||(left?'האורך הכולל נמצא במכנה':weighted?'לכל זרם משקל לפי המרחק לקצה הימני':'פורשים בדמיון בלבד, בלי לנתק הזנה'),idx?hue[order[idx]]:gold);
}

const segments=[
 // direction, length (m), magnitude (A), real part (A), imaginary magnitude (A)
 ['OA',150,'113.52','95.6987','61.0681'],
 ['AB',35,'10.44','9.0962','5.1284'],
 ['CB',25,'105.18','80.9704','67.1304'],
 ['OC',55,'268.88','229.9803','139.2992']
];
const labelPositions=[[162,105],[162,323],[558,323],[558,105]];
const info={
 lengths:['ארבעת קטעי הטבעת','המספרים מציינים אורכים במטרים'],
 total:['אורך המסלול המלא','150 + 35 + 25 + 55 = 265 m'],
 all:['זרמי הקטעים לאחר החישוב','החצים מציינים את כיוון הזרימה'],
 meet:['עוקבים אחרי הזרמים משני הצדדים','איפה נפגשים הזרמים?'],
 minimum:['הזרמים נפגשים בנקודה B','המתח יורד בשתי הדרכים עד לנקודת המפגש'],
 leftPath:['המסלול דרך A','O  →  A  →  B'],
 rightPath:['המסלול דרך C','O  →  C  →  B'],
 leftTerms:['הרכיבים הממשיים דרך A','95.6987 × 150 + 9.0962 × 35'],
 rightTerms:['הרכיבים הממשיים דרך C','229.9803 × 55 + 80.9704 × 25'],
 drop:['מפל המתח דרך A','ΔU  ≈  4.61 V'],
 ub:['המתח בנקודה B','400 V  −  4.61 V  ≈  395.39 V'],
 check:['שני מסלולים, אותה נקודת סיום','בכל אחד מהמסלולים מתקבל אותו מפל']
};
function ring(t,stage){
 const idx=segments.findIndex(([key])=>stage.startsWith(key.toLowerCase()));
 const out=stage.endsWith('Result'),rect=stage.endsWith('Rect');
 const length=stage==='lengths'||stage==='total';
 const terms=stage.endsWith('Terms');
 const primary=stage.startsWith('left')||stage==='drop'||stage==='ub';
 const other=stage.startsWith('right');
 const target=stage==='minimum'||primary||other||stage==='check';
 const [titleText,note]=idx<0?info[stage]:['זרם בקטע '+segments[idx][0],''];
 let s=title(titleText);
 segments.forEach(([key,L,mag,re],i)=>{
  const a=positions[key[0]],b=positions[key[1]],forward=i<2;
  const known=idx<0||i<idx||i===idx&&out;
  const on=idx>=0?i<=idx:!length&&(primary?forward:other?!forward:true);
  const c=on?(forward?sky:mint):dim;
  const col=idx===i?gold:on?c:length?pale:quiet;
  const leg=key.endsWith('B')?.4:0;
  s+=on?route(a,b,c,t,leg):line(...a,...b,dim,5);
  if(length){
   const rev=i>=2,delay=stage==='total'?.38*i:0;
   s+=trace('M'+(rev?b:a).join(' ')+'L'+(rev?a:b).join(' '),forward?sky:mint,t,delay,.4);
  }
  const showLength=length||stage.endsWith('Path')||['drop','ub','check'].includes(stage)||!on;
  const label=showLength?L+' m':known?(terms?re:mag)+' A':'I'+key+' = ?';
  const [x,y]=labelPositions[i];
  s+=text(x,y,label,col,terms?29:31);
 });
 for(const [key,point] of Object.entries(positions))s+=node(...point,key);
 if(target)s+=pulse(...positions.B,t,gold);
 if(stage==='check')s+=text(246,213,'4.61 V',sky,32)+text(474,213,'4.61 V',mint,32);
 if(stage==='ub')s+=text(360,213,'395.39 V',gold,39);
 if(idx>=0){
  const [key,,mag,re,im]=segments[idx];
  const pending=['מהמקור לכיוון הצרכן הראשון','איזה חלק ממשיך לעומס הבא?','מה חסר לעומס בנקודת המפגש?','כמה מגיע מהמקור בענף הימני?'][idx];
  return s+strip(rect?re+' − '+im+'i  A':out?key[0]+'  →  '+key[1]+'     '+mag+' A':pending);
 }
 return s+strip(note);
}

// Expand the junction to make the local load and both segment directions visible.
function junction(t,stage){
 const idx={ab:1,cb:2,oc:3}[stage];
 const center=stage==='ab'?'A':stage==='cb'?'B':'C',h=hue[center];
 const leftIsIn=stage!=='oc',rightIsIn=stage!=='ab';
 const L=[67,157],R=[653,157],N=[360,157],end=[360,304];
 const a=stage==='oc'?'B':stage==='cb'?'A':'O',b=stage==='ab'?'B':stage==='cb'?'C':'O';
 const left=stage==='ab'?'113.52 A':stage==='cb'?'10.44 A':'105.18 A';
 let s=title('מאזן זרמים בצומת '+center)
   +route(...(leftIsIn?[L,N]:[N,L]),stage==='oc'?mint:sky,t)
   +route(...(rightIsIn?[R,N]:[N,R]),gold,t,.35)
   +route(N,end,h,t,.18)+arrow(360,265,...end,h,60,0,5)
   +node(...L,a)+node(...R,b)+node(...N,center)+pulse(...N,t,h)
   +text(211,108,left,stage==='oc'?mint:sky,32)
   +text(512,108,'I'+segments[idx][0]+' = ?',gold,33)
   +text(212,252,loads[center][2].toFixed(3)+' A',h,32)
   +text(360,343,'צרכן '+center,pale,30);
 return s+strip('מחברים ומחסרים כזרמים מרוכבים');
}
// rho is multiplied, not divided. The denominator 58 comes from the given 1/58.
function multiplier(t){
 let s=title('הגורם שמכפיל את סכום המכפלות');
 const term=(x,w,num,den)=>text(x,140,num,sky,36)+line(x-w,162,x+w,162,pale,4)+text(x,211,den,mint,36);
 s+=term(87,68,'√3 · ρ','A')+arrow(174,162,225,162,pale,t,0,5)
   +term(343,100,'√3 · (1/58)','95')+arrow(462,162,513,162,pale,t,.48,5)
   +term(618,85,'√3','58 × 95')
   +trace('M343 230V254H618V230',gold,t,.86,.7,4)
   +box(100,281,520,62,tile)+text(360,324,'√3 ÷ (58 × 95)',gold,36);
 return s+strip('כופלים בהתנגדות הסגולית ומחלקים בחתך');
}

function profile(t){
 // Lateral position names the node, height maps the line voltage in volts.
 // The B labels are deliberately outside the shallow A–B and C–B slopes.
 const y=v=>82+(400-v)*43;
 const O=[360,y(400)],A=[105,y(395.48761)],B=[360,y(395.38753)],C=[615,y(396.02385)];
 let s=title('מתח שלוב לאורך שני מסלולים');
 for(const pt of [O,C,B])s+=line(33,pt[1],pt===O?360:687,pt[1],dim,2,dash);
 for(const [pt,c] of [[A,sky],[C,mint]]){
  const d='M'+O.join(' ')+'L'+pt.join(' ')+'L'+B.join(' ');
  s+=path(d,dim,6)+trace(d,c,t,0,1.58,8);
 }
 for(const [name,pt] of Object.entries({O,A,B,C}))s+=node(...pt,name);
 return s+text(461,98,'400 V',gold,32)+text(105,330,'395.49 V',sky,32)
  +text(615,308,'396.02 V',mint,32)+text(360,345,'395.39 V',gold,36)
  +strip('הנקודה הנמוכה בשני המסלולים היא B');
}

export function gridScene(t,stage){
 const load=/^(given|magnitude|angle|polar|rect)([ABC])$/.exec(stage);
 if(load)return phasor(t,load[2],load[1]);
 switch(stage){
  case 'map':case 'feeds':case 'source':case 'loads':return overview(t,stage);
  case 'wire':return conductor(t);
  case 'phase':case 'projection':case 'active':return phasor(t,'A',stage);
  case 'open':return openRing(t);
  case 'line':case 'left':case 'pathA':case 'pathB':case 'pathC':
  case 'distA':case 'distB':case 'distC':case 'weighted':return linear(t,stage);
  case 'ab':case 'cb':case 'oc':return junction(t,stage);
  case 'factor':return multiplier(t);
  case 'profile':return profile(t);
  default:
   if(Object.hasOwn(info,stage)||/^(?:oa|(?:oa|ab|cb|oc)(?:Rect|Result))$/.test(stage))return ring(t,stage);
   throw Error('Unknown ring diagram '+stage);
 }
}

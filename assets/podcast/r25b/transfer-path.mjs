import {box,dot,gold,lerp,line,mint,pale,path,sky,text} from './board.mjs';

const panel='#183347',muted='#a8c1d6',inactive='#5c758d';
const smooth=k=>k*k*(3-2*k);

// Top view. Only the drawer slides. Both extension lines follow the
// physical edges, so the dimension always measures the remaining gap.
function clearance(t,id){
 const open=id==='open',drawer=id==='drawer';
 const front=198,wall=621,left=front+146*(open?1:drawer?smooth(lerp(t,.2,2.1)):0);
 const gap=(wall+left)/2;
 let g=text(360,39,'מבט על · לוח מול קיר',pale,30)
  +box(27,74,front-27,183,panel,sky,4)+text(111,111,'לוח',sky,30)
  +box(wall,74,60,183,'#344e63',muted,2)+text(651,58,'קיר',pale,28);
 for(let y=84;y<=230;y+=24)g+=line(wall+7,y+17,674,y,muted,3);
 g+=box(left-156,126,156,94,'#254755',gold,5)
  +line(left-12,145,left-12,201,gold,6)+text(left-83,183,'ציוד',gold,29)
  +line(left,120,left,248,mint,4)+line(wall,120,wall,248,mint,4)
  +line(left+4,174,wall-4,174,mint,4)
  +path('M'+(left+19)+' 164l-16 10 16 10M602 164l16 10 -16 10',mint,5)
  +text(gap,148,open?'0.60 m':drawer?'מרווח שנותר':'מרווח חופשי',mint,open?36:28);
 if(id==='shut'){
  for(const [x,mode,value] of [[372,'לתפעול בלבד','0.80 m'],[22,'משמש גם למעבר','1.00 m']]){
   g+=box(x,279,326,134,panel)+text(x+163,323,mode,pale,28)+text(x+163,383,value,mint,38);
  }
  return g;
 }
 return g+box(22,279,676,134,panel)
  +text(360,326,open?'ציוד שלוף':drawer?'נקודת המדידה זזה עם הציוד':'מהיכן מודדים?',gold,30)
  +text(360,380,open?'לפחות 60 ס״מ פנויים עד הקיר':drawer?'המרווח הפנוי קטן בזמן השליפה':'מהחלק הבולט ביותר עד הקיר שמולו',pale,29);
}

// Only the neutral and protection conductors are shown here. The bond is
// fixed in both supply modes. Highlights trace conductors, not load current.
function neutrals(t,id){
 const common=id==='common',letters=id==='letters',mains=id==='mains'||letters;
 const supply=mains?gold:muted,gen=mains?muted:gold;
 const label=letters?'TN-C-S':id==='backupTN'?'TN-S':'';
 const title=common?'איפוס משותף':mains?'הזנה מהשנאי · בהנחת מוליך משותף':'הזנה מהגנרטור';
 let g=text(360,37,title,pale,29)
  +box(13,204,159,145,panel,gen)+text(92,238,'גנרטור',gen,28)
  +text(92,276,'נקודת כוכב',pale,25)+text(92,331,'גוף',pale,26)
  +box(548,73,159,276,panel,muted)+text(627,108,'צרכן',pale,29)
  +text(627,151,'אפס',sky,28)+text(627,331,'גוף',mint,28);
 if(!common){
  g+=box(13,73,159,100,panel,supply)+text(92,110,'שנאי',supply,28)
   +text(92,150,'מתח נמוך',pale,25)
   +line(172,142,352,142,mains?sky:inactive,9)
   +line(172,142,352,142,mains?mint:muted,5,'stroke-dasharray="10 14"')
   +text(262,125,'PEN',mains?gold:muted,29);
 }
 const n=mains?inactive:sky,pe=mains?inactive:mint;
 g+=line(172,267,352,267,n,6)+text(252,251,'N',mains?muted:sky,29)
  +line(172,322,352,322,pe,6)+text(252,310,'PE',mains?muted:mint,27)
  +line(352,142,352,267,sky,10)+text(427,212,'פס האפס',sky,25)
  +line(352,142,548,142,sky,6)+text(450,125,'N',sky,29)
  +line(352,322,548,322,mint,6)+text(507,310,'PE',mint,27)
  +line(352,267,352,322,gold,7)+text(416,297,'איפוס',gold,26)
  +dot(352,142,sky)+dot(352,267,sky)+dot(352,322,mint)
  +path('M352 322V341M328 341H376M337 350H367M346 359H358',mint,4);
 if(letters){
  g+=text(262,84,'C',gold,34)+text(450,84,'S',mint,34);
 }
 // Draw a temporary outline to guide the eye without opening the circuit.
 const focus=(x,y,w,h,delay)=>'<g opacity="'+lerp(t,delay,.45)+'">'+box(x,y,w,h,'none',gold,8)+'</g>';
 if(common)g+=focus(330,252,140,85,0);
 else if(mains)g+=focus(188,94,140,68,0)+focus(421,94,61,68,.7)+focus(474,280,65,56,1);
 else g+=focus(195,220,114,56,0)+focus(195,283,114,55,.6);
 const detail=common?'קשר קבוע בין פס האפס לפס השוואת הפוטנציאלים':
  mains?'מוליך משותף עד הפיצול':'אפס והגנה נפרדים';
 return g+box(13,370,694,55,panel)
  +text(label?445:360,407,detail,pale,common?25:28)
  +(label?text(117,408,label,gold,31):'');
}

// Three mechanically linked contacts. The outgoing blades first lose
// contact with the mains, pass through an open position and then close.
function changeover(t,id){
 const count=id==='move'||id==='poles',steady=id==='continuous';
 const k=id==='poles'?1:id==='move'?(smooth(lerp(t,.55,.45))+smooth(lerp(t,1.55,.45)))/2:0;
 const state=k===0?'הרשת מזינה':k===1?'הגנרטור מזין':'שני המקורות מנותקים';
 const c=k===0?sky:k===1?gold:muted;
 const angle=Math.atan2(19,124)*(2*k-1),blade=Math.hypot(19,124);
 let g=text(360,37,steady?'האפס וההגנה נשארים רציפים':state,steady?pale:c,30);
 if(count)g+=box(563,5,146,45,panel)+text(636,36,'3 קטבים',gold,26);
 for(let i=0;i<3;i++){
  const y=90+86*i;
  for(const gen of [false,true]){
   const sy=y+(gen?19:-19),color=k===Number(gen)?c:inactive;
   g+=box(20,sy-17,154,34,panel,color,6)+text(97,sy+9,gen?'גנרטור':'רשת',k===Number(gen)?c:muted,25)
    +line(174,sy,289,sy,color,5)+dot(289,sy,color,7);
  }
  g+=line(413-blade*Math.cos(angle),y+blade*Math.sin(angle),413,y,c,6)
   +dot(413,y,c,7)+line(413,y,588,y,c,5)
   +box(588,y-23,110,46,panel,c,7)+text(643,y+10,'L'+(i+1),c,30);
 }
 for(const [y,name,desc,color] of [[338,'N','אפס',sky],[397,'PE','הגנה',mint]]){
  g+=text(97,y+9,desc,color,28)+line(174,y,588,y,color,6)
   +dot(174,y,color,7)+dot(588,y,color,7)+text(643,y+9,name,color,30);
  if(steady)g+=text(379,y-12,'ללא מיתוג',color,25)
   +line(174,y,174+414*lerp(t,y===338?0:.6,1),y,pale,3);
 }
 return g;
}

export const transferArt={clearance,neutrals,changeover};

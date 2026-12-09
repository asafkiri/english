// A recording is a sequence of input events. A command, a base point or a
// selection never inserts geometry. Keep completed entities separate from
// temporary cues so seeking backwards cannot leak future objects.
import {aim,at,box,line,t,dot,green,white} from './workshop-svg.mjs';
import {numbers,names} from './board-art.mjs?v=build5';
const cyan='#67eaff',gold='#ffdf82',blue='#4fa3ff';
const path=(pts,width=1.6)=>line('M'+pts.join('L'),'currentColor',width);
const circ=(x,y,r)=>dot(x,y,r,'currentColor').replace('stroke-width="1.8"','stroke-width="'+Math.min(1.7,r*.25)+'"');

const label=(x,y,value,height,angle=0)=>at(x,y,'<g transform="rotate('+(-angle)+')">'+t(0,height*.34,value,'currentColor',height).replace('<text ','<text text-anchor="middle" ')+'</g>');
const form=(s,color=cyan)=>'<g color="'+color+'">'+s+'</g>';
const editing=s=>'<tspan data-ws-type="">'+s+'</tspan>';
const instructions={
 class:[
 'מתחילים במסגרת ובפס האופקי. בוחרים כלי, מסמנים כל נקודה בנפרד ומסיימים את הקו ב־Enter.',
 'מגדילים את היציאה השמאלית. לכל מגע בוחרים Circle, מרכז ורדיוס. מוסיפים בנפרד את הקווים, החץ והמילוי.',
 'ממשיכים אל העיגול הגדול ומוסיפים את המספר, תיאור המעגל והזרם. המידות בהדגמה הן דוגמה בלבד.',
 'בוחרים את היציאה בשלמותה בלי הפס. ב־Copy בוחרים Array, מקלידים 18 כולל המקור ובוחרים Fit למיקום העותק האחרון.',
 'מתקנים את הטקסט בכל עותק לפי הדף. אפשר לדלג בין קבוצות המספור בתפריט הפרקים.',
 'משלימים את הסמלים במרכז, את המסגרת העליונה ואת הכותרת. בסוף חוזרים למבט על כל הלוח.'
 ],
 home:[
 'מציירים את המסגרת ואת הקו המשותף בשתי פעולות נפרדות.',
 'מתחילים ביציאה השמאלית. לכל מגע מסמנים מרכז ורדיוס, ממשיכים בקווים וסוגרים כל ראש חץ לפני המילוי.',
 'בוחרים רק את היציאה ומשכפלים ב־Copy עם Array ו־Fit. חמש היציאות כוללות את המקור.',
 'בכל פס בונים נקודה אחת מעיגול ומילוי. בוחרים את שניהם להעתקה. משמאל ולמעלה יש שש נקודות ובימין שבע.',
 'מציירים את החלק המרכזי ואת הקווים. משאירים רווח לחצייה ומשלימים את הקשת בשלוש לחיצות.',
 'מוסיפים את סמל ההארקה ומשווים את התוצאה לדף הבית.'
 ]
};
export const boardSteps=kind=>instructions[kind].map(s=>['',s]);
export function walk(kind,r){
 const home=kind==='home',id='board-'+kind,full=[-48,-38,880,735];
 const title=r.chapters[0].name;
 r.chapters.length=0;
 let view=full,section='',ortho=false,prompt='Command:',selection='',anchor='',layer='0';
 let drawing=[],seq=0;
 const chapter=(name,v=full)=>{
   section=name;view=v;
   r.chapters.push({name,id:'part-'+(r.chapters.length+1),at:r.frames.length});
 };
 // Each frame holds an immutable list of references, not a copy of the whole SVG.
 function step(title,detail,{tool='',tab='Home',p,mouse,keys='',cue='',snap='',add=[],replace='',remove='',op='',origin=null,dropdown=false,after='Command:',before=prompt,typed=''}={}){
   const old=drawing, scale=view[2]/760;
   const fresh=add.map(e=>({key:'e'+(++seq),...e}));
   const art=e=>form(e.s,e.color);
   const freshKeys=fresh.map(e=>e.key);
   const removed=replace||remove;
   if(fresh.length||removed)drawing=[...old.filter(e=>e.key!==removed),...fresh];
   const next=drawing,marks=selection+anchor+cue;
   const rubber=origin?'<g data-rubber="" visibility="hidden" opacity=".65">'+(op==='circle'?dot(0,0,0,white):'')+line('',white,scale)+'</g>':'';
   const marker=p?aim(...p)+at(...p,line('M-16 0H-3M3 0H16M0 -16V-3M0 3V16','#e2edf8',.9)+
     (snap==='Center'?dot(0,0,7,green):snap==='Quadrant'?line('M0 -7L7 0L0 7L-7 0Z',green,1.5):box(-5,-5,10,10,'none',snap?green:white))+
     (snap?box(12,12,89,23,'#fff9cc')+t(17,28,snap,'#142336',14):''),scale):'';
   const ws={id,index:r.frames.length,view,overlay:null,op,origin,added:freshKeys,count:next.length,after,
     get body(){
       const existing=old.map(e=>e.key===removed?'<g data-ws-old="">'+art(e)+'</g>':art(e)).join('');
       const changed=fresh.map(e=>form(op==='edit'?label(...e.label.map((v,i)=>i===2?editing(v):v)):e.s,green)).join('');
       return '<g data-board-existing="">'+existing+'</g>'+(changed?'<g data-ws-add="" data-board-new="">'+changed+'</g>':'')+rubber+'<g data-board-guides="">'+marks+marker+'</g>';
     }};
   r.frame(title,detail,{section,workshop:ws,documentName:home?'Apartment':'Board',grid:false,ortho,layer,tool,tab,dropdown,
     target:tool?'tool':'workshop',mouse:mouse||(p||tool?'left':''),keys,prompt:before,typed});
   prompt=after;
   return fresh;
 }
 const key=(k,title,detail,after='Command:',more={})=>step(title,detail,{keys:k,after,...more});
 const value=(v,title,detail,after,more={})=>step(title,detail,{keys:[String(v),'Enter'],typed:String(v),after,...more});
 function tool(name,detail,after,opts={}){
   step('בוחרים '+name,detail,{tool:name,after,...opts});
 }
 function menu(rows,index,detail,after){
   const [x,y,w,h]=view,k=Math.min(w/455,h/245),a=x+w*(rows[0]==='0'?.42:rows[0]==='Multiline Text'?.27:.09),b=y+h*.10;
   const cue=at(a,b,box(0,0,214,rows.length*31+4,'#2e4054')+rows.map((v,j)=>(j===index?box(2,2+j*31,210,30,'#34699b','#ffca62'):'')+t(12,23+31*j,v,white,16)).join(''),k);
   step('בוחרים '+rows[index],detail,{p:[a+144*k,b+(17+index*31)*k],cue,after});
 }
 function setLayer(name){
   tool('Layers','ברשימת השכבות בקבוצת Layers פותחים את החץ ליד שם השכבה. כאן משתמשים בשכבות דוגמה מוכנות.','Command:');
   const rows=['0','FRAME','BUS'];
   menu(rows,rows.indexOf(name),name==='FRAME'?'בחרו שכבה עם קו מקווקו למסגרת.':name==='BUS'?'בחרו שכבה עם קו עבה לפס האופקי.':'חזרו לשכבה הרגילה לקווים הדקים.','Command:');
   layer=name;
 }
 function rect(a,b,dashed=false){
   tool('Rectangle','ב־Home, בקבוצת Draw, לחצו על סמל המלבן.','RECTANG Specify first corner point:');
   step('פינה ראשונה','לחצו בפינה השמאלית העליונה.',{p:a,after:'RECTANG Specify other corner point:'});
   step('פינה נגדית','לחצו למטה מימין כדי לסגור את המלבן.',{p:b,op:'rectangle',origin:a,add:[{s:box(...a,b[0]-a[0],b[1]-a[1],'none','currentColor','stroke-width="1.7" '+(dashed?'stroke-dasharray="16 7 1 7"':''))}]});
 }
 function circle(x,y,radius,what,snap=''){
   tool('Circle','ב־Home לחצו על סמל העיגול בקבוצת Draw. בונים את '+what+'. עדיין צריך לבחור מרכז ורדיוס.','CIRCLE Specify center point for circle:');
   step('מרכז העיגול','לחצו במקום המסומן למרכז '+what+'. '+(snap?'המתינו לסימון '+snap+'.':''),{p:[x,y],snap,after:'CIRCLE Specify radius of circle or [Diameter]:'});
   anchor=dot(x,y,view[2]/340,gold,gold);
   step('קובעים רדיוס','הזיזו את העכבר מהמרכז ימינה עד ההיקף ולחצו. רדיוס הדוגמה הוא '+radius+' יחידות. כעת נוצר עיגול אחד.',{p:[x+radius,y],op:'circle',origin:[x,y],add:[{s:circ(x,y,radius)}]});
   anchor='';
 }
 function lines(pts,what,{width=1.7,start='',end='',close=false}={}){
   tool('Line','לחצו Home, בקבוצת Draw על הקו האלכסוני. מציירים את '+what+'.','LINE Specify first point:');
   step('נקודת התחלה','לחצו בנקודת ההתחלה של '+what+'.'+(start?' חכו להצמדת '+start+'.':''),{p:pts[0],snap:start,after:'LINE Specify next point:'});
   const all=close?[...pts,pts[0]]:pts;
   for(let j=1;j<all.length;j++){
     const a=all[j-1],b=all[j],last=j===all.length-1,snap=last?(close?'Endpoint':end):'';
     anchor=dot(...a,view[2]/350,gold,gold);
     step(close&&last?'סוגרים את המשולש':'קצה הקטע',close&&last?'חזרו לנקודת ההתחלה ולחצו כשמופיע Endpoint.':'הזיזו את הסמן '+(b[1]<a[1]?'למעלה ':b[1]>a[1]?'למטה ':'')+(b[0]<a[0]?'שמאלה':b[0]>a[0]?'ימינה':'')+' ולחצו'+(snap?' בהצמדת '+snap:' בנקודה המסומנת')+'.',{p:b,snap,op:'line',origin:a,after:'LINE Specify next point or [Undo]:',add:[{s:path([a,b],width).replace('<path ','<path data-segment="" ')}]});
     anchor='';
   }
   key('Enter','מסיימים את הקו','לחצו Enter כדי שהלחיצה הבאה לא תוסיף קטע נוסף.');
 }
 function fill(p,s){
   tool('Hatch','ב־Draw לחצו על הריבוע המפוספס. הגבול כבר סגור.','HATCH Pick internal point:');
   const tab='Hatch Creation',after='HATCH Pick internal point:';
   tool('SOLID','בגלריית Pattern בחרו מילוי אחיד.',after,{tab});
   tool('Pick Points','בקבוצת Boundaries בחרו נקודה פנימית.',after,{tab});
   step('ממלאים את השטח','לחצו בתוך הגבול הסגור. בדקו שהמילוי נעצר בקווים.',{tab,p,after,op:'fill',add:[{s}]});
   tool('Close Hatch Creation','לחצו על כפתור הסגירה מימין כדי לסיים את המילוי.','Command:',{tab});
 }
 function arrow(pts){
   lines(pts,'גבול ראש החץ',{close:true,width:.9});
   const center=[0,1].map(k=>pts.reduce((s,p)=>s+p[k],0)/3);
   fill(center,line('M'+pts.join('L')+'Z','currentColor',.45,'currentColor'));
 }
 function text(x,y,v,size=14,angle=0){
   tool('Text','ב־Home, בקבוצת Annotation, פתחו את החץ מתחת ל־Text.','Command:',{dropdown:true});
   menu(['Multiline Text','Single Line'],1,'בחרו שורת טקסט אחת. בדוגמה משתמשים בסגנון שגובהו אינו קבוע.','TEXT Specify start point or [Justify/Style]:');
   value('J','בוחרים יישור','הקלידו J ולחצו Enter כדי לבחור נקודת יישור.','Enter an option [Align/Fit/Center/Middle/Right/TL/TC/TR/ML/MC/MR/BL/BC/BR]:');
   value('MC','מרכז הכיתוב','הקלידו MC ולחצו Enter. נקודת ההצבה תהיה באמצע הכיתוב.','Specify middle center point:');
   step('ממקמים את הכיתוב','לחצו במרכז המקום המיועד לכיתוב '+v+'.',{p:[x,y],after:'Specify height:'});
   const k=view[2]/500;
   anchor=at(x,y,line('M-9 0H9M0 -9V9',gold,1.3),k);
   value(size,'גובה האותיות','בדוגמה מקלידים '+size+' ולוחצים Enter. התאימו את הגובה לגודל השרטוט שלכם.','Specify rotation angle:');
   value(angle,'כיוון השורה','הקלידו '+angle+' ולחצו Enter '+(angle?'לשורה אנכית מלמטה למעלה.':'לשורה אופקית.'),'Enter text:');
   anchor='';
   step('מקלידים את הכיתוב','הקלידו '+v+'.',{keys:String(v),cue:form(label(x,y,editing(v),size,angle),white),after:'Enter text:'});
   anchor=form(label(x,y,v,size,angle),white);
   key('Enter','מאשרים את השורה','לחצו Enter לסיום השורה.','Enter text:',{op:'text',add:[{s:label(x,y,v,size,angle),color:gold,label:[x,y,v,size,angle]}]});
   anchor='';
   key('Enter','יוצאים מהכתיבה','לחצו שוב Enter בשורה הריקה לסיום.');
 }
 function revise(x,y,v){
   const e=drawing.find(e=>e.label&&Math.abs(e.label[0]-x)<.01&&e.label[1]===y);
   const [, ,old,size,angle]=e.label;
   if(String(old)===String(v))return;
   const after='TEXTEDIT',p=[x,y];
   step('עורכים את '+old,'לחצו פעמיים על הכיתוב המסומן.',{mouse:'double-left',p,after});
   const cover=at(x,y,'<g transform="rotate('+(-angle)+')">'+box(-size*String(old).length*.32,-size*.6,size*String(old).length*.64,size*1.2,blue,'none')+'</g>');
   key('Ctrl+A','מסמנים את התוכן','בתוך עורך הטקסט סמנו את כל התוכן.',after,{cue:cover+form(label(x,y,old,size,angle),white)});
   step('מחליפים ל־'+v,'הקלידו '+v+' במקום הטקסט המסומן.',{keys:String(v),after,op:'edit',replace:e.key,add:[{s:label(x,y,v,size,angle),color:gold,label:[x,y,v,size,angle]}]});
   step('מאשרים את העריכה','לחצו מחוץ לכיתוב כדי לשמור את השינוי.',{p:[x+view[2]*.055,y+view[3]*.06],after:'Select an annotation object or [Undo/Mode]:'});
   key('Esc','מסיימים עריכה','אם התוכנה מחכה לבחירה נוספת, צאו ב־Esc.');
 }

 function copies(source,a,b,base,dx,n,what,snap){
   tool('Copy','ב־Home בקבוצת Modify לחצו על סמל שני העיגולים של Copy. מעתיקים '+what+'.','COPY Select objects:');
   step('פינת חלון הבחירה','לחצו בשטח ריק '+(a[0]>b[0]?'מימין. נבחר מימין לשמאל, בלי לגעת בפס.':'משמאל. נבחר משמאל לימין כדי לכלול רק מה שנמצא כולו בחלון.'),{p:a,after:'Specify opposite corner:'});
   const c=a[0]>b[0]?green:blue;
   step('משלימים את הבחירה','לחצו בפינה הנגדית. בדקו שהבחירה כוללת '+what+' בלבד.',{p:b,origin:a,cue:box(Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]),c,c,'data-selection="" fill-opacity=".18"'),after:'COPY Select objects:'});
   selection=source.map(e=>form(e.s,blue)).join('');
   key('Enter','מאשרים את הבחירה','לחצו Enter. עכשיו בוחרים מאיפה למדוד את ההזזה.','COPY Specify base point:');
   step('נקודת בסיס','לחצו על הנקודה המסומנת בהצמדת '+snap+'. עדיין לא נוצר עותק.',{p:base,snap,after:'COPY Specify second point or [Array]:'});
   value('A','בוחרים Array','בתוך Copy הקלידו A ולחצו Enter לבחירת Array.','Enter number of items to array:');
   value(n,'כמה פריטים יהיו בסך הכול','הקלידו '+n+' ולחצו Enter. גם המקור נספר. נשאר לקבוע את המרווח.','Specify second point or [Fit]:');
   value('F','בוחרים Fit','הקלידו F ולחצו Enter. עכשיו נקבע את מיקום העותק האחרון.','Specify second point for array:');
   const add=[];
   for(let j=1;j<n;j++)for(const e of source){
     const d=dx*j;
     add.push({s:at(d,0,e.s),color:e.color,label:e.label&&[e.label[0]+d,...e.label.slice(1)]});
   }
   const last=[base[0]+(n-1)*dx,base[1]];
   selection='';
   step('ממקמים את העותק האחרון','הזיזו ימינה באותו גובה ולחצו במיקום האחרון. רק עכשיו נוספו '+(n-1)+' עותקים במרווחים שווים.',{p:last,op:'copy',add,after:'COPY Specify second point or [Exit/Undo]:'});
   key('Esc','מסיימים את ההעתקה','לחצו Esc כדי שלא ייווצר עותק נוסף.');
 }
 function toggle(){
   ortho=!ortho;
   key('F8',ortho?'מפעילים Ortho':'מכבים Ortho',ortho?'לחצו F8 אם Ortho כבוי. כך קל לצייר קו אופקי.':'אם Ortho פעיל, לחצו F8 כדי לאפשר גם קווים נטויים.');
 }
 function contacts(x,y,n,trip=false){
   circle(x,y,3.6,'המגע העליון');
   circle(x,y+36,3.6,'המגע התחתון');
   if(x===76&&y===418)chapter('הקו הנטוי וסימני המגע',[10,382,135,94]);
   if(ortho)toggle();
   lines([[x-.95,y+32.53],[x-9,y+3]],'הקו הנטוי מהיקף המגע התחתון');
   for(let i=0;i<n;i++)lines([[x-10,y+12+i*4],[x-1,y+10+i*4]],'הסימון הקצר החוצה את הקו');
   if(x===76&&y===418)chapter('ראש החץ והמילוי',[18,394,94,62]);
   lines([[x-8.1,y+6.3],[x-(trip?26:23),y+(trip?11.5:10.6)]],'זרוע הסימון');
   if(trip)lines([[x-28,y+5],[x-24,y+19]],'הקו בקצה הזרוע');
   else arrow([[x-33,y+14],[x-23,y+9],[x-22,y+13]]);
 }
 function sw(x,y){
   circle(x,y,6,'המגע העליון');
   circle(x,y+38,6,'המגע התחתון');
   if(ortho)toggle();
   const ln=(pts,what)=>lines(pts.map(([a,b])=>[x+a,y+b]),what,{width:2.5});
   ln([[-3,5.2],[-20,36]],'הקו הנטוי');
   ln([[-9.4,17],[-21,10],[-19,5],[-24,2],[-27,7],[-38,1]],'הקו השבור, קודקוד אחר קודקוד');
   ln([[-13.3,24],[-32,13]],'זרוע החץ');
   arrow([[x-45,y+6],[x-30,y+10],[x-34,y+16]]);
 }
 function strip(x,y,n){
   rect([x-16,y-15],[x+16+(n-1)*23,y+15]);
   const start=drawing.length;
   circle(x,y,6,'הנקודה הראשונה');
   fill([x,y],dot(x,y,6,'currentColor','currentColor'));
   copies(drawing.slice(start),[x-10,y-10],[x+10,y+10],[x,y],23,n,'את העיגול ואת המילוי','Center');
 }
 chapter('מסגרת הלוח');
 step('מתחילים מדף ריק','זו דרך אחת לצייר לפי הדף. המידות להמחשה. בדוגמה הכנו שכבות והפעלנו הצמדות לקצה, לאמצע, למרכז, לרבע מעגל ולנקודה קרובה. אפשר לעבור ישירות לכל חלק בתפריט הפרקים.');
 if(!home){
   setLayer('FRAME');rect([15,235],[725,645],true);
   chapter('הפס האופקי');setLayer('BUS');toggle();
   lines([[76,392],[697,392]],'הפס האופקי',{width:4.3});
   setLayer('0');
   chapter('היציאה הראשונה · שני המגעים',[16,382,118,85]);
   const start=drawing.length;
   contacts(76,418,1);
   chapter('הקווים ועיגול המספר',[-80,365,325,296]);
   lines([[76,392],[76,414.4]],'הקטע מהפס למגע העליון',{start:'Endpoint',end:'Quadrant'});
   circle(76,612,14,'מספר המעגל');
   lines([[76,457.6],[76,598]],'הקו הארוך בין העיגולים',{start:'Quadrant',end:'Quadrant'});
   chapter('מספר, זרם ותיאור היציאה',[-64,416,290,240]);
   text(76,612,9,13);text(92,468,'10A',12);text(68,534,names[0],12,90);
   chapter('העתקה ל־18 יציאות',[1,342,762,330]);
   copies(drawing.slice(start),[101,400],[34,632],[76,392],36,18,'את היציאה הראשונה','Endpoint');
   for(let i=1;i<18;i++){
     const x=76+i*36;
     if([1,2,6,9,13,15].includes(i))chapter('עריכת הכיתוב ממעגל '+numbers[i],[x-118,375,370,295]);
     revise(x,612,numbers[i]);revise(x-8,534,names[i]);
     if(i>=9)revise(x+16,468,'16A');
   }
   chapter('הסימונים ליד 40 ו־41',[505,389,240,209]);
   text(626,534,'3x16A',11,90);
   for(const y of [434,438])lines([[642,y],[651,y-2]],'סימון נוסף ליד מעגל 41');
   chapter('הסמל העליון במרכז',[296,216,211,109]);
   contacts(390,253,3);text(423,290,'3x25A');
   chapter('הסמל התחתון במרכז',[305,292,185,119]);
   contacts(390,323,4,true);
   lines([[390,292.6],[390,319.4]],'הקו בין הסמלים',{start:'Quadrant',end:'Quadrant'});
   lines([[390,362.6],[390,392]],'הקטע עד הפס',{start:'Quadrant',end:'Nearest'});
   text(417,347,'דגם A',12);text(423,362,'4x40A',13);text(423,377,'0.03A',13);
   chapter('המסגרת והסמלים מעל הלוח',[242,-21,289,201]);
   setLayer('FRAME');rect([315,8],[468,158],true);setLayer('0');
   rect([366,18],[414,62]);circle(390,40,20,'העיגול שבריבוע');
   rect([380,92],[400,148]);circle(390,104,3.6,'המגע העליון');circle(390,138,3.6,'המגע התחתון');
   lines([[390,62],[390,100.4]],'הקטע העליון',{start:'Midpoint',end:'Quadrant'});
   lines([[390,141.6],[390,148]],'הקטע הקצר',{start:'Quadrant',end:'Midpoint'});
   text(435,113,'קופסת',13);text(435,128,'מהדקים',13);
   chapter('האליפסה וסימון 401',[310,123,228,155]);
   lines([[390,148],[390,249.4]],'הקו האנכי',{start:'Midpoint',end:'Quadrant'});
   tool('Ellipse','בקבוצת Draw פתחו את החץ ליד האליפסה.','Command:',{dropdown:true});
   menu(['Center','Axis, End','Elliptical Arc'],0,'בחרו אליפסה לפי מרכז.','ELLIPSE Specify center of ellipse:');
   step('מרכז האליפסה','לחצו על הקו האנכי.',{p:[390,212],after:'Specify endpoint of axis:'});
   step('חצי הציר הראשון','לחצו מעט ימינה מהמרכז.',{p:[395,212],after:'Specify distance to other axis:'});
   step('חצי הציר השני','לחצו מעט מעל המרכז לסיום האליפסה.',{p:[390,209.3],op:'ellipse',add:[{s:'<ellipse cx="390" cy="212" rx="5" ry="2.7" fill="none" stroke="currentColor"/>'}]});
   circle(477,212,13,'סימון 401');
   lines([[390,212],[464,212]],'קו הסימון',{start:'Center',end:'Quadrant'});
   text(477,212,'401',12);text(429,202,'5x10–40 Ø',12);
   chapter('כותרת הלוח',[408,191,351,191]);
   text(591,257,'סכמה ללוח חשמל דירתי',19);text(591,280,'קומת קרקע',19);
 }else{
   rect([24,170],[766,638]);
   chapter('הפס האופקי');toggle();
   lines([[248,489],[544,489]],'הפס המשותף',{width:3});
   chapter('שני מגעים, קו שבור וחץ',[137,485,183,113]);
   const start=drawing.length;
   sw(248,526);
   chapter('השלמת היציאה והחץ התחתון',[126,456,242,185]);
   lines([[248,489],[248,520]],'הקטע העליון',{width:3,start:'Endpoint',end:'Quadrant'});
   lines([[248,570],[248,594]],'הקטע היורד',{width:3,start:'Quadrant'});
   arrow([[244,594],[252,594],[248,609]]);
   chapter('העתקה לחמש יציאות',[143,439,476,213]);
   copies(drawing.slice(start),[267,499],[184,618],[248,489],74,5,'את היציאה הראשונה','Endpoint');
   text(396,620,'מעגלי הבית',17);
   chapter('פס האפס · שש נקודות',[2,449,219,150]);
   strip(48,550,6);text(108,519,'פס האפס',17);
   chapter('פס הארקה · שבע נקודות',[531,445,271,175]);
   strip(592,550,7);text(664,519,'פס הארקה',17);
   chapter('פס השוואת פוטנציאלים',[343,32,279,169]);
   strip(409,104,6);text(518,134,'פס השוואת',16);text(518,153,'פוטנציאלים',16);
   chapter('נתיך ומונה',[225,152,296,171]);
   rect([365,191],[379,237]);text(304,214,'נתיך חח״י',17);
   rect([353,256],[427,299]);text(390,277,'kWh',21);
   chapter('הסמל הראשי ומפסק המגן',[218,269,268,185]);
   sw(372,323);text(289,325,'מא״ז',17);text(289,347,'ראשי',17);
   rect([353,383],[427,427]);text(390,398,'מפסק',15);text(390,415,'מגן',15);
   chapter('נקודות ההספקה',[170,3,348,181]);
   circle(372,52,5,'נקודת ההספקה');circle(432,52,5,'נקודת האפס');
   text(372,30,'~',22);text(432,30,'N',21);text(267,35,'הספקה',17);text(267,58,'מחברת החשמל',17);
   chapter('הקווים במרכז',[58,10,628,512]);
   const wire=(pts,what,opts={})=>lines(pts,what,{width:2.7,...opts});
   for(const [x,a,b] of [[372,57,256],[372,299,317],[372,367,383],[372,427,489],[409,110,256],[409,299,383],[432,57,98]])
     wire([[x,a],[x,b]],'הקטע האנכי המסומן');
   chapter('הפניות לצדדים',[92,360,594,232]);
   wire([[409,427],[409,452],[380,452]],'הפנייה הראשונה עד תחילת הרווח');
   wire([[364,452],[163,452],[163,544]],'ההמשך מהצד השני של הרווח עד פס האפס',{end:'Quadrant'});
   chapter('קשת מעל החצייה',[317,408,128,89]);
   tool('Arc','פתחו את החץ שמתחת לקשת בקבוצת Draw.','Command:',{dropdown:true});
   menu(['3-Point','Start, Center, End','Start, Center, Angle'],0,'בחרו קשת בשלוש נקודות.','ARC Specify start point:');
   step('תחילת הקשת','לחצו בקצה הימני של הרווח.',{p:[380,452],snap:'Endpoint',after:'ARC Specify second point:'});
   step('דרך איזו נקודה עוברים','לחצו על הקו האנכי מעט מעל החצייה.',{p:[372,444],after:'ARC Specify end point:'});
   step('סוף הקשת','לחצו בקצה השמאלי. עכשיו הקשת משלימה את הרווח.',{p:[364,452],snap:'Endpoint',op:'arc',add:[{s:line('M380 452A8 8 0 0 0 364 452','currentColor',2.7)}]});
   chapter('הקו אל הפס הימני',[170,54,659,543]);
   wire([[455,110],[455,452],[592,452],[592,544]],'הקו לפס הימני',{start:'Quadrant',end:'Quadrant'});
   chapter('סמל ההארקה',[413,9,367,154]);
   wire([[478,98],[478,58],[567,58],[567,89]],'הפנייה לסמל',{start:'Quadrant'});
   for(const [y,d] of [[89,14],[94,9],[99,5]])wire([[567-d,y],[567+d,y]],'הקו האופקי בסמל');
   text(665,89,'הארקת יסוד',19);
   chapter('שם הלוח',[433,165,355,246]);text(609,285,'לוח הדירה',26);
 }
 chapter('השרטוט המלא');
 step('משווים לדף התרגיל','בדקו את מספר היציאות, הכיתובים והסימנים. כדי לחזור לפעולה מסוימת בחרו פרק למעלה. זהו תרגיל שרטוט בלבד.');
 r.title=title;
 return r;
}

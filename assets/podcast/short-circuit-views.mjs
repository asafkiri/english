// Enlarged, audio-driven details. "Full page" retains the original figures and sources.
import {C,S,B,G,O,V,P,PB,PG,PO,W,box,dot,label,path,line,arrow,ramp,flow,support} from './busbars/ink.mjs';

const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const fade=(opacity,drawing)=>'<g opacity="'+opacity+'">'+drawing+'</g>';
const note=(text,color=B,bg=PB)=>box(19,342,682,56,bg,11)+label(360,379,text,26,color);
const steel='<defs><linearGradient id="sc8-metal" x2="0" y2="1"><stop stop-color="#1e516f"/><stop offset=".38" stop-color="#80aec9"/><stop offset=".78" stop-color="#386787"/><stop offset="1" stop-color="#1a415a"/></linearGradient></defs>';

// Keep both conductors, source, breaker and load in the very same position.
// Only one fault is present at a time. The first anecdote is shown in slow motion.
function loop(cue,t){
 const normal=cue===48.9 && t<17.2;
 const far=cue===1106.6?t>=3.6:![0,48.9,70.1].includes(cue);
 const fault=far?532:262, end=normal?632:fault;
 const open=cue===0?ramp(t,8.2,.48):0;
 const heat=far&&cue<45?(cue===30.05?1:ramp(t,5.6,4.8)):0;
 const red='#b12d22', active=normal?G:red;
 let s=steel+box(121,12,183,313,P,18)+label(186,40,'לוח ראשי',25)+
   label(66,47,'מקור',24)+label(632,63,'מכונה',25)+
   label(397,81,'מוליך מופע',24,O)+label(397,321,'מוליך אפס',24,B);
 if(heat){
   s+=fade(heat*.38,line(263,104,532,104,'#ff842c',36)+line(263,274,532,274,'#ff842c',36));
   s+=fade(heat,many(5,i=>path('M'+(330+32*i)+' 162q-10 -7 0 -15t0 -15',O,4)+
       path('M'+(330+32*i)+' 244q-10 -7 0 -15t0 -15',O,4)));
 }
 // Reduced contrast beyond the fault distinguishes a connected, bypassed load.
 const run=(x,X,c)=>line(x,104,X,104,c,12)+line(x,274,X,274,B,12);
 s+=path('M66 147V104H143',O,10)+path('M66 231V274H216',B,10)+run(216,end,O);
 if(!normal)s+=fade(.32,run(end,632,O));
 s+=dot(66,189,42,W,C,4)+path('M39 189q13 -32 27 0t27 0',B,4)+
   label(33,114,'L',25,O)+label(67,310,'N',25,B);
 s+=box(129,52,102,93,W,10,S,3)+
   line(143,104,143+73*Math.cos(open*.56),104-73*Math.sin(open*.56),open?red:C,7)+
   dot(143,104,7,W,C,4)+dot(216,104,7,W,C,4)+
   label(180,176,'מפסק',24)+label(180,208,open?'פתוח':'סגור',24,open?red:G);
 // Stator windings surround the rotor of the load.
 s+=fade(normal?1:.61,line(632,104,632,274,C,7)+
   box(560,154,90,75,'url(#sc8-metal)',12,C,3)+many(4,i=>line(565,165+14*i,605,165+14*i,'#add6ea',2))+
   dot(641,189,49,'#b7ced8',C,3)+dot(641,189,41,'#193d5d')+
   many(10,i=>dot(641+32*Math.cos(i*.628),189+32*Math.sin(i*.628),5,'#f69b54'))+
   dot(641,189,22,'url(#sc8-metal)',W,2)+dot(641,189,8,C));
 for(const [x,l] of [[262,'A'],[532,'B']]){
   const chosen=x===fault&&!normal;
   s+=dot(x,66,21,chosen?active:W,chosen?active:S,2)+label(x,75,l,25,chosen?W:S);
   if(chosen)s+=line(x,104,x,274,red,13)+dot(x,104,11,red)+dot(x,274,11,red);
 }
 if(!open){
   const lead='M66 146V104H'+end,back='M'+end+' 274H66V232';
   s+=flow(lead,t,W,4,76)+flow(back,t,W,4,76);
   if(!normal)s+=flow('M'+end+' 104V274',t,W,4,76);
 }
 const middle=normal?'דרך המכונה':heat>.45?'הכבל מתחמם':open?'הזרם פסק':far?'קצר רחוק':'קצר קרוב';
 s+=label(397,198,middle,26,active);
 if(normal)s+=line(641,189,641+18*Math.cos(t*4),189+18*Math.sin(t*4),W,4);
 const msg=open?'המפסק פתח את הלולאה וקטע את הזרם':
   normal?'במצב תקין הזרם עובר דרך המכונה':
   heat>.45?'ככל שהניתוק מתעכב מצטבר יותר חום':
   far?'הזרם עובר בכבל הארוך בשני הכיוונים':'הזרם חוזר למקור כבר ליד הלוח';
 return s+note(msg,normal||open?G:O,normal||open?PG:PO);
}


// Same RL example as the atlas, x measured in periods. Locate the actual
// first maximum of the sum, not the nearest maximum of the periodic term.
const angle=80*Math.PI/180, omega=2*Math.PI;
const periodic=x=>Math.sin(omega*x-angle);
const transient=x=>Math.sin(angle)*Math.exp(-omega*x/Math.tan(angle));
const total=x=>periodic(x)+transient(x);
function firstPeak(){
 let left=.25,right=.5;
 for(let i=0;i<25;i++){
   const x=(left+right)/2;
   if(Math.cos(omega*x-angle)>transient(x)/Math.tan(angle))left=x;
   else right=x;
 }
 return (left+right)/2;
}
const peak=firstPeak(), X=x=>67+607*x/3.65, Y=y=>209-y*87;
const graph=(fn,color,sw,dash)=>path('M'+Array.from({length:361},(_,i)=>{
 const q=i*3.65/360;
 return X(q).toFixed(1)+' '+Y(fn(q)).toFixed(1);
}).join('L'),color,sw,'none',dash);
const traces=graph(periodic,B,3.5,'9 7')+graph(transient,V,4,'6 8')+graph(total,G,5.5,'none');
const equation='<text x="435" y="102" font-size="27" font-family="serif" font-style="italic" text-anchor="middle" direction="ltr">'+
 [[G,'k'],[B,'p'],[V,'a']].map(([c,l],i)=>(i===0?'':i===1?' = ':' + ')+'<tspan fill="'+c+'">i<tspan dy="7" font-size="19">'+l+'</tspan><tspan dy="-7">(t)</tspan></tspan>').join('')+'</text>';
function peakView(cue,t){
 const first=cue===545.7, decay=cue===605.1;
 const x=first?peak*ramp(t,2.75,3.6):decay?3.65*ramp(t,.3,7):peak+(3.65-peak)*ramp(t,3.4,7);
 const a=periodic(x), b=transient(x);
 let s=label(159,30,'זרם ההלם',25,O)+line(158,38,X(peak),Y(total(peak))-10,O,2)+
   arrow(67,316,67,39,S,2)+arrow(45,209,699,209,S,2)+label(41,61,'i',24,S)+label(695,237,'t',22,S)+
   label(321,34,'מחזורי',24,B)+label(456,34,'זמני',24,V)+label(595,34,'סכום',24,G)+
   line(240,25,274,25,B,4,'9 6')+line(387,25,421,25,V,4,'6 6')+line(520,25,551,25,G,5)+
   equation+traces+dot(X(peak),Y(total(peak)),7,O,W,2);
 s+=line(X(x),54,X(x),309,S,2,'6 6');
 for(const [v,col] of [[a,B],[b,V],[a+b,G]])s+=dot(X(x),Y(v),8,col,W,2.5);
 if(first){
   // A signed vertical addition. The second arrow starts at the first endpoint.
   s+=arrow(X(x)-29,Y(0),X(x)-29,Y(a),B,4,11)+arrow(X(x)-14,Y(a),X(x)-14,Y(a+b),V,4,11);
 }
 const msg=first?(x===0?'ברגע הקצר הרכיבים מנוגדים והסכום אפס':a<0?'הרכיב המחזורי עדיין שלילי':'שני הרכיבים חיוביים והסכום מגיע לשיא'):
   decay?'הרכיב הזמני דועך והסכום מתקרב לסינוס':
   cue===556.2?'השיא הרגעי קובע את המאמץ המכני':'השיא הראשון גבוה משיא הסינוס לבדו';
 return s+note(msg,first&&x===0?O:G,first&&x===0?PO:PG);
}

// Axonometric detail. In this illustrative instant the two outer phases
// carry current in the opposite direction to the middle phase. The lateral
// deflection is exaggerated, and vanishes at both fixing points.
function bars(cue,t){
 const load=cue===990.1?0:ramp(t,.9,2.7);
 const deflection=load*21;
 let s=label(345,25,load?'כוחות על הפסים ברגע של זרם שיא':'שלושה פסי נחושת על מבודדים',25,C);
 const top=(j,x)=>149+66*j-(x-104)*.157;
 for(const x of [104,542]){
   s+=line(x,top(0,x)+59,x+92,top(2,x)+59,S,15);
 }
 for(let j=0;j<3;j++){
   const x=104+j*46, y=top(j,104), d=(j-1)*deflection;
   for(const f of [0,438])s+=support(x+f,top(j,104+f)+14,.75);
   const edge=(dy,dx=0)=>'M'+(x-39+dx)+' '+(y+6+dy)+'l39 -6q219 '+(-34.4+d*2)+' 438 -68.8l38 -6';
   if(load)s+=line(x,y,x+438,y-68.8,S,2,'6 6');
   s+=path(edge(1), '#883717',25)+path(edge(1),'#bc5f2d',21)+
      path(edge(-10,-4),'#843d1d',13)+path(edge(-10,-4),'#ffce89',9)+
      path(edge(-3),'#fa9959',2);
   for (const f of [0,438])s+=dot(x+f-4,top(j,104+f)-10,5,W,S,2);
   const q=(t*.26)%1, r=j===1?1-q:q;
   s+=dot(x+438*r,y+3-68.8*r+4*d*r*(1-r),5.5,W,'#903e17',2);
   if(load&&j!==1){
     const a=x+220, b=y-34+d;
     s+=fade(load,arrow(a,b+15*(j-1),a,b+55*(j-1),O,6,16)+label(a+25,b+47*(j-1)+8,'F',26,O));
   }
 }
 s+=fade(1-load,arrow(104,107,542,38,G,3,13,true)+label(315,64,'ℓ',23,G)+
    arrow(57,160,103,226,B,3,12,true)+label(51,218,'d',26,B));
 return s+note(load?'הכיפוף בין המבודדים מוצג בהגזמה':'המרחק בין המבודדים נמדד לאורך הפס',load?O:B,load?PO:PB);
}

export function sceneFor({p,t:cue,y},seconds){
 if(p===1&&y<500)return loop(cue,seconds);
 if(p===2&&[141.1,151.05,175.25].includes(cue))return contacts(cue,seconds);
 if(p===3&&y<200)return symmetry(cue,seconds);
 if(p===17&&y<200)return feeders(cue,seconds);
 if(p===7&&y>=515)return peakView(cue,seconds);
 if(p===20&&y<200&&cue!==1075.7)return bars(cue,seconds);
 return null;
}

// The three phasors rotate together with constant angular separation.
const colors=[O,V,G];
function phaseClock(x,y,t){
 const a=t*1.08, r=84;
 let s=dot(x,y,r,W,'#afc7d5',2)+line(x-r,y,x+r,y,S,1.5,'5 6')+line(x,y-r,x,y+r,S,1.5,'5 6');
 const point=(i,R)=>[x+R*Math.cos(a-i*omega/3),y-R*Math.sin(a-i*omega/3)];
 s+=path('M'+point(0,40).join(' ')+'A40 40 0 0 1 '+point(1,40).join(' '),S,3);
 for(let i=0;i<3;i++)s+=arrow(x,y,...point(i,r),colors[i],5)+label(...point(i,r+21),i+1,23,colors[i]);
 return s+dot(x,y,5,C)+label(x,311,'120°',28);
}
function contacts(cue,t){
 const triple=cue===141.1, earth=cue===175.25;
 const m=triple?2:1, k=earth?1:0;
 const y=i=>82+i*67;
 let s=label(223,36,'מוליכי ההזנה',26)+label(572,36,triple?'זרמי המופעים':earth?'מסלול נוסף':'לולאת הקצר',26);
 for(let i=0;i<4;i++){
   const active=i>=k&&i<=m+k, col=i===3?B:colors[i];
   s+=label(44,y(i)+9,i===3?'N':'L'+(i+1),26,col)+
      line(82,y(i),420,y(i),active?col:'#c4cfd8',active?12:6)+
      line(82,y(i)-3,420,y(i)-3,W,1.5);
   if(active&&!triple&&!earth)s+=flow(i?'M333 149H82':'M82 82H333',t,W,4);
 }
 s+=line(333,y(k),333,y(m+k),'#a83b22',10)+
    many(m+1,i=>dot(333,y(i+k),10,'#ab3718',W,2));
 if(triple)s+=phaseClock(571,164,t);
 else if(earth)s+=path('M333 216H574V262M537 262H611M549 276H599M561 290H587',G,6)+
   label(574,177,'לאדמה',26,G)+arrow(465,205,533,205,G,4);
 else s+=path('M475 82H632V149H475',S,6)+arrow(482,82,571,82,O,7)+arrow(614,149,525,149,V,7)+
   label(563,206,'הלוך במופע אחד',24,O)+label(563,248,'חזרה בשני',24,V);
 return s+note(triple?'שלושה זרמים שווי גודל בהפרש של שליש מחזור':
   earth?'מגע באדמה משנה את חלוקת הזרמים':'מוליך האפס מחוץ ללולאה');
}
function symmetry(cue,t){
 const single=cue===192.6;
 let s=label(214,38,'שלוש עכבות זהות',26)+label(570,38,'זרמי המופעים',26)+phaseClock(570,163,t);
 s+=line(77,97,77,265,S,4)+line(382,97,382,265,O,6);
 for(let i=0;i<3;i++){
   const y=97+84*i, c=colors[i];
   s+=fade(single&&i!==1?.38:1,
     label(39,y+9,'L'+(i+1),24,c)+line(77,y,382,y,c,5)+
     dot(145,y,25,W,c,3)+path('M128 '+y+'q8 -22 17 0t17 0',c,3)+
     box(212,y-24,89,48,W,5,c,3)+label(256,y+9,'Zₖ',27,c)+dot(382,y,9,O,W,2));
 }
 if(single)s+=box(65,146,251,70,'none',13,V,3);
 return s+note(single?'בגלל הסימטריה אפשר לחשב מופע אחד':'שלושת המופעים נפגשים בנקודת הקצר');
}

// The breaker at the bottom carries the phasor sum. Avoid implying the
// magnitudes can be added without first accounting for phase.
function feeders(cue,t){
 const output=cue===907, merge=output?1:ramp(t,3.5,1.8);
 let s=box(51,194,618,32,'#a04c21',4)+box(51,196,618,8,'#fec081',3)+
   label(360,182,'פס משותף',26)+label(360,42,'שני מקורות',27);
 for(const [x,c,i] of [[155,B,1],[565,V,2]]){
   const sub=i===1?'₁':'₂';
   s+=line(x,37,x,210,c,7)+line(x,210,360,210,c,8)+
      dot(x,37,28,W,c,4)+path('M'+(x-20)+' 37q10 -26 20 0t20 0',c,4)+
      box(x-39,79,78,42,W,6,c,3)+label(x,109,'Z'+sub,26,c)+
      box(x-22,137,44,44,W,5,c,3)+line(x,137,x,181,c,5)+dot(x,210,9,c,W,2)+
      arrow(x-64,79,x-64,175,c,5)+label(x-93,137,'I'+sub,27,c)+
      flow('M'+x+' 182V210H360',t,W,4)+label(x+67,165,'מפסק',22,c);
 }
 s+=line(360,210,360,319,G,8)+dot(360,210,11,G,W,2)+
   box(334,243,52,47,W,6,G,3)+line(360,243,360,290,G,6)+
   path('M365 299l-21 18h15l-9 18 26 -24h-16Z',O,2,O)+label(418,323,'קצר',25,O)+label(491,275,'מפסק יציאה',25,G);
 s+=fade(merge,flow('M360 215V306',t,W,4)+arrow(298,230,298,302,G,5)+label(229,274,'I₁ + I₂',29,G));
 return s+note(output?'מפסק היציאה נושא את הסכום הווקטורי':'דרך כל כניסה עוברת תרומת המקור שלה');
}

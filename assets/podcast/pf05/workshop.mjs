// Physical views for the theory recording only. All motion derives from edited audio.
// The examples show relative changes. No data from the exam exercises is used here.
import {C,S,B,G,O,P,PB,PG,PO,W,arrow,box,dim,dot,flow,label,line,path,ramp,wave} from '../busbars/ink.mjs';

const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(x,y,art,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;
const fade=(v,art)=>`<g opacity="${v}">${art}</g>`;
const face=(d,fill,stroke=C,sw=2)=>path(d,stroke,sw,fill);
const oval=(x,y,a,b,fill,c='none',sw=2)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`;
const ring=(x,y,r,n,fn)=>many(n,i=>fn(x+r*Math.cos(i*2*Math.PI/n),y+r*Math.sin(i*2*Math.PI/n),i));
const rule=(text,c=B,bg=PB)=>box(22,344,676,55,bg,11)+label(360,381,text,26,c);
const paint=(id,colors,vertical=false)=>`<linearGradient id="pf5-${id}" x2="${vertical?0:1}" y2="${vertical?1:0}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const metal='url(#pf5-steel)', copper='url(#pf5-copper)', shell='url(#pf5-body)';
export const materials='<defs>'+
 paint('steel',['#8398a9','#eef6f9','#b6c6d2','#638098','#94adbe'])+
 paint('body',['#235c86','#6bb2d4','#3b85a9','#1b5279','#103550'],true)+
 paint('copper',['#9c421b','#ffb776','#ffdc9a','#b55427','#80300f'],true)+
 paint('insulator',['#163752','#48718e','#204860','#162f42'],true)+'</defs>';

// Boxes, chain pitch and the roller witness mark all use the same travel distance.
function parcel(x,y){
 return group(x,y,face('M0 0l25 -16h66L66 0Z','#ffe2ab','#a24c23')+
   face('M66 0l25 -16v65L66 65Z','#b96935','#8a4121')+
   box(0,0,66,65,'#efb172',2,'#994d27',2)+
   face('M26 0l25 -16h14L40 0v21l-7 -4 -7 4Z','#ca7845','none')+
   box(8,36,35,20,'#fff9eb',1)+many(8,i=>line(12+i*3.5,40,12+i*3.5,50,C,i%3?1:2)));
}
function motor(x,y,t){
 const casing=box(-86,-52,111,104,shell,18,C,3)+
   many(7,i=>line(-62,-38+i*12,18,-38+i*12,'#80b6d3',3))+
   box(-72,-70,58,20,metal,4,C,2)+line(-68,-65,-18,-65,C,2)+
   box(-77,44,128,14,S,3,C,2)+
   dot(26,0,57,'#9dbccd',C,3)+dot(26,0,49,'#1f567c',C,2)+
   ring(26,0,38,12,(a,b)=>dot(a,b,6,'#ef9853','#8d3f17',2))+
   dot(26,0,28,metal,C,2)+
   `<g transform="rotate(${t*180/Math.PI} 26 0)">`+ring(26,0,19,4,(a,b)=>dot(a,b,4,C))+
   line(26,0,26,-25,W,4)+'</g>'+dot(26,0,11,S,C,2);
 return group(x,y,casing);
}
export function conveyor(scene,t){
 const travel=t*43, turn=travel/17;
 let s=oval(352,307,323,17,'#e5edf3')+label(133,45,'מנוע חשמלי',27,B)+
   line(122,58,122,149,S,2,'5 6')+label(451,45,'הארגזים נעים בקצב קבוע',26,G)+
   arrow(303,66,608,66,G,4)+flow('M304 66H592',t,'#75cfb9',3,43);
 for(const x of [285,593]){
   s+=box(x+31,192,16,94,metal,2,S,2)+box(x,238,21,67,metal,2,S,2)+box(x-9,302,40,8,C,2);
 }
 s+=face('M253 206l42 -27h363l-42 27Z','#284d65')+
   many(14,i=>line(256+i*26+travel%26,205,296+i*26+travel%26,180,'#638092',2))+
   face('M620 207l41 -26q32 20 0 42l-41 24Z',S)+box(232,205,410,43,'#395e78',22,C,3)+
   many(10,i=>{
     const x=254+i*40;
     return dot(x,226,17,metal,C,2)+line(x,226,x+14*Math.sin(turn),226-14*Math.cos(turn),S,3)+dot(x,226,4,C);
   });
 s+=many(3,i=>{
   const p=(travel+110*i)%330;
   return fade(Math.min(1,p/24,(330-p)/24),parcel(262+p,130));
 });
 s+=motor(102,232,turn)+box(125,219,130,15,metal,6,C,2)+dot(254,226,10,metal,C,2)+
   label(216,141,'ציר',25,S)+line(216,150,216,216,S,2)+dot(216,222,4,S)+
   label(447,286,'מסוע',25,S);
 if(scene==='steady')s+=fade(.5+.5*wave(t,3),arrow(395,262,512,262,G,4));
 return s+rule(scene==='steady'?'אותו מתח במנוע ואותו עומס מכני':'סיבוב הציר מניע את המסוע');
}

export function can(x,y,scale=1){
 return group(x,y,face('M-35 -56H35V54A35 9 0 0 1 -35 54Z',metal,S)+
   oval(0,-56,35,10,'#d5e2e9',S)+[-13,13].map(a=>box(a-6,-72,12,16,C,2)+box(a-4,-77,8,9,copper,1)).join('')+
   box(-23,-32,46,59,W,4,S,1.6)+path('M0 -26V-8M-14 -8H14M-14 2H14M0 2V21',G,4)+
   line(-31,41,30,41,'#728ba0',2),scale);
}

function strands(x,y,r,flat=1){
 const wire=(a,b)=>oval(a,b,r*.319*flat,r*.319,'#ffd69a','#9d441f',1.7);
 return oval(x,y,r*flat,r,'#9b441b')+wire(x,y)+ring(0,0,r*.646,6,(a,b)=>wire(x+a*flat,y+b));
}
export function cable(t){
 const length=ramp(t,.22,1.7), area=ramp(t,2.18,1.68);
 const end=355+74*length, radius=26+11*area;
 const zoom=radius*2;
 return label(229,43,'מבט לאורך המוליך',26)+label(580,43,'מבט מהקצה',26)+
   dim(45,end,118,'ℓ',B)+
   box(41,198-radius-10,155,2*radius+20,'url(#pf5-insulator)',12,C,2)+
   oval(193,198,(radius+10)*.43,radius+10,'#668297',C,2)+
   box(192,198-radius,end-192,radius*2,copper,0,'#8c411c',2)+
   many(4,i=>line(194,198-radius*(.6-i*.4),end,198-radius*(.6-i*.4),'#a5532c',1.5))+
   strands(end,198,radius,.4)+line(end+3,198-radius,580,198-zoom,S,2,'5 6')+
   line(end+3,198+radius,580,198+zoom,S,2,'5 6')+strands(580,198,zoom)+
   label(558,312,'שטח החתך',25,B)+label(654,312,'A',26,B)+label(342,298,'התנגדות סגולית',24,O)+label(235,298,'ρ',26,O)+
   label(108,298,'בידוד',25,S)+
   rule(area>.05?'יותר נחושת בחתך מקטינה את ההתנגדות':'מוליך ארוך יותר מגדיל את ההתנגדות');
}
export function heating(scene,t){
 const losses=scene==='squareLoss';
 const ratio=losses?1-.32*ramp(t,.3,2.4):1;
 const end=losses?332:520;
 let s=label(losses?189:284,40,'מוליכי המופע',27);
 if(!losses)s+=label(605,40,'חימום',26,O);
 for(let i=0;i<3;i++){
   const y=115+i*85;
   const q=scene==='three'?ramp(t,i*.82,.74):ratio*ratio;
   s+=label(47,y+9,'L'+(i+1),25,S)+box(87,y-20,78,40,'url(#pf5-insulator)',6,C,1.8)+
     oval(164,y,9,20,'#6e879a',C)+box(164,y-12,end-164,24,copper,0,O,1.4)+strands(end,y,12,.55)+
     fade(q,many(4,j=>{
       const x=183+j*(end-198)/3;
       return path('M'+x+' '+(y-19-8*wave(t+j*.35,2))+'q-11 -7 0 -14t0 -14',O,3.5);
     }))+
     fade(.35+.65*q,losses?'':label(604,y+9,'I²R',29,O));
 }
 if(losses){
   s+=label(527,40,'השוואה יחסית',26);
   for(const [y,c,name,v] of [[124,B,'זרם',ratio],[250,O,'הפסדי חום',ratio**2]]){
     s+=label(532,y-21,name,26,c)+box(376,y,305,35,P,5)+box(376,y,305*v,35,c,5);
   }
 }
 return s+rule(losses?'ההפסדים קטנים לפי ריבוע הזרם':'שלושה מוליכים מאוזנים, שלוש תרומות שוות',O,PO);
}

// The separation of charge and the voltage decay together. The capacitor and
// the discharge resistor remain linked after both source contacts have opened.
export function discharge(scene,t){
 const opening=scene==='open', drain=scene==='resistor', magnified=scene==='charged';
 const lift=opening?ramp(t,1.5,1.15):1;
 const q=drain?Math.exp(-.53*t):1;
 const top=82,base=291;
 let s=label(78,38,'מקור',26)+label(364,38,'לוחות הקבל',26,G)+label(612,38,'נגד פריקה',25,O);
 s+=path('M78 150V82H146M78 222V291H146',S,4)+dot(78,186,36,W,S,4)+path('M54 186q12 -28 24 0t24 0',B,4);
 for(const y of [top,base]){
   s+=line(146,y,146+71*Math.cos(.66*lift),y-71*Math.sin(.66*lift),lift>.04?O:B,6)+dot(146,y,6,W,C,3)+dot(217,y,6,W,C,3);
 }
 s+=path('M217 82H612V139M217 291H612V233',C,4)+
   path('M364 82V145M364 228V291',C,4)+dot(364,82)+dot(364,291)+
   box(592,135,40,102,'#f1ddbb',8,'#8a5634',2.2)+
   many(6,i=>line(593,145+i*13,631,154+i*13,O,3.5))+
   box(589,130,46,12,metal,3,S,2)+box(589,232,46,12,metal,3,S,2);
 const scale=magnified?1+.19*ramp(t,0,1.45):1;
 let plates=box(-102,-44,204,88,'#e9f5f8',4,'#9dc6cf',2);
 for(const [y,col,sign] of [[-45,O,'+'],[44,B,'−']]){
   plates+=face('M-112 '+y+'l19 -13h211l-19 13Z',col,col,2)+box(-112,y,211,12,copper,0,col,2)+
     fade(q,many(6,i=>label(-86+35*i,y<0?-10:36,sign,28,col)));
 }
 s+=group(365,184,plates,scale);
 s+=box(184,127,17,118,P,6)+box(184,245-118*q,17,118*q,G,6)+label(154,195,'U',24,G);
 if(drain) {
   s+=fade(Math.sqrt(q),flow('M364 123V82H612V291H364V255',t,G,7,80)+arrow(447,82,500,82,G)+arrow(500,291,447,291,G));
   s+=fade(Math.sqrt(q),many(3,i=>path('M646 '+(157+36*i)+'q12 -9 22 0t22 0',O,4)))+label(666,258,'חום',23,O);
 } else if(magnified) {
   s+=label(365,318,'הפרדת מטענים',24,G);
 }
 return s+rule(drain?'המתח יורד ואנרגיית הקבל הופכת לחום בנגד':lift<.04?'המגעים מחברים את הקבל למקור':'המקור מנותק, עדיין ייתכן מתח בין הלוחות',drain?G:O,drain?PG:PO);
}

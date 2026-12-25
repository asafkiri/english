import {art} from './art.mjs';
const ink='#132f48', sky='#2362be', teal='#007e78', plum='#744bb7', amber='#ab4808', sun='#ffca47', pale='#fff4c9', line='#bed4df', white='#fff', mint='#d7f2ee', blue='#e2efff', bg='#f5f9fb';
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''), cap=x=>Math.min(1,Math.max(0,x)), smooth=x=>cap(x)**2*(3-2*cap(x)), cycle=x=>x-Math.floor(x);
const turn=(x,y,r,a)=>[x+r*Math.cos(a),y+r*Math.sin(a)];
const path=(d,c=ink,w=3,fill='none',op=1,dash='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dash}" opacity="${op}"/>`;
const rect=(x,y,w,h,c,r=10,edge='none',sw=2,op=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}" stroke="${edge}" stroke-width="${sw}" opacity="${op}"/>`;
const dot=(x,y,r,c,b='none',w=2,op=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="${w}" opacity="${op}"/>`;
const l=(x,y,u,v,c=ink,w=3,d='none',a=1)=>path(`M${x} ${y}L${u} ${v}`,c,w,'none',a,d);
const txt=(x,y,s,c=ink,f=25)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-weight="700" font-size="${f}" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}">${s}</text>`;
const group=(svg,x=0,y=0,z=1,op=1)=>`<g transform="translate(${x} ${y}) scale(${z})" opacity="${op}">${svg}</g>`;
const badge=(x,y,s,c=teal,b=mint,w=200)=>rect(x-w/2,y-22,w,44,b,11)+txt(x,y+8,s,c,24);
const sub=(s,i)=>s+`<tspan dy="6" font-size="20">${i}</tspan>`, rk=sub('R','K');
const span=(x,y,u,v,c,w=3)=>l(x,y,u,v,c,w)+(y===v?l(x,y-7,x,y+7,c)+l(u,y-7,u,y+7,c):l(x-7,y,x+7,y,c)+l(u-7,v,u+7,v,c));
const pip=(x,y,u,v,p,c=amber,r=5)=>dot(x+(u-x)*p,y+(v-y)*p,r,c,white,1.5);
const rays=(x,y,w,h,t,n=3)=>seq(n,i=>{const k=i-(n-1)/2;return pip(x+k*w*.13,y,x+k*w*.37,y+h,cycle(t*.55+i*.09),amber,4)});
const glow=(x,y,t,c=teal,r=12)=>dot(x,y,r+11*cycle(t*.48),'none',c,3,1-cycle(t*.48));
const focus=(x,y,w,h,t,c=teal)=>rect(x,y,w,h,'none',12,c,3)+pip(x+9,y,x+w-9,y,cycle(t*.34),c);
function table(s,p,t){
 let a=txt(360,43,'שורות סמוכות באותה עמודה')+rect(97,74,526,264,white,14,line);
 a+=rect(98,75,524,61,ink,12)+txt(489,112,rk,white,28)+txt(230,112,'נצילות באחוזים',white,23)+l(360,137,360,336,line,2);
 a+=txt(489,180,'1.0',sky,30)+txt(230,180,'η⁻',sky,30)+txt(489,312,'1.5',sky,30)+txt(230,312,'η⁺',sky,30);
 const shown=s==='missing',y=shown?237:193+87*p;
 a+=l(126,y,592,y,teal,3,'7 7',.7)+glow(557,y,t,teal,6);
 if(shown)a+=group(badge(489,237,'1.25',teal,mint,130)+badge(230,237,'?',teal,mint,88),0,0,1,.45+.55*p);
 return a+badge(360,387,shown?'בין השורות':'שתי שורות מקור',sky,blue,310);
}
function graph(s,p,t){
 const middle=['midway','aside','segment'].includes(s), top=['top','bottom','height','back','high'].includes(s);
 const pc=s==='midway'?.5:s==='aside'?.5-.14*p:s==='segment'?.5*p:s==='back'?1-.64*p:s==='ends'?.36*(1-p):.36;
 const x=184+408*pc,y=298-198*pc,end=['bracket','join'].includes(s),q=end?.5*p+(s==='join'?.5:0):1;
 let a=rect(107,59,545,287,bg,9)+seq(7,i=>l(116,67+44*i,644,67+44*i,'#d9e7ed',1.5))+seq(9,i=>l(133+61*i,68,133+61*i,340,'#d9e7ed',1.5));
 a+=path('M106 47V347H681',ink,3)+path('M99 58L106 44L113 58M670 340L684 347L670 354',ink)+txt(61,43,'η [%]',ink,23)+txt(674,386,rk,ink,25);
 a+=txt(65,110,'η⁺',sky,28)+txt(65,307,'η⁻',sky,28)+txt(184,386,middle?'1.0':rk+'⁻',sky)+txt(592,386,middle?'1.5':rk+'⁺',sky);
 a+=path('M107 298H184V347M107 100H592V347',sky,2,'none',1,'6 6')+l(184,298,184+408*q,298-198*q,ink,4);
 if(!end&&s!=='ends'){
  a+=path(`M184 298H${x}V${y}Z`,'none',0,teal,.14)+path(`M${x} ${y}H592V100Z`,'none',0,amber,.12);
  a+=path(`M107 ${y}H${x}V347`,teal,2,'none',1,'6 5')+l(184,298,x,y,teal,5);
  if(s!=='segment'&&s!=='back'||pc>.22&&pc<.8)a+=badge(x,380,s==='midway'?'1.25':rk,teal,mint,84)+badge(65,y,'X',teal,mint,55);
  a+=dot(x,y,12,teal,white,3)+glow(x,y,t);
 }else if(s==='ends')a+=dot(x,y,12,teal,white,2)+glow(x,y,t);
 for(const [xx,yy]of [[184,298],[592,100]])a+=dot(xx,yy,9,sky,white,2);
 if(s==='ratio'||top||s==='relation'||s==='solve'){
  a+=span(184,320,592,320,sky)+span(626,100,626,298,sky);
  a+=l(x,136,592,136,amber,4)+l(555,100,555,y,amber,4);
  if(s==='top'||s==='relation')a+=pip(592,136,x,136,p);
  if(s==='bottom'||s==='ratio')a+=pip(592,320,184,320,p,sky);
  if(s==='height'||s==='solve'||s==='high')a+=pip(555,100,555,y,p);
 }else if(s==='midway')a+=pip(184,298,x,y,p,teal);
 else if(end)a+=pip(184,298,592,100,q,teal,8);
 else a+=pip(106,298,106,100,p,teal);
 return a+txt(365,37,end?'מחברים שתי נקודות':s==='midway'?'בדיוק במחצית הדרך':top?'החלק שנשאר עד הקצה העליון':s==='ends'?'התלכדות עם שורת מקור':'אותו חלק מן הדרך בשני הצירים',ink,24);
}
function light(x,y,z=1){
 return group(path('M0 -52V-18',ink,4)+rect(-12,-34,24,16,sky,4,ink)+path('M-35 0L-18 -22Q0 -29 18 -22L35 0Z',ink,3,ink)+rect(-31,-4,62,7,sun,3),x,y,z);
}
function dust(s,p,t){
 if(s==='lookup'||s==='wear'){
  let a=group(art[9],0,62,.8);
  a+=focus(s==='wear'?541:192,197,s==='wear'?158:174,44,t,plum);
  if(s==='lookup')a+=focus(192,121,174,75,t,sky);
  return a+txt(360,40,'שיטת התאורה  ·  סוג הנורה  ·  כמות האבק',ink,24)+badge(360,390,'נתוני טבלת הכיתה',plum,'#f1eafd',332);
 }
 const demo=['factor','eighty','restore'].includes(s),d=s==='new'?.08*p:s==='dirt'?.08+.92*p:1;
 let a=txt(187,42,s==='industry'?'אבק מרובה':'לאחר שימוש',amber,26)+txt(533,42,s==='industry'?'אבק מועט':'בתחילת השימוש',teal,26);
 for(let i=0;i<2;i++){
  let x=i?533:187;const loss=i?0:d,bright=1-loss*(s==='restore'?.2*(1-p):demo?.2:.4);
  a+=rect(x-155,65,310,266,bg,12,line)+l(x-146,82,x+146,82,ink,6)+light(x,146,1.24);
  a+=path(`M${x-37} 151h74l91 142h-256Z`,'none',0,sun,.5*bright)+rect(x-135,292,270,14,ink,4)+rect(x-126,283,252,10,sun,4,'none',0,bright);
  a+=seq(7,k=>{let v=cycle(t*.57+.02*k);return pip(x+10*(k-3),154,x+39*(k-3),282,v,(i||k%3||s==='restore'&&k/7<p)?amber:'#e7d6b9',4.8)});
  if(!i)a+=seq(51,k=>{let x0=x+(k*37%87)-43,y0=142+(k*11%19);return dot(x0,y0-(1-loss)*((k*5)%52),1.2+k%4*.6,'#6a5149','none',0,.15+.8*loss)});
  if(demo)a+=seq(10,j=>rect(x-143+29*j,348,25,27,line,4)+rect(x-143+29*j,348,25*cap(10*bright-j),27,teal,4));
 }
 return a+txt(360,409,s==='eighty'?'k = 0.8':s==='restore'?'מגדילים את השטף ההתחלתי':demo?'החלק שנשאר לאורך זמן':'אותו גובה מעל המשטח',ink,25);
}
function property(s,p,t){
 if(['why','scale','percent','divide','lift','plain'].includes(s)){
  if(s==='plain'){
   let a=txt(360,52,'באיזה אופן מציבים כל נתון?',ink,30);
   a+=rect(56,95,608,126,blue,20)+rect(56,239,608,127,mint,20);
   a+=txt(501,139,'נצילות באחוזים',sky)+txt(501,185,'η%',sky,30)+txt(501,280,'מקדם הפחתה',teal)+txt(501,330,'k',teal,29);
   a+=txt(204,139,'מספר האחוזים',ink)+txt(204,185,'60',ink,31)+txt(204,280,'השבר עצמו',ink)+txt(204,330,'0.8',ink,31);
   for(let y of [160,302])a+=path(`M383 ${y}h-65l14 -10m-14 10l14 10`,ink)+pip(380,y,324,y,cycle(t*.55),y===160?sky:teal);
   return a+txt(360,407,'ערכים להמחשה בלבד',ink,22);
  }
  const moving=['divide','lift'].includes(s),count=s==='why'?100:s==='scale'?100-40*p:60;
  let a=txt(360,44,moving?'חלוקה בשבר היא כפל בהופכי':'מאה חלקים שווים',ink,29);
  a+=seq(100,j=>rect(391+28*(j%10),85+28*Math.floor(j/10),24,24,line,3)+rect(391+28*(j%10),85+28*Math.floor(j/10),24,24,sky,3,'none',0,cap(count-j)));
  a+=focus(382,76,293,293,t,sky);
  if(moving){
   const k=s==='lift'?1:0;
   a+=txt(194,113,'הגורם של הנצילות',sky,24)+l(117,222,267,222,ink,3);
   a+=txt(193,283-94*k,'100',amber,36)+txt(193,189+94*k,'60',sky,36)+txt(79,236,k?'×':'÷',ink,45);
   a+=glow(194,271-94*k,t,amber,45)+txt(194,345,k?'כפל בהופכי':'חלוקה בשבר',ink);
  }else{
   a+=txt(199,149,'החלק הצבוע',ink)+txt(199,238,Math.round(count)+'%',sky,52)+txt(199,306,s==='percent'?'60 / 100 = 0.6':'מתוך מאה',teal,26);
   const v=cycle(t*.32)*10;a+=dot(365,95+28*Math.floor(v),6,sky);
  }
  return a+txt(360,406,'מספר האחוזים נכנס לנוסחה פעם אחת',ink,23);
 }
 if(['gather','area','coeff','numerator'].includes(s)){
  const first=s==='gather',active=s==='coeff';
  let a=txt(361,48,'נתוני האולם וההארה',ink,29)+rect(113,112,490,180,bg,3,ink,3);
  a+=seq(8,i=>rect(117+i*60,117,59,171,sun,2,'none',0,.12+.28*smooth(p*3-i/4)));
  a+=span(113,91,603,91,sky)+txt(357,82,'b',sky,28)+span(626,112,626,292,plum)+txt(656,211,'a',plum,28);
  a+=pip(113,91,603,91,p,sky)+pip(626,112,626,292,p,plum);
  a+=txt(358,195,'A = a × b',ink,33)+txt(358,250,'E   [lx]',amber,31);
  if(s==='numerator')a+=badge(360,369,'E × a × b × 100',amber,pale,420);
  else a+=badge(200,362,'η%',sky,blue,230)+badge(517,362,'k',plum,'#eee8fb',230);
  if(active)a+=focus(p<.55?85:402,340,230,44,t,p<.55?sky:plum);
  if(first)a+=glow(359,207,t,amber,92);
  return a;
 }
 const focusX={total:612,eta:446,denominator:273}[s];
 let a=group(art[10],0,60,.8);
 const f=seq(16,i=>{const q=cycle(t*.26+i/16),x=704-565*q,y=196+(i%2?-.17:.17)*(40+100*(1-q));return dot(x,y,4.8,amber,white,1.4)});
 a+=group(f,0,60,.8)+pip(111,232,111,258,cycle(t*.68));
 if(focusX)a+=focus(focusX-86,75,172,72,t,focusX===446?sky:plum);
 a+=txt(360,44,s==='flow'?'מהיעד על המשטח חוזרים לגופים':'הדרך משטף להארה ממוצעת',ink,26);
 if(s==='flow')a+=l(105,385,612,385,teal,3,'6 6')+pip(105,385,612,385,p,teal,8);
 else a+=badge(360,390,s==='total'?'כל השטף שהגופים מפיקים':'הנצילות וההפחתה מקטינות את השטף המועיל',teal,mint,615);
 return a;
}
function lamps(s,p,t){
 if(['giant','sun','spread','fixed'].includes(s)){
  let a=txt(360,43,s==='fixed'?'מספר הגופים ידוע':s==='spread'?'פיזור בין גופים זהים':'מקור אור יחיד',ink,28);
  a+=l(42,100,678,100,ink,6)+l(42,326,678,326,ink,7);
  const n=s==='fixed'?10:s==='spread'?4:1;
  for(let i=0;i<n;i++){
   const x=360+((i+.5)/n-.5)*618*(s==='spread'?.51+.49*p:1),w=n===1?143:n===10?33:80,y=n===1?178:n===10?131:151;
   a+=light(x,y,n===1?1.5:n===10?.59:1)+path(`M${x-(n===10?17:29)} ${y+4}h${n===10?34:58}L${x+w} 321H${x-w}Z`,'none',0,sun,n===1?.54:.29);
   a+=rays(x,y+6,w*2,316-y,t+i*.5)+l(x-w*.9,321,x+w*.9,321,sun,6);
  }
  return a+badge(360,379,s==='giant'||s==='sun'?'50 000 lm':s==='fixed'?(t<3.35?'n':'n = 10'):'φ'+sub('','T')+' = n × φ₀',amber,pale,356);
 }
 let a=group(art[11],0,58,.8);
 a+=group(rays(252,144,145,60,t)+seq(3,j=>rays(531+124*j,121,100,61,t+.27*j)),0,58,.8);
 if(['find','one'].includes(s))a+=glow(202,183,t,sky,95);
 else if(s==='howMany')a+=focus(419,251,223,56,t);
 else a+=focus(69,288,262,66,t,sky);
 let tag=({sameTop:'E × a × b × 100',newBase:'n × k × η%',howMany:'n = ?',one:'φ₀',find:'φ₀ = ?'})[s];
 return a+txt(360,39,'מהקבוצה אל גוף אחד',ink,26)+badge(360,393,tag,teal,mint,378);
}
function watts(s,p,t){
 let a=group(art[12],0,62,.8)+txt(360,40,'אותו שטף אור בשתי המנורות',ink,28);
 a+=group(rays(136,128,172,104,t,5)+rays(586,128,172,104,t,5),0,62,.8);
 for(let x of [253,614])a+=glow(x,231,t,x===253?amber:teal,69);
 return a+badge(360,389,s==='return'?'η'+sub('','E')+'   [lm/W]':s==='maker'?'P₀ = φ₀ / η'+sub('','E'):'lm ÷ (lm/W) = W',teal,mint,354);
}
function fixture(x,y,i=1,shade=sky){
 return group(dot(0,0,22,pale)+dot(0,0,17,sun,ink,2)+dot(0,0,12,white)+l(-9,0,9,0,shade,2)+l(0,-9,0,9,shade,2)+dot(0,0,4,shade),x,y,i);
}
function grid(s,p,t){
 const along=['centres','length','row','axes'].includes(s),across=['width','col','axes'].includes(s),done=s==='done';
 let a=rect(79,80,540,252,white,2,ink,4);
 if(along)a+=rect(81,165,536,82,pale,0);
 if(across)a+=rect(350,82,88,248,'#eee8fb',0);
 for(let i=1;i<6;i++)a+=l(79+90*i,81,79+90*i,81+249*(s==='tiles'?p:1),line,2,'5 6');
 for(let j=1;j<3;j++)a+=l(81,80+84*j,81+536*(s==='tiles'?p:1),80+84*j,line,2,'5 6');
 for(let j=0;j<3;j++)for(let i=0;i<6;i++){
  const x=124+90*i,y=122+84*j,onRow=j===1&&along,onCol=i===3&&across;
  if(done)a+=dot(x,y,44,sun,'none',0,.28);
  a+=fixture(x,y,s==='build'?.1+.9*cap(p*2-(j*6+i)/18):1,onRow?teal:onCol?plum:ink);
  if(s==='row'&&j===1&&i===Math.floor(p*5.999)||s==='col'&&i===3&&j===Math.floor(p*2.999))a+=glow(x,y,t,onRow?teal:plum,24);
 }
 if(along)a+=span(79,55,124,55,teal)+span(124,55,214,55,teal)+txt(101,39,'ℓ',teal,27)+txt(169,39,'L',teal,27)+span(574,55,619,55,teal)+txt(596,39,'ℓ',teal,27)+pip(124,206,214,206,p,teal,6);
 if(across)a+=span(650,80,650,122,plum)+span(650,122,650,206,plum)+txt(680,109,'w',plum)+txt(680,174,'W',plum)+span(650,290,650,332,plum)+txt(680,318,'w',plum)+pip(394,122,394,206,p,plum,6);
 if(!along)a+=span(79,55,619,55,teal)+txt(349,39,'b',teal,27)+pip(79,55,619,55,p,teal,6);
 if(!across)a+=span(650,80,650,332,plum)+txt(677,214,'a',plum,28)+pip(650,80,650,332,p,plum);
 if(s==='length'||s==='centres')a+=l(124,206,214,206,teal,3,'4 5')+glow(124,206,t,teal,20)+glow(214,206,t,teal,20);
 if(s==='width')a+=l(394,122,394,206,plum,3,'4 5')+glow(394,122,t,plum,20)+glow(394,206,t,plum,20);
 const label={done:'הכמות והשטף בפועל',axes:'חצאי מרווחים לאורך ולרוחב',row:'סופרים גופים בשורה אחת',col:'סופרים גופים בטור אחד',centres:'המרווח בין שני מרכזים',length:'מחלקים את האורך לתאים שווים',width:'מחלקים את הרוחב לתאים שווים'};
 return a+badge(359,382,label[s]||'גוף במרכז כל תא',across?plum:teal,across?'#efe9fc':mint,485);
}
function rowView(s,p,t){
 if(s==='axes')return grid(s,p,t);
 const cake=s==='cake'||s==='slices',gaps=['gaps','question','endsRow'].includes(s),merge=['assemble','track','whole','full'].includes(s);
 const xs=[124,242,360,478,596],left=65,right=655;
 let a=txt(360,46,cake?'ארבעה חיתוכים לחמישה חלקים':gaps?'ארבעה מרווחים פנימיים':'שני חצאים משלימים מרווח אחד',ink,27);
 if(cake){
  for(let i=0;i<5;i++){
   const v=s==='cake'?smooth(1.45*p-i*.1):1,x=left+118*i+(i-2)*v*8;
   a+=rect(x,147,117,103,'#a05e39',4,ink,2)+rect(x,196,117,16,'#ffdaa1',2,ink,1)+rect(x,143,117,30,pale,5,ink,2)+path(`M${x} 143l18 -22h117l-18 22Z`,ink,2,'#ffe8b8');
   a+=dot(x+65,131,11,'#9a364c',white)+l(x+65,120,x+72,109,teal,3);
   if(s==='slices')a+=fixture(x+58,313,.93);
  }
  for(let i=0;i<4;i++){const x=left+118*(i+1)+8*(i-1.5);a+=l(x,98,x,98+165*(s==='slices'?1:cap(p*4.8-i)),sky,4,'6 7')+pip(x,98,x,258,cycle(t*.45+i*.08),sky)}
  return a+badge(360,383,'כל חלק הוא תא אחד',sky,blue,342);
 }
 a+=rect(left,141,590,85,bg,0,ink,3)+rect(left-13,106,14,154,ink,2)+rect(right-1,106,14,154,ink,2);
 for(const x of xs){
  if(s==='cells'||merge)a+=rect(x-58,143,116,81,pale,2,amber,1,.7);
  a+=fixture(x,183)+l(x,132,x,96,line,2);
 }
 if(!gaps)for(let x of [65,596])a+=rect(x,143,59,81,sun,0,'none',0,.32)+span(x,99,x+59,99,teal)+txt(x+29,86,'ℓ',teal,24);
 for(let i=0;i<4;i++){
  const x=xs[i];a+=span(x,99,x+118,99,sky)+txt(x+59,86,'L',sky,23);
  if(gaps)a+=rect(x+4,243,110,38,p<.25*i?blue:mint,7)+txt(x+59,270,String(i+1),sky);
 }
 if(merge){
  const d=s==='assemble'?p:1;
  for(const side of [1,-1]){
   const x=(side===1?65:596)+(side===1?236:-236)*d,y=232+76*d;
   a+=rect(x,y,59,38,sun,3,amber)+txt(x+29,y+28,'ℓ',ink);
  }
  if(s!=='assemble'||p>.84)a+=span(301,360,419,360,teal)+txt(360,398,'L',teal,26);
  a+=l(65,280,65+590*p,280,teal,4)+pip(65,280,655,280,p,teal,7);
 }else{
  if(gaps)a+=pip(124,184,596,184,p,sky,7);
  else for(const [x,u]of [[65,124],[655,596]])a+=pip(x,184,u,184,cycle(t*.4),amber,6);
  let text=gaps?'ומהמרכזים אל הקירות?':s==='cells'?'כל גוף במרכז תא':s==='both'?'שני חצאי מרווח שווים':'ℓ = L / 2';
  a+=badge(360,355,text,teal,mint,407);
 }
 return a;
}
function surface(s,p,t){
 if(s==='done')return grid(s,p,t);
 if(['ruler','zoom','ray'].includes(s)){
  let a=group(art[1],0,60,.8);
  const x=594,y=244;
  if(s==='ruler')a+=pip(360,248,x,248,p,plum,8)+glow(360+234*p,248,t,plum,12);
  else a+=l(445,144,x,y,amber,3,'5 6')+pip(445,144,x,y,cycle(t*.39),amber,6)+dot(x,y,26-18*p,'none',plum,3);
  return a+txt(360,39,s==='ruler'?'הסרגל עבר לקצה':'מבודדים את הקרן אל הסרגל',ink,28);
 }
 let a=group(art[15],0,63,.8),x=292,y=232;
 if(['mean','flat','comfort','distribution'].includes(s)){
  for(const u of [40,392])a+=rect(u+280*p,124,8,143,white,3,sky,1,.8);
  a+=pip(128,308,595,308,p,teal,6);
 }else if(s==='bright'){
  a+=l(180,y,x,y,plum,2,'4 5')+pip(180,y,x,y,p,plum,6)+glow(180+112*p,y,t,plum,13);
 }else a+=glow(x,y,t,plum,16)+glow(644,y,t,plum,16)+dot(x,y,12+22*(1-p),'none',plum,2);
 return a+txt(360,40,'אותו ממוצע, חלוקה שונה',ink,29)+txt(360,409,'מפות להמחשה בלבד',ink,22);
}
function sphere(s,p,t){
 const both=s==='hemi'||s==='hood',direction=s==='direction',whole=s==='all'||s==='bulb'||s==='fullSphere';
 const top=s==='sterad'?'שטח על המעטפת חלקי ריבוע הרדיוס':whole?'אור לכל הכיוונים':both?'כל חצי המרחב שמתחת למקור':'כיווני האור סביב המקור';
 const ball=art[16].slice(art[16].indexOf('<defs>'),art[16].indexOf('<g transform="translate(215 174)"'));
 let a=both?group(art[16],0,63,.8):group(ball,360-685*1.18,214-174*1.18,1.18),x=both?172:360,y=both?202.2:214,r=both?99:146;
 const phi=both?Math.PI:Math.PI*2,theta=direction||s==='angle'||s==='sterad'||s==='globe'?.64:phi;

 const start=theta<1?1.83:0;
 a+=seq(23,j=>{let angle=start+theta*(j+.5)/23;let [u,v]=turn(x,y,r-4,angle);return pip(x,y,u,v,cycle(t*.43+j*.021),amber,j%2?3.2:4.2)});
 if(theta<1){
  let [u,v]=turn(x,y,r,start),[j,k]=turn(x,y,r,start+theta);
  a+=path(`M${x} ${y}L${u} ${v}A${r} ${r} 0 0 1 ${j} ${k}Z`,plum,3,plum,.26)+l(x,y,u,v,plum,2)+l(x,y,j,k,plum,2);
  a+=path(`M${u} ${v}A${r} ${r} 0 0 1 ${j} ${k}Q${x-46} ${y+59} ${u} ${v}Z`,plum,3,plum,.61);
  a+=l(229,306,296,306,plum,3)+txt(151,315,'שטח מואר',plum,22);
  a+=l(x,y,x+r,y,sky,3)+pip(x,y,x+r,y,p,sky,6)+txt(565,222,'רדיוס',sky,25);

 }else{
  let [u,v]=turn(x,y,r,phi*p);a+=path(`M${x+r} ${y}A${r} ${r} 0 ${phi*p>Math.PI?1:0} 1 ${u} ${v}`,both?teal:sky,5);
 }
 if(s==='hood')a+=path('M121 201Q172 160 223 201Z',ink,2,ink)+l(121,201,223,201,sun,4);
 return a+txt(360,40,top,ink,26)+txt(360,405,both?'2π sr':whole?'4π sr':s==='directions'?'Φ  [lm]':'ω  [sr]',both?teal:sky,27);
}
export function render(scene,t,row,duration){
 const p=smooth(.02+.96*cap(t/(duration||5))),page=row.page;
 if(page===1||scene==='ray')return surface(scene,p,t);
 return ({7:table,8:graph,9:dust,10:property,11:lamps,12:watts,13:grid,14:rowView,15:surface,16:sphere})[page](scene,p,t);
}

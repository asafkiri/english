import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,vec,bars,lens,highlight} from './board.mjs';
import rows from './times5.mjs?v=booklet2';
export {rows};
export const sections=[[0,'פתיחה'],[173,'א׳'],[407,'ב׳'],[635,'ג׳'],[790,'ד׳'],[1043,'סיכום']];
export const sizes=[[670,982]];
export function marks(s){
 const r=s<39?[84,637,496,191]:s<49?[93,664,115,54]:s<67?[190,729,103,97]:s<74?[338,30,118,25]:s<86?[286,657,219,119]:s<91?[428,681,37,46]:s<98?[455,645,52,106]:s<149?[519,698,48,46]:s<237?[94,666,105,47]:s<291?[190,729,103,97]:s<349?[248,76,122,26]:s<407?[289,742,115,39]:s<790?[429,649,144,105]:[9,52,334,26];
 const closed=s>=416&&s!==1006&&s!==1043;
 return [[0,highlight(r)+(s>=173?highlight(s<407?[231,846,417,32]:s<635?[234,878,415,26]:s<790?[28,905,621,45]:[180,950,470,29]):'')+(s>=111?path('M132 703H293V721H452V738H550'+(closed?'M293 703V685H452V721':''),'#00ad9977',8):'')]];
}
function route(s,t){
 const closed=s>=416&&s!==1006&&s!==1043,upper=s===705;
 const target=upper?123:307;
 const both=s>=650&&s<719||s===1068;
 return text(360,43,closed?'המקשר סגור':'המקשר פתוח',gold)+
 path('M29 211H203M203 123V307M203 123H659M203 307H659M460 123V163M460 268V307',dim,8)+
 flow('M29 211H203',t,sky)+flow('M203 211V307H460',t,mint)+
 (closed?flow('M203 211V123H460',t,gold)+flow(upper?'M460 307V123':'M460 123V307',t,upper?mint:gold):line(460,268,505,172,sky))+
 flow('M460 '+target+'H659',t,sky)+text(413,222,'A',gold,36)+
 dot(98,211,'#183348',38)+text(98,221,'T')+text(117,162,both?'26.07 kA':'Q + T',sky,25)+
 text(320,104,both?'13.035 kA':'L1',closed?gold:dim,29)+text(320,350,both?'13.035 kA':'L2',mint,29)+
 text(557,104,'CB1',upper?sky:dim)+text(557,350,'CB2',upper?dim:sky)+
 path('M681 '+(target-40)+'l-35 44h29l-34 39',pink,7)+text(666,target-55,upper?'K′':'K',pink)+
 text(360,403,upper?'תקלה חלופית במוצא העליון':both?'I A = 13.035 kA    ·    I CB2 = 26.07 kA':closed?'Q + T + (L1 ∥ L2)':'Q + T + L2',pale,29);
}
function table(s,t){
 const back=s<407||s===1043;
 const k=back?1:.41316*lerp(t),x=172+k*391,y=131+k*143;
 return text(360,42,back?'מהמקדם אל היחס':'מהיחס אל המקדם',gold)+path('M116 78V335H642',dim,4)+line(172,131,563,274,sky,6)+text(62,91,'Ksh',sky,26)+text(663,371,'R/X',sky,26)+
 text(101,139,'1.50')+text(101,281,'1.40')+text(172,373,'0.20')+text(563,373,'0.30')+
 (back?arrow(123,y,x,y,gold,t)+arrow(x,y,x,331,gold,t,.6):arrow(x,329,x,y,mint,t)+arrow(x,y,121,y,mint,t,.6))+dot(x,y,gold)+
 (back?'':text(403,97,s>=594?'1.45868':'Ksh = ?',mint)+text(337,407,'0.241316',mint,28));
}
function impedance(s,t){
 const [r,x]=s<291?[1.28,7.572582]:s<407?[3.291775,10.972582]:[2.285887,9.472582];
 const u=130+25*r,v=351-25*x;
 if(s>=851){
  const a=Math.atan2(x,r),dx=48*Math.cos(a),dy=48*Math.sin(a);
  return text(360,39,'זווית העכבה במקשר סגור',pale,31)+
   line(65,351,282,351,dim,3)+line(130,391,130,74,dim,3)+
   arrow(130,351,u,351,mint,t,0,5)+arrow(u,351,u,v,sky,t,.4,5)+arrow(130,351,u,v,gold,t,.8,5)+
   path('M178 351 A48 48 0 0 0 '+(130+dx)+' '+(351-dy),gold,3)+path('M'+(u-13)+' 351v-13h13',pale,2)+
   text(155,330,'φ',gold,22)+text(151,393,'R = '+r.toFixed(3)+' mΩ',mint,26)+
   text(99,87,'X = '+x.toFixed(3)+' mΩ',sky,22)+text(256,230,'מול',sky,27)+text(245,337,'ליד',mint,26)+
   line(306,71,306,396,dim,2)+text(516,99,'טנגנס = מול / ליד',pale,29)+
   text(516,156,'tan φ = X / R',gold,33)+text(516,211,'tan φ ≈ '+(x/r).toFixed(3),pale,30)+
   text(516,268,'φ = tan⁻¹('+x.toFixed(3)+' / '+r.toFixed(3)+')',gold,27)+
   text(516,330,'φ ≈ '+(a*180/Math.PI).toFixed(2)+'°',mint,36)+text(516,390,'SHIFT → TAN · DEG',pale,27);
 }
 return path('M72 351H654M130 392V33',dim,3)+arrow(130,351,u,351,mint,t)+arrow(u,351,u,v,sky,t,.4)+arrow(130,351,u,v,gold,t,.8)+
 text(152,398,'R = '+r.toFixed(3),mint,27)+text(473,110,'X = '+x.toFixed(3)+' mΩ',sky)+text(472,186,'Z = '+Math.hypot(r,x).toFixed(4)+' mΩ',gold)+text(477,271,'φ = '+(Math.atan2(x,r)*180/Math.PI).toFixed(2)+'°',pale)+text(455,332,s<291?'T':s<407?'A open':'A closed',dim,25);
}
function waves(s,t){
 const phi=Math.atan2(9.472582,2.285887),a=Math.SQRT2*26.069513;
 const p=x=>a*Math.sin(Math.PI*x/10-phi),d=x=>a*Math.sin(phi)*Math.exp(-x/13.19057),sum=x=>p(x)+d(x);
 const y=i=>251-i*3.65;
 const x=7*lerp(t,0,1.9),u=53+x*29;
 let out=path('M53 48V397M53 251H684',dim,3)+text(49,32,'kA',sky,24)+text(678,303,'ms',sky,24)+text(52,279,'0',sky,24)+text(343,279,'10',sky,24)+text(633,279,'20',sky,24);
 out+=line(u,48,u,391,sky,3,'stroke-dasharray="5 6"')+text(u,36,x.toFixed(1)+' ms',sky,27);
 for(const [fn,c,label,pos,on] of [[p,'#ffac56','מחזורי',142,s<845||s>=882&&s<904||s>=977],[d,mint,'דועך',358,s<840||s===845||s>=904],[sum,pale,'סכום',565,s<840||s>=977]]){
  out+=path(Array.from({length:211},(_,i)=>(i?'L':'M')+(53+i*2.9)+' '+y(fn(i/10))).join(''),on?c:'#37526b',on?5:2)+dot(u,y(fn(x)),c,on?9:5)+text(pos,414,label,c,27);
 }
 return out;
}
export function draw(s,t,images){
 if(s<111||s>=192&&s<267)return lens(images[0],670,982,s===16?[142,81,447,758]:s===67?[0,0,670,106]:[76,607,510,230],marks(s)[0][1]);
 if(s>=322&&s<349||s>=572&&s<602||s===1043)return table(s,t);
 if(s>=267&&s<291||s>=463&&s<506||s>=851&&s<869)return impedance(s,t);
 if(s>=291&&s<313)return bars([['Q','0.400 mΩ',.4,sky],['T','7.573 mΩ',7.573,gold],['L2','3 mΩ',3,mint],['Σ X','10.973 mΩ',10.973,pale]],t,11);
 if(s>=349&&s<407)return bars([['Σ R','3.292 mΩ',3.292,sky],['T','1.280 mΩ',1.28,gold],['L2','2.012 mΩ',2.012,mint]],t,3.3);
 if(s>=506&&s<539){
  const voltage=s===506?'1.1 × Un':'1.1 × 400 V';
  return text(360,55,'חישוב זרם קצר יעיל מרבי',gold,31)+
   text(360,146,voltage,sky,36)+line(120,185,600,185,pale,5)+
   text(360,250,s===527?'√3 × 9.74449 mΩ':'√3 × |Zₖ|',mint,35)+
   arrow(360,275,360,339,gold,t)+text(360,398,'Iₖ = ?',gold,32);
 }
 if(s===539||s>=602&&s<635||s===1054){
  const values=[['Ik · RMS','26.07 kA',26.07,sky]];
  if(s>=602)values.push(['√2 × Ik','36.87 kA',36.87,mint]);
  if(s>=610)values.push(['Peak','53.78 kA',53.78,gold]);
  return bars(values,t,54);
 }
 if(s>=719&&s<790||s===1068)return bars([['A · Ik','13.035 kA',13.035,sky],['A','16 kA',16,mint],['CB · Ik','26.07 kA',26.07,sky],['CB1, CB2','36 kA',36,mint]],t,36);
 if(s>=825&&s<1043&&s!==1006||s===1079)return waves(s,t);
 return route(s,t);
}

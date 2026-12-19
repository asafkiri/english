import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,vec,bars,ground,lens,highlight} from './board.mjs';
import rows from './times8.mjs?v=booklet1';
export {rows};
export const sections=[[0,'פתיחה'],[82,'א׳'],[238,'ב׳'],[455,'ג׳'],[617,'ד׳'],[769,'ה׳'],[884,'סיכום']];
export const sizes=[[670,1012],[670,745]];
const plate=s=>(s>=275?highlight([325,598,184,15]):'')+(s>=281?highlight([393,561,52,53]):'')+(s>=286?highlight([393,596,50,17]):'');
export function marks(s){
 const id=s>=455?1:0;
 if(s>=270&&s<357)return [[0,plate(s)||highlight([322,524,190,168])]];
 const r=s<97?[189,110,466,31]:s<129?[[9,145,642,35],[130,180,523,18],[305,197,346,17],[203,213,450,19]][s===97?0:s===108?1:s===115?2:3]:s<238?[13,143,641,38]:s<246?[433,325,227,33]:s<436?[176,899,467,33]:s<455?[566,933,81,70]:s<485?[14,32,629,75]:s<617?[378,126,261,71]:s<633?[244,350,384,37]:s<769?[8,395+([633,702].includes(s)?0:[647,683].includes(s)?2:[652,692].includes(s)?3:1)*19,624,21]:s<858?[342,615,308,37]:[494,660,153,80];
 return [[id,highlight(r)]];
}
function sheet(s){
 const items=['הפסקת קצר','מגען לקבל','בדיקת הפעלה','זרם ישר','גבולות מתח'];
 return items.map((v,i)=>{
 const y=13+i*82,on=s>=[892,896,904,912,920][i];
 return box(60,y,600,68,'#153046')+text(601,y+45,'אבגדה'[i],gold,33)+text(362,y+45,v,pale,30)+text(120,y+46,on?[1,4,2,2,3][i]:'?',on?mint:dim,38);
 }).join('');
}
function breaker(s,t){
 const fault=s>=163,open=s===152||s>=192;
 const a=open?lerp(t,0,1):0;
 return text(357,49,fault?'קצר אחרי אבזר המיתוג':'עומס רגיל',gold)+
 path('M94 194H274M415 194H625V339H94V194',dim)+
 (!a?flow(fault?'M94 194H504V339H94V194':'M94 194H625V339H94V194',t,fault?pink:mint):'')+
 dot(94,267,sky,43)+text(94,280,'∿','#112333',40)+text(96,160,'מקור',sky)+
 box(578,229,94,75,'#153046',sky)+text(625,276,'עומס',sky,28)+
 dot(274,194)+dot(415,194)+line(274,194,415-27*a,194-89*a,mint,8)+
 (fault?path('M504 194V339',pink)+path('M524 228L479 275H523L479 315',gold,9):'')+
 (s>=186?box(195,240,227,53)+text(307,277,'ממסר הגנה',sky,27)+arrow(308,239,308,197,sky,t):'')+
 (a>0&&a<.85?path('M'+(415-27*a)+' '+(194-89*a)+'L424 152L406 171L415 194',gold,6):'')+
 text(360,402,open?'מגעים פתוחים':fault?'זרם תקלה':'מגעים סגורים',pale,30);
}
function choices(s,t){
 const data=[50,25,32,40];
 return data.map((v,i)=>{
 const y=30+i*87,c=s<426?sky:v<34.06?pink:v===40?mint:sky;
 return text(55,y+32,i+1,pale)+box(104,y,460,44)+box(104,y,v*9.2*lerp(t,i*.1,.8),44,c)+text(632,y+33,v+' A',c);
 }).join('')+(s>=426?line(417,10,417,348,gold,4,'stroke-dasharray="6 8"')+text(417,392,'34.06 A',gold):'');
}
function building(s,t){
 if(s>=569)return bars([['R','0.90 MΩ',.9,pink],['57(a)1','1.50 MΩ',1.5,mint],...(s>=580?[['57(a)2','0.25 MΩ',.25,sky]]:[])],t,1.5);
 return text(360,52,'גבול הבדיקה',gold)+box(37,133,188,166,'#142f44',sky)+text(131,201,'לוח ראשי',sky)+text(131,254,'קיים',pale)+arrow(226,215,344,215,sky,t)+box(348,86,340,287,'#12303d',mint)+text(517,132,'מחסן חדש',mint)+path('M380 181H657M402 181V248M510 181V248M624 181V248',sky)+line(380,301,652,301,mint)+text(510,349,'PE',mint)+text(517,285,'0.90 MΩ',gold,28);
}
function earth(s,t){
 if(s>=714)return text(360,53,'זרם ישר · צנרת מים מתכתית',pale,32)+box(63,127,220,99,'#163447',sky)+text(173,189,'DC',sky,40)+path('M174 227V314H609',dim,17)+line(316,314,647,314,sky,27)+ground(605,345)+line(605,315,605,345,sky,4)+
 (s>=732?line(296,238,421,377,pink,12)+line(296,377,421,238,pink,12):text(430,244,'?',gold,50));
 const isolated=s===702;
 return text(360,45,isolated?'הפרד מגן · המעגל המופרד':'הארקת שיטה במקור',gold)+[90,-30,-150].map((a,i)=>vec(350,187,108,a,sky,t,i*.15)).join('')+dot(350,187,mint)+text(397,174,'N',mint)+
 (s>=663&&!isolated?flow('M350 187V360',t)+ground(350,360):'')+(isolated?line(325,302,375,352,pink,9)+line(375,302,325,352,pink,9)+ground(350,375):'');
}
function volts(s,t){
 const x=v=>360+(v-22)*122;
 if(s===779||s>=858&&s<873)return line(360,15,360,405,pale,3,'stroke-dasharray="6 6"')+[[20.9,23.8],[20.9,23.1],[19.8,24.2],[20.2,23.6]].map(([a,b],i)=>{
 const y=80+96*i,c=s===779?sky:i===2?mint:pink;
 return line(x(a),y,x(b),y,c,10)+text(35,y+6,i+1,gold,24)+text(x(a),y-22,a,c)+text(x(b),y-22,b,c);
 }).join('')+text(360,34,'22');
 return text(360,56,'מתח האספקה · קילו־וולט',sky)+line(47,237,673,237,dim,6)+dot(360,237)+text(360,304,'22',mint,43)+
 (s>=834?[-1,1].map((sign,i)=>arrow(360,237,x(22+2.2*sign),237,gold,t,.35*i)+text(360+sign*145,177,sign<0?'−10%':'+10%',gold)+
 (s>=(i?851:845)?text(x(22+2.2*sign),302,i?'24.2':'19.8',pale,38):'')).join('')+text(360,388,'± 2.2 kV',gold):'');
}
export function draw(s,t,images){
 if(s<82||s>=884)return sheet(s);
 if(s<136||s>=208&&s<238)return lens(images[0],670,1012,[0,86,669,173],marks(s)[0][1]);
 if(s===261)return text(360,85,'מה נתון ומה מבקשים?',gold)+box(70,160,215,105)+box(440,160,215,105)+text(177,225,'קבל',sky)+arrow(290,213,430,213,mint,t)+text(546,225,'מגען',mint)+text(360,364,'I C   →   I min',pale);
 if(s<238)return breaker(s,t);
 if(s<255)return lens(images[0],670,1012,[48,296,620,173],highlight([441,323,217,37]));
 if(s===255||s>=357&&s<455)return choices(s,t);
 if(s<455)return lens(images[0],670,1012,[314,514,207,126],plate(s));
 if(s<502)return lens(images[1],670,745,[0,0,669,238],marks(s)[0][1]);
 if(s<617)return building(s,t);
 if(s<658)return lens(images[1],670,745,[0,306,669,205],marks(s)[0][1]);
 if(s===769||s===793||s===803)return lens(images[1],670,745,[232,556,430,238],highlight([344,620,300,30]));
 if(s<769)return earth(s,t);
 return volts(s,t);
}

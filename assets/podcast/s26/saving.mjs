import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,vec,bars,ground,lens,highlight} from './board.mjs';
import rows from './times7.mjs?v=direct7';
export {rows};
// The player displays these complete expressions above the working.
export const originalLines=new Set([2, 5, 10, 12, 13, 15, 53, 56, 62, 71]);
export const sections=[[0,'פתיחה'],[95,'א׳'],[374,'ב׳'],[854,'ג׳'],[1196,'סיכום']];
export const sizes=[[670,596]];
export function marks(s){
 const r=s<95?[283,111,375,134]:s<270?[312,s<158||s===264?135:s<176||s>=217&&s<231?166:194,348,26]:s<285?[310,161,349,60]:s<374?[300,310,344,33]:s<411?[46,348,591,69]:s<577?[11,425,545,58]:s<598?[414,372,155,27]:s<652?[85,34,578,70]:s<783?[237,132,421,115]:s<794?[267,253,389,27]:s<854?[261,372,164,24]:s<1016?[167,501,379,34]:[18,542,634,47];
 return [[0,highlight(r)+(s>=143&&s<245?highlight([340,135,316,87]):'')]];
}
function daily(s,t){
 const threshold=s>=1044&&s<1196||s>=1217,x=h=>116+23*h,y=p=>328-.132*p;
 let out=path('M116 28V328H689',sky,3)+text(56,40,'kW',sky,24);
 for(const p of [600,1200,2000])out+=text(61,y(p)+9,p,pale,25)+line(116,y(p),668,y(p),dim,2,'stroke-dasharray="5 8"');
 const focus=s===264||s===1115?600:s===271||s===1125?1200:s===279||s===1135||s===1176?2000:0;
 [0,6,10,14,18,24].forEach((h,i)=>{
 const p=[600,1200,2000,1200,600][i],w=[6,4,4,4,6][i]*23;
 out+=text(x(h),360,h,sky,25);
 if(!p||s<[143,158,196,217,231][i])return;
 const c=focus&&focus!==p?dim:[mint,sky,gold,sky,mint][i],v=(328-y(p))*lerp(t,.12*i,1);
 out+=box(x(h)+1,328-v,w-2,v,c+'44',c,1)+text(x(h)+w/2,y(p)+(threshold&&p===600?31:-11),['A','A+B','A+B+C','A+B','A'][i],c,23);
 if(threshold&&s>=1115)out+=text(x(h)+w/2,408,i===0||i===4?'T1':'T1+T2',c,22);
 });
 if(threshold){
 const v=y(s===1073?727:787);
 out+=line(102,v,680,v,pink,4,'stroke-dasharray="11 8"')+text(59,v-3,s===1073?'727':'787',pink,22);
 }
 return out;
}
function triangle(s,t){
 const k=s<460?0:lerp(t),y=80+85*k;
 return text(360,38,'שיא העומס · הספק פעיל קבוע',sky,28)+path('M96 353L536 80V353',dim,4,'stroke-dasharray="9 7"')+arrow(96,353,536,353,mint)+arrow(536,353,536,y,gold)+arrow(96,353,536,y,sky)+
 (s>=460?arrow(554,80,554,y,pink)+text(615,127,'Qc',pink):'')+text(306,399,'P = 2000 kW',mint)+text(615,268,'Q',gold)+text(241,190,'S',sky,42)+text(225,329,k>.5?'0.92':'0.85',pale,26);
}
function ledger(s,t){
 const data=[[600,12,1.846,1.576,3.24],[1200,8,7.385,6.304,8.65],[2000,4,20.513,17.510,12.01]];
 const idx=s<725?0:s<754?1:s<774?2:-1;
 let out=['kW','h','0.85','0.92','Δ kWh'].map((v,i)=>text([76,188,312,463,617][i],48,v,sky,29)).join('');
 data.forEach((r,j)=>{
 const y=73+j*91;
 out+=box(14,y,692,79,j===idx?'#184650':'#112b40')+r.map((v,i)=>i>=2&&s<[[706,715,719],[736,736,745],[760,760,765]][j][i-2]?'':text([76,188,312,463,617][i],y+51,v,i===4?mint:i===2?gold:pale,30)).join('');
 });
 return out+text(360,397,s<774?'הפסדים בקילוואט · חיסכון בקוט״ש':'Σ = 23.9024 kWh',mint,30);
}
function payback(s,t){
 const cost=30999.38,year=3585.35;
 let out=text(364,47,'השקעה מול חיסכון מצטבר',gold)+path('M87 81V343H681',sky,4)+line(87,136,674,136,gold,4)+text(205,118,s>=586?'₪ 30,999':'B = ?',gold,28);
 if(s>=800)out+=arrow(87,343,637,343-207*year*10/cost,mint,t)+text(228,222,'₪ 3,585 / שנה',mint,25);
 if(s>=833)out+=dot(563,136,pale)+line(563,136,563,344,pale,3,'stroke-dasharray="8 8"')+text(562,389,'8.65',mint);
 return out+text(110,390,'שנים',sky,25);
}
function losses(s,t){
 if(s<936){
 let out=text(360,43,'אותו עומס על שנאי אחד או שניים',sky,29);
 for(let i=0;i<2;i++){
 const x=182+i*350;
 out+=text(x,102,i?'T1 + T2':'T1')+box(x-125,320-i*32,250,32+i*32,gold)+text(x,389,i?'Fe = 4 kW':'Fe = 2 kW',gold,27);
 const h=(i?77:154)*lerp(t);
 out+=box(x-125,320-i*32-h,250,h,mint)+text(x,143,i?'½ × Cu':'Cu',mint);
 }
 return out;
 }
 const x=b=>95+536*b,y=p=>355-18*p;
 const curve=(a,b,c)=>path(Array.from({length:101},(_,i)=>(i?'L':'M')+x(i/100)+' '+y(a+b*(i/100)**2)).join(''),c,6);
 const v=x(Math.sqrt(1*(1+1)*2/14));
 return text(125,38,'kW',sky,23)+path('M95 62V355H668',sky,3)+curve(2,14,gold)+curve(4,7,mint)+text(602,48,'T1',gold)+text(616,132,'T1+T2',mint,26)+dot(v,y(6),pale)+line(v,247,v,355,pale,3,'stroke-dasharray="8 9"')+text(v,399,s>=990?'β = 0.53452':'β = ?',pale)+text(240,105,s>=997?'855.24 kVA':s>=981?'1 × (1 + 1) × 2':'S = ?',sky,32);
}
export function draw(s,t,images){
 if(s===0)return lens(images[0],670,596,[140,96,524,219],marks(s)[0][1]);
 if(s<361||s>=1044&&s!==1204&&s<1241)return daily(s<95?244:s,t);
 if(s===411)return daily(279,t);
 if(s>=424&&s<577||s>=1241)return triangle(s,t);
 if(s===783||s===788||s===794)return bars([['12 h','3.24 kWh',3.24,mint],['8 h','8.65 kWh',8.65,sky],['4 h','12.01 kWh',12.01,gold]],t,12.1);
 if(s>=652&&s<783)return ledger(s,t);
 if(s>=854&&s<1044)return losses(s,t);
 if(s>=598&&s<652||s===361){
 return text(360,60,'500 m   ·   Al   ·   25 mm²',sky)+[0,1,2].map(i=>text(68,148+i*90,'L'+(i+1),gold)+flow('M120 '+(141+i*90)+'H630',t,i===0?mint:dim)).join('')+text(360,398,'R = (1/34) × 500 / 25 Ω',mint);
 }
 return payback(s,t);
}

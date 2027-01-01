// Both 2025 Spring A papers give the same three loads. Keep the head-to-tail
// addition and the upward capacitor current on the same axes in both lessons.
export {phasor} from '../a25/feeder-capacitor.mjs';
import {arrow,box,dim,dot,gold,lerp,line,mint,pale,pink,sky,text} from './board.mjs';

const bg='#1a3850';
const foot=(label,c=pale)=>box(7,367,706,57,bg)+text(360,406,label,c,30);
const guide=(x,y,u,v,c=dim)=>line(x,y,u,v,c,3,'stroke-dasharray="7 8"');
const bar=(x,y,width,c,k=1)=>k>0&&width?box(x,y,width*k,29,c,'none',4):'';
const sub=name=>'<tspan baseline-shift="-22%" font-size="74%">'+name+'</tspan>';

// Heights show line voltage. Keep the original endpoint visible when the
// bank raises the receiving voltage. The dotted line is the 410 V threshold.
function profile(t,id){
 const goal=id==='goal',initial=goal||id==='allow',check=id==='check',recover=id==='recover';
 const x=99,X=535,y=87,T=y+9*22,Y=y+10.05893569*22;
 const end=initial?T:check?Y-(Y-T)*lerp(t,0,2.2):Y;
 let s=text(x,50,'D · 419 V',sky,31)+text(X,50,'C',pale,32)
   +text(326,90,'110 m',pale,29)+line(x,y,x,333,dim,3)+line(X,y,X,333,dim,3)
   +guide(41,T,693,T,mint)+text(151,T-16,'410 V',mint,30)
   +dot(x,y,sky,8);
 if(check)s+=guide(x,y,X,Y,pink)+dot(X,Y,pink,6);
 s+=arrow(x,y,X,end,initial?gold:check?mint:pink,check?60:t)+dot(X,end,initial?gold:check?mint:pink,7);
 if(initial){
  s+=arrow(626,y,626,T,gold,t,.4)+text(615,208,goal?'?':'9 V',gold,30,'end');
  return s+foot(goal?'מהו המפל המותר בדרך ליעד?':'419 V − 410 V = 9 V',gold);
 }
 if(recover||check){
  s+=line(X,Y,636,Y,pink,3)+arrow(624,Y,624,T,mint,t)+text(606,258,'1.059 V',mint,27);
 }
 return s+foot(check?'U'+sub('C')+' = 410 V':recover?'10.05894 V − 9 V ≈ 1.059 V':'U'+sub('C')+' ≈ 408.94 V',check?mint:pink);
}

// The same scale applies to both parts of the drop. The 9 V network limit
// does not apply when the emergency source feeds A instead.
function budget(t,id){
 const gen=id.startsWith('gen'),active=['active','activeValue','gena','genaValue'].includes(id);
 const knownA=!['active','gena','genr'].includes(id),knownR=['reactValue','before','genrValue','genDrop'].includes(id);
 const a=gen?4.766:7.38838244,r=gen?1.76081912:2.67055325;
 const x=47,scale=gen?92:61,X=x+scale*a,y=205,limit=x+scale*9;
 const k=active?lerp(t,.1,1.8):1,m=active?0:lerp(t,.1,1.8);
 const total=id==='before'||id==='genDrop';
 let s=text(360,46,gen?'מפל המתח מהגנרטור עד נקודה C':'מפל המתח בקטע DC ללא קבלים',pale,31)
   +text(171,107,'מפל פעיל',sky,29)+text(545,107,'מפל היגבי',active?dim:gold,29)
   +text(171,155,knownA?a.toFixed(3)+' V':'ΔU'+sub('a'),sky,31)
   +text(545,155,knownR?r.toFixed(3)+' V':'ΔU'+sub('r'),active?dim:gold,31)
   +line(47,256,673,256,dim,3)+text(47,301,'0',pale,29)
   +guide(171,167,171,203,sky)+bar(x,y,scale*a,sky,k);
 if(!active){
  s+=bar(X,y,scale*r,gold,m)+guide(545,167,X+scale*r*.5,203,gold);
 }
 if(gen)s+=text(360,319,'A → B     +     B → C',pale,31);
 else s+=guide(limit,180,limit,279,mint)+text(limit,316,'9 V',mint,30);
 return s+foot(total?(gen?'ΔU ≈ 6.53 V':'ΔU ≈ 10.06 V'):active?'הרכיב הפעיל של הזרם':'המפל ההיגבי מתווסף למפל הפעיל',total&&!gen?pink:pale);
}
function generator(t,id){
 const rounded=id==='genround';
 const x=105,u=302,v=604,y=94,Y=y+2.71185*35,Z=y+6.52682*35;
 let s=text(x,43,rounded?'417 V':id==='genv'?'416.53 V':'U'+sub('A')+' = ?',gold,32)
   +text(v,Z+42,rounded?'≥ 410 V':'410 V',mint,30);
 for(const [l,h,label] of [[x,y,'A'],[u,Y,'B'],[v,Z,'C']]){
  s+=guide(l,h,l,330)+dot(l,h,pale,7)+text(l+29,h-10,label,pale,28);
 }
 return s+(rounded?arrow(x,y,u,Y,gold,t)+arrow(u,Y,v,Z,mint,t,.99)
                       :arrow(v,Z,u,Y,mint,t)+arrow(u,Y,x,y,gold,t,.99))
  +text(482,121,rounded?'− 6.53 V':'+ 6.53 V',gold,34)+text(201,309,rounded?'A → B → C':'C → B → A',pale,30)
  +foot(rounded?'מכוונים למעלה ובודקים את מתח היעד':'חישוב לאחור · מוסיפים את המפל');
}
export function voltage(t,id){
 if(['goal','allow','uc','recover','check'].includes(id))return profile(t,id);
 if(['genBack','genv','genround'].includes(id))return generator(t,id);
 return budget(t,id);
}

// Widths are proportional to the three-phase losses at the calculated bank
// rating. Keep zero at the origin and expose each number on its own cue.
export function loss(t,id){
 if(id==='capend'){
  return text(360,50,'קטע CB · אותו צרכן ואותו מוליך',pale,31)
   +['ללא קבלים','עם קבלים'].map((label,i)=>{
    const y=80+i*137;
    return text(121,y+35,label,i?mint:sky,29)+text(517,y+35,'77 A   ·   53 m',pale,30)
     +bar(50,y+61,620,i?mint:sky,lerp(t,i*.48,1.54));
   }).join('')+foot('ΔP'+sub('CB')+' ≈ 232.19 W',mint);
 }
 const reveal=['loss','zero','dc','cb','kw'].indexOf(id);
 const rows=[['DC','110 m','172.502 A','2418.67 W',2418.67175,sky],
  ['CB','53 m','77 A','232.19 W',232.19483,gold],['BA','25 m','0 A','0 W',0,mint]];
 let s='';
 for(const [i,[name,length,current,value,p,c]] of rows.entries()){
  const y=19+i*118,k=lerp(t,i*.38,1.23),show=i===2?reveal>=1:reveal>=i+2;
  s+=text(60,y+31,name,c,31)+text(179,y+31,length,pale,28)+text(362,y+31,current,pale,28)
   +text(589,y+31,show?value:'ΔP'+sub(name)+' = ?',c,29)
   +bar(35,y+55,650,bg)+bar(35,y+55,650*p/rows[0][4],c,k);
  if(!p)s+=dot(35,y+69,c,8);
 }
 const label={loss:'אורך הפס מייצג את ההפסד',zero:'כשאין זרם אין הפסד במוליך',
  dc:'הזרם הגדול זורם בקטע הארוך',cb:'מחברים את הפסדי כל הקטעים',kw:'2650.87 W ≈ 2.651 kW'};
 return s+foot(label[id],id==='kw'?mint:pale);
}

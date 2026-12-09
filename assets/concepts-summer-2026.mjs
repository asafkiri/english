// Supplementary views. The original scans and worked answers stay in the exam bank.
import {source,state,svg,box,t,wire,dot,arrow,ink,blue,green,muted} from './concepts-reform-2025.mjs?v=visual3';

const red='#aa3320',pale='#e4efff',mint='#dff4ed',dash='stroke-dasharray="5 5"';
const tag=(x,y,w,s,c=ink)=>box(x,y,w,34,'white',c)+t(x+w/2,y+23,s,c);
const vec=(x,y,u,v,c=blue)=>wire('M'+x+' '+y+'L'+u+' '+v,c,3)+arrow(u,v,Math.atan2(v-y,u-x)*180/Math.PI,c);
const earth=(x,y)=>wire('M'+(x-16)+' '+y+'h32m-26 6h20m-15 6h10',green);
const step=(label,h,art,note)=>state(label,svg(h,label+'. '+note,art),note);
const form=p=>'נוסחאון מה״ט, פברואר 2026, עמ׳ '+p+'.';
const protection='תקנות הארקות ואמצעי הגנה בפני חישמול במתח עד 1,000 וולט, ';
const loading='תקנות העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך, ';
function paperAdd(items,key,sitting,questionnaire='90624'){
  return function add(n,page,at,title,intro,states,question,answer,ref='',art,answerTerm){
    const id=key+'-'+n;
    if(!items.has(id))items.set(id,[]);
    items.get(id).push({at,title,intro,states,check:{question,answer,art},answerTerm,
    book:source('איפה בודקים?', sitting+' · '+questionnaire+' · שאלה '+n+' · עמ׳ '+page+' בשאלון.',...[ref].filter(Boolean))});
  };
}
function bars(rows,max,limit){
 const scale=169/max;
 return rows.map(([name,value,label],i)=>{
  const y=22+48*i;
  return t(46,y+17,name)+box(95,y,scale*value,22,i%2?mint:pale,i%2?green:blue,1)+t(310,y+17,label??value,ink,15);
 }).join('')+(limit?wire('M'+(95+scale*limit)+' 10v'+(48*rows.length-3),red,2,dash):'');
}

export {red,pale,mint,dash,tag,vec,earth,step,form,protection,loading,bars,paperAdd,box,t,wire,dot,arrow,ink,blue,green,muted,svg};

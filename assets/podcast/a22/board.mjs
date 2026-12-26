// Paper 90624, spring A 2022. Each row identifies the original page region,
// a frame in the shared solution or an additional model, and a stable step.
import {springA22} from '../../concepts-spring-a-2022.mjs';
import {makeTrack} from '../exam-board.mjs?v=a24';
import {box,lerp,text,path,sky,mint,gold,pale,line,dot} from '../s26/board.mjs';
import {tables,models} from './models.mjs';

function diagram(svg,t){
 // Draw conductors and vectors in drawing order. Drive the phase directly
 // from media time, including seeking backwards, without SVG wall clocks.
 let index=0;
 return svg.replace('<svg ','<svg width="720" height="430" preserveAspectRatio="xMidYMid meet" ')
  .replace(/(<svg[^>]*>)/,'$1<rect width="100%" height="100%" rx="5" fill="#f7fbff"/>')
  .replace(/<(path|line|polyline|polygon|circle|rect)\b[^>]*>/g,(tag,kind)=>{
   if(!tag.includes('stroke=')||/stroke="none"|stroke-dasharray=|pathLength=/.test(tag))return tag;
   const step=lerp(t,Math.min(1.45,index++*.19),1.35);
   if(kind==='rect'||kind==='circle')return tag.replace(' ', ' stroke-opacity="'+(.2+.8*step)+'" ');
   return tag.replace(' ',' pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-step)+'" ');
  });
}
function table(rows,t,focus){
 const dy=Math.min(100,396/rows.length),y0=(430-dy*rows.length)/2;
 const widths=rows[0].map((_,j)=>Math.max(6,...rows.map(row=>String(row[j]).length)));
 const sum=widths.reduce((a,b)=>a+b,0);
 let out='';
 rows.forEach((r,i)=>{
  let x=12;
  const y=y0+i*dy,em=focus===i,active=i===0||em;
  out+=box(x,y,696,dy-5,em?'#124c50':i?'#16354e':'#213046',em?mint:'none',9);
  r.forEach((s,j)=>{
   const w=696*widths[j]/sum;
   if(j)out+=line(x,y+8,x,y+dy-12,'#446b83',1);
   out+=text(x+w/2,y+dy*.60,String(s),!i?sky:em?mint:pale,Math.min(34,dy*.47,(w-16)/(.59*s.length)));
   x+=w;
  });
  if(i)out+=box(21,y+dy-9,678*lerp(t,(i-1)*.28,1.2),3,active?gold:'#537896');
 });
 return out;
}
function waveform(t){
 const u=lerp(t,0,3.6),f=x=>Math.exp(-x/135)-Math.cos(x*Math.PI/115);
 let s=line(38,236,704,236,sky,2)+line(42,28,42,375,sky,2);
 const curves=[x=>-Math.cos(x*Math.PI/115),x=>Math.exp(-x/135),f];
 curves.forEach((g,i)=>{
  let d='M42 '+(236-113*g(0));
  for(let j=1;j<=Math.floor(648*u);j+=2)d+=' L'+(42+j)+' '+(236-113*g(j)).toFixed(1);
  s+=path(d,[sky,gold,mint][i],i===2?6:3);
 });
 return s+dot(42+648*u,236-113*f(648*u),mint)+text(130,404,'מחזורי',sky,26)+text(360,404,'רכיב דועך',gold,26)+text(586,404,'זרם כולל',mint,26)+text(525,47,'צורת גל לדוגמה',pale,24);
}
function layoutLine(tex){
 const s=tex.replace(/\\mathopen\{\\angle\}\\underline\{\\quad (.*?)\\,\}/g,'\\angle $1');
 if(s.includes('\\begin{'))return s;
 if(s.includes('\\qquad'))return s.replaceAll('\\qquad','\\\\');
 const k=Math.max(s.lastIndexOf('='),s.lastIndexOf('\\approx'));
 return k>s.indexOf('=')&&s.includes('=')&&s.length>51?s.slice(0,k)+'\\\\{}'+s.slice(k):s;
}
export function lesson(n,size,areas,rows,notes,quizzes){
 const dimensions=[],regionSets=[],bank=springA22.get('2022-spring-a-'+n);
 dimensions[n-1]=size;
 regionSets[n-1]=Object.fromEntries(Object.entries(areas).map(([k,r])=>[k,r.map(v=>v/400)]));
 // The scan preview is 400 px wide, with the page's original aspect ratio.
 for(const r of Object.values(regionSets[n-1])){r[1]*=size[0]/size[1];r[3]*=size[0]/size[1]}
 const views={},byId=new Map(rows.map(r=>[r[1],r]));
 for(const r of rows){
  const key=r[6];
  if(key==='scan'||key==='graf'||views[key])continue;
  if(key==='wave')views[key]=waveform;
  else if(tables[key])views[key]=(t,id)=>table(tables[key],t,byId.get(id)[8]);
  else {
   const art=models[key]??bank[Number(key[0])].states[Number(key[1])].art;
   views[key]=t=>diagram(art,t);
  }
 }
 const track=makeTrack({dimensions,regionSets,cropWide:false,layoutLine},n,rows,notes,quizzes,views);
 const draw=track.draw;
 track.draw=(id,t,images)=>{
  if(byId.get(id)[6]!=='graf')return draw(id,t,images);
  // Follow 5 s across the real breaker characteristic to the right boundary,
  // then project that intersection onto the current scale.
  return '<svg x="221" y="0" width="270" height="430" viewBox="790 1702 455 738" overflow="hidden">'
   +'<image href="'+images[0]+'" width="'+size[0]+'" height="'+size[1]+'"/>'
   +line(827,1899,827+196*lerp(t,0,1.3),1899,'#b92d12',6)
   +line(1023,1899,1023,1899+497*lerp(t,1.3,1.5),'#1550b7',6)
   +dot(1023,1899,'#b92d12',10*lerp(t,1,.5))+'</svg>'
   +text(108,126,'5 s',gold,42)+text(606,342,'≈ 340 A',mint,38);
 };
 return track;
}

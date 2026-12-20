import {concepts} from '../../concepts-reform-2025.mjs';
import {makeTrack,parse} from '../exam-board.mjs';
import {arrow,line,text,sky,pink,gold,mint,pale,dim,lerp,box} from '../s26/board.mjs';
export * from '../s26/board.mjs';
export {bars} from '../exam-board.mjs';
export const source=(topic,detail)=>({topic,detail});
export const cable=detail=>source('העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך',detail);
export const earth=detail=>source('הארקות ואמצעי הגנה בפני חישמול במתח עד 1,000 וולט',detail);
// Rectangles measured on 820-pixel previews, in the order of the original paper.
const dimensions=[[1709,2260],[1696,2220],[1702,1818],[1668,1438],[1679,1597],[1672,1733],[1709,1931],[1696,2264],[1706,2223]];
export function build(n,regions,script,notes,quizzes,custom,refs={}){
 const H=Math.round(820*dimensions[n-1][1]/dimensions[n-1][0]),regionSets=[];
 regionSets[n-1]=Object.fromEntries(Object.entries(regions).map(([key,rect])=>[key,
  (rect.length===2?[7,rect[0],806,rect[1]]:rect).map((x,i)=>x/(i%2?H:820))]));
 return makeTrack({dimensions,regionSets,art:i=>concepts.get('2025-spring-a-reform-'+i),
  cropWide:false,layoutLine},n,parse(script,refs),notes,quizzes,custom);
}
function layoutLine(tex){
 const line=tex.replace(/\\mathopen\{\\angle\}\\underline\{\\quad (.*?)\\,\}/g,'\\angle $1');
 if(line.length>48&&line.includes(')}+{('))return line.replace(')}+{(',')}\\\\{}+{(');
 if(line.includes('\\begin{'))return line;
 if(line.includes('\\qquad'))return line.replaceAll('\\qquad','\\\\');
 const k=Math.max(line.lastIndexOf('='),line.lastIndexOf('\\approx'));
 if(k>line.indexOf('=')&&line.includes('=')&&line.length>49)return line.slice(0,k)+'\\\\{}'+line.slice(k);
 return line;
}
// The rise is signed. A capacitive component points below the real axis.
// In a paused frame the clock is at the end of the animation. Only the
// current cue decides which of the three labels have a numerical value.
export function triangle(t,a,b,unit,labels=['P','Q','S'],known=3){
 const v=Math.hypot(a,b),x=82,y=b>=0?344:73,s=Math.min(435/Math.abs(a),255/Math.abs(b));
 const X=x+s*a,Y=y-s*b;
 const label=(i,value)=>labels[i]+(i<known?' = '+value.toFixed(2)+(i===2?' '+unit:''):'');
 return line(x,y,620,y,dim,3)+line(x,39,x,389,dim,3)
  +arrow(x,y,X,y,sky,t)+arrow(X,y,X,Y,gold,t,1)+arrow(x,y,X,Y,mint,t,2)
  +text((x+X)/2,y+(b>=0?41:-21),label(0,a),sky,26)
  +text(X+15,(y+Y)/2,label(1,b),gold,23,'start')
  +text(360,b>=0?42:404,label(2,v),mint,29);
}
export function keys(t,lines,answer){
 return box(23,16,674,398,'#183347',dim,24)+lines.map((s,i)=>{
 const y=43+i*83;
 return box(52,y,616,70,'#0b1d30',i===Math.min(lines.length-1,Math.floor(t/1.5))?gold:dim)
   +text(360,y+45,s,pale,26);
 }).join('')+line(54,323,54+610*lerp(t,0,4),323,mint,5)+text(360,378,answer,mint,30);
}

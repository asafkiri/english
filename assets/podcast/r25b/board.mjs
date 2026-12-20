import {springBReform} from '../../concepts-spring-b-reform-2025.mjs?v=max1';
import {makeTrack,parse} from '../exam-board.mjs';
export * from '../s26/board.mjs';
export {cards,bars} from '../exam-board.mjs';
export const source=(topic,detail)=>({topic,detail});
export const cable=detail=>source('העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך',detail);
const dimensions=[[1706,2390],[1624,1975],[1702,2363],[1706,1604],[1702,1812],[1719,1754],[1716,1064],[1689,2162],[1692,1611]];
const previews=[[778,1090],[820,997],[785,1090],[820,771],[820,873],[820,837],[820,508],[820,1050],[820,781]];
export function build(n,regions,raw,notes,quizzes,custom={},refs={}){
 const [W,H]=previews[n-1],regionSets=[];
 // A two-number region is a full-width horizontal band on the preview.
 regionSets[n-1]=Object.fromEntries(Object.entries(regions).map(([k,a])=>[k,
  (a.length===2?[6,a[0],W-12,a[1]]:a).map((v,i)=>v/(i%2?H:W))]));
 const rows=parse(raw,refs);
 const layoutLine=(line,i)=>{
  line=line.replace(/\\mathopen\{\\angle\}\\underline\{\\quad (.*?)\\,\}/g,'\\angle $1');
  if(line.includes('\\begin{'))return line;
  if(line.includes('\\qquad'))return line.replaceAll('\\qquad','\\\\');
  const j=line.lastIndexOf('=');
  if(line.length>52&&j>line.indexOf('=')&&!line.includes('\\left'))return line.slice(0,j)+'\\\\{}'+line.slice(j);
  return line;
 };
 return makeTrack({dimensions,regionSets,art:i=>springBReform.get('2025-spring-b-reform-'+i),layoutLine,cropWide:false},n,rows,notes,quizzes,custom);
}

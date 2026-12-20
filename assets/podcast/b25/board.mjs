import {springB} from '../../concepts-spring-b-2025.mjs?v=hp736';
import {makeTrack,parse} from '../exam-board.mjs';
export * from '../s26/board.mjs';
export {cards,bars} from '../exam-board.mjs';
export const source=(topic,detail)=>({topic,detail});
export const cable=detail=>source('העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך',detail);
const dimensions=[[1706,2471],[1624,1638],[1702,1699],[1706,1631],[1702,1614],[1760,2420],[1716,1064],[1689,2159],[1692,1774]];
const previews=[[790,1144],[790,797],[790,789],[790,755],[790,749],[790,1086],[790,490],[790,1010],[790,828]];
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
  if(n===2&&i===21)return line.replace('-{(', '\\\\{}-{(');
  if(n===8&&i===11)return line.replace('+{4}','\\\\{}+{4}');
  if(n===9&&i===33)return line.replace('\\approx','\\\\\\approx');
  const j=line.lastIndexOf('=');
  if(line.length>52&&j>line.indexOf('=')&&!line.includes('\\left'))return line.slice(0,j)+'\\\\{}'+line.slice(j);
  return line;
 };
 return makeTrack({dimensions,regionSets,art:i=>springB.get('2025-spring-b-'+i),layoutLine,cropWide:false},n,rows,notes,quizzes,custom);
}

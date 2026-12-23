import {summerA23} from '../../concepts-summer-a-2023.mjs';
import {makeTrack,parse} from '../exam-board.mjs?v=a24';
export {keys,triangle,source,earth,cable} from '../r25a/board.mjs';
export * from '../s26/board.mjs';
export {bars,cards} from '../exam-board.mjs?v=a24';

// All rectangles are measured on the corresponding 820 px wide preview.
// A fifth coordinate at the start selects the continuation page (zero-based).
const dimensions=[[[1702, 1914]], [[1706, 2111]], [[1682, 1366]], [[1713, 1825]], [[1706, 2104]], [[1709, 1863]], [[1706, 2175]], [[1685, 1343]]];
export function build(n,regions,script,notes,quizzes,custom,refs={}){
 const regionSets=[];
 regionSets[n-1]=Object.fromEntries(Object.entries(regions).map(([key,rect])=>{
  const page=rect.length===5?rect[0]:0,[w,h]=dimensions[n-1][page];
  const H=Math.round(820*h/w);
  const area=rect.length===2?[7,rect[0],806,rect[1]]:rect.slice(-4);
  return [key,[page,...area.map((x,i)=>x/(i%2?H:820))]];
 }));
 return makeTrack({dimensions,regionSets,art:i=>summerA23.get('2023-summer-a-'+i),
  cropWide:false,layoutLine:(tex,i)=>layoutLine(tex,n,i)},n,parse(script,refs),notes,quizzes,custom);
}
function layoutLine(tex,n,i){
 const line=tex.replace(/\\mathopen\{\\angle\}\\underline\{\\quad (.*?)\\,\}/g,'\\angle $1');
 // Break only at mathematical operators, preserving the bank's operands.
 if(line.includes('\\begin{'))return line;
 if(n===3&&line.includes('29.52')&&line.includes('70.5978'))return line.replace(')+(',')\\\\{}+(');
 if(line.includes('\\qquad'))return line.replaceAll('\\qquad','\\\\');
 const k=Math.max(line.lastIndexOf('='),line.lastIndexOf('\\approx'));
 if(k>line.indexOf('=')&&line.includes('=')&&line.length>49)return line.slice(0,k)+'\\\\{}'+line.slice(k);
 return line;
}

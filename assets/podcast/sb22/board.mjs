import {summerB22} from '../../concepts-summer-b-2022.mjs';
import {makeTrack,parse} from '../exam-board.mjs?v=a24';
export {keys,triangle,source,earth,cable} from '../r25a/board.mjs';
export * from '../s26/board.mjs';
export {bars,cards} from '../exam-board.mjs?v=a24';

// All rectangles are measured on the corresponding 820 px wide preview.
// A fifth coordinate at the start selects the continuation page (zero-based).
const dimensions=[[[1658,1281]],[[1638,1679]],[[1549,1825],[1675,1237]],[[1532,1529]],[[1699,1846]],[[1675,1764],[1328,1696]],[[1699,2264],[1631,2322]],[[1774,2277]]];
export function build(n,regions,script,notes,quizzes,custom,refs={}){
 const regionSets=[];
 regionSets[n-1]=Object.fromEntries(Object.entries(regions).map(([key,rect])=>{
  const page=rect.length===5?rect[0]:0,[w,h]=dimensions[n-1][page];
  const H=Math.round(820*h/w);
  const area=rect.length===2?[7,rect[0],806,rect[1]]:rect.slice(-4);
  return [key,[page,...area.map((x,i)=>x/(i%2?H:820))]];
 }));
 return makeTrack({dimensions,regionSets,art:i=>summerB22.get('2022-summer-b-'+i),
  cropWide:false,layoutLine:(tex,i)=>layoutLine(tex,n,i)},n,parse(script,refs),notes,quizzes,custom);
}
function layoutLine(tex,n,i){
 const line=tex.replace(/\\mathopen\{\\angle\}\\underline\{\\quad (.*?)\\,\}/g,'\\angle $1');
 // Break only at mathematical operators, preserving the bank's operands.
 if(line.includes('\\begin{'))return line;
 if(line.includes('\\qquad'))return line.replaceAll('\\qquad','\\\\');
 const k=Math.max(line.lastIndexOf('='),line.lastIndexOf('\\approx'));
 if(k>line.indexOf('=')&&line.includes('=')&&(line.length>49||(n===4&&i===45)))return line.slice(0,k)+'\\\\{}'+line.slice(k);
 return line;
}

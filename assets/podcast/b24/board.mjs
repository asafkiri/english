import {springB24} from '../../concepts-spring-b-2024.mjs';
export {keys,triangle} from '../r25a/board.mjs';
import {makeTrack,parse} from '../exam-board.mjs';
export * from '../s26/board.mjs';
export {bars,cards} from '../exam-board.mjs';
export const source=(topic,detail)=>({topic,detail});
export const cable=detail=>source('העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך',detail);
export const earth=detail=>source('הארקות ואמצעי הגנה בפני חישמול במתח עד 1,000 וולט',detail);
// Rectangles measured on 820-pixel previews, in the order of the original paper.
const dimensions=[[1709,2443],[1787,2158],[1648,1771],[1672,1849],[1709,2311],[1709,1329],[1709,2410],[1685,1730],[1706,2267]];
export function build(n,regions,script,notes,quizzes,custom,refs={}){
 const H=Math.round(820*dimensions[n-1][1]/dimensions[n-1][0]),regionSets=[];
 regionSets[n-1]=Object.fromEntries(Object.entries(regions).map(([key,rect])=>[key,
  (rect.length===2?[7,rect[0],806,rect[1]]:rect).map((x,i)=>x/(i%2?H:820))]));
 return makeTrack({dimensions,regionSets,art:i=>springB24.get('2024-spring-b-'+i),
  cropWide:false,layoutLine:(tex,i)=>layoutLine(tex,n,i)},n,parse(script,refs),notes,quizzes,custom);
}
function layoutLine(tex,n,i){
 const line=tex.replace(/\\mathopen\{\\angle\}\\underline\{\\quad (.*?)\\,\}/g,'\\angle $1');
 // Break only at mathematical operators, preserving the bank's operands.
 if(n===2&&i===11)return line.replace(/^(T=\\frac\{\{[^}]+\}\})\{(.*?)(-\{.*)\}$/, '$1{\\begin{gathered}$2\\\\{}$3\\end{gathered}}');
 if(n===4&&i===13)return line.replace('0.21122\\\\&{}+','0.21122+').replace('}{58}\\left(', '}{58}\\\\&{}\\cdot\\left(');
 if(n===4&&i===18)return line.replace('230-2\\left[','230-2\\\\{}\\cdot\\left[');
 if(n===8&&i===12)return line.replace('1000\\cdot','1000\\\\{}\\cdot');
 if(n===8&&i===38)return line.replace('\\left[','\\\\{}\\cdot\\left[');
 if(line.length>48&&line.includes(')}+{('))return line.replace(')}+{(',')}\\\\{}+{(');
 if(line.includes('\\begin{'))return line;
 if(line.includes('\\qquad'))return line.replaceAll('\\qquad','\\\\');
 const k=Math.max(line.lastIndexOf('='),line.lastIndexOf('\\approx'));
 if(k>line.indexOf('=')&&line.includes('=')&&line.length>49)return line.slice(0,k)+'\\\\{}'+line.slice(k);
 return line;
}

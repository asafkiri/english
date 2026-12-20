import {summerA24} from '../../concepts-summer-a-2024.mjs';
export {keys,triangle} from '../r25a/board.mjs';
import {makeTrack,parse} from '../exam-board.mjs';
export * from '../s26/board.mjs';
export {bars,cards} from '../exam-board.mjs';
export const source=(topic,detail)=>({topic,detail});
export const cable=detail=>source('העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך',detail);
export const earth=detail=>source('הארקות ואמצעי הגנה בפני חישמול במתח עד 1,000 וולט',detail);
// Rectangles measured on 820-pixel previews, in the order of the original paper.
const dimensions=[[1702,1747],[1709,2471],[1706,2305],[1709,2118],[1726,1757],[1682,1591],[1679,2073],[1709,2271],[1696,1890]];
export function build(n,regions,script,notes,quizzes,custom,refs={}){
 const H=Math.round(820*dimensions[n-1][1]/dimensions[n-1][0]),regionSets=[];
 regionSets[n-1]=Object.fromEntries(Object.entries(regions).map(([key,rect])=>[key,
  (rect.length===2?[7,rect[0],806,rect[1]]:rect).map((x,i)=>x/(i%2?H:820))]));
 return makeTrack({dimensions,regionSets,art:i=>summerA24.get('2024-summer-a-'+i),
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

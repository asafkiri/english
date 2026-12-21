import {summerAReform24} from '../../concepts-summer-a-reform-2024.mjs';
export {keys,triangle} from '../r25a/board.mjs';
import {makeTrack,parse} from '../exam-board.mjs';
export * from '../s26/board.mjs';
export {bars,cards} from '../exam-board.mjs';
export const source=(topic,detail)=>({topic,detail});
export const cable=detail=>source('העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך',detail);
export const earth=detail=>source('הארקות ואמצעי הגנה בפני חישמול במתח עד 1,000 וולט',detail);
// Rectangles measured on 820-pixel previews, in the order of the original paper.
const dimensions=[[1543,2059],[1685,962],[1679,2522],[1621,1509],[1706,1118],[1662,1676],[1634,2033],[1709,2390],[1689,1839]];
export function build(n,regions,script,notes,quizzes,custom,refs={}){
 const H=Math.round(820*dimensions[n-1][1]/dimensions[n-1][0]),regionSets=[];
 regionSets[n-1]=Object.fromEntries(Object.entries(regions).map(([key,rect])=>[key,
  (rect.length===2?[7,rect[0],806,rect[1]]:rect).map((x,i)=>x/(i%2?H:820))]));
 return makeTrack({dimensions,regionSets,art:i=>summerAReform24.get('2024-summer-a-reform-'+i),
  cropWide:false,layoutLine},n,parse(script,refs),notes,quizzes,custom);
}
function layoutLine(tex){
 const line=tex.replace(/\\mathopen\{\\angle\}\\underline\{\\quad (.*?)\\,\}/g,'\\angle $1');
 // Keep the two supply contributions on their own lines on phones.
 if(line.startsWith('I_{kA}=')&&line.includes('\\angle')&&line.includes('+\\frac'))
  return line.replace('+\\frac','\\\\{}+\\frac');
 if(line.startsWith('I_{kB}=\\frac')&&line.includes('0.10276+'))
  return line.replace('-i{','\\\\{}-i{');
 if(line.startsWith('U_C={13200}-\\left('))
  return line.replace('-\\left(','\\\\{}-\\left(');
 if(line.length>48&&line.includes(')}+{('))return line.replace(')}+{(',')}\\\\{}+{(');
 if(line.includes('\\begin{'))return line;
 if(line.includes('\\qquad'))return line.replaceAll('\\qquad','\\\\');
 const k=Math.max(line.lastIndexOf('='),line.lastIndexOf('\\approx'));
 if(k>line.indexOf('=')&&line.includes('=')&&line.length>49)return line.slice(0,k)+'\\\\{}'+line.slice(k);
 return line;
}

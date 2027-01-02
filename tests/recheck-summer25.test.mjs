import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {locate} from '../assets/podcast/player.mjs';

// The windows are referenced to the published recordings. Check the diagram,
// caption and bank substitutions, including a paused frame after a direct seek.
const checks=[
 ['a2','star',[[0,132.1,/230\.94/],[0,201.96,/69\.00/],[0,337.64,/0\.99947/],[0,655.69,/387\.56/]]],
 ['a3','charging',[[0,208.69,/81\.45/],[0,250.1,/67\.29/],[0,406.21,/0\.20/],[0,425.06,/85 V/]]],
 ['a4','transformers',[[0,219.76,/212\.5/],[0,286.48,/144\.6/],[0,504.45,/358\.22/]]],
 ['a7','core',[
   [0,228.31,/288\.67/],[0,260.81,/1\.6875/],[0,342.47,/22\.30973/],
   [0,368.05,/25\.68/],[0,381.36,/18\.727/],[0,406.06,/(?<!\d)31\.79/],
   [0,492.71,/76\.963/],[0,529.25,/146\.01/],[0,554.81,/66\.929/],
   [0,583,/160\.63/],[0,605.38,/134\.24/],[0,617.96,/147\.14/],[0,705.238,/3\.65/]
 ]],
 ['b1','barn',[
   [0,132.4,/93\.82/],[0,195.8,/0\.70/],[0,238.3,/142\.86/],[0,258.5,/93\.80/],
   [0,296.3,/116\.20/],[0,321.2,/168\.49/],[0,537.2,/17\.32/],[0,556.5,/0\.43860/],
   [0,590.6,/11\.40/],[0,598.1,/2\.85/],[0,690.5,/2\.50291/],[0,692.9,/2\.55178/],
   [0,701.9,/230\.94/],[0,714.2,/90\.50/],[0,769.4,/2\.12331/],[0,784.1,/119\.64/]
 ]],
 ['b2','neutral',[
   [0,235.2,/2\.7(?!\d)/],[0,260.8,/5\.2(?!\d)/],[0,292.7,/(?<!\d)8\.9(?!\d)/],
   [0,349.7,/230\.94/],[0,399.4,/40\.73/],[0,407.4,/40\.57/],[0,567.3,/[-−]60[°^]/],
   [0,591.6,/81\.5/],[0,599.7,/81\.46/],[629.3,714.2,/230 V/],[0,896.6,/32\.86/],[0,1011.4,/3\.286/]
 ]],
 ['b3','ring',[[536.7,643.7,/268\.88/],[722,890.3,/3370\.1/],[930,1181,/395\.39/],[1194,1306,/23\.08/]]],
 ['b4','generator',[[302,420.5,/139\.691/],[498,554.5,/875\.26/],[594,637.5,/180\.42/],[712,770.5,/230/],[799,839.1,/287\.5/],[909,987.4,/314\.58/]]],
 ['b5','tap',[
   [0,309.2,/797\.8/],[0,313.2,/545\.76/],[0,355.2,/0\.00078125/],
   [0,410.2,/12\.1[45]/],[0,434.2,/412\.147/],[0,474.2,/20\.811|20,?810\.81/],
   [0,506.2,/387\.72/],[0,511.2,/398\.24/],[517.4,556.5,/205\.90/],
   [517.4,603,/249\.14/],[517.4,616.5,/206\.61/],[654.9,722.5,/30\.1[01]/]
 ]],
 ['b6','short',[
   [0,513,/10\.05/],[554,658,/11\.28/],[678,872,/1\.83733/],[678,884,/37\.24/],
   [895,988,/24\.32/],[995,1048,/1\.68780/],[995,1087,/58\.06/],[1110,1178,/533\.95/],
   [1110,1187,/2,?002/],[1211,1237,/177\.5/]
 ]],
 ['b7','coil',[
   [0,250,/26 MVA/],[0,254.3,/20\.8/],[0,257.2,/15\.6/],
   [0,276,/236\.18875/],[0,281.1,/183\.70236/],[0,285.4,/262\.43194/],
   [0,324.3,/1\.08502/],[0,351,/1\.19256/],[0,363.4,/5\.55/],[0,374.4,/0\.84389/],
   [0,391.2,/21\.885/],[0,395,/15\.94(?:86|9)/],[0,400.6,/27\.08/],[0,403,/36\.08/],
   [0,439.1,/22\.1465/],[0,450.6,/66\.4395/],[0,484.6,/71\.4395/],[0,492.7,/61\.4395/],
   [0,503.5,/0\.566/],[0,509.6,/0\.658/],[0,578.2,/10\.0557/],[0,581.4,/30\.1671/],
   [0,593.2,/36\.2724/],[0,605.9,/35\.17/],[0,610.1,/25\.17/],
   [643,690.5,/88\.854/],[643,701.6,/0\.20115/],[643,737.5,/0\.01436816/],
   [643,748.3,/884,?017/],[643,751.9,/0\.884/],[643,755.4,/0\.06314/]
 ]]
];
for(const [key,name,windows] of checks){
 const [session,q]=key;
 const track=await import('../assets/podcast/s25'+session+'/'+name+'.mjs');
 const data=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-'+session+'.json',import.meta.url)));
 const lines=[...data[q-1].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 function content(row,elapsed){
  const [,id,title,caption,f]=row;
  const [lo,hi=lo]=(f||'').split(':').map(Number);
  const math=f&&/^\d+(:\d+)?$/.test(f)?lines.slice(lo,hi+1).join(' '):f;
  const diagram=track.draw(id,elapsed,['scan.webp']).replace(/<[^>]+>/g,' ');
  return [title,caption,math,diagram].join(' ');
 }
 test('Summer 2025 '+key+' · reveal answers at the spoken calculation',()=>{
  for(const [start,reveal,pattern] of windows){
   const i=locate(track.rows,start),j=locate(track.rows,reveal);
   assert.ok(j>i);
   for(const row of track.rows.slice(i,j)){
    for(const elapsed of [0,.8,60])assert.doesNotMatch(content(row,elapsed),pattern,row[1]);
   }
   const result=content(track.rows[j],1);
   assert.match(result,pattern,track.rows[j][1]);
   // Backward seek cannot retain labels from the later cue.
   assert.doesNotMatch(content(track.rows[i],0),pattern);
  }
 });
}
test('Summer B · section B starts on the spoken transition, before reading the question',async()=>{
 const {rows}=await import('../assets/podcast/s25b/generator.mjs');
 assert.equal(rows[locate(rows,1013.25)][1],'return');
 assert.equal(rows[locate(rows,1013.3)][1],'b');
 assert.equal(rows[locate(rows,1022)][1],'b');
});
test('Summer B · full recording gives the branch current directly before the voltage drops',async()=>{
 const {rows}=await import('../assets/podcast/s25b/short.mjs');
 const row=rows[locate(rows,375)];
 assert.equal(row[1],'amps');
 assert.equal(row[5],'20');
 assert.equal(rows[locate(rows,419)][1],'ohm');
 assert.doesNotMatch(JSON.stringify(rows),/תיקון לקריינות|ההקלטה מקוצרת/);
 assert.ok(row[3].includes((600000/(Math.sqrt(3)*400*.9)).toFixed(2)));
 const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-b.json',import.meta.url)))[5];
 const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
 const [start,end]=row[4].split(':').map(Number);
 assert.equal(end,start+1);
 assert.ok(lines[start].includes('\\frac{600000}{\\sqrt3\\cdot400\\cdot0.9}'));
 assert.match(lines[end],/962\.25/);
});

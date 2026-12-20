import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {locate} from '../assets/podcast/player.mjs';

// The windows are referenced to the published recordings. Check the diagram,
// caption and bank substitutions, including a paused frame after a direct seek.
const checks=[
 ['a2','star',[[733,768,/387\.56/]]],
 ['a3','charging',[[446,493,/0\.20/]]],
 ['a4','transformers',[[209,270,/212\.5/],[308,339,/144\.6/],[503,577.4,/358\.22/]]],
 ['a7','core',[[268,459.8,/288\.675/],[369,665,/25\.68/]]],
 ['b1','barn',[[250.3,424.7,/103\.18/],[305.7,349.2,/0\.77/]]],
 ['b2','neutral',[[190.9,267.8,/2\.7/],[190.9,293.2,/5\.2/]]],
 ['b3','ring',[[595.9,708,/268\.88/],[814.2,993,/3370\.1/]]],
 ['b4','generator',[[137.7,377.2,/314\.58/]]],
 ['b5','tap',[[0,422,/12\.1[45]/],[203.4,445.7,/412\.147/]]],
 ['b6','short',[[399.9,484,/10\.05/],[621.8,725.8,/37\.24/]]],
 ['b7','coil',[[0,517.7,/71\.4395/],[572.4,644.7,/35\.17/]]]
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
 assert.equal(rows[locate(rows,393)][1],'alt');
 assert.equal(rows[locate(rows,395)][1],'b');
 assert.equal(rows[locate(rows,403)][1],'b');
});
test('Summer B · correct the spoken branch current before the voltage drops',async()=>{
 const {rows}=await import('../assets/podcast/s25b/short.mjs');
 const row=rows[locate(rows,419)];
 assert.match(row[2],/תיקון לקריינות/);
 assert.ok(row[3].includes((600000/(Math.sqrt(3)*400*.9)).toFixed(2)));
 assert.equal(row[4],'11:12');
});

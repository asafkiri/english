import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const json=name=>JSON.parse(readFileSync(new URL('../content/'+name+'.json',import.meta.url)));
const bank=json('exams/2026/spring-b'),catalog=json('catalog').examLessons;
for(const [n,name,end] of [[2,'coil',1063.45],[3,'taps',834.76],[4,'breakers',1044.36],[5,'short',1108.40],[6,'light',1148.16],[7,'saving',1291.96],[8,'switching',960.01]]){
 test('Spring B 2026 · '+name,async()=>{
  const {rows,sections,marks,sizes,draw}=await import('../assets/podcast/s26/'+name+'.mjs');
  assert.equal(catalog.filter(i=>i.id==='2026-spring-b-'+n).length,1);
  const count=bank[n-1].solution.match(/class="tex-block"/g).length;
  assert.equal(rows[0][0],0);
  for(const [id] of sections)assert.ok(rows.some(r=>r[1]===id));
  for(const [i,[at,id,title,desc,f]] of rows.entries()){
   assert.ok(title&&desc&&at<end&&(!i||at>rows[i-1][0]));
   if(/^\d+(:\d+)?$/.test(f))assert.ok(f.split(':').every(j=>+j<count));
   for(const [page,svg] of marks(id))assert.ok(sizes[page]&&svg);
   for(const t of [0,1.1,60]){
    const frame=()=>draw(id,t,sizes.map(()=> 'paper.webp'));
    assert.doesNotMatch(frame(),/NaN|undefined|Infinity/);
    assert.equal(frame(),frame());
   }
  }
 });
}
test('Physical checks for the four narrated examples',()=>{
 assert.equal((.1*3*750000/(Math.sqrt(3)*24000)).toFixed(2),'5.41');
 for(const drop of [22.144,23.197]){
  assert.ok(400*22.32/21.45-drop<400);
  assert.ok(400*22.32/20.90-drop>400);
 }
 assert.ok(96*.697<80&&122*.697>80);
 const phi=Math.atan2(9.472582,2.285887);
 const amp=1.1*400*Math.sqrt(2/3)/Math.hypot(9.472582,2.285887);
 assert.equal((amp*(Math.sin(2*Math.PI*50*.007-phi)+Math.sin(phi)*Math.exp(-7/13.19057))).toFixed(2),'49.14');
});

test('Lighting, transformer threshold, capacitor contactor and supply limits',()=>{
 assert.equal(45*250/1000,11.25);
 const beta=Math.sqrt(1*2*2/14);
 assert.equal((1600*beta).toFixed(2),'855.24');
 assert.equal(Math.round(1600*beta*.92),787);
 const min=1.43*16500/(Math.sqrt(3)*400);
 assert.equal([25,32,40,50].find(v=>v>=min),40);
 assert.equal((22*1.1).toFixed(1),'24.2');
});

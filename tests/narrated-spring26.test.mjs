import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stateAt} from '../assets/lecture.mjs';
import {diagram,original} from '../assets/lecture-board.mjs';
import {bridge} from '../assets/lecture-equations.mjs';
const read=p=>readFileSync(p,'utf8'), json=p=>JSON.parse(read(p));
const bank=json('content/exams/2026/spring-a.json'), catalog=json('content/catalog.json');
for(const q of bank){
 const n=q.number, key='2026-spring-a-'+n;
 test('Spring A 2026 recording, source coverage and reversible timeline '+n,()=>{
  const {id,rows,duration}=json('content/narrated/'+key+'.json');
  assert.equal(id,key);
  assert.equal(catalog.examResources.filter(r=>r.recording===id&&r.narrated).length,1);
  const audio=readFileSync('audio/exams/'+id+'.m4a');
  assert.equal(audio.toString('ascii',4,8),'ftyp');
  assert.ok(audio.indexOf('moov')<audio.indexOf('mdat'));
  const scripts=read('tools/narrated/'+n+'.txt').trim().split('\n');
  const total=(q.solution.match(/class="tex-block"/g)||[]).length;
  assert.equal(scripts.length,rows.length);
  assert.equal(rows[0].at,0);
  assert.deepEqual([...new Set(rows.map(r=>r.p[0]))],Array.from('אבגדה').slice(0,(q.solution.match(/class="worked-part"/g)||[]).length));
  for(const [i,r] of rows.entries()){
   assert.equal(r.t,scripts[i].split('|')[1]);
   const next=rows[i+1]?.at??duration;
   assert.ok(r.at<=r.w[0][0]&&r.last<next);
   const times=r.w.flat();
   assert.ok(times.every((v,j)=>v<=r.last&&(!j||times[j-1]<v)));
   assert.equal(r.f.length,r.cc.length);
   assert.match(original(n,i),new RegExp('q'+n+'-p'));
   for(const [j,words] of r.w.entries()){
    assert.equal(words.length,r.cc[j].split(' ').length);
    assert.ok(r.f[j].every(k=>k<total||bridge[k-100]));
    const t=words[0],z=stateAt(rows,t,duration);
    assert.equal(z.i,i);assert.equal(z.j,j);
    const frame=diagram(n,z,t);
    assert.doesNotMatch(frame,/NaN|undefined|Infinity/);
    assert.equal(stateAt(rows,next-.015,duration).i,i);
    assert.equal(diagram(n,stateAt(rows,t,duration),t),frame);
   }
  }
 });
}
test('Cross checks from the exam inputs, without rounding intermediate values',()=>{
 const {sqrt,cos,acos,tan,atan,PI}=Math;
 assert.equal(Math.round((3840*cos(atan(5/6))**3+10200*cos(atan(sqrt(250)/6))**3)/36),61);
 const Q=115.5*tan(acos(.85))+90*tan(acos(.82))+45*tan(acos(.8));
 assert.equal(Math.ceil((Q-250.5*tan(acos(.92)))/20),4);
 assert.equal(((400-405)/sqrt(3)/(190/(57*50))).toFixed(2),'-43.30');
 assert.equal((3*2*PI*50*9.6e-6*36000/sqrt(3)).toFixed(2),'188.05');
 assert.equal(Math.ceil((1-163*.99*22/161/(22+33.5/22+6*1.383/22))/.025),4);
 const R=.9375+85000/(57*6*150),X=.4+sqrt(36-.9375**2)+77*.085/6;
 const Ik=1.1*400/(sqrt(3)*Math.hypot(R,X));
 assert.equal(Ik.toFixed(2),'32.33');
 assert.equal(Math.round(1.76*(sqrt(2)*1.35*Ik)**2/15),447);
 assert.equal((121.5*312+.5*1248)*1000*.64,24660480);
 assert.equal((5000*sqrt(3)/76).toFixed(2),'113.95');
});

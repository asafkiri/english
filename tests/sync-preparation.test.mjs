import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';
import * as pi from '../assets/podcast/s26/pi-summer-b.mjs';
import {locate} from '../assets/podcast/player.mjs';
import * as tap from '../assets/podcast/s25b/tap.mjs';
import * as line from '../assets/podcast/s26/line-t-summer-a.mjs';

for (const [name,track,points] of [
  ['2025 summer B Q5',tap,[
    [178,'voltages'],[208,'reason'],[233,'friction'],[234.1,'a'],[326,'pq'],[330,'series'],
    [352.2,'rtKeys'],[355.2,'rt'],[407.2,'dropKeys'],[410.2,'dropResult'],[431.2,'add'],
    [434.2,'beforeDrop'],[462,'ua'],[468.2,'kBook'],[474.2,'primary'],[479.2,'tap5'],
    [511.2,'confirm5'],[517.4,'b'],[551.3,'cap'],[571.8,'rated'],[618.5,'loadFactor'],
    [654.9,'c'],[672,'xs'],[705.5,'factor'],[723.2,'ik'],[730.3,'rating']
  ]],
  ['2026 summer A Q4',line,[[152,'assumptions'],[160,'direction'],[173,'direction'],[175,'ask-a'],[185,'t-model'],[478,'load-current'],[495,'load-angle'],[515,'load-rect'],[525,'right-drop'],[655,'cancellation'],[660,'left-drop'],[863,'drop-vector'],[890,'source-vector'],[1082,'loss'],[1090,'alternative']]]
]) {
  test(name + ' · keep the preparation onscreen until the question is read', () => {
    for (const [time,phase] of points.concat([...points].reverse()))
      assert.equal(track.rows[locate(track.rows,time)][1],phase,time+' s');
  });
}

for (const [season,n,track] of [['a',4,line],['b',1,pi]]) {
  const id='2026-summer-'+season+'-'+n;
  test(id+' · each bank line is shown and each original matches the corresponding booklet row',()=>{
    const paper=new URL('../content/exams/2026/summer-'+season+'.json',import.meta.url);
    const {solution}=JSON.parse(readFileSync(paper,'utf8'))[n-1];
    const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
    const covered=new Set(), originals=new Set();
    for (const [,key,,,range,page] of track.rows) {
      if (!/^\d+(:\d+)?$/.test(range)) continue;
      const [first,last=first]=range.split(':').map(Number);
      assert.ok(first<=last && last<lines.length,key);
      for(let i=first;i<=last;i++)covered.add(i);
      const ref=bookletStep(id,key);
      if(ref)assert.equal(ref.page,Number(page),key);
      if(track.originalLines.has(first)){
        assert.equal(ref?.tex,lines[first],key);
        originals.add(first);
      }
    }
    assert.deepEqual(originals,track.originalLines);
    assert.equal(covered.size,lines.length);
    const [load,source]=track===line?['load-current','s']:['magnitude','supply'];
    for(const key of [load,source]){
      assert.equal(bookletStep(id,key).page,20);
      assert.equal(bookletStep(id,key).tex,String.raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`);
    }
    const loss=bookletStep(id,track===line?'loss':'heat');
    assert.equal(loss.page,9);
    assert.match(loss.tex,/3\\cdot I\^2\\cdot R=.*\\rho/);
  });
}

test('T and π · load, source and series current keep their own values across seeks',()=>{
  const at=(track,t)=>track.rows[locate(track.rows,t)];
  assert.match(at(line,478)[3],/תיקון לקריינות.*22.*בעומס/);
  assert.equal(at(line,693)[1],'source-line');
  assert.equal(bookletStep('2026-summer-a-4','complex-power').page,4);
  assert.equal(at(pi,850)[1],'active');
  assert.equal(at(pi,860)[1],'heat');
  assert.equal(at(pi,872)[1],'loss');
  assert.equal(at(pi,837)[5],null);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {timeline, frame, locate} from '../assets/podcast/player.mjs';
import {rows} from '../assets/podcast/b25/q8.mjs';

test('paused seeks keep fractional chapter times despite microsecond media rounding',()=>{
  assert.equal(rows[locate(rows,1042.599998)][1],'readBack');
  for (const [i,[start]] of rows.entries()) {
    if (i === 0) continue;
    assert.equal(locate(rows,start-.001),i-1);
    assert.equal(locate(rows,start-.000002),i);
    assert.equal(locate(rows,start),i);
  }
});

test('central compensation highlights the internal branches before and after the utility view',async()=>{
  const track=await timeline('compensation');
  const view=t=>track.cues[locate(track.cues,t)];
  assert.equal(view(375)[2],'main');
  assert.equal(view(382)[2],'inside');
  assert.equal(view(396)[2],'inside');
  assert.equal(view(397)[2],'outside');
  assert.equal(view(407)[2],'inside');
  const svg=t=>frame(track,...view(t).slice(1,3),2);
  assert.notEqual(svg(385),svg(400));
  assert.equal(svg(385),svg(410));
  assert.match(svg(385),/לוח ראשי/);
});

test('the RCD menu opens on sensing the differential current, after the separation warning',async()=>{
  const {chapters,cues}=await timeline('ground');
  const [start]=chapters.find(([,label])=>label==='מה מודד מפסק הפחת?');
  assert.equal(start,999);
  assert.equal(cues[locate(cues,start)][2],'balance');
  assert.match(chapters[locate(chapters,962)][1],/הפרדת/);
});

test('spring A reform Q7 builds up capacitance only after the per-km conversion',async()=>{
  const {draw,rows}=await import('../assets/podcast/r25a/q7.mjs');
  for (const t of [0,2,60]) {
    const at=time=>draw(rows[locate(rows,time)][1],t,['scan.webp']);
    assert.match(at(173.53),/μF\/km/);
    for (const [time] of rows) {
      if (time>=416.93) break;
      const view=at(time);
      if (time<368.13) assert.doesNotMatch(view,/3\.742/);
      assert.doesNotMatch(view,/0\.001175584/);
    }
    assert.match(at(368.13),/3\.742/);
    assert.match(at(416.93),/0\.001175584/);
  }
});

test('spring A reform Q9 separates constant connection time, energy and reactive power',async()=>{
  const {draw,rows}=await import('../assets/podcast/r25a/q9.mjs');
  const at=time=>draw(rows[locate(rows,time)][1],60,['scan.webp']);
  assert.match(at(665),/24 שעות/);
  for (const time of [661,694,711,728,745,752,764,768,774]) assert.doesNotMatch(at(time),/19\.04/);
  assert.match(at(768),/457\.07 kvarh/);
  assert.match(at(774),/457\.07 \/ 24 = \?/);
  assert.match(at(782),/19\.04 kvar/);
});

test('spring A reform keeps the step under discussion on screen until its own substitution',async()=>{
  for (const [n,early,late,pattern] of [
    [1,200.5,349.5,/91\.35/], [1,349.5,357.7,/101\.616/],
    [2,589.67,589.71,/42\.3/], [5,783.07,783.11,/338\.16/],
    [5,789.85,789.89,/64\.51/], [5,794.97,795.01,/357\.17/]
  ]){
    const {draw,rows}=await import('../assets/podcast/r25a/q'+n+'.mjs');
    const scene=at=>draw(rows[locate(rows,at)][1],60,['scan.webp']);
    assert.doesNotMatch(scene(early),pattern);
    assert.match(scene(late),pattern);
  }
});

test('spring B reform Q6 retains the complete printed equations while they are being read',async()=>{
  const {rows}=await import('../assets/podcast/r25b/q6.mjs');
  const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
  for (const [second,page] of [[206,6],[226,6],[228,20],[252,20],[254,6],[306,7],[343,10],[448,10],[592,16]]) {
    assert.equal(bookletStep('2025-spring-b-reform-6',rows[locate(rows,second)][1]).page,page);
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from "node:fs";
import {bookletStep} from "../assets/podcast/booklet-steps.mjs";
import {locate} from '../assets/podcast/player.mjs';
import * as protection from '../assets/podcast/s26/earthing-summer-b.mjs';
import * as mixed from '../assets/podcast/s26/mixed-summer-b.mjs';
import * as regulations from '../assets/podcast/s26/regulations-summer-a.mjs';

// Independent samples on either side of the recorded phrases, including seeks back.
function check(track, samples) {
  const {rows} = track;
  for (const [time, phase] of [...samples, ...samples.slice().reverse()]) {
    const current = rows[locate(rows, time)];
    assert.equal(current[1], phase, 'narration at '+time+' s');
  }
}

test('Summer 2026 B8 · show the four motor diagrams, then follow each spoken number', () => {
  check(mixed, [
    [737.9,'bridges'], [738,'optionsE'], [744.7,'optionsE'], [744.9,'bridge1'],
    [748.3,'bridge1'], [748.4,'bridge2'], [751.3,'bridge2'], [751.4,'bridge3'],
    [755.5,'bridge3'], [755.6,'bridge4'], [758.8,'bridge4'], [758.9,'chooseE'],
    [762.9,'chooseE'], [763,'coil'], [778.8,'supply'], [779,'delta'],
    [808.9,'star'], [809.1,'findStar'], [812.7,'findStar'], [812.9,'identifyStar'],
    [814.4,'bridge'], [821.4,'answerE'], [825.1,'ratedCurrent']
  ]);
  // Centres of the four printed option numbers on page 11.
  const images = ['p9.webp','p10.webp','p11.webp'];
  for (const elapsed of [0,60]) {
    const grid = mixed.draw('optionsE',elapsed,images);
    assert.equal(mixed.draw('chooseE',elapsed,images),grid);
    assert.equal(mixed.draw('findStar',elapsed,images),grid);
    assert.equal(mixed.draw('delta',elapsed,images),mixed.draw('bridge2',elapsed,images));
    assert.equal(mixed.draw('identifyStar',elapsed,images),mixed.draw('bridge1',elapsed,images));
    assert.equal(grid.match(/<image /g).length,4);
    for (const [i,y] of [574,711,871,1032].entries()) {
      const id = 'bridge'+(i+1);
      const frame = mixed.draw(id,elapsed,images);
      const [x0,y0,w,h] = frame.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
      assert.ok(x0<475 && x0+w>752 && y0<y && y0+h>y && h<170,id);
      const [[page,mark]] = mixed.marks(id);
      assert.equal(page,2);
      assert.match(frame,/href="p11\.webp"/);
      assert.ok(frame.includes(mark) && grid.includes(frame),id);
    }
  }
});

test('Summer 2026 B7 follows the spoken diagram numbers and finishes C before the break at A', () => {
  check(protection, [
    [405.9,'three'], [406.6,'four'], [410.9,'four'], [411.4,'pes'], [417.4,'pes'],
    [423.7,'bars'], [448,'bars'], [450,'five'], [458,'six'], [472,'seven'],
    [479,'eight'], [486,'nine'], [495,'nine'], [496.1,'c'], [589,'current'], [592,'touch'],
    [727,'earthRule'], [732.6,'earthRule'], [733.1,'d'], [748,'open'],
    [877.2,'tt'], [877.8,'ttLimit'], [880.7,'ttLimit'], [885.9,'rcd'],
    [997,'answerD'], [998.1,'summary'], [1043.2,'end']
  ]);
  const art = protection.draw('bars', 1, ['source.webp']);
  for (const part of ['five', 'six']) {
    assert.ok(art.includes(protection.marks(part)[0][1]), part);
  }
});

test('Summer 2026 B7 reuses one complete TN-C-S circuit at the existing cues', () => {
  const cues = [[212.9,'tncs'], [315.4,'tnLaw'], [327,'tnLaw'], [338.3,'answerA'], [854,'noBond']];
  check(protection, cues);
  const circuit = protection.draw('tnLaw', 0, []);
  for (const label of ['L1','L2','L3','צרכן 3','צרכן 4','9 · PEN','N','PE','A']) {
    assert.ok(circuit.includes('>'+label+'</text>'), label);
  }
  for (const [,id] of cues) assert.equal(protection.draw(id, 60, []), circuit);
  for (const id of ['four','pes']) {
    const scan = protection.draw(id, 0, ['source.webp']);
    assert.match(scan, /גם לצרכן 4 מחובר מוליך אפס/);
    assert.match(scan, /M733 585V447H919/);
  }
});

test('Summer 2026 B7 shares the corrected audio revision with class 6 part 3', () => {
  const catalog = JSON.parse(readFileSync(new URL('../content/catalog.json',import.meta.url)));
  const id = '2026-summer-b-7';
  const q = catalog.examLessons.find(e => e.id===id);
  const part = catalog.topics.find(t=>t.id==='power-systems').lessons.find(l=>l.n===6).audio[2];
  assert.equal(q.revision,2);
  assert.equal(part.question,id);
  assert.equal(part.revision,q.revision);
  assert.match(protection.rows.find(r=>r[1]==='four')[3],/שלושת המופעים והאפס/);
  assert.match(protection.rows.find(r=>r[1]==='ttLimit')[3],/5 Ω.*בגבול.*49.*42/);
});

test('Summer 2026 A8 ties the six section tabs, tap changer and recap to the recorded speech', () => {
  check(regulations, [
    [81,'references'], [82,'ask-a'], [357,'options-a'], [359,'tt'],
    [380,'ans-a'], [381,'ask-b'], [517,'feeder'], [556,'pe-continuous'],
    [607,'ans-b'], [609,'ask-c'], [717,'exception'], [801,'options-c'],
    [817,'ans-c'], [819,'ask-d'], [1047,'ans-d'], [1049,'ask-e'],
    [1178,'motor'], [1182,'committee'], [1200,'sleeves'], [1231,'ans-e'],
    [1232.2,'ask-f'], [1265,'tap'], [1290,'ratio'], [1317,'selection'],
    [1328,'ans-f'], [1336,'ans-f'], [1337,'summary'], [1350,'summary']
  ]);
});

test('Summer 2026 A8 corrects the installation definition and derives the tap from page 21 before calculation',()=>{
  check(regulations, [
    [692,'definition'],[754,'concealed'],[767,'visible'],[966,'example'],
    [981,'opposite'],[994,'residual'],[1000,'residual-result'],
    [1296,'ratio'],[1302,'divide'],[1310,'calculate'],[1317,'selection']
  ]);
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2026/summer-a.json',import.meta.url)))[7];
  const lines=Array.from(solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]);
  assert.match(solution,/התקנה חשיפה.*סמויה.*לחשוף.*התקנה גלויה.*עמ׳ 241/);
  const original=bookletStep('2026-summer-a-8','ratio');
  assert.equal(original.page,21);
  assert.equal(lines[1],original.tex);
  assert.match(lines[2],/22000.*400.*U_A.*410/);
  assert.match(lines[3],/tap,new.*400.*U_A.*400/);
  assert.match(lines[6],/22000.*410.*400/);
  assert.match(lines[7],/22550/);
  assert.match(lines[8],/410.*22000.*22550.*400/);
  for(const id of ['ratio','divide','calculate'])assert.doesNotMatch(regulations.draw(id,60,[]),/22,550|4–6/);
  assert.match(regulations.draw('selection',60,[]),/4–6/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from "node:fs";
import {bookletStep} from "../assets/podcast/booklet-steps.mjs";
import {locate} from '../assets/podcast/player.mjs';
import * as protection from '../assets/podcast/s26/earthing-summer-b.mjs';
import * as regulations from '../assets/podcast/s26/regulations-summer-a.mjs';

// Independent samples on either side of the recorded phrases, including seeks back.
function check(track, samples) {
  const {rows} = track;
  for (const [time, phase] of [...samples, ...samples.slice().reverse()]) {
    const current = rows[locate(rows, time)];
    assert.equal(current[1], phase, 'narration at '+time+' s');
  }
}

test('Summer 2026 B7 follows the spoken diagram numbers and finishes C before the break at A', () => {
  check(protection, [
    [413,'four'], [420,'pes'], [430,'bars'], [454,'bars'], [456,'five'],
    [464,'six'], [478,'seven'], [485,'eight'], [492,'nine'],
    [501,'nine'], [502,'c'], [595,'current'], [598,'touch'],
    [733,'earthRule'], [738.5,'earthRule'], [739,'d'], [754,'open'],
    [885,'ttLimit'], [1012,'answerD'], [1014,'summary']
  ]);
  const art = protection.draw('bars', 1, ['source.webp']);
  for (const part of ['five', 'six']) {
    assert.ok(art.includes(protection.marks(part)[0][1]), part);
  }
});

test('Summer 2026 B7 reuses one complete TN-C-S circuit at the existing cues', () => {
  const cues = [[212.9,'tncs'], [315.4,'tnLaw'], [327,'tnLaw'], [338.3,'answerA'], [859.9,'noBond']];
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

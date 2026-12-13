import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { clock, position } from '../assets/guided-audio.mjs';

const read = path => readFileSync(new URL('../'+path, import.meta.url));
const lesson = JSON.parse(read('content/catalog.json')).topics.find(t=>t.id==='power-systems').lessons.find(l=>l.n===8);
const { chapters, duration } = JSON.parse(read(lesson.listening));

test('recording is a fast-start M4A with the same duration as the playback cues', () => {
  const bytes = read(lesson.audio);
  assert.equal(bytes.toString('ascii',4,8),'ftyp');
  const moov=bytes.indexOf('moov'), mvhd=bytes.indexOf('mvhd');
  assert.ok(0<moov && moov<mvhd && mvhd<bytes.indexOf('mdat'));
  const v1=bytes[mvhd+4]===1;
  const scale=mvhd+(v1?24:16);
  const units=v1 ? Number(bytes.readBigUInt64BE(scale+4)) : bytes.readUInt32BE(scale+4);
  assert.ok(Math.abs(units/bytes.readUInt32BE(scale)-duration)<.05);
  assert.equal(clock(61.98),'1:01');
  assert.equal(clock(0),'0:00');
});

test('chapters follow the written lesson and use the original three shared exam exercises', () => {
  const raw=String(read(lesson.file));
  const sections=[...raw.matchAll(/<section id="([^"]+)" data-title="[^"]+">([\s\S]*?)<\/section>/g)];
  assert.equal(chapters.length,13);
  assert.deepEqual(chapters.map(c=>c.id),sections.map(m=>m[1]));
  for (const [i,c] of chapters.entries()) {
    const count=(sections[i][2].match(/class="tex-block"/g) || []).length;
    for (const [,,visual] of c.cues) {
      if (visual===undefined) continue;
      if (typeof visual==='string') assert.ok(visual.length && visual.length<40);
      else assert.ok(Number.isInteger(visual) && visual>=0 && visual<count);
    }
  }
  const exercises=sections.filter(m=>m[2].includes('data-exam-question=')).map(m=>m[1]);
  assert.deepEqual(exercises,['summer-2018-q1','summer-2023-q1','spring-2023-q3']);
  assert.deepEqual(exercises,chapters.slice(-3).map(c=>c.id));
});

test('every question has two choices and seven seconds to think before the recorded answer', () => {
  let last=-1;
  assert.equal(chapters[0].cues[0][0],0);
  for (const [i,c] of chapters.entries()) {
    assert.ok(c.title);
    assert.equal(new Set(c.choices).size,2);
    assert.ok(c.choices.every(x=>x.trim()) && [0,1].includes(c.correct));
    for (const [j,[t,caption]] of c.cues.entries()) {
      assert.ok(caption.trim() && t>last && t<duration);
      last=t;
      assert.deepEqual(position(chapters,t),{chapter:i,line:j,remaining:0});
    }
    const q=c.cues[c.question], answer=c.cues[c.question+1];
    assert.ok(q[1].endsWith('?') && q[0]<c.think);
    assert.ok(Math.abs(answer[0]-c.think-7)<.01);
    assert.deepEqual(position(chapters,answer[0]-.5),{chapter:i,line:c.question,remaining:.5});
  }
});

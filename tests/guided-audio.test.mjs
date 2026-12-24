import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { clock, position } from '../assets/guided-audio.mjs';

const read = path => readFileSync(new URL('../'+path, import.meta.url));
const courses = JSON.parse(read('content/catalog.json')).topics;

test('lesson 8 uses the regular multipart podcast player and keeps its three shared exam questions', () => {
  const lesson = courses.find(t=>t.id==='power-systems').lessons.find(l=>l.n===8);
  assert.ok(Array.isArray(lesson.audio));
  assert.equal(lesson.audio[0].file, 'audio/power-systems/lesson-08-theory.m4a');
  assert.ok(lesson.audio[0].title.trim());
  assert.equal(lesson.listening, undefined);
  const ids = [...String(read(lesson.file)).matchAll(/data-exam-question="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(ids, ['2018-summer-a-1','2023-summer-a-1','2023-spring-a-3']);
  const page = String(read('power-systems/8/index.html'));
  assert.match(page, /id="podcast"/);
  assert.doesNotMatch(page, /data-listening=|lesson-08\.m4a/);
  assert.doesNotMatch(page, /<audio\b/);
  for (const [i] of lesson.audio.entries()) assert.ok(page.includes('#/power-systems/8/podcast-'+(i+1)));
});

test('guided audio follows the current cue and counts down only during thinking time', () => {
  assert.equal(clock(61.98),'1:01');
  assert.equal(clock(0),'0:00');
  const sample = [
    {cues:[[0,'Intro'],[3,'Question?'],[12,'Answer']],question:1,think:5},
    {cues:[[15,'Next chapter']],question:1,think:20}
  ];
  assert.deepEqual(position(sample,3),{chapter:0,line:1,remaining:0});
  assert.deepEqual(position(sample,5),{chapter:0,line:1,remaining:7});
  assert.deepEqual(position(sample,11.5),{chapter:0,line:1,remaining:.5});
  assert.deepEqual(position(sample,12),{chapter:0,line:2,remaining:0});
  assert.deepEqual(position(sample,15),{chapter:1,line:0,remaining:0});
});

for (const lesson of courses.flatMap(t => t.lessons).filter(l => l.listening)) {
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
  });

  test('chapters follow the written lesson', () => {
    const raw=String(read(lesson.file));
    const sections=[...raw.matchAll(/<section id="([^"]+)" data-title="[^"]+">([\s\S]*?)<\/section>/g)];
    assert.ok(chapters.length);
    assert.deepEqual(chapters.map(c=>c.id),sections.map(m=>m[1]));
    for (const [i,c] of chapters.entries()) {
      const count=(sections[i][2].match(/class="tex-block"/g) || []).length;
      for (const [,,visual] of c.cues) {
        if (visual===undefined) continue;
        if (typeof visual==='string') assert.ok(visual.length && visual.length<40);
        else assert.ok(Number.isInteger(visual) && visual>=0 && visual<count);
      }
    }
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
}

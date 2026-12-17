import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import '../assets/search.js';
import { equation } from '../assets/podcast/solutions.mjs';
import { frame, locate, timeline } from '../assets/podcast/player.mjs';

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const katex = createRequire(import.meta.url)('../assets/katex/katex.min.js');
const courses = JSON.parse(read('content/catalog.json')).topics;
const findLesson = num => courses.find(t=>t.id==='power-systems').lessons.find(l=>l.n===num);

test('lesson 8 keeps audio-only, adds visual search destinations and retires the preview', () => {
  for (const text of ['שיעור 8 עם המחשות','פודקאסט עם אנימציות 8','וידאו שיעור 8']) {
    assert.equal(globalThis.studySearch.destinations(text,courses)[0].href,'#/power-systems/8/illustrations');
  }
  assert.equal(globalThis.studySearch.destinations('פודקאסט 8',courses)[0].href,'#/power-systems/8/podcast');
  assert.deepEqual(findLesson(8).illustrations, ['origin','design','physics']);
  const html = read('power-systems/8/index.html');
  assert.match(html, /#\/power-systems\/8\/illustrations/);
  assert.doesNotMatch(html, /lesson-08-preview|<video\b/);
  assert.doesNotMatch(read('index.html'), /assets\/podcast\//);
});

test('lesson 3 adds synchronized visuals to the original single audio file', () => {
  const lesson = findLesson(3);
  assert.deepEqual(lesson.illustrations,['protection']);
  assert.equal(lesson.audio.length,1);
  for (const q of ['הדמיה שיעור 3','פודקאסט 3 עם המחשות','אנימציות זרם התנעה 3']) {
    assert.equal(globalThis.studySearch.destinations(q,courses)[0].href,'#/power-systems/3/illustrations',q);
  }
  assert.equal(globalThis.studySearch.destinations('פודקאסט 3',courses)[0].href,'#/power-systems/3/podcast');
  const html = read('power-systems/3/index.html');
  assert.ok(html.includes('#/power-systems/3/illustrations'));
  assert.equal(html.split('audio/power-systems/lesson-03.m4a').length-1,1);
  assert.doesNotMatch(html, /<video\b/);
});

test('lesson 5 keeps the recordings and offers distinct audio and illustration links', () => {
  const lesson = findLesson(5);
  assert.deepEqual(lesson.illustrations, ['powerfactor','compensation','banks','factorreview']);
  assert.equal(lesson.audio.length, lesson.illustrations.length);
  assert.ok(lesson.audio.every(p => p.title.trim()));
  assert.equal(new Set(lesson.audio.map(p => p.title)).size, 4);
  for (const q of ['הדמיות שיעור 5','שיעור 5 עם המחשות','אנימציות מקדם הספק 5']) {
    assert.equal(globalThis.studySearch.destinations(q,courses)[0].href,'#/power-systems/5/illustrations',q);
  }
  assert.equal(globalThis.studySearch.destinations('פודקאסט 5',courses)[0].href,'#/power-systems/5/podcast');
  const html = read('power-systems/5/index.html');
  assert.match(html, /#\/power-systems\/5\/illustrations/);
  assert.doesNotMatch(html, /<video\b/);
  for (const part of lesson.audio) assert.ok(html.includes(part.file));
});

test('lesson 7 opens the chosen mode with all four original recordings', () => {
  const lesson = findLesson(7);
  for (const q of ['הדמיות שיעור 7','שיעור 7 עם המחשות','פודקאסט עם אנימציות 7']) {
    assert.equal(globalThis.studySearch.destinations(q,courses)[0].href,'#/power-systems/7/illustrations');
  }
  assert.equal(globalThis.studySearch.destinations('פודקאסט 7',courses)[0].href,'#/power-systems/7/podcast');
  assert.deepEqual(lesson.illustrations, ['ground','isolated','insulation','earthreview']);
  assert.equal(lesson.audio.length,lesson.illustrations.length);
  const html = read('power-systems/7/index.html');
  assert.match(html, /#\/power-systems\/7\/illustrations/);
  assert.doesNotMatch(html, /<video\b/);
});

// Resolve the same equation groups as the live lesson, without a DOM.
function examLines(id,key) {
  const [year,season,date,number] = id.split('-');
  const paper = JSON.parse(read(`content/exams/${year}/${season}-${date}.json`));
  const { solution } = paper.find(q => q.number === Number(number));
  const blocks = [...solution.matchAll(/data-(?:pf|demand)-eq="([^"]+)">((?:\s*<div class="tex-block">[^<]+<\/div>)+)/g)];
  const block = blocks.find(m => m[1] === key);
  return block && [...block[2].matchAll(/class="tex-block">([^<]+)</g)].map(m=>m[1].replaceAll('&lt;','<'));
}

test('a single displayed line keeps its quantity and follows the bank solution', () => {
  assert.ok(equation('bank:ship:current',examLines).includes('200.947'));
  assert.ok(equation('bank:ward:current',examLines).includes('438.407'));
  assert.ok(equation('bank:ward:two:0',examLines).includes('0.85'));
  assert.match(equation('bank:2023:active',examLines), /^P\\approx248\.827/);
  assert.match(equation('bank:2019:power',examLines), /^P\\approx792\.728/);
  assert.equal(equation('bank:2023:active',()=>['P=S','\\approx17']), 'P\\approx17');
  assert.equal(equation('bank:2019:power',()=>null), undefined);
});

// Duration of each original m4a measured in seconds.
for (const [num,duration] of [
  [3,[974.518]],
  [5,[844.254,1200.007,1026.484,1432.996]],
  [7,[1274.241,1273.8,1071.159,958.241]],
  [8,[784.091,811.723,1219.001]]
]) {
  const lesson = findLesson(num);
  for (const [i,name] of lesson.illustrations.entries()) {
    test('lesson '+num+' timed illustrations follow the full recording and support arbitrary seeks, part '+(i+1), async () => {
      const track = await timeline(name);
      const suffix = duration.length === 1 ? '' : '-'+(i+1);
      assert.equal(lesson.audio[i].file, 'audio/power-systems/lesson-0'+num+suffix+'.m4a');
      if ([3,5,7].includes(num)) {
        for (const [s,title] of track.chapters) {
          assert.ok(title && track.cues.some(row => row[0] === s), 'chapter without a matching cue at '+s);
        }
      }
      for (const rows of [track.cues,track.chapters]) {
        assert.equal(rows[0][0],0);
        for (const [n,[s]] of rows.entries()) {
          assert.ok(Number.isFinite(s) && s>=0 && s<duration[i]);
          assert.equal(locate(rows,s),n);
          if (n) assert.equal(locate(rows,s-.001),n-1);
        }
        assert.equal(locate(rows,duration[i]),rows.length-1);
      }
      for(const [j,[s,k,p,heading,caption,formula]] of track.cues.entries()) {
        const end = track.cues[j+1]?.[0] ?? duration[i];
        assert.ok(heading && caption);
        assert.ok(end-s<45, 'check long hold at '+s);
        if (formula) {
          const tex = equation(formula, examLines);
          assert.ok(tex && !tex.includes('bank:'), 'missing '+formula+' at '+s);
          katex.renderToString(tex,{throwOnError:true});
        }
        for (const elapsed of [0,(end-s)/2,end-s,60]) {
          const svg=frame(track,k,p,elapsed);
          assert.match(svg, /<(?:path|g|rect|circle|defs)\b/,k+' '+p);
          assert.doesNotMatch(svg, /NaN|undefined|Infinity|<script|<image|foreignObject|<animate/i);
          const ids=[...svg.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
          assert.equal(ids.length,new Set(ids).size,k+' '+p);
          for(const [,ref] of svg.matchAll(/(?:url\(#|href="#)([\w-]+)/g)) assert.ok(ids.includes(ref),k+' '+p+' missing '+ref);
        }
      }
    });
  }
}

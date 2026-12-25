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

test('lesson 8 opens with illustrations, adds visual search destinations and retires the preview', () => {
  for (const text of ['שיעור 8 עם המחשות','פודקאסט עם אנימציות 8','וידאו שיעור 8']) {
    assert.equal(globalThis.studySearch.destinations(text,courses)[0].href,'#/power-systems/8/illustrations');
  }
  assert.equal(globalThis.studySearch.destinations('פודקאסט 8',courses)[0].href,'#/power-systems/8/podcast');
  assert.deepEqual(findLesson(8).illustrations, ['theory08','s26/lesson','s26/lesson']);
  const html = read('power-systems/8/index.html');
  assert.match(html, /#\/power-systems\/8\/illustrations/);
  assert.doesNotMatch(html, /lesson-08-preview|<video\b/);
  assert.doesNotMatch(read('index.html'), /assets\/podcast\//);
});

test('lesson 2 keeps original illustrations alongside the three new parts', () => {
  const lesson = findLesson(2);
  assert.deepEqual(lesson.illustrations,['theory02','s26/lesson','s26/lesson']);
  assert.equal(lesson.audio.length,3);
  assert.deepEqual(lesson.previousPodcast.illustrations,['lighting']);
  assert.equal(lesson.previousPodcast.audio[0].file,'audio/power-systems/lesson-02.m4a');
  for (const q of ['הדמיה שיעור 2','פודקאסט 2 עם המחשות','אינטרפולציה שיעור 2 עם הדמיות']) {
    assert.equal(globalThis.studySearch.destinations(q,courses)[0].href,'#/power-systems/2/illustrations',q);
  }
  assert.equal(globalThis.studySearch.destinations('פודקאסט 2',courses)[0].href,'#/power-systems/2/podcast');
  const html = read('power-systems/2/index.html');
  assert.ok(html.includes('#/power-systems/2/illustrations'));
  assert.ok(html.includes('/podcast-1'));
  assert.doesNotMatch(html, /<video\b/);
});

test('lesson 3 keeps the original illustrations and makes the new class searchable', () => {
  const lesson = findLesson(3);
  assert.deepEqual(lesson.previousPodcast.illustrations,['protection']);
  assert.equal(lesson.previousPodcast.audio[0].file,'audio/power-systems/lesson-03.m4a');
  assert.equal(lesson.audio.length,3);
  for (const q of ['הדמיה שיעור 3','פודקאסט 3 עם המחשות','אנימציות זרם התנעה 3']) {
    assert.equal(globalThis.studySearch.destinations(q,courses)[0].href,'#/power-systems/3/illustrations',q);
  }
  assert.equal(globalThis.studySearch.destinations('פודקאסט 3',courses)[0].href,'#/power-systems/3/podcast');
  const html = read('power-systems/3/index.html');
  assert.ok(html.includes('#/power-systems/3/illustrations'));
  assert.ok(html.includes('/podcast-1'));
  assert.doesNotMatch(html, /<video\b/);
});

test('lesson 5 offers theory and two distinct classroom questions', () => {
  const lesson = findLesson(5);
  assert.deepEqual(lesson.illustrations, ['theory05','capacitors05','s26/lesson']);
  assert.deepEqual(lesson.audio.map(p => p.question),[undefined,'2019-summer-a-6','2023-spring-a-1']);
  assert.equal(lesson.audio.length, lesson.illustrations.length);
  assert.ok(lesson.audio.every(p => p.title.trim()));
  assert.equal(new Set(lesson.audio.map(p => p.title)).size, 3);
  for (const q of ['הדמיות שיעור 5','שיעור 5 עם המחשות','אנימציות מקדם הספק 5']) {
    assert.equal(globalThis.studySearch.destinations(q,courses)[0].href,'#/power-systems/5/illustrations',q);
  }
  assert.equal(globalThis.studySearch.destinations('פודקאסט 5',courses)[0].href,'#/power-systems/5/podcast');
  const html = read('power-systems/5/index.html');
  assert.match(html, /#\/power-systems\/5\/illustrations/);
  assert.doesNotMatch(html, /<video\b/);
  for (const [i] of lesson.audio.entries()) assert.ok(html.includes('/podcast-'+(i+1)));
});

test('lesson 7 opens with theory and two linked recordings', () => {
  const lesson = findLesson(7);
  for (const q of ['הדמיות שיעור 7','שיעור 7 עם המחשות','פודקאסט עם אנימציות 7']) {
    assert.equal(globalThis.studySearch.destinations(q,courses)[0].href,'#/power-systems/7/illustrations');
  }
  assert.equal(globalThis.studySearch.destinations('פודקאסט 7',courses)[0].href,'#/power-systems/7/podcast');
  assert.deepEqual(lesson.illustrations, ['theory07','s26/lesson','s26/lesson']);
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
  if (key.startsWith('value-')) {
    const hit = solution.match(new RegExp('data-light-value="'+key.slice(6)+'">([^<]+)'));
    return hit && [hit[1]];
  }
  const blocks = [...solution.matchAll(/data-(?:pf|demand|light|load)-eq="([^"]+)">((?:\s*<div class="tex-block">[^<]+<\/div>)+)/g)];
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

test('lighting distinguishes a single lamp from total flux and keeps the studio precision', async () => {
  const track = await timeline('lighting');
  const mathAt = t => equation(track.cues[locate(track.cues,t)][5],examLines);
  assert.match(mathAt(280), /5\.30/);
  assert.match(mathAt(310), /2\.9874/);
  assert.match(mathAt(614), /^\\phi_0\\approx30\{,\}525\.03/);
  assert.match(mathAt(636), /4858\.21/);
  assert.match(mathAt(645), /66-60/);
  assert.match(mathAt(672), /2105/);
  assert.match(mathAt(889), /361\.80/);
  assert.match(mathAt(953), /361\.8\+361\.8=723\.6/);
  assert.match(mathAt(982), /1\.91/);
  assert.match(mathAt(1014), /37\.3427/);
  assert.match(mathAt(1020), /8\.5926/);
  assert.equal(equation('bank:photo:value-sum',()=>null),undefined);
  assert.doesNotMatch(mathAt(884), /textcolor/);
  assert.match(frame(track,'interpolate','fifth',6), />62\.4%</);
  assert.match(frame(track,'interpolate','hall',6), />63%</);
  const plan = frame(track,'lightplan','layout',6);
  assert.equal([...plan.matchAll(/<circle [^>]+ r="10"/g)].length,45);
});

// Duration of each original m4a measured in seconds.
for (const [num,duration] of [
  [2,[1140.401]],
  [3,[974.518]],
  [5,[844.254,1200.007,1026.484,1432.996]],
  [7,[1274.241,1273.8,1071.159,958.241]],
  [8,[784.091,811.723,1219.001]],
  [9,[1728.400,956.012,976.886]]
]) {
  const lesson = findLesson(num);
  // Keep checking the previous editions, including all timing boundaries.
  const archived = {2:lesson.previousPodcast?.illustrations,3:lesson.previousPodcast?.illustrations,5:['powerfactor','compensation','banks','factorreview'],7:['ground','isolated','insulation','earthreview'],8:['origin','design','physics'],9:['bus09','office09','panels09']}[num];
  for (const [i,name] of (archived ?? lesson.illustrations).entries()) {
    test('lesson '+num+' timed illustrations follow the full recording and support arbitrary seeks, part '+(i+1), async () => {
      const track = await timeline(name);
      const suffix = duration.length === 1 ? '' : '-'+(i+1);
      const file = 'audio/power-systems/lesson-0'+num+suffix+'.m4a';
      if (archived) assert.ok(readFileSync(new URL('../'+file,import.meta.url)).length > 0);
      else assert.equal(lesson.audio[i].file, file);
      if ([2,3,5,7].includes(num)) {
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
          assert.doesNotMatch(svg, /NaN|undefined|Infinity|<script|foreignObject|<animate/i);
          if (name === 'bus09' && k === 'ps9ruler' && s >= 780 && s < 810.4) {
            const images = [...svg.matchAll(/<image\b[^>]*>/gi)];
            assert.equal(images.length, 1);
            assert.match(images[0][0], /^<image href="content\/power-systems\/img\/lesson-09\/ruler\.webp" (?:[xy]|width|height)=/);
          } else assert.doesNotMatch(svg, /<image/i);
          const ids=[...svg.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
          assert.equal(ids.length,new Set(ids).size,k+' '+p);
          for(const [,ref] of svg.matchAll(/(?:url\(#|href="#)([\w-]+)/g)) assert.ok(ids.includes(ref),k+' '+p+' missing '+ref);
        }
      }
    });
  }
}

test('the ruler follows both orientations on replay and returns to horizontal force', async () => {
  const track = await timeline('bus09');
  assert.match(read('content/power-systems/lesson-09.html'), /src="img\/lesson-09\/ruler.webp"/);
  for (const [time,phase] of [[780,'both'],[786.4,'lying'],[795,'edge'],[800.2,'both'],[810.4,'vertical'],[790.5,'edge'],[783.4,'lying'],[779.99,'flat']]) {
    const [,kind,state] = track.cues[locate(track.cues,time)];
    assert.equal(state,phase);
    assert.equal(frame(track,kind,state,0).includes('ruler.webp'), time >= 780 && time < 810.4);
  }
});

test('busbar classroom exercises open the matching shared exams and archived theory retains both bands', async () => {
  const lesson = findLesson(9);
  assert.equal(lesson.audio.length,3);
  assert.equal(lesson.narrated,undefined);
  const [bus,office,panels]=await Promise.all(['bus09',...lesson.illustrations.slice(1)].map(timeline));
  for (const [t,id] of [[office,'2023-spring-b-2'],[panels,'2026-summer-a-3']]) {
    assert.equal(typeof t.markPaper,'function');
    for (const row of t.cues) assert.equal(row[6].paper.id,id);
  }
  for(const [seconds,length] of [[1450.4,60],[1519.2,55],[1587.5,20],[1596.3,42]]) {
    const [,kind,phase]=bus.cues[locate(bus.cues,seconds)];
    const hz=112/length**2*Math.sqrt(1.1e6*(.5**3*4/12)/(.0089*4*.5));
    assert.ok(frame(bus,kind,phase,5).includes(hz.toFixed(2)+' Hz'));
  }
});

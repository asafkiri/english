import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {timeline, locate, frame} from '../assets/podcast/player.mjs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';

const read = path => readFileSync(new URL('../'+path, import.meta.url), 'utf8');
const course = JSON.parse(read('content/catalog.json')).topics.find(t => t.id === 'power-systems');
const rule = /תקנ(?:ה|ות)\s+\d/;
const printed = /עמ(?:וד(?:ים)?|[׳'])\s+(?:דפוס )?\d{3}/;

test('A numbered regulation stays traceable outside the zoomed diagram', async () => {
  for (const lesson of course.lessons) {
    for (const name of new Set(lesson.illustrations)) {
      if (name === 's26/lesson') continue; // Shared exam guides have their own cue format.
      const track = await timeline(name);
      for (const [at,kind,phase,heading,note,,ref] of track.cues) {
        // Full class sheets contain a footer that is clipped during playback.
        // It cannot count as a reference for the learner watching the crop.
        const svg = kind === 'theory' ? '' : frame(track,kind,phase,3).replace(/<[^>]*>/g,' ');
        const visible = [heading,note,ref?.topic,ref?.detail].join(' ');
        if (ref?.printed || rule.test(visible+' '+svg)) {
          assert.match(visible, printed, name+' at '+at);
        }
      }
    }
    const html = read(lesson.file);
    const quiz = JSON.parse(html.match(/<script[^>]*id="quiz-data"[^>]*>([^]*?)<\/script>/)[1]);
    for (const {q,explain} of quiz) {
      for (const line of [q,explain]) if (rule.test(line)) assert.match(line, printed, line);
    }
  }
});

test('Print pages follow the active subsection and clear on a seek, including SVG-only references', async () => {
  for (const [name, samples] of [
    ['theory06', [[326,/381.*382/],[358,/372–373/],[581,/47\(ב\).*193/],[1058,/127.*136.*141/],[1080,/137–138/]]],
    ['theory07', [[213,/49.*141.*42.*137–138/],[289,/40.*137/],[403,/15.*423/],[535,/53.*142/],
      [560,/64\(ב\).*145/],[896,/326–327/],[916,/68–69.*146/],[932,/70.*146–147.*49.*141/],
      [939,/70.*146/],[955,/70.*147/]]],
    ['theory08', [[358,/10\(א\).*הנוסחה בעמ׳ 375.*טבלת k בעמ׳ 376/],[360,/טבלת k בעמ׳ 376/],
      [400,/10\(א\).*375/],[415,/10\(ב\).*376/],[477,/10\(ג\).*376.*9\(ב\)\(2\).*375/],
      [510,null],[232,/9\(ב\).*375/],[350.756,null],[350.757,/375.*376/],[1435.22,/10\(א\).*375/]]]
  ]) {
    const {cues} = await timeline(name);
    for (const [at,expected] of samples) {
      const ref = cues[locate(cues,at)][6];
      if (!expected) assert.equal(ref,undefined);
      else {
        assert.equal(ref?.printed,true,name+' at '+at);
        assert.equal(ref.page,undefined,'printed pages must not link to the formula booklet');
        assert.match(ref.topic+' '+ref.detail,expected);
      }
    }
  }
});

test('Exam references survive both scan views and the formula booklet explanation',async () => {
  for (const [module,phase,expected] of [
    ['sb22/q7','fault',/6\(א\).*372–373/],
    ['b25/q8','end',/2\(2\).*476/]
  ]) {
    const {rows} = await import('../assets/podcast/'+module+'.mjs');
    assert.match(rows.find(row=>row[1]===phase)[5].detail,expected);
  }
  const phase = bookletStep('2023-summer-b-6','phase');
  assert.equal(phase.page,3);
  assert.match(phase.detail,/תקנה 42.*עמ׳ 137/);
});

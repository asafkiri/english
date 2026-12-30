import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { pairedSource, pairRecording } from '../assets/podcast/recording.mjs';
import { tmpdir } from 'node:os';
import { runInNewContext } from 'node:vm';
import { audioLinks, build } from '../tools/audio/build.mjs';

const root = new URL('../', import.meta.url);
const origin = 'https://audio.example.com';
const file = 'audio/power-systems/lesson-09-1.m4a';

test('static audio sources and links keep their query and fragment', () => {
  const published = origin + '/clip.m4a';
  assert.equal(audioLinks('<audio src="../../' + file + '?v=2"></audio><a href="' + file + '#t=4">', {[file]:published}),
    '<audio src="' + published + '?v=2"></audio><a href="' + published + '#t=4">');
  assert.throws(() => audioLinks('<audio src="' + file + '">', {}), /Missing recording/);
  assert.throws(() => build('http://insecure.invalid/'), /AUDIO_ORIGIN/);
});

test('Pages serves the same players without packaging audio, tools or secrets', {skip:!existsSync(new URL('.git',root))}, async t => {
  const temp = mkdtempSync(join(tmpdir(), 'study-pages-'));
  t.after(() => rmSync(temp, {recursive:true, force:true}));
  const site = join(temp, 'pages');
  const urls = build(origin, site);
  const digest = createHash('sha256').update(readFileSync(new URL(file,root))).digest('hex');
  assert.equal(urls[file], origin + '/audio/power-systems/lesson-09-1.' + digest + '.m4a');
  for (const dir of ['audio','.git','.github','tests','tools','CLAUDE.md','README.md'])
    assert.ok(!existsSync(join(site,dir)), dir);
  for (const path of ['sitemap.xml','study/index.html','content/catalog.json','assets/app.js','service-worker.js'])
    assert.ok(existsSync(join(site,path)), path);
  assert.match(readFileSync(join(site,'index.html'),'utf8'), /assets\/app\.js\?v=[a-f0-9]{16}"/);
  const source = readFileSync(new URL('assets/app.js',root),'utf8');
  const deployed = readFileSync(join(site,'assets/app.js'),'utf8');
  const helpers = app => runInNewContext(
    app.slice(app.indexOf('const publishedAudio'),app.indexOf('const STORE')) +
    app.slice(app.indexOf('function audioParts('),app.indexOf('function podcastHtml(')) +
    '({audioUrl,audioParts})'
  );
  assert.equal(helpers(source).audioUrl(file), file);
  const { audioUrl, audioParts } = helpers(deployed);
  const exam = 'audio/exams/2026-spring-a-4.m4a';
  assert.equal(audioUrl(exam + '?v=2'), urls[exam] + '?v=2');
  const parts = audioParts({ audio: [file, {file, title:'part'}] });
  assert.equal(parts[0].file, urls[file]);
  assert.equal(parts[1].file, urls[file]);
  assert.equal(parts[1].title, 'part');

  // Check the published modules, including the standalone network lesson,
  // shared exam recordings, and exercises with their own class narration.
  const podcast = pathToFileURL(join(site,'assets/podcast/') + '/');
  const { questionModule, guide } = await import(new URL('s26/lesson.mjs',podcast));
  const { timeline } = await import(new URL('player.mjs',podcast));
  const catalog = JSON.parse(readFileSync(join(site,'content/catalog.json')));
  // The standalone network lesson installs its question viewer styles on import.
  globalThis.document = {createElement:()=>({}),head:{append(){}}};
  t.after(() => { delete globalThis.document; });
  const card = {querySelector(){return this},querySelectorAll(){return []}};
  for (const {id} of catalog.examLessons) {
    const [year,term,season] = id.split('-');
    const args = [Number(id.split('-').at(-1)),season,term,Number(year),id];
    const module = await import(new URL('s26/' + questionModule(...args),podcast));
    const track = module.networkLesson ? module.networkLesson(card)
      : id === '2026-summer-b-4' ? await guide(card,...args) : module;
    const current = urls['audio/exams/' + id + '.m4a'];
    assert.equal(origin + '/' + track.recording, current, id);
    const audio = {src:current.replace(/[a-f0-9]{64}/,'b'.repeat(64)) + '?v=2',paused:true};
    track.tools(null,audio);
    assert.equal(audio.src,current + '?v=2',id);
  }
  for (const topic of catalog.topics) for (const lesson of topic.lessons)
    for (const series of [lesson,lesson.narrated,lesson.previousPodcast])
      for (const [i,art] of (series?.illustrations || []).entries()) {
        if (!series.audio || !art || art === 's26/lesson') continue;
        const track = await timeline(art);
        const source = [].concat(series.audio)[i];
        assert.equal(origin + '/' + track.recording,urls[source.file || source],art);
      }
});

test('a stale tab switches only the matching cut, keeping playback state, query and fragment', () => {
  const id = 'audio/exams/2026-summer-b-4';
  const hash = createHash('sha256').update(readFileSync(new URL(id+'.m4a',root))).digest('hex');
  const recording = id + '.' + hash + '.m4a';
  const old = 'f62e6fb5a44864528d55c8925273842fbb02c2fa8130e57ceeb766610ca486bf';
  const url = origin + '/' + recording + '?v=2#t=4';
  const hook = pairRecording(recording);
  for (const paused of [true,false]) {
    let plays=0,writes=0,current=url.replace(hash,old);
    const audio={paused,get src(){return current},set src(value){current=value;writes++},async play(){plays++}};
    hook(null,audio);
    assert.equal(current,url);
    assert.equal(plays,paused?0:1);
    for (current of [url,url.replace('.'+hash,''),url.replace('summer-b-4','summer-b-3').replace(hash,old)]) {
      hook(null,audio);
      assert.equal(writes,1,'leave current, local and other recordings alone');
    }
  }
  assert.equal(pairedSource(url,undefined),url);
  assert.equal(pairedSource(id + '.m4a',recording),id + '.m4a');
});

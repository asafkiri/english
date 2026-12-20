import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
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

test('Pages serves the same players without packaging audio, tools or secrets', {skip:!existsSync(new URL('.git',root))}, t => {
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
});

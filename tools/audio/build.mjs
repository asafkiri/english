// Run after sync.py. Only the Pages artifact changes; source files remain playable locally.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { questionModule } from '../../assets/podcast/s26/lesson.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const sha256 = data => createHash('sha256').update(data).digest('hex');

export function audioLinks(html, urls) {
  return html.replace(/(\b(?:href|src)\s*=\s*["'])(?:\.\.?\/|\/)*(audio\/[^"'?#]+\.m4a)(?=["'?#])/gi,
    (_, attr, key) => {
      if (!urls[key]) throw new Error('Missing recording: ' + key);
      return attr + urls[key];
    });
}

export function build(origin, output = join(root, '_site')) {
  if (!/^https:\/\/[a-z0-9.-]+\/?$/i.test(origin)) throw new Error('Set AUDIO_ORIGIN to an HTTPS origin');
  origin = origin.replace(/\/$/, '');
  const files = execFileSync('git', ['ls-files', '-z'], { cwd:root, encoding:'utf8' }).split('\0').filter(Boolean);
  const read = path => readFileSync(join(root, path), 'utf8');
  const urls = Object.create(null);
  for (const path of files.filter(f => f.startsWith('audio/') && f.endsWith('.m4a'))) {
    if (!/^audio\/[a-z0-9-]+\/[a-z0-9-]+\.m4a$/.test(path) || !lstatSync(join(root, path)).isFile())
      throw new Error('Unexpected recording path: ' + path);
    const hash = sha256(readFileSync(join(root, path)));
    urls[path] = origin + '/' + path.slice(0,-4) + '.' + hash + '.m4a';
  }
  const { topics, examLessons } = JSON.parse(read('content/catalog.json'));
  // Embed the exact recording name in the same response as its timing data.
  // A fresh manifest fetched separately could race a lazy import in an old tab.
  const pins = new Map();
  function pin(module, file) {
    const url = urls[file.split(/[?#]/,1)[0]];
    if (!url) throw new Error('Missing recording: ' + file);
    if (!module) return;
    const path = posix.join('assets/podcast', module.split('?')[0]);
    if (!path.startsWith('assets/podcast/') || !files.includes(path))
      throw new Error('Missing cue module: ' + path);
    const recording = url.slice(origin.length + 1);
    if (pins.has(path) && pins.get(path) !== recording)
      throw new Error('Conflicting recordings for ' + path);
    pins.set(path, recording);
  }
  for (const { id } of examLessons) {
    const [year,term,season] = id.split('-');
    const module = questionModule(Number(id.split('-').at(-1)), season, term, Number(year), id);
    pin('s26/' + module, 'audio/exams/' + id + '.m4a');
  }
  for (const topic of topics) for (const lesson of topic.lessons)
    for (const series of [lesson, lesson.narrated, lesson.previousPodcast])
      for (const [i, track] of [].concat(series?.audio || []).entries()) {
        const art = series.illustrations?.[i];
        const file = typeof track === 'string' ? track : track.file;
        if (art === 's26/lesson' && file !== 'audio/exams/' + track.question + '.m4a')
          throw new Error('Question and recording disagree: ' + file);
        pin(art && art !== 's26/lesson' ? art + '.mjs' : null, file);
      }

  const marker = 'const publishedAudio = null;';
  const app = read('assets/app.js');
  if (!app.includes(marker)) throw new Error('Missing audio map insertion point');
  const player = app.replace(marker, 'const publishedAudio = ' + JSON.stringify(urls) + ';');
  const home = read('index.html').replace(/assets\/app\.js\?v=[\w.-]+/, 'assets/app.js?v=' + sha256(player).slice(0,16));
  if (home === read('index.html')) throw new Error('Missing app version');
  const pages = new Set(Object.keys(JSON.parse(read('tools/seo/generated-files.json')).files));
  mkdirSync(output); // Never reuse an output folder with stale assets.
  for (const path of files) {
    if (!['.nojekyll','service-worker.js','index.html'].includes(path)
        && !/^(?:assets|content)\//.test(path)
        && !(pages.has(path) && (path === 'sitemap.xml' || path.endsWith('/index.html')))) continue;
    const from = join(root, path), to = join(output, path);
    if (!lstatSync(from).isFile()) throw new Error('Expected a public file: ' + path);
    mkdirSync(dirname(to), {recursive:true});
    if (path === 'assets/app.js') writeFileSync(to, player);
    else if (pins.has(path)) {
      const recording = pins.get(path);
      const value = JSON.stringify(recording);
      let code = read(path);
      if (path === 'assets/podcast/spring26-network.mjs') {
        if (!code.includes('const recording = null;')) throw new Error('Missing network recording marker');
        code = code.replace('const recording = null;', 'const recording = ' + value + ';');
      } else {
        code += '\nexport const recording = ' + value + ';\n';
        // Guides already open before the shared player update forward this hook.
        if (recording.startsWith('audio/exams/'))
          code += "import {pairRecording} from '../recording.mjs';\nexport const tools = pairRecording(recording);\n";
      }
      writeFileSync(to, code);
    }
    else if (path.endsWith('.html')) writeFileSync(to, audioLinks(path === 'index.html' ? home : read(path), urls));
    else copyFileSync(from, to);
  }
  return urls;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const urls = build(process.env.AUDIO_ORIGIN);
  console.log('Built _site with ' + Object.keys(urls).length + ' external recordings');
}

// Run after sync.py. Only the Pages artifact changes; source files remain playable locally.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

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
  const requireTrack = file => {
    if (!urls[file.split(/[?#]/,1)[0]]) throw new Error('Missing recording: ' + file);
  };
  for (const { id } of examLessons) requireTrack('audio/exams/' + id + '.m4a');
  for (const topic of topics) for (const lesson of topic.lessons)
    for (const tracks of [lesson.audio, lesson.narrated?.audio, lesson.previousPodcast?.audio])
      for (const track of [].concat(tracks || [])) requireTrack(typeof track === 'string' ? track : track.file);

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
    else if (path.endsWith('.html')) writeFileSync(to, audioLinks(path === 'index.html' ? home : read(path), urls));
    else copyFileSync(from, to);
  }
  return urls;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const urls = build(process.env.AUDIO_ORIGIN);
  console.log('Built _site with ' + Object.keys(urls).length + ' external recordings');
}

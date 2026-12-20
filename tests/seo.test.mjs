// These pages are another public view of the existing sources. Keep their content,
// navigation and sitemap current when a lesson, solution or command guide changes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { commands } from '../assets/autocad.mjs';
import { buildSite, checkSite } from '../tools/seo/build.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const base = new URL('https://asafkiri.github.io/english/');
const read = path => readFileSync(new URL(path, new URL('../', import.meta.url)), 'utf8');
const catalog = JSON.parse(read('content/catalog.json'));
const exams = JSON.parse(read('content/exams/catalog.json'));
const lessons = catalog.topics.flatMap(topic => topic.lessons.map(lesson => ({ topic, lesson })));
const papers = exams.papers.map(paper => ({
  paper,
  questions: JSON.parse(read(`content/exams/${paper.year}/${paper.id}.json`))
}));
const site = await buildSite({ root, baseUrl: base.href });
const htmlFiles = new Map([...site.files].filter(([path]) => path.endsWith('.html')));

const decode = text => text.replace(/&(?:amp|lt|gt|quot|apos|nbsp|#39|#\d+|#x[\da-f]+);/gi, value => {
  const names = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&#39;': "'", '&nbsp;': ' ' };
  if (names[value.toLowerCase()]) return names[value.toLowerCase()];
  return String.fromCodePoint(value.toLowerCase().startsWith('&#x')
    ? parseInt(value.slice(3, -1), 16) : parseInt(value.slice(2, -1), 10));
});
const attr = (tag, name) => {
  const match = tag.match(new RegExp(`\\s${name}\\s*=\\s*(["'])([\\s\\S]*?)\\1`, 'i'));
  return match ? decode(match[2]) : null;
};
const idsOf = html => new Set([...html.matchAll(/\sid\s*=\s*(["'])(.*?)\1/g)].map(match => decode(match[2])));
const fileUrl = path => new URL(path.replace(/index\.html$/, ''), base);
const localFile = url => {
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return null;
  const path = decodeURIComponent(url.pathname.slice(base.pathname.length));
  return path.endsWith('/') || !path ? path + 'index.html' : path;
};
const attrsOf = html => [...html.matchAll(/<([a-z][\w:-]*)\b[^>]*>/gi)].flatMap(([tag, name]) =>
  ['href', 'src', 'poster'].flatMap(attribute => {
    const value = attr(tag, attribute);
    return value === null ? [] : [{ tag: name.toLowerCase(), attribute, value }];
  }));
const expectedPaths = new Set(['', 'study/', 'exams/', 'autocad/', 'exams/book-organization/']);
for (const topic of catalog.topics) {
  expectedPaths.add(`${topic.id}/`);
  for (const lesson of topic.lessons) expectedPaths.add(`${topic.id}/${lesson.n}/`);
}
for (const { paper, questions } of papers) {
  expectedPaths.add(`exams/${paper.year}/${paper.id}/`);
  for (const question of questions) expectedPaths.add(`exams/${paper.year}/${paper.id}/${question.number}/`);
}
for (const command of commands) expectedPaths.add(`autocad/${command.id}/`);

test('search sitemap covers the published inventory exactly, without private or hidden routes', () => {
  const sitemap = site.files.get('sitemap.xml');
  assert.match(sitemap, /<urlset\b[^>]*xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/);
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => decode(match[1]));
  assert.equal(new Set(urls).size, urls.length, 'duplicate sitemap URLs');
  assert.deepEqual(urls.toSorted(), [...expectedPaths].map(path => new URL(path, base).href).toSorted());
  for (const value of urls) {
    const url = new URL(value);
    assert.equal(url.hash, '', 'hash routes are not distinct indexable pages');
    assert.equal(url.search, '', 'personal/search parameters do not belong in a sitemap');
    assert.ok(htmlFiles.has(localFile(url)), `missing sitemap target ${value}`);
  }
  assert.doesNotMatch(sitemap, /(?:guides|daily|\/english\/english|personal|recommended|\/content\/)/);
});

test('public reading pages have unique metadata and real content without an app redirect', () => {
  const titles = new Set();
  for (const [path, html] of htmlFiles) {
    const at = `${path}: `;
    assert.match(html, /<!doctype html>/i, at + 'HTML document');
    assert.match(html, /<html\b[^>]*lang="he"[^>]*dir="rtl"/, at + 'Hebrew direction');
    const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
    assert.ok(title && /[א-ת]/.test(title), at + 'descriptive title');
    assert.ok(!titles.has(title), at + 'title is unique');
    titles.add(title);
    const canonicals = [...html.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => tag)
      .filter(tag => attr(tag, 'rel') === 'canonical').map(tag => attr(tag, 'href'));
    assert.deepEqual(canonicals, [fileUrl(path).href], at + 'one self-referencing canonical');
    const description = [...html.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => tag)
      .find(tag => attr(tag, 'name') === 'description');
    assert.ok(attr(description || '', 'content')?.length > 20, at + 'description');
    assert.doesNotMatch(html, /<base\b|http-equiv=["']refresh["']|location\.(?:replace|assign)\s*\(/i, at + 'no redirect or altered fragment base');
    assert.doesNotMatch(html, /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i, at + 'indexable page');
    if (path !== 'index.html') {
      assert.doesNotMatch(html, /<script\b[^>]*src=["'][^"']*\/app\.js/i, at + 'no deep-path SPA boot');
      assert.doesNotMatch(html, /data-study-vote|data-study-flags|class="cloud-dialog"/, at + 'no baked personal state');
      assert.doesNotMatch(html, /<(?:button|input|select|textarea)\b/i, at + 'interactive controls must lead to the working app');
      assert.match(html, /<main\b[^>]*>[\s\S]*[א-ת]/, at + 'readable content');
    }
  }
});

test('search and sharing use the course name without repeating it in page titles', () => {
  const name = catalog.topics.find(t => t.id === 'power-systems').title;
  for (const [path, html] of htmlFiles) {
    const head = html.split('</head>')[0];
    const title = decode(head.match(/<title>(.*?)<\/title>/)[1]);
    assert.equal(title.split(name).length, 2, path);
    assert.ok(head.includes(`<meta property="og:site_name" content="${name}">`), path);
    if (path === 'index.html') {
      const author = attr(head.match(/<meta name="author"[^>]*>/)[0], 'content');
      assert.equal(title, `${name} – סיכומים ומבחני מה״ט | ${author}`);
      assert.ok(head.includes(`<meta property="og:title" content="${title}">`));
      assert.match(head, /<meta name="description" content="[^"]*הנדסאי חשמל שנה ג׳/);
      assert.ok(html.includes(`<h1 id="seo-home-title">${name}`));
    } else {
      const schema = JSON.parse(head.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
      assert.equal(schema['@graph'][0].isPartOf.name, name, path);
    }
  }
});

test('the interactive footer keeps contact without sending readers to the directory', () => {
  const footer = read('index.html').match(/<footer class="site-contact">([\s\S]*?)<\/footer>/)[1];
  assert.match(footer, /id="contact-link"/);
  assert.doesNotMatch(footer, /href="(?:\.\/)?study\//);
});

test('search pages form a crawlable link graph from the homepage', () => {
  const visited = new Set();
  const queue = ['index.html'];
  while (queue.length) {
    const path = queue.shift();
    if (visited.has(path)) continue;
    visited.add(path);
    const html = htmlFiles.get(path);
    assert.ok(html, `missing crawlable page ${path}`);
    for (const { tag, attribute, value } of attrsOf(html)) {
      if (tag !== 'a' || attribute !== 'href') continue;
      const url = new URL(value, fileUrl(path));
      if (url.hash.startsWith('#/')) continue;
      assert.notEqual(url.href, fileUrl(path).href, `${path}: redundant link to the current page`);
      const target = localFile(url);
      if (htmlFiles.has(target) && !visited.has(target)) queue.push(target);
    }
  }
  assert.deepEqual([...visited].toSorted(), [...htmlFiles.keys()].toSorted(), 'every page has an ordinary link leading to it');
});

test('reading-page resources, links and SVG fragments resolve from their real URLs', () => {
  const cachedIds = new Map([...htmlFiles].map(([path, html]) => [path, idsOf(html)]));
  const problems = [];
  for (const [path, html] of htmlFiles) {
    for (const { tag, attribute, value } of attrsOf(html)) {
      if (/^(?:mailto:|tel:|data:|blob:)/i.test(value)) continue;
      let url;
      try { url = new URL(value, fileUrl(path)); } catch { problems.push(`${path}: invalid ${value}`); continue; }
      const target = localFile(url);
      if (!target) continue;
      const local = new URL(target, new URL('../', import.meta.url));
      if (!site.files.has(target) && !(existsSync(local) && statSync(local).isFile())) {
        problems.push(`${path}: ${attribute} ${value} resolves to missing ${target}`);
      }
      if (url.hash && !url.hash.startsWith('#/') && cachedIds.has(target)) {
        const fragment = decodeURIComponent(url.hash.slice(1));
        if (!cachedIds.get(target).has(fragment)) problems.push(`${path}: ${tag} ${value} has missing #${fragment}`);
      }
    }
    for (const [, id] of html.matchAll(/url\(\s*#([^\s)]+)\s*\)/g)) {
      if (!cachedIds.get(path).has(id)) problems.push(`${path}: SVG url(#${id}) has no target`);
    }
  }
  assert.deepEqual(problems, []);
});

const formulaSources = source => [...source.matchAll(/<(span|div)\b[^>]*\bclass="(?:[^"]*\s)?tex(?:-block)?(?:\s[^"]*)?"[^>]*>([\s\S]*?)<\/\1>/g)]
  .map(match => decode(match[2]).replace(/\s+/g, ' ').trim());
const annotations = html => new Set([...html.matchAll(/<annotation\b[^>]*encoding="application\/x-tex"[^>]*>([\s\S]*?)<\/annotation>/g)]
  .map(match => decode(match[1]).replace(/\s+/g, ' ').trim()));

test('reading pages preserve lesson sections, explanations and usable links to interactive controls', () => {
  for (const { topic, lesson } of lessons) {
    const path = `${topic.id}/${lesson.n}/index.html`;
    const html = htmlFiles.get(path);
    const source = read(lesson.file);
    const ids = idsOf(html);
    for (const [, id] of source.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)) assert.ok(ids.has(id), `${path}: missing section ${id}`);
    assert.doesNotMatch(html, /<script\b[^>]*id="quiz-data"/, `${path}: no raw quiz payload`);
    const rendered = annotations(html);
    for (const formula of formulaSources(source)) assert.ok(rendered.has(formula), `${path}: missing formula ${formula}`);
    for (const [, note] of source.matchAll(/\bdata-note="([^"]+)"/g)) {
      assert.ok(decode(html).includes(decode(note)), `${path}: missing figure explanation ${note}`);
    }
    for (const [tag] of html.matchAll(/<a\b[^>]*>/g)) {
      if (!attr(tag, 'class')?.split(/\s+/).includes('seo-control-link')) continue;
      const url = new URL(attr(tag, 'href'), fileUrl(path));
      assert.equal(url.origin + url.pathname, base.href, `${path}: control opens the app root`);
      assert.ok(url.hash.startsWith('#/'), `${path}: control uses an interactive app route`);
      const parts = decodeURIComponent(url.hash.slice(2)).split('/');
      assert.deepEqual(parts.slice(0, 2), [topic.id, String(lesson.n)], `${path}: control returns to its own lesson`);
      if (parts[2]) assert.ok(ids.has(parts[2]), `${path}: control opens an existing lesson section`);
    }
  }
});

test('every exam page preserves original pages, official links and solution formulas', () => {
  for (const { paper, questions } of papers) {
    for (const question of questions) {
      const path = `exams/${paper.year}/${paper.id}/${question.number}/index.html`;
      const html = htmlFiles.get(path);
      const refs = attrsOf(html).map(({ value }) => new URL(value, fileUrl(path)));
      const images = attrsOf(html).filter(({ tag, attribute }) => tag === 'img' && attribute === 'src')
        .map(({ value }) => localFile(new URL(value, fileUrl(path))))
        .filter(value => value?.startsWith('content/exams/'));
      assert.deepEqual(images, (question.original || []).map(scan => paper.scanOnly ? localFile(new URL(paper.source)) :
        `content/exams/${paper.year}/originals/${paper.id}/q${question.number}-p${scan.page}.webp`), `${path}: original pages in order`);
      assert.ok(refs.some(url => url.href === paper.source + (paper.scanOnly ? '' : '#page=' + question.page)), `${path}: original source link`);
      if (paper.solutionSource && question.keyPage) {
        assert.ok(refs.some(url => url.href === paper.solutionSource + '#page=' + question.keyPage), `${path}: published solution link`);
      }
      const rendered = annotations(html);
      for (const formula of formulaSources((question.prompt || '') + question.solution)) {
        assert.ok(rendered.has(formula), `${path}: missing formula ${formula}`);
      }
      assert.match(html, /ייתכנו טעויות/, `${path}: educational solution disclaimer`);
    }
  }
});

test('published search output is current with the source files and its ownership manifest', async () => {
  assert.deepEqual(await checkSite(site, { root }), [], 'run node tools/seo/build.mjs after content changes');
  const manifest = JSON.parse(read('tools/seo/generated-files.json'));
  assert.ok(!Object.hasOwn(manifest.files, 'index.html'), 'generator must not own the hand-maintained homepage');
  for (const [path, hash] of Object.entries(manifest.files)) {
    const content = site.files.get(path);
    assert.ok(content !== undefined, `manifest has a stale generated path ${path}`);
    assert.equal(createHash('sha256').update(content).digest('hex'), hash, `${path}: manifest digest`);
  }
});

test('formula reading pages load the shared window and retain a no-script explanation', () => {
  let found = false;
  for (const [path, html] of htmlFiles) {
    const hasHelp = html.includes('<details class="formula-help">');
    assert.equal(html.includes('assets/formula-window.mjs'), hasHelp, path);
    if (!hasHelp) continue;
    found = true;
    assert.match(html, /<details class="formula-help"><summary><span class="tex-block">/);
    assert.ok(html.includes('class="formula-proof"'), path);
  }
  assert.ok(found);
});

test('static math retains TeX without a second copy of the visual formula on disk', () => {
  for(const [path, html] of htmlFiles) {
    if (!html.includes('<math ')) continue;
    assert.ok(html.includes('assets/reading-math.js'),path);
    assert.ok(html.includes('assets/katex/katex.min.js'),path);
    assert.equal((html.match(/<math /g)||[]).length,(html.match(/<annotation encoding="application\/x-tex">/g)||[]).length,path);
    assert.ok(!html.includes('class="katex-html"'),path);
  }
});

// Checks the content the site is built from: every lesson file exists, every
// question and concept points at a real place in its lesson, and every formula
// renders in KaTeX. Run with: node --test
import { test } from 'node:test';
import {commands as cadCommands} from '../assets/autocad.mjs';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const katex = createRequire(import.meta.url)('../assets/katex/katex.min.js');
const catalog = JSON.parse(read('content/catalog.json'));

// ids the app itself puts on the lesson page
const RESERVED_IDS = ['app', 'quiz', 'lesson-root', 'lesson-concepts', 'lesson-top', 'podcast', 'toc-sheet', 'toc-sheet-title',
  'search-input', 'search-panel', 'back-btn', 'home-btn'];

const decode = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const inlineTex = s => [...s.matchAll(/\\\(([\s\S]+?)\\\)/g)].map(m => m[1]);

function parseLesson(source) {
  const html = source.replace(/<!--[\s\S]*?-->/g, '');
  const quizMatch = html.match(/<script type="application\/json" id="quiz-data">([\s\S]*?)<\/script>/);
  return {
    ids: [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]),
    sections: [...html.matchAll(/<section id="([^"]+)" data-title="([^"]+)"/g)].map(m => ({ id: m[1], title: m[2] })),
    quiz: quizMatch ? JSON.parse(quizMatch[1]) : [],
    tex: [...html.matchAll(/<(span|div)\b[^>]*\bclass="(?:[^"]*\s)?tex(?:-block)?(?:\s[^"]*)?"[^>]*>([\s\S]*?)<\/\1>/g)].map(m => decode(m[2])),
    localLinks: [...html.matchAll(/href="#([^"/][^"]*)"/g)].map(m => m[1]),
    lessonLinks: [...html.matchAll(/href="#\/([^"]*)"/g)].map(m => m[1]),
    invisible: [...source.matchAll(/\p{Cf}/gu)].map(m => `U+${m[0].codePointAt(0).toString(16).toUpperCase().padStart(4, '0')} at ${m.index}`)
  };
}

const lessons = catalog.topics.flatMap(t => t.lessons.map(l => ({ t, l, key: `${t.id}/${l.n}` })));
const parsed = new Map(lessons.map(({ l, key }) => [key, parseLesson(read(l.file))]));

test('catalog: topics and lessons are complete', () => {
  const topicIds = new Set();
  for (const t of catalog.topics) {
    assert.match(t.id, /^[a-z0-9-]+$/, `topic id "${t.id}"`);
    assert.ok(!topicIds.has(t.id), `topic id "${t.id}" appears twice`);
    topicIds.add(t.id);
    assert.ok(t.title, `${t.id}: title`);
    const numbers = new Set();
    for (const l of t.lessons) {
      assert.ok(Number.isInteger(l.n) && !numbers.has(l.n), `${t.id}: lesson number ${l.n}`);
      numbers.add(l.n);
      assert.ok(l.title, `${t.id}/${l.n}: title`);
      // the date of the lesson, or null when the summary does not give it
      if (l.date !== null) assert.match(l.date, /^\d{4}-\d{2}-\d{2}$/, `${t.id}/${l.n}: date`);
      assert.ok(existsSync(new URL(l.file, root)), `${l.file} exists`);
      // a podcast is one file, or a list of parts: each a file or {"title", "file"}
      if (l.illustrations) {
        assert.equal(l.illustrations.length, l.audio.length);
        for (const name of l.illustrations) assert.ok(existsSync(new URL(`assets/podcast/${name}.mjs`, root)));
      }
      const parts = [].concat(l.audio || []);
      if (Array.isArray(l.audio)) assert.ok(parts.length > 0, `${t.id}/${l.n}: audio list is empty`);
      for (const p of parts) {
        const file = typeof p === 'string' ? p : p && p.file;
        assert.ok(file && existsSync(new URL(file, root)), `${t.id}/${l.n}: podcast ${file} exists`);
      }
    }
  }
});

test('lessons: unique ids, titled sections, links that land', () => {
  for (const [key, p] of parsed) {
    const seen = new Set();
    for (const id of p.ids) {
      assert.ok(!seen.has(id), `${key}: id "${id}" appears twice`);
      assert.ok(!RESERVED_IDS.includes(id), `${key}: id "${id}" is used by the app`);
      seen.add(id);
    }
    assert.ok(p.sections.length > 0, `${key}: has sections`);
    for (const link of p.localLinks) assert.ok(seen.has(link), `${key}: link #${link} has no target`);
  }
});

test('lessons: links to other lessons land, and no invisible direction marks', async () => {
  for (const [key, p] of parsed) {
    for (const link of p.lessonLinks) {
      if (link === '' || link === 'concepts') continue;
      if (link.startsWith('autocad/')) {
        assert.ok(cadCommands.some(c => 'autocad/' + c.id === link), key + ': unknown command ' + link);
        continue;
      }
      const [topicId, n, anchor] = link.split('/');
      const target = parsed.get(`${topicId}/${n}`);
      assert.ok(target, `${key}: link #/${link} goes to a lesson that does not exist`);
      const clip = /^podcast-(\d+)-(\d+)$/.exec(anchor);
      if (clip) {
        const lesson = lessons.find(row => row.key === topicId + '/' + n).l;
        const track = lesson.illustrations[Number(clip[1])-1];
        assert.ok(track && lesson.audio[Number(clip[1])-1], link);
        const module = await import('../assets/podcast/' + track + '.mjs');
        let chapters = module.chapters;
        if (track === 's26/lesson') {
          // Bank recordings resolve the guide from the existing exam card.
          const id = lesson.audio[Number(clip[1])-1].question;
          const [year,term,season,number] = id.split('-');
          const card = {querySelectorAll:()=>[],querySelector:()=>card};
          chapters = (await module.guide(card,+number,season,term,+year,id)).chapters;
        }
        assert.ok(chapters.some(([s]) => s === Number(clip[2])), link);
        continue;
      }
      if (anchor) assert.ok(target.ids.includes(anchor), `${key}: link #/${link} has no target`);
    }
    // right-to-left marks and the like are invisible in an editor and change how text is shown; <bdi> does that job
    assert.deepEqual(p.invisible, [], `${key}: invisible format characters`);
  }
});

test('interactive diagrams: initial states, layers and tap targets match their controls', () => {
  for (const { l, key } of lessons) {
    const html = read(l.file);
    const figures = html.matchAll(/<figure\b[^>]*\bdata-study-view="([^"]+)"[^>]*>([\s\S]*?)<\/figure>/g);
    for (const [, initial, figure] of figures) {
      const views = new Set();
      for (const [button, view] of figure.matchAll(/<button\b[^>]*\bdata-view="([^"]+)"[^>]*>/g)) {
        assert.ok(!views.has(view), `${key}: duplicate diagram button "${view}"`);
        assert.match(button, /\bdata-note="[^"]+"/, `${key}: missing explanation for "${view}"`);
        views.add(view);
      }
      assert.ok(views.size > 1 && views.has(initial), `${key}: invalid initial diagram view "${initial}"`);
      assert.match(figure, /class="study-status"[^>]*role="status"/, `${key}: missing diagram status`);
      for (const [, targets] of figure.matchAll(/\bdata-(?:layer|pick)="([^"]*)"/g)) {
        for (const target of targets.split(' ')) assert.ok(views.has(target), `${key}: unknown diagram view "${target}"`);
      }
    }
  }
});

test('questions: yes or no, with an explanation and a place in the lesson', () => {
  for (const [key, p] of parsed) {
    assert.ok(p.quiz.length > 0, `${key}: has questions`);
    const ids = new Set(p.ids);
    p.quiz.forEach((q, i) => {
      const at = `${key} question ${i + 1}`;
      assert.ok(typeof q.q === 'string' && q.q.trim(), `${at}: text`);
      assert.equal(typeof q.a, 'boolean', `${at}: answer is true (yes) or false (no)`);
      assert.ok(typeof q.explain === 'string' && q.explain.trim(), `${at}: explanation`);
      assert.ok(ids.has(q.ref), `${at}: ref "${q.ref}" exists in the lesson`);
    });
  }
});

test('concepts: unique terms that point to a real place', () => {
  const terms = new Set();
  for (const c of catalog.concepts) {
    assert.ok(!terms.has(c.term), `concept "${c.term}" appears twice`);
    terms.add(c.term);
    assert.ok(c.def && c.def.trim(), `${c.term}: definition`);
    assert.ok(!/\p{Cf}/u.test(JSON.stringify(c)), `${c.term}: invisible format characters`);
    assert.ok(Array.isArray(c.aliases), `${c.term}: aliases is a list`);
    const places = Array.isArray(c.where) ? c.where : [c.where];
    assert.ok(places.length > 0, `${c.term}: has a place`);
    const lessonsSeen = new Set();
    for (const where of places) {
      const [topicId, n, anchor] = where.split('/');
      const key = `${topicId}/${n}`;
      assert.ok(!lessonsSeen.has(key), `${c.term}: two places in ${key}`);
      lessonsSeen.add(key);
      const p = parsed.get(key);
      assert.ok(p, `${c.term}: lesson ${key} exists`);
      assert.ok(p.ids.includes(anchor), `${c.term}: "${anchor}" exists in ${key}`);
    }
  }
});

// drawings are drawn anew as SVG; only technical drawing may fall back on a picture cut from its summary (CLAUDE.md)
const TOPICS_WITH_PICTURES = ['technical-drawing'];

test('pictures: only where allowed, and each one exists, is described, sized and light enough', () => {
  for (const { t, l, key } of lessons) {
    const html = read(l.file).replace(/<!--[\s\S]*?-->/g, '');
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      const attr = name => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];
      const src = attr('src');
      assert.ok(src, `${key}: <img> without src`);
      // Original 3D ruler shared with the recording, not a scan of course material.
      const ruler = key === 'power-systems/9' && src === 'img/lesson-09/ruler.webp';
      assert.ok(ruler || TOPICS_WITH_PICTURES.includes(t.id), `${key}: draw course diagrams as SVG`);
      const file = new URL(src, new URL(l.file, root));
      assert.ok(existsSync(file), `${key}: ${src} exists`);
      assert.ok((attr('alt') || '').trim(), `${key}: ${src} has an alt text that says what it shows`);
      assert.ok(attr('width') && attr('height'), `${key}: ${src} has width and height`);
      assert.equal(attr('loading'), 'lazy', `${key}: ${src} loads lazily`);
      assert.ok(statSync(file).size <= 400 * 1024, `${key}: ${src} is at most 400 KB`);
    }
  }
});

test('formulas: every piece of TeX renders', () => {
  const all = [];
  for (const [key, p] of parsed) {
    p.tex.forEach(t => all.push([key, t]));
    p.quiz.forEach((q, i) => [...inlineTex(q.q), ...inlineTex(q.explain)].forEach(t => all.push([`${key} question ${i + 1}`, t])));
  }
  catalog.concepts.forEach(c => inlineTex(c.def).forEach(t => all.push([`concept ${c.term}`, t])));
  assert.ok(all.length > 0);
  for (const [where, t] of all) {
    assert.doesNotThrow(() => katex.renderToString(t, { throwOnError: true }), `${where}: ${t}`);
  }
});

test('each numbered action in AutoCAD lesson 3 has its own illustrated instruction', () => {
  const html = read('content/technical-drawing/lesson-03.html');
  const lists = [...html.matchAll(/<ol class="cad-steps">([\s\S]*?)<\/ol>/g)];
  assert.ok(lists.length > 0);
  for (const list of lists) {
    const steps = [...list[1].matchAll(/<li>([\s\S]*?)<\/li>/g)];
    assert.ok(steps.length > 0);
    for (const [, step] of steps) {
      const title = step.match(/<strong class="cad-action">([^<]+)<\/strong>/)?.[1];
      assert.ok(title, 'the step names the action');
      assert.match(step, /<figure\b[^>]*>[\s\S]*?<svg\b[^>]*aria-label="[^"]+"/, title);
      assert.match(step, /<figcaption>|class="study-status"/, title);
    }
  }
});

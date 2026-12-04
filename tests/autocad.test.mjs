import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { commands, groups } from '../assets/autocad.mjs';
import { commandIds, recording } from '../assets/apartment-sim/commands.mjs';

const lessonIds = n => new Set([...readFileSync(`content/technical-drawing/lesson-0${n}.html`, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));

test('commands folder: every command is complete, grouped and has its own recording', () => {
  const ids = commands.map(c => c.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate command id');
  assert.deepEqual([...ids].sort(), [...commandIds].sort(), 'each page has a recording and each recording a page');
  for (const c of commands) {
    assert.ok(groups.some(g => g.id === c.group), `${c.id}: unknown group`);
    for (const key of ['name', 'he', 'icon', 'keys', 'path', 'does', 'practice']) assert.ok(c[key], `${c.id}: missing ${key}`);
    assert.ok(c.steps.length && c.steps.every(([, answer]) => answer), `${c.id}: steps`);
    assert.ok(c.tips.length && c.trouble.length && c.lessons.length, `${c.id}: tips, problems and lessons`);
  }
});

test('commands folder: links to lessons land on a real place', () => {
  const places = {1: lessonIds(1), 2: lessonIds(2), 3: lessonIds(3)};
  for (const c of commands) {
    for (const [href] of c.lessons) {
      const [topic, n, id] = href.split('/');
      assert.equal(topic, 'technical-drawing', href);
      assert.ok(places[n]?.has(id), `${c.id}: no place ${href}`);
    }
  }
});

test('command recordings: the button of the command, then its prompts, ending at an idle command line', () => {
  for (const id of commandIds) {
    const {frames, chapters, info} = recording(id);
    const page = commands.find(c => c.id === id);
    assert.equal(chapters.length, 1);
    assert.ok(frames.length >= 5 && frames.length <= 16, `${id}: ${frames.length} steps`);
    assert.ok(frames.every(f => f.title && f.detail && Array.isArray(f.scene) && f.camera.length === 4), `${id}: incomplete step`);
    const button = frames.find(f => f.target === 'tool');
    assert.equal(button?.tool, page.name, `${id}: the recording presses its own button`);
    assert.equal(frames.at(-1).prompt, 'Command:', `${id}: the command ends`);
    assert.ok(info.name.startsWith(page.name));
  }
  assert.equal(recording('nothing'), null);
});

test('commands folder: no invisible direction marks', () => {
  for (const file of ['assets/autocad.mjs', 'assets/apartment-sim/commands.mjs', 'assets/apartment-sim/recording.mjs']) {
    assert.ok(!/[‎‏‪-‮⁦-⁩]/.test(readFileSync(file, 'utf8')), file);
  }
});

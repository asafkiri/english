import test from 'node:test';
import assert from 'node:assert/strict';
import {locate, timeline} from '../assets/podcast/player.mjs';
import {guide} from '../assets/podcast/s26/lesson.mjs';

test('Lesson 6 holds contact voltage until the speaker traces the path between the hands', async () => {
  const track = await timeline('theory06');
  for (const [second, expected] of [
    [771, /שתי מתכות/],
    [780, /הפרש מתח בין שתי נקודות המגע/],
    [787, /הפרש מתח בין שתי נקודות המגע/],
    [789, /דרך אפשרית לזרם בין הידיים/],
    [793, /I \[A\]/],
    [801, /I \[A\]/],
    [804, /דרך אפשרית לזרם בין הידיים/],
    [782, /הפרש מתח בין שתי נקודות המגע/]
  ]) {
    const [start, kind, key] = track.cues[locate(track.cues, second)];
    assert.match(track.commonScene(kind, key, second - start), expected);
  }
});

test('Summer 2022 B Q6 section tabs and scan highlights change on the spoken transitions', async () => {
  const card = {querySelectorAll: () => [], querySelector: () => ({querySelectorAll: () => []})};
  const track = await guide(card, 6, 'b', 'summer', 2022, '2022-summer-b-6');
  for (const [time, section, key] of [
    [802.7, 'א׳', 'metal'], [804, 'ב׳', 'b'],
    [1181, 'ג׳', 'return'], [1183.3, 'ד׳', 'd'],
    [803, 'א׳', 'metal']
  ]) {
    assert.equal(track.sections[locate(track.sections, time)][1], section);
    assert.equal(track.cues[locate(track.cues, time)][2], key);
  }
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dynamicInputExample as example, coordinateGuideMarkup} from '../assets/apartment-sim/dynamic-input-example.mjs';

test('the coordinate example measures the same entered pair from two different origins', () => {
  assert.deepEqual(example.absolute, example.entered);
  assert.deepEqual(example.relative, example.start.map((coordinate, i) => coordinate + example.entered[i]));
  assert.notDeepEqual(example.relative, example.absolute);
  assert.notDeepEqual(example.start, [0, 0], 'an origin start would hide the distinction');
  const [cx, cy, width, height] = example.camera;
  for (const [x, y] of [[0, 0], example.start, example.absolute, example.relative]) {
    assert.ok(x > cx - width / 2 && x < cx + width / 2);
    assert.ok(y > cy - height / 2 && y < cy + height / 2);
  }
  assert.equal(coordinateGuideMarkup(undefined), '', 'other recordings receive no coordinate overlay');
});

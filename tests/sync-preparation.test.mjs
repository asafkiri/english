import test from 'node:test';
import assert from 'node:assert/strict';
import {locate} from '../assets/podcast/player.mjs';
import * as tap from '../assets/podcast/s25b/tap.mjs';
import * as line from '../assets/podcast/s26/line-t-summer-a.mjs';

for (const [name,track,points] of [
  ['2025 summer B Q5',tap,[[190,'voltages'],[220,'loaded'],[245,'loaded'],[247,'a'],[338,'q'],[342,'rt'],[474,'primary'],[480,'turns'],[632.5,'loadFactor'],[690,'xs'],[743,'ik'],[750,'rating']]],
  ['2026 summer A Q4',line,[[152,'assumptions'],[160,'direction'],[173,'direction'],[175,'ask-a'],[185,'t-model'],[515,'load-current'],[525,'right-drop'],[655,'cancellation'],[660,'left-drop'],[863,'drop-vector'],[890,'source-vector'],[1082,'loss'],[1090,'alternative']]]
]) {
  test(name + ' · keep the preparation onscreen until the question is read', () => {
    for (const [time,phase] of points.concat([...points].reverse()))
      assert.equal(track.rows[locate(track.rows,time)][1],phase,time+' s');
  });
}

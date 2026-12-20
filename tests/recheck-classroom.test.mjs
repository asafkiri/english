import {test} from 'node:test';
import assert from 'node:assert/strict';
import {frame, locate, timeline} from '../assets/podcast/player.mjs';

const factor = await timeline('factorreview');
const protection = await timeline('insulation');
const at = (track, time) => track.cues[locate(track.cues, time)];
const visual = (track, time, elapsed = 60) => {
  const [, kind, phase] = at(track, time);
  return frame(track, kind, phase, elapsed);
};

test('פריקת קבל · נוסחה ובידוד לפני המרות היחידות', () => {
  for (const elapsed of [0, 2, 60]) {
    for (const time of [367, 374, 384, 393.9]) {
      const art = visual(factor, time, elapsed);
      assert.match(art, /זמן בדקות/);
      assert.doesNotMatch(art, />300<|300 s|62500/);
    }
    assert.match(visual(factor, 396, elapsed), />300</);
  }
  for (const [time, key] of [[374,'ends'],[385,'resistor'],[389,'isolate'],[395,'time'],[399,'ohm']]) {
    assert.equal(at(factor, time)[5], 'bank:2019:' + key);
  }
});

test('היחס והתיקון נראים בזמן ההקראה, לפני התוצאה ולפני ההמרה למיקרופאראד', () => {
  // Exercise non-monotone seeks and the reduced-motion frame.
  for (const time of [420, 406.5, 402, 408.9, 416, 410]) {
    const [, , , title, body, source] = at(factor, time);
    const art = visual(factor, time);
    if (time < 414) {
      assert.equal(source, 'bank:2019:cap:0');
      assert.match(art, /50 V \/ 566 V/);
      assert.doesNotMatch(art, /1978/);
      if (time < 409) {
        assert.match(title, /תיקון להקלטה/);
        assert.match(body, /50 וולט.*566 וולט/);
      }
    } else if (time < 419) {
      assert.equal(source, 'bank:2019:micro:0');
      assert.match(art, /1\.97810 mF/);
      assert.doesNotMatch(art, /μF/);
    } else {
      assert.equal(source, 'bank:2019:micro');
      assert.match(art, /1978\.10 μF/);
    }
  }
});

test('משולש הפיצוי חושף כל זווית עם חילוצה במחשבון', () => {
  for (const elapsed of [0, 3, 60]) {
    assert.doesNotMatch(visual(factor, 535, elapsed), /298\.29/);
    for (const time of [550, 570, 581.9]) {
      const art = visual(factor, time, elapsed);
      assert.match(art, /cos φ₁ = 0.78/);
      assert.match(art, /cos φ₂ = 0.92/);
      assert.doesNotMatch(art, /38\.74°|23\.07°/);
    }
    assert.match(visual(factor, 583, elapsed), /38\.74°/);
    assert.doesNotMatch(visual(factor, 583, elapsed), /23\.07°/);
    assert.match(visual(factor, 587, elapsed), /23\.07°/);
  }
  assert.equal(at(factor, 583)[5], 'bank:2019:initial:0');
  assert.equal(at(factor, 587)[5], 'bank:2019:target:0');
});

test('זרם המפעל ודרגת המפסק מוצגים בנפרד ובסדר ההקראה', () => {
  for (const elapsed of [0, 1, 60]) {
    assert.doesNotMatch(visual(factor, 1224, elapsed), /400 A/);
    assert.match(visual(factor, 1227, elapsed), /400 A/);
    assert.match(visual(factor, 1236, elapsed), /S₁ = \?/);
    assert.match(visual(factor, 1243, elapsed), /307\.69 kVA/);
    for (const time of [1236, 1242, 1246]) {
      assert.doesNotMatch(visual(factor, time, elapsed), /444\.12 A|500 A/);
    }
    for (const time of [1248, 1256, 1269]) {
      assert.match(visual(factor, time, elapsed), /444\.12 A/);
      assert.doesNotMatch(visual(factor, time, elapsed), /500 A/);
    }
    assert.match(visual(factor, 1271, elapsed), /500 A/);
  }
});

test('סלקטיביות · קפיצה לפרק, זליגה, השהיה, ניתוק מקומי ודירוגים', () => {
  const menu = protection.chapters.find(([, title]) => title.includes('סלקטיביות'));
  assert.equal(menu[0], 676.7);
  for (const [time, phase] of [[673,'fb'],[menu[0]-0.000002,'ready'],[677,'ready'],[684,'fault'],[697,'main'],[707,'off'],[715,'upstream'],[719,'ratings']]) {
    assert.equal(at(protection, time)[2], phase);
  }
  const tower = time => visual(protection, time);
  assert.doesNotMatch(tower(677), /300 mA|30 mA/);
  assert.match(tower(686), /קומה 3/);
  assert.notEqual(tower(683), tower(686));
  assert.notEqual(tower(686), tower(697));
  assert.match(tower(707), /המפסק הראשי נשאר מחובר/);
  assert.doesNotMatch(tower(711), /300 mA|30 mA/);
  assert.match(tower(716), /300 mA/);
  assert.doesNotMatch(tower(716), /30 mA/);
  assert.match(tower(718), /30 mA/);
});

test('לולאת התקלה · ההבהרה מוצגת בזמן שנאמר זרם דרך האדם', () => {
  assert.doesNotMatch(at(protection, 768)[5], /2\.3/);
  for (const time of [773, 778, 771, 775.5]) {
    const [, kind, phase, title, body, formula] = at(protection, time);
    assert.deepEqual([kind,phase], ['earth','tt']);
    assert.match(title, /תיקון להקלטה.*זרם התקלה בלולאה/);
    assert.match(body, /2\.3 אמפר.*גוף אדם.*מתח המגע/);
    assert.match(formula, /230.*100.*2\.3/);
  }
  assert.match(at(protection, 781)[5], /2\.3.*16/);
});

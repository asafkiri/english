import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { explanations, lookup } from '../assets/number-sources.mjs';

test('the same number can have different sources at different steps', () => {
  assert.equal(lookup('0.5',0,{sourceEarth:true}), 'sourceEarth');
  assert.equal(lookup('0.5',0), 'earth');
  assert.equal(lookup('5',0), 'limit');
  assert.equal(lookup('230.94',1), 'phase');
  assert.equal(lookup('230.94',3), 'openA');
  assert.equal(lookup('0',1,{degree:true}), 'angles');
  assert.equal(lookup('0',4), 'openB');
  assert.equal(lookup('3',1,{root:true}), 'root');
  assert.equal(lookup('3',1), undefined);
  assert.equal(lookup('11.1296',1), 'i1');
  assert.equal(lookup('11.1296',2), 'conj1');
  assert.equal(lookup('0.75',1), 'z1');
  assert.equal(lookup('0.596',-1), 'pf');
});

for (const reform of [false,true]) {
  const paper = reform ? 'spring-a-reform' : 'spring-a';
  test(paper+' Q5 retains its original scan, precision and complete links to prior steps', () => {
    const questions = JSON.parse(readFileSync(new URL('../content/exams/2025/'+paper+'.json',import.meta.url)));
    const question = questions.find(q=>q.number===5);
    assert.deepEqual(question.original,[{page:6,width:1679,height:reform?1597:1658}]);
    const cards = explanations(reform);
    for (const card of Object.values(cards)) {
      assert.ok(card.label && card.why && card.source);
      for (const link of card.links) assert.ok(cards[link],link);
    }
    for (const value of [reform?'24.2115':'24.211',reform?'32.6145':'32.615','40.619']) {
      assert.ok(question.solution.includes(value));
      assert.ok(cards.total.lines.some(line=>line.includes(value)));
    }
    assert.deepEqual(cards.pf.links,['p','total']);
    assert.deepEqual(cards.total.links,['p','q']);
    assert.ok(cards.s1.links.includes('conj1'));
    assert.deepEqual(cards.conj1.links,['i1']);
    assert.ok(cards.i1.links.includes('z1'));
    assert.equal(cards.z1.crop,'z1');
    assert.equal(Boolean(cards.shift),reform);
    assert.equal((Math.hypot(24.2115265143,32.6145017651)).toFixed(3),'40.619');
  });
}

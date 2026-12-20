import test from 'node:test';
import assert from 'node:assert/strict';
import * as q4 from '../assets/podcast/r25b/q4.mjs';
import * as q5 from '../assets/podcast/r25b/q5.mjs';
import * as q7 from '../assets/podcast/r25b/q7.mjs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';

// Follow audio.currentTime through the same cue boundaries used by the player.
// Check captions and formulas as well as the illustration for early answers.
function at(track,time){
 const [start,id,title,caption,math]=track.rows.findLast(r=>r[0]<=time);
 const image=track.draw(id,time-start,['paper.webp']);
 return {id,image,content:[title,caption,math,image].join(' ')};
}
test('Spring B reform 4 · the two feeds and DEG reminder precede section A',()=>{
 for(const time of [0,9,124,136,312,337]){
  assert.doesNotMatch(at(q4,time).content,/438\.5|146\.17/);
 }
 assert.match(at(q4,5).image,/קו 2/);
 assert.match(at(q4,124).image,/I₁ \+ I₂/);
 assert.match(at(q4,136).image,/DEG/);
 assert.equal(at(q4,143).id,'settings');
 assert.equal(at(q4,145).id,'a');
 assert.match(bookletStep('2025-spring-b-reform-4','ib').tex,/cos/);
 assert.match(at(q4,339).image,/438\.50 A/);
 assert.doesNotMatch(at(q4,425).image,/146\.17/);
 assert.doesNotMatch(at(q4,465).image,/446\.88/);
 for(const name of ['method','limits','three']){
  const row=q4.rows.find(r=>r[1]===name);
  assert.doesNotMatch(row[4],/method|protect|parallel/);
  assert.ok(row[5].detail);
 }
});
test('Spring B reform 5 · separate symbolic compensation and the two frequency results',()=>{
 for(const time of [832,852,865,871,890,898]){
  assert.doesNotMatch(at(q5,time).content,/31\.61|28\.83/);
 }
 assert.match(at(q5,832).image,/פיצוי מקומי/);
 assert.match(at(q5,900).image,/31\.61 kvar/);
 assert.doesNotMatch(at(q5,911).content,/28\.83|31\.61/);
 assert.match(at(q5,918).image,/28\.83 kvar/);
 assert.match(at(q5,929).image,/\( tan φ₁ − tan φ₂ \)/);
});
test('Spring B reform 7 · CT locations, rated ratio, theoretical limit and rounded resistor',()=>{
 for(const time of [41,65,141,879,902,911]){
  assert.doesNotMatch(at(q7,time).content,/4(?:\.00)? A|3\.99 A|400 × 5/);
 }
 assert.match(at(q7,68).image,/זרם מופע/);
 assert.match(at(q7,71).image,/זרם בנגד ההארקה/);
 assert.doesNotMatch(at(q7,419).image,/262\.43|801\.88/);
 assert.doesNotMatch(at(q7,480).image,/801\.88/);
 assert.match(at(q7,904).image,/500 ÷ 5 = 100/);
 assert.match(at(q7,916).image,/4\.00 A/);
 assert.doesNotMatch(at(q7,923).image,/4\.00 A/);
 assert.match(at(q7,926).image,/3\.99 A/);
});

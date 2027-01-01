import test from 'node:test';
import assert from 'node:assert/strict';
import * as network from '../assets/podcast/r25a/q3.mjs';
import * as field from '../assets/podcast/r25a/q8.mjs';
import {locate} from '../assets/podcast/player.mjs';

function scene(track,seconds){
 const row=track.rows[locate(track.rows,seconds)];
 return {id:row[1],svg:track.draw(row[1],60,['scan.webp'])};
}

test('97162 spring 2025 A Q3 tracks the recording through data, phasors and capacitor keys',()=>{
 for(const [time,id] of [
   [118,'lengths'],[153,'a'],[169,'current'],[172,'activePower'],[228,'ibKeys'],[248,'icSub'],
   [294,'local'],[311,'sumKeys'],[326,'tan'],[343,'mag'],[345,'theta'],[362,'b'],[396,'full'],
   [439,'totalDrop'],[460,'isolate'],[478,'capKeys'],[487,'capI'],[509,'capVA'],[512,'capResult'],
   [523.8,'capcheck'],[536,'c'],[561,'norm'],[568,'heat'],[609.4,'power'],[612,'powerKW'],
   [629,'genIsolation'],[649,'genab'],[666,'genwhy'],[700,'genA'],[705,'genR'],[720,'genv'],
   [726,'genround'],[735,'e'],[756,'tester'],[776,'panel'],[800,'capQuestion'],[835,'endLoss'],[849.6,'end']
 ]){
   assert.equal(scene(network,time).id,id,'audio second '+time);
 }
 assert.doesNotMatch(scene(network,478).svg,/46\.316/);
 assert.match(scene(network,523.8).svg,/46\.3164/);
 assert.doesNotMatch(scene(network,507).svg,/32,088/);
 assert.match(scene(network,509).svg,/32,088\.96 var/);
 assert.doesNotMatch(scene(network,509).svg,/32\.09 kvar/);
 assert.match(scene(network,512).svg,/32\.09 kvar/);
 assert.doesNotMatch(scene(network,320).svg,/196\.04/);
});

test('97162 spring 2025 A Q8 separates the vertical ray, oblique beam and single lamp',()=>{
 const center=scene(field,246).svg;
 assert.match(center,/α = 0°/);
 assert.doesNotMatch(center,/57\.757|tan α|6\.31 m/);
 assert.match(scene(field,405).svg,/57\.757°/);
 assert.doesNotMatch(scene(field,405).svg,/12\.1[57]/);
 const h=Math.sqrt((4*5000)/(2*Math.PI*80));
 const edge=80*Math.cos(Math.atan2(10,h))**3;
 assert.equal(edge.toFixed(2),'12.15');
 assert.doesNotMatch(scene(field,434.3).svg,/12\.15/);
 assert.ok(scene(field,434.31).svg.includes(edge.toFixed(2)+' lx'));
 assert.ok(scene(field,452).svg.includes(edge.toFixed(2)+' lx'));
 assert.equal(scene(field,455).id,'once');
 assert.equal(scene(field,465).id,'c');
 assert.match(scene(field,517).svg,/\? W/);
 assert.match(scene(field,519).svg,/50 W/);
 assert.doesNotMatch(scene(field,538).svg,/200 W/);
 assert.match(scene(field,539).svg,/200 W/);
});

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
 for(const [time,id] of [[118,'lengths'],[153,'a'],[172,'current'],[228,'ibKeys'],[248,'ic'],[294,'local'],[311,'sumKeys'],[326,'components'],[345,'mag'],[362,'b'],[396,'full'],[439,'before'],[472,'capKeys'],[490,'calc'],[513,'units'],[536,'c'],[629,'d'],[735,'e']]){
   assert.equal(scene(network,time).id,id,'audio second '+time);
 }
 assert.doesNotMatch(scene(network,472).svg,/46\.316/);
 assert.match(scene(network,490).svg,/46\.3164 A/);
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
 assert.ok(scene(field,455).svg.includes(edge.toFixed(2)+' lx'));
 assert.equal(scene(field,476).id,'noRepeat');
 assert.equal(scene(field,483).id,'c');
});

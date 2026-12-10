import test from 'node:test';
import assert from 'node:assert/strict';
import {springA22} from '../assets/concepts-spring-a-2022.mjs';
import {springB22} from '../assets/concepts-spring-b-2022.mjs';
import {summerA22} from '../assets/concepts-summer-a-2022.mjs';
import {summerB22} from '../assets/concepts-summer-b-2022.mjs';

test('2022 comparison diagrams use the correct quantities and signs',()=>{
  function check(map,key,label,...numbers){
    const states=map.get('2022-'+key).flatMap(i=>i.states).filter(s=>s.label===label);
    assert.equal(states.length,1,label);
    for(const number of numbers)assert.ok(states[0].art.includes(number.replace('-','−')),number);
  }
  check(springA22,'spring-a-4','מי מקבל יותר?',(17500/211).toFixed(2),(3600/211).toFixed(2));
  check(springB22,'spring-b-4','כמה חום נחסך?',(100*(144.32/195.26)**2).toFixed(1));
  check(summerA22,'summer-a-8','דרך נוספת לחישוב',(250/(400/Math.sqrt(3)-50)).toFixed(3));
  check(summerB22,'summer-b-6','מול יעד של 400 וולט',...[23.1,22.55].map(tap=>(400*23.07266/tap-8.87).toFixed(2)));
});

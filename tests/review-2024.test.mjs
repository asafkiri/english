import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {withConcepts} from '../assets/exam-concepts.mjs';
import {springA24} from '../assets/concepts-spring-a-2024.mjs';
import {springB24} from '../assets/concepts-spring-b-2024.mjs';
import {summerA24} from '../assets/concepts-summer-a-2024.mjs';
import {summerAReform24} from '../assets/concepts-summer-a-reform-2024.mjs';
import {summerB24} from '../assets/concepts-summer-b-2024.mjs';
import {summerBReform24} from '../assets/concepts-summer-b-reform-2024.mjs';

const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const papers={'spring-a':springA24,'spring-b':springB24,'summer-a':summerA24,
 'summer-a-reform':summerAReform24,'summer-b':summerB24,'summer-b-reform':summerBReform24};
const items=(p,n)=>papers[p].get('2024-'+p+'-'+n);
const panel=(p,n,title)=>items(p,n).find(x=>x.title.includes(title)).states.map(s=>s.art).join('');

test('each 2024 help has its own preceding button location, including when a paper is imported twice',async()=>{
 let total=0;
 for(const [p,map] of Object.entries(papers)){
  const sizes=[...map.values()].map(a=>a.length);
  await import('../assets/concepts-'+p+'-2024.mjs?secondReader');
  assert.deepEqual([...map.values()].map(a=>a.length),sizes,p);
  for(const q of JSON.parse(read('content/exams/2024/'+p+'.json'))){
   const id='2024-'+p+'-'+q.number;
   const html=withConcepts(q.solution,id);
   // The dialog looks for its slot in previousElementSibling. Two links in
   // one paragraph leave the second disclosure without a working button.
   const anchors=html.match(/<i class="concept-slot"><\/i>(?:(?!<i class="concept-slot">|<\/(?:p|h4)>)[\s\S])*<\/(?:p|h4)><details class="concept-help">/g)||[];
   assert.equal(anchors.length,map.get(id).length,id);
   assert.doesNotMatch(html,/<\/details><details class="concept-help">/,id);
   total++;
  }
 }
 assert.equal(total,54);
});

test('time, frequency and phase give distinct signed instantaneous currents',()=>{
 for(const [p,n,f,ms,beta,tau,rms] of [
  ['spring-a',8,60,15,-38.46944,5.313159,6.21899],
  ['spring-b',8,50,12,-166.0744,5.76009,6.27285],
  ['summer-b-reform',4,50,10,-25.341,5.58987,6.69325]]){
  const art=panel(p,n,n===8?'מאלפיות שנייה':'אחרי חצי מחזור');
  const degrees=360*f*ms/1000;
  const sin=a=>Math.sin(a*Math.PI/180);
  const i=Math.SQRT2*rms*(sin(degrees+beta)-sin(beta)*Math.exp(-ms/tau));
  assert.ok(art.includes(degrees+'°'));
  assert.ok(art.includes(i.toFixed(3).replace('-','−')+' kA'));
  assert.doesNotMatch(art,/\d\.\d{10,}°/);
 }
});

test('reactor root includes the motor and the original reactance',()=>{
 const art=panel('summer-a-reform',7,'SOLVE');
 const R=.10276,E=2.286307,J=1.045408,target=3.57402;
 for(const X of [-.487344,.896586]){
  const d=R*R+X*X;
  assert.ok(Math.abs(Math.hypot(E*R/d,-E*X/d-J)-target)<0.00001);
  assert.ok(art.includes(String(X).replace('-','−')));
 }
 assert.ok(art.includes(((.896586-.358069)*1000/(2*Math.PI*50)).toFixed(3)+' mH'));
});

test('mobile light offsets use the wall and the target of each specific paper',()=>{
 for(const [p,I,E,wall] of [['summer-a',4500,361.80179,10.5],['summer-a-reform',5500,505.0736,12.5]]){
  const h=2.5,r=Math.sqrt((I*h/E)**(2/3)-h*h);
  assert.ok(panel(p,9,'ביחס לקיר').includes((wall-r).toFixed(2)+' m'));
 }
});

test('capacitor limits, heating hours and transformer payback follow their units',()=>{
 for(const [p,n,C,V] of [['spring-b',4,174.763,230],['summer-a',6,60.887,400],['summer-a-reform',6,38.7814,400]]){
  const R=60/(C*1e-6*Math.log(Math.SQRT2*V/50));
  assert.ok(panel(p,n,'הלוגריתם').includes((R/1000).toFixed(1)+' kΩ'));
 }
 const art=panel('summer-b',5,'שש שעות');
 for(const power of [1,2]){
  const hours=[[550,6],[2200,10],[1460,2],[1020,6]].reduce((s,[P,t])=>s+t*(P/2200)**power,0)*365;
  assert.ok(art.includes(hours.toLocaleString('en-US',{maximumFractionDigits:2})));
 }
 const beta=828.95952/(.93*1250);
 const annual=(2.94-1.5+beta**2*(13.4-11))*8760*.55;
 const costs=panel('summer-b-reform',6,'הפרש המחיר');
 assert.ok(costs.includes((12*11000/annual).toFixed(1)));
 assert.ok(costs.includes(Math.round(20*annual-11000).toLocaleString('en-US')));
});

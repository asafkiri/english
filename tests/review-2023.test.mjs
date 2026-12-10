import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const names=['spring-a','spring-b','summer-a','summer-b'];
const load=async (p,suffix='')=>Object.values(await import('../assets/concepts-'+p+'-2023.mjs'+suffix))[0];
const maps=new Map(await Promise.all(names.map(async p=>[p,await load(p)])));
const questions=p=>JSON.parse(readFileSync(new URL('../content/exams/2023/'+p+'.json',import.meta.url)));
const panels=(p,n,part)=>maps.get(p).get('2023-'+p+'-'+n).find(i=>i.title.includes(part)).states.map(s=>s.art).join('');
const signed=(x,n)=>x.toFixed(n).replace('-','−');

test('2023 readers have separate maps and one usable button location for every disclosure',async()=>{
 for(const p of names){
  const other=await load(p,'?anotherReader');
  assert.deepEqual(other,maps.get(p));
  for(const q of questions(p)){
   const id='2023-'+p+'-'+q.number,items=other.get(id);
   const html=withConcepts(q.solution,id);
   // A second disclosure beside the first has no slot in its preceding paragraph.
   const blocks=html.match(/<(?:p|h4)>(?:(?!<\/(?:p|h4)>)[\s\S])*?<\/(?:p|h4)><details class="concept-help">/g)||[];
   assert.equal(blocks.length,items.length,id);
   for(const block of blocks)assert.equal(block.split('class="concept-slot"').length,2,id);
  }
 }
});

test('summer Q7 uses the signed sum, including the distinct initial voltage angle in each paper',()=>{
 for(const [p,rms,phi,initial,t,tau] of [
  ['summer-a',48.56411,89.92758,0,.015,2.51838],
  ['summer-b',59.74553,89.535529,90,.01,.392649]]){
  const art=panels(p,7,'כמה תורם כל רכיב');
  const beta=(initial-phi)*Math.PI/180;
  const ac=Math.SQRT2*rms*Math.sin(2*Math.PI*50*t+beta);
  const dc=-Math.SQRT2*rms*Math.sin(beta)*Math.exp(-t/tau);
  for(const v of [ac,dc,ac+dc])assert.ok(art.includes(signed(v,4)),p);
  assert.ok(art.includes((360*50*t)+'°'));
 }
});

test('the measuring ring and the fault have different currents with a resistor and a coil',()=>{
 const art=panels('spring-b',6,'הטבעת מראה יותר');
 const u=24000/Math.sqrt(3),omega=100*Math.PI;
 const r=u/35,c=3*omega*(20*7.5e-9+55*.18e-6)*u,l=u/(omega*.4);
 for(const [v,n] of [[r,2],[c,3],[l,3],[Math.hypot(r,c),2],[c-l,2]])assert.ok(art.includes(v.toFixed(n)));
});

test('ring balances active and reactive flows separately and retains the open-switch limit as a comparison',()=>{
 const art=panels('spring-a',5,'סימני ההספק');
 assert.ok(art.includes((38.8643+1.0221).toFixed(4)));
 assert.ok(art.includes('21.9544 − 6.9544 = 15'));
 assert.ok(art.includes('M34 59L167 59') && art.includes('M167 59L34 59'));
 const drop=panels('summer-b',3,'שלושה אחוזים');
 assert.ok(drop.includes(3300*.03+' V'));
 assert.ok(drop.includes('3,173.71 V'));
});

test('train round trip, both current components in CD and compound growth use their own bases',()=>{
 const trip=panels('summer-a',2,'שמונת המקטעים');
 const avg=160**2*.02*2*(7.5/2)/1000;
 assert.ok(trip.includes((avg*60/30).toFixed(2)+' kWh'));
 const heat=panels('summer-a',3,'מפספסים'),R=70/(58*16);
 for(const i of [30.5978,12.0494,Math.hypot(30.5978,12.0494)])assert.ok(heat.includes((R*i*i).toFixed(2)+' W'));
 const growth=panels('summer-b',2,'מקדם הגידול'),g=1.08**6;
 const s=Math.hypot(39.6+g*605.72,19.35341+g*199.09054);
 assert.ok(growth.includes(s.toLocaleString('en-US',{maximumFractionDigits:2})+' kVA'));
});

test('three lamps bracket 45 lux and the full spacing verifies the equality before rounding',()=>{
 const art=panels('summer-b',8,'משני הצדדים');
 const lux=L=>[.5,.5,1.5].reduce((s,k)=>s+900000/(100+(k*L)**2)**2,0);
 assert.ok(lux(20.19)>45 && lux(20.20)<45);
 for(const L of [20.19,20.20])assert.ok(art.includes(lux(L).toFixed(3)+' lx'));
 const L=Number(art.match(/L ≈ ([\d.]+) m/)[1]);
 assert.ok(Math.abs(lux(L)-45)<1e-6);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const src=readFileSync(new URL('../assets/podcast/spring26-network.mjs',import.meta.url),'utf8');
const {starts,script,diagram}=runInNewContext(src.slice(src.indexOf('const sections='),src.indexOf('function mark('))+';({starts,script,diagram})');
const network={rows:starts.map((s,i)=>[s,...script[i]]),sizes:[],draw:(id,t)=>diagram(id,t,[],{},[],'scan.webp')};

// Check every intervening frame, including its finished animation on a seek.
// The positive control prevents passing by simply deleting an answer.
const cases={
 'road-a':[[212,383,'15.81'],[402,463,'39.81'],[810,994.48,'3.29'],[810,998.66,'3.03'],[810,1226.7,'3,150'],[810,1231.8,'315,000'],[810,1291.74,'1.6972'],[810,1323.01,'1.36'],[810,1392.23,'4.035'],[810,1401.93,'1.75'],[810,1422.97,'24.57']],
 'energy-a':[[128,251.73,'71.58'],[140,200.98,'250.5'],[140,309.13,'301.7'],[553,697.02,'4.07'],[810,846.78,'180 kΩ'],[810,846.78,'45.82']],
 'network-a':[[724.75,802.37,'495.96'],[724.75,804.77,'19.18'],[724.75,806.97,'142.07'],[724.75,809.17,'1,675.85']],
 'earth-coil-a':[[138.5,177.5,'9.6 µF'],[276.505,280.855,'108.57'],[499.586,518.586,'198.05'],[460.586,581.406,'0.334']],
 'transformers-a':[[198,233.67,'273.987'],[304,339.065,'1.523'],[460,490.19,'0.377'],[738,751.08,'3.0951'],[775,787.14,'23.461'],[775,794.14,'21.94'],[804.31,809.26,'24.123'],[804.31,813.86,'22.60']],
 'short-a':[[553.133,598.133,'5.926'],[836.953,913.513,'61.72']],
 'regulations-a':[[760.4,803.7,'113.95'],[760.4,832,'2.09'],[760.4,854.8,'3.33']],
 network:[[224.17,281,'28.87'],[224.17,281,'21.65'],[290.68,316.54,'50.23'],[290.68,316.54,'28.47'],[323.83,345.14,'7.07'],[349.51,356.61,'12.75']],
 coil:[[551.37,614.06,'5.41']],
 taps:[[612.562,626.442,'411.40'],[612.562,633.782,'403.98']],
 breakers:[[488.434,513.134,'114.78'],[574.844,598.094,'123.30'],[680.264,696.124,'352.495']],
 short:[[482.862,519.322,'26.07'],[482.862,579.962,'36.87'],[482.862,587.852,'53.78']],
 light:[[508.9,532.55,'1,373,626'],[508.9,558.8,'30,525'],[681.8,693.115,'250.2 W'],
   [725,733.985,'11.25 kW'],[755,768.255,'45 ÷ 3 = 15'],[892,921.835,'16.91 A']],
 saving:[[115.91,307.712,'24,800'],[353.042,526.263,'387.49'],[353.042,558.853,'30,999'],
   [558.853,954.193,'8.65'],[965.453,1106.143,'0.53452'],[965.453,1123.063,'855.24']]
};
for(const [name,checks] of Object.entries(cases)){
 test('Spring 2026 progressive drawing and result timing — '+name,async()=>{
  const {rows,draw,sizes}=name==='network'?network:await import('../assets/podcast/s26/'+name+'.mjs');
  const images=sizes.map(()=> 'source.webp');
  const at=t=>rows.filter(r=>r[0]<=t).at(-1);
  const frame=([,id,title,caption,formula],elapsed)=>[title,caption,formula,draw(id,elapsed,images).replace(/<[^>]+>/g,' ')].join(' ');
  for(const [start,reveal,value] of checks){
   for(const row of [at(start),...rows.filter(r=>r[0]>start&&r[0]<reveal)]){
    for(const elapsed of [0,60])assert.ok(!frame(row,elapsed).includes(value),row[1]+' gives away '+value);
   }
   assert.ok(frame(at(reveal+.01),60).includes(value),at(reveal+.01)[1]+' missing '+value);
  }
 });
}

test('Spring A Q7 keeps current density on the load check drawing',async()=>{
 const {rows,draw,sizes}=await import('../assets/podcast/s26/kelvin-a.mjs');
 const [,id]=rows.filter(r=>r[0]<=984).at(-1);
 const frame=draw(id,60,sizes.map(()=> 'source.webp'));
 assert.match(frame,/0\.891/);
 assert.doesNotMatch(frame,/24,660,480|15,750/);
});

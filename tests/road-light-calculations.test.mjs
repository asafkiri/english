import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs';
import {formulaHelp} from '../assets/formula-sources.mjs';

const id='2026-summer-a-7';
const paper=new URL('../content/exams/2026/summer-a.json',import.meta.url);
const q=JSON.parse(readFileSync(paper,'utf8')).find(item=>item.number===7);
const clean=s=>s.replace(/<[^>]*>|\s|\\,/g,'').replace(/\\textcolor\{#\w+\}\{([^{}]+)\}/g,'$1')
  .replace(/\\mathrm\{([^{}]+)\}/g,'$1').replaceAll('&lt;','<');
const check=(s,...values)=>{
  for(const value of values)assert.ok(s.includes(value),'missing '+value);
};
const [summary,height,atA,cables]=q.solution.split('<details class="worked-part">').map(clean);
const proof=tex=>clean(formulaHelp(tex,id));
const figures=[...q.solution.matchAll(/<figure\b[^>]*data-study-view[^>]*>(.*?)<\/figure>/gs)].map(([,html])=>
  [...html.matchAll(/<g data-layer="v\d"[^>]*>(.*?)<\/g>/gs)].map(([,layer])=>clean(layer)));
const [polar,plan,side,distances]=figures;
const [scale,geometry,weights,scan]=summerA26.get(id).map(c=>c.states.map(s=>clean(s.art)));

// The red curve on page 8 gives approximate intensities per thousand lumens.
const klm=27100/1000,under=75,axis=275,spacing=30,width=8,fromB=10;
const h=Math.sqrt(axis*klm/under);
const radii=[fromB,spacing-fromB].map(x=>Math.hypot(x,width));
const angles=radii.map(r=>Math.atan2(r,h)*180/Math.PI);
// Independent check via projection of inverse-square illuminance on the road.
const lux=(reading,r)=>reading*klm*h/Math.hypot(h,r)**3;
const readings=[525,375];
const [e1,e2]=readings.map((reading,i)=>lux(reading,radii[i]));

test('Q7 reads the red curve in cd/klm and uses only the overhead lamp to derive h',()=>{
  assert.equal(q.page,7);
  assert.deepEqual(q.original,[{page:7,width:1756,height:1565},{page:8,width:1500,height:1937}]);
  check(clean(q.prompt),'30מ׳','8מ׳','10מ׳','210W','0.96','27,100','cd/klm','75lx','3%','2%','1/58');
  check(height,'27100/1000='+klm,'I_0='+axis+'\\cdot'+klm+'='+axis*klm+'cd',h.toFixed(3)+'m');
  check(summary,h.toFixed(2)+'מטר');
  check(proof('75h^2=7452.5'),h.toFixed(6));
  check(scale[0],'150cd/klm');
  check(scale[1],'300−25≈'+axis);
  check(scale[2],axis+'cd/klm','×'+klm,(axis*klm).toLocaleString('en-US')+'cd');
  check(polar[0],'0°','≈'+axis+'cd/klm');
  check(scan[0],'0°','≈'+axis+'cd/klm');
});

test('Q7 carries both ground diagonals into the side views and adds lux at A before rounding',()=>{
  for(const [i,r] of radii.entries()){
    const gamma=angles[i],reading=readings[i],intensity=reading*klm;
    check(atA,r.toFixed(3)+'m',gamma.toFixed(2)+'^\\circ',intensity+'cd',lux(reading,r).toFixed(2)+'lx');
    check(plan[i],r.toFixed(2)+'m');
    check(side[i],gamma.toFixed(1)+'°',r.toFixed(2)+'m');
    check(polar[i+1],gamma.toFixed(1)+'°',reading+'cd/klm');
    check(geometry[0],r.toFixed(2)+'m');
    check(geometry[i+1],r.toFixed(2)+'m',gamma.toFixed(1)+'°',reading+'cd/klm');
  }
  const total=e1.toFixed(2)+'+'+e2.toFixed(2);
  check(geometry[3],total+'≈'+(e1+e2).toFixed(2)+'lx');
  check(atA,total+'='+(e1+e2).toFixed(2)+'lx');
  check(summary,Math.round(e1+e2)+'לוקס');
  check(proof('E_A=33.18+7.58=40.76\\,lx'),e1.toFixed(4),e2.toFixed(4),(e1+e2).toFixed(4));
});

test('Q7 distinguishes graph reading uncertainty from premature rounding of h and the ray angle',()=>{
  const alternative=lux(385,radii[1]);
  const early=readings[1]*klm*Math.cos(Number(angles[1].toFixed(2))*Math.PI/180)**3/Number(h.toFixed(3))**2;
  assert.notEqual(early.toFixed(2),e2.toFixed(2));
  check(height,Math.sqrt(270*klm/under).toFixed(2));
  check(atA,'385',alternative.toFixed(2),(e1+alternative).toFixed(2),early.toFixed(2));
  check(scan[1],angles[0].toFixed(2)+'°','525cd/klm');
  check(scan[2],angles[1].toFixed(2)+'°','385cd/klm');
  check(summerA26.get(id)[3].states[2].note,'375',(alternative-e2).toFixed(2));
});

// Cyclic single-phase circuits, 230 V, separate returns, identical lamps.
// The question specifies copper resistivity 1/58 and negligible reactance.
const volts=230,watts=210,pf=.96,rho=1/58,I=watts/(volts*pf);
const circuits=3,lamps=15/circuits,load=lamps*watts;
const maxU=volts*3/100,maxP=load*2/100;
const [flows,sections]=[...q.solution.matchAll(/<tbody>(.*?)<\/tbody>/gs)].map(([,body])=>
  [...body.matchAll(/<tr>(.*?)<\/tr>/gs)].map(([,row])=>
    [...row.matchAll(/<td>(.*?)<\/td>/gs)].map(([,cell])=>clean(cell))));
const counts=Array.from({length:lamps},(_,i)=>lamps-i);
const sum=items=>items.reduce((a,b)=>a+b,0);
const routes=Array.from({length:circuits},(_,c)=>{
  const poles=counts.map((_,i)=>1+c+i*circuits);
  const lengths=poles.map((pole,i)=>spacing*(pole-(poles[i-1]??0)));
  const loop=lengths.map(l=>2*rho*l);
  const drop=sum(loop.map((r,i)=>r*counts[i]*I*pf));
  const loss=sum(loop.map((r,i)=>r*(counts[i]*I)**2));
  return {poles,drop,loss,areaU:drop/maxU,areaP:loss/maxP};
});

test('Q7 tracks all 15 lamps and squares each segment current separately',()=>{
  const last=routes.at(-1),squares=counts.map(x=>x*x);
  for(const [i,route] of routes.entries())assert.equal(distances[i],route.poles.map(x=>x*spacing).join('·'));
  assert.deepEqual(flows,last.poles.map((pole,i)=>[String(pole),counts[i]+'I',squares[i]+'I²']));
  check(cables,'230',I.toFixed(5)+'A',counts.join('+')+'='+sum(counts),counts.join('^2+')+'^2='+sum(squares));
  check(weights[0],last.poles.map((p,i)=>p+String(counts[i])+'I').join(''));
  check(weights[1],counts.join('+')+'='+sum(counts));
  check(weights[2],squares.join('+')+'='+sum(squares));
});

test('Q7 compares each circuit and verifies both limits at a common standard section',()=>{
  const needed=routes.map(r=>Math.max(r.areaU,r.areaP));
  const standard=min=>[1.5,2.5,4,6,10,16].find(a=>a>=min);
  const common=standard(Math.max(...needed));
  assert.deepEqual(sections,routes.map(({areaU,areaP},i)=>
    [String(i+1),areaU.toFixed(2),areaP.toFixed(2),String(standard(needed[i]))]));
  const {areaU,areaP,drop,loss}=routes.at(-1);
  assert.ok(areaP>areaU && areaU>6 && common===10);
  assert.ok(routes.every(r=>r.drop/common<maxU && r.loss/common<maxP));
  check(cables,maxU.toFixed(2)+'V',maxP+'W',areaU.toFixed(2)+'mm^2',areaP.toFixed(2)+'mm^2',
    (drop/common).toFixed(2)+'V',(100*drop/common/volts).toFixed(2)+'\\%<3\\%',
    (loss/common).toFixed(2)+'W',(100*loss/common/load).toFixed(2)+'\\%<2\\%');
  check(summary,common+'ממ״ר');
  const byU=String.raw`A=\frac{200\cdot\rho}{\Delta U_{a\%}\cdot U_n}\cdot\sum_{1}^{n} I_{ai}\cdot l_i`;
  const byP=String.raw`A=\frac{200\cdot\rho}{\Delta P_{\%}\cdot P_\Sigma}\cdot\sum_{1}^{n} I_i^2\cdot l_i`;
  check(proof(byU),areaU.toFixed(6),'עמ׳7');
  check(proof(byP),areaP.toFixed(6),'עמ׳9');
  check(cables,(drop/common).toFixed(6),(loss/common).toFixed(6));
  for (const source of [byU,byP]) assert.ok(q.solution.includes(source));
  assert.doesNotMatch(q.solution,/F_[UP]|בידוד החתך/);
});

test('Summer A Q7 keeps printed formulas above their own substitutions after a seek',async()=>{
  const {rows,originalLines}=await import('../assets/podcast/s26/road-summer-a.mjs');
  const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
  const lines=[...q.solution.matchAll(/<div class="tex-block">(.+?)<\/div>/gs)].map(m=>m[1]);
  const pages=new Map([[2,19],[15,19],[21,3],[24,6],[27,6],[29,7],[36,9],[39,9],[46,6],[49,9],[52,7],[53,7],[58,9]]);
  assert.deepEqual([...originalLines],[...pages.keys()]);
  for(const [,key,,,source,page] of rows){
    const original=bookletStep(id,key);
    assert.equal(original?.page,page?Number(page):undefined,key);
    if(original) assert.ok([...pages].some(([n,p])=>original.tex===lines[n]&&original.page===p),key);
    const index=Number(source?.split(':')[0]);
    if(originalLines.has(index)) assert.equal(original?.tex,lines[index],key);
  }
  for(const [key,line,start] of [['lux-sub',2,3],['e1-sub',15,16],['e2-sub',15,18],['lamp-sub',21,22],['f-drop',29,34],['f-loss',39,44]]){
    assert.equal(bookletStep(id,key).tex,lines[line]);
    assert.equal(rows.find(r=>r[1]===key)[4].split(':')[0],String(start));
  }
});

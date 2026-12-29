import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs';
import {formulaHelp} from '../assets/formula-sources.mjs';

const paper=new URL('../content/exams/2026/summer-a.json',import.meta.url);
const q=JSON.parse(readFileSync(paper,'utf8')).find(item=>item.number===6);
const plain=html=>html.replace(/<[^>]+>|\s|\\,/g,'').replace(/\\textcolor\{#\w+\}\{([^{}]+)\}/g,'$1')
  .replace(/\\mathrm\{([^{}]+)\}/g,'$1').replace(/\\mathrm([A-Za-z])/g,'$1').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
const [summary,sizing,losses,cost]=q.solution.split('<details class="worked-part">').map(plain);
const check=(text,...values)=>{
  for(const value of values)assert.ok(text.includes(value),'missing '+value);
};
const money=amount=>Math.round(amount).toLocaleString('en-US');

// Summer A, page 7. Current is per phase and the route length is one way.
const I=800,metres=150,pf=.92,limit=5,price=900,rate=10,tariff=50/100;
const n=4,section=300,perCable=I/n;
const purchase=n*metres*price,fixed=purchase*rate/100,hours=365*24;
// The worked example specifies these assumptions separately from the exam data.
const U=400,conductivity=57,alpha=.00393,x=.08;
const factor=temperature=>1+alpha*(temperature-20);
const resistance=temperature=>metres*factor(temperature)/(conductivity*section);
const watts=temperature=>3*perCable**2*resistance(temperature)*n;

test('Q6 uses the full page 7 source and the correct correction factors for touching buried cables',()=>{
  assert.equal(q.page,7);
  assert.deepEqual(q.original,[{page:7,width:1754,height:910}]);
  check(plain(q.prompt),'800A','0.92','150','5%','N2XY','90°C','35°C','900','0.50','10%');
  check(sizing,'ל״א','90.6','394','381','382');
  const [factors,ratings]=[...q.solution.matchAll(/<tbody>(.*?)<\/tbody>/gs)].map(([,body])=>
    [...body.matchAll(/<tr>(.*?)<\/tr>/gs)].map(([,row])=>
      [...row.matchAll(/<td>(.*?)<\/td>/gs)].map(([,cell])=>plain(cell))));
  // Tables 2, 3 and 5, soil 35 °C, insulation 90 °C, 2.5 K·m/W and a=0.
  const kt=.96,soil=1,group={1:1,2:.75,3:.65,4:.60};
  assert.deepEqual(factors.map(row=>Number(row.at(-1))),[kt,soil,group[2],group[3],group[4]]);
  const corrected=(count,base)=>count*base*kt*soil*group[count];
  // Table 90.6, copper, three-phase. Try the largest entry with fewer cables first.
  const entries=[[240,326],[300,368]];
  assert.deepEqual(ratings,entries.map(([mm,base])=>[String(mm),String(base),corrected(n,base).toFixed(2)+'A']));
  assert.ok(corrected(3,368)<I && corrected(n,326)<I && corrected(n,368)>=I);
  for (const count of [1,2,3])
    check(sizing,Number(corrected(count,368).toFixed(3))+'A');
  check(sizing,(perCable/(kt*soil*group[n])).toFixed(2)+'A',perCable+'A',
    corrected(n,326).toFixed(3)+'A',corrected(n,368).toFixed(3)+'A');
  check(summary,'4×(N2XY4×300mm²Cu)');
});

const raw=String.raw;
const source='2026-summer-a-6';
const knapp=raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
const loss=raw`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`;
const energy=raw`\Delta W=3\cdot I_{\max}^2\cdot\rho\cdot\frac{l}{A}\cdot T_{\max}`;
const lossHours=raw`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}=\frac{\sum S_i^2\cdot t_i}{S_{\max}^2}`;
const priceHelp=raw`C_w=3\cdot I_{\max}^2\cdot\rho\cdot\frac{l}{A}\cdot T_{\max}\cdot M`;

test('Q6 uses the full page 6 Knapp formula with the whole phase current and both equivalent components',()=>{
  const sin=Math.sin(Math.acos(pf)),X=x*metres/(1000*n);
  check(sizing,'קנאפ',factor(90).toFixed(4),sin.toFixed(8),limit*U/100+'V',
    raw`R_L=\frac{R_1}{4}`,raw`X_L=\frac{X_1}{4}`,X+raw`\Omega`);
  check(q.solution,'electrical-installation.org','repository.library.noaa.gov');
  const substitutions=sizing.split(plain(knapp)).slice(2);
  assert.equal(substitutions.length,2);
  for (const [index,temp] of [90,20].entries()){
    const R=resistance(temp)/n;
    const drop=Math.sqrt(3)*I*(R*pf+X*sin);
    // An independent single-cable check gives the same drop for every parallel path.
    const single=Math.sqrt(3)*perCable*(resistance(temp)*pf+x*metres/1000*sin);
    assert.ok(Math.abs(drop-single)<1e-10);
    assert.ok(drop<limit*U/100);
    check(sizing,R.toFixed(11)+raw`\Omega`);
    check(substitutions[index],raw`\sqrt3\cdot800`,R.toFixed(9)+raw`\cdot0.92`,
      raw`0.003\cdot0.39191836`,drop.toFixed(6)+'V',(drop*100/U).toFixed(2)+'\\%');
    if(temp===90) check(summary,drop.toFixed(2)+'V',(drop*100/U).toFixed(2)+'%');
  }
});

test('Q6 uses a single 1200 square millimetre equivalent phase and checks the sum of the individual losses',()=>{
  const cases=losses.split(plain(loss)).slice(1);
  assert.equal(cases.length,3);
  check(cases[0],raw`4\cdot300=1200`);
  check(cases[2],raw`3\cdot200^2`,(watts(20)/n).toFixed(4)+'W',watts(20).toFixed(4)+'W');
  for(const [index,temp] of [20,90].entries()){
    const equivalent=resistance(temp)/n,kw=watts(temp)/1000;
    assert.ok(Math.abs(3*I**2*equivalent-watts(temp))<1e-9);
    check(cases[index],raw`3\cdot800^2`,'{1200}',watts(temp).toFixed(4)+'W',kw.toFixed(6)+'kW');
    check(summary,kw.toFixed(2)+'kW');
  }
});

test('Q6 buys four complete cables and prices a full year of losses before rounding',()=>{
  check(cost,n*metres+'m','='+purchase,'='+fixed,hours+'h',plain(lossHours),plain(energy),plain(priceHelp),
    raw`T_V=\frac{W_{ya}}{P_{\max}}`,raw`\frac{0.150}{1200}`,raw`\frac{50}{100}=0.50`);
  const energyHelp=plain(formulaHelp(energy,source));
  const totalHelp=plain(formulaHelp(raw`C_{\mathrm{year}}=C_{\mathrm{fixed}}+C_w`,source));
  const views=summerA26.get(source).at(-1).states;
  const layers=[...q.solution.matchAll(/<g data-layer="v\d"[^>]*>(.*?)<\/g>/gs)];
  for(const [index,temp] of [20,90].entries()){
    const kw=watts(temp)/1000,kWh=kw*hours,variable=kWh*tariff,total=fixed+variable;
    check(cost,kWh.toFixed(6)+'kWh',kWh.toFixed(2)+'kWh',variable.toFixed(2),total.toFixed(2));
    check(energyHelp,kWh.toFixed(6)+'kWh');
    check(totalHelp,total.toFixed(2));
    check(summary,money(total));
    for(const diagram of [views[index].art,layers[index][1]])
      check(plain(diagram),money(fixed),money(variable),money(total));
  }
});

test('Q6 consistently uses February 2026 copper and full source equations in both temperature cases',()=>{
  assert.doesNotMatch(q.solution,/data-copper-reference|\b58\b/);
  check(sizing,'57^{-1}',raw`\frac{1}{57}`,raw`R_\Sigma=\frac{\rho}{A}\cdot\suml_i`,
    raw`X_\Sigma=X_0\cdot\suml_i`);
  for (const part of [losses,cost]) check(part,'57','1.2751');
  for(const [eq,page] of [[knapp,6],[loss,9],[lossHours,20],[energy,20],[priceHelp,20]]){
    const help=formulaHelp(eq,source);
    check(help,'פברואר 2026, עמ׳ '+page,eq);
    assert.doesNotMatch(help,/\b58\b/);
  }
});

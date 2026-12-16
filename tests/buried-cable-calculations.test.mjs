import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs';
import {formulaHelp} from '../assets/formula-sources.mjs';

const paper=new URL('../content/exams/2026/summer-a.json',import.meta.url);
const q=JSON.parse(readFileSync(paper,'utf8')).find(item=>item.number===6);
const plain=html=>html.replace(/<[^>]+>|\s|\\,/g,'').replace(/\\textcolor\{#\w+\}\{([^{}]+)\}/g,'$1')
  .replace(/\\mathrm\{([^{}]+)\}/g,'$1').replaceAll('&lt;','<');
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
const U=400,conductivity=58,alpha=.00393,x=.08;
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
  const kt=.96,soil=1,group={3:.65,4:.60};
  assert.deepEqual(factors.map(row=>Number(row.at(-1))),[kt,soil,group[3],group[4]]);
  const corrected=(count,base)=>count*base*kt*soil*group[count];
  // Table 90.6, copper, three-phase. Try the largest entry with three first.
  const entries=[[240,326],[300,368]];
  assert.deepEqual(ratings,entries.map(([mm,base])=>[String(mm),String(base),corrected(n,base).toFixed(2)+'A']));
  assert.ok(corrected(3,368)<I && corrected(n,326)<I && corrected(n,368)>=I);
  check(sizing,corrected(3,368).toFixed(2)+'A',(perCable/(kt*soil*group[n])).toFixed(2)+'A',perCable+'A');
  check(summary,'4×(N2XY4×300mm²Cu)');
});

test('Q6 checks the voltage drop once, using a single run at its share of the current',()=>{
  const sin=Math.sin(Math.acos(pf)),r=resistance(90)*1000/metres,g=r*pf+x*sin;
  // Independent equivalent-circuit check with the full phase current.
  const drop=Math.sqrt(3)*I*(resistance(90)*pf+x*metres/1000*sin)/n;
  const maximum=limit*U/100,pct=(drop*100/U).toFixed(2);
  assert.ok(drop<maximum);
  check(sizing,maximum+'V',factor(90).toFixed(4),sin.toFixed(4),r.toFixed(5)+'\\Omega/km',
    g.toFixed(5)+'\\Omega/km',drop.toFixed(2)+'V',pct+'\\%<'+limit+'\\%');
  check(summary,pct+'%');
});

test('Q6 adds four three-phase copper losses, matching the single equivalent resistance',()=>{
  check(losses,resistance(20).toFixed(6)+'\\Omega',(watts(20)/n).toFixed(1)+'W');
  for(const temp of [20,90]){
    const equivalent=resistance(temp)/n,kw=watts(temp)/1000;
    assert.ok(Math.abs(3*I**2*equivalent-watts(temp))<1e-9);
    check(losses,equivalent.toFixed(8)+'\\Omega',watts(temp).toFixed(0)+'W',kw.toFixed(3)+'kW');
    check(summary,kw.toFixed(2)+'kW');
  }
});

test('Q6 buys four complete cables and prices a full year of losses before rounding',()=>{
  check(cost,n*metres+'m','='+purchase,'='+fixed,hours+'h');
  const energyHelp=plain(formulaHelp('\\Delta W=\\Delta P\\cdot t','2026-summer-a-6'));
  const priceHelp=plain(formulaHelp('C_{year}=54000+\\Delta W\\cdot0.50','2026-summer-a-6'));
  check(energyHelp,'T_V=T_{\\max}='+hours);
  const views=summerA26.get('2026-summer-a-6').at(-1).states;
  const layers=[...q.solution.matchAll(/<g data-layer="v\d"[^>]*>(.*?)<\/g>/gs)];
  for(const [index,temp] of [20,90].entries()){
    const kw=watts(temp)/1000,kWh=kw*hours,variable=kWh*tariff,total=fixed+variable;
    check(cost,kw.toFixed(6),kWh.toFixed(0)+'kWh','='+total.toFixed(0));
    check(energyHelp,kWh.toFixed(3)+'kWh');
    check(priceHelp,total.toFixed(2)+'NIS/yr');
    check(summary,money(total));
    for(const diagram of [views[index].art,layers[index][1]]){
      check(plain(diagram),money(fixed),money(variable),money(total));
    }
  }
});

test('Q6 formula-sheet alternative changes copper resistance only, leaving reactance and purchase cost fixed',()=>{
  const note=q.solution.match(/<details\b[^>]*data-copper-reference[^>]*>(.*?)<\/details>/s);
  assert.ok(note && q.solution.lastIndexOf('<details class="worked-part">')<note.index);
  const text=plain(note[1]);
  check(text,'1/57','1/58','58/57');
  const R=temperature=>metres*factor(temperature)/(57*section*n);
  const X=x*metres/(1000*n);
  const drop=Math.sqrt(3)*I*(R(90)*pf+X*Math.sqrt(1-pf**2));
  check(text,drop.toFixed(2)+'V',(100*drop/U).toFixed(2)+'%');
  for(const temp of [20,90]){
    const kw=3*I**2*R(temp)/1000;
    check(text,kw.toFixed(2)+'kW',money(fixed+kw*hours*tariff));
  }
});

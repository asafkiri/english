import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const file=new URL('../content/exams/2026/summer-a.json',import.meta.url);
const question=JSON.parse(readFileSync(file,'utf8')).find(q=>q.number===3);
const plain=html=>html.replace(/<[^>]*>|\s/g,'').replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1');
const [a,b,c]=question.solution.split('class="worked-part">').slice(1);
const check=(html,value)=>assert.ok(plain(html).includes(value),'Missing in the shared solution: '+value);

// Figure 3, page 4. Work in V, A and Ω until comparing with the printed values.
const phaseV=400/Math.sqrt(3);
const add=([r,x],[s,y])=>[r+s,x+y];
const divide=(n,[r,x])=>[n*r/(r*r+x*x),-n*x/(r*r+x*x)];
const degrees=([r,x])=>Math.atan2(x,r)*180/Math.PI;
const mOhm=x=>(1000*x).toFixed(3);
const kA=z=>Math.hypot(...divide(phaseV,z))/1000;
const sourceAngle=-85*Math.PI/180;
const sourceA=[27300*Math.cos(sourceAngle),27300*Math.sin(sourceAngle)];
const za=divide(phaseV,sourceA);
const cable=(m,area)=>[m/(58*area),0.08*m/1000];
const y=divide(1,cable(70,120));
const ab=divide(1,add(y,y));
const bc=cable(30,50);
const zb=add(za,ab),zc=add(zb,bc);

test('Q3: the source current lags, so the source impedance angle is positive',()=>{
  assert.equal(question.page,4);
  check(question.prompt,'27.3∠−85°kA');
  check(a,phaseV.toFixed(2)+'\\,V');
  check(a,mOhm(Math.hypot(...za))+'∠'+degrees(za).toFixed(0)+'°');
  check(a,mOhm(za[0])+'+'+mOhm(za[1])+'i');
});

test('Q3: only AB is parallel, both R and X combine before adding the series sections',()=>{
  for(const [section,[r,x]] of [['AB',ab],['BC',bc]]){
    for(const [name,value] of [['R',r],['X',x]]){
      const line=[...a.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)]
        .map(m=>m[1]).find(s=>s.startsWith(name+'_{'+section+'}='));
      assert.equal(line.split('=').at(-1),mOhm(value));
    }
  }
  for(const [r,x] of [zb,zc])check(a,'='+mOhm(r)+'+j'+mOhm(x)+'\\,m\\Omega');
  const amps=divide(1.1*phaseV,zc);
  check(a,'I_{kC}=\\frac{1.1\\cdot400}{\\sqrt3\\cdot(16.111+j13.627)}');
  check(a,(1.1*kA(zc)).toFixed(2)+'∠'+degrees(amps).toFixed(2).replace('-','−')+'°');
  check(a,(1.1*kA(zc)).toFixed(2)+'kA');
  check(a,(1.1*kA(zc)/2).toFixed(2));
});

test('Q3: every breaker group is assessed against its own local maximum RMS current',()=>{
  check(question.prompt,'25kA');
  check(b,'I_{kB}=\\frac{1.1\\cdot400}{\\sqrt3\\cdot(5.766+j11.227)}');
  check(b,(1.1*kA(zb)).toFixed(2)+'\\,kA');
  const table=b.match(/<tbody>(.*?)<\/tbody>/s)[1];
  const rows=[...table.matchAll(/<tr>(.*?)<\/tr>/gs)].map(row=>
    [...row[1].matchAll(/<td>(.*?)<\/td>/gs)].map(cell=>plain(cell[1])));
  // Three groups at A and B, two at C. The other feeders on each bus share its rating check.
  const buses=[['A',za],['B',zb],['C',zc]];
  assert.equal(rows.length,8);
  [0,0,0,1,1,1,2,2].forEach((index,i)=>{
    const [bus,z]=buses[index],maximum=1.1*kA(z);
    const [location,value,verdict]=rows[i];
    assert.ok(location.includes(bus));
    assert.equal(value.split(/[=≈]/).at(-1),maximum.toFixed(2));
    assert.equal(verdict,maximum<25?'יש':'אין');
  });
});

test('Q3: interpolate R/X, round the shock factor up and use peak kA for the force',()=>{
  const ratio=zc[0]/zc[1];
  const interpolated=1.06+(1.04-1.06)*(ratio-1)/(1.2-1);
  const factor=Math.ceil(100*interpolated)/100;
  const rms=1.1*kA(zc),peak=Math.SQRT2*factor*rms;
  const span=50,spacing=10;
  const force=1.76*peak**2*span/(100*spacing);
  check(c,'='+ratio.toFixed(3));
  check(c,interpolated.toFixed(3));
  check(c,'\\cdot'+rms.toFixed(4)+'\\cdot'+factor.toFixed(2)+'\\approx'+peak.toFixed(4)+'\\,kA');
  check(c,'\\approx'+force.toFixed(4)+'\\,kgf');

  // Upright bars bend about the weak axis. At maximum voltage the force scales as I².
  const width=10/10,height=60/10;
  const modulus=width**2*height/6;
  const stress=force*span/(12*modulus);
  check(c,'='+modulus+'\\,cm^3');
  check(c,'\\approx'+stress.toFixed(2)+'\\,kgf/cm^2&lt;1250');
  assert.doesNotMatch(c,/1\.1\^2/);
  assert.ok(stress<1250);
});

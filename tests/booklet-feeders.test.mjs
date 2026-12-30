import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {formulaHelp} from '../assets/formula-sources.mjs';
import {rows as round} from '../assets/podcast/a25/q8.mjs';
import {rows as square} from '../assets/podcast/r25a/q8.mjs';
import {rows as dual} from '../assets/podcast/s26/dual-feed-summer-a.mjs';

const tex=String.raw;
function bank(year,paper,n,rows){
  const file=new URL('../content/exams/'+year+'/'+paper+'.json',import.meta.url);
  const {solution}=JSON.parse(readFileSync(file)).find(q=>q.number===n);
  const extract=s=>[...s.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>
    m[1].replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'));
  const lines=extract(solution);
  const cue=key=>{
    const [start,end=start]=rows.find(row=>row[1]===key)[4].split(':').map(Number);
    return lines.slice(start,end+1).join(' ');
  };
  const part=letter=>extract(solution.split('<summary>'+letter+'׳ · ')[1].split(/<summary>[א-ת]׳ · /)[0]);
  const help=eq=>formulaHelp(eq,year+'-'+paper+'-'+n);
  return {part,cue,help};
}

for(const [paper,rows] of [['spring-a',round],['spring-a-reform',square]]){
  test('2025 '+paper+' Q8 shows the p.7 single-phase section and keeps the load and voltage cues separate',()=>{
    const {part,cue,help}=bank(2025,paper,8,rows);
    const d=part('ד');
    const area=tex`A=\frac{200\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{1}^{n}P_i\cdot l_i`;
    const drop=tex`\Delta U_{a\%}=\frac{200\cdot\rho}{A\cdot U_n^2}\sum_{1}^{n}P_i\cdot l_i`;
    assert.ok(d.includes(area)&&d.indexOf(area)<d.indexOf(drop));
    for(const formula of [area,drop]){
      assert.match(help(formula),/פברואר 2026, עמ׳ 7/);
      assert.ok(help(formula).includes(formula));
    }
    const moment=4*50*(90+10);
    const required=200*moment/(58*2*230**2), actual=200*moment/(58*1.5*230**2);
    assert.ok(cue('size').includes(required.toFixed(5)));
    assert.ok(cue(rows===round?'actual':'verify').includes(actual.toFixed(5)));
    assert.match(cue('ib'),/200.*230/);
    assert.match(cue(rows===round?'corrected':'check'),/17\.4/);
    assert.match(cue(rows===round?'substitute':'sub'),/200.*1\/58.*230\^2.*200.*100/);
  });
}

test('2026 summer A Q2 shows Knapp before each reduction and keeps later lesson cues on the intended rows',()=>{
  const {part,cue,help}=bank(2026,'summer-a',2,dual);
  const knapp=tex`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
  const react=tex`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`;
  const density=tex`j=\frac{\Delta U_{a\%}\cdot U_n}{\sqrt3\cdot100\cdot\rho\cdot\sum(l_i\cdot\cos\varphi_i)}`;
  for(const [formula,page,key] of [[knapp,6,'reactive-budget'],[react,7,'drop-formula'],[density,10,'density']]){
    assert.ok(part('א').includes(formula));
    assert.ok(help(formula).includes('עמ׳ '+page));
    assert.ok(cue(key).includes(formula));
  }
  assert.equal(part('ד')[0],knapp);
  assert.ok(cue('valley').startsWith(knapp));
  assert.match(cue('j'),/2\.8285.*400.*155\.09.*2\.443/);
  assert.match(cue('answer-b'),/1130\.15/);
  assert.match(cue('new-ab'),/42\.03-j8\.00/);
  assert.match(cue('profile'),/1\.550.*398\.45/);
});

test('Peak-current solutions show both sine terms before substitution and keep the two switch states separate',async()=>{
  const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
  const {rows}=await import('../assets/podcast/s25b/short.mjs');
  const original=tex`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`;
  for(const [year,paper,n,letter,result] of [
    [2023,'summer-a',7,'ב','1.97659'],[2023,'summer-b',7,'א','1.80752'],
    [2025,'summer-b',6,'ג','1.83733'],[2025,'summer-b',6,'ה','1.68780']
  ]){
    const lines=bank(year,paper,n,rows).part(letter);
    const full=lines.findIndex(s=>s.includes('0.01\\omega')&&s.includes('360')&&s.includes('e^{-\\frac{0.01}{\\tau}}')&&s.match(/\\sin/g)?.length===2);
    const calc=lines.findIndex(s=>s.includes(result));
    assert.ok(full>=0&&full<calc&&calc<lines.indexOf(original),year+paper+letter);
  }
  const key='2025-summer-b-6', {cue}=bank(2025,'summer-b',6,rows);
  assert.match(bookletStep(key,'tauClosed').tex,/X_L/);
  for(const k of ['k','tau','peak2'])assert.equal(bookletStep(key,k).tex.match(/\\sin/g).length,2);
  for(const k of ['shock','closedShock'])assert.equal(bookletStep(key,k).tex,original);
  assert.match(cue('tauClosed'),/10\.3703544.*1\.23542645.*0\.02671941/);
  assert.match(cue('peak2'),/0\.02671941.*1\.68780/);
  assert.match(cue('closedShock'),/24\.3242.*1\.68780.*58\.06/);
  assert.match(cue('force'),/58\.059576.*533\.95/);
});

test('Summer B 2025 Q6 uses the printed steps before the working in both views',async()=>{
  const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
  const {rows,originalLines}=await import('../assets/podcast/s25b/short.mjs');
  const id='2025-summer-b-6', {part,cue,help}=bank(2025,'summer-b',6,rows);
  const lines=['א','ב','ג','ד','ה'].flatMap(part);
  for(const [,key,,,range,page] of rows){
    const source=bookletStep(id,key);
    if(page){
      assert.equal(source.page,Number(page),key);
      assert.ok(lines.includes(source.tex),key);
      assert.ok(help(source.tex).includes('פברואר 2026, עמ׳ '+page),key);
    }
    if(!range)continue;
    const [first,last=first]=range.split(':').map(Number);
    assert.ok(first<=last&&last<lines.length,key);
    if(originalLines.has(first))assert.equal(lines[first],source.tex,key);
    if(source)assert.ok(lines.indexOf(source.tex)<=first,key);
  }
  const current=tex`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
  const steps=[bookletStep(id,'t1').tex,bookletStep(id,'reactive').tex, cue('reactive'),
    cue('t1va'),cue('milli'),cue('t2'),bookletStep(id,'cable').tex,cue('r0'),cue('x0'),cue('cableZ'),
    current,cue('amps1'),cue('usePf'),bookletStep(id,'angle').tex,bookletStep(id,'ohm').tex];
  const positions=steps.map(line=>part('א').indexOf(line));
  assert.ok(positions.every((n,i)=>n>=0&&(!i||n>positions[i-1])),positions);
  assert.ok(cue('t1va').includes('{6\\cdot400^2}{100\\cdot630000}'));
  assert.ok(cue('t2').includes('{6.5\\cdot400^2}{100\\cdot800000}'));
  assert.match(cue('r0'),/0\.05.*0\.020.*0\.001/);
  assert.match(cue('x0'),/0\.1.*0\.020.*0\.002/);
  assert.match(cue('cableTwo'),/0\.05.*0\.100.*0\.005.*0\.1.*0\.100.*0\.010.*5\+j10/);
  assert.match(cue('amps1'),/520000.*400.*750\.555/);
  assert.match(cue('ohm'),/\\frac.*\\Delta.*\\cdot Z.*\\Delta.*\\underline I/);
  assert.match(cue('ratedResult'),/400.*10\.44368.*22\.11/);
  assert.match(cue('closed'),/1\.1.*400.*10\.44368.*24\.32/);
  const all=lines.map(line=>line+help(line)).join('\n');
  assert.doesNotMatch(all,/0\.06(?:5)?\\frac|\(r_0\+jx_0\)|K_\{shok\}=1\+e|איך מתקבל הקיצור/);
  const a=520000/(Math.sqrt(3)*400), b=600000/(Math.sqrt(3)*400*.9);
  const t1=6*400**2/(100*630000), t2=6.5*400**2/(100*800000);
  const meter=Math.hypot(b*.005-a*.001,b*(t2+.010)-a*(t1+.002));
  assert.ok(cue('resultA').includes(meter.toFixed(2)));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { explanations, lookup, guideFor } from '../assets/number-sources.mjs';

test('the same number can have different sources at different steps', () => {
  assert.equal(lookup('0.5',0,{sourceEarth:true}), 'sourceEarth');
  assert.equal(lookup('0.5',0), 'earth');
  assert.equal(lookup('5',0), 'limit');
  assert.equal(lookup('230.94',1), 'phase');
  assert.equal(lookup('230.94',3), 'openA');
  assert.equal(lookup('0',1,{degree:true}), 'angles');
  assert.equal(lookup('0',4), 'openB');
  assert.equal(lookup('3',1,{root:true}), 'root');
  assert.equal(lookup('3',1), undefined);
  assert.equal(lookup('11.1296',1), 'i1');
  assert.equal(lookup('11.1296',2), 'conj1');
  assert.equal(lookup('0.75',1), 'z1');
  assert.equal(lookup('0.596',-1), 'pf');
});

for (const reform of [false,true]) {
  const paper = reform ? 'spring-a-reform' : 'spring-a';
  test(paper+' Q5 retains its original scan, precision and complete links to prior steps', () => {
    const questions = JSON.parse(readFileSync(new URL('../content/exams/2025/'+paper+'.json',import.meta.url)));
    const question = questions.find(q=>q.number===5);
    assert.deepEqual(question.original,[{page:6,width:1679,height:reform?1597:1658}]);
    const cards = explanations(reform);
    for (const card of Object.values(cards)) {
      assert.ok(card.label && card.why && card.source);
      for (const link of card.links) assert.ok(cards[link],link);
    }
    for (const value of [reform?'24.2115':'24.212',reform?'32.6145':'32.615','40.619']) {
      assert.ok(question.solution.includes(value));
      assert.ok(cards.total.lines.some(line=>line.includes(value)));
    }
    for (const [value,id] of [[reform?'24.2115':'24.212','p'],[reform?'53.41':'53.411','total'],[reform?'126.105':'126.1047','sum']]) {
      assert.equal(lookup(value,2),id);
      assert.ok(cards[id].lines.some(line=>line.includes(value)));
    }
    if (!reform) {
      assert.ok(cards.total.lines.includes('24.2115265143 + 32.6145017651i'));
      assert.doesNotMatch(JSON.stringify(cards),/53\.412|126\.1048/);
    }
    assert.deepEqual(cards.pf.links,['p','total']);
    assert.deepEqual(cards.total.links,['p','q']);
    assert.ok(cards.s1.links.includes('conj1'));
    assert.deepEqual(cards.conj1.links,['i1']);
    assert.ok(cards.i1.links.includes('z1'));
    assert.equal(cards.z1.crop,'z1');
    assert.equal(Boolean(cards.shift),reform);
    assert.equal((Math.hypot(24.2115265143,32.6145017651)).toFixed(3),'40.619');
  });
}

test('both Q5 editions show the signed angle and expanded conjugate before calculator help', () => {
  for (const paper of ['spring-a','spring-a-reform']) {
    const questions = JSON.parse(readFileSync(new URL('../content/exams/2025/'+paper+'.json',import.meta.url)));
    const html = questions.find(q=>q.number===5).solution;
    const visible = html.replace(/<details class="calc-help">[\s\S]*?<\/details>/g,'');
    assert.match(visible, /230\.9401<span class="phase-angle"><span>∠<\/span>−120°/);
    assert.match(visible, /−130\.2170?\s*−\s*11\.(1296|130)i/);
    assert.match(visible, /12\.810 \+ 27\.329i kVA/);
    assert.match(visible, /SHIFT → 2 → 4 → =/);
    assert.doesNotMatch(visible, /<kbd>(?:ENG|SHIFT → \(−\)|SHIFT → 2 → 2)<\/kbd>/);
    assert.match(html, /<details class="calc-help"><summary>איך מקלידים במחשבון\?<\/summary>/);
    assert.match(html, /<kbd>SHIFT → \(−\)<\/kbd> <kbd>\(−\)<\/kbd> 120/);
  }
});

test('Spring A precision aliases follow each answer, including the shared six-decimal Q5 currents', () => {
  const questions = JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a-reform.json',import.meta.url)));
  const cases = [
    [3,0,[['70.84','ib'],['30.17771','ib'],['86.60254','ic'],['86.62870','ic']]],
    [5,1,[['31.208123','i0'],['43.691372','i0'],['130.216987','i1'],['11.129571','i1'],['27.095872','i2'],['5.326546','i2']]],
    [5,2,[['7.207207','s0'],['10.090090','s0'],['12.810248','s1'],['27.328529','s1'],['4.194071','s2'],['4.804118','s2']]],
    [6,0,[['181.865335','board1'],['160.390149','board1'],['180.618258','board2'],['140.175051','board2'],['289.945305','board3'],['114.593717','board3']]]
  ];
  for (const [number,part,aliases] of cases) {
    const reform = guideFor('2025-spring-a-reform-'+number);
    const regular = guideFor('2025-spring-a-'+number);
    const html = questions.find(q=>q.number===number).solution;
    for (const [value,id] of aliases) {
      assert.ok(html.includes(value),number+' / '+value+' exists in the corrected solution');
      assert.equal(reform.resolve(value,part,{math:true}),id);
      assert.ok(reform.cards[id].lines.some(line=>line.includes(value)),number+' / '+value+' appears in its explanation');
      if (number===3 || (number===5 && /^i[012]$/.test(id))) {
        assert.equal(regular.resolve(value,part,{math:true}),id);
        assert.ok(regular.cards[id].lines.some(line=>line.includes(value)));
        if(number===5) assert.equal(reform.resolve(value,2,{math:true}),'conj'+id[1]);
      } else assert.equal(regular.resolve(value,part,{math:true}),undefined);
    }
  }
  const star = guideFor('2025-spring-a-reform-5').cards;
  assert.ok(star.sum.lines.includes('31.208123 − 130.216987 − 27.095872'));
  assert.ok(star.sum.lines.includes('−43.691372 + 11.129571 + 5.326546'));
  assert.ok(star.sum.lines.includes('≈ −126.105'));
  assert.ok(star.sum.lines.includes('≈ −27.235'));
  assert.ok(star.p.lines.includes('P ≈ 7.207207 + 12.810248 + 4.194071'));
  assert.ok(star.q.lines.includes('Q ≈ 10.090090 + 27.328529 − 4.804118'));
  const transformers = guideFor('2025-spring-a-reform-6').cards;
  assert.ok(transformers.first.lines.includes('P ≈ 181.865335 + 180.618258 + 289.945305'));
  assert.ok(transformers.first.lines.includes('Q ≈ 160.390149 + 140.175051 + 114.593717'));
  assert.match(transformers.loss1.source,/24/);
  assert.match(transformers.loss2.source,/24/);
  assert.match(transformers.second.why,/יחס ההספק המדומה בעומס להספק הנקוב/);
});

test('both spring 2025 A Q6 papers traces each model to its own input and the same target angle', () => {
  const {resolve,cards}=guideFor('2025-spring-a-6');
  const reform=guideFor('2025-spring-a-reform-6');
  const html=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a.json',import.meta.url)))[5].solution;
  for(const [v,id] of [['242.48711','board1'],['228.63071','board2'],['311.76915','board3'],
    ['29.932223','loads'],['19.948444','goal'],['230.790934','cap'],['0.005313529','x1'],
    ['4.3380643','x2'],['7.26947','lossP'],['40.1635','i2'],['40.85327','lossQ'],['31.356536','input'],['269.005742','full']]){
    assert.ok(html.includes(v),v);
    assert.equal(resolve(v,3,{math:true}),id);
    assert.ok(cards[id].lines.some(line=>line.includes(v)),id);
    assert.equal(reform.resolve(v,3,{math:true}),id);
    assert.ok(reform.cards[id].lines.some(line=>line.includes(v)),id);
  }
  assert.deepEqual(cards.cap.links,['loads','goal']);
  assert.deepEqual(cards.full.links,['input','goal']);
  assert.deepEqual(cards.input.links,['loads','lossP','lossQ']);
  assert.ok(cards.cap.lines[0]===cards.full.lines[0] && cards.cap.lines[0].includes('tan φ₁ − tan φ₂'));
  assert.match(cards.fault.why,/אומדן בלבד/);
  assert.match(cards.example.source,/375–376/);
  assert.equal(resolve('1000',1),'low');
  assert.equal(resolve('1000',3,{math:true}),undefined);
  assert.match(cards.high.source,/90624/);
  assert.match(reform.cards.high.source,/97162/);
  for(const key of ['grid','t1','t2','row1','row2','row3','high','low','time','goal']){
    assert.notDeepEqual(reform.cards[key].crop,cards[key].crop,key);
  }
  for(const [value,id] of [['85.01647','loss1'],['58.31466','loss2'],['396.234','after']]){
    assert.equal(reform.resolve(value,3,{math:true}),id);
    assert.equal(resolve(value,3,{math:true}),undefined);
  }
});

test('explanations stay within the selected sitting and edition', () => {
  for (const id of ['2025-summer-a-9','2025-summer-a-reform-1','2025-spring-b-reform-10','2025-summer-b-6','2024-spring-a-1','2025-spring-a-10','2025-spring-a-reform-0']) {
    assert.equal(guideFor(id),null);
  }
});

for (const paper of ['spring-a','spring-a-reform','spring-b','spring-b-reform','summer-a']) {
  const reform = paper.endsWith('-reform');
  const guide = n => guideFor('2025-'+paper+'-'+n);
  test(paper+' has a complete explanation graph and valid highlights for every scan', () => {
    const questions = JSON.parse(readFileSync(new URL('../content/exams/2025/'+paper+'.json',import.meta.url)));
    assert.equal(questions.length,paper==='summer-a'?8:9);
    for (const question of questions) {
      const {cards,number,reform:edition} = guide(question.number);
      assert.equal(number,question.number);
      assert.equal(edition,reform);
      const scan = question.original[0];
      const visited = new Set();
      function check(id, trail=[]) {
        assert.ok(!trail.includes(id),trail.join(' → ')+' → '+id);
        if (visited.has(id)) return;
        const c = cards[id];
        assert.ok(c?.label && c.source && c.why,paper+' '+number+' '+id);
        if (Array.isArray(c.crop)) {
          const [x,y,w,h] = c.crop;
          assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=480 && y+h<=480*scan.height/scan.width,id);
          if (c.source.includes('השאלה המקורית')) assert.ok(c.source.endsWith(' '+scan.page));
        }
        for (const link of c.links) check(link,[...trail,id]);
        visited.add(id);
      }
      for (const id of Object.keys(cards)) check(id);
      assert.ok(Object.values(cards).some(c=>c.crop));
    }
  });
}

for (const reform of [false,true]) {
  const b = n => guideFor('2025-spring-b'+(reform?'-reform':'')+'-'+n);
  test('Spring B resolves repeated values by meaning, edition '+reform, () => {
    const {resolve:pool} = b(8);
    assert.equal(pool('30',4,{after:' V DC'}),'selv');
    assert.equal(pool('30',4,{after:' mA'}),'rcd');
    assert.equal(pool('6',2,{text:'d_B=√(6² + 1.5²)',math:true}),'x');
    assert.equal(pool('6',2,{text:'cos(45.86825°) / 6²',math:true}),'height');
    assert.equal(b(4).resolve('500',2),'contact');
    assert.equal(b(4).resolve('500',0),reform?'alt':'size');
    assert.equal(b(9).resolve('400',1),'row3');
    assert.equal(b(9).resolve('400',0),'tr');
    assert.equal(b(2).resolve('3',1,{root:true}),'root');
    assert.equal(b(2).resolve('400',1,{before:'עמ׳ '}),undefined);
    assert.equal(b(1).resolve(reform?'1.5':'10',1),'pe');
    if(reform){
      assert.equal(b(1).resolve('1.5',0,{text:'קרקע 1.5 K·m/W'}),'soil');
      assert.equal(b(1).resolve('1.5',0,{text:'1.5 ממ״ר בקרקע'}),'wire');
      assert.equal(b(1).resolve('1.50',2),'insulation');
      assert.equal(b(6).resolve('35',1,{text:'58×35'}),'BCSize');
      assert.equal(b(6).resolve('35',1,{text:'CD 35 m',cell:'35'}),'length');
    }
  });

  test('Spring B results lead back to inputs in their own paper, edition '+reform, () => {
    const paths = [['limit','graph'],['ik','length'],['tap','plate'],['drop','row5'],
      [reform?'c60':'voltage',reform?'goal':'open'],reform?['rated','B']:['size','tray'],
      ['read','ct'],['edge','lux'],['switch','small']];
    for(const [i,[from,to]] of paths.entries()){
      const {cards}=b(i+1);
      const reaches=id=>id===to || cards[id].links.some(reaches);
      assert.ok(reaches(from),from+' → '+to);
    }
    const current = (reform?11000:22000)/(Math.sqrt(3)*400*.95);
    assert.equal(b(1).resolve(current.toFixed(2),0),'ib');
    const angle = d => Math.atan(d/6);
    const I = 200*36/(2*Math.cos(angle(6))**3+4*Math.cos(angle(Math.hypot(6,7)))**3);
    const E = 2*I*Math.cos(angle(Math.hypot(6,1.5)))**3/36;
    assert.equal(b(8).resolve(E.toFixed(2),2),'edge');
    const q6 = reform?8.7988*(480/400)**2:65*736/(.9*Math.sqrt(3)*400*.85);
    assert.equal(b(6).resolve(q6.toFixed(2),reform?4:1),reform?'rated':'ib');
    assert.equal(b(6).resolve(reform?'90.26':'12.67',0),undefined);
  });

  const paper = reform ? 'spring-a-reform' : 'spring-a';
  const guide = n => guideFor('2025-'+paper+'-'+n);
  test(paper+' distinguishes identical values by part, units and calculation', () => {
    const house = guide(1), plant = guide(4), lighting = guide(8), day = guide(9);
    assert.equal(house.resolve('25',1),'tape');
    assert.equal(house.resolve(reform?'20':'25',3),'breaker');
    assert.equal(house.resolve('10',3,{after:'%'}),'low');
    assert.equal(house.resolve('10',3,{math:true}),'trip');
    assert.equal(house.cards.soil.label,reform?'35 °C':'40 °C');
    assert.equal(plant.resolve('300',1),'four');
    assert.equal(plant.resolve('0.75',1),'group');
    assert.equal(plant.resolve('0.75',0,{text:'22.5'}),'other');
    assert.ok(plant.cards[reform?'backup':'duration']);
    assert.equal(lighting.resolve('0.87',3,{math:true,text:String.raw`I_z=20\cdot0.87=17.4\ \mathrm A`}),'temp');
    assert.equal(lighting.resolve('0.87',3,{math:true,text:String.raw`I_b=0.87\ \mathrm A<17.40\ \mathrm A`}),'current');
    assert.equal(lighting.resolve('0.87',3,{math:true,text:String.raw`0.87\%`}),'percent');
    assert.equal(lighting.resolve('100',2),'eff');
    assert.equal(lighting.resolve('100',3,{math:true,text:'90+10=100'}),'length');
    assert.equal(lighting.resolve('100',3,{math:true,text:'2/230 × 100'}),null);
    assert.equal(lighting.resolve('20',3,{before:'עמ׳ '}),undefined);
    assert.equal(day.resolve('0.92',0),'period1');
    assert.equal(day.resolve('0.92',3),'goal');
  });

  test(paper+' follows the results back to the relevant inputs in this version', () => {
    const roots = ['years','peak','generator',reform?'backup':'duration','pf',reform?'full':'cap','meter','edge','solar'];
    const expected = ['bill','gen','goal','motors','z1','row1','ratio','flux','pv'];
    roots.forEach((id,i)=>{
      const {cards} = guide(i+1);
      const reaches = key => key===expected[i] || cards[key].links.some(reaches);
      assert.ok(reaches(id),id);
    });
    if (!reform) {
      for (const [value,id] of [['172.502150183','after'],['2418.67175','loss'],['232.19483','loss'],['2650.87','loss']]) {
        assert.equal(guide(3).resolve(value,2),id);
        assert.ok(guide(3).cards[id].lines.some(line=>line.replaceAll(',','').includes(value)));
      }
      assert.equal((3*(172.502150183**2*110+77**2*53)/(58*70)).toFixed(2),'2650.87');
      const cap=(222.751337623-352.5*Math.tan(Math.acos(.93))).toFixed(5);
      assert.equal(cap,'83.43442');
      assert.equal(guide(4).resolve(cap,2),'cap');
      assert.ok(guide(4).cards.cap.lines.some(line=>line.includes(cap)));
      assert.equal(guide(4).resolve('222.751337623',2),'q');
      assert.equal(guide(4).resolve('139.316914456',2),'target');
    }
    assert.equal(guide(7).cards.an.label,reform?'20 kV':'0 V');
    assert.equal(guide(7).resolve('20',0,{text:'0.170 × 20 km'}),'cable');
    assert.equal(guide(7).resolve('20',0,{text:'20 kV'}),'line');
    const I = 4*5000/(2*Math.PI), h = Math.sqrt(I/80);
    const E = I*Math.cos(Math.atan(10/h))**3/h**2;
    assert.equal(guide(8).resolve(E.toFixed(2),1),'edge');
    const Q = (P,pf) => P*Math.tan(Math.acos(pf));
    const W = 6*Q(135,.82)+10*Q(230,.92)+2*Q(230,.84)+6*Q(135,.86);
    const pf = reform ? 120/Math.hypot(120,Q(230,.92)) : 3280/Math.hypot(3280,W);
    assert.equal(guide(9).resolve(pf.toFixed(4),4),'solar');
  });
}

const summer = n => guideFor('2025-summer-a-'+n);

test('Summer A distinguishes equal numbers by units, part and electrical meaning', () => {
  const math = text => ({text,math:true});
  assert.equal(summer(1).resolve('50',0),'soil');
  assert.equal(summer(1).resolve('50',2),'period');
  assert.equal(summer(1).resolve('1.10',0),'factors');
  assert.equal(summer(1).resolve('1.1',2),'ik');
  assert.equal(summer(2).resolve('28.16343',0),'i0');
  assert.equal(summer(2).resolve('28.16343',1),'conj0');
  assert.equal(summer(2).resolve('3',0,{root:true}),'root');
  assert.equal(summer(2).resolve('3',0,math('3-j4')),'z2');
  assert.equal(summer(3).resolve('25',0),'cable');
  assert.equal(summer(3).resolve('25',2),'charger');
  assert.equal(summer(4).resolve('400',1,{after:' A'}),'switch');
  assert.equal(summer(4).resolve('400',1,{after:' וולט'}),'u');
  assert.equal(summer(4).resolve('185',3),'single');
  assert.equal(summer(5).resolve('120',1,{after:' kVA'}),'C');
  assert.equal(summer(5).resolve('120',1,{after:' mm²'}),'wire');
  assert.equal(summer(6).resolve('7',2,math('0.32+7+0.00140+0.57143+3.2')),'source');
  assert.equal(summer(6).resolve('7',2,math('0.08 × 50 ÷ 7')),'first');
  assert.equal(summer(7).resolve('20',0),'network');
  assert.equal(summer(7).resolve('22',0),'plate');
  assert.equal(summer(8).resolve('8',1,math('h=8')),'height');
  assert.equal(summer(8).resolve('8',1,{before:'עמ׳ '}),undefined);
});

test('Summer A results link back to the printed data and the relevant assumptions', () => {
  const paths = [['larger','settings'],['result','z2'],['limit','charger'],['idle','tr'],
    ['saving','length'],['stress','bar'],['fault','given'],['A','mid']];
  paths.forEach(([start,end],i)=>{
    const {cards}=summer(i+1);
    const reaches=id=>id===end || cards[id].links.some(reaches);
    assert.ok(reaches(start),start+' → '+end);
    assert.ok(cards[end].crop);
  });
  assert.match(summer(7).cards.inclusive.why,/כבר כוללים/);
  assert.match(summer(8).cards.mid.why,/מניחים/);
});

test('Summer A keeps the tie-line losses at full precision until summation', () => {
  const U = Math.sqrt(3)*400;
  const current = (I,pf) => [I*pf,-I*Math.sqrt(1-pf*pf)];
  const a = current(100,.9), b = current(77000/(U*.83),.83), c = current(120000/U,.94);
  const left = a.map((x,i)=>x+b[i]);
  const loss = (I,L) => 3*Math.hypot(...I)**2*L/(58*120);
  const open = loss(left,55)+loss(c,60);
  const feed = left.map((x,i)=>(127*x+60*c[i])/182);
  const tie = feed.map((x,i)=>x-left[i]);
  const closed = loss(feed,55)+loss(tie,67)+loss(c.map((x,i)=>x-tie[i]),60);
  assert.equal(open.toFixed(3),'2066.616');
  assert.equal(summer(5).resolve(open.toFixed(3),1),'lossOpen');
  assert.equal(summer(5).resolve(closed.toFixed(2),3),'lossClosed');
  assert.equal(summer(5).resolve((open-closed).toFixed(2),3),'saving');
  const q=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)))[4];
  assert.ok(q.solution.includes(open.toFixed(3)));
});

test('Summer A sports fields use four lamps per pole and three distinct paths to B', () => {
  const I = 4*150*400/(2*Math.PI);
  const E = r => I*8/(r*r+64)**1.5;
  const atA = E(22.5)+2*E(7.5);
  const atB = E(15)+E(Math.hypot(15,15))+E(Math.hypot(15,30));
  assert.equal(summer(8).resolve(atA.toFixed(2),1),'A');
  assert.equal(summer(8).resolve(atB.toFixed(2),2),'B');
  assert.deepEqual(summer(8).cards.B.links,['B1','B2','B3']);
});

test('horsepower conversions across the exam bank follow the cited machines formula sheet', () => {
  const read = file => JSON.parse(readFileSync(new URL('../content/exams/'+file+'.json',import.meta.url)));
  const expected = new Map([
    ['2018/summer-a/6',15*16*736/1000],
    ['2021/spring-b/2',25*736],
    ['2021/spring-b/4',100*736],
    ['2021/spring-b/6',3*736],
    ['2021/spring-b/8',20*736],
    ['2022/summer-b/3',150*736],
    ['2025/spring-b/6',65*736]
  ]);
  for (const {year,id} of read('catalog').papers) {
    for (const {number,solution} of read(year+'/'+id)) {
      const path = [year,id,number].join('/');
      // Ignore SVG coordinates and unrelated decimals such as 0.7467 Ω.
      const text = solution.replace(/<svg\b[^>]*>.*?<\/svg>/gs,'').replace(/<[^>]*>/g,' ');
      if (/(?:\bHP\b|כ[״"]ס|כו?ח סוס)/i.test(text))
        assert.doesNotMatch(text,/(?:\\cdot|[×·=≈])\s*(?:0\.)?746(?!\d)|\b746\s*(?:W|ואט)/i,path);
      if (!expected.has(path)) continue;
      assert.ok(solution.includes('מכונות חשמל והינע, מרץ 2025, עמ׳ 20, סעיף 2.2'),path);
      assert.ok(solution.includes('#page=20'),path);
      assert.match(solution,/\\cdot(?:0\.)?736(?!\d)/,path);
      assert.ok(solution.includes('='+expected.get(path)+'\\'),path);
      const guide=guideFor([year,id,number].join('-'));
      if (guide) {
        const key=guide.resolve(year===2018?'0.736':'736',0,{math:true});
        assert.match(guide.cards[key].source,/עמ׳ 20, סעיף 2\.2/,path);
      }
      expected.delete(path);
    }
  }
  assert.deepEqual([...expected.keys()],[]);
});

for(const code of ['spring-a','spring-a-reform']) test(code+' 2025 Q3 respects switch states, the signed reactive term and unrounded segment currents', () => {
  const paper = JSON.parse(readFileSync(new URL('../content/exams/2025/'+code+'.json',import.meta.url)));
  const {number,solution} = paper[2];
  const {resolve,cards} = guideFor('2025-'+code+'-3');
  assert.equal(number,3);
  const rows = [...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(rows.length,33);
  const r = String.raw;
  assert.ok(rows[0].includes(r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`));
  assert.equal(rows[3],r`I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}`);
  assert.ok(rows[5].includes(rows[3]));
  assert.match(rows[6], /I_\{BA\}=0.*I_\{CB\}.*I_B.*I_\{DC\}/);
  assert.equal(rows[12],rows[28]);
  assert.ok(rows[12].includes(r`\Delta U_a=\frac{\sqrt{3}\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`));
  assert.ok(rows[12].includes(r`\Delta U_r=\frac{\sqrt{3}\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`));
  assert.ok(rows[18].includes(r`I_C=\frac{Q}{\sqrt{3}\cdot U}`));
  assert.equal(rows[23],r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n}I_i^2\cdot l_i`);
  assert.match(rows[24],/110.*77\^2.*53.*0\^2.*25/);
  const {sqrt,hypot} = Math, s3 = sqrt(3);
  const lag = (amps,pf) => [amps*pf,-amps*sqrt(1-pf**2)];
  const add = ([a,x],[b,y]) => [a+b,x+y];
  const drop = ([a,x],len) => s3*len*(a/(58*70)-x*0.12/1000);
  const b=lag(77,.92), c=lag(60000/(s3*400*.707),.707), d=lag(25000/(s3*400),.94);
  const dc=add(b,c), ab=add(dc,d), bc=add(c,d);
  const u=drop(dc,110), cap=(u-(419-410))/(s3*.12*.110);
  const corrected=add(dc,[0,cap]);
  assert.ok(Math.abs(419-drop(corrected,110)-410)<1e-10);
  const loss=3*(hypot(...corrected)**2*110+77**2*53)/(58*70);
  const start=410+drop(ab,25)+drop(bc,53);
  for(const [idx,val,digits,id] of [
    [8,dc[0],5,'dc'],[8,-dc[1],5,'dc'],[14,u,5,'drop'],
    [17,cap,4,'icap'],[19,cap*s3*400/1000,3,'cap'],[22,-corrected[1],5,'after'],
    [24,hypot(...corrected),9,'after'],[25,loss,2,'loss'],
    [29,drop(ab,25),6,'dropab'],[30,drop(bc,53),6,'dropbc'],[32,start,5,'generator']
  ]) {
    const value=val.toFixed(digits);
    assert.ok(rows[idx].includes(value),idx+' / '+value);
    assert.equal(resolve(value,idx>=26?3:idx>=20?2:idx>=9?1:0),id);
    assert.ok(cards[id].lines.some(l=>l.replaceAll(',','').includes(value)),id);
  }
  assert.equal(resolve('25',0,{after:' קילו־וולט־אמפר'}),'d');
  assert.equal(resolve('25',2,{math:true}),'length');
  assert.equal(resolve('25',3,{math:true}),'length');
  assert.equal(resolve('32088.96',1),'cap');
  assert.equal(resolve('2650.86',2),undefined);
  assert.ok(rows[19].includes(r`32088.96\ \mathrm{var}`));
  assert.ok(rows[19].includes(r`32.089\ \mathrm{kvar}`));
  assert.ok(cards.cap.source.includes('16'));
  if(code==='spring-a-reform'){
    assert.equal(resolve('10.06',1),'drop');
    assert.equal(resolve('6.53',3),'generator');
    assert.deepEqual(paper[2].original,[{page:4,width:1702,height:1818}]);
    assert.notDeepEqual(cards.u.crop,guideFor('2025-spring-a-3').cards.u.crop);
  }
  const defaults=[...solution.matchAll(/data-study-view="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(defaults,code==='spring-a'?['grid','cap','lag','gen']:['v1','lag']);
  assert.match(solution,/אספקה חלופית.*26\(א\).*26\(ב\).*לוח החיבורים.*314.*315/);
  assert.doesNotMatch(solution,/שינויים יסודיים/);
});

test('regular Spring A 2025 Q2 keeps both sources, rounds the reactor up and checks both tie directions', () => {
  const paper = JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a.json',import.meta.url)));
  const {number,solution} = paper[1];
  assert.equal(number,2);
  const {cards,resolve} = guideFor('2025-spring-a-2');
  const rows = [...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const r = String.raw;
  assert.equal(rows.length,49);
  assert.ok(rows[0].includes(r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`));
  assert.equal(rows[1],r`X_G=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`);
  assert.ok(rows[6].includes(r`I_{shok}=\sqrt{2}\cdot I_{K\Sigma}\cdot K_{shok}`));
  assert.equal(rows[8],r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`);
  assert.equal(rows[11],r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`);
  assert.equal(rows[14],r`R_{TR}=\frac{\Delta P_{\mathrm{cu}}\cdot U_n^2}{S_n^2}`);
  assert.equal(rows[17],r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`);
  assert.ok(rows[32].includes(r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`));
  for (const i of [4,23,25,37,42,48]) {
    assert.ok(rows[i].includes(r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt{3}\cdot Z_k}`));
  }
  const {sqrt,hypot,PI} = Math;
  const xA = 11*6.9**2/(100*(3/0.8))/2;
  const peakA = sqrt(2)*1.1*6.9/(sqrt(3)*xA)*2;
  const xG = xA*(400/6900)**2*1000;
  const zT = .08*400**2/3500, resistance = 23*400**2/3500**2;
  const xT = sqrt(zT**2-resistance**2);
  const supply = 1.1*400/sqrt(3);
  const limit = sqrt((supply/15)**2-resistance**2) - xT - xG;
  const current = xL => supply/hypot(resistance,xT+xG+xL);
  assert.ok(current(10.94149)>15 && current(10.9415)<15);
  const henry = f => Math.ceil(limit*1000/(2*PI*f)*100)/100;
  for (const f of [50,60]) {
    const rounded = henry(f).toFixed(2);
    assert.ok(solution.includes(rounded+' מיקרו־הנרי'));
    assert.equal(resolve(rounded,2),'inductance');
  }
  // Sum the branch admittances before adding the common generator reactance.
  const x1 = xT+limit, z1 = hypot(resistance,x1);
  const g = resistance/z1**2 + resistance/zT**2;
  const b = -x1/z1**2 - xT/zT**2;
  const total = supply/hypot(g/(g*g+b*b), xG-b/(g*g+b*b));
  const sum = hypot(2*resistance,x1+xT);
  for (const [index,val,places,id] of [[7,peakA,2,'peak'],[24,current(0),2,'ib'],
    [31,limit,8,'coil440'],[43,total,5,'eq'],[45,total*z1/sum,2,'split'],
    [47,total*zT/sum,2,'split'],[48,current(0),2,'backup']]) {
    const value = val.toFixed(places);
    assert.ok(rows[index].includes(value),index+' / '+value);
    assert.equal(resolve(value,index>=38?3:index>=25?2:index>=8?1:0),id);
    assert.ok(cards[id].lines.some(l=>l.includes(value)),id);
  }
  for (const mode of ['a','b','limit','right','left','backup','upper']) {
    assert.equal(solution.split('data-layer="'+mode+'"').length,2);
  }
  assert.equal(resolve('50',2),'inductance');
  assert.equal(resolve('50',3),'breaker');
  assert.equal(guideFor('2025-spring-a-reform-2').resolve('29.03',2),undefined);
});

test('regular Spring A 2025 Q1 distinguishes feeder overload, earth faults and conditional PV savings',()=>{
  const paper=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a.json',import.meta.url)));
  const {solution}=paper.find(q=>q.number===1);
  const {cards,resolve}=guideFor('2025-spring-a-1');
  const math=solution.split('<details class="worked-part">').slice(1).map(part=>
    [...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(([,tex])=>tex).join('\n'));
  assert.equal(math.length,5);
  for (const [part,formula] of [
    [0,String.raw`I_b\le I_n\le I'_z`],
    [0,String.raw`I_2\le 1.45\times I'_z`],
    [0,String.raw`I'_z=I_z\times c`],
    [3,String.raw`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`],
    [3,String.raw`I_{kmin}=\frac{0.9\cdot U_{ph}}{Z_L+Z_N}`],
    [4,String.raw`W_{ya}=\sum P_i\cdot t_i`],
    [4,String.raw`C_W=\Delta W\cdot M`],
    [4,String.raw`C_{Wn}=\Delta W\cdot M\cdot n`],
    [4,String.raw`B=b\cdot Q_C`],
    [4,String.raw`C_{Qn}=b\cdot Q_C\cdot\left(1+\frac{K\%}{100}\cdot n\right)`],
    [4,String.raw`C_{Wn}=C_{Qn}`]
  ]) assert.ok(math[part].includes(formula),formula);
  const main=63, c=.91*1, small=57*c, chosen=73*c, trip=10*25;
  const cost=50000, annual=1060*12, gross=annual*.6, expense=cost*5/100, net=gross-expense;
  assert.ok(small<main && main<chosen);
  for(const [part,id,values] of [
    [0,'min',[(main/c).toFixed(2)]],
    [0,'wire',[small.toFixed(2),chosen.toFixed(2)]],
    [0,'tripTest',[(1.45*main).toFixed(2),(1.45*chosen).toFixed(4)]],
    [3,'trip',[String(trip)]],[3,'loop',[(230/trip).toFixed(2)]],
    [3,'low',[(.9*230/trip).toFixed(3)]],
    [4,'annual',[String(annual)]],[4,'gross',[String(gross)]],
    [4,'expense',[String(expense)]],[4,'net',[String(net)]],
    [4,'years',[(cost/net).toFixed(4),(cost/net).toFixed(2)]]
  ]) for (const value of values) {
    assert.ok(math[part].match(/\d+(?:\.\d+)?/g).includes(value),id+': '+value);
    assert.equal(resolve(value,part,{math:true}),id,value);
  }
  assert.ok(math[4].includes('C_{net}='+(annual*(.6-.6)-expense)));
  assert.equal(resolve('0',4,{math:true}),'noReturn');
  assert.match(cards.tripTest.source,/372.*373/);
  assert.match(cards.loop.source,/עמ׳ 11/);
  assert.match(cards.annual.source,/עמ׳ 20/);
  assert.match(cards.years.source,/עמ׳ 16–17/);
  assert.equal(guideFor('2025-spring-a-reform-1').resolve('96.3235',0),undefined);
});

test('97162 spring A Q1 uses the reform feeder, C20 and both stated-price interpretations', () => {
  const [q]=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a-reform.json',import.meta.url)));
  const {cards,resolve}=guideFor('2025-spring-a-reform-1');
  const parts=q.solution.split('<details class="worked-part">').slice(1);
  const math=parts.map(part=>[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]).join('\n'));
  assert.equal(q.number,1);
  assert.equal(q.page,2);
  assert.equal(parts.length,5);
  assert.match(parts[0],/35°C.*הערה 4 בעמ׳ 400.*אינם חלים על שיטה ל׳/);
  assert.match(parts[1],/תקנה 35, עמ׳ 231.*לפחות 25 ס״מ/);
  assert.match(parts[2],/PEN.*TN-C-S.*PE.*PEN/);
  assert.match(parts[3],/C20.*8\(ג\)\(2\).*204.*Eaton.*2025.*עמ׳ 10/);
  assert.match(parts[4],/11\.5 קילוואט.*0\.3.*חסרים נתוני תפוקה וזיכוי/);
  assert.doesNotMatch(q.solution,/C25|40°C|0\.91|0\.92|96\.3235|15 קילוואט/);
  for (const [part,source] of [
    [0,String.raw`I_b\le I_n\le I'_z`],
    [0,String.raw`I_2\le 1.45\times I'_z`],
    [0,String.raw`I'_z=I_z\times c`],
    [3,String.raw`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`],
    [3,String.raw`I_{kmin}=\frac{0.9\cdot U_{ph}}{Z_L+Z_N}`],
    [4,String.raw`W_{ya}=\sum P_i\cdot t_i`],
    [4,String.raw`C_W=\Delta W\cdot M`],
    [4,String.raw`C_{Wn}=\Delta W\cdot M\cdot n`],
    [4,String.raw`B=b\cdot Q_C`],
    [4,String.raw`C_{Qn}=b\cdot Q_C\cdot\left(1+\frac{K\%}{100}\cdot n\right)`],
    [4,String.raw`C_{Wn}=C_{Qn}`]
  ]) assert.ok(math[part].includes(source),source);
  const main=63, c=.96, rejected=57*c, chosen=73*c, trip=10*20;
  const annual=1060*12, gross=annual*.60, cost=50000, expense=cost*5/100, net=gross-expense;
  assert.ok(rejected<main && main<=chosen && 1.45*main<=1.45*chosen);
  for (const [part,id,values] of [
    [0,'min',[(main/c).toFixed(3)]],
    [0,'wire',[rejected.toFixed(2),chosen.toFixed(2)]],
    [0,'tripTest',[(1.45*main).toFixed(2),(1.45*chosen).toFixed(3)]],
    [3,'trip',[String(trip)]],[3,'loop',[(230/trip).toFixed(2)]],
    [3,'low',[(.9*230/trip).toFixed(3)]],
    [4,'annual',[String(annual)]],[4,'gross',[String(gross)]],
    [4,'expense',[String(expense)]],[4,'net',[String(net)]],
    [4,'years',[(cost/net).toFixed(4),(cost/net).toFixed(2)]]
  ]) for (const value of values) {
    assert.ok(math[part].match(/\d+(?:\.\d+)?/g).includes(value),id+' '+value);
    assert.equal(resolve(value,part,{math:true}),id,value);
  }
  assert.ok(math[4].includes('0-'+expense+'='+(annual*(.60-.60)-expense)));
  assert.equal(resolve('0',4,{math:true}),'noReturn');
  assert.equal(resolve('11.5',4),'solar');
  assert.equal(resolve('2.5',0),'soil');
  assert.equal(resolve('40',1),'width');
  assert.equal(resolve('101.616',0),'tripTest');
  assert.equal(guideFor('2025-spring-a-1').resolve('101.616',0),undefined);
  assert.match(cards.tripTest.source,/372.*373/);
  assert.match(cards.factor.source,/381.*400/);
  assert.match(cards.loop.source,/עמ׳ 11/);
  assert.match(cards.annual.source,/עמ׳ 20/);
  assert.match(cards.years.source,/עמ׳ 16–17/);
});

test('65 HP star-delta feeder keeps the terminal fault multiple and starting currents in sync', () => {
  const {cards}=guideFor('2025-spring-b-6');
  const amps=65*736/(.90*Math.sqrt(3)*400*.85);
  assert.ok(cards.curve.lines[0].includes((2000/amps).toFixed(2)));
  assert.ok(cards.winding.label.includes((amps/Math.sqrt(3)).toFixed(2)));
  for (const a of [6.5*amps,6.5*amps/3]) assert.ok(cards.start.label.includes(a.toFixed(2)));
});

test('regular Spring B 2025 Q6 uses unrounded motor and cable currents throughout the shared solution',()=>{
  const paper=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-b.json',import.meta.url)));
  const {solution}=paper.find(q=>q.number===6);
  const {cards,resolve}=guideFor('2025-spring-b-6');
  const parts=solution.split('<details class="worked-part">').slice(1);
  assert.equal(parts.length,5);
  const math=parts.map(part=>[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)]
    .map(([,tex])=>tex).join('\n'));
  const output=65*736, input=output/.90, line=input/(Math.sqrt(3)*400*.85);
  const direct=6.5*line, factor=.91*.77, breaker=100;
  const small=140*factor, chosen=180*factor, limit=1.45*chosen;
  assert.ok(line<small && small<breaker && breaker<chosen);
  const lossRatio=(1/57)/(1/34);
  for (const [part,id,values] of [
    [0,'phase',[(400/Math.sqrt(3)).toFixed(2)]],
    [1,'power',[String(output),input.toFixed(2)]],
    [1,'ib',[line.toFixed(2)]],
    [1,'winding',[(line/Math.sqrt(3)).toFixed(2)]],
    [2,'start',[direct.toFixed(2),(direct/3).toFixed(2)]],
    [2,'factors',[factor.toFixed(4)]],
    [2,'size',[(breaker/factor).toFixed(2),small.toFixed(3),chosen.toFixed(3),chosen.toFixed(2)]],
    [2,'trip',[String(1.3*breaker),limit.toFixed(4),limit.toFixed(2)]],
    [3,'loss',[lossRatio.toFixed(5),(100*lossRatio).toFixed(2),(100*(1-lossRatio)).toFixed(2)]]
  ]) {
    const numbers=math[part].match(/\d+(?:\.\d+)?/g);
    for(const value of values) {
      assert.ok(numbers.includes(value),id+' missing from calculation: '+value);
      assert.equal(resolve(value,part,{math:true}),id,value);
    }
  }
  // Reusing the two-decimal display would produce 586.69 A and 182.89 A.
  for(const stale of [(6.5*Number(line.toFixed(2))).toFixed(2),(1.45*Number(chosen.toFixed(2))).toFixed(2)]) {
    assert.ok(!parts[2].includes(stale),stale);
    assert.equal(resolve(stale,2,{math:true}),undefined);
  }
  assert.ok(cards.trip.label.includes(limit.toFixed(2)));
  assert.ok(cards.trip.lines.some(l=>l.includes(chosen.toFixed(3)) && l.includes(limit.toFixed(4))));
  assert.match(cards.ib.source,/פברואר 2026, עמ׳ 20/);
  assert.match(cards.start.source,/עמ׳ 28, סעיף 2\.7/);
  for (const range of ['5–10','12–18']) {
    assert.ok(parts[4].includes(range));
    assert.ok(cards.curve.lines.some(l=>l.includes(range+' ms')));
  }
  assert.doesNotMatch(parts[4],/10–18/);
});

test('regular Spring B 2025 Q7 separates CT ratings, the neutral-current limit and the 42-ohm check',()=>{
  const paper=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-b.json',import.meta.url)));
  const {solution}=paper.find(q=>q.number===7);
  const {cards,resolve}=guideFor('2025-spring-b-7');
  const math=solution.split('<details class="worked-part">').slice(1).map(part=>
    [...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(([,tex])=>tex).join('\n'));
  assert.equal(math.length,5);
  for(const [part,formula] of [
    [1,String.raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`],
    [1,String.raw`K_r=\frac{I_{pr}}{I_{sr}}=\frac{N_2}{N_1}`],
    [3,String.raw`U_{line}=\sqrt3\cdot U_{ph}`],
    [3,String.raw`X_s=\frac{U_n^2}{S_k}`],
    [3,String.raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`],
    [3,String.raw`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`],
    [3,String.raw`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`]
  ]) assert.ok(math[part].includes(formula),formula);
  const hv=9000/(Math.sqrt(3)*33), lv=9000/(Math.sqrt(3)*7.2);
  const phase=7200/Math.sqrt(3), x=10*7200**2/(100*9e6), limit=100;
  const min=Math.sqrt((phase/limit)**2-x*x), resistor=Math.ceil(min);
  const current=phase/Math.hypot(resistor,x), ratio=150/5;
  assert.ok(150<hv && hv<200 && 600<lv && lv<750);
  assert.ok(current<limit && phase/Math.hypot(resistor-1,x)>limit);
  for(const [part,id,values] of [
    [1,'currents',[hv.toFixed(2),lv.toFixed(2)]],
    [1,'choice',['200','750',(hv*5/200).toFixed(2),(lv*5/750).toFixed(2)]],
    [3,'phase',[phase.toFixed(2)]],
    [3,'x',[x.toFixed(3)]],
    [3,'res',[min.toFixed(4),min.toFixed(2),String(resistor)]],
    [3,'actual',[current.toFixed(2)]],
    [4,'read',[(limit/ratio).toFixed(2),(current/ratio).toFixed(2)]]
  ]) for(const value of values) {
    assert.ok(math[part].match(/\d+(?:\.\d+)?/g).includes(value),id+': '+value);
    assert.equal(resolve(value,part,{math:true}),id,value);
  }
  // Rounding the phase voltage to 4156.92 V first gives 98.96 A instead of 98.97 A.
  const early=(Number(phase.toFixed(2))/Math.hypot(resistor,x)).toFixed(2);
  assert.ok(!math[3].match(/\d+(?:\.\d+)?/g).includes(early));
  for(const n of ['150','5']) {
    assert.equal(resolve(n,1),'list');
    assert.equal(resolve(n,4),'ct');
  }
  assert.equal(resolve('100',3,{text:'100 × 9000000'}),'ukPct');
  assert.equal(resolve('100',3),'limit');
  assert.match(cards.choice.source,/Schneider.*111/);
  assert.equal(cards.read.source,cards.choice.source);
  assert.match(cards.actual.source,/עמ׳ 11, 22/);
});

test('reform hospital source cards follow the total current, parallel impedance and switching times',()=>{
  const {resolve,cards}=guideFor('2025-spring-b-reform-4');
  assert.match(cards.ib.source,/עמ׳ 20/);
  assert.match(cards.drop.source,/עמ׳ 6 · סעיף 2\.1/);
  for (const [id,values] of Object.entries({
    sum:['125.6449367','303.79962'],angle:['0.91046855','0.41357832'],ib:['438.49698','438.50'],
    pair:['390.64'],split:['146.17'],size:['148.96','446.88'],trip:['647.976','743.44'],
    rx:['0.01389474','0.0048','0.00463158','0.0016'],drop:['3.7053166','3.71','0.926329','0.93','396.29'],
    area:['0.00505773','86.996'],alt:['250.63','512.715','512.72','0.00366667','3.03808','3.04','0.76']
  })) for (const value of values) {
    assert.equal(resolve(value,0,{math:true}),id,value);
    assert.ok(cards[id].lines.some(line=>line.includes(value)),value);
  }
  for (const id of ['drop','area','alt']) {
    assert.ok(cards[id].lines.includes('ΔU = √3 × I × (RL × cos φ + XL × sin φ)'));
    assert.doesNotMatch(cards[id].lines.join(' '),/PR|QX|P × R/);
  }
  assert.equal(resolve('3',0,{math:true,root:true}),'root');
  assert.equal(resolve('3',0,{math:true,text:'438.49698 / 3'}),'split');
  assert.equal(resolve('257',0,{math:true,text:'2 × 257 × 0.95 × 0.80'}),'pair');
  assert.equal(resolve('257',0,{math:true,text:'3 × 257 × 0.95 × 0.70'}),'alt');
  assert.equal(resolve('120',0),'alt');
  for (const value of ['30','0.6','0.2','1.0','120','240']) assert.equal(resolve(value,4),'timing');
  assert.equal(resolve('100',3,{text:'MCCB 100 A'}),'isolation');
  assert.equal(resolve('100',0,{math:true}),'limit');
  assert.equal(resolve('100',0,{cell:'100',text:'בתי תקע 100 × 3.6'}),'row6');
  assert.equal(resolve('438.40663',0),undefined);
  assert.equal(resolve('4.05',0),undefined);
});

test('regular hospital source cards follow the total current, parallel impedance and switching times',()=>{
  const {resolve,cards}=guideFor('2025-spring-b-4');
  assert.match(cards.ib.source,/עמ׳ 20/);
  assert.match(cards.drop.source,/עמ׳ 6 · סעיף 2\.1/);
  for (const [id,values] of Object.entries({
    sum:['126.3714366','303.73702'],angle:['0.90933926','0.41605542'],ib:['438.40663','438.41'],
    pair:['390.64'],largest:['634.79'],split:['109.60'],size:['138.32','553.28'],trip:['802.256','743.44'],
    rx:['0.01852632','0.0064','0.00463158','0.0016'],drop:['3.703591','3.704','0.925898','0.926','396.30'],
    area:['0.00506085','86.942'],alt:['250.63','512.715','512.72','0.00488889','0.00213333','4.049759','4.05','1.01244']
  })) for (const value of values) {
    assert.equal(resolve(value,0,{math:true}),id,value);
    assert.ok(cards[id].lines.some(line=>line.includes(value)),value);
  }
  for (const id of ['drop','area','alt']) {
    assert.ok(cards[id].lines.includes('ΔU = √3 × I × (RL × cos φ + XL × sin φ)'));
    assert.doesNotMatch(cards[id].lines.join(' '),/PR|QX|P × R/);
  }
  assert.equal(resolve('3',0,{math:true,root:true}),'root');
  assert.equal(resolve('4',0,{math:true,text:'438.40663 / 4 ≈ 109.60'}),'split');
  assert.equal(resolve('257',0,{math:true,text:'2 × 257 × 0.95 × 0.80'}),'pair');
  assert.equal(resolve('257',0,{math:true,text:'3 × 257 × 0.95 × 0.70'}),'alt');
  assert.equal(resolve('120',0),'alt');
  for (const value of ['30','0.6','0.2','1.0','120','240']) assert.equal(resolve(value,4),'timing');
  for (const value of ['5','22.5','340','50','63','70'])
    assert.equal(resolve(value,3,{text:'5 kVA gL 50 A C63 MCCB 70 A'}),'isolation');
  assert.equal(resolve('90',4),'fire');
  assert.equal(resolve('2',1,{text:'מקבוצה 2'}),'group');
  assert.equal(resolve('30',0,{text:'30°C עד 40°C'}),'route');
  assert.equal(resolve('257',0,{text:'120 257 634.79'}),'largest');
  assert.equal(resolve('360',0,{text:'3 × 120 = 360, 4 × 95 = 380'}),'copper');
  assert.equal(resolve('4',0,{text:'4 V, 360 mm², 380 mm²',after:' V'}),'limit');
  assert.equal(resolve('90',0,{text:'טמפרטורה'}),'factors');
  assert.equal(resolve('80',0,{cell:'80',text:'מיזוג אוויר 1 × 80'}),'row3');
  assert.equal(resolve('80',0,{math:true,text:'80 ÷ 1000'}),'route');
  assert.equal(resolve('4',0,{math:true,text:'4 × 138.32'}),'size');
  assert.equal(resolve('4',0,{math:true,text:'R_1 ÷ 4'}),'rx');
  assert.equal(resolve('4',0,{math:true,text:'4 R_{lim}'}),'area');
  assert.equal(resolve('4',0,{math:true,text:'400 × 1 / 100 = 4'}),'limit');
  assert.equal(resolve('438.49698',0),undefined);
  assert.equal(resolve('3.03808',0),undefined);
  assert.equal(resolve('100',0,{math:true}),'limit');
  assert.equal(resolve('100',0,{cell:'100',text:'בתי תקע 100 × 3.6'}),'row6');
});

test('Spring B reform Q3 distinguishes nominal and maximum fault currents and uses the secondary nameplate',()=>{
  const {resolve,cards}=guideFor('2025-spring-b-reform-3');
  const question=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-b-reform.json',import.meta.url)))[2];
  const q=1000*(340*Math.sqrt(1-.92**2)+406*Math.tan(Math.acos(.95))+255*Math.sqrt(1-.85**2));
  const rt=14700*400**2/1e12, zt=7.5*400**2/(100*1e6), xt=Math.sqrt(zt**2-rt**2);
  const drop=(935550*rt+q*xt)/400;
  const xs=400**2/350e6, ra=rt+.010*.03, xa=xs+xt+.010*.12;
  const za=Math.hypot(ra,xa), x1=xa+.068*.12, z1=Math.hypot(ra+.068*.03,x1);
  const nominal=400/(Math.sqrt(3)*za), maximum=1.1*nominal, remote=1.1*400/(Math.sqrt(3)*z1);
  for(const [id,values] of Object.entries({
    power:[q.toFixed(2)],zt:[zt.toFixed(3),rt.toFixed(6),xt.toFixed(9)],drop:[drop.toFixed(2)],
    tap:[(22000/400).toFixed(0),(22000/(400+drop)).toFixed(2),(400/.95-drop).toFixed(2)],
    source:[xs.toFixed(9)],za:[xa.toFixed(8),za.toFixed(9),(Math.atan2(xa,ra)*180/Math.PI).toFixed(2)],
    nominal:[nominal.toFixed(2),(nominal/1000).toFixed(2)],ik:[maximum.toFixed(2),(maximum/1000).toFixed(2)],
    line:[x1.toFixed(8),z1.toFixed(9)],max:[remote.toFixed(2),(remote/1000).toFixed(2)]
  })) for(const value of values){
    assert.equal(resolve(value,0,{math:true}),id,value);
    assert.ok(question.solution.includes(value),value);
    assert.ok(cards[id].lines.some(line=>line.replaceAll(',','').includes(value))||cards[id].label.includes(value),id+' '+value);
  }
  assert.match(cards.in.source,/עמ׳ 20/);
  assert.match(cards.zt.source,/עמ׳ 12/);
  assert.match(cards.tap.source,/עמ׳ 21/);
  assert.match(cards.ik.source,/עמ׳ 11/);
  assert.equal(resolve('1.1',1),'ik');
  assert.equal(resolve('1.1',2),'max');
  for(const value of ['0.60','0.80','1.00'])assert.equal(resolve(value,3),'space');
  assert.equal(resolve('1.00',0),undefined);
  assert.equal(resolve('22000',0,{text:'U_{20}=22000/K_n',math:true}),'input');
  assert.equal(resolve('22000',0,{text:'K_n=22000(1+0.025n)/400',math:true}),'plate');
  assert.equal(guideFor('2025-spring-b-3').resolve('16.88',1),undefined);
});

test('90624 spring A Q4 · factory demand, grouped cables, direct drop, capacitor threshold and one motor',()=>{
  const paper=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a.json',import.meta.url)));
  const {number,solution}=paper[3];
  const {cards,resolve}=guideFor('2025-spring-a-4');
  assert.equal(number,4);
  const rows=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(rows.length,35);
  const r=String.raw;
  assert.ok(rows[4].includes(r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`));
  assert.equal(rows[8],r`I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}`);
  assert.ok(rows[29].includes(rows[8]));
  assert.ok(rows[21].includes(r`\Delta U_a=\frac{\rho}{A\cdot U_n}\cdot\sum_{1}^{n}P_i\cdot l_i`));
  assert.ok(rows[21].includes(r`\Delta U_r=\frac{X_0}{1000\cdot U_n}\cdot\sum_{1}^{n}Q_i\cdot l_i`));
  assert.equal(rows[25],r`Q_c=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`);
  assert.equal(rows[32],r`I_{start}^2\cdot t\le (I^2t)_{max}`);
  const {sqrt,hypot,tan,acos,ceil}=Math;
  const p=4*100*.7+50+30*.75, q=280*tan(acos(.8))+22.5*tan(acos(.87));
  const i=hypot(p,q)*1000/(sqrt(3)*400), cables=5*253*.91*.55;
  const drop=p*1000*200/(34*5*240*400), cap=q-p*tan(acos(.93));
  const rated=100000/(sqrt(3)*400*.8), start=7.2*rated;
  for(const [idx,val,digits,id] of [
    [7,q,5,'q'],[9,i,2,'ib'],[12,4*286*.91*.60,3,'four'],[14,630/(5*.91*.55),2,'min'],
    [15,cables,4,'ampacity'],[19,cables*1.45,2,'test'],[20,5*240,0,'area'],
    [23,drop,5,'drop'],[24,drop*100/400,2,'percent'],[28,cap,5,'cap'],
    [30,rated,2,'rated'],[31,start,2,'start'],[34,start**2,0,'squared'],[34,44e6/start**2,3,'duration']
  ]){
    const value=val.toFixed(digits);
    assert.ok(rows[idx].includes(value),idx+' / '+value);
    assert.equal(resolve(value,idx>=29?3:idx>=25?2:idx>=10?1:0),id);
    assert.ok(cards[id].lines.some(l=>l.replaceAll(',','').includes(value)),id);
  }
  assert.equal(resolve((6*219*.91*.5).toFixed(2),1),'six');
  assert.equal(resolve((ceil(cap*100)/100).toFixed(2),2),'cap');
  assert.equal(resolve((p/hypot(p,q-84)).toFixed(5),2),'verified');
  assert.equal(resolve('400',0,{text:'400 kW'}),'installed');
  assert.equal(resolve('400',0,{text:'400 וולט'}),'u');
  assert.equal(resolve('0.75',0,{text:'Q_M'}),'phiMotor');
  assert.equal(resolve('0.75',0,{text:'P_E = 22.5'}),'other');
  assert.equal(resolve('0.75',1),'group');
  assert.deepEqual(cards.duration.links,['limit','squared']);
  assert.deepEqual([...solution.matchAll(/data-study-view="([^"]+)"/g)].map(m=>m[1]),['four','before','nominal']);
  assert.equal(guideFor('2025-spring-a-reform-4').resolve('83.43442',2),undefined);
});

test('97162 spring A Q4 · shared demand, cable limits, compensation and third motor starting',()=>{
  const paper=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a-reform.json',import.meta.url)));
  const {number,solution}=paper[3];
  const {cards,resolve}=guideFor('2025-spring-a-reform-4');
  assert.equal(number,4);
  const rows=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(rows.length,45);
  const r=String.raw;
  assert.equal(rows[2],r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`);
  assert.equal(rows[10],r`I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}`);
  for(const k of [33,36])assert.ok(rows[k].includes(rows[10]));
  assert.ok(rows[38].includes(rows[2]));
  assert.ok(rows[25].includes(r`\Delta U_a=\frac{\rho}{A\cdot U_n}\cdot\sum_{1}^{n}P_i\cdot l_i`));
  assert.ok(rows[25].includes(r`\Delta U_r=\frac{X_0}{1000\cdot U_n}\cdot\sum_{1}^{n}Q_i\cdot l_i`));
  assert.equal(rows[29],r`Q_c=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`);
  const {sqrt,hypot,tan,acos,atan2,ceil,PI}=Math;
  const p=4*100*.75+30+30*.75, q=300*tan(acos(.8))+22.5*tan(acos(.87));
  const i=hypot(p,q)*1000/(sqrt(3)*400), cables=5*253*.91*.55;
  const drop=p*1000*200/(34*5*240*400), cap=q-p*tan(acos(.93));
  const rated=100000/(sqrt(3)*400*.8), start=3*rated;
  const kva=sqrt(3)*400*start/1000, peak=2*100+kva*.8+30;
  for(const [idx,val,digits,id] of [
    [6,q,5,'q'],[8,hypot(p,q),4,'s'],[9,atan2(q,p)*180/PI,5,'oldAngle'],[11,i,2,'ib'],
    [16,4*286*.91*.60,3,'four'],[18,630/(5*.91*.55),2,'min'],[19,cables,4,'ampacity'],
    [23,cables*1.45,2,'test'],[24,5*240,0,'area'],[27,drop,5,'drop'],[28,drop*100/400,2,'percent'],
    [32,cap,5,'cap'],[34,rated,2,'rated'],[35,start,2,'start'],[37,kva,0,'startup'],
    [40,kva*.8,0,'startup'],[43,peak+30*.75,1,'backup'],[44,peak+30,0,'backup']
  ]){
    const value=val.toFixed(digits);
    assert.ok(rows[idx].includes(value),idx+' / '+value);
    assert.equal(resolve(value,idx>=33?3:idx>=29?2:idx>=14?1:0),id);
    assert.ok(cards[id].lines.some(l=>l.replaceAll(',','').includes(value)),id);
  }
  assert.equal(resolve((ceil(cap*100)/100).toFixed(2),2),'cap');
  assert.equal(resolve('100',2),'verified');
  assert.equal(resolve((p/hypot(p,q-100)).toFixed(4),2),'verified');
  assert.equal(resolve('300',0),'pm');
  assert.equal(resolve('7.2',3),undefined);
  assert.equal(guideFor('2025-spring-a-4').resolve('98.43442',2),undefined);
  assert.deepEqual([...solution.matchAll(/data-study-view="([^"]+)"/g)].map(m=>m[1]),['four','before','v1']);
});

test('90624 and 97162 spring A Q5 · currents, conjugate products and the star point after opening B', () => {
  const guides=['spring-a','spring-a-reform'].map(paper=>{
    const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/'+paper+'.json',import.meta.url)))[4];
    const eq=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
    return {eq,...guideFor('2025-'+paper+'-5')};
  });
  const add=([a,b],[c,d])=>[a+c,b+d];
  const div=([a,b],[c,d])=>[(a*c+b*d)/(c*c+d*d),(b*c-a*d)/(c*c+d*d)];
  const sum=items=>items.reduce(add,[0,0]);
  const volts=[0,-120,120].map(a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)].map(x=>x*400/Math.sqrt(3)));
  const z=[[2.5,3.5],[.75,1.6],[5.5,-6.3]];
  const current=volts.map((u,i)=>div(u,z[i]));
  const power=volts.map(([a,b],i)=>{
    const [c,d]=current[i];
    return [a*c+b*d,b*c-a*d];
  });
  const check=(row,part,id,components,precision)=>{
    for (const {eq,cards,resolve} of guides) for (const component of components) {
      const n=Math.abs(component).toFixed(precision);
      assert.ok(eq[row].includes(n),row+' contains '+n);
      assert.equal(resolve(n,part,{text:eq[row],math:true}),id);
      assert.ok(cards[id].lines.some(line=>line.includes(n)),id+' explains '+n);
    }
  };
  current.forEach((i,k)=>{
    check(8,1,'i'+k,i,6);
    check(11+k,2,'conj'+k,i,8);
    check(11+k,2,'s'+k,power[k],5);
  });
  check(9,1,'sum',sum(current),4);
  const [p,q]=sum(power).map(x=>x/1000);
  check(14,2,'p',[p],5);
  check(15,2,'q',[q],5);
  check(16,2,'total',[Math.hypot(p,q)],9);
  check(16,2,'pf',[p/Math.hypot(p,q)],3);
  const y=sum(z.map(v=>div([1,0],v)));
  const neutral=div(sum(current),y);
  check(21,4,'sum',sum(current),6);
  check(22,4,'yFull',y,6);
  check(23,4,'displace',neutral,5);
  const after=volts.map(([r,x],i)=>{
    const branch=[r-neutral[0],x-neutral[1]];
    check(24+i,4,'v'+i,[Math.hypot(...branch)],2);
    const next=div(branch,z[i]);
    check(27+i,4,'shiftI'+i,next,4);
    return next;
  });
  assert.ok(Math.hypot(...sum(after))<1e-12);
  for(const {resolve,cards} of guides){
    assert.equal(resolve('0',4,{degree:true}),'angles');
    assert.equal(resolve('0',4),'openB');
    assert.equal(resolve('0.5',0,{sourceEarth:true}),'sourceEarth');
    assert.equal(cards.sourceEarth.crop,'sourceEarth');
    assert.equal(resolve('0.5',0),'earth');
    assert.equal(resolve('45.48863',4,{text:'45.48863 + j354.26355'}),'v2');
  }
});

test('90624 spring A Q7 separates the three zeroes, line lengths and VT ratios from the reform paper',()=>{
  const {cards,resolve}=guideFor('2025-spring-a-7');
  const reform=guideFor('2025-spring-a-reform-7');
  assert.equal(resolve('3',0,{text:'3 + 23 + 12 = 38 km'}),'air');
  assert.equal(resolve('12',0,{text:'12 + 4 + 4 = 20 km'}),'cable');
  assert.equal(resolve('20',0,{text:'0.009 × 38 + 0.170 × 20'}),'cable');
  assert.equal(resolve('20',0,{text:'20 kV'}),'line');
  assert.equal(resolve('20',4,{text:'20 ÷ 0.11'}),'ratio');
  assert.equal(resolve('20000',1,{math:true}),'u23');
  assert.equal(resolve('3',2,{math:true}),'fault');
  assert.equal(resolve('3',2,{math:true,root:true}),'root');
  assert.equal(resolve('0',2,{math:true}),'ring');
  assert.equal(resolve('0',3,{math:true}),'an');
  assert.equal(resolve('0',4,{math:true,text:'0-j20000'}),'vector');
  assert.equal(resolve('0',4,{text:'דרגה 0'}),undefined);
  assert.equal(cards.ring.label,'0 A');
  assert.equal(cards.an.label,'0 V');
  assert.equal(reform.cards.an.label,'20 kV');
  assert.ok(cards.ring.links.includes('fault'));
  assert.ok(cards.meter.links.includes('k') && cards.k.links.includes('ratio'));
  assert.equal(resolve('0.11',4),'ratio');
  assert.equal(resolve('110',4),'meter');
  assert.equal(resolve('63.51',4),'normalV');
  const b=2*Math.PI*50*3.742e-6, i=20000*b/Math.sqrt(3);
  for(const [n,part,id] of [[b.toFixed(9),0,'b'],[(1/b).toFixed(6),0,'xc'],[i.toFixed(8),0,'normal'],
    [(i*Math.sqrt(3)).toFixed(8),1,'healthy'],[(i*3).toFixed(8),2,'fault'],[(20/.11).toFixed(3),4,'k']]) {
    assert.equal(resolve(n,part),id);
    assert.ok(cards[id].lines.some(line=>line.includes(n)));
  }
  assert.equal(reform.resolve(i.toFixed(8),0),'normal');
  assert.equal(reform.resolve('13',0,{text:'13 + 13 + 12 = 38 km'}),'air');
  assert.equal(reform.resolve('5',0,{text:'10 + 5 + 5 = 20 km'}),'cable');
  assert.equal(reform.resolve('20',0,{text:'0.009 × 38 + 0.170 × 20'}),'cable');
  assert.equal(reform.resolve('20',4,{text:'20 ÷ 0.11'}),'ratio');
  assert.equal(reform.resolve('20000',1,{math:true}),'u13');
  assert.equal(reform.resolve('0',2,{math:true}),'ring');
  assert.equal(reform.resolve('30',2,{math:true}),'projection');
  assert.equal(reform.resolve('0',3,{math:true,text:'0-j20000'}),'vector');
  assert.equal(reform.resolve('20',3,{text:'20 kV'}),'an');
  assert.equal(reform.resolve('0',4,{text:'דרגה 0'}),undefined);
  assert.match(reform.cards.an.why,/האמצעי/);
  assert.match(reform.cards.meter.why,/הימני/);
  assert.ok(reform.cards.meter.links.includes('u13'));
  assert.ok(reform.cards.an.links.includes('u23'));
});

for (const reform of [false,true]) test((reform?'97162':'90624')+' Spring A Q8 separates the feeder route, breaker, soil and current for each plan',()=>{
  const {cards,resolve}=guideFor('2025-spring-a'+(reform?'-reform':'')+'-8');
  const check=(value,part,id)=>assert.equal(resolve(value,part),id,value);
  const I=4*5000/(2*Math.PI), h=Math.sqrt(I/80), alpha=Math.atan(10/h), P=4*5000/100;
  check(I.toFixed(6),0,'all');
  check(h.toFixed(6),0,'height');
  check((alpha*180/Math.PI).toFixed(3),1,'angle');
  check((I*Math.cos(alpha)**3/h**2).toFixed(5),1,'edge');
  check((P/4).toString(),2,'lamp');
  const area=l=>200*(1/58)*P*l/(2*230**2);
  check(area(90+10).toFixed(5),3,'area');
  check(area(90+10+h).toFixed(3),3,'rise');
  check((2*area(100)/1.5).toFixed(5),3,'percent');
  check((P/230).toFixed(6),3,'current');
  check((20*.87).toFixed(1),3,'corrected');
  check((1.45*20*.87).toFixed(2),3,'trip');
  check((1.45*6).toFixed(2),3,'trip');
  check('40',4,'depth');
  const from=(n,text)=>resolve(n,3,{text,math:true});
  assert.equal(resolve('200',3,{before:'במונה המקדם '}),'factor200');
  assert.equal(from('10','90+10=100'),'distance');
  assert.equal(from('10','I_n\\le10\\ \\mathrm A'),'ceiling');
  assert.equal(from('6','I_n=6'),'mcb');
  assert.equal(from('0.87','0.87\\le6\\le17.4'),'current');
  assert.equal(from('0.87','c=0.87'),'temp');
  assert.equal(from('0.87','0.87%'),'percent');
  for(const key of ['distance','angle','length']){
    assert.match(cards[key].why,reform?/אלכסון/:/רדיוס/);
    assert.doesNotMatch(cards[key].why,reform?/רדיוס/:/אלכסון/);
  }
  assert.equal(cards.distance.crop[1],reform?256:264);
  if(reform){
    check('70',3,'insulation');
    check('40',3,'ground');
    check('2.5',3,'soil');
    assert.deepEqual(cards.temp.links,['ground','insulation']);
    assert.deepEqual(cards.thermal.links,['soil']);
  }
  assert.match(cards.ceiling.source,/6\(ו\).*374/);
  assert.match(cards.depth.source,/34\(א\)\(1\)\(א\).*230/);
});

test('90624 Spring A Q9 retains unrounded energy and explains the whole day without the bank',()=>{
  const {resolve,cards}=guideFor('2025-spring-a-9');
  for(const [part,value,id] of [
    [0,'400','supply'], [0,'273.81','s2'], [1,'4380','active'],
    [2,'94.230580','q0'], [2,'979.795897','q1'], [2,'2322.935797','reactive'],
    [2,'0.53035064','pf'],[3,'182.5','avg'], [3,'23.0739','wanted'],
    [3,'1865.872187','target'],[3,'457.063610','difference'],[3,'19.044317','cap'],
    [3,'78.935273','dayBank'],[3,'0.9458','dayBank'],
    [4,'0.92','period1'],[4,'120','dayGrid'],[4,'1100','generation'],
    [4,'3280','net'],[4,'0.70821213','solar'],[4,'0.8161','solar']
  ]){
    assert.equal(resolve(value,part),id,value);
    assert.ok([cards[id].label,...cards[id].lines].some(s=>s.replaceAll(',','').includes(value)),value);
  }
  assert.equal(resolve('1',4,{text:'הממיר עובד במקדם הספק 1'}),'unity');
  assert.deepEqual(cards.cap.links,['avg','pf','wanted']);
  assert.deepEqual(cards.solar.links,['reactive','net','unity']);
  assert.equal(resolve('0.7746',4),undefined);
  const reform=guideFor('2025-spring-a-reform-9');
  assert.equal(reform.resolve('0.7746',4),'solar');
  assert.equal(reform.resolve('0.8161',4),undefined);
});

test('97162 spring A Q2 sizes the reactor, separates both Q1 directions and normalizes the decay', () => {
  const [,q] = JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a-reform.json',import.meta.url)));
  const {cards,resolve} = guideFor('2025-spring-a-reform-2');
  const parts = q.solution.split('<details class="worked-part">').slice(1);
  const rows = parts.flatMap(part => [...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]));
  assert.equal(q.page,3);
  assert.equal(parts.length,5);
  assert.equal(rows.length,63);
  assert.match(parts[0],/המחזורי, RMS.*פסגת הרכיב המחזורי.*הרכיב הלא־מחזורי/);
  assert.match(parts[3],/שני השנאים מחוברים.*עכבת הענף הנגדי.*38\.565/s);
  assert.match(parts[4],/הערך ההתחלתי תלוי.*הדעיכה היחסית איטית יותר/);
  for (const [id,p] of Object.entries({sn:6,xg:12,ia:11,peak:13,reflect:13,zt:12,rt:12,xt:12,inductance:22,split:3,time:11})) {
    assert.ok(cards[id].source.includes('פברואר 2026, עמ׳ '+p),id);
  }
  assert.equal(resolve('50',2),'frequency');
  assert.equal(resolve('50',3),'breaker');
  assert.equal(resolve('50',4,{after:' ms'}),'retained');
  const {sqrt,hypot,PI,exp} = Math;
  const xa = 11*6.9**2/(100*(3/.8))/2;
  const a = 1.1*6.9/(sqrt(3)*xa);
  const xg = xa*(400/6900)**2*1000;
  const zt = .08*400**2/3500, r = 23*400**2/3500**2;
  const xt = sqrt(zt**2-r**2), xb = xt+xg, e = 1.1*400/sqrt(3);
  const current = xl => e/hypot(r,xb+xl);
  const x = sqrt((e/15)**2-r**2), xl = x-xb;
  const micro = xl*1000/(2*PI*50);
  assert.ok(current(10.94149)>15 && current(10.9415)<15);
  assert.ok(current(34.82*2*PI*50/1000)>15 && current(34.83*2*PI*50/1000)<15);
  // Solve for the common terminal voltage via admittances, independently of the displayed current divider.
  const z1 = hypot(r,xt+xl);
  const g = r/z1**2+r/zt**2, b = -(xt+xl)/z1**2-xt/zt**2;
  const terminal = e/hypot(1-xg*b,xg*g);
  const i1 = terminal/z1, i2 = terminal/zt;
  assert.ok(i1<i2 && i2>38.56 && i2<38.565);
  const ms = reactance => reactance*1000/(2*PI*50*r);
  for (const [i,n,d,key] of [
    [8,a,5,'ia'],[10,sqrt(2)*a,3,'peak'],[15,2*sqrt(2)*a,2,'peak'],
    [28,current(0),2,'ib'],[30,e/15,5,'req440'],[34,xl,8,'coil440'],[37,micro,5,'inductance'],
    [38,current(35*2*PI*50/1000),2,'limitCheck'],[47,terminal*hypot(g,b),5,'eq'],
    [51,i2,5,'split'],[54,i1,5,'split'],[59,ms(xb),1,'time'],[60,ms(x),1,'time'],
    [62,exp(-50/ms(xb)),3,'retained'],[62,exp(-50/ms(x)),3,'retained']
  ]) {
    const value = n.toFixed(d);
    assert.ok(rows[i].includes(value),i+' / '+value);
    assert.equal(resolve(value,i<16?0:i<29?1:i<39?2:i<56?3:4),key);
    assert.ok(cards[key].lines.some(l=>l.includes(value)),key+' / '+value);
  }
});

test('97162 Spring A Q9 connects the unrounded grid components to the two graphs and the inverter',()=>{
  const {resolve,cards}=guideFor('2025-spring-a-reform-9');
  for(const [part,value,id] of [
    [0,'400','supply'],[0,'273.81','s2'],[1,'4380','active'],
    [2,'94.230580','q0'],[2,'979.795897','q1'],[2,'2322.935797','reactive'],
    [2,'0.53035064','pf'],[3,'0.92','goal'],[3,'182.5','avg'],[3,'23.0739','wanted'],
    [3,'1865.872187','target'],[3,'457.063610','difference'],[3,'19.044317','cap'],
    [4,'0.92','period1'],[4,'110','pv'],[4,'120','net'],[4,'97.979590','q1'],
    [4,'154.919334','apparent'],[4,'39.2315','solar'],[4,'0.7746','solar']
  ]){
    assert.equal(resolve(value,part),id,value);
    assert.ok([cards[id].label,...cards[id].lines].some(s=>s.replaceAll(',','').includes(value)),value);
  }
  assert.equal(resolve('1',4,{text:'הממיר עובד במקדם הספק 1'}),'unity');
  assert.equal(resolve('0',4,{math:true,text:'Q_{PV}'}),'unity');
  assert.equal(resolve('2',4,{math:true,text:'Q^2'}),undefined);
  assert.deepEqual(cards.cap.links,['avg','pf','wanted']);
  assert.deepEqual(cards.apparent.links,['net','q1','unity']);
  assert.deepEqual(cards.solar.links,['net','apparent','unity']);
  assert.match(cards.solar.why,/06:00–16:00/);
  for(const key of ['pv','goal','supply','unity','period1']) assert.ok(cards[key].crop);
  for(const value of ['3280','0.8161','0.9458','19.0445']) assert.equal(resolve(value,4),undefined);
});

test('Summer A 2025 Q1 keeps the workshop settings and voltage scenarios separate, with no intermediate rounding',()=>{
  const {resolve,cards}=summer(1);
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)))[0];
  const ib=135000/(Math.sqrt(3)*400), c=.82*1.10;
  const nominal=400/(Math.sqrt(3)*.19), high=1.1*nominal, low=.9*nominal;
  const tau=Math.tan(77*Math.PI/180)/(2*Math.PI*50), decay=Math.exp(-.01/tau);
  const ip=Math.sqrt(2)*high, ia=ip*decay, peak=ip+ia;
  assert.ok(196*c<ib && ib<200 && 200<223*c && 223*c<225 && 225<252*c);
  assert.ok(.9*160<ib && .9*250===225);
  assert.ok(low<5*225 && 5*225<nominal && nominal<8*225);
  for(const [n,places,part,id] of [
    [ib,2,0,'ib'],[c,3,0,'factors'],[ib/c,2,0,'target'],[200/c,2,0,'target'],
    [196*c,3,0,'cable'],[223*c,3,0,'cable'],[1.45*223*c,2,0,'overload'],
    [tau,9,2,'tau'],[high,6,2,'ik'],[decay,9,2,'decay'],[ip,6,2,'components'],[ia,6,2,'components'],
    [peak,6,2,'peak'],[peak/1.1,2,2,'peak'],[nominal,2,4,'nom'],[low,2,4,'low'],
    [225/c,2,4,'larger'],[252*c,3,4,'larger'],[1.45*252*c,2,4,'overload']
  ]) {
    const value=n.toFixed(places);
    assert.equal(resolve(value,part),id,value);
    assert.ok(solution.includes(value),value);
    assert.ok(cards[id].lines.some(line=>line.includes(value)),value);
  }
  assert.equal(resolve('0.9',4,{math:true,text:'0.9 × 250'}),'choice');
  assert.equal(resolve('0.9',4,{math:true,text:'0.9 × 400 ÷ (√3 × 0.19)'}),'low');
  assert.equal(resolve('5',4,{after:' שניות'}),'limit');
  assert.equal(resolve('5',4,{math:true,text:'5 × 225'}),'choice');
  assert.match(cards.ib.source,/פברואר 2026, עמ׳ 20/);
});

test('Summer A 2025 Q2 separates the two earth electrodes from the open-neutral admittance and the voltage on Z1',()=>{
  const {resolve,cards}=summer(2);
  for (const n of ['0.2','1.5']) assert.equal(resolve(n,4),'earth');
  for (const n of ['0.367561','0.011951']) assert.equal(resolve(n,4),'y');
  assert.deepEqual(cards.y.links,['z0','z1','z2']);
  assert.deepEqual(cards.shift.links,['open','neutral','y']);
  assert.equal(resolve('131.844',4,{math:true,text:'−133.503 − 131.844i'}),'shift');
  assert.equal(resolve('131.844',4,{math:true,text:'364.443 + 131.844i'}),'result');
  for(const k of ['conj0','conj1','conj2','sum']) {
    assert.equal(cards[k].source,'נוסחאון מה״ט, פברואר 2026, עמ׳ 4');
    assert.equal(cards[k].lines[0].match(/\*/g).length,3);
  }
});

test('Summer A 2025 Q3 traces the unrounded currents, cable and charging-circuit readings independently',()=>{
  const {resolve,cards}=summer(3);
  for(const [n,part,origin] of [['30',0,'basis'],['40',0,'soil'],['0.7735',0,'factors'],
    ['56.4655',0,'cable'],['67.2945',0,'cable'],['97.58',0,'overload'],
    ['25',0,'cable'],['25',1,'pe'],['25',2,'charger'],['50',1,'pe'],['50',2,'assume'],
    ['10',2,'assume'],['0.34',2,'measured'],['0.20',2,'limit'],['85',2,'check']]) {
    assert.equal(resolve(n,part),origin,n+' / '+part);
  }
  assert.equal(resolve('1',0,{math:true,text:'0.91 × 1 × 0.85'}),'factors');
  assert.deepEqual(cards.overload.links,['main','cable']);
  assert.deepEqual(cards.check.links,['limit','measured']);
  assert.match(cards.assume.why,/מניחים גבול של 50 וולט למפל/);
  assert.match(cards.cable.lines[1],/67\.2945/);
  assert.doesNotMatch(JSON.stringify(cards),/6\.6|0\.303/);
});

test('Summer A 2025 Q4 separates nameplate current, voltage, conductors and the two return-path assumptions',()=>{
  const {resolve,cards}=summer(4);
  for (const [n,part,origin] of [['400',0,'u'],['400',1,'switch'],['208.75355',1,'amps'],['250.504',1,'amps'],
    ['298.52',1,'other'],['358.22',1,'switch'],['95',1,'exception'],['35',1,'wire'],['35',3,'split'],
    ['185',1,'wire'],['185',3,'single'],['2.048',2,'rt'],['4146.69',3,'split'],['272.43',3,'single'],
    ['23.79',4,'loss'],['26.86',4,'idle']]) assert.equal(resolve(n,part),origin,n+' / '+part);
  assert.equal(resolve('2',2,{math:true,text:'Z_{TR}/2'}),'parallelZ');
  assert.match(cards.switch.source,/46\(א\).*193/);
  assert.match(cards.exception.source,/46\(ב\).*193/);
  assert.match(cards.wire.source,/טבלה 90\.5.*393/);
  assert.deepEqual(cards.split.links,['open','parallel','k']);
  assert.deepEqual(cards.single.links,['open','parallel','k']);
  assert.match(cards.k.source,/376/);
  assert.match(cards.rt.lines[0],/ΔPcu × Uₙ² ÷ Sₙ²/);
  assert.match(cards.split.lines[0],/√\(Iₖ² × t ÷ k²\)/);
});

test('Summer A 2025 Q5 checks the two terminal currents independently before rounding',()=>{
  const {cards,resolve}=summer(5);
  const line=Math.sqrt(3)*400;
  const load=(amps,pf)=>[amps*pf,-amps*Math.sqrt(1-pf**2)];
  const a=load(100,.9), b=load(77000/(line*.83),.83), c=load(120000/line,.94);
  const B=a.map((v,i)=>v+b[i]);
  const L=B.map((v,i)=>(127*v+60*c[i])/182);
  const R=B.map((v,i)=>(55*v+122*c[i])/182);
  const BC=L.map((v,i)=>v-B[i]);
  const all=B.map((v,i)=>v+c[i]);
  for(const i of [0,1]){
    assert.ok(Math.abs(R[i]+BC[i]-c[i])<1e-10);
    assert.ok(Math.abs(L[i]+R[i]-all[i])<1e-10);
  }
  for(const [vec,key] of [[B,'B'],[c,'C'],[L,'left'],[R,'right'],[BC,'bridge'],[all,'all']]){
    for(const v of [...vec,Math.hypot(...vec)]) {
      const str=Math.abs(v).toFixed(5);
      assert.equal(resolve(str,3),key);
      assert.ok(cards[key].lines.join(' ').includes(str),key+' '+str);
    }
  }
  assert.equal(resolve((Math.hypot(...all)/2.2).toFixed(2),4),'density');
  assert.equal(resolve('129',3),undefined);
});

test('Summer A 2025 Q6 distinguishes cable counts, converter ratios, motor loading and the two busbar checks',()=>{
  const {resolve,cards}=summer(6);
  const math=text=>({text,math:true});
  for (const [n,p,expression,id] of [
    ['34',2,'ρ_AL = 1/34','rho'], ['34',2,'34/0.81','m2'], ['33',2,'(0.4/33)²','tr'],
    ['33',3,'l=33 cm','bar'], ['45',3,'45–55 Hz','freq'], ['45',2,'45/0.87','m1'],
    ['0.4',2,'0.459613-0.4','k'], ['0.4',2,'0.4×1000','tr'],
    ['7',2,'(2.92398+j4)/7','first'], ['7',2,'0.32+7+0.001396','source'],
    ['1.1',2,'1.1×400','ik'], ['1.1',3,'1.1×10⁶','material'],
    ['41.97531',2,'P_in','i2'], ['41.97531',4,'P_2','p2'],
    ['36.501115',3,'F','peak'], ['38.853434',3,'F','both'], ['32.65',3,'l','limit'],
    ['1.24038672',2,'K','k'], ['0.0178',3,'G','j'], ['165.03',3,'f','freq'],
    ['0.395225',4,'tan','goal'], ['10.73711',4,'Qc1','q1'], ['17.08631',4,'Qc2','q2'],
    ['27.82342',4,'Qc','cap']]) assert.equal(resolve(n,p,math(expression)),id,n+' in '+expression);
  assert.match(cards.i1.source,/עמ׳ 20/);
  assert.match(cards.cap.source,/עמ׳ 16/);
  assert.deepEqual(cards.cap.links,['q1','q2']);
  assert.ok(!cards.alternative);
});

test('Summer A 2025 Q7 resolves the lengths, transformer plate, charging currents and CT measurement separately',()=>{
  const {cards,resolve}=summer(7);
  const math=text=>({text,math:true});
  for (const [n,p,expr,id] of [
    ['15',0,'3 + 0 + 12 = 15 km','length'], ['15',1,'Z_TR = (15 × 22²) / (100 × 45)','plate'],
    ['45',0,'ΔP = 3 × I² × 0.15 × 45','length'], ['45',1,'S = 45 MVA','plate'],
    ['10',0,'10 MVA','loads'], ['10',0,'10^{-6}','params'],
    ['288.675135',0,'I','current'], ['0.54414',0,'I_OH','charge'], ['21.76559',0,'I_UG','charge'],
    ['0.772832',0,'Q_C','qc'], ['22.309732',1,'I_C','charge'], ['66.929197',1,'I_CK','ic'],
    ['146.017523',1,'I_R','ir'], ['160.63',1,'I_f','fault'], ['134.240391',1,'I_RA','inclusive'],
    ['86.002239',1,'R_N','altR'], ['131.041731',1,'I_R','altI'], ['147.14',1,'I_f','altFault'],
    ['146.02',2,'I_Σ','ir'], ['3.65',2,'I_2','ct']
  ]) assert.equal(resolve(n,p,math(expr)),id,n+' in '+expr);
  assert.equal(resolve('3',1,math('I_{CK}=3 I_C')),'ic');
  assert.equal(resolve('3',0,math('\\Delta Q_L=3 I² x₀ L')),'loss');
  assert.equal(resolve('3',0,math('Q_{\\rm loads}=3 × 6')),'pq');
  assert.equal(resolve('3',0,{root:true}),'root');
  assert.equal(resolve('1',2,{text:'200/1 A'}),'ctOne');
  assert.equal(resolve('200',2,{text:'200/5 A'}),'ct');
  for(const id of ['loss','charge','qc'])assert.match(cards[id].source,/עמ׳ 23/);
  assert.match(cards.current.source,/עמ׳ 20/);
  assert.match(cards.ic.source,/עמ׳ 22/);
  assert.deepEqual(cards.ct.links,['ir','given']);
  assert.deepEqual(cards.fault.links,['ir','ic']);
  assert.deepEqual(cards.altFault.links,['altI','ic']);
  assert.equal(resolve('177.04',1),undefined);
});

test('Summer A 2025 Q8 separates the solid angle, lamp count, mounting height and lighting circuit data',()=>{
  const {resolve,cards}=summer(8);
  const math=text=>({math:true,text});
  assert.equal(resolve('5',0,{text:'5 Ω'}),'resistance');
  assert.match(cards.resistance.why,/בדיוק.*הראשון.*לולאת התקלה/);
  assert.equal(resolve('4',1,math('ω = 4π sr')),'sphere');
  assert.equal(resolve('4',1,math('4 × 60000 / (2π)')),'four');
  assert.equal(resolve('2',1,math('ω = 4π / 2 = 2π')),'half');
  assert.equal(resolve('8',1,math('E = M × (cos α)³ / 8²')),'height');
  assert.equal(resolve('22.44',1),'A1');
  assert.equal(resolve('230',3),'rated');
  assert.equal(resolve('3',4,math('P = 3 × 1600')),'poles');
  assert.equal(resolve('3',4,{before:'K.',text:'מגע K.3 של עמוד 3'}),undefined);
  assert.equal(resolve('1600',4),'branch');
  assert.equal(resolve('4800',4),'power');
  assert.deepEqual(cards.power.links,['branch','poles']);
  assert.match(cards.flux.lines[0],/η.*φ.*P/);
  assert.ok(cards.B2Angle.lines.some(s=>s.includes('√(15² + 15²)')));
  assert.ok(cards.B3Angle.lines.some(s=>s.includes('√(15² + 30²)')));
  for(const k of ['A1','A23','B1','B2','B3']){
    assert.match(cards[k].source,/פברואר 2026, עמ׳ 19/);
    assert.match(cards[k].lines.join(' '),/M × \(cos Ans\)³ ÷ 8²/);
  }
});

test('summer B 2025 Q1 resolves duplicate values by circuit, units and fault model',()=>{
  const {cards,resolve}=guideFor('2025-summer-b-1');
  for(const [n,p,id,opts] of [
    ['1.10',0,'exclusion'],['1.1',4,'alt'],['0.70',0,'factors'],
    ['0.03',1,'sockets'],['0.03',2,'sole'],['24',1,'farmLow'],['24',2,'touch'],
    ['50',0,'small'],['50',2,'touch'],['70',0,'large'],['93.80',0,'small'],['93.8194',0,'mainI'],
    ['130',0,'overload'],['168.49',0,'overload'],['100',0,'setting'],['100',1,'sockets'],['100',3,'pct'],
    ['3',3,'rating',{text:'3×25 A'}],['3',3,'limit',{after:'%'}],['3',3,'root',{root:true}],
    ['12',3,'barn'],['12',3,'limit',{after:' וולט'}],['30',1,'sockets'],['30',3,'barn'],
    ['11.23',4,'fault',{before:'−'}],['11.23',4,'z'],['13.54',4,'alt',{before:'−'}],['13.54',4,'altZ']
  ]) assert.equal(resolve(n,p,opts),id,n+' part '+p);
  assert.match(cards.exclusion.source,/הערה \(4\) בעמ׳ 400/);
  assert.match(cards.mainI.lines[0],/Pₘₐₓ.*cosφ.*Sₘₐₓ/);
  assert.match(cards.drop.lines[0],/cosφ.*sinφ/);
  assert.match(cards.z.lines.at(-1),/2\.55178/);
  assert.match(cards.alt.why,/תרחיש/);
  assert.equal(resolve('0.77',0),undefined);
  for(const [id,card] of Object.entries(cards)){
    assert.ok(card.source && card.label && card.why,id);
    for(const link of card.links)assert.ok(cards[link],link);
    if(card.crop){
      const [x,y,w,h]=card.crop;
      assert.ok(x>=0 && y>=0 && x+w<=480 && y+h<=321,id);
    }
  }
});

test('Summer B 2025 Q2 traces each demand group and the neutral settings to one building without premature rounding',()=>{
  const {cards,resolve,number,reform}=guideFor('2025-summer-b-2');
  const [scan]=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-b.json',import.meta.url)))[1].original;
  assert.equal(number,2);
  assert.equal(reform,false);
  const seen=new Set();
  function visit(id,trail=[]) {
    assert.ok(!trail.includes(id),[...trail,id].join(' → '));
    if(seen.has(id))return;
    const card=cards[id];
    assert.ok(card?.source && card.label && card.why,id);
    if(card.crop){
      assert.equal(card.source,'השאלה המקורית · עמ׳ '+scan.page);
      const [x,y,w,h]=card.crop;
      assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=480 && y+h<=480*scan.height/scan.width,id);
    }
    for(const link of card.links)visit(link,[...trail,id]);
    seen.add(id);
  }
  for(const id of Object.keys(cards))visit(id);
  for(const id of ['feed','supply','factor','boiler','oven','washer','ac','charger','sockets','lamps','firstK','secondK','main','cut','sourceRod','localRod','loop'])assert.ok(cards[id].crop,id);
  assert.deepEqual(cards.first.links,['firstK','installed']);
  assert.deepEqual(cards.second.links,['secondK','charger','sockets']);
  assert.deepEqual(cards.total.links,['first','second','light']);
  assert.deepEqual(cards.setting.links,['common','base']);
  assert.match(cards.base.why,/דוגמה/);
  assert.match(cards.current.lines[0],/Pₚₕ.*cosφ.*Sₚₕ.*Uₚₕ.*Zₚₕ/);
  assert.match(cards.current.source,/פברואר 2026, עמ׳ 3/);
  const first=.3*(2.5+3+2+1.5), second=.2*(11+15), light=10*.1;
  const p=(first+second+light)*1000, i=p/(230*.95), u=400/Math.sqrt(3);
  const real=i+i*Math.cos(-2*Math.PI/3), imag=i*Math.sin(-2*Math.PI/3);
  const common=Math.hypot(real,imag);
  for(const [value,places,part,id] of [
    [first,1,0,'first'],[second,1,0,'second'],[p/1000,1,0,'total'],[p,0,0,'watts'],
    [u,2,0,'exact'],[i,4,0,'current'],[i,2,0,'branch'],[p/(u*.95),2,0,'other'],
    [common,2,1,'common'],[common/50,5,1,'setting'],[common/50*100,1,1,'setting'],
    [Math.ceil(common),0,1,'choice'],[i+i,2,1,'same'],[230/7,2,3,'fault'],[230/7/10,3,3,'limit']
  ]){
    const n=value.toFixed(places);
    assert.equal(resolve(n,part),id,n);
    assert.ok(cards[id].lines.some(line=>line.includes(n)),n);
  }
  assert.equal((Math.atan2(imag,real)*180/Math.PI).toFixed(0),'-60');
  assert.match(cards.common.lines.at(-1),/−60°/);
});

test('Summer B 2025 Q2 distinguishes every zero, repeated table entry, electrode, protection limit and unit',()=>{
  const {cards,resolve}=guideFor('2025-summer-b-2');
  const math=(text,degree=false)=>({math:true,text,degree});
  const vectors='40.7323∠0°+40.7323∠(−120°)+0';
  const open='0 × Z_A = 230∠0° − U_N';
  for(const [n,p,id,context] of [
    ['0.3',0,'firstK'],['2.5',0,'boiler'],['3',0,'oven'],['3',0,'root',{root:true}],
    ['2',0,'washer'],['1.5',0,'ac'],['9',0,'installed'],['0.2',0,'secondK'],
    ['1',0,'secondUnits',math('1 × 11 + 15 × 1')],['11',0,'charger'],['15',0,'sockets'],['26',0,'second'],
    ['1',0,'light',math('1 × (10 × 0.1)')],['1',0,'light',math('2.7 + 5.2 + 1')],
    ['0.1',0,'lamps'],['10',0,'lamps'],['0.95',0,'factor'],['400',0,'supply'],['230',0,'phase'],
    ['0',0,'branch'],['0',1,'angles',math(vectors,true)],['0',1,'common',math(vectors)],
    ['0',1,'same',math('(40.7323∠0°+40.7323∠0°)+0+0',true)],['120',1,'angles'],
    ['50',1,'base'],['100',1,'setting'],['50',1,'steps',{after:'%'}],['1.45',1,'thermal'],
    ['0',2,'noFlow',math(open)],['0',2,'reference',math(open,true)],['230',2,'floating'],
    ['7',3,'loop'],['0',3,'loop',math('Z_L+Z_E=7∠0°',true)],
    ['0',3,'faultAngles',math('230∠0° ÷ 7∠0°',true)],['0',3,'faultAngles',math('0° − 0°',true)],
    ['5',3,'system',{text:'הארקת השיטה עד 5 אוהם'}],['5',3,'local',{text:'אלקטרודה מקומית ב־TT'}],
    ['5',3,'time',{after:' שניות'}],['20',3,'exception'],['50',3,'base',{after:' אמפר'}],
    ['50',3,'touch',{after:' וולט'}],['24',3,'touch'],['10',3,'ten'],['23',3,'limit'],
    ['30',3,'sole',{text:'לפחות 30 מיליאמפר'}],['30',3,'home'],['0.030',3,'home'],['0.30',3,'test']
  ]) assert.equal(resolve(n,p,context),id,n+' in part '+p+' '+(context?.text||''));
  assert.equal(resolve('40',3),undefined);
  assert.match(cards.loop.label,/7 ∠ 0° Ω/);
  assert.match(cards.fault.lines[0],/Uₚₕ ÷ \(Zʟ \+ Zᴇ\)/);
  assert.match(cards.fault.source,/עמ׳ 11/);
  assert.match(cards.noFlow.source,/עמ׳ 4/);
  assert.match(cards.system.source,/21\(א\).*127/);
  assert.match(cards.local.source,/49.*141/);
  assert.match(cards.time.source,/42\(א\).*137/);
  assert.match(cards.limit.source,/70.*146–147/);
  assert.match(cards.home.source,/29\(ד\).*211/);
  assert.match(cards.sole.label,/≥/);
  assert.match(cards.home.lines[0],/≤/);
  assert.deepEqual(cards.touch.links,['localRod']);
  assert.deepEqual(cards.test.links,['ten','home','fault']);
});

test('Summer B 2025 Q3 traces equal values to the correct quantity and the original ring drawing',()=>{
  const {cards,resolve,number,reform}=guideFor('2025-summer-b-3');
  const [scan]=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-b.json',import.meta.url)))[2].original;
  assert.equal(number,3);
  assert.equal(reform,false);
  const seen=new Set();
  function visit(id,trail=[]) {
    assert.ok(!trail.includes(id),[...trail,id].join(' → '));
    if(seen.has(id))return;
    const card=cards[id];
    assert.ok(card?.source && card.label && card.why,id);
    if(card.crop){
      assert.equal(card.source,'השאלה המקורית · עמ׳ '+scan.page);
      const [x,y,w,h]=card.crop;
      assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=480 && y+h<=480*scan.height/scan.width,id);
    }
    for(const link of card.links)visit(link,[...trail,id]);
    seen.add(id);
  }
  for(const id of Object.keys(cards))visit(id);
  for(const id of ['u','rho','x','local','pa','sb','qc','oaLength','abLength','ocLength','cbLength','cap','increase'])assert.ok(cards[id].crop,id);
  for(const [n,p,id,context] of [
    ['80',0,'sb',{after:' kVA'}],['80',0,'dB',{math:true,text:'25 + 55 = 80'}],
    ['80',0,'dB',{text:'115 × (…) + 80 × (…) + 55 × (…)'}],['80',1,'sb'],
    ['0',0,'equal'],['0',2,'reactive'],['1',1,'rho',{after:'/58'}],
    ['1',3,'rho',{math:true,text:'3 × (1/58)'}],['1',3,'multiplier',{math:true,text:'1+30/100'}],
    ['1',3,'left',{math:true,text:'1/1.30'}],['1',3,null,{math:true,text:'\\sum_{1}^{n}'}],
    ['3',0,'root',{root:true}],['3',1,'three'],['3',2,'root',{root:true}],['300',1,'factor'],
    ['115',0,'dA'],['115',0,'share',{after:'/265'}],['265',0,'share',{before:'150/'}],
    ['265',0,'loop'],['0.95',1,'local'],['95',1,'size'],['70',1,'smaller'],
    ['1000',2,'reactive'],['100',3,'percent'],['30',3,'increase'],['1.30',3,'multiplier']
  ])assert.equal(resolve(n,p,context),id,n+' / '+p+' / '+id);
  assert.deepEqual(cards.total.links,['pa','pb','pc']);
  assert.deepEqual(cards.altTotal.links,['total','po']);
  assert.deepEqual(cards.sum.links,['polaroa','oaLength','polarab','abLength','polaroc','ocLength','polarcb','cbLength']);
  for(const [id,page,formula] of [
    ['loadC',20,/Iₘₐₓ.*Pₘₐₓ.*cosφ.*Sₘₐₓ/],['sc',6,/P ÷ cosφ.*Q ÷ sinφ/],
    ['oa',8,/lAB.*lBC.*lCU₂.*lU₁A.*± I₀/],['minimum',9,/300.*ΔP%.*PΣ.*Σ₁ⁿ/],
    ['drop',7,/ΔUₐ \+ ΔUᵣ/],['next',9,/3 × ρ ÷ A.*Σ₁ⁿ/]
  ]){
    assert.equal(cards[id].source,'נוסחאון מה״ט, פברואר 2026, עמ׳ '+page);
    assert.match(cards[id].lines[0],formula);
  }
  assert.match(cards.size.source,/90\.6.*394.*S/);
});

test('Summer B 2025 Q3 recomputes ring currents, both paths, watt losses and savings at full precision',()=>{
  const {cards,resolve}=guideFor('2025-summer-b-3');
  const q=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-b.json',import.meta.url)))[2];
  function verify(x,places,p,id){
    const n=Math.abs(x).toFixed(places);
    assert.equal(resolve(n,p),id,n);
    assert.ok(cards[id].lines.some(line=>line.includes(n)),id+' / '+n);
    assert.ok(q.solution.includes(n),id+' / '+n);
  }
  const u=Math.sqrt(3)*400, sc=50000/Math.sin(Math.acos(.9));
  const loads=[[60000/.84,.84,'A'],[80000,.78,'B'],[sc,.9,'C']].map(([s,pf,name])=>{
    const i=s/u,phi=Math.acos(pf);
    const v=[i*pf,-i*Math.sin(phi)];
    verify(i,5,0,'load'+name);
    verify(phi*180/Math.PI,5,0,'angle'+name);
    for(const x of v)verify(x,4,0,'i'+name);
    return v;
  });
  const [a,b,c]=loads;
  const oa=a.map((x,i)=>(x*115+b[i]*80+c[i]*55)/265);
  const ab=oa.map((x,i)=>x-a[i]), cb=b.map((x,i)=>x-ab[i]), oc=c.map((x,i)=>x+cb[i]);
  for(const i of [0,1]){
    assert.ok(Math.abs(oa[i]+oc[i]-a[i]-b[i]-c[i])<1e-10);
    verify(oa[i]+oc[i],4,0,'balance');
  }
  let sum=0;
  for(const [id,v,l] of [['oa',oa,150],['ab',ab,35],['oc',oc,55],['cb',cb,25]]){
    for(const x of v)verify(x,4,0,id);
    verify(Math.hypot(...v),2,0,'polar'+id);
    verify(Math.hypot(...v),4,1,'polar'+id);
    verify(Math.atan2(v[1],v[0])*180/Math.PI,2,0,'polar'+id);
    sum+=Math.hypot(...v)**2*l;
  }
  const watts=60000+80000*.78+sc*.9,alt=watts+46000*.95;
  const min=w=>300*sum/(58*1.5*w),loss=s=>3*sum/(58*s),newArea=95*1.3;
  const k=Math.sqrt(3)/(58*95),d=k*(oa[0]*150+ab[0]*35);
  assert.ok(Math.abs(d-k*(oc[0]*55+cb[0]*25))<1e-10);
  for(const args of [
    [sc,2,0,'sc'],[sc*.9/1000,3,1,'pc'],[watts/1000,3,1,'total'],[watts,2,1,'total'],
    [watts*.015,2,1,'limit'],[sum,2,1,'sum'],[min(watts),2,1,'minimum'],[min(alt),2,1,'altMinimum'],
    [alt/1000,3,1,'altTotal'],[alt,2,1,'altTotal'],[loss(70),2,1,'excess'],[loss(95),2,1,'old'],
    [loss(95)/watts*100,3,1,'actual'],[d,4,2,'drop'],[400-d,2,2,'uB'],
    [400-k*oa[0]*150,2,2,'uA'],[400-k*oc[0]*55,2,2,'uC'],[newArea,1,3,'newArea'],
    [loss(newArea),2,3,'next'],[100*loss(newArea)/loss(95),2,3,'left'],
    [100*(loss(95)-loss(newArea))/loss(95),2,3,'saving']
  ])verify(...args);
});

test('Summer B 2025 Q4 distinguishes a motor count from inrush and traces both generator estimates',()=>{
  const {cards,resolve}=guideFor('2025-summer-b-4');
  const {original:[scan],solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-b.json',import.meta.url)))[3];
  const checked=new Set();
  function visit(id,trail=[]) {
    assert.ok(!trail.includes(id),[...trail,id].join(' → '));
    if(checked.has(id)) return;
    const card=cards[id];
    assert.ok(card?.source && card.label && card.why,id);
    if(card.crop){
      assert.equal(card.source,'השאלה המקורית · עמ׳ '+scan.page);
      const [x,y,w,h]=card.crop;
      assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=480 && y+h<=480*scan.height/scan.width,id);
    }
    for(const link of card.links)visit(link,[...trail,id]);
    checked.add(id);
  }
  Object.keys(cards).forEach(id=>visit(id));
  for(const id of ['count','factor','pin','eta','pfD','pfF','pfM','pfG'])assert.ok(cards[id].crop,id);
  assert.notDeepEqual(cards.count.crop,cards.factor.crop);
  assert.ok(!cards.u.crop && cards.u.source.includes('הנחת'));
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  for(const [n,i,id] of [
    ['7',4,'count'],['7',29,'factor'],['7',38,'factor'],['7',40,'count'],['7',49,'count'],['7',59,'count'],
    ['105',4,'pm'],['105',34,'pStart'],['90',39,'six'],['140',35,'first'],['140',40,'run'],
    ['1000',23,'kilo'],['1000',25,'connection'],['1',4,'km'],['1',33,'constant']
  ])assert.equal(resolve(n,0,{math:true,text:lines[i]}),id,'row '+i);
  assert.equal(resolve('15',0),'pin');
  assert.equal(resolve('15',3),'temperature');
  assert.equal(resolve('90',0),'eta');
  assert.equal(resolve('90',4),'fire');
  assert.equal(resolve('50',2),'passage');
  assert.equal(resolve('50',0),'homes');

  const q=(p,pf)=>p*Math.tan(Math.acos(pf)),u=Math.sqrt(3)*400;
  function check(id,x,places){
    const n=x.toFixed(places);
    assert.equal(resolve(n,0),id,n);
    assert.ok(cards[id].lines.some(line=>line.includes(n)),id+' / '+n);
    assert.ok(solution.includes(n),id+' / '+n);
  }
  const qd=q(425,.95),qf=q(35,.94);
  check('qd',qd,3);check('qf',qf,3);check('qm',q(105,.84),3);
  check('qRun',qf+q(105,.84),3);
  for(const alt of [false,true]){
    const pin=alt?15/.90:15;
    const P=425+35+7*pin,Q=qd+qf+q(7*pin,.84),S=Math.hypot(P,Q);
    const nominal=1000*pin/(u*.84),peak=35+(6+7)*pin,qPeak=qf+q(13*pin,.84);
    check(alt?'altP':'pSum',P,alt?3:0);
    check(alt?'altQ':'qSum',Q,alt?3:6);
    check(alt?'altS':'sSum',S,alt?3:2);
    check(alt?'altIb':'ib',S*1000/u,2);
    check(alt?'altNominal':'nominal',nominal,alt?2:5);
    check(alt?'altStart':'start',7*nominal,2);
    check(alt?'altPeak':'peak',peak,alt?3:0);
    check(alt?'altQPeak':'qPeak',qPeak,3);
    check(alt?'altSPeak':'sPeak',Math.hypot(peak,qPeak),2);
    check(alt?'altRating':'rating',Math.max(peak/.8,Math.hypot(peak,qPeak)),alt?2:1);
  }
});

test('summer B 2025 Q5 keeps board data, voltage targets and the two different 250 values separate',()=>{
  const {cards,resolve}=guideFor('2025-summer-b-5');
  const {original:[scan],solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-b.json',import.meta.url)))[4];
  const checked=new Set();
  function visit(id,trail=[]) {
    assert.ok(!trail.includes(id),[...trail,id].join(' → '));
    if(checked.has(id))return;
    const card=cards[id];
    assert.ok(card?.source && card.label && card.why,id);
    if(card.crop){
      assert.equal(card.source,'השאלה המקורית · עמ׳ '+scan.page);
      const [x,y,w,h]=card.crop;
      assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=480 && y+h<=480*scan.height/scan.width,id);
    }
    for(const link of card.links)visit(link,[...trail,id]);
    checked.add(id);
  }
  Object.keys(cards).forEach(id=>visit(id));
  for(const id of ['grid','uk','copper','core','board1','lv','goal','uph','tap5','uc','target'])assert.ok(cards[id].crop,id);
  assert.notDeepEqual(cards.board1.crop,cards.lv.crop);
  assert.notDeepEqual(cards.goal.crop,cards.lv.crop);
  assert.ok(!cards.example.crop && cards.example.source.includes('דוגמה'));
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  for(const [n,i,id] of [
    ['400',6,'board1'],['400',7,'board1'],['400',28,'lv'],['400',37,'goal'],['400',44,'goal'],
    ['400',46,'lv'],['400',48,'lv'],['2',48,'count'],['2.5',48,'step'],['20900',48,'tap5'],
    ['250',67,'example'],['250',80,'grid'],['250',82,'grid'],['400',82,'lv'],['1.1',92,'max']
  ])assert.equal(resolve(n,i<55?0:i<80?1:2,{math:true,text:lines[i]}),id,'row '+i+' / '+n);
  assert.equal(resolve('3',2,{root:true}),'root');
  assert.equal(resolve('250',4),null);

  function check(i,id,x,places){
    const n=x.toFixed(places);
    assert.ok(lines[i].includes(n),id+' / '+n);
    assert.equal(resolve(n,i<55?0:i<80?1:2,{math:true,text:lines[i]}),id,n);
    assert.ok(cards[id].lines.some(line=>line.includes(n)),id+' / '+n);
  }
  const boards=[[400,.82],[210,.9],[360,.78]];
  const P=boards.reduce((s,[v,pf])=>s+v*pf,0);
  const Q=boards.reduce((s,[v,pf])=>s+v*Math.sqrt(1-pf*pf),0);
  boards.forEach(([s,pf],i)=>{
    check(5+3*i,'phi'+(i+1),Math.acos(pf)*180/Math.PI,5);
    check(7+3*i,'q'+(i+1),s*Math.sin(Math.acos(pf)),5);
  });
  check(15,'pTotal',P,1);
  check(18,'qTotal',Q,6);
  const S=Math.hypot(P,Q),r=12500*400**2/1600000**2,z=.078*400**2/1600000,x=Math.sqrt(z*z-r*r);
  check(22,'sTotal',S,5);check(24,'pfOld',P/S,6);
  check(28,'r',r,8);check(30,'z',z,4);check(33,'x',x,10);
  const drop=1000*(P*r+Q*x)/400,ua=Math.sqrt(3)*12380,ratio=ua/(400+drop);
  check(38,'du',drop,6);check(40,'ua',ua,3);check(44,'ideal',ratio,6);check(46,'search',ratio*400,2);
  const voltages=[23100,22550,22000,21450,20900].map(t=>ua*400/t-drop);
  for(const v of voltages)assert.ok(solution.includes(v.toFixed(2)));
  assert.ok(voltages.slice(0,4).every(v=>Math.abs(v-400)>Math.abs(voltages[4]-400)));
  check(52,'ub',voltages[4],2);check(54,'other',voltages[3],2);
  const required=Q-P*Math.tan(Math.acos(.92)),actual=250*(400/440)**2;
  check(61,'qc',required,5);check(66,'nameplate',required*(440/400)**2,2);check(67,'delivered',actual,5);
  check(69,'targetS',P/.92,5);check(71,'before',100*S/1600,2);check(72,'atTarget',100*P/.92/1600,2);
  const newS=Math.hypot(P,Q-actual);
  check(75,'remaining',Q-actual,5);check(77,'newS',newS,5);check(78,'newPf',P/newS,5);check(79,'after',newS/16,2);
  const xs=400**2/250e6,zk=Math.hypot(r,x+xs),ik=1.1*400/(Math.sqrt(3)*zk)/1000;
  check(82,'xs',xs,5);check(87,'xAll',1000*(x+xs),6);check(89,'zAll',1000*zk,6);
  check(93,'ik',ik,5);check(93,'ik',Math.atan2(x+xs,r)*180/Math.PI,2);check(95,'ik',ik,2);
});

test('summer B 2025 Q7 separates line data, coil settings, feeder CT and parallel insulation paths',()=>{
  const {cards,resolve}=guideFor('2025-summer-b-7');
  const {original:[scan],solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-b.json',import.meta.url)))[6];
  const checked=new Set();
  function visit(id,path=[]) {
    assert.ok(!path.includes(id),[...path,id].join(' → '));
    if(checked.has(id))return;
    const card=cards[id];
    assert.ok(card?.source && card.label && card.why,id);
    if(card.crop){
      assert.equal(card.source,'השאלה המקורית · עמ׳ '+scan.page);
      const [x,y,w,h]=card.crop;
      assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=480 && y+h<=480*scan.height/scan.width,id);
    }
    for(const link of card.links)visit(link,[...path,id]);
    checked.add(id);
  }
  Object.keys(cards).forEach(id=>visit(id));
  for(const id of ['voltage','frequency','residual','ct','load3','cable1','air3','r','x','idle'])assert.ok(cards[id].crop,id);
  assert.notDeepEqual(cards.cable1.crop,cards.air3.crop);
  assert.notDeepEqual(cards.pf.crop,cards.idle.crop);
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  function origin(i,n,options={}) {
    assert.ok(lines[i].includes(n),'row '+i+' / '+n);
    return resolve(n,i<3?0:i<59?1:i<83?2:i<94?3:4,{text:lines[i],math:true,...options});
  }
  for(const [i,n,id] of [
    [0,'3','faultFactor'],[16,'10','load3'],[17,'3','threePhases'],[20,'3','air1'],
    [20,'12','cable1'],[22,'12','air3'],[23,'3','sum'],[24,'15','length1'],[24,'0.15','r'],
    [30,'3','twiceThree'],[30,'0','air2'],[30,'12','air3'],[35,'12','cable1'],[36,'15','airTotal'],
    [37,'15','airTotal'],[38,'0.15','cAir'],[39,'10','micro'],[43,'3','qFactor'],[43,'2','omega'],
    [68,'0.84389','qcCheck'],[72,'5','residual'],[84,'14','cable2'],[103,'14','paths'],[109,'14','paths'],[110,'14','cable2']
  ])assert.equal(origin(i,n),id,i+' / '+n);
  assert.equal(origin(16,'10',{degree:true}),'mega');
  assert.equal(origin(43,'3',{root:true}),'root');
  assert.equal(resolve('2',3,{before:'מעגל '}),null);
  assert.equal(resolve('3',1,{before:'מעגל '}),null);
  function check(i,id,x,places){
    const n=x.toFixed(places);
    assert.equal(origin(i,n),id,n);
    assert.ok(cards[id].lines.some(line=>line.includes(n)),id+' / '+n);
  }
  const U=22000,phase=U/Math.sqrt(3),omega=2*Math.PI*50;
  const feeders=[[9,3,12],[7,0,14],[10,12,4]];
  let dP=0,dQ=0,C=0;
  for(const [index,[load,air,cable]] of feeders.entries()){
    const I=load*1e6/(Math.sqrt(3)*U);
    check(14+index,'i'+(index+1),I,5);
    dP+=3*I**2*.15*(air+cable);
    dQ+=3*I**2*.4*air;
    C+=air*.01+cable*.18;
  }
  check(25,'loss',dP,2);check(31,'qAir',dQ,2);check(38,'cAll',C,2);
  const qc=3*phase**2*omega*C*1e-6,pa=26*.8+dP/1e6,qa=26*.6+(dQ-qc)/1e6;
  check(46,'qc',qc,2);check(48,'pa',pa,5);check(51,'qa',qa,5);
  check(56,'sa',Math.hypot(pa,qa),2);check(58,'sa',Math.atan2(qa,pa)*180/Math.PI,2);
  const ic=phase*omega*C*1e-6,ic2=phase*omega*14*.18e-6,other=3*(ic-ic2);
  check(60,'phase',phase,2);check(65,'ic',ic,4);check(70,'ick',3*ic,4);
  check(86,'ic2',ic2,4);check(88,'ick2',3*ic2,4);check(90,'other',other,4);
  for(const [mode,sign,row] of [['over',1,0],['under',-1,1]]){
    const il=3*ic+sign*5;
    check(74+2*row,mode,il,4);
    check(80+2*row,'l'+mode,phase/(omega*il),5);
    check(92+row,'ct'+mode,Math.abs(il-other),2);
    assert.ok(cards['ct'+mode].links.includes('ct'));
  }
  const angle=Math.acos(.02),ir=ic2/Math.tan(angle),r=phase/ir;
  check(97,'idleAngle',angle*180/Math.PI,3);check(98,'tan',Math.tan(angle),4);
  check(101,'ir',ir,7);check(103,'ir1',ir/14,8);
  check(108,'r1',r*14,0);check(108,'r1',r*14/1e6,3);
  check(109,'rAll',r/1e6,5);check(110,'product',r*14/1e6,3);
});

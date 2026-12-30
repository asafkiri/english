import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const json=name=>JSON.parse(readFileSync(new URL('../content/'+name+'.json',import.meta.url)));
const bank=json('exams/2026/spring-b'),catalog=json('catalog').examLessons;
for(const [n,name,end] of [[2,'coil',976.983],[3,'taps',821.675],[4,'breakers',1029.578],[5,'short',1063.142],[6,'light',1124.772],[7,'saving',1342.35],[8,'switching',960.01]]){
 test('Spring B 2026 · '+name,async()=>{
  const {rows,sections,marks,sizes,draw}=await import('../assets/podcast/s26/'+name+'.mjs');
  assert.equal(catalog.filter(i=>i.id==='2026-spring-b-'+n).length,1);
  if(n===2||n===3||n===4||n===5)assert.equal(catalog.find(item=>item.id==='2026-spring-b-'+n).revision,2);
  const count=bank[n-1].solution.match(/class="tex-block"/g).length;
  assert.equal(rows[0][0],0);
  for(const [id] of sections)assert.ok(rows.some(r=>r[1]===id));
  for(const [i,[at,id,title,desc,f]] of rows.entries()){
   assert.ok(title&&desc&&at<end&&(!i||at>rows[i-1][0]));
   if(/^\d+(:\d+)?$/.test(f))assert.ok(f.split(':').every(j=>+j<count));
   for(const [page,svg] of marks(id))assert.ok(sizes[page]&&svg);
   for(const t of [0,1.1,60]){
    const frame=()=>draw(id,t,sizes.map(()=> 'paper.webp'));
    assert.doesNotMatch(frame(),/NaN|undefined|Infinity/);
    assert.equal(frame(),frame());
   }
  }
 });
}
test('Physical checks for the four narrated examples',()=>{
 assert.equal((.1*3*750000/(Math.sqrt(3)*24000)).toFixed(2),'5.41');
 for(const drop of [22.144,23.197]){
  assert.ok(400*22.32/21.45-drop<400);
  assert.ok(400*22.32/20.90-drop>400);
 }
 assert.ok(96*.697<80&&122*.697>80);
 const phi=Math.atan2(9.472582,2.285887);
 const amp=1.1*400*Math.sqrt(2/3)/Math.hypot(9.472582,2.285887);
 assert.equal((amp*(Math.sin(2*Math.PI*50*.007-phi)+Math.sin(phi)*Math.exp(-7/13.19057))).toFixed(2),'49.14');
});

test('Lighting, transformer threshold, capacitor contactor and supply limits',()=>{
 assert.equal(45*250/1000,11.25);
 const beta=Math.sqrt(1*2*2/14);
 assert.equal((1600*beta).toFixed(2),'855.24');
 assert.equal(Math.round(1600*beta*.92),787);
 const min=1.43*16500/(Math.sqrt(3)*400);
 assert.equal([25,32,40,50].find(v=>v>=min),40);
 assert.equal((22*1.1).toFixed(1),'24.2');
});

test('Spring B Q7 uses the booklet before substitution, including after a seek',async()=>{
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const {formulaHelp}=await import('../assets/formula-sources.mjs');
 const {rows,originalLines}=await import('../assets/podcast/s26/saving.mjs');
 const id='2026-spring-b-7';
 const {solution}=bank.find(q=>q.number===7);
 const lines=Array.from(solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]);
 const at=seconds=>rows.filter(row=>row[0]<=seconds).at(-1);
 for(const line of lines)assert.ok(formulaHelp(line,id),line);
 for(const [,phase,,,source,page] of rows){
  const ref=bookletStep(id,phase);
  if(!ref)continue;
  assert.equal(+page,ref.page);
  assert.ok(lines.includes(ref.tex),ref.tex);
  if(!/^\d+(:\d+)?$/.test(source))continue;
  const i=Number(source.split(':')[0]);
  if(originalLines.has(i))assert.equal(ref.tex,lines[i]);
 }
 const beta=String.raw`\beta=\sqrt{\frac{N\cdot(N+1)\cdot\Delta P_{fe}}{\Delta P_{cun}}}`;
 assert.ok(solution.indexOf(beta)>0&&solution.indexOf(beta)<solution.indexOf('0.53452'));
 assert.equal(catalog.find(item=>item.id===id).revision,2);
 assert.ok(rows.length>250);
 assert.equal(new Set(rows.map(row=>row[1])).size,rows.length);
 assert.ok(rows.every(row=>!row[2].includes('תיקון')));
 for(const t of [1100,1107,1124]){
  const [,phase]=at(t);
  assert.deepEqual([bookletStep(id,phase).page,bookletStep(id,phase).tex],[21,beta]);
 }
 assert.ok(lines[at(1100)[4]].includes('1\\cdot(1+1)\\cdot2'));
 assert.ok(lines[at(1107)[4]].includes('0.53452'));
 assert.ok(lines[at(1124)[4]].includes('855.24'));
 for(const [t,page] of [[297,20],[530,16],[560,17],[608,6],[627,9],[700,20],[853,16],[903,16],[940,17],[1191,24],[1228,6]]){
  assert.equal(bookletStep(id,at(t)[1])?.page,page,'booklet page at '+t);
 }
 assert.ok(solution.indexOf('C_{Qn}=b')<solution.indexOf('C_{Wn}=C_{Qn}'));
 assert.ok(solution.indexOf('C_{Wn}=C_{Qn}')<solution.indexOf('n\\approx\\frac{30999.38}'));
 assert.doesNotMatch(solution,/0\.37\b|7\\beta\^2=2|T=\\frac\{C_0\}/);
});

test('Spring B Q7 keeps precision across all three loads and both power factors',()=>{
 const {solution}=bank.find(q=>q.number===7);
 const tan=c=>Math.tan(Math.acos(c));
 const cost=80*2000*(tan(.85)-tan(.92));
 const threshold=1600*Math.sqrt(1*(1+1)*2/14);
 let saving=0;
 for(const [p,h] of [[600,12],[1200,8],[2000,4]]){
  const loss=cos=>{
   const i=p/(Math.sqrt(3)*12.6*cos);
   const kw=3*i**2*500/(34*25*1000);
   for(const x of [i,kw])assert.ok(solution.includes(x.toFixed(6)));
   assert.equal(p/cos>threshold,p!==600);
   return kw;
  };
  saving+=(loss(.85)-loss(.92))*h;
 }
 const yearly=saving*5*50;
 for(const x of [cost,yearly,yearly*.6,cost/(yearly*.6),threshold,threshold*.85,threshold*.92])
  assert.ok(solution.includes(x.toFixed(2)),x);
 assert.ok(solution.includes('06:00')&&solution.includes('18:00'));
});

test('Spring B Q6 · the recorded solution follows the printed equations through the panel checks',async()=>{
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const {originalLines,rows}=await import('../assets/podcast/s26/light.mjs');
 const id='2026-spring-b-6';
 const {solution}=bank.find(q=>q.number===6);
 const lines=Array.from(solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]);
 const seen=new Set(),at=t=>rows.findLast(r=>r[0]<=t);
 assert.equal(new Set(rows.map(r=>r[1])).size,rows.length);
 assert.equal(catalog.find(item=>item.id===id).revision,2);
 for(const [,key,,,f,page] of rows){
  const ref=bookletStep(id,key);
  if(!ref){
   if(/^\d+(:\d+)?$/.test(f))assert.ok(!originalLines.has(parseInt(f,10)),key);
   continue;
  }
  const index=lines.indexOf(ref.tex);
  assert.equal(Number(page),ref.page);
  assert.ok(originalLines.has(index),key);
  if(/^\d+(:\d+)?$/.test(f)&&originalLines.has(parseInt(f,10)))assert.equal(index,parseInt(f,10),key);
  seen.add(index);
 }
 assert.deepEqual(seen,originalLines);
 assert.equal(seen.size,10);
 for(const [t,key,page] of [[378,378],[421.5,427,18],[527,534,18],[533,542,18],[553,558,18],
  [559,563,18],[599,608,19],[612,623,19],[620,630,19],[694,707,19],[829,847,3],[922,943,20],[934,950,3]]){
  const [,phase]=at(t);
  assert.equal(phase,key);
  assert.equal(bookletStep(id,phase)?.page,page);
 }
});

test('Spring B Q4 · motor current, two independent overload checks and the actual Ir axis',async()=>{
 const id='2026-spring-b-4';
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const {formulaHelp}=await import('../assets/formula-sources.mjs');
 const {rows,originalLines,marks}=await import('../assets/podcast/s26/breakers.mjs');
 const lines=[...bank[3].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)]
  .map(m=>m[1].replaceAll('&lt;','<').replaceAll('&gt;','>'));
 assert.equal(lines.length,35);
 const shown=new Set();
 for(const [,key,,,index,page] of rows){
  if(!/^\d+(:\d+)?$/.test(index))continue;
  const [a,b=a]=index.split(':').map(Number);
  for(let i=a;i<=b;i++)shown.add(i);
  if(originalLines.has(a)){
   const ref=bookletStep(id,key);
   assert.equal(+page,20);
   assert.equal(ref.page,20);
   assert.equal(ref.tex,lines[a]);
  }
 }
 lines.forEach((line,i)=>assert.ok(shown.has(i)&&formulaHelp(line,id),line));
 const ib=32000/.84/(Math.sqrt(3)*400*.81);
 assert.equal((ib*3).toFixed(2),'203.65');
 assert.ok(ib*3>200&&1.3*200<1.45*286*.85);
 for(const [t,key] of [[196,193],[210,208],[225,220],[242,241],[694,702],[697,705],[776,790],[896,906]])
  assert.equal(rows.findLast(r=>r[0]<=t)[1],key);
 assert.deepEqual(marks(790),marks(780));
 const file=readFileSync(new URL('../audio/exams/'+id+'.m4a',import.meta.url)),mvhd=file.indexOf('mvhd');
 assert.ok(mvhd>0&&mvhd<file.indexOf('mdat'));
 assert.ok(Math.abs(file.readUInt32BE(mvhd+20)/file.readUInt32BE(mvhd+16)-1029.578)<.05);
});

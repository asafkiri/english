import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { guide } from '../assets/podcast/s26/lesson.mjs';
import { locate } from '../assets/podcast/player.mjs';
import { bookletStep } from '../assets/podcast/booklet-steps.mjs';

const exam=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a.json',import.meta.url)));

async function lesson(n){
 const paper='2025-spring-a-'+n;
 const lines=[...exam[n-1].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1],closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?[{src:'scan.webp'}]:lines
 };
 const track=await guide(card,n,'a','spring',2025,paper);
 function view(second){
  const [start,kind,id,title,caption,formula,reference]=track.cues[locate(track.cues,second)];
  const svg=track.commonScene(kind,id,second-start);
  const origin=bookletStep(paper,id)??reference;
  return [title,caption,track.lessonFormula(formula),origin?.topic,origin?.tex,origin?.detail,svg.replace(/<[^>]*>/g,' ')].join(' ');
 }

 // Seek to the answer, then rewind through every preceding cue. A paused
 // seek renders the completed animation even at the beginning of a cue.
 return function reveal(at,pattern,from=0){
  const earlier=track.cues.map(cue=>cue[0]).filter(t=>t>=from&&t<at).reverse();
  for(const paused of [false,true]){
   audio.paused=paused;
   assert.match(view(at),pattern,'missing '+pattern+' at '+at);
   for(const second of [at-.01,...earlier]){
    assert.doesNotMatch(view(second),pattern,'early '+pattern+' at '+second+' (paused='+paused+')');
   }
  }
 };
}

test('90624 spring A Q1 · values stay hidden until spoken, including after a backward seek',async()=>{
 const reveal=await lesson(1);
 reveal(310.37,/0\.91/);
 reveal(379.87,/69\.23/);
 reveal(411.89,/\b57\b/);
 reveal(417.29,/51\.87/);
 reveal(428.69,/\b73\b/);
 reveal(433.57,/66\.43/);
 reveal(464.06,/91\.35/);
 reveal(479.61,/96\.32/);
 reveal(551.21,/25 cm/);
 reveal(589.82,/TN-C-S/);
 reveal(805.48,/\b250\b/);
 reveal(871.58,/0\.92/);
 reveal(958.47,/0\.828/);
 reveal(1004.54,/12[ ,]?720/);
 reveal(1140.61,/2(?:\\,|[ ,])?500/);
 reveal(1171.92,/7[ ,]?632/);
 reveal(1200.417,/5(?:\\,|[ ,])?132/);
 reveal(1204.31,/9\.74/);
 reveal(1271.21,/0\.46/);
});

test('90624 spring A Q1 · distinguish the two returns and the full denominator',async()=>{
 const {rows,draw}=await import('../assets/podcast/a25/q1.mjs');
 const key='2025-spring-a-1';
 const at=t=>rows[locate(rows,t)];
 const step=k=>bookletStep(key,k);
 assert.match(at(85)[4],/15.*kW/);
 assert.match(at(271)[5].detail,/ל׳.*400/);
 assert.match(at(271)[5].topic,/העמסה והגנה/);
 assert.equal(at(716)[1],'closed');
 assert.match(draw('closed',60,[]),/PEN/);
 assert.match(draw('closed',60,[]),/PE</);
 assert.match(at(751)[5].detail,/8.*204/);
 assert.equal(at(870)[1],'bound');
 assert.match(step('formula').tex,/L-GND.*U_\{ph\}.*Z_L\+Z_E/);
 assert.match(step('sag').tex,/0\.9.*U_\{ph\}.*Z_L\+Z_N/);
 assert.match(step('replace').tex,/L-GND.*Z_L\+Z_E/);
 assert.match(at(940)[4],/Z_s=.*Z_L\+Z_E.*0\.9.*\}\{Z_s\}/);
 assert.doesNotMatch(at(940)[4],/Z_L\+Z_s/);
 assert.match(at(997)[4],/060.*kWh/);
 for(const [k,page] of Object.entries({fault:11,sag:11,low:11,power:20,save:16,annualCost:16,charge:17,balance:17,years:17}))
  assert.equal(step(k).page,page,k);
 assert.match(step('power').tex,/W_\{ya\}.*sum.*P_i.*t_i/);
 assert.match(step('balance').tex,/C_\{Wn\}.*Delta W.*B=b.*Q_C.*C_\{Qn\}.*100.*C_\{Wn\}=C_\{Qn\}/);
 assert.equal(at(1284)[1],'finish');
 assert.doesNotMatch(JSON.stringify(rows),/(תיקון|דיוק) (ל|ב)קריינות/);
});

test('90624 spring A Q2 · RMS, peak, reactor, bus and tie currents',async()=>{
 const reveal=await lesson(2);
 reveal(213.4,/36\.87/);
 reveal(222.41,/3\.75/);
 reveal(266.131,/1\.39656/);
 reveal(285.891,/0\.69828/);
 reveal(335.01,/6\.275/);
 reveal(427.4,/8\.875/);
 reveal(433.044,/17\.75/);
 reveal(520.33,/0\.002346/);
 reveal(530.92,/2\.3466/);
 reveal(584.16,/0\.3004/);
 reveal(593.017,/3\.6571/);
 reveal(606.258,/3\.6447/);
 reveal(639.232,/5\.9914/);
 reveal(642.98,/5\.9989/);
 reveal(658.61,/42\.35/);
 reveal(706.596,/16\.9356/);
 reveal(743.85,/16\.9329/);
 reveal(761.539,/10\.94/);
 reveal(798.22,/34\.82|34\.83/);
 reveal(819.771,/15\.234/);
 reveal(872.68,/48\.21[7-9]|48\.22/);
 reveal(924.253,/38\.56/);
 reveal(928.39,/9\.67/);
 // The tie carries the entire TR2 contribution when TR1 is disconnected.
 reveal(955.535,/42\.35/,827.54);
 reveal(966.234,/50(?:\s|\\,)(?:kA|קילו|\\mathrm\{kA)/,827.54);
});

test('90624 spring A Q2 · use the current conjugate, reactor relation and tie switching states',async()=>{
 const {rows,draw}=await import('../assets/podcast/a25/q2.mjs');
 const step=key=>bookletStep('2025-spring-a-2',key);
 const at=t=>rows[locate(rows,t)];
 const scene=t=>draw(at(t)[1],60,[]);
 assert.equal(at(197)[1],'conjugate');
 assert.match(step('conjugate').tex,/U.*I\^\*/);
 assert.match(scene(197),/I\*/);
 assert.doesNotMatch(scene(197),/S\*/);
 for(const [key,p] of Object.entries({parallel:3,conjugate:6,powerLine:6,apply:11,xg:12,
  shock:13,reflect:13,resistance:12,totalZ:12,targetX:12,omega:22,micro:22,
  smallL:22,warning:11,divide:3,heat:14,force:14,drop:6,loss:9}))assert.equal(step(key).page,p,key);
 assert.match(step('omega').tex,/X_L=.*U_\{ph\}.*I_L.*omega.*L_P.*2\\pi.*f.*L_P/);
 assert.match(step('drop').tex,/sqrt3.*R_L.*cos.*X_L.*sin/);
 assert.match(at(820)[3],/ההתנגדות נשארת קבועה/);
 assert.equal(at(834)[1],'tieOpen');
 assert.match(at(834)[4],/Q1.*=0/);
 assert.match(scene(929),/BB1\s*→\s*Q1\s*→\s*BB2/);
 assert.match(scene(965),/42\.35 kA &gt; 40 kA/);
 assert.match(at(968)[3],/רק חיבור במקביל/);
 assert.match(scene(974),/המשרן/);
 assert.equal(at(1086.7)[1],'end');
 assert.doesNotMatch(JSON.stringify(rows),/(דיוק|תיקון) (ל|ב)קריינות/);
});

test('90624 spring A Q3 · branch current, compensation, loss and generator voltage',async()=>{
 const reveal=await lesson(3);
 reveal(245.884,/23\.07/);
 reveal(253.154,/30\.177/);
 reveal(285.027,/122\.49/);
 reveal(292.686,/45\.008/);
 reveal(299.364,/86\.628/);
 reveal(320.552,/36\.084/);
 reveal(322.77,/33\.919/);
 reveal(358.032,/157\.44/);
 reveal(367.75,/116\.806/);
 reveal(380.127,/196\.04/);
 reveal(384.295,/36\.57/);
 reveal(479.631,/10\.0589/);
 reveal(487.606,/408\.94/);
 reveal(520.435,/46\.316/);
 reveal(536.938,/32\.089/);
 reveal(543.733,/70\.489/);
 reveal(588.836,/172\.502/);
 reveal(604.1,/2650\.8/);
 reveal(607.296,/2\.651/);
 reveal(676.543,/191\.361/);
 reveal(689.406,/120\.521/);
 reveal(705.304,/6\.526/);
 reveal(725.116,/416\.53/);
 reveal(730.848,/417/,725.116);
 reveal(759.564,/שינויים/,734.892);
 reveal(760.403,/לחמש שנים/,734.892);
 reveal(768.941,/חברת החשמל/,734.892);
 reveal(773.012,/לוח החיבורים/,734.892);
});

test('90624 spring A Q3 · use the segment-current rows in both directions and isolate sources',async()=>{
 const {draw}=await import('../assets/podcast/a25/q3.mjs');
 const source=id=>bookletStep('2025-spring-a-3',id);
 for(const id of ['full','totalDrop','capI','genDrop','genA','genR','both']){
  const {page,tex}=source(id);
  assert.equal(page,7);
  assert.ok(tex.includes('\\Delta U=\\Delta U_a+\\Delta U_r'));
  assert.match(tex,/rho.*\\sum.*I_\{ai\}.*X_0.*1000.*\\sum.*I_\{ri\}/);
 }
 for(const [id,page] of Object.entries({convert:8,norm:6,power:9,capResult:16,active:20})){
  assert.equal(source(id).page,page);
 }
 const diagram=id=>draw(id,60,[]).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
 assert.match(diagram('local'),/SW3 פתוח.*SW1 סגור.*D → C → B.*B \+ C.*SW2 פתוח/);
 assert.match(diagram('capResult'),/SW3 פתוח.*SW1 סגור.*SW2 סגור/);
 assert.match(diagram('genFirst'),/SW3 סגור.*SW1 פתוח.*B \+ C \+ D.*SW2 פתוח/);
 assert.match(diagram('genSecond'),/53 m C \+ D.*SW2 פתוח/);
});

test('90624 spring A Q4 · cable grouping, voltage drop, capacitor and starting time',async()=>{
 const reveal=await lesson(4);
 reveal(274.63,/280/);
 reveal(292.93,/22\.5/);
 reveal(299.79,/352\.5/);
 reveal(382.44,/210/);
 reveal(408.94,/12\.751/);
 reveal(419.78,/222\.75/);
 reveal(450.04,/416\.98/);
 reveal(518.5,/601\.86/);
 reveal(537.89,/630/);
 reveal(614.67,/0\.91/);
 reveal(668.15,/286/);
 reveal(675.25,/0\.60/);
 reveal(693.87,/624\.62/);
 reveal(725.84,/628/);
 reveal(767.364,/0\.55/);
 reveal(775.99,/251\.74|251\.75/);
 reveal(784.71,/219/);
 reveal(792.56,/253/);
 reveal(801.35,/633\.13/);
 reveal(939.55,/1200/);
 reveal(965.47,/4\.319|4\.32/);
 reveal(982.28,/1\.08/);
 reveal(1113.11,/32\.289/);
 reveal(1130.27,/21\.565/);
 reveal(1154.43,/83\.43/);
 reveal(1172.48,/84\s*(?:kvar|קילו־ואר)/,1154.43);
 reveal(1187.02,/138\.75/);
 reveal(1198.51,/0\.93051/);
 reveal(1288.31,/180\.42/);
 reveal(1312.31,/1(?:[ ,]|\\,|\{,\})?299\.(?:03|04)/);
 reveal(1371.77,/26\.07/);
 reveal(1390.47,/43\.875/);
 reveal(1403.45,/45\.5625/);
 reveal(1429.89,/546\.79/);
 reveal(1491.62,/597\.87/);
});

test('90624 spring A Q4 · published sources, cable limits and motor threshold',async()=>{
 const {rows}=await import('../assets/podcast/a25/q4.mjs');
 const source=id=>bookletStep('2025-spring-a-4',id);
 assert.doesNotMatch(JSON.stringify(rows),/דיוק ב(?:קריינות|הקלטה)|תיקון ל(?:קריינות|הקלטה)|417\.9825|\b223\b/);
 for(const id of ['ib','motorCurrent','rated','reduced']){
  assert.equal(source(id).page,20);
  assert.match(source(id).tex,/P_\{max\}.*cos.*S_\{max\}/);
 }
 assert.match(source('law').tex,/cos.*angle.*sin.*angle/);
 for(const id of ['sumdrop','reactive','zero','plugDrop','volts']){
  assert.equal(source(id).page,7);
  assert.match(source(id).tex,/U_a.*U_r.*rho.*\\sum.*P_i.*X_0.*1000.*\\sum.*Q_i/);
 }
 assert.equal(source('percent').page,6);
 assert.equal(source('qc').page,16);
 assert.match(source('subCap').tex,/tan.*קיים.*tan.*רצוי/);
 const amp=(n,iz,c5)=>n*iz*.91*c5;
 assert.ok(amp(4,286,.60)<630 && amp(6,219,.5)<630 && amp(5,253,.55)>=630);
 const q=280*.75+22.5*Math.tan(Math.acos(.87));
 assert.equal(Math.hypot(352.5,q).toFixed(4),'416.9825');
 assert.equal((q-352.5*Math.tan(Math.acos(.93))).toFixed(5),'83.43442');
 const square=(7.2*100000/(Math.sqrt(3)*400*.8))**2;
 assert.ok(26*square<44e6 && 27*square>44e6);
});

test('90624 spring A Q5 · neutral, power triangle and three voltages after disconnection',async()=>{
 const reveal=await lesson(5);
 reveal(197.04,/\bTT\b/);
 reveal(232.37,/5\\\s*\\Omega|חמישה אוהם/);
 reveal(334.41,/230\.94/);
 reveal(445.87,/130\.217/);
 reveal(457.51,/126\.104|126\.105/);
 reveal(468.62,/129\.01/);
 reveal(521.21,/167\.81/);
 reveal(651.9,/24\.21153/);
 reveal(660.32,/32\.61450/);
 reveal(700.59,/40\.619|40\.62/);
 reveal(716.11,/0\.596/);
 reveal(793.63,/230\.94/,724.27);
 reveal(853.11,/הנתק לבדו לא יגרום להפסקה/);
 reveal(969.67,/0\.453966/);
 reveal(979.45,/69\.98/);
 reveal(1005.86,/338\.16/);
 reveal(1013.75,/64\.51/);
 reveal(1020.59,/357\.17/);
 reveal(1031.139,/69\.8501/);
 reveal(1033.399,/34\.3618/);
 reveal(1035.669,/35\.4882/);
 reveal(1077.158,/תשובת החזרה · לא/);
});

test('90624 spring A Q5 · original booklet rows and mutually exclusive open points',async()=>{
 const {rows,draw}=await import('../assets/podcast/a25/q5.mjs');
 const source=k=>bookletStep('2025-spring-a-5',k);
 assert.doesNotMatch(JSON.stringify(rows),/24\.11543|דיוק בקריינות|פתרון רשמי/);
 assert.equal(source('phase').page,3);
 assert.match(source('phase').tex,/U_\{line\}.*sqrt3.*U_\{ph\}/);
 for(const [i,k] of ['one','two','three'].entries()){
  const s=source(k);
  assert.equal(s.page,3);
  assert.ok(s.tex.includes('l'+(i+1))&&s.tex.includes('Z_'+'ABC'[i])&&s.tex.includes('varphi'));
 }
 assert.match(source('powerSum').tex,/phA.*\*.*phB.*\*.*phC.*\*/);
 assert.equal(source('factor').page,6);
 assert.match(source('factor').tex,/cos.*angle.*sin.*angle.*U.*cdot I\^\*/);
 assert.equal(source('displace').page,4);
 assert.match(source('displace').tex,/U_\{phA\}.*U_\{phB\}.*U_\{phC\}.*dfrac1.*dfrac1.*dfrac1/);
 for(const [i,k] of ['v1','v2','v3'].entries()){
  const f=source(k);
  assert.equal(f.page,4);
  assert.ok(f.tex.includes('ph'+'ABC'[i])&&f.tex.includes('Z_'+'ABC'[i]));
 }
 const frame=k=>draw(k,60,[]);
 assert.match(frame('cutA'),/נתק במופע הראשון בלבד/);
 assert.match(frame('restore'),/כל ארבעת המוליכים מחוברים/);
 assert.match(frame('cutB'),/נתק במוליך האפס בלבד/);
 assert.match(frame('resultBcheck'),/IΔ = 0/);
 assert.doesNotMatch(frame('hook'),/IΔn|IΔ = 0/);
 assert.match(frame('summary'),/כל ארבעת המוליכים מחוברים/);
});

test('90624 spring A Q6 · separate operating currents, fault, thermal limit and compensation',async()=>{
 const reveal=await lesson(6);
 reveal(191.915,/773\.318|773\.32/);
 reveal(213.575,/480\s*(?:kVA|קו״א|\\,\\mathrm\{kVA\})/);
 reveal(233.345,/1(?:,|\{,\})?251\.33/);
 reveal(241.985,/57\.34/);
 reveal(250.155,/63[\s\\]*A|63 אמפר/);
 reveal(314.527,/58\.58/);
 reveal(368.307,/1116\.19/);
 reveal(375.217,/1,?250\s*(?:A|אמפר)/);
 reveal(454.618,/9\.16/);
 reveal(520.467,/6\.48/);
 reveal(626.198,/230\.79/);
 reveal(647.249,/269\.01|269\.00574/);
});

test('90624 spring A Q6 · original table, distinct fault paths, thermal units and direct compensation',async()=>{
 const {rows,draw}=await import('../assets/podcast/a25/q6.mjs');
 const cue=id=>rows.find(r=>r[1]===id);
 const source=id=>bookletStep('2025-spring-a-6',id);
 const frame=id=>draw(id,60,[]);
 assert.doesNotMatch(JSON.stringify(rows),/תיקון לקריינות|דיוק לקריינות|דיוק להקלטה|7\.128/);
 for(const [j,[I,pf]] of [[350,.75],[330,.79],[450,.93]].entries()){
  const row=cue('row'+(j+1));
  assert.equal(row[7],'r'+(j+1));
  assert.ok(row[4].includes(String(I)) && row[4].endsWith('='+pf));
 }
 for(const id of ['isolate','high','expanded','low']){
  assert.equal(source(id).page,20);
  assert.match(source(id).tex,/I_.*frac.*P_.*sqrt3.*cos.*frac.*S_.*sqrt3/);
 }
 assert.equal(source('res').page,12);
 assert.equal(source('ratioLoss').page,24);
 assert.equal(source('varLoss').page,23);
 assert.equal(source('missing').page,11);
 assert.equal(source('given').page,12);
 assert.match(cue('given')[3],/לא נאמר/);
 assert.match(frame('body'),/מוליך הארקה/);
 assert.equal(cue('three')[6],'phaseFault');
 assert.equal(cue('estimate')[6],'bodyFault');
 assert.equal(source('stress').page,14);
 assert.match(source('stress').tex,/sqrt.*I_K\^2.*k\^2/);
 assert.equal(cue('substitute')[4],'28');
 for(const id of ['substitute','subExt','result','corrected']){
  assert.equal(source(id).page,16);
  assert.match(source(id).tex,/tan.*קיים.*tan.*רצוי/);
 }
 assert.equal((200/(Math.sqrt(3)*12.6)*Math.sqrt(.5)).toFixed(2),'6.48');
 assert.equal((1084.4288982*(Math.tan(Math.acos(1084.4288982/1251.3368831))-Math.tan(Math.acos(.94)))).toFixed(2),'230.79');
 assert.equal((1091.6984*(Math.tan(Math.acos(1091.6984/1278.41648))-Math.tan(Math.acos(.94)))).toFixed(2),'269.01');
});

test('90624 spring A Q7 · reveal each value only at its own cue in either seek direction',async()=>{
 const reveal=await lesson(7);
 reveal(189.88,/38\s*(?:km|\\,\\mathrm\{km\})/);
 reveal(215.7,/0\.170/);
 reveal(239.84,/3\.742/);
 reveal(287.13,/11[ ,]?547/);
 reveal(337.32,/0\.00117558/);
 reveal(354.15,/850\.64/);
 reveal(374.82,/13\.57/);
 reveal(470.96,/23\.51/);
 reveal(516.05,/40\.72/);
 reveal(609.29,/CTΣ = 0 A/);
 reveal(675.62,/UAN = 0 V/);
 reveal(716.53,/0\s*−\s*j20,000/);
 reveal(796.58,/181\.81/);
 reveal(813.59,/\b110\b/);
 reveal(831.13,/63\.51/);
 reveal(865.63,/V_3=0|V3 · L3\s+0 V/);
});

test('90624 spring A Q7 · fault loop, three meter connections and booklet rows',async()=>{
 const {rows,draw}=await import('../assets/podcast/a25/q7.mjs');
 const cue=id=>rows.find(r=>r[1]===id);
 const source=id=>bookletStep('2025-spring-a-7',id);
 const frame=id=>draw(id,60,[]);
 assert.doesNotMatch(JSON.stringify(rows),/תיקון לקריינות|מתח של L3 בריבוע/);
 for (const n of [1,2,3]) {
  assert.match(frame('meter'+n),new RegExp('L'+n+'\\s+→\\s+V'+n));
 }
 assert.match(frame('back'),/M675 242L630 282L660 282L638 323/);
 assert.doesNotMatch(frame('out'),/40\.72|CTΣ =/);
 assert.match(frame('faultValue'),/40\.72 A/);
 assert.doesNotMatch(frame('faultValue'),/CTΣ =/);
 assert.match(frame('position'),/CTΣ = 0 A.*40\.72 A/s);
 assert.doesNotMatch(frame('feeder'),/CTΣ = 0 A/);
 assert.match(frame('primary'),/M281 112V154a12 12 0 0 0 0 24V215/);
 assert.match(frame('allThree'),/V3 = 0 V.*V2 = 110 V.*V1 = 110 V/s);
 assert.equal(source('phase').page,3);
 assert.equal(source('B').page,22);
 assert.match(source('B').tex,/B=.*X_C.*omega.*C_0.*cdot l/);
 assert.equal(source('alt').page,23);
 assert.match(source('alt').tex,/frac\{U\}.*sqrt3.*C_0.*omega.*10\^\{-6\}.*times L/);
 assert.match(source('healthy').tex,/Ck.*תקינות.*sqrt3.*I_C/);
 assert.match(source('fault').tex,/CK.*3.*I_C/);
 assert.equal(source('real').page,3);
 assert.match(source('real').tex,/U_\{BC\}=U_B-U_C.*-90/);
 assert.match(cue('magnitude')[3],/הרכיב הממשי של ההפרש/);
 assert.equal(source('definition').page,21);
 assert.match(cue('definition')[3],/אינה דרגת דיוק/);
 const B=2*Math.PI*50*(.009*(3+23+12)+.170*(12+4+4))*1e-6;
 const I=20000/Math.sqrt(3)*B;
 assert.deepEqual([I,I*Math.sqrt(3),I*3].map(i=>i.toFixed(2)),['13.57','23.51','40.72']);
 assert.equal((20000/((20/Math.sqrt(3))/(.11/Math.sqrt(3)))).toFixed(2),'110.00');
});

test('90624 spring A Q8 · the edited audio gates lighting, feeder, protection, depth and bonus answers',async()=>{
 const reveal=await lesson(8);
 reveal(14.98,/80 lx/);
 reveal(228.93,/795\.77/);
 reveal(241.45,/3,?183\.(?:09|1)/);
 reveal(356.94,/6\.307|6\.31/);
 reveal(374.4,/79\.9/);
 reveal(499.49,/57\.757|57\.76/);
 reveal(571.99,/12\.148|12\.15/);
 reveal(582.08,/15\.19/);
 reveal(646.04,/50 W|50 ואט/);
 reveal(665.35,/200 W|200 ואט/);
 reveal(728.08,/100 m/);
 reveal(747.95,/4\.6 וולט/);
 reveal(796.93,/0\.652/);
 reveal(819.75,/1\.5 ממ״ר/);
 reveal(853.56,/20 A|20 אמפר/);
 reveal(873.42,/17\.4/);
 reveal(892.96,/0\.87 A/);
 reveal(897.14,/\b6 A/);
 reveal(907.5,/25\.23/);
 reveal(920.62,/0\.869 %/);
 reveal(926.97,/3 × 1\.5 mm²/);
 reveal(966.89,/40 cm|40 ס״מ/);
 reveal(1010.98,/20 lx/);
 reveal(1023.12,/100\s*(?:lx|לוקס|\\[ ,]\\mathrm\{lx\})/);
});

test('90624 spring A Q8 · use the direct booklet rows and check both overload limits',async()=>{
 const {rows,draw}=await import('../assets/podcast/a25/q8.mjs');
 const cue=id=>rows.find(r=>r[1]===id);
 const source=id=>bookletStep('2025-spring-a-8',id);
 const frame=id=>draw(id,60,[]);
 assert.equal(rows.length,154);
 assert.equal(source('intensity').page,19);
 assert.match(source('multiply').tex,/E_P=.*cos.*\^3.*h\^2/);
 assert.match(cue('multiply')[2],/שני האגפים בגובה בריבוע/);
 assert.equal(cue('multiply')[4],'7');
 assert.match(frame('trip'),/M89 166V133H515.*M515 254H89V222.*PE/s);
 assert.equal(source('areaEq').page,7);
 assert.match(source('areaEq').tex,/200.*rho.*Delta U_.*U_n\^2.*sum.*P_i.*l_i/);
 assert.equal(source('active').page,6);
 assert.match(source('active').tex,/Delta U_.*-.*Delta U_/);
 assert.match(source('react').tex,/X_0.*10.*Q_i/);
 assert.equal(source('current').page,3);
 assert.match(source('current').tex,/P_.*cos.*S_.*U_.*Z_/);
 assert.match(cue('cap')[5].detail,/374.*6\(ו\)/);
 assert.match(cue('breaker')[3],/דוגמה|תקרת/);
 assert.deepEqual(['protection','second'].map(key=>cue(key)[4]),['47','48']);
 assert.match(frame('second'),/8\.7 A.*25\.23 A/s);
 assert.match(frame('crown'),/40 cm.*ראש הצינור/);
 assert.match(cue('road')[5].detail,/231.*34/);
 const I=4*5000/(2*Math.PI),h=Math.sqrt(I/80),angle=Math.atan(10/h);
 assert.deepEqual([h,angle*180/Math.PI,I*Math.cos(angle)**3/h**2].map(v=>v.toFixed(2)),['6.31','57.76','12.15']);
 const drop=200*(1/58)*200*100/230**2,permitted=20*.87;
 assert.deepEqual([(drop/2).toFixed(5),(drop/1.5).toFixed(5)],['0.65185','0.86913']);
 assert.ok(200/230<=6&&6<=10&&6<=permitted&&1.45*6<=1.45*permitted);
});

test('90624 spring A Q9 · a seek cannot reveal the peak, energies, power factors or compensation in advance',async()=>{
 const reveal=await lesson(9);
 reveal(236.02,/250\s*(?:kVA|\\,\\mathrm\{kVA\})/);
 reveal(264.17,/273\.81/);
 reveal(354.34,/4,?380/);
 reveal(480.37,/2,?322\.94/);
 reveal(517.18,/0\.530350/);
 reveal(549.59,/0\.8834/);
 reveal(617.91,/182\.5/);
 reveal(665.92,/19\.0443/);
 reveal(734.89,/120\s*(?:kW|\\,\\mathrm\{kW\})/);
 reveal(793.53,/3,?280/);
 reveal(822.92,/0\.8161/);
});

test('90624 spring A Q9 · daily target, fixed-bank assumption, time-weighted surplus and separate PV case',async()=>{
 const {rows,draw}=await import('../assets/podcast/a25/q9.mjs');
 const cue=id=>rows.find(r=>r[1]===id);
 const source=id=>bookletStep('2025-spring-a-9',id);
 const frame=id=>draw(id,60,[]);
 assert.match(cue('assume')[3],/מניחים/);
 assert.match(frame('fixed'),/הנחה/);
 assert.match(frame('bottom'),/16–18.*0\.84/);
 assert.deepEqual(['book','sum','reactiveLaw','avgLaw','formulaCap','gridRatio'].map(k=>source(k).page),[6,20,20,20,16,20]);
 assert.match(source('formulaCap').tex,/קיים.*-.*רצוי/);
 for(const id of ['derive','trig','oldCalc','wantedCalc','subCap','capAns','netP','netResult','resultE'])
  assert.match(cue(id)[4],/^\d+$/,id+' must use the shared solution');
 assert.ok(!rows.some(r=>/תיקון לקריינות/.test(r.join(' '))));
 const hours=[6,10,2,6],p=[135,230,230,135],pf=[.82,.92,.84,.86];
 const slope=f=>Math.tan(Math.acos(f)),q=p.map((v,i)=>v*slope(pf[i]));
 const daily=a=>a.reduce((sum,v,i)=>sum+v*hours[i],0);
 const active=daily(p),reactive=daily(q),required=q.map((v,i)=>v-p[i]*slope(.92));
 const fixed=daily(required)/24;
 assert.deepEqual([active,reactive.toFixed(6),fixed.toFixed(6)],[4380,'2322.935797','19.044317']);
 assert.ok(required[1]===0&&q[1]>fixed);
 assert.match(frame('atPeak'),/0\.00.*50\.59/s);
 assert.match(frame('balance'),/78\.94 kvar.*0\.9458/s);
 assert.match(frame('offset'),/190\.44 kvarh.*106\.06.*63\.08.*21\.30/s);
 assert.equal((fixed*hours[1]).toFixed(2),'190.44');
 assert.ok(Math.abs(daily(required.map(v=>v-fixed)))<1e-8);
 assert.match(frame('reset'),/מנותק/);
 const grid=active-110*hours[1];
 assert.deepEqual([active,grid].map(w=>(w/Math.hypot(w,reactive)).toFixed(4)),['0.8834','0.8161']);
 const reveal=await lesson(9);
 reveal(885.15,/0\.9458/);
 reveal(892.67,/190\.44/);
});

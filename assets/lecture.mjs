import { formulaHelp } from './formula-sources.mjs?v=shok21';
import { bridge } from './lecture-equations.mjs?v=sa26';
import { diagram, original } from './lecture-board.mjs?v=sa26b';
const clip=x=>Math.max(0,Math.min(1,x));
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const get=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const save=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}};
const refs={נ:'נוסחאון מה״ט 02/2026 · עמ׳ ',מ:'מעגלים סופיים · תקנה ',ה:'העמסה והגנה · ',א:'הארקות והגנה בפני חישמול · תקנה '};
function source(r){
 return r.split(' · ').map(x=>/^[נמא]\d|^ה[\dיט]/.test(x)? refs[x[0]]+x.slice(1):x).join(' · ');
}
export function stateAt(rows,t,duration){
 const i=Math.max(0,rows.findLastIndex(r=>r.at<=t)),r=rows[i],end=rows[i+1]?.at??duration;
 const j=Math.max(0,r.w.findLastIndex(w=>w[0]<=t)),w=r.w[j];
 const start=w[0],stop=r.w[j+1]?.[0]??r.last;
 const k=Math.max(0,w.findLastIndex(v=>v<=t));
 const u=clip((t-start)/Math.max(.01,stop-start));
 return {i,j,k,end,start,stop,u,progress:clip((t-r.at)/(end-r.at)),result:t>=Math.max(start,r.last-1.1),final:t>=r.last-.13};
}
export function mount(article,record,bank,tex){
 const key=record.recording,n=+key.split('-').at(-1),pref='lecture-1/'+key;
 if(!document.querySelector('#lecture-sheet')){
  const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.id='lecture-sheet';
  sheet.href=new URL('./lecture.css?v=sa26',import.meta.url);document.head.append(sheet);
 }
 const answers=Array.from(article.querySelectorAll('.worked-final>div>strong'),x=>x.textContent.trim());
 const launch=document.createElement('button');launch.type='button';launch.className='fault-launch';
 launch.setAttribute('aria-haspopup','dialog');
 launch.innerHTML=`<svg class="fault-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4L20 12L6 20Z"/></svg><span class="fault-invite"><strong>פתרון מונפש עם קריינות</strong><span>כל הסעיפים · שליטה בקצב · מקורות ליד הנוסחאות</span></span>`;
 article.querySelector('.bank-original').before(launch);
 const box=document.createElement('dialog');box.className='lecture';box.dir='rtl';box.setAttribute('aria-label',record.title);
 box.innerHTML=`<div class="lc-frame">
 <div class="lc-top"><button data-x aria-label="סגירה">✕</button><strong>אביב 2026 א׳ · שאלה ${n}</strong>
 <select data-rate dir="ltr" aria-label="מהירות קריינות">${[.75,.9,1,1.15,1.25,1.5,1.75,2].map(x=>`<option>${x}×</option>`).join('')}</select><button data-full aria-label="מסך מלא">⛶</button></div>
 <div class="lc-chapters"></div>
 <div class="lc-body"><div class="lc-title"><small></small><h2></h2></div>
 <div class="lc-board"><div class="lc-left">
 <button class="lc-figure" aria-label="הגדלת ההמחשה"><span></span></button>
 <div class="lc-labels"><bdi data-given></bdi><span>←</span><bdi data-solved></bdi></div>
 <div class="lc-tools"><button data-zoom>⌕ הגדלה</button><button data-page>שאלון מקורי</button><button data-log>מה חישבנו?</button></div>
 <div class="lc-past"></div></div><div class="lc-work">
 <div class="lc-caption"></div>
 <div class="lc-formula" role="button" aria-label="כל ההצבות בשלב" tabindex="0" dir="ltr"></div>
 <div class="lc-answer"></div>
 <div class="lc-source"></div>
 </div></div></div>
 <div class="lc-foot">
 <div class="lc-time" dir="ltr"><bdi>0:00</bdi><input aria-label="מיקום בהקלטה" type="range" min="0" value="0" step="0.01"><bdi></bdi></div>
 <div class="lc-play"><button data-prev aria-label="שלב קודם">→</button><button data-back aria-label="אחורה עשר שניות">↶ 10</button><button data-toggle>▶ ניגון</button><button data-replay aria-label="חזרה על השלב">⟲ שלב</button><button data-next aria-label="שלב הבא">←</button></div>
 <div class="lc-options"><label><input type="checkbox" data-manual> עצירה בכל שלב</label><select data-jump aria-label="בחירת שלב"></select><button data-reset>מהתחלה</button></div>
 </div><div class="lc-fly" dir="ltr"></div>
 <div class="lc-panel" hidden><div><button data-dismiss>✓ חזרה</button><strong></strong><button data-plus>＋</button></div><section></section></div>
 <audio preload="metadata" playsinline></audio></div>`;
 document.body.append(box);
 const $=s=>box.querySelector(s), on=(s,fn)=>$(s).onclick=fn;
 const a=$('audio'),bar=$('.lc-time input'),jump=$('[data-jump]'),manual=$('[data-manual]'),play=$('[data-toggle]'),speed=$('[data-rate]'),fig=$('.lc-figure span'),formula=$('.lc-formula'),cc=$('.lc-caption'),panel=$('.lc-panel'),area=$('.lc-panel section'),sourceLabel=$('.lc-source');
 let rows,duration,raf,current=-1,stage=-1,token=-1,phase='',boundary=null,lastSave=0,lastDraw=-1,zoom=1,loaded=false,disposed=false,manualEnd=0;
 const time=()=>boundary===null?a.currentTime:boundary;
 const remember=()=>{if(loaded)save(pref,{time:time(),boundary:boundary!==null})};
 const go=(v,run=!a.paused)=>{
  if(!rows)return;
  boundary=null;v=Math.min(Math.max(0,v),duration);
  a.currentTime=v;manualEnd=stateAt(rows,v,duration).end;
  lastDraw=-1;draw(true);if(run)start();else a.pause();remember();
 };
 function start(){
  if(!rows)return;
  if(boundary!==null){const b=manualEnd;boundary=null;go(b>=duration-.01?0:b,true);return}
  if(a.ended||time()>=duration-.05){go(0,true);return}
  manualEnd=stateAt(rows,time(),duration).end;
  a.play().catch(err=>{if(err.name!=='AbortError')play.textContent='▶ ניגון'});
 }
 function sizeMath(){
  for(const line of formula.children){
   line.style.fontSize='19px';
   const k=line.querySelector('.katex-html');if(!k)continue;
   const width=k.getBoundingClientRect().width;
   if(width>line.clientWidth-8)line.style.fontSize=Math.max(14,19*(line.clientWidth-8)/width)+'px';
  }
 }
 function showEquations(r,z){
  let idx=r.f.slice(0,z.j+1).flat();
  const active=r.f[z.j],cnt=active.length;
  // Attach a substitution to the spoken clause. Never reveal its last equality at clause entry.
  let how=cnt?Math.min(cnt,1+Math.floor(z.u*cnt)):0;
  if(cnt===2&&z.u<.56)how=1;
  if(cnt>how)idx.splice(idx.length-(cnt-how));
  const keep=box.clientWidth<=480&&innerHeight<780?2:3;
  const original=idx[0];
  if(idx.length>keep)idx=keep===3?[original,...idx.slice(-2)]:idx.slice(-2);
  const key=idx.join(',')+':'+z.result+':'+(z.u>=.62);
  if(phase!==key){
   phase=key;
   formula.innerHTML=idx.map((id,m)=>{
    let eq=id>=100?bridge[id-100]:bank[id];
    if(!eq)return '';
    if(m===idx.length-1&&!z.result&&z.u<.62&&active.includes(id)){
     const equals=eq.lastIndexOf('=');
     if(equals>0&&!eq.startsWith('\\begin')&&(equals!==eq.indexOf('=')||(!eq.includes('\\frac')&&/=\s*[-\d]/.test(eq)&&id!==0)))eq=eq.slice(0,equals)+'=\\;?';
     if(eq.startsWith('=')||eq.startsWith('\\approx'))eq='\\ldots';
    }
    return `<div data-formula="${id}">${tex(eq,true)}</div>`;
   }).join('');
   formula.hidden=!idx.length;sizeMath();
   token=-1;
  }
 }
 function move(r,z,t){
  const words=cc.querySelectorAll('span');
  if(token!==z.k){
   // Limit the live subtitle to the sentence being spoken.
   const start=Array.from(words).slice(0,z.k).findLastIndex(w=>/[.?!]$/.test(w.textContent))+1;
   const stop=Array.from(words).findIndex((w,m)=>m>=z.k&&/[.?!]$/.test(w.textContent));
   for(let m=0;m<words.length;m++)words[m].hidden=m<start||(stop>=0&&m>stop);
   cc.querySelector('.is-speaking')?.classList.remove('is-speaking');
   words[z.k]?.classList.add('is-speaking');token=z.k;
  }
  const terms=[...formula.querySelectorAll(':scope>div:last-child .katex-html span.mord')].filter(e=>!e.children.length&&e.textContent.trim());
  const spoken=words[z.k]?.textContent||'';
  const unit=[[/התנגדות/,'R'],[/היגב/,'X'],[/עכב/,'Z'],[/הספק/,'S'],[/פעיל/,'P'],[/היגבי/,'Q'],[/מתח/,'U'],[/זרם/,'I'],[/קיבול/,'C'],[/השראות/,'L'],[/גובה/,'H'],[/אורך/,'l'],[/חתך/,'A'],[/שלוש/,'3'],[/מאה/,'1'],[/זמן/,'t'],[/אוהם/,'Ω'],[/אמפר/,'A'],[/וולט/,'V']].find(([re])=>re.test(spoken))?.[1];
  const target=terms.find(e=>unit&&e.textContent===unit)||terms[Math.min(terms.length-1,Math.floor(z.k/words.length*terms.length))];
  const prior=formula.querySelector('.is-speaking');
  if(prior!==target){prior?.classList.remove('is-speaking');target?.classList.add('is-speaking')}
  const fly=$('.lc-fly'),back=z.result;
  const counts=r.f[z.j].length;
  const delay=counts===2?.56:counts>2?Math.floor(z.u*counts)/counts:0;
  const trigger=z.start+(z.stop-z.start)*(z.u>=delay?delay:0);
  const elapsed=back?t-Math.max(z.start,r.last-1.1):t-trigger;
  fly.hidden=true;
  if(!target||!r.f[z.j].length||elapsed<0||elapsed>.85||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const data=$('[data-given]'),out=$('[data-solved]');
  const num=r.a.replaceAll(',','').match(/\d+(?:\.\d+)?/)?.[0];
  const slot=terms.find((x,m)=>num&&terms.slice(m,m+num.length).map(e=>e.textContent).join('').startsWith(num));
  const spot=back?(terms.findLast(e=>/\d/.test(e.textContent))||terms.at(-1)):(slot||target);
  if(!back&&!slot&&num&&num.length>1)return;
  const origin=[...fig.querySelectorAll('text')].find(e=>e.textContent.replaceAll(' ','')===r.a.replaceAll(' ',''));
  const tag=[...fig.querySelectorAll('text')].find(e=>e.textContent===r.b);
  const from=(back?spot:origin||data).getBoundingClientRect(),to=(back?tag||out:spot).getBoundingClientRect(),bounds=$('.lc-frame').getBoundingClientRect();
  const f=(1-Math.cos(elapsed/.85*Math.PI))/2;
  fly.textContent=back?r.b:r.a;fly.hidden=false;
  fly.style.cssText=`left:${from.x+from.width/2-bounds.x+(to.x+to.width/2-from.x-from.width/2)*f}px;top:${from.y+from.height/2-bounds.y+(to.y+to.height/2-from.y-from.height/2)*f}px;opacity:${Math.sin(f*Math.PI)**.45};background:${back?'#067558':'#b34b09'}`;
 }
 function draw(force=false){
  if(!rows||!box.open)return;
  let t=time();
  if(manual.checked&&boundary===null&&manualEnd>0&&t>=manualEnd&&manualEnd<duration&&!a.seeking){
   boundary=Math.max(0,manualEnd-.015);a.pause();a.currentTime=boundary;t=boundary;remember();
  }
  if(!force&&Math.abs(t-lastDraw)<.032)return;
  lastDraw=t;
  const z=stateAt(rows,t,duration),{i,j}=z,r=rows[i],prev=current!==i;
  if(prev){
   current=i;stage=-1;phase='';jump.value=i;
   $('.lc-body').scrollTop=0;
   $('.lc-title small').innerHTML=`שלב <bdi dir="ltr">${i+1} / ${rows.length}</bdi>`;
   $('.lc-title h2').textContent=r.t;
   for(const b of box.querySelectorAll('[data-part]'))b.setAttribute('aria-pressed',String(b.dataset.part===r.p));
   $('[data-prev]').disabled=i===0;$('[data-next]').disabled=i===rows.length-1;
   $('[data-given]').textContent=r.a;
   const first=r.f.flat().find(id=>id<100&&formulaHelp(bank[id],key));
   sourceLabel.textContent=source(r.r)+(first!=null?'  ·  להסבר ↗':'');
   sourceLabel.classList.toggle('lc-has-ref',first!=null);
   sourceLabel.onclick=first==null?null:()=>openPanel('ref');
   if(first!=null){
    sourceLabel.setAttribute('tabindex','0');sourceLabel.setAttribute('role','button');
    sourceLabel.onkeydown=e=>{if(e.key==='Enter')sourceLabel.click()};
   }else{sourceLabel.removeAttribute('role');sourceLabel.removeAttribute('tabindex')}
   $('.lc-past').innerHTML=rows.slice(Math.max(0,i-2),i).reverse().map(x=>`<div><span>✓ ${x.t}</span><bdi dir="ltr">${x.b}</bdi></div>`).join('');
   $('.lc-past').hidden=!i;
  }
  if(stage!==j){
   stage=j;token=-1;phase='';
   cc.innerHTML=r.cc[j].split(' ').map(w=>'<span>'+esc(w)+'</span>').join(' ');
  }
  const text=z.result?r.b:'?';
  if($('[data-solved]').textContent!==text){$('[data-solved]').textContent=text;$('[data-solved]').classList.toggle('is-ready',z.result)}
  const final=$('.lc-answer'),finish=z.final&&rows[i+1]?.p!==r.p;
  const newlyDone=finish&&final.hidden;
  final.hidden=!finish;
  $('.lc-work').classList.toggle('lc-finished',finish);
  if(finish){
   const group='אבגדה'.indexOf(r.p[0]);
   final.textContent='✓ '+(n===3&&group===0&&r.p!=='א3'?r.b:answers[group]||r.b);
  }

  const svg=diagram(n,z,t,rows);
  fig.innerHTML=svg;
  if(panel.dataset.kind==='zoom'&&!panel.hidden)area.innerHTML=svg;
  showEquations(r,z);move(r,z,t);
  if(newlyDone) $('.lc-body').scrollTop=$('.lc-body').scrollHeight;
  bar.value=t;bar.previousElementSibling.textContent=clock(t);
  play.textContent=boundary!==null?'המשך ◀':a.ended?'↺ שוב':a.paused?'▶ ניגון':'Ⅱ עצירה';
  if(Math.abs(t-lastSave)>3){remember();lastSave=t}
 }
 function loop(){cancelAnimationFrame(raf);draw();if(!a.paused&&box.open)raf=requestAnimationFrame(loop)}
 a.onplay=()=>{draw(true);loop()};a.onpause=()=>{remember();draw(true)};
 a.onseeked=()=>{draw(true);loop()};a.ontimeupdate=()=>draw();
 a.onended=()=>{save(pref,null);draw(true)};
 a.onerror=()=>{play.textContent='נסה שוב';cc.textContent='טעינת השמע נכשלה. נסו שוב עם חיבור לרשת.'};
 const next=()=>go(rows[current+1]?.at??0),repeat=()=>go(rows[current].at,true);
 on('[data-next]',next);on('[data-prev]',()=>go(rows[Math.max(0,current-1)].at));
 on('[data-back]',()=>go(time()-10));on('[data-replay]',repeat);on('[data-reset]',()=>go(0));
 on('[data-toggle]',()=>{if(a.error)a.load();if(a.paused)start();else a.pause()});
 // Previous releases stopped by default. Only an explicit new opt-in should pause.
 const pausePreference='lecture-pause-at-step-v2';
 manual.checked=get(pausePreference,false)===true;
 manual.onchange=()=>{
  save(pausePreference,manual.checked);
  manualEnd=stateAt(rows,time(),duration).end;
  if(!manual.checked&&boundary!==null)start();
 };
 speed.value=get('lecture-speed','1×');
 speed.onchange=()=>{a.playbackRate=parseFloat(speed.value);save('lecture-speed',speed.value)};
 bar.oninput=()=>go(+bar.value);jump.onchange=()=>go(rows[+jump.value].at);
 function openPanel(kind){
  if(!rows)return;
  if(kind!=='zoom')a.pause();
  panel.hidden=false;panel.dataset.kind=kind;zoom=1;area.style.setProperty('--zoom','100%');
  $('[data-plus]').hidden=kind==='log';
  $('.lc-panel strong').textContent={math:'הצבות',page:'השאלון · אזור השלב מסומן',zoom:rows[current].t,log:'מחברת התוצאות'}[kind];
  area.innerHTML=kind==='math'||kind==='ref'?'':kind==='zoom'?fig.innerHTML:kind==='page'?original(n,current):rows.map((r,i)=>i<current||i===current&&time()>=r.last-1.1?`<button data-return="${i}"><span>${r.t}</span><bdi dir="ltr">${r.b}</bdi></button>`:'').join('')||'<p>כאן יישמרו התוצאות עם התקדמות הפתרון.</p>';
  if(kind==='ref'){
   $('.lc-panel strong').textContent='מקור הנוסחה והדרך להצבה';
   const r=rows[current];
   const refs=[...new Set(r.f.flat().filter(id=>id<100).map(id=>formulaHelp(bank[id],key)).filter(Boolean))];
   area.innerHTML='<div class="lc-read" dir="rtl">'+refs.join('')+'</div>';
   area.querySelectorAll('.tex,.tex-block').forEach(x=>x.innerHTML=tex(x.textContent,x.classList.contains('tex-block')));
   area.querySelector('details')?.setAttribute('open','');
  }
  if(kind==='math'){
   const z=stateAt(rows,time(),duration),r=rows[z.i];
   $('.lc-panel strong').textContent='הצבות עד כאן';
   area.innerHTML='<div class="lc-expanded">'+r.f.slice(0,z.j).flat().map(id=>tex(id>=100?bridge[id-100]:bank[id],true)).join('')+[...formula.children].filter(x=>r.f[z.j].includes(+x.dataset.formula)).map(x=>x.innerHTML).join('')+'</div>';
  }
  area.scrollTop=0;area.scrollLeft=0;
  area.querySelectorAll('[data-return]').forEach(b=>b.onclick=()=>{panel.hidden=true;go(rows[+b.dataset.return].at)});
 }
 formula.onclick=()=>openPanel('math');formula.onkeydown=e=>{if(e.key==='Enter')formula.click()};
 on('[data-zoom]',()=>openPanel('zoom'));on('.lc-figure',()=>openPanel('zoom'));
 on('[data-log]',()=>openPanel('log'));on('[data-page]',()=>openPanel('page'));
 on('[data-dismiss]',()=>panel.hidden=true);on('[data-plus]',()=>{zoom=zoom===3?1:zoom+.5;area.style.setProperty('--zoom',zoom*100+'%')});
 on('[data-full]',async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else if(box.firstElementChild.requestFullscreen)await box.firstElementChild.requestFullscreen();else box.classList.toggle('expanded')}catch{box.classList.toggle('expanded')}
 });
 on('[data-x]',()=>box.close());
 box.oncancel=e=>{if(!panel.hidden){e.preventDefault();panel.hidden=true}};
 box.onclose=()=>{a.pause();remember();cancelAnimationFrame(raf);panel.hidden=true};
 const resize=new ResizeObserver(()=>{if(box.open){sizeMath();draw(true)}});resize.observe($('.lc-work'));
 async function load(){
  const res=await fetch('content/narrated/'+key+'.json?v=sa26');
  if(!res.ok)throw Error('lecture content');
  const data=await res.json();if(disposed)return;
  rows=data.rows;duration=data.duration;
  launch.querySelector('.fault-invite span').textContent=`${clock(Math.round(duration))} דקות · ${rows.length} שלבים · כל הסעיפים`;
  jump.innerHTML=rows.map((r,i)=>`<option value="${i}">${i+1}. ${r.t}</option>`).join('');
  $('.lc-chapters').innerHTML=[...new Set(rows.map(r=>r.p))].map(p=>`<button data-part="${p}">סעיף ${p}</button>`).join('');
  for(const b of box.querySelectorAll('[data-part]'))b.onclick=()=>go(rows.find(r=>r.p===b.dataset.part).at);
  bar.max=duration;bar.nextElementSibling.textContent=clock(Math.round(duration));
 }
 let ready=load().catch(()=>null);
 launch.onclick=async()=>{
  if(!rows)await ready;
  if(disposed)return;
  if(!rows){launch.querySelector('.fault-invite span').textContent='לא נטען · לחצו שוב לניסיון נוסף';ready=load().catch(()=>null);return}
  box.showModal();
  if(!loaded){
   const prior=get(pref,{}),t=prior.time>duration-.1?0:prior.time||0;
   a.src='audio/exams/'+key+'.m4a';a.playbackRate=parseFloat(speed.value);
   if(manual.checked&&prior.boundary&&t)boundary=t;
   manualEnd=stateAt(rows,t,duration).end;
   a.onloadedmetadata=()=>{if(!loaded){loaded=true;if(t)a.currentTime=t;speed.onchange();draw(true)}};
  }
  draw(true);
 };
 return ()=>{disposed=true;remember();resize.disconnect();a.pause();a.removeAttribute('src');a.onerror=null;a.load();cancelAnimationFrame(raf);box.remove();launch.remove()};
}

import {workedStep,workedHelp} from '../worked-step.mjs';
import {workedLines} from '../../fault-work.mjs?v=6';
const modules={2:'coil',3:'taps',4:'breakers',5:'short',6:'light',7:'saving',8:'switching'};
const laws={182:'תקנה 13 · מעגלי מאור',193:'תקנה 44 · חיבור קבל',392:'טבלה 90.3 · נחושת',179:'תקנה 7',267:'תקנה 57(א)',118:'תקנה 3',120:'תקנה 6(2)',122:'תקנה 13',123:'תקנה 13(ג)',192:'תקנות מעגלים סופיים · תקנה 39(א)–(ג)',372:'תקנה 6(א) וטבלת זרם הבדיקה · עמ׳ 372–373',375:'תקנה 10 · זמן ניתוק',376:'תקנה 10 · מקדם החומר והבידוד',380:'טבלה 1 · אוויר',382:'טבלה 4 · שורה 4',395:'טבלה 90.7 · נחושת, תלת־מופעי',398:'שיטת התקנה י״ד','375ב':'תקנה 9(ב) · כושר הפסקה'};
function reference(page,h){
 if(!page)return null;
 if(typeof page==='object')return page;
 if(!page.startsWith('§'))return {page:Number(page),topic:h,detail:'נוסחאות ונתוני עזר'};
 const key=page.slice(1);
 if(key==='41')return {topic:'ספר אמות המידה · יולי 2024',detail:'אמת מידה 41(ב) · עמ׳ 368–369'};
 const special=key==='267'?'התקנת מוליכים':+key<130?'הארקות ואמצעי הגנה בפני חישמול עד 1,000 וולט':'';
 if(special)return {topic:special,detail:laws[key]+' · עמ׳ '+key};
 return {topic:+key<200?'מעגלים סופיים עד 1,000 וולט':'העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך',detail:laws[key]+(key==='372'?'':' · עמ׳ '+parseInt(key))};
}
function overlay(viewer,marks,sizes){
 const imgs=viewer.querySelectorAll('.fi-pages img');
 const layers=marks.map(([i,svg])=>{
  const img=imgs[i],wrap=document.createElement('div');
  wrap.style.position='relative';
  img.before(wrap);wrap.append(img);img.style.display='block';
  wrap.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 ${sizes[i].join(' ')}" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${svg}</svg>`);
  if(i)requestAnimationFrame(()=>{const view=viewer.querySelector('.bank-viewer-scroll');view.scrollTop+=wrap.getBoundingClientRect().top-view.getBoundingClientRect().top});
  return wrap.lastElementChild;
 });
 const button=document.createElement('button');
 button.textContent='הסתר סימון';
 button.onclick=()=>{
  for(const layer of layers)layer.style.display=layer.style.display?'':'none';
  button.textContent=layers[0].style.display?'הצג סימון':'הסתר סימון';
 };
 viewer.querySelector('[data-close]').before(button);
}
// The Pages builder and the browser must select exactly the same cue file.
export function questionModule(n,season,term,year,id){
 if(id==='2026-spring-b-1')return '../spring26-network.mjs?v=audio3';
 const summer25A=year===2025&&term==='summer'&&season==='a';
 const summer25=year===2025&&term==='summer'&&season==='b';
 const summerB=term==='summer'&&season==='b';
 const name=summerB?({1:'pi-summer-b',2:'hall-summer-b',3:'ring-summer-b',4:'short-summer-b',5:'payback-summer-b',6:'feeders-summer-b',7:'earthing-summer-b',8:'mixed-summer-b'})[n]:term==='summer'&&season==='a'?({1:'neutral-summer-a',2:'dual-feed-summer-a',3:'breakers-summer-a',4:'line-t-summer-a',5:'transformer-summer-a',6:'cables-summer-a',7:'road-summer-a',8:'regulations-summer-a'})[n]:season==='a'?({1:'road-a',2:'energy-a',3:'network-a',4:'earth-coil-a',5:'transformers-a',6:'short-a',7:'kelvin-a',8:'regulations-a'})[n]:modules[n];
 return id==='2022-spring-a-'+n?'../a22/q'+n+'.mjs':
  id==='2022-spring-b-'+n?'../b22/q'+n+'.mjs':
  id==='2022-summer-a-'+n?'../sa22/q'+n+'.mjs':
  id==='2022-summer-b-'+n?'../sb22/q'+n+'.mjs?v=audio3':
  id==='2023-spring-a-'+n?'../a23/q'+n+'.mjs'+(n===8?'?v=3':'?v=2'):
  id==='2023-summer-a-'+n?'../sa23/q'+n+'.mjs'+(n===6?'?v=pe2':n===7?'?v=meters3':''):
  id==='2023-summer-b-'+n?'../sb23/q'+n+'.mjs?v=mahat13':
  id==='2023-spring-b-'+n?'../b23/q'+n+'.mjs':
  id==='2024-spring-a-'+n?'../a24/q'+n+'.mjs':
  id==='2024-spring-b-'+n?'../b24/q'+n+'.mjs?v=pages1':
  id==='2024-summer-a-'+n?'../s24a/q'+n+'.mjs?v=pages1':
  id==='2024-summer-a-reform-'+n?'../r24a/q'+n+'.mjs?v=pages1':
  id==='2024-summer-b-reform-'+n?'../r24b/q'+n+'.mjs?v=pages1':
  id==='2024-summer-b-'+n?'../s24b/q'+n+'.mjs?v=pages1':
  id==='2025-spring-a-1'?'../a25/q1.mjs?v=pva1':
  id==='2025-spring-a-2'?'../a25/q2.mjs?v=ship2':
  id==='2025-spring-a-3'?'../a25/q3.mjs?v=feed3':
  id==='2025-spring-a-4'?'../a25/q4.mjs?v=plant4':
  id==='2025-spring-a-5'?'../a25/q5.mjs?v=star5':
  id==='2025-spring-a-6'?'../a25/q6.mjs?v=plant6':
  id==='2025-spring-a-7'?'../a25/q7.mjs?v=earth7':
  id==='2025-spring-a-8'?'../a25/q8.mjs?v=court8':
  id==='2025-spring-a-9'?'../a25/q9.mjs?v=solar9':
  id==='2025-spring-a-'+n?'../a25/q'+n+'.mjs?v=mahat13':
  id==='2025-spring-a-reform-1'?'../r25a/q1.mjs?v=rpv1':
  id==='2025-spring-a-reform-2'?'../r25a/q2.mjs?v=quarry2':
  id==='2025-spring-a-reform-3'?'../r25a/q3.mjs?v=boost3':
  id==='2025-spring-a-reform-4'?'../r25a/q4.mjs?v=plant4':
  id==='2025-spring-a-reform-5'?'../r25a/q5.mjs?v=rstar5':
  id==='2025-spring-a-reform-6'?'../r25a/q6.mjs?v=rtwin6':
  id==='2025-spring-a-reform-7'?'../r25a/q7.mjs?v=rphase7':
  id==='2025-spring-a-reform-8'?'../r25a/q8.mjs?v=rcourt8':
  id==='2025-spring-a-reform-9'?'../r25a/q9.mjs?v=rsolar9':
  id==='2025-spring-a-reform-'+n?'../r25a/q'+n+'.mjs?v=mahat13':
  id==='2025-spring-b-7'?'../b25/q7.mjs?v=ct7b':
  id==='2025-spring-b-6'?'../b25/q6.mjs?v=m6y':
  id==='2025-spring-b-5'?'../b25/q5.mjs?v=ob25':
  id==='2025-spring-b-2'?'../b25/q2.mjs?v=ring2':
  id==='2025-spring-b-1'?'../b25/q1.mjs?v=ev1':
  id==='2025-spring-b-4'?'../b25/q4.mjs?v=or80':
  id==='2025-spring-b-8'?'../b25/q8.mjs?v=pool3':
  id==='2025-spring-b-'+n?'../b25/q'+n+'.mjs?v=pages1':
  id==='2025-spring-b-reform-1'?'../r25b/q1.mjs?v=charge2':
  id==='2025-spring-b-reform-2'?'../r25b/q2.mjs?v=ring2':
  id==='2025-spring-b-reform-3'?'../r25b/q3.mjs?v=tap3':
  id==='2025-spring-b-reform-4'?'../r25b/q4.mjs?v=or4':
  id==='2025-spring-b-reform-5'?'../r25b/q5.mjs?v=delta5':
  id==='2025-spring-b-reform-7'?'../r25b/q7.mjs?v=ct7':
  id==='2025-spring-b-reform-9'?'../r25b/q9.mjs?v=fault9':
  id==='2025-spring-b-reform-'+n?'../r25b/q'+n+'.mjs?v=pages1':
  id==='2026-spring-b-4'?'./breakers.mjs?v=exam26fix':
  id==='2026-spring-a-8'?'./regulations-a.mjs?v=exam26fix':
  id==='2026-summer-a-8'?'./regulations-summer-a.mjs?v=exam26fix':
  id==='2026-summer-a-4'?'./line-t-summer-a.mjs?v=exam26fix':
  id==='2026-summer-b-1'?'./pi-summer-b.mjs?v=exam26fix':
  id==='2026-spring-a-1'?'./road-a.mjs?v=road7d':
  id==='2026-spring-a-3'?'./network-a.mjs?v=dual26a3':
  id==='2026-spring-a-2'?'./energy-a.mjs?v=exam26fix':
  id==='2026-summer-a-2'?'./dual-feed-summer-a.mjs?v=feed26a2':
  id==='2026-summer-a-1'?'./neutral-summer-a.mjs?v=star26a1':
  id==='2026-summer-a-7'?'./road-summer-a.mjs?v=road26a7':
  id==='2026-summer-a-6'?'./cables-summer-a.mjs?v=cu800':
  id==='2026-summer-b-2'?'./hall-summer-b.mjs?v=hall26b':
  id==='2026-summer-b-3'?'./ring-summer-b.mjs?v=ring26':
  id==='2026-summer-b-4'?'./short-summer-b.mjs?v=sync26b4':
  id==='2026-summer-b-5'?'./payback-summer-b.mjs?v=pay5rec3':
  id==='2026-summer-b-6'?'./feeders-summer-b.mjs?v=knapp6':
  id==='2026-summer-b-7'?'./earthing-summer-b.mjs?v=tncs7audio2':
  id==='2026-summer-b-8'?'./mixed-summer-b.mjs?v=sync26b8':
  id==='2026-spring-a-4'?'./earth-coil-a.mjs?v=coil4':
  id==='2026-spring-a-6'?'./short-a.mjs?v=fault26a6':
  id==='2026-spring-a-7'?'./kelvin-a.mjs?v=kelvin7':
  id==='2026-spring-a-5'?'./transformers-a.mjs?v=knapp1':
  id==='2026-summer-a-5'?'./transformer-summer-a.mjs?v=exam26fix':
  id==='2026-spring-b-7'?'./saving.mjs?v=voice2':
  id==='2026-spring-b-5'?'./short.mjs?v=tie26b':
  id==='2026-spring-b-6'?'./light.mjs?v=shop26b':
  id==='2026-spring-b-2'?'./coil.mjs?v=coilb2':
  id==='2026-spring-b-3'?'./taps.mjs?v=tap26b':
  id==='2026-summer-a-3'?'./breakers-summer-a.mjs?v=panels3':
  id==='2025-summer-a-1'?'../s25a/workshop.mjs?v=unist2':
  id==='2025-summer-a-2'?'../s25a/star.mjs?v=unist2':
  id==='2025-summer-a-3'?'../s25a/charging.mjs?v=ev3pe':
  id==='2025-summer-a-4'?'../s25a/transformers.mjs?v=tx4direct':
  id==='2025-summer-a-5'?'../s25a/tie.mjs?v=tie5direct':
  id==='2025-summer-a-6'?'../s25a/motors.mjs?v=bus6live':
  id==='2025-summer-a-7'?'../s25a/core.mjs?v=core7live':
  id==='2025-summer-a-8'?'../s25a/court.mjs?v=court8live':
  summer25A?'../s25a/'+['workshop','star','charging','transformers','tie','motors','core','court'][n-1]+'.mjs?v=pages1':
  id==='2025-summer-b-1'?'../s25b/barn.mjs?v=barn1farm':
  id==='2025-summer-b-2'?'../s25b/neutral.mjs?v=neutral2loop':
  id==='2025-summer-b-3'?'../s25b/ring.mjs?v=ring3cu':
  id==='2025-summer-b-4'?'../s25b/generator.mjs?v=gen4peak':
  id==='2025-summer-b-5'?'../s25b/tap.mjs?v=tap5factory':
  id==='2025-summer-b-6'?'../s25b/short.mjs?v=q6direct':
  id==='2025-summer-b-7'?'../s25b/coil.mjs?v=coil7earth':
  summer25?'../s25b/'+(['barn','neutral','ring','generator','tap','short','coil','lighting'][n-1])+'.mjs?v=audio3':'./'+name+'.mjs?v=audio3';
}
export async function guide(card,n,season='b',term='spring',year=2026,id=''){
 const content=await import(questionModule(n,season,term,year,id));
 const {rows,draw,sections,marks,sizes}=content;
 const model=content.prepare?.(card);
 const images=[...card.querySelectorAll('.bank-original .bank-page img')].map(img=>img.src);
 const lines=workedLines(card.querySelector('.worked-example')).map(l=>l.replace(/\\textcolor\{#\w+\}/g,''));
 return {
  recording:content.recording,
  tools:content.tools,
  review:(stage,audio,track,index)=>review(stage,audio,track,n,index,content.quizzes,content.notes),
  sections:sections.map(([id,h])=>[rows.find(r=>r[1]===id)[0],h]),
  chapters:rows.map(([s,,h])=>[s,h]),
  cues:rows.map(([s,id,h,d,f,page])=>[s,'exam26',id,h,d,f,reference(page,h)]),
  formulaHelp:workedHelp(card,lines),
  lessonFormula(f){
   if(!f||!/^\d+(:\d+)?$/.test(f))return f;
   const [start,end=start]=f.split(':').map(Number);
   // A matching original already appears above the calculation. Keep the
   // complete range for the proof dialog, but typeset the working only once.
   if(content.originalLines?.has(start)){
    return start===end?'':workedStep(lines.slice(start+1,end+1),0,end-start-1);
   }
   return workedStep(lines,start,end,content.layoutLine);
  },
  commonScene:(_,id,t)=>draw(id,card.querySelector('#network-listening audio')?.paused?60:t,images,model),
  markPaper:(viewer,id)=>overlay(viewer,marks(id),sizes)
 };
}

// Each completed section contributes a result to the student's running notes.
const notes={
 6:['תשע עמודות וחמש שורות במרווח של 5 מטרים','לפי המרצה שטף 30,525 לומן ועוצמה 4,858 קנדלה','11.25 קילוואט · שלושה מעגלי 20 אמפר וראשי 25 אמפר בדרך המרצה'],
 7:['12 שעות בעומס בסיס, 8 בעומס בינוני ו־4 בשיא','החזר השקעה כעבור כ־8.65 שנים','שני שנאים מ־06:00 עד 18:00'],
 8:['1 · הפסקת קצר','4 · מגען 40 אמפר','2 · סף הפעלה 1.5 מגה־אוהם','2 · האיסור בזרם ישר','3 · מ־19.8 עד 24.2 קילו־וולט'],
 2:['אורך הקו 20.72 ק״מ','השראות 0.741 הנרי וזרם שיורי 5.41 אמפר','מתחי המופעים התקינים לאדמה 24 ק״ו','הקטנת זרם הקצר מסייעת לכיבוי הקשת'],
 3:['כאשר CD מנחושת נדרשים ב־B כ־410.35 וולט','כאשר גם CD מחמרן נדרשים ב־B כ־411.40 וולט. בשתי החלופות בוחרים דרגה מינוס שתיים','בהספק ובמקדם הספק קבועים ההפסד קטן ב־4.82%. בזרם קבוע ההפסד נשאר קבוע'],
 4:['זרם עבודה 67.88 אמפר ומבטח ענפי 80 אמפר','חתך 25 ממ״ר וזרם מותר מתוקן 85.03 אמפר','העומס גבוה מהכוונון של 200 אמפר','הענף צריך להשלים ניתוק לפני הראשי'],
 5:['התנגדות כל קו 2.012 מילי־אוהם','זרם יעיל 26.07 ושיא 53.78 קילו־אמפר','במקשר 13.035 קילו־אמפר','אחרי 7 אלפיות שנייה מתקבלים 49.14 קילו־אמפר במקשר סגור, או 40.48 קילו־אמפר במקשר פתוח']
};
const quizzes={
 6:{222:['כמה מרווחים בין תשעה מרכזים?','תשעה','שמונה','בין המרכז הראשון לתשיעי יש שמונה מרווחים.',1],441:['איזה החזר מחפשים בקבוצה העליונה?','תקרה','קירות','תחילה תקרה 50% ואחר כך קירות 30%.'],644:['מה מחלקים בנצילות האורית?','קנדלה','לומן','הנצילות נתונה בלומן לוואט.',1],815:['האם שורה שלמה תכבה?','לא','כן','כל שורה מוזנת משלושה מעגלים מפוזרים.']},
 7:{193:['כמה מתקנים פועלים ב־11:00?','שלושה','שניים','גם המתקן הפועל מ־10 עד 14 נמצא בעבודה.'],806:['כשהזרם מוכפל, מה קורה להפסד?','פי שניים','פי ארבעה','ההספק המתבזבז תלוי בריבוע הזרם.',1],1099:['מה ערך N במעבר משנאי אחד לשניים?','1','2','סופרים לפני התוספת.'],1249:['אפשר להשוות ישירות קילוואט לקו״א?','כן','לא','צריך להתחשב במקדם ההספק.',1]},
 8:{171:['מי יכול להפסיק גם זרם קצר?','מפסק זרם','מנתק עומס','מפסק זרם בתחום כושר ההפסקה שלו.'],357:['האם אפשר כבר לבחור 25 אמפר?','כן','לא','חסר מקדם המגען הרגיל לפי תקנה 44 בעמ׳ 193.',1],515:['איזו בדיקה חלה על מעגלי המחסן?','הפעלה','תקופתית','המעגלים עצמם חדשים.'],714:['מה מחפשים בסעיף ד׳?','טענה נכונה','טענה שגויה','הקיפו את המילים ״אינה נכונה״.',1],841:['מה מפחיתים מ־22?','2.2','1.1','הסטייה כולה חלה בכל צד.']},
 2:{236:['מה קורה לקיבול כשמאריכים קו אחיד?','גדל','קטן','כל קטע נוסף תורם קיבול במקביל.'],487:['מהו קיזוז יתר של עשרה אחוזים?','90%','110%','זרם הסליל גדול בעשירית מהזרם הקיבולי.',1],790:['האם מתאפס גם זרם התקלה?','כן','לא','זרם הקבל מתאפס בגלל המתח האפסי. בנתיב המתכתי נשאר זרם שיורי.',1]},
 3:{95:['כמה צרכנים מוזנים דרך הקטע הראשון?','שניים','שלושה','הצרכן הראשון מסתעף לפני הכבל.'],558:['כשהמכנה קטן, מה קורה למתח המשני?','קטן','גדל','מתח ההזנה קבוע והיחס גדל.',1],724:['אם הזרם מוכפל, פי כמה יגדלו ההפסדים?','פי ארבעה','פי שניים','הזרם מופיע בריבוע.']},
 4:{324:['מה מכפילים ב־6.5?','זרם המנוע','דירוג המפסק','המכפיל הוא נתון של המנוע.'],504:['איך חוזרים מזרם מתוקן לזרם טבלה?','כופלים','מחלקים','הכפל במקדם מבוצע בדרך מטבלת ההעמסה לתנאי השטח.',1],651:['לאיזה ערך משווים את העומס?','200 A','250 A','משווים לכוונון התרמי בפועל.'],849:['מי צריך לסיים את הניתוק קודם?','הראשי','הענפי','ניתוק בענף משאיר את יתר המדחסים בפעולה.',1]},
 5:{322:['איזו שורה קוראים תחילה?','יחס','מקדם','המקדם נתון ולכן מחפשים את היחס מעליו.',1],434:['האם גם עכבת השנאי נחצית?','לא','כן','השנאי נמצא לפני הפיצול.'],668:['איזה חלק מהזרם עובר במקשר?','כולו','חצי','רק הזרם של הקו העליון עובר במקשר בדרך לקצר.',1],977:['מה עושים בשני הרכיבים באותו רגע?','מחברים עם סימן','כופלים במקדם ההלם','הרכיבים כבר מבטאים את הזרם באותו רגע.']}
};
function review(stage,audio,track,n,index,questions=quizzes[n],results=notes[n]){
 const wrap=document.createElement('div');
 wrap.style.cssText='width:100%;text-align:center;font-size:.95rem';
 stage.append(wrap);
 let previous=-1;
 function sync(){
  const i=index();
  if(i===previous)return;
  previous=i;wrap.replaceChildren();
  const [at,,phase]=track.cues[i],q=questions[phase];
  if(q){
   const title=document.createElement('strong'),reply=document.createElement('div');
   reply.setAttribute('role','status');title.textContent=q[0];wrap.append(title,document.createElement('br'));
   q.slice(1,3).forEach((v,j)=>{
    const b=document.createElement('button');
    b.type='button';b.textContent=v;b.className='btn ghost';b.style.margin='5px';
    b.onclick=()=>{audio.pause();reply.textContent=(j===(q[4]??0)?'נכון. ':'ננסה שוב. ')+q[3]};
    wrap.append(b);
   });
   wrap.append(reply);
  }
  const done=track.sections.filter(([time])=>time<=at).length-2;
  if(done>0){
   const detail=document.createElement('details'),head=document.createElement('summary');
   head.textContent='מה כבר מצאנו?';detail.append(head);
   results.slice(0,done).forEach((v,j)=>{const line=document.createElement('p');line.textContent=track.sections[j+1][1]+' · '+v;detail.append(line)});
   wrap.append(detail);
  }
 }
 audio.addEventListener('timeupdate',sync);
 audio.addEventListener('seeked',sync);
 sync();
 return () => {
  audio.removeEventListener('timeupdate',sync);
  audio.removeEventListener('seeked',sync);
  wrap.remove();
 };
}

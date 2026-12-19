import {workedLines} from '../../fault-work.mjs?v=6';
const modules={2:'coil',3:'taps',4:'breakers',5:'short'};
const laws={192:'תקנות מעגלים סופיים · תקנה 39(א)–(ג)',372:'תקנה 6(א) וטבלת זרם הבדיקה · עמ׳ 372–373',375:'תקנה 10 · זמן ניתוק',376:'תקנה 10 · מקדם החומר והבידוד',380:'טבלה 1 · אוויר',382:'טבלה 4 · שורה 4',395:'טבלה 90.7 · נחושת, תלת־מופעי',398:'שיטת התקנה י״ד','375ב':'תקנה 9(ב) · כושר הפסקה'};
function reference(page,h){
 if(!page)return null;
 if(!page.startsWith('§'))return {page:Number(page),topic:h,detail:'נוסחאות ונתוני עזר'};
 const key=page.slice(1);
 return {topic:key==='192'?'מעגלים סופיים עד 1,000 וולט':'העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך',detail:laws[key]+(key==='372'?'':' · עמ׳ '+parseInt(key))};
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
export async function guide(card,n){
 const {rows,draw,sections,marks,sizes}=await import('./'+modules[n]+'.mjs');
 const images=[...card.querySelectorAll('.bank-original .bank-page img')].map(img=>img.src);
 const lines=workedLines(card.querySelector('.worked-example')).map(l=>l.replace(/\\textcolor\{#\w+\}/g,''));
 return {
  review:(stage,audio,track,index)=>review(stage,audio,track,n,index),
  sections:sections.map(([id,h])=>[rows.find(r=>r[1]===id)[0],h]),
  chapters:rows.map(([s,,h])=>[s,h]),
  cues:rows.map(([s,id,h,d,f,page])=>[s,'exam26',id,h,d,f,reference(page,h)]),
  lessonFormula(f){
   if(!f||!/^\d+(:\d+)?$/.test(f))return f;
   const [start,end=start]=f.split(':').map(Number);
   return lines.slice(start,end+1).join('');
  },
  commonScene:(_,id,t)=>draw(id,card.querySelector('#network-listening audio')?.paused?60:t,images),
  markPaper:(viewer,id)=>overlay(viewer,marks(id),sizes)
 };
}

// Each completed section contributes a result to the student's running notes.
const notes={
 2:['אורך הקו 20.72 ק״מ','השראות 0.741 הנרי וזרם שיורי 5.41 אמפר','מתחי המופעים התקינים לאדמה 24 ק״ו','הקטנת זרם הקצר מסייעת לכיבוי הקשת'],
 3:['המתח ב־B הוא 410.35 וולט בנחושת או 411.40 בחמרן','דרגה מינוס שתיים בשתי הגרסאות','בהספק ובמקדם הספק קבועים ההפסד קטן ב־4.82%'],
 4:['זרם עבודה 67.88 אמפר ומבטח ענפי 80 אמפר','חתך 25 ממ״ר וזרם מותר מתוקן 85.03 אמפר','העומס גבוה מהכוונון של 200 אמפר','הענף צריך להשלים ניתוק לפני הראשי'],
 5:['התנגדות כל קו 2.012 מילי־אוהם','זרם יעיל 26.07 ושיא 53.78 קילו־אמפר','במקשר 13.035 קילו־אמפר','אחרי 7 אלפיות שנייה מתקבלים 49.14 קילו־אמפר']
};
const quizzes={
 2:{236:['מה קורה לקיבול כשמאריכים קו אחיד?','גדל','קטן','כל קטע נוסף תורם קיבול במקביל.'],487:['מהו קיזוז יתר של עשרה אחוזים?','90%','110%','זרם הסליל גדול בעשירית מהזרם הקיבולי.',1],790:['האם מתאפס גם זרם התקלה?','כן','לא','זרם הקבל מתאפס בגלל המתח האפסי. בנתיב המתכתי נשאר זרם שיורי.',1]},
 3:{95:['כמה צרכנים מוזנים דרך הקטע הראשון?','שניים','שלושה','הצרכן הראשון מסתעף לפני הכבל.'],558:['כשהמכנה קטן, מה קורה למתח המשני?','קטן','גדל','מתח ההזנה קבוע והיחס גדל.',1],724:['אם הזרם מוכפל, פי כמה יגדלו ההפסדים?','פי ארבעה','פי שניים','הזרם מופיע בריבוע.']},
 4:{324:['מה מכפילים ב־6.5?','זרם המנוע','דירוג המפסק','המכפיל הוא נתון של המנוע.'],504:['איך חוזרים מזרם מתוקן לזרם טבלה?','כופלים','מחלקים','הכפל במקדם מבוצע בדרך מטבלת ההעמסה לתנאי השטח.',1],651:['לאיזה ערך משווים את העומס?','200 A','250 A','משווים לכוונון התרמי בפועל.'],849:['מי צריך לסיים את הניתוק קודם?','הראשי','הענפי','ניתוק בענף משאיר את יתר המדחסים בפעולה.',1]},
 5:{322:['איזו שורה קוראים תחילה?','יחס','מקדם','המקדם נתון ולכן מחפשים את היחס מעליו.',1],434:['האם גם עכבת השנאי נחצית?','לא','כן','השנאי נמצא לפני הפיצול.'],668:['איזה חלק מהזרם עובר במקשר?','כולו','חצי','רק הזרם של הקו העליון עובר במקשר בדרך לקצר.',1],977:['מה עושים בשני הרכיבים באותו רגע?','מחברים עם סימן','כופלים במקדם ההלם','הרכיבים כבר מבטאים את הזרם באותו רגע.']}
};
function review(stage,audio,track,n,index){
 const wrap=document.createElement('div');
 wrap.style.cssText='width:100%;text-align:center;font-size:.95rem';
 stage.append(wrap);
 let previous=-1;
 function sync(){
  const i=index();
  if(i===previous)return;
  previous=i;wrap.replaceChildren();
  const [at,,phase]=track.cues[i],q=quizzes[n][phase];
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
   notes[n].slice(0,done).forEach((v,j)=>{const line=document.createElement('p');line.textContent=track.sections[j+1][1]+' · '+v;detail.append(line)});
   wrap.append(detail);
  }
 }
 audio.addEventListener('timeupdate',sync);
 audio.addEventListener('seeked',sync);
 sync();
}

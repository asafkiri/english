import {practice,examples,related,boardPractice} from './command-practice.mjs?v=class4';
export {practice,examples};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const classSymbols=Object.entries({
 align:'M4 23h24v4H4zM5 4l18 7-2 4L3 8zM6 12v8m-3-3 3 3 3-3M21 16v4m-3-3 3 3 3-3',
 node:'M16 5a11 11 0 1 0 .01 0M5 5l22 22M5 27L27 5',
 perpendicular:'M3 26h26M12 4v22M12 18h8v8',
 extension:'M2 16h13m3 0h4m3 0h5M12 13h6v6h-6z',
 tangent:'M16 7a10 10 0 1 0 .01 0M2 7h28',
 insertion:'M4 4h15v15H4zM13 13h15v15H13z',
 remove:'M3 3h16v16H3zM14 24h15M9 9l4 14 3-6 7-3z'
}).map(([id,d])=>'<symbol id="class-'+id+'" viewBox="0 0 32 32"><path class="cad-glyph-stroke" fill="none" stroke="currentColor" stroke-width="2" d="'+d+'"/></symbol>').join('');
const player='assets/apartment-sim/index.html';
export function lessonNumbers(c){
  return [...new Set([...c.lessons.map(([path])=>path.split('/')[1]),...(examples.get(c.id)||[]).map(e=>e.n),...(boardPractice.some(b=>b.id===c.id)?["4"]:[])])].sort();
}
// The static reader uses relative links. The app opens the very same recordings in its player.
export function learning(c,commands,clip,href=x=>x){
  const {question,answer}=practice.get(c.id);
  const play=(query,label,aria)=>'<a data-apartment-player aria-haspopup="dialog" aria-label="'+esc(aria)+'" href="'+esc(href(player+query))+'">'+label+'</a>';
  const {frames,chapters}=clip;
  const stops=chapters.length>1?chapters.map(ch=>[ch.at,ch.name]):frames.map((f,i)=>[i,f.title]);
  const jump='<details class="cmd-jumps"><summary>מעבר ישיר '+(chapters.length>1?'לפרק':'לצעד')+' בהדמיה</summary><p>בחרו היכן לעצור. בנגן אפשר לחזור צעד אחד או להפעיל משם ברצף.</p><ol>'+
    stops.map(([i,t])=>'<li>'+play('?command='+c.id+'#step-'+(i+1),'<bdi>'+esc(t)+'</bdi>','צעד '+(i+1)+' · '+t)+'</li>').join('')+'</ol></details>';
  const cases=examples.get(c.id)||[];
  const demos=cases.length?'<section class="cmd-cases"><h2>תרגול מתוך השיעורים</h2>'+cases.map(({n,stage,label})=>
    play(stage.startsWith('#')?stage:'?exercise='+stage,'<span>▶ שיעור '+n+'</span><bdi>'+esc(label)+'</bdi>','שיעור '+n+' · '+label)).join('')+'</section>':'';
  const boards=boardPractice.filter(b=>b.id===c.id);
  const drills=boards.length?'<section class="cmd-cases"><h2>שיעור 4 · דרך פתרון אפשרית</h2>'+boards.map(({kind,part,label})=>
    play('?command=board-'+kind+'#part-'+part,'<span>▶ '+(kind==='class'?'תרגיל כיתה':'שיעורי בית')+'</span><bdi>'+esc(label)+'</bdi>','שיעור 4 · '+label)).join('')+'</section>':'';
  const readable=s=>esc(s).replace(/@?\d+(?:,|&lt;)-?\d+/g,m=>'<bdi dir="ltr">'+m+'</bdi>');
  const check='<details class="cmd-check"><summary><small>בדיקה עצמית · לחצו להסבר</small>'+readable(question)+'</summary><p>'+readable(answer)+'</p></details>';
  const siblings=[...new Set(related.filter(ids=>ids.includes(c.id)).flat())];
  const more=siblings.filter(id=>id!==c.id).map(id=>{
    const other=commands.find(p=>p.id===id);
    return '<a href="'+esc(href('#/autocad/'+id))+'"><bdi>'+esc(other.name)+'</bdi> · '+esc(other.he)+'</a>';
  });
  return {jump,demos:demos+drills,check,more:more.length?'<nav class="cmd-related" aria-label="פעולות קרובות"><h2>פעולות קשורות</h2>'+more.join('')+'</nav>':'',
    note:c.supplement?'<p class="cmd-supplement">תרגול משלים לנושא מהשיעור. סדר הלחיצות כאן הוא דוגמה לתרגול עצמאי.</p>':''};
}

// Refresh the lesson illustrations and exercise walkthroughs from the same data as the player.
// Keep prose in the lesson HTML. Only content inside the marked slots is regenerated.
import {readFileSync,writeFileSync} from 'node:fs';
import {commands} from '../assets/autocad.mjs';
import {recording} from '../assets/apartment-sim/commands.mjs';
import {board} from '../assets/apartment-sim/board-art.mjs';
import {workshopIcons,workshopPicture} from '../assets/apartment-sim/workshop-art.mjs';
const file=new URL('../content/technical-drawing/lesson-04.html',import.meta.url);
const source=readFileSync(file,'utf8');
function demo(id){
  const page=commands.find(c=>c.id===id);
  const icon=workshopIcons.split('<symbol id="'+page.icon+'"')[1].split('</symbol>')[0];
  return `<p class="ws-demo"><a class="btn" data-apartment-player aria-haspopup="dialog" href="assets/apartment-sim/index.html?command=${id}&amp;v=class4"><svg aria-hidden="true"${icon}</svg>▶ ${page.he}</a> <a href="#/autocad/${id}">שלבים ותרגול ב־<bdi>${page.name}</bdi></a></p>`;
}
function figure(svg,note){
  return `<figure class="figure cad-sketch ws-figure"><button class="sk-zoom" type="button" aria-haspopup="dialog" aria-label="הגדלת האיור · ${note}">${svg.includes('class="ws-art"')?svg:svg.replace('<svg ','<svg class="ws-art" ')}<span>⤢ הגדלה</span></button><figcaption>${note}</figcaption></figure>`;
}
function render(type,id,i){
  if(type==='demo')return demo(id);
  if(type==='board')return figure(board(id),id==='home'?'דף הבית המשוחזר. שימו לב לחצייה מתחת למפסק המגן.':'דף הכיתה המשוחזר. השוו את סימוני היציאות משמאל לימין.');
  if(type==='method'){
    const page=commands.find(c=>c.id==='board-'+id);
    const {chapters}=recording(page.id);
    const jumps=chapters.map(c=>
      '<li><a data-apartment-player aria-haspopup="dialog" href="assets/apartment-sim/index.html?command='+page.id+'&amp;v=class4#'+c.id+'">'+c.name+'</a></li>');
    const links='<details class="ws-chapters"><summary>בחירת שלב בשרטוט · '+chapters.length+' פרקים</summary><p>כל קישור פותח את תחילת הפרק בהשהיה. אפשר להתקדם לחיצה אחת בכל פעם.</p><ol>'+jumps.join('')+'</ol></details>';
    return '<details class="ws-method"><summary>הצגת דרך בנייה אפשרית והדגמה בשלבים</summary>'+demo(page.id)+links+(id==='home'?demo('arc-bridge'):'')+'<ol>'+page.steps.map(([,s])=>'<li>'+s+'</li>').join('')+'</ol></details>';
  }
  if(type==='shot')return figure(workshopPicture(recording(id).frames[+i]),id==='class-template'?'סייר הקבצים בכיתה. השורה המסומנת היא טמפלט חשמל וסוג הקובץ DWG.':id==='class-hatch'?'המלבן בירוק. החלק החופשי של המעגל והחיתוך בין המשושה למשולש באדום.':id==='plot-model'?'בדיקת ההגדרות בחלון המורחב. כפתור Preview נמצא בפינה השמאלית התחתונה.':'חלון שמירת הפלט. בודקים את הכונן למעלה ואת השם למטה ולוחצים Save.');
  if(type==='compare')return figure(`<svg viewBox="0 0 660 180" role="img" aria-label="אותו מילוי אדום בשני מרווחים"><defs><pattern id="ws-lines" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 9H18" stroke="#bb2528" stroke-width="2"/></pattern></defs><rect width="660" height="180" fill="white"/><path d="M350 135L490 10L630 135Z" fill="#bb2528" stroke="#142337"/><path d="M30 135L170 10L310 135Z" fill="url(#ws-lines)" stroke="#142337"/><g font-size="19" text-anchor="middle" fill="#142337"><text x="490" y="164" direction="rtl">לפני · קווים צפופים</text><text x="170" y="164" direction="rtl">אחרי · מרווח גדול יותר</text></g></svg>`,'הצורה והצבע נשארו זהים. הגדלת המרווח מאפשרת לראות את הקווים.');
}
const out=source.replace(/<!-- (demo|board|method|shot|compare)(?: ([a-z-]+))?(?: (\d+))? -->(?:\n[\s\S]*?<!-- end-slot -->)?/g,(m,type,id,i)=>m.split('-->')[0]+'-->\n'+render(type,id,i)+'\n<!-- end-slot -->');
if(process.argv.includes('--check')){if(source!==out)throw Error('Run node tools/drawing-four.mjs');}
else writeFileSync(file,out);

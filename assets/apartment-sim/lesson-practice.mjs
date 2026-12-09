// Keep the worked illustrations and their Hebrew instructions in the lesson's source.
import {thirdLesson} from './third-lesson.mjs';
import {recording} from './commands.mjs?v=class4';
const sections = ['text','properties','library','units','car','new-block','examples'];
// Use the same click-by-click recordings in the continuous player and short exercises.
// Retain the illustrated examples for browsing the course files and for print.
function practiceRecordings(){
  const car=thirdLesson('car-long'),text=thirdLesson('room-text');
  const split=(demo,id)=>{
    const index=demo.chapters.find(c=>c.id===id).at;
    return [demo.frames.slice(0,index),demo.frames.slice(index)];
  };
  const [letters,properties]=split(text,'properties'),[stretch,create]=split(car,'name');
  return {text:letters,properties,car:stretch,'new-block':create,
    library:recording('libraries').frames,units:recording('units').frames};
}
export async function readPractice(){
  const response = await fetch('../../content/technical-drawing/lesson-03.html', {signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw new Error('Lesson unavailable');
  const lesson = new DOMParser().parseFromString(await response.text(),'text/html');
  const definitions = lesson.querySelector('.cad-symbols');
  if(!definitions)throw new Error('Lesson diagrams unavailable');
  const recordings=practiceRecordings();
  return sections.map(id=>{
    const section = lesson.getElementById(id);
    if(recordings[id]){
      const frames=recordings[id],last=frames.at(-1);
      const studyGoal={scene:last.scene,camera:id==='car'?frames[0].camera:last.camera};
      return {name:section.dataset.title,id,steps:frames.map(f=>({...f,studyGoal}))};
    }
    const steps = [];
    for(const figure of section.querySelectorAll('figure.cad-sketch')){
      const art = figure.querySelector('svg.sk-view');
      if(!art)continue;
      const item = figure.closest('li');
      const explanation = item?.cloneNode(true);
      explanation?.querySelectorAll('figure,.cad-action,[data-apartment-player]').forEach(node=>node.remove());
      const caption = figure.querySelector('figcaption')?.textContent.trim();
      steps.push({
        title:item?.querySelector('.cad-action')?.textContent.trim() || art.getAttribute('aria-label'),
        detail:explanation?.textContent.trim() || caption,
        mouse:art.querySelector('[data-sim-click]')?'left':null,
        practice:{art, definitions}
      });
    }
    return {name:section.dataset.title,id,steps};
  }).filter(section=>section.steps.length);
}
export function drawPractice(host,practice){
  const panel=document.createElement('div');
  panel.className='practice-art';
  const root=panel.attachShadow({mode:'open'});
  const style=document.createElement('link');
  style.rel='stylesheet';
  style.href=new URL('../style.css?v=class4',import.meta.url).href;
  const sizing=document.createElement('style');
  sizing.textContent='.cad-symbols{position:absolute;width:0;height:0}.sk-view{display:block;width:100%;height:100%;max-height:none}';
  root.append(style,sizing,practice.definitions.cloneNode(true),practice.art.cloneNode(true));
  host.replaceChildren(panel);
}

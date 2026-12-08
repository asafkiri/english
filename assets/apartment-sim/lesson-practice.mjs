// Keep the worked illustrations and their Hebrew instructions in the lesson's source.
const sections = ['text','properties','library','units','car','new-block','examples'];
export async function readPractice(){
  const response = await fetch('../../content/technical-drawing/lesson-03.html', {signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw new Error('Lesson unavailable');
  const lesson = new DOMParser().parseFromString(await response.text(),'text/html');
  const definitions = lesson.querySelector('.cad-symbols');
  if(!definitions)throw new Error('Lesson diagrams unavailable');
  return sections.map(id=>{
    const section = lesson.getElementById(id);
    const steps = [];
    for(const figure of section.querySelectorAll('figure.cad-sketch')){
      const art = figure.querySelector('svg.sk-view');
      if(!art)continue;
      const item = figure.closest('li');
      const explanation = item?.cloneNode(true);
      explanation?.querySelectorAll('figure,.cad-action').forEach(node=>node.remove());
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
  if(practice.svg){
    // First-party, self-contained SVG frames also work in the enlarged view.
    root.innerHTML=practice.svg;
    host.replaceChildren(panel);
    return;
  }
  const style=document.createElement('link');
  style.rel='stylesheet';
  style.href=new URL('../style.css',import.meta.url).href;
  const sizing=document.createElement('style');
  sizing.textContent='.cad-symbols{position:absolute;width:0;height:0}.sk-view{display:block;width:100%;height:100%;max-height:none}';
  root.append(style,sizing,practice.definitions.cloneNode(true),practice.art.cloneNode(true));
  host.replaceChildren(panel);
}

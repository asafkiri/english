import { springB } from './concepts-spring-b-2025.mjs?v=both';
import { springBReform } from './concepts-spring-b-reform-2025.mjs';
import { concepts as reform } from './concepts-reform-2025.mjs?v=spring-a2';
import { regular } from './concepts-spring-a-2025.mjs';

const concepts=new Map([...reform,...regular,...springB,...springBReform]);

// Keep the source solution intact. A missing or ambiguous anchor must never
// attach a diagram to the wrong step. The build tests check every anchor.
export function withConcepts(html,id){
  const items=concepts.get(id);
  if (!items) return html;
  for (const {at,title,answerTerm,intro,states,after='',book} of items){
    const blocks=[...html.matchAll(/<(p|h4)>([\s\S]*?)<\/\1>/g)].filter(m=>m[2].includes(at));
    if (blocks.length!==1) continue;
    const block=blocks[0][0], index=blocks[0].index;
    const phrase=block.includes(at+'.') ? at+'.' : at;
    const marked=block.replace(phrase,phrase+'<i class="concept-slot"></i>');
    const panels=states.map(({label,art,note})=>
      `<div class="concept-panel"><strong>${label}</strong>${art}<p>${note}</p></div>`).join('');
    const help=`<details class="concept-help"><summary>${title}</summary><div class="concept-body"${answerTerm?' data-answer-term="'+answerTerm+'"':''}><p>${intro}</p>${panels}${after?'<small>'+after+'</small>':''}${book}</div></details>`;
    html=html.slice(0,index)+marked+help+html.slice(index+block.length);
  }
  return html;
}

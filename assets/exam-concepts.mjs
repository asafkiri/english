import { springB21 } from './concepts-spring-b-2021.mjs?v=shok21';
import { summerA18 } from './concepts-summer-a-2018.mjs?v=hp736';
import { summerB22 } from './concepts-summer-b-2022.mjs?v=mahat13';
import { summerA22 } from './concepts-summer-a-2022.mjs?v=max1';
import { springB22 } from './concepts-spring-b-2022.mjs?v=mahat13';
import { springA22 } from './concepts-spring-a-2022.mjs?v=mahat13';
import { summerB23 } from './concepts-summer-b-2023.mjs?v=max1';
import { summerA23 } from './concepts-summer-a-2023.mjs?v=dropPQ';
import { springB23 } from './concepts-spring-b-2023.mjs?v=max1';
import { springA23 } from './concepts-spring-a-2023.mjs?v=station11';
import { summerBReform24 } from './concepts-summer-b-reform-2024.mjs?v=max1';
import { summerB24 } from './concepts-summer-b-2024.mjs?v=max1';
import { summerAReform24 } from './concepts-summer-a-reform-2024.mjs?v=review24';
import { summerA24 } from './concepts-summer-a-2024.mjs?v=review24';
import { springB24 } from './concepts-spring-b-2024.mjs?v=review24';
import { springA24 } from './concepts-spring-a-2024.mjs?v=review24';
import { summerB26 } from './concepts-summer-b-2026.mjs?v=tncs7';
import { summerA26 } from './concepts-summer-a-2026.mjs?v=feed26a2';
import { springB26 } from "./concepts-spring-b-2026.mjs?v=branch26b1";
import { springA26 } from './concepts-spring-a-2026.mjs?v=dual26a3';
import { summerB } from './concepts-summer-b-2025.mjs?v=neutral2loop';
import { summerA } from './concepts-summer-a-2025.mjs?v=court8live';
import { springB } from './concepts-spring-b-2025.mjs?v=or80';
import { springBReform } from './concepts-spring-b-reform-2025.mjs?v=tap3';
import { concepts as reform } from './concepts-reform-2025.mjs?v=neutral2loop';
import { regular } from './concepts-spring-a-2025.mjs?v=solar9';

const concepts=new Map([...reform,...regular,...springB,...springBReform,...summerA,...summerB,...springA26,...springB26,...summerA26,...summerB26,...springA24,...springB24,...summerA24,...summerAReform24,...summerB24,...summerBReform24,...springA23,...springB23,...summerA23,...summerB23,...springA22,...springB22,...summerA22,...summerB22,...springB21,...summerA18]);

// Keep the source solution intact. A missing or ambiguous anchor must never
// attach a diagram to the wrong step. The build tests check every anchor.
export function withConcepts(html,id){
  const items=concepts.get(id);
  if (!items) return html;
  for (const {at,title,answerTerm,intro,states,check,after='',book} of items){
    const blocks=[...html.matchAll(/<(p|h4)>([\s\S]*?)<\/\1>/g)].filter(m=>m[2].includes(at));
    if (blocks.length!==1) continue;
    const block=blocks[0][0], index=blocks[0].index;
    const phrase=block.includes(at+'.') ? at+'.' : at;
    const marked=block.replace(phrase,phrase+'<i class="concept-slot"></i>');
    const practice=check?
      '<div class="concept-practice"><strong>בדקו את עצמכם</strong>'+(check.art||'')+
      '<p>'+check.question+'</p><details class="concept-check"><summary>הצג תשובה והסבר</summary><p>'+check.answer+'</p></details></div>':'';
    const panels=states.map(({label,art,note},i)=>
      `<div class="concept-panel"><strong>${label}</strong>${art}<p>${note}</p>${i===states.length-1?practice:''}</div>`).join('');
    const help=`<details class="concept-help"><summary>${title}</summary><div class="concept-body"${answerTerm?' data-answer-term="'+answerTerm+'"':''}><p>${intro}</p>${panels}${after?'<small>'+after+'</small>':''}${book}</div></details>`;
    html=html.slice(0,index)+marked+help+html.slice(index+block.length);
  }
  return html;
}

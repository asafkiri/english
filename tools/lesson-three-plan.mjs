// Generate the clickable and printable plan from the same finished drawing as the player.
// Run with node tools/lesson-three-plan.mjs after changing the apartment geometry.
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {frames} from '../assets/apartment-sim/timeline.mjs';
import {shape} from '../assets/apartment-sim/geometry.mjs';

export const openings=[
  ['כניסה',90,'bottom-260','door-265-20',[305,-52],'כנף 80 ושני משקופים של 5'],
  ['למעלה משמאל',120,'top-100','insert-top-100',[160,652],'חלון 100 עם מקדם אורך 1.2'],
  ['למעלה מימין',100,'top-500','insert-top-500',[550,652],'חלון 100'],
  ['שמאל עליון',150,'left-340','insert-left-340',[-52,415],'חלון 150'],
  ['שמאל אמצעי',100,'left-160','insert-left-160',[-52,210],'חלון 100'],
  ['שמאל תחתון',50,'left-40','insert-left-40',[-52,65],'חלון 50'],
  ['ימין עליון',160,'right-300','insert-right-300',[752,380],'חלון 150 ומתיחה של 10'],
  ['ימין תחתון',100,'right-50','insert-right-50',[752,100],'חלון 100'],
  ['פנים משמאל למטה',80,'190-30','door-190-35',[62,74],'כנף 70 נפתחת שמאלה'],
  ['פנים משמאל למעלה',80,'190-190','door-190-265',[62,230],'כנף 70 נפתחת שמאלה'],
  ['פנים מימין למעלה',80,'400-190','door-410-195',[551,230],'כנף 70 נפתחת ימינה'],
  ['פנים מימין למטה',80,'400-80','door-410-155',[551,118],'כנף 70 נפתחת ימינה']
];
const link=(key,label,tip,style='')=>'<a data-apartment-player aria-haspopup="dialog" aria-label="'+tip+'" href="assets/apartment-sim/index.html#'+key+'"'+style+'>'+label+'</a>';
export function plan(){
  const scene=frames.find(f=>f.landmark==='complete-plan').scene;
  const colors={wall:'#172f49',door:'#a34816',window:'#03675f'};
  const drawing=scene.filter(g=>g.type!=='dim').map(g=>shape(g,colors[g.color],g.color==='wall'?1.6:1.2)).join('');
  const buttons=openings.map(([name,w,,insert,[x,y]],i)=>link(insert,i+1,'הצבת '+(insert.startsWith('door')?'דלת':'חלון')+' בפתח '+(i+1)+' · '+name+' · '+w+' ס״מ',
    ' style="left:'+((x+104)*100/908).toFixed(2)+'%;top:'+((704-y)*100/808).toFixed(2)+'%"')).join('\n');
  const rows=openings.map(([name,w,cut,insert,,note],i)=>{
    const label='פתח '+(i+1)+' · '+name;
    return '<tr><th scope="row">'+(i+1)+'</th><td>'+name+' · <b>'+w+'</b><br><small>'+note+'</small></td><td>'+link('cut-'+cut,'פתיחה בקיר','יצירת '+label)+' '+link(insert,'הצבה','הצבה בתוך '+label)+'</td></tr>';
  }).join('\n');
  return '<div class="dw-plan" dir="ltr"><svg viewBox="-104 -704 908 808" role="img" aria-label="תוכנית הדירה במבט על עם חמישה פתחי דלת ושבעה חלונות">'+drawing+'</svg>\n'+buttons+'</div>\n'+
    '<div class="table-wrap"><table class="data dw-openings"><thead><tr><th>מס׳</th><th>מיקום ורוחב הפתח בס״מ</th><th>מאיפה להמשיך?</th></tr></thead><tbody>\n'+rows+'\n</tbody></table></div>';
}
const file=new URL('../content/technical-drawing/lesson-03.html',import.meta.url);
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const html=readFileSync(file,'utf8'),pattern=/<!-- plan:start -->[\s\S]*?<!-- plan:end -->/;
  if(!pattern.test(html))throw Error('Missing plan markers');
  writeFileSync(file,html.replace(pattern,'<!-- plan:start -->\n'+plan()+'\n<!-- plan:end -->'));
}

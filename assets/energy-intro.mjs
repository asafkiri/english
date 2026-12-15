import {openGuidedLesson} from './neutral-intro.mjs?v=7';
import {chapters, exercises, checks, lessonRows} from './energy-chapters.mjs?v=1';
import {renderVisual} from './energy-visuals.mjs?v=1';

export function openEnergyIntro(root,launch,tex,loads,setupDiagramViews,setupFaultLoop){
  return openGuidedLesson(root,launch,tex,loads,setupDiagramViews,{
    chapters,exercises,checks,lessonRows,className:'energy',
    renderVisual:(element,step,context)=>renderVisual(element,step,{...context,setupFaultLoop})
  });
}

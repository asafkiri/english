import {openQuestion} from '../private-question.mjs?v=4';

// Keep the class transport and the bank's original question, solution and drawing
// model. Only the active part can own controls or a review listener.
export function attachExercise(panel, audio, card, track, locate) {
  const stage = panel.parentElement;
  const actions = document.createElement('div');
  actions.className = 'series-actions';
  const index = () => locate(track.cues, audio.currentTime);
  function action(text, click) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.onclick = () => { audio.pause(); click(button); };
    actions.append(button);
    return button;
  }
  const paper = action('השאלה המלאה', button => {
    const dialog = openQuestion(stage, card, button);
    if (!dialog) return;
    // Class walkthroughs locate both the section and the scene from the audio.
    if (track.cues[index()][6]?.paper) audio.dispatchEvent(new CustomEvent('paperopen', {detail:dialog}));
    else track.markPaper?.(dialog, track.cues[index()][2]);
  });
  paper.setAttribute('aria-haspopup', 'dialog');
  // Reveal the existing solution in place. Retain the current cue and scroll
  // back to the lesson when the learner has finished reading.
  const answer = card.querySelector('.bank-answer');
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'btn series-return';
  back.textContent = 'חזרה לנגן';
  const solution = action('הצג פתרון', button => {
    if (stage.classList.contains('pod-wide')) panel.querySelector('.pod-size').click();
    answer.open = true;
    answer.querySelector('summary').after(back);
    answer.scrollIntoView({block:'start'});
    back.focus({preventScroll:true});
  });
  back.onclick = () => {
    back.remove();
    answer.open = false;
    panel.closest('.podcast').scrollIntoView({block:'start'});
    solution.focus({preventScroll:true});
  };
  panel.querySelector('.pod-tools').after(actions);
  const stopReview = track.review?.(stage, audio, track, index);
  return () => {
    stopReview?.();
    back.remove();
    actions.remove();
    stage.parentElement.querySelector('.fi-paper[open]')?.close();
  };
}

// The recording the simulator plays: the apartment exercise, or one command from the commands folder (?command=offset).
import * as apartment from './timeline.mjs?v=lesson3';
const asked = new URLSearchParams(location.search).get('command');
const exercise = new URLSearchParams(location.search).get('exercise');
const lesson = exercise ? (await import('./first-lesson.mjs?v=lesson1b')).firstLesson(exercise) ?? (await import('./second-lesson.mjs')).secondLesson(exercise) ?? (await import('./third-lesson.mjs')).thirdLesson(exercise) : null;
const single = lesson || (asked ? (await import('./commands.mjs?v=practice')).recording(asked === 'first-line' ? 'line' : asked) : null);
const source = single || apartment;
export const command = single ? single.info : null;
export const frames = source.frames, chapters = source.chapters;
export const firstJunctionCut = single ? 0 : apartment.firstJunctionCut;
export const sourceName = single ? 'Drawing1' : apartment.sourceName;

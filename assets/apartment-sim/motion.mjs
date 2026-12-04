// The simulation plays like a recording: every step has a length, and everything on screen is a function of
// the time inside the current step. Times are milliseconds at the normal speed (1×).
import {keySequence} from './hardware.js?v=smooth2';

export const TRAVEL = 900;   // the pointer and the view move to the next place
export const DRAW = 650;     // a line typed on the keyboard is drawn after Enter
export const FADE = 500;     // parts that appear or disappear
export const RING = 450;     // one click ring
export const TEXT = 320;     // the instruction text and new menus
export const SCREEN = 450;   // the Windows screen fades in or out
const READ_PER_CHAR = 38, MIN_STEP = 3500, MAX_STEP = 10000;

export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const smooth = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2;
export const lerp = (a, b, k) => a + (b - a) * k;
export const within = (ms, start, end) => end > start ? clamp((ms - start) / (end - start)) : (ms >= start ? 1 : 0);

const timings = new WeakMap();
export function timing(frame) {
  if (timings.has(frame)) return timings.get(frame);
  const keys = keySequence(frame.keys).length;
  const count = Math.max(keys, frame.typed ? String(frame.typed).length : 0);
  const perKey = count ? Math.min(180, 1800 / count) : 0;
  const typing = count * perKey;
  const pointer = Boolean(frame.mouse || frame.target === 'status' || frame.target === 'gripContinue');
  // The moment of the click or of the last key press. What it causes happens from here on.
  const action = Math.max(pointer ? TRAVEL : 0, typing);
  // A line placed with the mouse stretches with the crosshair; a typed one is drawn after Enter.
  const rubber = Boolean(frame.mouse && frame.point);
  const drawAt = rubber ? 0 : action, drawEnd = rubber ? TRAVEL : action + DRAW;
  const end = Math.max(TRAVEL, drawEnd, action + FADE, pointer ? action + RING * 2 : 0, frame.motion ? action + TRAVEL : 0);
  const t = {perKey, typing, pointer, action, drawAt, drawEnd, end};
  timings.set(frame, t);
  return t;
}
// Short confirmations pass quickly; a long explanation stays on screen long enough to read.
export function stepLength(frame) {
  const chars = ((frame.title || '') + ' ' + (frame.detail || '')).length;
  return Math.round(clamp(timing(frame).end + 500 + chars * READ_PER_CHAR, MIN_STEP, MAX_STEP));
}

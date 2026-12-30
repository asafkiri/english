// Only switch cuts of this same recording. Keep the origin, query and fragment,
// and leave local previews, unversioned files and other parts untouched.
export function pairedSource(src, recording) {
  if (!recording || !src) return src;
  const split = src.search(/[?#]/);
  const path = split < 0 ? src : src.slice(0, split);
  const file = path.match(/\/(audio\/[\w-]+\/[\w-]+)\.[a-f0-9]{64}\.m4a$/);
  if (!file || !recording.startsWith(file[1] + '.')) return src;
  return src.slice(0, file.index + 1) + recording + src.slice(path.length);
}

// Older open players also call a cue module's tools hook when mounting it.
export function pairRecording(recording) {
  return (_, audio) => {
    const src = pairedSource(audio.src, recording);
    if (src === audio.src) return;
    const playing = !audio.paused;
    audio.src = src;
    if (playing) audio.play().catch(() => {}); // A browser may require a tap.
  };
}

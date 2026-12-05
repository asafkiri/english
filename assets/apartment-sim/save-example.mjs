// Both recordings start from the same saved plan. The divider exists first
// in the editor and only reaches the desktop when the save completes.
export const disk = '<path d="M2 2h19l4 4v19H2z" style="fill:#a7c7df" stroke="#42617e"/><path d="M6 3h13v8H6z M6 15h15v9H6z" style="fill:#f3f7fc"/><path fill="none" d="M16 4v6M8 18h10m-10 3h8" stroke="#557895" stroke-width="1.5"/>';
export const diskPencil = disk + '<path d="M11 27l2-7L23 10l5 5-10 10z" style="fill:#ffc452" stroke="#263649" stroke-width="1.4"/><path fill="none" d="M21 12l5 5M13 20l5 5" stroke="#594636"/>';
export const original = 'Plan', copy = 'Plan2';
export const savedFiles = {
  before: [[original,false]],
  save: [[original,true]],
  'save-as': [[original,false],[copy,true]]
};
export function filePictures(state) {
  return savedFiles[state].map(([name,divider]) => `<span class="saved-plan">
    <svg viewBox="0 0 80 48" aria-hidden="true"><rect width="80" height="48" rx="4" fill="#213142"/>
      <path d="M8 8h64v32H8z" stroke="#edf5ff" stroke-width="2" fill="none"/>
      ${divider?'<path d="M40 8v32" stroke="#76f0bc" stroke-width="3"/>':''}</svg>
    <bdi dir="ltr">${name}.dwg</bdi><small>${divider?'עם מחיצה':'בלי מחיצה'}</small></span>`).join('');
}

const clips = document.querySelectorAll('.clip'), toggle = document.querySelector('.toggle'), visible = new Set();
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;

const update = () => {
  for (const clip of clips) playing && visible.has(clip) ? clip.play().catch(() => {}) : clip.pause();
  toggle.textContent = `${playing ? 'Pause' : 'Play'} ${clips.length > 1 ? 'clips' : 'clip'}`;
};
const watch = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) visible[isIntersecting ? 'add' : 'delete'](target);
  update();
}, { threshold: 0.25 });
clips.forEach(clip => watch.observe(clip));

toggle.hidden = false;
toggle.onclick = () => { playing = !playing; update(); };

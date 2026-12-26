const toggle = document.querySelector('.toggle'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (toggle) {
  const clip = document.querySelector('.clip');
  const update = () => {
    toggle.classList.toggle('paused', clip.paused);
    toggle.querySelector('span').textContent = clip.paused ? 'Play clip' : 'Pause clip';
  };
  clip.onplay = clip.onpause = update;
  toggle.onclick = () => clip.paused ? clip.play() : clip.pause();
  toggle.hidden = false;
  update();
  if (!still) clip.play().catch(() => {});
}

if (!still) for (const piece of document.querySelectorAll('.piece')) {
  const clip = piece.querySelector('.clip');
  piece.onmouseenter = piece.onfocus = () => clip.play().catch(() => {});
  piece.onmouseleave = piece.onblur = () => clip.load(); // back to the still
}

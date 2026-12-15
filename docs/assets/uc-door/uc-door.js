// Hidden door to undercurrent.ink. The door image is a strip of 16 frames; hovering plays the frames forward
// (the door swings open and the river pours out) and leaving plays them back. On touch screens the first tap
// opens the door and a second tap goes through it.
(() => {
  const FRAMES = 16, MS = 900;
  document.querySelectorAll('.uc-door').forEach(d => {
    let f = 0, target = 0, raf = 0, last = 0;
    const show = () => { d.style.backgroundPosition = `${(Math.round(f) / (FRAMES - 1)) * 100}% 0`; };
    const tick = t => {
      const dt = last ? t - last : 16; last = t;
      const step = (FRAMES - 1) * dt / MS;
      f = target > f ? Math.min(target, f + step) : Math.max(target, f - step); show();
      raf = f === target ? 0 : requestAnimationFrame(tick);
    };
    const go = to => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { f = to; show(); return; }
      target = to; last = 0; if (!raf) raf = requestAnimationFrame(tick);
    };
    d.addEventListener('mouseenter', () => go(FRAMES - 1));
    d.addEventListener('mouseleave', () => { if (!d.classList.contains('open')) go(0); });
    d.addEventListener('focus', () => go(FRAMES - 1)); d.addEventListener('blur', () => go(0));
    d.addEventListener('click', e => {
      if (!matchMedia('(hover: none)').matches || d.classList.contains('open')) return;
      e.preventDefault(); d.classList.add('open'); go(FRAMES - 1);
    });
  });
})();

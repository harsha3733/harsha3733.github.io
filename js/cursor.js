// Cursor ring that follows the mouse, shows a label over [data-cursor] elements,
// and pulls [data-magnetic] elements toward the pointer. Mouse devices only.
(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ring = document.createElement('div');
  ring.className = 'cursor';
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(ring);

  const target = { x: 0, y: 0 };
  let position = null; // set on the first move so the ring doesn't fly in from the corner

  addEventListener('pointermove', (e) => {
    target.x = e.clientX;
    target.y = e.clientY;
    position = position || { ...target };
    const labelled = e.target.closest && e.target.closest('[data-cursor]');
    ring.textContent = labelled ? labelled.dataset.cursor : '';
    ring.classList.toggle('is-labelled', Boolean(labelled));
    ring.classList.add('is-visible');
  });
  document.documentElement.addEventListener('mouseleave', () => ring.classList.remove('is-visible'));

  (function follow() {
    if (position) {
      const ease = still ? 1 : 0.18;
      position.x += (target.x - position.x) * ease;
      position.y += (target.y - position.y) * ease;
      ring.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
    }
    requestAnimationFrame(follow);
  })();

  if (still) return;
  const PULL = 0.3; // share of the pointer's offset from the centre that the element moves
  for (const el of document.querySelectorAll('[data-magnetic]')) {
    el.addEventListener('pointermove', (e) => {
      const box = el.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      el.style.transform = `translate(${dx * PULL}px, ${dy * PULL}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  }
})();

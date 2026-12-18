// Statement reveal follows the cursor; the nav marks the section in view.
(function () {
  const statement = document.querySelector('.statement');
  statement.addEventListener('pointermove', (e) => {
    const box = statement.getBoundingClientRect();
    statement.style.setProperty('--x', `${e.clientX - box.left}px`);
    statement.style.setProperty('--y', `${e.clientY - box.top}px`);
  });

  const navLinks = new Map(
    [...document.querySelectorAll('.nav a')].map((a) => [a.getAttribute('href').slice(1), a])
  );
  // A section is "in view" while it crosses a thin band just above the middle of the screen.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        navLinks.forEach((a) => a.removeAttribute('aria-current'));
        const link = navLinks.get(entry.target.id);
        if (link) link.setAttribute('aria-current', 'location');
      }
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
})();
